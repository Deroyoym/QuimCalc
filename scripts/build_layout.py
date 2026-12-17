#!/usr/bin/env python3
# ============================================================
# build_layout.py — Inyecta header y footer canónicos
# ------------------------------------------------------------
# El <header class="header"> y el <footer class="footer"> son
# idénticos en todo el sitio salvo por (a) el prefijo de ruta
# (según la profundidad de la página) y (b) el link `activo`
# (según la sección). Este script los regenera desde una única
# definición, evitando la duplicación a mano en ~48 archivos.
#
# Uso:
#   python scripts/build_layout.py           # dry-run (muestra diff)
#   python scripts/build_layout.py --write    # escribe los cambios
#
# Excluidos: admin/ (fuera del deploy) y offline.html (header y
# footer reducidos, sin nav).
# ============================================================
import os
import re
import sys
import difflib

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import i18n  # noqa: E402  (pares español ↔ inglés)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'quimcalc')


def rel(from_dir, target):
    """Ruta relativa desde el directorio de la página hasta un archivo del sitio."""
    return os.path.relpath(os.path.join(SITE, target), from_dir).replace(os.sep, '/')


# Las portadas se enlazan por su URL canónica con barra ("/" y "/en/"), no
# como index.html: así Google no ve dos URLs para la misma página.
# blog/index.html sigue igual porque su canonical es /blog/index.html.
PORTADAS = {'index.html': '/', 'en/index.html': '/en/'}


def enlace(from_dir, target):
    """href hacia una página del sitio: absoluto para las portadas, relativo para el resto."""
    return PORTADAS.get(target) or rel(from_dir, target)


def selector_idioma(file_abs, pares):
    """Enlace al otro idioma, solo si la página tiene traducción."""
    d = os.path.dirname(file_abs)
    rel_site = os.path.relpath(file_abs, SITE).replace(os.sep, '/')
    inv = {en: es for es, en in pares.items()}
    if rel_site in pares:
        destino, code, texto, titulo = pares[rel_site], 'en', 'EN', 'English version'
    elif rel_site in inv:
        destino, code, texto, titulo = inv[rel_site], 'es', 'ES', 'Versión en español'
    else:
        return ''
    href = enlace(d, destino)
    return (f'          <a href="{href}" class="header__idioma" hreflang="{code}" lang="{code}" '
            f'title="{titulo}">{texto}</a>\n')


def build_header_en(file_abs, pares):
    d = os.path.dirname(file_abs)
    rel_site = os.path.relpath(file_abs, SITE).replace(os.sep, '/')
    is_home = (rel_site == 'en/index.html')
    logo  = enlace(d, 'en/index.html')
    tools = '#tools' if is_home else enlace(d, 'en/index.html') + '#tools'
    a_tools = ' class="activo"' if rel_site.startswith('en/tools/') else ''
    blog = ''
    if os.path.exists(os.path.join(SITE, 'en/blog/index.html')):
        a_blog = ' class="activo"' if rel_site.startswith('en/blog/') else ''
        blog = f'          <a href="{rel(d, "en/blog/index.html")}"{a_blog}>Blog</a>\n'
    # Downloads, About y Contact solo si existen sus versiones en inglés
    # (mismo orden que la nav en español: Descargas, Sobre el proyecto, Contacto)
    extra = ''
    for ruta, texto in (('en/downloads.html', 'Downloads'), ('en/about.html', 'About'), ('en/contact.html', 'Contact')):
        if os.path.exists(os.path.join(SITE, ruta)):
            act = ' class="activo"' if rel_site == ruta else ''
            extra += f'          <a href="{rel(d, ruta)}"{act}>{texto}</a>\n'
    return (
        '  <header class="header">\n'
        '    <div class="contenedor">\n'
        '      <div class="header__inner">\n'
        f'        <a href="{logo}" class="header__logo">Quim<span>Calc</span></a>\n'
        '        <nav class="header__nav" aria-label="Main navigation">\n'
        f'          <a href="{tools}"{a_tools}>Tools</a>\n'
        + blog + extra
        + selector_idioma(file_abs, pares) +
        '        </nav>\n'
        '      </div>\n'
        '    </div>\n'
        '  </header>'
    )


