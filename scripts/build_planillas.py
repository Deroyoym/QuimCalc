#!/usr/bin/env python3
# ============================================================
# build_planillas.py — Bloque «Planilla en Excel» en posts y herramientas
# ------------------------------------------------------------
# Inserta (o actualiza) un bloque corto que presenta la planilla de
# Excel relacionada con cada página. El bloque va entre los marcadores
# <!-- planilla:inicio --> y <!-- planilla:fin -->, así que el script
# se puede correr las veces que haga falta.
#
#   - Posts: justo después del CTA final (div.cta-herramienta).
#   - Herramientas: antes del bloque «Para profundizar».
#
# Para sumar una página, agregala en PAGINAS; para cambiar textos o
# precios, editá PLANILLAS y volvé a correr el script.
#
# Uso:
#   python3 scripts/build_planillas.py           # dry-run (muestra qué cambia)
#   python3 scripts/build_planillas.py --write    # escribe los cambios
# ============================================================
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import i18n  # noqa: E402  (pares español ↔ inglés)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'quimcalc')

PLANILLAS = {
    'preparacion-de-soluciones': {
        'texto': '¿Preparas soluciones todas las semanas? Esta planilla calcula cuánto pesar o medir '
                 'corregido por pureza y densidad, lleva el factor de cada estandarización y arma el '
                 'registro y los rótulos de los frascos.',
        'url': 'https://yedro.gumroad.com/l/egqra',
        'precio': '12 USD',
    },
    'calibracion-de-equipos': {
        'texto': '¿Llevas el control de balanzas, pHmetros y pipetas en papel? Esta planilla calcula '
                 'las próximas fechas, verifica pipetas por gravimetría y marca qué equipo está vencido.',
        'url': 'https://yedro.gumroad.com/l/klrmt',
        'precio': '15 USD',
    },
    'carta-de-control': {
        'texto': '¿Haces control interno de calidad? Esta planilla arma la carta de Levey-Jennings y '
                 'avisa qué regla de Westgard se activó en cada resultado.',
        'url': 'https://yedro.gumroad.com/l/jgcxmn',
        'precio': '12 USD',
    },
}

# Versión inglesa de cada planilla (fichas de Gumroad en inglés)
PLANILLAS_EN = {
    'preparacion-de-soluciones': {
        'texto': 'Do you prepare solutions every week? This template calculates how much to weigh or measure, '
                 'corrected for purity and density, keeps the factor of each standardization and builds the '
                 'log and the bottle labels.',
        'url': 'https://yedro.gumroad.com/l/bgbccf',
        'precio': 'US$12',
    },
    'calibracion-de-equipos': {
        'texto': 'Still tracking balances, pH meters and pipettes on paper? This template calculates the next '
                 'due dates, checks pipettes gravimetrically and flags which equipment is overdue.',
        'url': 'https://yedro.gumroad.com/l/ldicea',
        'precio': 'US$15',
    },
    'carta-de-control': {
        'texto': 'Do you run internal quality control? This template builds the Levey-Jennings chart and '
                 'flags which Westgard rule fired on each result.',
        'url': 'https://yedro.gumroad.com/l/cbzuz',
        'precio': 'US$12',
    },
}

PAGINAS = {
    # Preparación de soluciones
    'blog/posts/como-preparar-soluciones-estandar-correctamente.html': 'preparacion-de-soluciones',
    'blog/posts/como-preparar-hcl-1m-desde-hcl-37.html': 'preparacion-de-soluciones',
    'blog/posts/estandarizacion-naoh-factor-correccion.html': 'preparacion-de-soluciones',
    'blog/posts/como-preparar-tampon-fosfato.html': 'preparacion-de-soluciones',
    'blog/posts/dureza-agua-edta.html': 'preparacion-de-soluciones',
    'blog/posts/formula-dilucion-c1v1-c2v2.html': 'preparacion-de-soluciones',
    'blog/posts/normalidad-vs-molaridad.html': 'preparacion-de-soluciones',
    'herramientas/calculadora-molaridad.html': 'preparacion-de-soluciones',
    'herramientas/calculadora-normalidad.html': 'preparacion-de-soluciones',
    'herramientas/calculadora-diluciones.html': 'preparacion-de-soluciones',
    'herramientas/factor-correccion-estandarizacion.html': 'preparacion-de-soluciones',
    'herramientas/solucion-desde-solido.html': 'preparacion-de-soluciones',
    'herramientas/diluciones-reactivo-comercial.html': 'preparacion-de-soluciones',
    # Calibración de equipos
    'blog/posts/como-calibrar-material-de-vidrio-volumetrico.html': 'calibracion-de-equipos',
    'blog/posts/como-armar-presupuesto-incertidumbre-volumetria.html': 'calibracion-de-equipos',
    'herramientas/incertidumbre.html': 'calibracion-de-equipos',
    # Carta de control
    'blog/posts/dixon-o-grubbs-test-valores-anomalos.html': 'carta-de-control',
    'blog/posts/como-documentar-validacion-metodo-interno.html': 'carta-de-control',
    'herramientas/estadistica-laboratorio.html': 'carta-de-control',
    'herramientas/recuperacion-error.html': 'carta-de-control',
    'herramientas/lod-loq.html': 'carta-de-control',
}

