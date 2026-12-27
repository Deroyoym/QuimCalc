#!/usr/bin/env python3
# ============================================================
# chequeo_publicacion.py — Controles de indexación y etiquetas
# ------------------------------------------------------------
# Revisa las páginas publicadas (quimcalc/ sin admin/ ni node_modules/,
# igual que .vercelignore):
#   1. ningún href a index.html (salvo blog/index.html, cuyo canonical
#      es /blog/index.html) ni a en/index.html, y ningún JSON-LD con esas
#      URLs (redirigen, y Google las informa como «Página con redirección»);
#   2. las URLs del sitemap existen como archivo y no tienen noindex;
#   3. los enlaces de herramientas al blog apuntan a archivos que existen;
#   4. la etiqueta de AdSense no aparece en ninguna página mientras
#      ADSENSE_ACTIVO sea False, y aparece una sola vez si es True;
#   5. ads.txt existe en la raíz publicada;
#   6. gtag.js: loader y config una vez, y el Consent Mode por región
#      va antes de gtag.js (y de AdSense, si está activo).
# Uso:  python3 scripts/chequeo_publicacion.py   (sale con 1 si algo falla)
# ============================================================
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'quimcalc')
DOMINIO = 'https://quimcalc.com/'
# Etiqueta sacada en diciembre de 2026 hasta que convenga pedir la revisión de
# AdSense. ads.txt se conserva. Para volver: revertir ese commit.
ADSENSE_ACTIVO = False
ADSENSE = ('<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
           '?client=ca-pub-6257588891834572" crossorigin="anonymous"></script>')
ADS_TXT = 'google.com, pub-6257588891834572, DIRECT, f08c47fec0942fa0'
# Sin etiquetas de Google a propósito: página offline del service worker,
# archivo de verificación de Search Console (su contenido no se toca) y la
# página interna que excluye un dispositivo de Google Analytics.
SIN_ETIQUETAS = {'offline.html', 'google3c7b1d6ccb347f0a.html', 'interno.html'}

fallos = []


def paginas():
    for dp, dn, fn in os.walk(SITE):
        partes = os.path.relpath(dp, SITE).split(os.sep)
        if partes[0] in ('admin', 'node_modules'):
            continue
        for f in fn:
            if f.endswith('.html'):
                yield os.path.relpath(os.path.join(dp, f), SITE).replace(os.sep, '/')


def leer(ruta):
    with open(os.path.join(SITE, ruta), encoding='utf-8') as f:
        return f.read()


def destino(pagina, href):
    href = href.split('#')[0].split('?')[0]
    if href.startswith('/'):
        return href[1:]
    return os.path.normpath(os.path.join(os.path.dirname(pagina), href)).replace(os.sep, '/')


todas = sorted(paginas())

# 1. href a index.html
HREF = re.compile(r'''href\s*=\s*["']([^"']*index\.html[^"']*)["']''')
a_portada, a_blog = [], 0
for p in todas:
    for h in HREF.findall(leer(p)):
        if h.startswith('http'):
            continue
        d = destino(p, h)
        if d in ('blog/index.html', 'en/blog/index.html'):
            a_blog += 1
        else:
            a_portada.append(f'{p} → {h}')
print(f'1. href a index.html / en/index.html: {len(a_portada)}'
      f'  (a blog/index.html, intencionales: {a_blog})')
fallos += [f'href a portada: {x}' for x in a_portada]
PORTADA_ABS = re.compile(r'https://quimcalc\.com/(?:en/)?index\.html')
a_portada_abs = [p for p in todas if PORTADA_ABS.search(leer(p))]
print(f'   URL absoluta a index.html (JSON-LD, og, canonical): {len(a_portada_abs)}')
fallos += [f'URL absoluta a index.html: {x}' for x in a_portada_abs]

# 2. sitemap
sitemap = open(os.path.join(SITE, 'sitemap.xml'), encoding='utf-8').read()
locs = re.findall(r'<loc>([^<]+)</loc>', sitemap)
NOINDEX = re.compile(r'<meta\s+name=["\']robots["\']\s+content=["\'][^"\']*noindex', re.I)
mal = []
for loc in locs:
    ruta = loc.replace(DOMINIO, '', 1)
    if ruta == '' or ruta.endswith('/'):
        ruta += 'index.html'
    if not os.path.exists(os.path.join(SITE, ruta)):
        mal.append(f'{loc}: no existe')
    elif NOINDEX.search(leer(ruta)):
        mal.append(f'{loc}: tiene noindex')
print(f'2. sitemap: {len(locs)} URLs, {len(mal)} con problemas')
fallos += [f'sitemap: {x}' for x in mal]

# 3. enlaces de herramientas al blog
rotos, n = [], 0
for p in todas:
    if not p.startswith('herramientas/'):
        continue
    for h in HREF.findall(leer(p)) + re.findall(r'href="(\.\./blog/posts/[^"#]+)', leer(p)):
        if '/blog/posts/' not in h and not h.startswith('../blog/posts/'):
            continue
        n += 1
        if not os.path.exists(os.path.join(SITE, destino(p, h))):
            rotos.append(f'{p} → {h}')
print(f'3. enlaces herramientas → blog: {n}, rotos: {len(rotos)}')
fallos += [f'enlace roto: {x}' for x in rotos]

# 4 y 6. AdSense y gtag
mal_ads, mal_gtag = [], []
for p in todas:
    if p in SIN_ETIQUETAS:
        continue
    t = leer(p)
    veces = 1 if ADSENSE_ACTIVO else 0
    if t.count('adsbygoogle.js') != veces or t.count(ADSENSE) != veces or '<ins class="adsbygoogle"' in t:
        mal_ads.append(p)
    loader = t.count('<script async src="https://www.googletagmanager.com/gtag/js?id=G-JPQ3QTH9BN"></script>')
    config = t.count("gtag('config', 'G-JPQ3QTH9BN');")
    reg = t.find("region: ['AT'")
    gtag_js = t.find('googletagmanager.com/gtag/js')
    orden = reg < t.find('adsbygoogle.js') < gtag_js if ADSENSE_ACTIVO else reg < gtag_js
    if loader != 1 or config != 1 or t.count("gtag('js', new Date());") != 1 or reg < 0 \
            or not orden \
            or t.count("gtag('consent', 'default'") != 2:
        mal_gtag.append(p)
con = len(todas) - len(SIN_ETIQUETAS)
print(f'4. AdSense {"una sola vez y sin bloques de anuncios" if ADSENSE_ACTIVO else "ausente (sacado a propósito)"}: {con - len(mal_ads)}/{con} páginas'
      f'  (excluidas a propósito: {", ".join(sorted(SIN_ETIQUETAS))})')
print(f'6. gtag intacto (loader + js + config una vez) y Consent Mode por región antes de gtag.js:'
      f' {con - len(mal_gtag)}/{con} páginas')
fallos += [f'AdSense: {x}' for x in mal_ads] + [f'gtag: {x}' for x in mal_gtag]

# 5. ads.txt
ads = os.path.join(SITE, 'ads.txt')
ok_ads = os.path.exists(ads) and ADS_TXT in open(ads, encoding='utf-8').read()
print(f'5. ads.txt en la raíz publicada: {"sí" if ok_ads else "NO"}')
if not ok_ads:
    fallos.append('ads.txt ausente o con otro contenido')

print()
for f in fallos:
    print('✗', f)
print('Todo bien.' if not fallos else f'{len(fallos)} problema(s).')
sys.exit(1 if fallos else 0)