def _footer(cols, marca, legal, aria):
    """Pie en columnas: marca + firma, y listas de enlaces (título, [(texto, href)])."""
    out = ['  <footer class="footer">', '    <div class="contenedor">', '      <div class="footer__grid">',
           '        <div class="footer__col footer__col--marca">',
           marca,
           '        </div>']
    for titulo, links in cols:
        out.append(f'        <nav class="footer__col" aria-label="{titulo}">')
        out.append(f'          <p class="footer__titulo">{titulo}</p>')
        out.append('          <ul class="footer__lista">')
        for texto, href in links:
            out.append(f'            <li><a href="{href}">{texto}</a></li>')
        out.append('          </ul>')
        out.append('        </nav>')
    out += ['      </div>', f'      <p class="footer__legal">{legal}</p>', '    </div>', '  </footer>']
    return '\n'.join(out)


def build_footer_en(file_abs):
    d = os.path.dirname(file_abs)
    def ex(r): return os.path.exists(os.path.join(SITE, r))
    tools = [(t, rel(d, f'en/tools/{s}.html')) for t, s in [
        ('Calibration curve', 'calibration-curve-calculator'), ('LOD and LOQ', 'lod-loq-calculator'),
        ('Concentrated acid dilution', 'concentrated-acid-dilution-calculator'), ('Karl Fischer', 'karl-fischer-calculator')]
        if ex(f'en/tools/{s}.html')]
    tools.append(('All tools', '/en/#tools'))
    proyecto = []
    if ex('en/about.html'): proyecto.append(('About', rel(d, 'en/about.html')))
    if ex('en/downloads.html'): proyecto.append(('Downloads', rel(d, 'en/downloads.html')))
    if ex('en/contact.html'): proyecto.append(('Contact', rel(d, 'en/contact.html')))
    proyecto.append(('Privacy', rel(d, 'en/privacy.html')))
    proyecto.append(('Terms of use', rel(d, 'en/terms.html')) if ex('en/terms.html')
                    else ('Terms of use (Spanish)', rel(d, 'terminos-de-uso.html')))
    about = rel(d, 'en/about.html') if ex('en/about.html') else rel(d, 'sobre-el-proyecto.html')
    marca = ('          <a href="/en/" class="footer__logo">Quim<span>Calc</span></a>\n'
             '          <p class="footer__texto">Free calculators for the chemistry lab. Made by '
             f'<a href="{about}" lang="es">Sebastián Yedro</a>.</p>\n'
             '          <p class="footer__texto"><a href="https://www.linkedin.com/in/sebastian-yedro" target="_blank" rel="noopener">LinkedIn</a></p>')
    cols = [('Tools', tools)]
    blog = [(t, rel(d, f'en/blog/{s}.html')) for t, s in [
        ('Standardize NaOH with KHP', 'how-to-standardize-naoh-with-khp'), ('1 M HCl from 37% HCl', 'how-to-prepare-1m-hcl-from-37-hcl'),
        ('Grubbs vs Dixon Q test', 'grubbs-vs-dixon-q-test'), ('Beer-Lambert law', 'beer-lambert-law')]
        if ex(f'en/blog/{s}.html')]
    if ex('en/blog/index.html'):
        blog.append(('All articles', rel(d, 'en/blog/index.html')))
        cols.append(('From the blog', blog))
    cols.append(('Project', proyecto))
    return _footer(cols, marca,
                   '© 2026 QuimCalc — Tools for the chemistry lab.', 'Footer links')


def build_header(file_abs, pares=None):
    pares = pares if pares is not None else i18n.pares()
    d = os.path.dirname(file_abs)
    rel_site = os.path.relpath(file_abs, SITE).replace(os.sep, '/')
    if i18n.es_ingles(rel_site):
        return build_header_en(file_abs, pares)

    is_root_index = (rel_site == 'index.html')
    in_herramientas = rel_site.startswith('herramientas/')
    in_blog = rel_site == 'blog/index.html' or rel_site.startswith('blog/posts/')

    logo     = enlace(d, 'index.html')
    # En el index raíz, "Herramientas" apunta al ancla local de la misma página.
    herr     = '#herramientas' if is_root_index else enlace(d, 'index.html') + '#herramientas'
    blog     = rel(d, 'blog/index.html')
    sobre    = rel(d, 'sobre-el-proyecto.html')
    contacto = rel(d, 'contacto.html')
    descargas = rel(d, 'descargas.html')

    a_herr  = ' class="activo"' if in_herramientas else ''
    a_blog  = ' class="activo"' if in_blog else ''
    a_sobre = ' class="activo"' if rel_site == 'sobre-el-proyecto.html' else ''
    a_cont  = ' class="activo"' if rel_site == 'contacto.html' else ''
    a_desc  = ' class="activo"' if rel_site == 'descargas.html' else ''

    return (
        '  <header class="header">\n'
        '    <div class="contenedor">\n'
        '      <div class="header__inner">\n'
        f'        <a href="{logo}" class="header__logo">Quim<span>Calc</span></a>\n'
        '        <nav class="header__nav" aria-label="Navegación principal">\n'
        f'          <a href="{herr}"{a_herr}>Herramientas</a>\n'
        f'          <a href="{blog}"{a_blog}>Blog</a>\n'
        f'          <a href="{descargas}"{a_desc}>Descargas</a>\n'
        f'          <a href="{sobre}"{a_sobre}>Sobre el proyecto</a>\n'
        f'          <a href="{contacto}"{a_cont}>Contacto</a>\n'
        + selector_idioma(file_abs, pares) +
        '        </nav>\n'
        '      </div>\n'
        '    </div>\n'
        '  </header>'
    )


