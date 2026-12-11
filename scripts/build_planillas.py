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

PAGINAS = {
    # Preparación de soluciones
    'blog/posts/como-preparar-soluciones-estandar-correctamente.html': 'preparacion-de-soluciones',
    'blog/posts/como-preparar-hcl-1m-desde-hcl-37.html': 'preparacion-de-soluciones',
    'blog/posts/estandarizacion-naoh-factor-correccion.html': 'preparacion-de-soluciones',
    'blog/posts/formula-dilucion-c1v1-c2v2.html': 'preparacion-de-soluciones',
    'blog/posts/que-es-la-molaridad.html': 'preparacion-de-soluciones',
    'blog/posts/normalidad-vs-molaridad.html': 'preparacion-de-soluciones',
    'blog/posts/diluciones-seriadas-como-calcularlas.html': 'preparacion-de-soluciones',
    'herramientas/calculadora-molaridad.html': 'preparacion-de-soluciones',
    'herramientas/calculadora-normalidad.html': 'preparacion-de-soluciones',
    'herramientas/calculadora-diluciones.html': 'preparacion-de-soluciones',
    'herramientas/factor-correccion-estandarizacion.html': 'preparacion-de-soluciones',
    'herramientas/solucion-desde-solido.html': 'preparacion-de-soluciones',
    'herramientas/diluciones-reactivo-comercial.html': 'preparacion-de-soluciones',
    # Calibración de equipos
    'blog/posts/como-calibrar-material-de-vidrio-volumetrico.html': 'calibracion-de-equipos',
    'blog/posts/como-armar-presupuesto-incertidumbre-volumetria.html': 'calibracion-de-equipos',
    'blog/posts/incertidumbre-para-no-estadisticos.html': 'calibracion-de-equipos',
    'herramientas/incertidumbre.html': 'calibracion-de-equipos',
    # Carta de control
    'blog/posts/dixon-o-grubbs-test-valores-anomalos.html': 'carta-de-control',
    'blog/posts/como-documentar-validacion-metodo-interno.html': 'carta-de-control',
    'blog/posts/que-es-el-limite-de-deteccion.html': 'carta-de-control',
    'herramientas/estadistica-laboratorio.html': 'carta-de-control',
    'herramientas/recuperacion-error.html': 'carta-de-control',
    'herramientas/lod-loq.html': 'carta-de-control',
}

BLOQUE_RE = re.compile(r'^[ \t]*<!-- planilla:inicio -->.*?<!-- planilla:fin -->\n', re.S | re.M)
# Fin del CTA final de un post: el </div> que cierra div.cta-herramienta
CTA_RE = re.compile(r'(<div class="cta-herramienta">.*?</a>\s*</div>)', re.S)
PROFUNDIZAR = '<div class="bloque-blog-relacionado bloque-profundizar">'


def bloque(ruta, clave):
    p = PLANILLAS[clave]
    d = os.path.dirname(os.path.join(SITE, ruta))
    rel = lambda t: os.path.relpath(os.path.join(SITE, t), d).replace(os.sep, '/')
    sangria = ' ' * (10 if ruta.startswith('blog/') else 6)
    lineas = [
        '<!-- planilla:inicio -->',
        f'<aside class="bloque-planilla" aria-label="Planilla de Excel relacionada" data-planilla="{clave}">',
        '  <p class="bloque-planilla__etiqueta">Planilla de Excel</p>',
        f'  <p class="bloque-planilla__texto">{p["texto"]} Sin macros.</p>',
        f'  <a href="{p["url"]}" class="btn btn--primario bloque-planilla__btn" target="_blank" rel="noopener">Ver la planilla ({p["precio"]}) →</a>',
        f'  <a href="{rel("planillas.html")}" class="bloque-planilla__mas">Ver todas las planillas</a>',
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
    if ruta.startswith('blog/'):
        m = CTA_RE.search(limpio)
        if not m:
            raise SystemExit(f'Sin div.cta-herramienta: {ruta}')
        return limpio[:m.end()] + '\n\n' + nuevo_bloque + '\n' + limpio[m.end():].lstrip('\n')
    i = limpio.find(PROFUNDIZAR)
    if i < 0:
        raise SystemExit(f'Sin bloque «Para profundizar»: {ruta}')
    inicio_linea = limpio.rfind('\n', 0, i) + 1
    return limpio[:inicio_linea] + nuevo_bloque + '\n' + limpio[inicio_linea:]


def process(write=False):
    cambios = 0
    # Primero se arman todas las páginas: si alguna falla, no se escribe ninguna.
    resultados = []
    for ruta, clave in PAGINAS.items():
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
