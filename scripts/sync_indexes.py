#!/usr/bin/env python3
"""
sync_indexes.py — QuimCalc
=============================
Regenera automáticamente los índices del sitio a partir de
data/posts.json y data/tools.json.

Qué actualiza:
  - blog/index.html   → lista de posts + contadores de categorías en sidebar
  - sitemap.xml       → todas las URLs, con la fecha del último cambio real
                        del contenido (<main>) de cada página, según git
  - sw.js             → PRECACHE_URLS + incrementa versión de caché
  - hreflang          → <link rel="alternate"> en cada par español ↔ inglés
  - en/index.html     → lista de herramientas traducidas (si existe)

Uso:
  python scripts/sync_indexes.py

Cuando agregar una entrada:
  • Post  → agregar objeto a data/posts.json y ejecutar este script
  • Tool  → agregar objeto a data/tools.json y ejecutar este script
"""

import json
import re
import os
import subprocess
import sys
from datetime import date
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import i18n  # noqa: E402  (pares español ↔ inglés)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'quimcalc')
DATA = os.path.join(ROOT, 'data')


def load(filename):
    with open(os.path.join(DATA, filename), encoding='utf-8') as f:
        return json.load(f)


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def write(path, content):
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)


# ── 1. blog/index.html ────────────────────────────────────────────
def build_post_card(p):
    cat_style = f' style="color: {p["category_color"]};"' if p.get('category_color') else ''
    return f"""\
            <article>
              <a href="posts/{p['slug']}.html" class="post-card" data-categoria="{p['category']}">
                <img src="../blog/posts/{p['image']}" alt="{p['image_alt']}" class="post-card__imagen" loading="lazy" width="600" height="200">
                <span class="post-card__categoria"{cat_style}>{p['category']}</span>
                <h2 class="post-card__titulo">{p['title']}</h2>
                <p class="post-card__resumen">
                  {p['description']}
                </p>
                <div class="post-card__meta">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span>{p['date']}</span>
                  <span>·</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span>{p['minutes']} min de lectura</span>
                </div>
                <span class="post-card__leer-mas">Leer artículo →</span>
              </a>
            </article>"""


def build_sidebar_categorias(posts, categorias):
    """Genera la lista de categorías del sidebar desde data/categorias.json.
       Incluye una opción 'Todas' para resetear el filtro (ver js/blog-filtro.js)."""
    counts = Counter(p['category'] for p in posts)
    items = [
        '              <li>\n'
        f'                <a href="#" data-categoria="">Todas <span class="count">{len(posts)}</span></a>\n'
        '              </li>'
    ]
    for c in categorias:
        nombre = c['nombre']
        items.append(
            '              <li>\n'
            f'                <a href="#" data-categoria="{nombre}">{nombre} '
            f'<span class="count">{counts.get(nombre, 0)}</span></a>\n'
            '              </li>'
        )
    return (
        '<ul class="categorias-lista" role="list">\n'
        + '\n'.join(items)
        + '\n            </ul>'
    )


def update_blog_index(posts, categorias):
    path = os.path.join(SITE, 'blog', 'index.html')
    content = read(path)

    # Reemplazar bloque de posts entre marcadores
    cards = '\n\n'.join(build_post_card(p) for p in posts)
    new_lista = (
        '          <div class="lista-posts">\n\n'
        + cards
        + '\n\n          </div>'
    )
    content = re.sub(
        # [ \t]* incluye la sangría previa: si no, cada corrida le suma 10 espacios
        r'[ \t]*<div class="lista-posts">.*?</div>(?=\s*</section>)',
        new_lista,
        content,
        flags=re.DOTALL,
    )

    # Regenerar la lista de categorías del sidebar desde categorias.json
    content = re.sub(
        r'<ul class="categorias-lista".*?</ul>',
        build_sidebar_categorias(posts, categorias),
        content,
        flags=re.DOTALL,
    )

    write(path, content)
    print(f'✓ blog/index.html  — {len(posts)} posts, sidebar de categorías regenerado')


# ── 1b. en/blog/index.html (posts con versión en inglés) ──────────
def build_post_card_en(p, cat_en, color):
    en = p['en']
    cat_style = f' style="color: {color};"' if color else ''
    return f"""\
            <article>
              <a href="{en['slug']}.html" class="post-card" data-categoria="{cat_en}">
                <img src="../../blog/posts/{p['image']}" alt="{en.get('image_alt', '')}" class="post-card__imagen" loading="lazy" width="600" height="200">
                <span class="post-card__categoria"{cat_style}>{cat_en}</span>
                <h2 class="post-card__titulo">{en['title']}</h2>
                <p class="post-card__resumen">
                  {en.get('description', '')}
                </p>
                <div class="post-card__meta">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  <span>{en.get('date', '')}</span>
                  <span>·</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span>{en.get('minutes', p.get('minutes', ''))} min read</span>
                </div>
                <span class="post-card__leer-mas">Read article →</span>
              </a>
            </article>"""