def build_footer(file_abs):
    if i18n.es_ingles(os.path.relpath(file_abs, SITE)):
        return build_footer_en(file_abs)
    d = os.path.dirname(file_abs)
    h = lambda slug: rel(d, f'herramientas/{slug}.html')
    b = lambda slug: rel(d, f'blog/posts/{slug}.html')
    # Las más visitadas según Vercel Analytics (noviembre 2026)
    herramientas = [('Tabla de indicadores', h('tabla-indicadores')), ('Curva de calibración', h('curva-calibracion')),
                    ('Conversor ppm ↔ mg/L', h('conversor-ppm-mgl')), ('Conversor de concentración', h('conversor-concentracion')),
                    ('Tabla de pKa', h('tabla-pka')), ('Ver las 27 herramientas', '/#herramientas')]
    blog = [('Estandarizar NaOH con biftalato', b('estandarizacion-naoh-factor-correccion')), ('Normalidad vs. molaridad', b('normalidad-vs-molaridad')),
            ('Qué son las ppm', b('que-son-las-ppm-y-como-convertirlas')), ('Preparar una solución estándar', b('como-preparar-soluciones-estandar-correctamente')),
            ('Todos los artículos', rel(d, 'blog/index.html'))]
    proyecto = [('Sobre el proyecto', rel(d, 'sobre-el-proyecto.html')), ('Descargas', rel(d, 'descargas.html')),
                ('Contacto', rel(d, 'contacto.html')),
                ('Privacidad', rel(d, 'politicas-de-privacidad.html')), ('Términos de uso', rel(d, 'terminos-de-uso.html'))]
    marca = ('          <a href="/" class="footer__logo">Quim<span>Calc</span></a>\n'
             '          <p class="footer__texto">Herramientas gratuitas para el laboratorio químico. Hecho por '
             f'<a href="{rel(d, "sobre-el-proyecto.html")}#sobre-mi">Sebastián Yedro</a>.</p>\n'
             '          <p class="footer__texto"><a href="https://www.linkedin.com/in/sebastian-yedro" target="_blank" rel="noopener">LinkedIn</a></p>')
    return _footer([('Herramientas', herramientas), ('Del blog', blog), ('Proyecto', proyecto)], marca,
                   '© 2026 QuimCalc — Herramientas para laboratorio químico.', 'Links del pie de página')


HEADER_RE = re.compile(r'[ \t]*<header class="header">.*?</header>', re.S)
FOOTER_RE = re.compile(r'[ \t]*<footer class="footer">.*?</footer>', re.S)


def target_files():
    files = []
    for dirpath, dirnames, filenames in os.walk(SITE):
        parts = dirpath.split(os.sep)
        if 'admin' in parts or 'node_modules' in parts:
            continue
        for fn in filenames:
            if fn.endswith('.html') and fn != 'offline.html':
                files.append(os.path.join(dirpath, fn))
    return sorted(files)


def process(write=False):
    changed = 0
    pares = i18n.pares()
    for f in target_files():
        t = open(f, encoding='utf-8').read()
        if '<header class="header">' not in t:
            continue
        new = HEADER_RE.sub(lambda m: build_header(f, pares), t, count=1)
        new = FOOTER_RE.sub(lambda m: build_footer(f), new, count=1)
        if new != t:
            changed += 1
            rel_f = os.path.relpath(f, ROOT)
            if write:
                open(f, 'w', encoding='utf-8').write(new)
            else:
                diff = difflib.unified_diff(
                    t.splitlines(), new.splitlines(),
                    fromfile=rel_f, tofile=rel_f + ' (nuevo)', lineterm='')
                print('\n'.join(diff))
                print()
    print(f'=== {"ESCRITO" if write else "DRY-RUN"}: {changed} archivo(s) con cambios ===')


if __name__ == '__main__':
    process(write='--write' in sys.argv)
