# Fusión de posts en herramientas — 2026-12-11

## Problema
La inspección de URLs de Search Console (11/12/2026) mostró que 17 de los 23 posts del blog no están indexados, mientras que 26 de las 27 herramientas en español sí lo están. Nada técnico los bloquea (robots, canonical, sitemap y enlaces internos están bien). Casi todos los posts que quedaron afuera tratan el mismo tema que una herramienta ya indexada, así que Google se queda con la herramienta y deja el post para después.

## Cambio
Cada post pasó a la sección educativa de su herramienta (la herramienta conserva su URL, ya indexada). La URL vieja redirige con 301 (vercel.json), el post salió de `data/posts.json`, del blog y del sitemap, y los enlaces internos de todo el sitio apuntan ahora a la herramienta.

| Post (URL vieja) | Herramienta |
|---|---|
| diluciones-seriadas-como-calcularlas | diluciones-seriadas |
| concentracion-porcentual-pp-pv-vv | concentracion-pp |
| como-calcular-el-ph | calculadora-ph |
| que-es-el-limite-de-deteccion | lod-loq |
| como-construir-curva-de-calibracion | curva-calibracion (estilos en `css/curva-paso-a-paso.css`) |
| que-es-la-molaridad | calculadora-molaridad |
| que-es-el-pka-y-como-usar-buffers | calculadora-buffers |
| calculo-karl-fischer-humedad-factor | calculadora-karl-fischer |
| incertidumbre-para-no-estadisticos | incertidumbre |

Cuando un apartado de la herramienta y uno del post decían lo mismo, quedó el del post, que era más completo. Las preguntas frecuentes del post se sumaron a las de la herramienta (visibles y en el JSON-LD `FAQPage`), salvo las repetidas.

Otros cambios en el mismo PR:
- Title y description nuevos en calculadora-ph, calculadora-molaridad, conversor-concentracion y masa-molar, armados con las consultas reales de Search Console (8/9 al 8/12/2026).
- Portada («Del blog») y pie («Del blog»): ahora muestran posts que todavía no están indexados (estandarización de NaOH, reactivo limitante, normalidad vs. molaridad), para darles enlaces internos.
- El conversor ppm ↔ mg/L **no** se tocó: según `ctr-conversor-ppm-2026-11-07.md`, la description actual casi duplicó el CTR.

## Cómo medir (a partir del 8/1/2027)
En Search Console → Rendimiento → filtro por página de cada herramienta → Comparar 4 semanas después del deploy contra las 4 anteriores: impresiones, clics y posición. En Indexación → Páginas, las URLs viejas deberían pasar a «Página con redirección».