def update_en_blog_index(posts, categorias):
    path = os.path.join(SITE, 'en', 'blog', 'index.html')
    if not os.path.exists(path):
        return
    content = read(path)
    cat_en = {c['nombre']: c.get('en', c['nombre']) for c in categorias}
    color = {c['nombre']: c.get('color') for c in categorias}
    en_posts = [p for p in posts if p.get('en', {}).get('slug')
                and os.path.exists(os.path.join(SITE, 'en', 'blog', p['en']['slug'] + '.html'))]
    # Más recientes primero según la fecha de publicación en inglés
    en_posts.sort(key=lambda p: p['en'].get('date_sort', ''), reverse=True)
    cards = '\n\n'.join(build_post_card_en(p, cat_en.get(p['category'], p['category']),
                                            p.get('category_color') or color.get(p['category']))
                         for p in en_posts)
    content = re.sub(r'[ \t]*<div class="lista-posts">.*?</div>(?=\s*</section>)',
                     '          <div class="lista-posts">\n\n' + cards + '\n\n          </div>',
                     content, flags=re.DOTALL)
    counts = Counter(cat_en.get(p['category'], p['category']) for p in en_posts)
    items = ['              <li>\n'
             f'                <a href="#" data-categoria="">All <span class="count">{len(en_posts)}</span></a>\n'
             '              </li>']
    for c in categorias:
        n = c.get('en', c['nombre'])
        if counts.get(n):
            items.append('              <li>\n'
                         f'                <a href="#" data-categoria="{n}">{n} <span class="count">{counts[n]}</span></a>\n'
                         '              </li>')
    content = re.sub(r'<ul class="categorias-lista".*?</ul>',
                     '<ul class="categorias-lista" role="list">\n' + '\n'.join(items) + '\n            </ul>',
                     content, flags=re.DOTALL)
    write(path, content)
    print(f'✓ en/blog/index.html — {len(en_posts)} posts en inglés')


# ── 2. sitemap.xml ────────────────────────────────────────────────
NOINDEX_RE = re.compile(r'<meta\s+name=["\']robots["\']\s+content=["\'][^"\']*noindex', re.I)


def tiene_noindex(loc):
    """True si el archivo de esa URL pide noindex en su <meta name="robots">."""
    ruta = loc.replace(i18n.DOMINIO + '/', '', 1)
    if ruta == '' or ruta.endswith('/'):
        ruta += 'index.html'
    path = os.path.join(SITE, ruta)
    return os.path.exists(path) and bool(NOINDEX_RE.search(read(path)))


# ── lastmod real (fecha del último cambio del contenido) ──────────
# Google ignora el lastmod de un sitemap si no refleja cambios reales.
# Por eso no se usa "hoy" para todas las URLs: para cada página se busca
# en git el último commit que cambió lo que está dentro de <main>. Los
# cambios que tocan solo el <head> o el header/footer de todo el sitio
# (build_layout.py, etiquetas, scripts) no cuentan como cambio de contenido.
# Si la página tiene cambios sin commitear en <main>, o es nueva, va la
# fecha de hoy. Si git no está disponible, también se usa la de hoy.

_MAIN_RE = re.compile(r'<main\b.*?</main>', re.S)


def _contenido(html):
    m = _MAIN_RE.search(html)
    return m.group(0) if m else html


def _git(*args):
    return subprocess.run(['git', '-C', ROOT, *args], capture_output=True,
                          text=True, encoding='utf-8', check=True).stdout


def fecha_contenido(loc, hoy):
    ruta = loc.replace('https://quimcalc.com/', '', 1)
    if ruta == '' or ruta.endswith('/'):
        ruta += 'index.html'
    path = os.path.join(SITE, ruta)
    repo_rel = 'quimcalc/' + ruta
    if not os.path.exists(path):
        return hoy
    actual = _contenido(read(path))
    try:
        log = _git('log', '--format=%H %cs', '--', repo_rel).split('\n')
    except (OSError, subprocess.CalledProcessError):
        return hoy
    fecha = hoy
    for linea in log:
        if not linea.strip():
            continue
        sha, dia = linea.split()
        try:
            version = _contenido(_git('show', f'{sha}:{repo_rel}'))
        except subprocess.CalledProcessError:
            break
        if version != actual:
            break
        fecha = dia
    return fecha


