# Guía de contenido — QuimCalc

Paso a paso para agregar posts nuevos, herramientas nuevas y mantener el sitio actualizado.

---

## Índice

1. [Agregar un post nuevo](#1-agregar-un-post-nuevo)
2. [Agregar una herramienta nueva](#2-agregar-una-herramienta-nueva)
3. [Sincronizar los índices automáticamente](#3-sincronizar-los-índices-automáticamente)
4. [Publicar los cambios](#4-publicar-los-cambios)
5. [Referencia rápida de archivos](#5-referencia-rápida-de-archivos)
6. [Versión en inglés (/en/)](#6-versión-en-inglés-en)

---

## 1. Agregar un post nuevo

### Paso 1 — Crear el archivo HTML del post

Copiá un post reciente como base y renombralo con el slug del artículo (después reemplazá su contenido):

```bash
cp quimcalc/blog/posts/estandarizacion-naoh-factor-correccion.html quimcalc/blog/posts/nombre-del-articulo.html
```

**Convención del nombre de archivo:**
- Todo en minúsculas, sin acentos
- Palabras separadas por guiones
- Descriptivo y orientado a búsqueda
- Ejemplos: `como-calcular-ph-acidos-debiles.html`, `que-es-la-normalidad.html`

### Paso 2 — Completar el contenido del post

Abrí el archivo y reemplazá todo lo que está entre `[CORCHETES]` con el contenido real. Los bloques más importantes:

**En el `<head>`:**
```html
<title>[TÍTULO DEL POST] | QuimCalc</title>
<meta name="description" content="[DESCRIPCIÓN DE 150-160 CARACTERES]">
<meta property="og:title" content="[TÍTULO DEL POST] | QuimCalc">
<meta property="og:description" content="[DESCRIPCIÓN]">
<link rel="canonical" href="https://quimcalc.com/blog/posts/nombre-del-articulo.html">
```

**JSON-LD del post (en el `<head>`):**
```json
{
  "@type": "BlogPosting",
  "headline": "[TÍTULO]",
  "datePublished": "2026-06-10",
  "dateModified": "2026-06-10",
  "description": "[DESCRIPCIÓN]",
  "inLanguage": "es"
}
```

**Cuerpo del artículo:** seguí la estructura de la plantilla con `<h2>`, `<h3>`, `.ejemplo-bloque` para fórmulas, y `.faq-item` para preguntas frecuentes.

### Paso 3 — Preparar la imagen del post

- Formato: **WebP**, 600×200 px (o mayor con misma proporción 3:1)
- Guardar en: `quimcalc/blog/posts/img/nombre-del-articulo.webp`
- La imagen se usa en la card del blog index y en el header del post

> **Imagen de preview para redes (Open Graph) — opcional pero recomendado.**
> Cuando alguien pega el link del post en WhatsApp, Facebook, etc., se muestra la imagen de `og:image`. Hoy **todas las páginas usan la misma imagen genérica** (`assets/og-image.png`), así que todos los previews se ven iguales. Para que cada post tenga un preview propio (sube mucho el CTR):
> 1. Generá una imagen **PNG o JPG de 1200×630 px** (NO webp: varias redes no lo previsualizan bien). Poné el título del post sobre un fondo de marca.
> 2. Guardala en `quimcalc/assets/og/nombre-del-articulo.png`.
> 3. En el `<head>` del post, cambiá las dos líneas de imagen para que apunten ahí:
>    ```html
>    <meta property="og:image" content="https://quimcalc.com/assets/og/nombre-del-articulo.png">
>    <meta name="twitter:image" content="https://quimcalc.com/assets/og/nombre-del-articulo.png">
>    ```
> El cableado ya está en cada página (cada una tiene su propia línea `og:image`): solo hace falta generar la imagen y cambiar la URL.

### Paso 4 — Registrar el post en `data/posts.json`

Abrí `data/posts.json` y agregá un objeto al principio del array (los posts se muestran en el orden del archivo, de más reciente a más antiguo):

```json
{
  "slug": "nombre-del-articulo",
  "title": "Título completo del artículo",
  "description": "Resumen del artículo para la card del blog (2-3 oraciones, ~200 caracteres).",
  "category": "Química básica",
  "category_color": "#1A5C38",
  "date": "Junio 2026",
  "date_sort": "2026-06-10",
  "minutes": 8,
  "image": "img/nombre-del-articulo.webp",
  "image_alt": "Descripción accesible de la imagen para lectores de pantalla"
}
```

**Categorías disponibles y sus colores:**

| Categoría | Color |
|---|---|
| Química básica | `#1A5C38` |
| Agua y medio ambiente | `#059669` |
| Análisis volumétrico | `#D97706` |
| Instrumentación | `#7C3AED` |
| Laboratorio industrial | `#0369A1` |
| Normativa y calidad | `#DC2626` |

> **⚠️ Categorías nuevas (paso manual):** si usás una categoría que **no** está en la tabla de arriba, el script `sync_indexes.py` **no** la agrega sola al sidebar del blog — solo sabe actualizar los contadores de categorías que ya existen ahí. Para dar de alta una categoría nueva tenés que hacer **dos cosas a mano** antes de correr el script:
>
> 1. **Elegir un color** CSS distinto a los ya usados y ponerlo en el campo `category_color` del post en `data/posts.json`.
> 2. **Agregar la entrada al sidebar** en `quimcalc/blog/index.html`, dentro de `<ul class="categorias-lista">`, con el contador en 0 (el script lo actualiza al número real después):
>
> ```html
> <li>
>   <a href="#">Nombre de la categoría <span class="count">0</span></a>
> </li>
> ```
>
> Después corré `python scripts/sync_indexes.py` y el contador se ajusta solo. (El color del `category_color` sí se aplica automáticamente a la card del post; lo único manual es el alta en el sidebar.)

### Paso 5 — Ejecutar el script de sincronización

```bash
python scripts/sync_indexes.py
```

Esto actualiza automáticamente:
- ✅ `quimcalc/blog/index.html` — agrega la card del post nuevo
- ✅ `quimcalc/sitemap.xml` — agrega la URL (el `lastmod` es la fecha del último cambio real del contenido de cada página)
- ✅ `quimcalc/sw.js` — incrementa la versión del caché

### Paso 5b — Generar la tarjeta para compartir (og:image)

```bash
npm i --no-save playwright && npx playwright install chromium   # solo la primera vez
node scripts/build_og_images.mjs nombre-del-articulo
```

Crea `quimcalc/blog/posts/img/og/nombre-del-articulo.jpg` (1200×630) con la foto del post, la categoría y el título, y actualiza `og:image`, `twitter:image` y `og:image:*` en el HTML. Sin slug, regenera las tarjetas de todos los posts. Si en `data/posts.json` el post tiene `"og_highlight": {"valor": "8,3 mL", "texto": "por cada 100 mL de HCl 1 M"}`, ese dato aparece destacado en la tarjeta. Después volvé a correr `sync_indexes.py`.

### Paso 6 — Verificar en el navegador

Antes de publicar, abrí `quimcalc/blog/index.html` en el navegador y verificá que:
- La card del post nuevo aparece en el lugar correcto (primera posición)
- La imagen carga correctamente
- El título y resumen se leen bien

---

## 2. Agregar una herramienta nueva

### Paso 1 — Crear el archivo HTML de la herramienta

Copiá una herramienta existente similar como base:

```bash
cp quimcalc/herramientas/calculadora-molaridad.html quimcalc/herramientas/nombre-herramienta.html
```

### Paso 2 — Desarrollar la herramienta

Editá el HTML y adaptá:
- Título, meta description y JSON-LD (`inLanguage: "es"`, sin `priceCurrency`)
- Formulario de cálculo (campos de entrada, botón, div de resultado)
- Sección educativa con explicación, fórmulas y FAQ
- Link al blog relacionado (si existe un post)
- JavaScript (puede ir embebido al final del HTML o en `herramientas/js/nombre.js`)

### Paso 3 — Registrar la herramienta en `data/tools.json`

Abrí `data/tools.json` y agregá un objeto al principio del array:

```json
{
  "slug": "nombre-herramienta",
  "title": "Nombre de la herramienta",
  "icon_svg": "<svg viewBox=\"0 0 24 24\">...</svg>",
  "precache": false,
  "js": null
}
```

**Campos:**

| Campo | Descripción |
|---|---|
| `slug` | Nombre del archivo sin `.html` |
| `title` | Texto que se muestra en el índice de herramientas |
| `icon_svg` | SVG inline del ícono (24×24, estilo Lucide). Escapar `"` como `\"` |
| `precache` | `true` si querés que esté disponible offline. Solo para herramientas críticas |
| `js` | Nombre del archivo JS externo (ej: `"molaridad.js"`). `null` si el JS es inline |

> **Dónde encontrar íconos:** El proyecto usa íconos de Lucide (lucide.dev). Copiá el SVG del ícono que más represente la herramienta y poné el atributo `viewBox="0 0 24 24"`.

### Paso 4 — Agregar la herramienta al índice de herramientas en `index.html`

A diferencia del blog, el índice de herramientas en la página principal **NO se regenera automáticamente** (porque el orden visual puede importar). Abrí `quimcalc/index.html` y agregá un bloque en la sección `#herramientas`:

```html
<a href="herramientas/nombre-herramienta.html" class="indice-item" role="listitem">
  <div class="indice-item__icono" aria-hidden="true">
    <svg viewBox="0 0 24 24"><!-- ícono --></svg>
  </div>
  <span class="indice-item__texto">Nombre de la herramienta</span>
  <span class="indice-item__flecha" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg></span>
</a>
```

### Paso 5 — Ejecutar el script de sincronización

```bash
python scripts/sync_indexes.py
```

Esto actualiza:
- ✅ `quimcalc/sitemap.xml` — agrega la URL de la herramienta
- ✅ `quimcalc/sw.js` — agrega al precache si `precache: true`, incrementa versión

---

## 3. Sincronizar los índices automáticamente

### ¿Qué hace el script?

```bash
python scripts/sync_indexes.py
```

| Qué actualiza | Qué lee |
|---|---|
| `quimcalc/blog/index.html` (lista de posts + contadores de categorías) | `data/posts.json` |
| `quimcalc/sitemap.xml` (todas las URLs, cada una con la fecha del último cambio de su contenido) | `data/posts.json` + `data/tools.json` |
| `quimcalc/sw.js` (PRECACHE_URLS + versión de caché) | `data/tools.json` |

### ¿Cuándo ejecutarlo?

- Siempre que agregues un post nuevo
- Siempre que agregues una herramienta nueva
- Después de cambiar el contenido de una página, para que su fecha en el sitemap se actualice (correlo después del commit, o la página con cambios sin commitear sale con la fecha de hoy)

### Requisitos

Solo Python 3 (sin librerías adicionales):

```bash
python --version   # necesitás Python 3.6 o superior
```

---

## 4. Publicar los cambios

El sitio se despliega automáticamente en Vercel al hacer push a la rama principal (`main`). El flujo es:

```bash
# 1. Verificar qué archivos cambiaron
git status

# 2. Agregar los archivos al commit
git add quimcalc/blog/posts/nombre-del-articulo.html
git add quimcalc/blog/posts/img/nombre-del-articulo.webp
git add data/posts.json
git add quimcalc/blog/index.html
git add quimcalc/sitemap.xml
git add quimcalc/sw.js

# 3. Commit descriptivo
git commit -m "Blog: agrega post 'Nombre del artículo'"

# 4. Push → Vercel despliega automáticamente
git push origin main
```

> **Tiempo de deploy:** Vercel tarda entre 30 y 90 segundos en publicar los cambios después del push.

> **IndexNow (aviso a Bing):** no tenés que hacer nada. Un GitHub Action (`.github/workflows/indexnow.yml`) se dispara solo en cada push a `main` que modifique algún `.html` de `quimcalc/`: espera a que Vercel publique y le envía a Bing **solo las páginas que cambiaron en ese push** (y que estén en el `sitemap.xml`). Si cambiás solo CSS, JS o imágenes, no envía nada. Ojo: si tocás el header o footer con `build_layout.py`, cambian todas las páginas y se envían todas — es correcto, pero conviene agrupar esos cambios en un solo push. La clave de verificación vive en `quimcalc/aa441e507c4b364ef44a8407ef96f2e3.txt` (pública por diseño — no borrar). Podés ver el resultado en la pestaña **Actions** del repo en GitHub.

---

## 5. Referencia rápida de archivos

### Archivos que editás manualmente

| Archivo | Para qué |
|---|---|
| `data/posts.json` | Registrar posts nuevos |
| `data/tools.json` | Registrar herramientas nuevas |
| `quimcalc/index.html` | Agregar herramienta al índice visual |
| `quimcalc/blog/posts/nombre.html` | El HTML del post |
| `quimcalc/blog/posts/img/nombre.webp` | La imagen del post |
| `quimcalc/herramientas/nombre.html` | El HTML de la herramienta |
| `quimcalc/herramientas/js/nombre.js` | JS externo de la herramienta (si aplica) |

### Archivos que genera el script automáticamente

| Archivo | Cuándo |
|---|---|
| `quimcalc/blog/index.html` | Cada vez que corrés `sync_indexes.py` |
| `quimcalc/sitemap.xml` | Cada vez que corrés `sync_indexes.py` |
| `quimcalc/sw.js` (PRECACHE + versión) | Cada vez que corrés `sync_indexes.py` |

### Estructura completa

```
QuimCalc/
├── data/
│   ├── posts.json          ← metadatos de posts (editá acá para agregar)
│   └── tools.json          ← metadatos de herramientas (editá acá para agregar)
├── scripts/
│   └── sync_indexes.py     ← script de sincronización de índices
└── quimcalc/               ← raíz del sitio servida por Vercel
    ├── index.html
    ├── styles.css
    ├── sw.js               ← Service Worker (auto-actualizado por el script)
    ├── sitemap.xml         ← auto-actualizado por el script
    ├── js/
    │   ├── animations.js
    │   ├── pwa-register.js
    │   └── init-speed-insights.js
    ├── blog/
    │   ├── index.html      ← auto-actualizado por el script
    │   └── posts/
    │       ├── img/        ← imágenes de posts (WebP, 600×200 px)
    │       └── *.html
    └── herramientas/
        ├── *.html
        └── js/
            └── *.js
```

---

## 6. Versión en inglés (/en/)

El sitio en inglés vive en `quimcalc/en/` y reutiliza el mismo CSS y el mismo JavaScript que la versión en español.

| Español | Inglés |
|---|---|
| `/index.html` | `/en/index.html` |
| `/politicas-de-privacidad.html` | `/en/privacy.html` |
| `/terminos-de-uso.html` | `/en/terms.html` |
| `/sobre-el-proyecto.html` | `/en/about.html` |
| `/contacto.html` | `/en/contact.html` |
| `/herramientas/<slug>.html` | `/en/tools/<slug-en>.html` |
| `/blog/posts/<slug>.html` | `/en/blog/<slug-en>.html` |

**Traducir una herramienta**

1. En `data/tools.json`, agregá a la herramienta: `"en": {"slug": "lod-loq-calculator", "title": "LOD and LOQ calculator"}`.
2. Creá `quimcalc/en/tools/<slug-en>.html` con `<html lang="en">`, rutas `../../` y el JS de la versión en español (`../../herramientas/js/<archivo>.js`). Dejá `<header class="header"></header>` y `<footer class="footer"></footer>` vacíos: los completa el script. No cargues `entrada-decimal.js`.
3. En el JS de la herramienta, los textos van en un objeto `T` según `EN = document.documentElement.lang === 'en'`, y `conComa()` devuelve el número sin cambios en inglés (ver `herramientas/js/lod-loq.js`).
4. Corré `python3 scripts/build_layout.py --write` y `python3 scripts/sync_indexes.py`.

El script agrega solo el selector ES/EN en ambas páginas, los `hreflang` (es, en, x-default → español), las entradas del sitemap con sus alternates y la tarjeta en `/en/index.html`. Un par solo se activa cuando el archivo en inglés existe.

Las páginas fijas (privacidad, términos, about, contacto) están en `FIJAS` de `scripts/i18n.py`. La cabecera inglesa muestra About y Contact, y el pie, About, Privacy y Terms, cuando esos archivos existen.

Para traducir una herramienta, usa `/traducir-herramienta <slug>`, que sigue estos pasos con pruebas y revisión SEO. La batería controla en todas las páginas de `/en/` que no queden restos en español (texto, atributos, title, description y JSON-LD) y que los resultados no tengan coma decimal. Los casos de las páginas inglesas van en `CASOS` con la ruta `'en/tools/<slug-en>'`.

Los scripts compartidos (historial, copiar resultado, compartir, cookies, instalar) detectan el idioma solos. Glosario y estilo: `revisiones/investigacion-ingles-2026-10-25.md`.

---

## 6b. «¿Y ahora qué necesitas?» y medición

Después de un resultado válido, una herramienta puede ofrecer el paso siguiente con `js/siguiente-paso.js` (cargado en las 23 calculadoras en español, después del JS propio):

```js
if (window.QCSiguientePaso) {
  QCSiguientePaso.mostrar([
    { titulo: 'Preparar este patrón diluyendo', detalle: 'Paso 250 mg/L a C₁V₁',
      herramienta: 'calculadora-diluciones', params: { c1: 250 } },   // params = ids de los campos de destino
    { titulo: 'Artículo relacionado', url: '../blog/posts/....html' }
  ]);
}
// y en los caminos de error o al limpiar: QCSiguientePaso.ocultar();
```

La herramienta de destino completa sola los campos cuyo `id` coincide con un parámetro de la URL (los `<select>`, solo si la opción existe) y muestra un aviso. Los números viajan con punto. Cada clic se mide en GA4 como `siguiente_paso` { desde, hacia }.

Hoy lo usan: conversor ppm ↔ mg/L, molaridad, dilución desde reactivo comercial, curva de calibración y normalidad.

Otros eventos de GA4: `calcular` { herramienta, idioma } (js/medicion.js) e `instalar_app` { resultado } (tarjeta «Instalar» de js/pwa-register.js, que aparece después del primer cálculo).

## 6c. Descargas: planillas de Excel (gratis y Gumroad)

La página `descargas.html` presenta la planilla gratis de curva de calibración (`descargas/curva-calibracion-quimcalc.xlsx`) y las planillas que se venden en Gumroad, y `scripts/build_planillas.py` agrega un bloque «Planilla de Excel» en los posts y herramientas relacionados (después del CTA final en los posts; antes de «Para profundizar» en las herramientas). El bloque va entre `<!-- planilla:inicio -->` y `<!-- planilla:fin -->`.

- Para sumar una página o cambiar textos o precios: editar `PLANILLAS` y `PAGINAS` en el script y correr `python3 scripts/build_planillas.py --write`. Correrlo de nuevo no duplica nada.
- Si cambia un precio en Gumroad, cambiarlo también en el script y en `descargas.html`.
- Cada clic hacia Gumroad se mide en GA4 como `ver_planilla` { planilla, desde } (`js/planillas.js`; en `descargas.html` también la descarga gratis). `/planillas.html` redirige a `/descargas.html` (vercel.json). En Gumroad, las visitas que llegan desde el sitio aparecen con origen quimcalc.com.

## Checklist rápido — Post nuevo

```
[ ] copiar un post reciente → nuevo-post.html
[ ] Completar <title>, <meta description>, canonical, JSON-LD
[ ] Escribir el contenido del artículo
[ ] Guardar imagen en blog/posts/img/nuevo-post.webp (600×200 px)
[ ] Agregar entrada en data/posts.json
[ ] python scripts/sync_indexes.py
[ ] Verificar en navegador que la card aparece en blog/index.html
[ ] git add + git commit + git push
```

## Checklist rápido — Herramienta nueva

```
[ ] cp herramienta-similar.html → nueva-herramienta.html
[ ] Adaptar título, meta description, JSON-LD (inLanguage: "es")
[ ] Desarrollar formulario y lógica de cálculo
[ ] Agregar sección educativa y FAQ
[ ] Agregar bloque en quimcalc/index.html (sección #herramientas)
[ ] Agregar entrada en data/tools.json
[ ] python scripts/sync_indexes.py
[ ] Números con QCFormato (js/formato-numero.js), nunca toFixed en resultados
[ ] Casos nuevos en scripts/test_calculadoras.mjs
[ ] node scripts/test_calculadoras.mjs → 0 fallos
[ ] git add + git commit + git push
```

> Con Claude Code, el comando `/nueva-herramienta <idea>` sigue este checklist completo, y `/revisar-herramienta <slug>` audita una herramienta existente (cálculos, datos, pruebas y SEO).

---

## 7. Pruebas de las herramientas

`scripts/test_calculadoras.mjs` abre cada herramienta en Chromium y comprueba:

- **Todas las páginas de herramientas** (español e inglés): sin errores de JavaScript y sin scroll horizontal en un celular (375 px).
- **Casos por calculadora:** datos de entrada → resultado esperado. Incluye valores muy chicos (que no salgan «0,0000»), entradas inválidas («1.000,5», negativos, fórmulas en minúsculas) y los avisos.
- **Coma decimal:** ningún resultado en español con punto decimal.
- **Datos:** las masas de la tabla periódica coinciden con `herramientas/js/masas-atomicas.js`, la fuente única de masas atómicas (CIAAW/IUPAC) que usa la calculadora de masa molar.

```bash
node scripts/test_calculadoras.mjs              # todo (≈ 2 min)
node scripts/test_calculadoras.mjs masa-molar   # solo una herramienta
```

Requiere Playwright, igual que el script de tarjetas OG (`npm i --no-save playwright && npx playwright install chromium`).

**Cuándo correrlo:** antes de cada merge a `main` que toque `quimcalc/herramientas/` o `quimcalc/js/`. Cada bug corregido suma un caso, así no vuelve a aparecer.

**Archivos compartidos de las herramientas:**

| Archivo | Qué hace |
|---|---|
| `js/formato-numero.js` | `QCFormato.num/masa/volumen`: cifras significativas, «× 10ⁿ», coma decimal y paso automático a mg/µg/µL |
| `js/entrada-decimal.js` | Campos con coma decimal, validación estricta («1.000,5» da error) y Enter para calcular |
| `herramientas/js/masas-atomicas.js` | Masas atómicas de los 118 elementos |
| `js/copiar-resultado.js` | Botón «Copiar resultado» |

