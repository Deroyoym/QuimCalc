#!/usr/bin/env python3
# ============================================================
# build_profundizar_en.py — Bloque «Further reading» en las herramientas en inglés
# ------------------------------------------------------------
# Las herramientas en español tienen un bloque «Para profundizar» con
# artículos relacionados. Este script arma el mismo bloque en la versión
# inglesa de cada herramienta, a partir del español, para que los dos
# idiomas no se desfasen:
#
#   - Cada enlace del bloque español se cambia por su par en inglés
#     (post o herramienta) si existe; si no, se deja el enlace en
#     español con la marca «(in Spanish)».
#   - El texto después del enlace sale de la versión inglesa: la primera
#     oración de la descripción del post (data/posts.json) o de la meta
#     description de la herramienta.
#   - Si la página inglesa ya tiene el bloque, se reemplaza; si no, se
#     agrega después del último bloque «Related tools» o, si no hay, al
#     final de la sección educativa.
#
# Uso:
#   python3 scripts/build_profundizar_en.py           # dry-run
#   python3 scripts/build_profundizar_en.py --write    # escribe los cambios
# ============================================================
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import i18n  # noqa: E402

ROOT = i18n.ROOT
SITE = i18n.SITE

BLOQUE_RE = re.compile(r'([ \t]*)<div class="bloque-blog-relacionado bloque-profundizar">.*?</div>\n', re.S)
ITEM_RE = re.compile(r'<li><a href="([^"]+)"[^>]*>(.*?)</a>(.*?)</li>', re.S)


def primera_oracion(texto):
    texto = texto.strip()
    m = re.match(r'(.+?[.!?])(\s|$)', texto)
    return (m.group(1) if m else texto).rstrip('.')


def descripcion_en(ruta_en):
    """Primera oración de la descripción de una página inglesa (posts.json o meta description)."""
    for p in json.load(open(os.path.join(ROOT, 'data', 'posts.json'), encoding='utf-8')):
        en = p.get('en') or {}
        if en.get('slug') and ruta_en == f"en/blog/{en['slug']}.html":
            return en['title'], primera_oracion(en.get('description', ''))
    t = open(os.path.join(SITE, ruta_en), encoding='utf-8').read()
    titulo = re.search(r'<h1[^>]*>(.*?)</h1>', t, re.S)
    desc = re.search(r'<meta name="description" content="([^"]+)"', t)
    titulo = re.sub(r'<[^>]+>', '', titulo.group(1)).strip() if titulo else ruta_en
    return html.unescape(titulo), primera_oracion(html.unescape(desc.group(1))) if desc else ''


def bloque_en(ruta_es, ruta_en, items, sangria):
    pares = i18n.pares()
    d_es = os.path.dirname(os.path.join(SITE, ruta_es))
    d_en = os.path.dirname(os.path.join(SITE, ruta_en))
    lineas = []
    for href, texto, cola in items:
        destino_es = os.path.relpath(os.path.normpath(os.path.join(d_es, href.split('#')[0])), SITE).replace(os.sep, '/')
        destino_en = pares.get(destino_es)
        if destino_en:
            titulo, desc = descripcion_en(destino_en)
            rel = os.path.relpath(os.path.join(SITE, destino_en), d_en).replace(os.sep, '/')
            lineas.append(f'<li><a href="{rel}">{titulo}</a>: {desc[:1].lower() + desc[1:] if desc else ""}.</li>'
                          .replace(': .</li>', '</li>'))
        else:
            rel = os.path.relpath(os.path.join(SITE, destino_es), d_en).replace(os.sep, '/')
            lineas.append(f'<li><a href="{rel}" hreflang="es" lang="es">{texto}</a> (in Spanish)</li>')
    return (f'{sangria}<div class="bloque-blog-relacionado bloque-profundizar">\n'
            f'{sangria}  <p class="bloque-blog-relacionado__etiqueta">Further reading</p>\n'
            f'{sangria}  <ul class="otras-conversiones">\n'
            + ''.join(f'{sangria}    {l}\n' for l in lineas)
            + f'{sangria}  </ul>\n{sangria}</div>\n')


def insertar(t, nuevo):
    if BLOQUE_RE.search(t):
        return BLOQUE_RE.sub(lambda m: nuevo, t, count=1)
    # Después del último «Related tools»
    ultimos = list(re.finditer(r'[ \t]*<div class="bloque-blog-relacionado">.*?</div>\n', t, re.S))
    if ultimos:
        fin = ultimos[-1].end()
        return t[:fin] + '\n' + nuevo + t[fin:]
    # Si no hay, al cerrar la sección educativa
    m = re.search(r'(<section class="seccion-educativa".*?</section>\n)', t, re.S)
    if not m:
        raise SystemExit('sin sección educativa')
    return t[:m.end()] + '\n' + nuevo + t[m.end():]


def process(write=False):
    cambios = 0
    for ruta_es, ruta_en in sorted(i18n.pares().items()):
        if not ruta_es.startswith('herramientas/'):
            continue
        t_es = open(os.path.join(SITE, ruta_es), encoding='utf-8').read()
        m = BLOQUE_RE.search(t_es)
        if not m:
            continue
        items = ITEM_RE.findall(m.group(0))
        f_en = os.path.join(SITE, ruta_en)
        t_en = open(f_en, encoding='utf-8').read()
        previo = BLOQUE_RE.search(t_en)
        sangria = previo.group(1) if previo else '      '
        nuevo = insertar(t_en, bloque_en(ruta_es, ruta_en, items, sangria))
        if nuevo != t_en:
            cambios += 1
            print(('escrito   ' if write else 'cambiaría ') + ruta_en)
            if write:
                open(f_en, 'w', encoding='utf-8').write(nuevo)
    print(f'=== {"ESCRITO" if write else "DRY-RUN"}: {cambios} archivo(s) con cambios ===')


if __name__ == '__main__':
    process(write='--write' in sys.argv)