def update_sitemap(posts, tools):
    today = date.today().strftime('%Y-%m-%d')

    # Cada URL lleva su propio lastmod: la fecha del último cambio real
    # de su contenido (ver fecha_contenido). Los posts sin historial en git
    # usan su date_sort (fecha de publicación).
    static = [
        ('https://quimcalc.com/', '1.0', 'weekly', today),
        ('https://quimcalc.com/blog/index.html', '0.8', 'weekly', today),
        ('https://quimcalc.com/sobre-el-proyecto.html', '0.5', 'monthly', today),
        ('https://quimcalc.com/descargas.html', '0.6', 'monthly', today),
        ('https://quimcalc.com/contacto.html', '0.3', 'monthly', today),
        ('https://quimcalc.com/politicas-de-privacidad.html', '0.3', 'monthly', today),
        ('https://quimcalc.com/terminos-de-uso.html', '0.3', 'monthly', today),
    ]

    tool_urls = [
        (f'https://quimcalc.com/herramientas/{t["slug"]}.html', '0.9', 'monthly', today)
        for t in tools
    ]

    post_urls = [
        (f'https://quimcalc.com/blog/posts/{p["slug"]}.html', '0.7', 'monthly',
         p.get('date_sort') or today)
        for p in posts
    ]

    # Versiones en inglés existentes, con la misma prioridad que su par
    pares = i18n.pares()
    url_en = {i18n.url(es): i18n.url(en) for es, en in pares.items()}
    en_urls = [(url_en[loc], pr, fq, lm) for loc, pr, fq, lm in static + tool_urls + post_urls
               if loc in url_en]

    all_urls = static + tool_urls + post_urls + en_urls
    fecha_post = {loc: lm for loc, _, _, lm in post_urls}
    all_urls = [(loc, pr, fq, fecha_contenido(loc, fecha_post.get(loc, today)))
                for loc, pr, fq, lm in all_urls]

    # Fuera del sitemap las páginas con <meta name="robots" content="noindex">
    # (privacidad y términos, en ambos idiomas): Search Console marca como
    # error enviar en el sitemap una URL que pide no ser indexada.
    excluidas = [loc for loc, *_ in all_urls if tiene_noindex(loc)]
    all_urls = [u for u in all_urls if u[0] not in excluidas]
    for loc in excluidas:
        print(f'  · sin sitemap (noindex): {loc}')

    # Cada par lleva sus alternates (es, en, x-default → español)
    alt_de = {}
    for es_u, en_u in url_en.items():
        bloque = (f'    <xhtml:link rel="alternate" hreflang="es" href="{es_u}"/>\n'
                  f'    <xhtml:link rel="alternate" hreflang="en" href="{en_u}"/>\n'
                  f'    <xhtml:link rel="alternate" hreflang="x-default" href="{es_u}"/>\n')
        alt_de[es_u] = alt_de[en_u] = bloque

    entries = '\n'.join(
        f'  <url>\n'
        f'    <loc>{loc}</loc>\n'
        + alt_de.get(loc, '') +
        f'    <lastmod>{lastmod}</lastmod>\n'
        f'    <changefreq>{freq}</changefreq>\n'
        f'    <priority>{priority}</priority>\n'
        f'  </url>'
        for loc, priority, freq, lastmod in all_urls
    )

    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
        'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
        + entries
        + '\n</urlset>\n'
    )

    write(os.path.join(SITE, 'sitemap.xml'), sitemap)
    print(f'✓ sitemap.xml      — {len(all_urls)} URLs, lastmod del último cambio real de cada página')


# ── 2b. hreflang en cada par español ↔ inglés ──────────────────────
HREF_RE = re.compile(r'\n?[ \t]*<!-- hreflang -->.*?<!-- /hreflang -->', re.S)


