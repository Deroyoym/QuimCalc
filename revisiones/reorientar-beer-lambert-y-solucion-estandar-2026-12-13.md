# Reorientar espectrofotometría y solución estándar — 2026-12-13

Seguimiento de la auditoría del 11/12 y de `fusion-posts-en-herramientas-2026-12-11.md`: estos dos posts competían con herramientas del mismo tema.

## Situación en Search Console (13/12)
- `espectrofotometria-curva-calibracion`: URL desconocida para Google, sin impresiones. Las búsquedas de «curva de calibración», incluso «curva de calibración espectrofotometría», van a la herramienta `curva-calibracion`.
- `como-preparar-soluciones-estandar-correctamente`: rastreada sin indexar (último rastreo 12/11). Su sección «Cuánto pesar» repetía `solucion-desde-solido`.

## Cambios
- **Beer-Lambert** (`ley-de-beer-lambert`, 301 desde la URL vieja, con y sin `.html`): absorbancia y transmitancia, A = ε·l·c y unidades, absorbancia específica (K232/K270), tres ejemplos resueltos, desviaciones reales, químicas e instrumentales, rango útil y buenas prácticas de medida. Sale el armado de la curva y el R² (quedan en la herramienta, a la que enlaza). Volumen de búsqueda (OpenSEO): «ley de beer lambert» 1000/mes, «absorbancia» 590, «coeficiente de extinción molar» 170.
- **Solución estándar**: sale el ejemplo de cuánto pesar y su FAQ (enlaza a la calculadora). Entra una tabla de patrones primarios por titulante con su secado habitual y una FAQ sobre qué patrón usar para NaOH y HCl.
- Títulos, descripciones y enlaces actualizados en `posts.json`, el blog y 8 herramientas. `og_highlight` de solución estándar pasa a «10–15 veces».

## Pendiente
- Regenerar las tarjetas OG de los dos posts (`node scripts/build_og_images.mjs ley-de-beer-lambert` y `... como-preparar-soluciones-estandar-correctamente`): necesita Chromium. Mientras tanto, Beer-Lambert usa la tarjeta vieja (título anterior) y solución estándar sigue mostrando «5,106 g».
- Después del merge: pedir la indexación de las dos URLs en Search Console.