BLOQUE_RE = re.compile(r'^[ \t]*<!-- planilla:inicio -->.*?<!-- planilla:fin -->\n', re.S | re.M)
# Fin del CTA final de un post: el </div> que cierra div.cta-herramienta
CTA_RE = re.compile(r'(<div class="cta-herramienta">.*?</a>\s*</div>)', re.S)
PROFUNDIZAR = '<div class="bloque-blog-relacionado bloque-profundizar">'


TEXTOS = {
    'es': dict(aria='Planilla de Excel relacionada', etiqueta='Planilla de Excel', macros='Sin macros.',
               boton='Ver la planilla', mas='Ver todas las descargas', descargas='descargas.html'),
    'en': dict(aria='Related Excel template', etiqueta='Excel template', macros='No macros.',
               boton='See the template', mas='See all downloads', descargas='en/downloads.html'),
}


def es_post(ruta):
    return ruta.startswith('blog/') or ruta.startswith('en/blog/')


def bloque(ruta, clave):
    lang = 'en' if i18n.es_ingles(ruta) else 'es'
    p = (PLANILLAS_EN if lang == 'en' else PLANILLAS)[clave]
    T = TEXTOS[lang]
    d = os.path.dirname(os.path.join(SITE, ruta))
    rel = lambda t: os.path.relpath(os.path.join(SITE, t), d).replace(os.sep, '/')
    sangria = ' ' * (10 if es_post(ruta) else 6)
    lineas = [
        '<!-- planilla:inicio -->',
        f'<aside class="bloque-planilla" aria-label="{T["aria"]}" data-planilla="{clave}">',
        f'  <p class="bloque-planilla__etiqueta">{T["etiqueta"]}</p>',
        f'  <p class="bloque-planilla__texto">{p["texto"]} {T["macros"]}</p>',
        f'  <a href="{p["url"]}" class="btn btn--primario bloque-planilla__btn" target="_blank" rel="noopener">{T["boton"]} ({p["precio"]}) →</a>',
        f'  <a href="{rel(T["descargas"])}" class="bloque-planilla__mas">{T["mas"]}</a>',
        f'  <script src="{rel("js/planillas.js")}" defer></script>',
        '</aside>',
        '<!-- planilla:fin -->',
    ]
    return '\n'.join(sangria + l for l in lineas) + '\n'


def insertar(ruta, texto, clave):
    nuevo_bloque = bloque(ruta, clave)
    if '<!-- planilla:inicio -->' in texto:
        # Ya tiene el bloque: se reemplaza en su lugar (así el script es idempotente)
        return BLOQUE_RE.sub(lambda m: nuevo_bloque, texto, count=1)
    limpio = texto
    if es_post(ruta):
        m = CTA_RE.search(limpio)
        if not m:
            raise SystemExit(f'Sin div.cta-herramienta: {ruta}')
        return limpio[:m.end()] + '\n\n' + nuevo_bloque + '\n' + limpio[m.end():].lstrip('\n')
    i = limpio.find(PROFUNDIZAR)
    if i < 0:
        raise SystemExit(f'Sin bloque «Para profundizar» / «Further reading»: {ruta}')
    inicio_linea = limpio.rfind('\n', 0, i) + 1
    return limpio[:inicio_linea] + nuevo_bloque + '\n' + limpio[inicio_linea:]


def process(write=False):
    cambios = 0
    # Primero se arman todas las páginas: si alguna falla, no se escribe ninguna.
    resultados = []
    # Cada página en español con planilla suma su par en inglés, si existe
    pares = i18n.pares()
    paginas = dict(PAGINAS)
    paginas.update({pares[r]: c for r, c in PAGINAS.items() if r in pares})
    for ruta, clave in paginas.items():
        f = os.path.join(SITE, ruta)
        t = open(f, encoding='utf-8').read()
        resultados.append((ruta, f, t, insertar(ruta, t, clave)))
    for ruta, f, t, nuevo in resultados:
        if nuevo != t:
            cambios += 1
            print(('escrito  ' if write else 'cambiaría ') + ruta)
            if write:
                open(f, 'w', encoding='utf-8').write(nuevo)
    print(f'=== {"ESCRITO" if write else "DRY-RUN"}: {cambios} archivo(s) con cambios ===')


if __name__ == '__main__':
    process(write='--write' in sys.argv)