def update_hreflang():
    pares = i18n.pares()
    rutas = {}
    for es, en in pares.items():
        rutas[es] = rutas[en] = (es, en)
    n = 0
    for dirpath, _, files in os.walk(SITE):
        if 'admin' in dirpath.split(os.sep) or 'node_modules' in dirpath.split(os.sep):
            continue
        for fn in files:
            if not fn.endswith('.html'):
                continue
            f = os.path.join(dirpath, fn)
            ruta = os.path.relpath(f, SITE).replace(os.sep, '/')
            t = read(f)
            nuevo = HREF_RE.sub('', t)
            if ruta in rutas:
                es, en = rutas[ruta]
                bloque = ('\n  <!-- hreflang -->\n'
                          f'  <link rel="alternate" hreflang="es" href="{i18n.url(es)}">\n'
                          f'  <link rel="alternate" hreflang="en" href="{i18n.url(en)}">\n'
                          f'  <link rel="alternate" hreflang="x-default" href="{i18n.url(es)}">\n'
                          '  <!-- /hreflang -->')
                m = re.search(r'<link rel="canonical"[^>]*>', nuevo)
                if not m:
                    print(f'  ⚠ {ruta}: sin canonical, no se agregó hreflang')
                    continue
                nuevo = nuevo[:m.end()] + bloque + nuevo[m.end():]
            if nuevo != t:
                write(f, nuevo)
                n += 1
    print(f'✓ hreflang         — {len(pares)} pares, {n} archivo(s) actualizados')


# ── 2c. Home en inglés: lista de herramientas traducidas ───────────
def update_en_home(tools):
    path = os.path.join(SITE, 'en', 'index.html')
    if not os.path.exists(path):
        return
    content = read(path)
    items = []
    for t in tools:
        en = t.get('en') or {}
        if not en.get('slug') or not os.path.exists(os.path.join(SITE, 'en', 'tools', en['slug'] + '.html')):
            continue
        items.append(
            f'          <a href="tools/{en["slug"]}.html" class="indice-item" role="listitem">\n'
            f'            <div class="indice-item__icono" aria-hidden="true">\n'
            f'              {t.get("icon_svg", "")}\n'
            f'            </div>\n'
            f'            <span class="indice-item__texto">{en.get("title", en["slug"])}</span>\n'
            f'            <span class="indice-item__flecha" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg></span>\n'
            f'          </a>')
    bloque = '<!-- EN_TOOLS -->\n' + '\n'.join(items) + '\n          <!-- /EN_TOOLS -->'
    content = re.sub(r'<!-- EN_TOOLS -->.*?<!-- /EN_TOOLS -->', bloque, content, flags=re.S)
    write(path, content)
    print(f'✓ en/index.html    — {len(items)} herramienta(s) en inglés')


# ── 2c. Portada en español: herramientas agrupadas, buscador y las más usadas ──
CATEGORIAS = ['Concentración y diluciones', 'Conversores', 'pH y volumetría', 'Calidad y estadística', 'Tablas de referencia']
# Las más visitadas según Vercel Analytics (noviembre 2026)
MAS_USADAS = ['tabla-indicadores', 'curva-calibracion', 'conversor-ppm-mgl', 'conversor-concentracion', 'tabla-pka']
# Orden dentro de cada categoría (de lo más básico a lo más específico); lo no listado va al final
ORDEN_PORTADA = ['calculadora-molaridad', 'calculadora-normalidad', 'concentracion-pp', 'masa-molar', 'solucion-desde-solido',
                 'calculadora-diluciones', 'diluciones-seriadas', 'diluciones-reactivo-comercial',
                 'conversor-ppm-mgl', 'conversor-concentracion', 'dureza-agua', 'conversor-temperatura',
                 'calculadora-ph', 'calculadora-buffers', 'calculadora-titulacion', 'factor-correccion-estandarizacion',
                 'calculadora-karl-fischer', 'calculadora-rendimiento',
                 'curva-calibracion', 'lod-loq', 'incertidumbre', 'recuperacion-error', 'estadistica-laboratorio',
                 'tabla-indicadores', 'tabla-pka', 'tabla-periodica', 'tabla-solubilidad']


def update_es_home(tools):
    path = os.path.join(SITE, 'index.html')
    content = read(path)
    if '<!-- ES_TOOLS -->' not in content:
        return
    por_slug = {t['slug']: t for t in tools}
    nombre = lambda t: t.get('nombre_portada') or t['title']

    def item(t, ind):
        return (f'{ind}<a href="herramientas/{t["slug"]}.html" class="indice-item" role="listitem">\n'
                f'{ind}  <div class="indice-item__icono" aria-hidden="true">\n'
                f'{ind}    {t.get("icon_svg", "")}\n'
                f'{ind}  </div>\n'
                f'{ind}  <span class="indice-item__texto">{nombre(t)}</span>\n'
                f'{ind}  <span class="indice-item__flecha" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg></span>\n'
                f'{ind}</a>')

    partes = ['<!-- ES_TOOLS -->',
              '        <div class="buscador-herramientas">',
              '          <label for="buscar-herramienta" class="sr-only">Buscar una herramienta</label>',
              '          <input type="search" id="buscar-herramienta" class="buscador-herramientas__input" '
              'placeholder="Buscar: molaridad, ppm, pH, titulación…" autocomplete="off">',
              '          <p class="buscador-herramientas__vacio" id="buscar-sin-resultados" hidden>'
              'No encontramos esa herramienta. <a href="contacto.html">Sugiérela</a>.</p>',
              '        </div>',
              '        <div class="mas-usadas" aria-label="Las más usadas">',
              '          <span class="mas-usadas__titulo">Las más usadas:</span>']
    for slug in MAS_USADAS:
        t = por_slug.get(slug)
        if t:
            partes.append(f'          <a href="herramientas/{slug}.html" class="mas-usadas__chip">{nombre(t)}</a>')
    partes.append('        </div>')
    for cat in CATEGORIAS:
        grupo = sorted((t for t in tools if t.get('categoria') == cat),
                       key=lambda t: ORDEN_PORTADA.index(t['slug']) if t['slug'] in ORDEN_PORTADA else 999)
        if not grupo:
            continue
        cid = re.sub(r'[^a-z]+', '-', cat.lower().translate(str.maketrans('áéíóúñ', 'aeioun'))).strip('-')
        partes.append(f'        <div class="categoria-herramientas" data-categoria="{cid}">')
        partes.append(f'          <h3 class="categoria-herramientas__titulo" id="cat-{cid}">{cat}</h3>')
        partes.append(f'          <div class="indice-herramientas" role="list" aria-labelledby="cat-{cid}">')
        partes += [item(t, '            ') for t in grupo]
        partes.append('          </div>')
        partes.append('        </div>')
    sin_cat = [t['slug'] for t in tools if t.get('categoria') not in CATEGORIAS]
    if sin_cat:
        print(f'  ⚠ herramientas sin categoría (no salen en la portada): {sin_cat}')
    partes.append('        <!-- /ES_TOOLS -->')
    content = re.sub(r'<!-- ES_TOOLS -->.*?<!-- /ES_TOOLS -->', '\n'.join(partes), content, flags=re.S)
    write(path, content)
    print(f'✓ index.html       — {sum(1 for t in tools if t.get("categoria") in CATEGORIAS)} herramientas en {len(CATEGORIAS)} categorías')


# ── 3. sw.js ──────────────────────────────────────────────────────
def bump_sw_version(content):
    def _bump(m):
        major, minor = m.group(1), m.group(2)
        return f"'v{major}.{str(int(minor) + 1).zfill(3)}'"
    return re.sub(r"'v(\d+)\.(\d+)'", _bump, content, count=1)


def update_sw(tools):
    path = os.path.join(SITE, 'sw.js')
    content = read(path)

    content = bump_sw_version(content)

    static_urls = [
        "  '/'",                                      # /index.html redirige a / (vercel.json): no se precachea
        "  '/styles.css'",
        "  '/assets/site.webmanifest'",
        "  '/js/entrada-decimal.js'",
        "  '/js/formato-numero.js'",                  # QCFormato: lo usan varias calculadoras
        "  '/js/medicion.js'",                        # evento «calcular» de GA4 en las calculadoras
        "  '/herramientas/js/masas-atomicas.js'",     # masas atómicas (masa molar)
    ]

    tool_htmls = [
        f"  '/herramientas/{t['slug']}.html'"
        for t in tools if t.get('precache')
    ]

    tool_js = [
        "  '/herramientas/js/{}'".format(t['js'])
        for t in tools if t.get('precache') and t.get('js')
    ]

    icons = [
        "  '/assets/android-chrome-192x192.png'",
        "  '/assets/android-chrome-512x512.png'",
        "  '/offline.html'",
    ]

    all_lines = static_urls + tool_htmls + tool_js + icons
    new_precache = 'const PRECACHE_URLS = [\n' + ',\n'.join(all_lines) + ',\n];'

    content = re.sub(
        r'const PRECACHE_URLS = \[.*?\];',
        new_precache,
        content,
        flags=re.DOTALL,
    )

    write(path, content)
    print('✓ sw.js            — PRECACHE actualizado, versión incrementada')


# ── Main ──────────────────────────────────────────────────────────
def main():
    posts = load('posts.json')
    tools = load('tools.json')
    categorias = load('categorias.json')

    # Ordenar posts por fecha descendente
    posts.sort(key=lambda p: p.get('date_sort', ''), reverse=True)

    update_blog_index(posts, categorias)
    update_en_blog_index(posts, categorias)
    update_sitemap(posts, tools)
    update_hreflang()
    update_en_home(tools)
    update_es_home(tools)
    update_sw(tools)

    print('\nListo. Todos los índices sincronizados.')


if __name__ == '__main__':
    main()
