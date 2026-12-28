# Revisión editorial — how-to-calculate-lod-and-loq — 2026-12-28

Artículo: borrador Markdown «Borrador_EN__how_to_calculate_LOD_and_LOQ.md». Es un post en inglés y no tiene versión en español. URL prevista: https://quimcalc.com/en/blog/how-to-calculate-lod-and-loq.html

## Resumen
| Área | Críticos | Altos / imprecisos | Menores / sugerencias |
|---|---|---|---|
| Técnica | 0 | 7 | 8 |
| Estilo | 0 | 15 (claridad y terminología) + 8 (restos de Word) | 19 |
| SEO | 5 (prioridad alta) | 5 (media) | 3 (baja) |

Recalculamos los 5 ejemplos numéricos del fosfato y todos dan bien. La calculadora del sitio da los mismos resultados con los dos métodos. Los problemas son otros:
- Riesgo de canibalización con la herramienta EN de LOD/LOQ. Es más alto que en el post de la curva: el post ES de este mismo tema ya se fusionó en la herramienta.
- La fórmula del blanco se atribuye mal.
- El LOQ informado queda por debajo del estándar más bajo.
- El post y la herramienta no coinciden en cuántos blancos medir.

## 1. Críticos (corregir antes de cualquier otra cosa)
1. **Canibalización con `/en/tools/lod-loq-calculator.html` — decisión del editor** (SEO 1).
   - El post ES `que-es-el-limite-de-deteccion` se fusionó en `herramientas/lod-loq.html`, con redirección 301.
   - La herramienta EN ya tiene una sección educativa con los 3 métodos.
   - El borrador repite sus H2 y el «3 Methods» de su title.
   - Opciones:
     - **(a) Publicar diferenciado:** renombrar los H2, agregar un H3 «In Excel» (SLOPE/STEYX), no repetir las FAQ de la herramienta, enlazar el post desde la herramienta y medir la indexación a las 4–6 semanas.
     - **(b) Esperar** a ver si se indexa el post de la curva (principios de febrero de 2027).
     - **(c) Llevar el ejemplo resuelto a la herramienta**, como se hizo en español.
2. **El post y la herramienta no coinciden en cuántos blancos medir** (SEO 2).
   - La herramienta dice «Measure the blank at least 10 times» y su ayuda, «At least 5 readings».
   - El post dice «7 to 10 independent blanks» y marca como error medir un mismo blanco diez veces.
   - Propuesta SEO: cambiar la herramienta a «Measure at least 10 independent blanks».
3. **Title de 72 caracteres** (SEO). Alternativas:
   - A «How to Calculate LOD and LOQ (Worked Example) | QuimCalc» (56, recomendada);
   - B «How to Calculate LOD and LOQ: Blank vs 3.3σ/S | QuimCalc» (56);
   - C «How to Calculate LOD and LOQ: Formulas + Example | QuimCalc» (59).

   H1 propuesto: «How to Calculate LOD and LOQ: Formulas and a Worked Example».
4. **Falta una respuesta directa al principio y el enlace a la calculadora llega tarde** (SEO 3–4; estilo «Otras observaciones»). Hay que agregar un párrafo de ~55 palabras con las tres fórmulas antes del primer H2 y un enlace a la calculadora en el primer H2.
5. **Restos del borrador y rutas** (estilo 1–7; SEO 5–8):
   - «Method validation» suelto: no es una categoría del sitio. Propuesta: «Quality and standards», #DC2626.
   - «Month AAAA».
   - Barras invertidas finales, `\<` y `\[`.
   - Rutas `/en/...` y la URL absoluta del CTA.
   - Anclas del índice sin ids.

## 2. Importantes
**Técnica**
- **I1 — Fórmula del blanco. Decisión del editor.**
  - «x̄ + 3s / x̄ + 10s» corresponde a IUPAC en señal. En concentración, IUPAC usa 3s/S y Eurachem 2014 §6.2 usa 3s′₀ y 10s′₀, sin sumar la media.
  - Propuesta técnica: presentar LOD = 3s y LOQ = 10s como forma principal y explicar cuándo se usa x̄ + 3s. Los números redondeados no cambian (0.009 / 0.030).
  - Ojo: la calculadora suma x̄. Si se adopta este cambio, hay que explicarlo en el artículo o cambiar también la calculadora. La respuesta directa propuesta por SEO usa x̄ + 3s.
- **I2:** convertir con c = (A − intercept)/slope, no «solo con la pendiente». Si se divide solo por la pendiente, el LOD sube a 0.016.
- **I3:** 1.645 es el valor z de la normal, no t (Currie). La FAQ propuesta por SEO dice «t (or z)»; prevalece la corrección técnica.
- **I4 🔢:** el ruido pico a pico es unas 5–6 veces el RMS, no «2 a 5». Además, Ph. Eur. y USP usan S/N = 2H/h.
- **I5:** ICH habla de la desviación estándar de las ordenadas de varias rectas. El error estándar de la ordenada de una sola recta se usa en la práctica y aquí daría LOD 0.011 y LOQ 0.034.
- **I6 🔢:** el LOQ (0.052) queda por debajo del estándar más bajo (0.1 mg/L), y el post de la curva prohíbe esa extrapolación. Hay que agregar un estándar de 0.05 mg/L.
- **I7:** las diez concentraciones de los blancos no aparecen en el texto. Hay que listarlas o aclarar cómo convertirlas antes de pegarlas en la calculadora.

**Estilo**
- Inglés americano: «analyzing».
- Notación de la serie:
  - s<sub>y/x</sub>, x̄<sub>blank</sub>, s<sub>blank</sub>;
  - pendiente en «L/mg» y lecturas como «(absorbance)», sin «AU»;
  - comillas tipográficas “&lt; LOQ”.
- Términos:
  - «limit of quantification» como forma principal;
  - «trueness» en los dos lugares;
  - «Method 1/2/3» con mayúscula;
  - definir S/N, RMS y RSD la primera vez que aparecen;
  - «five standards and a blank (six calibration points)».
- Gramática:
  - «as high as those from the blanks»;
  - frase sin verbo en el Método 3;
  - error del Método 1 mal redactado;
  - no empezar una oración con una cifra («The factor 3.3…»).
- Párrafo 5 del ejemplo: dividirlo.

**SEO**
- **Meta:** A recomendada. «LOD and LOQ worked example: phosphate at 880 nm, 3.3σ/S from the curve vs 10 blanks (0.017 vs 0.009 mg/L) and which value to report. Free calculator.» (149). B y C están en el anexo.
- **H2 con ids y nombres buscados**, más el H3 «Calculating 3.3σ/S in Excel». Índice, «Related tools» y «You may also like» van a la barra lateral.
- **FAQ:** 5 preguntas; sale «What is the difference…» y entra la de Excel.
- **Imagen:** reutilizar `que-es-el-limite-de-deteccion.webp`, que quedó sin uso, copiada como `how-to-calculate-lod-and-loq.webp`.
- **Enlaces faltantes en el cuerpo:**
  - calculadora en el primer H2;
  - calculadora de curva (Método 2);
  - Grubbs/Dixon (Método 1);
  - recuperación (paso 5);
  - anchor descriptivo hacia el post de validación.
- **Enlaces entrantes:**
  - herramientas LOD/LOQ (el más importante), curva y recuperación;
  - posts de la curva (cuerpo y barra lateral) y de validación (cuerpo y barra lateral).

## 3. Menores y sugerencias
- **Técnicas:**
  - S8: la calculadora acepta el ruido pico a pico y la pendiente;
  - S9: ICH también admite la evaluación visual, y los límites solo se exigen para impurezas y ensayos límite;
  - S10: k = 3 frente a 3.3;
  - S11: Eurachem §6.2, y explicar o quitar ISO 11843-2;
  - S12 🔢: Σ desde residuales sin redondear;
  - S13 🔢: «about 1.7 to 1.9 times» en lugar de «twice»;
  - S14: trueness;
  - S15: «(1 cm cell)»;
  - redondeo del LOQ por blancos: 0.0305, propuesta de dar 2 cifras significativas.
- **Estilo:**
  - coma serial en el resumen;
  - «Between the LOD and the LOQ»;
  - formato de fuentes como en la serie;
  - raya en el título ISO;
  - textos de la barra lateral y del bloque de planilla.
- **SEO:**
  - breadcrumb «How to calculate LOD and LOQ»;
  - sin HowTo;
  - `og_highlight` opcional;
  - figura opcional de las 3 zonas;
  - errores comunes como lista.

## 4. Ejemplos recalculados

### Ejemplo 1: regresión (pendiente, ordenada) y residuales de la tabla
- Datos del artículo: c = 0, 0.1, 0.2, 0.4, 0.6, 0.8 mg/L; A = 0.003, 0.052, 0.104, 0.201, 0.306, 0.399.
- Resultado del artículo: S = 0.4978 AU por mg/L, ordenada = 0.00327; residuales −0.0003, −0.0011, +0.0012, −0.0014, +0.0041, −0.0025.
- Recalculado:
  ```python
  x=np.array([0,0.1,0.2,0.4,0.6,0.8]); y=np.array([0.003,0.052,0.104,0.201,0.306,0.399])
  b,a=np.polyfit(x,y,1); r=y-(a+b*x)
  ```
  → b = 0.497789, a = 0.003274. Residuales: −0.000274, −0.001053, +0.001168, −0.001389, +0.004053, −0.002505. R² = 0.99977.
- Veredicto: ✅ correcto. Los seis residuales redondean bien a 4 decimales.

### Ejemplo 2: Σ residuales², sy/x
- Resultado del artículo: Σ = 2.72 × 10⁻⁵; sy/x = 0.00261 AU.
- Recalculado: `ss=(r**2).sum(); syx=np.sqrt(ss/4)` → Σ = 2.7179 × 10⁻⁵; sy/x = 0.0026067.
- Veredicto: ✅ correcto. Observación: con los residuales redondeados de la tabla, Σ da 2.776 × 10⁻⁵, sy/x 0.00263 y LOQ 0.0529 mg/L, es decir 0.053 en vez de 0.052. Un lector que recalcule desde la tabla no llega exactamente al mismo número (hallazgo 12).

### Ejemplo 3: LOD y LOQ por la curva
- Resultado del artículo: LOD = 0.017 mg/L P; LOQ = 0.052 mg/L P.
- Recalculado: `3.3*syx/b, 10*syx/b` → 0.017280 y 0.052365. Con los valores redondeados del artículo (0.00261 / 0.4978): 0.017302 y 0.052431.
- Veredicto: ✅ correcto.

### Ejemplo 4: 10 blancos convertidos a concentración, media, s, LOD, LOQ
- Datos del artículo: A = 0.004, 0.002, 0.005, 0.003, 0.001, 0.004, 0.006, 0.003, 0.002, 0.004; c = (A − 0.00327)/0.4978.
- Resultado del artículo: x̄ = 0.0003 mg/L, s = 0.0030 mg/L, LOD = 0.009 mg/L, LOQ = 0.030 mg/L.
- Recalculado:
  ```python
  c=(bl-0.00327)/0.4978; m=c.mean(); s=c.std(ddof=1); m+3*s; m+10*s
  ```
  → x̄ = 0.000261, s = 0.0030244, LOD = 0.009334, LOQ = 0.030505. Con los coeficientes sin redondear: LOQ = 0.030498. Con la cuenta redondeada del artículo: 0.0003 + 0.030 = 0.0303. La versión sin media (3s, 10s) da 0.00907 y 0.03024.
- Veredicto: ⚠️ redondeo. 0.030505 queda justo en el límite: redondea a 0.031 con los coeficientes publicados y a 0.030 con los exactos. Sugiero dar 2 cifras significativas (LOD 0.0093, LOQ 0.030), o pasar a la forma 3s/10s (hallazgo 1), que da 0.0091 y 0.030 sin ambigüedad.

### Ejemplo 5: «la curva da límites unas dos veces más altos que los blancos»
- Recalculado: 0.017280/0.009334 = 1.85 (LOD) y 0.052365/0.030505 = 1.72 (LOQ). Con los valores redondeados del texto: 1.89 y 1.73.
- Veredicto: ✅ aceptable como «unas dos veces», aunque para el LOQ queda algo generoso (hallazgo 13).

Otras comprobaciones:
- z unilateral al 95 %: `NormalDist().inv_cdf(0.95)` = 1.6449, y 2z = 3.29.
- t(0.95; 9 gl) = 1.833, y 2t = 3.67.
- Error estándar de la ordenada: s_a = 0.001698 AU, con LOD 0.011 y LOQ 0.034 mg/L.
- Si se convierte solo dividiendo por la pendiente (c = A/S): x̄ = 0.00683, LOD = 0.0159, LOQ = 0.0371 mg/L.
- 0.8 mg/L equivale a 46 veces el LOD de la curva.


## 5. Tabla de correcciones de estilo

| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 1 | Conversión | Línea 1 | `Method validation` (línea suelta) | Eliminar la línea, o pasarla a la etiqueta de categoría del header (`post-header__categoria`) | Es la etiqueta de categoría de Word, que quedó como texto suelto |
| 2 | Conversión | Línea 7 | `By Sebastián Yedro · Month AAAA · 7 min read` | `By Sebastián Yedro · December 2026 · 7 min read` (o el mes real de publicación) | Placeholder sin completar |
| 3 | Conversión | Líneas 37, 46, 77, 78, 81, 84, 85, 88, 89, 90 | Barra invertida al final de línea (`**LOD = x̄blank + 3·sblank**\`, `Least squares gives:\`, etc.) | Quitar la `\`. En HTML, usar `<br>` dentro de `post-formula` o del `<li>`, como en el post de calibración | Salto de línea forzado que Word convirtió a Markdown |
| 4 | Conversión | Líneas 27 y 28 | `"\< LOD"`, `"detected, \< LOQ"` | `“&lt; LOD”`, `“detected, &lt; LOQ”` | Escape de Markdown. En HTML va `&lt;` |
| 5 | Conversión | Línea 51 | `**sy/x = √\[ Σ(yᵢ − ŷᵢ)² / (n − 2) \]**` | `s<sub>y/x</sub> = √[Σ(y<sub>i</sub> − ŷ<sub>i</sub>)² / (n − 2)]` dentro de un `post-formula` | Corchetes escapados y subíndices Unicode. El post de la serie usa `<sub>` y no deja espacios dentro del corchete |
| 6 | Conversión | Línea 140 (CTA) | `[Calculate LOD and LOQ →](https://quimcalc.com/en/tools/lod-loq-calculator.html)` | `../tools/lod-loq-calculator.html` | URL absoluta interna. Debe ser relativa, como en la CTA del post de calibración |
| 7 | Conversión | Líneas 53, 95, 105, 155–158, 162–163 | `/en/blog/how-to-make-a-calibration-curve.html`, `/en/tools/lod-loq-calculator.html`, etc. | `how-to-make-a-calibration-curve.html`, `../tools/lod-loq-calculator.html`, etc. | Son rutas desde la raíz. El post publicado usa rutas relativas (`../tools/…` y `<slug>.html`). No son absolutas, pero conviene unificarlas. El enlace de Gumroad (línea 144) es externo y queda absoluto |
| 8 | Ortografía (EE. UU.) | Línea 93 | `confirm the LOQ by analysing a few samples` | `by analyzing a few samples` | El sitio en inglés usa inglés americano. No hay otras grafías británicas en el borrador |
| 9 | Notación | Líneas 49, 51, 82, 93, 95 (5 veces) | `sy/x` | `s<sub>y/x</sub>` | Es la notación del post de calibración. En texto plano pierde el subíndice |
| 10 | Notación | Líneas 35, 37, 38, 40 (2), 89 (2), 90, 91 | `x̄blank`, `sblank` | `x̄<sub>blank</sub>`, `s<sub>blank</sub>` | El subíndice se perdió en la conversión y ahora se lee «sblank» |
| 11 | Notación | Línea 78 | `S (slope) = 0.4978 AU per mg/L, intercept = 0.00327` | `S (slope) = 0.4978 L/mg; intercept = 0.00327` | La serie expresa la pendiente en L/mg (el post de calibración pone `m = 0.04950 L/mg`). El punto y coma separa mejor los dos datos |
| 12 | Notación | Línea 82 | `sy/x = √(2.72 × 10⁻⁵ / 4) = **0.00261 AU**` | `s<sub>y/x</sub> = √(2.72 × 10<sup>−5</sup> / 4) = <strong>0.00261</strong> (absorbance)` | El post de calibración escribe «0.00289 (absorbance)», sin «AU». Además, superíndice en HTML con signo menos real (guía, 3.2) |
| 13 | Notación | Línea 81 | `Σ(residuals)² = 2.72 × 10⁻⁵` | `Σ(residuals)² = 2.72 × 10<sup>−5</sup>` | Superíndice en HTML, como pide la guía (3.2) |
| 14 | Notación | Línea 88 | `0.003, 0.002 and 0.004 AU` | `…0.002 and 0.004 (absorbance)`, o bien `Ten independent reagent blanks gave absorbances of 0.004, …, 0.002 and 0.004` | Igual que en las filas 11 y 12: sin «AU» |
| 15 | Puntuación | Líneas 27, 28, 49 | `"not detected" or "\< LOD"`, `"detected, \< LOQ"`, `(the "standard error" in Excel's…` | `“not detected” or “&lt; LOD”`, `“detected, &lt; LOQ”`, `the “standard error”` | El post de la serie usa comillas tipográficas: `“&lt; LOQ”` |
| 16 | Puntuación | Línea 5 (resumen) | `one worked example with real numbers, and how to choose` | `a worked example with real numbers and how to choose` | El resto del borrador y el post de la serie no usan coma serial («ICH Q2(R2), Eurachem and ISO/IEC 17025»). Además, «a» suena más natural que «one» |
| 17 | Puntuación | Línea 25 | `In practice that gives three zones for a result:` | `In practice, that gives three zones for a result:` | Coma tras el complemento introductorio |
| 18 | Puntuación | Línea 150 (Sources) | `ISO 11843-2:2000. *Capability of detection – Part 2:` | `Capability of detection — Part 2:` | El título ISO usa raya (em dash), no semirraya |
| 19 | Gramática | Línea 28 | `**Between LOD and LOQ:** the analyte is present` | `**Between the LOD and the LOQ:**` | Paralelismo con «Below the LOD» y «Above the LOQ» |
| 20 | Gramática | Línea 57 | `Common in chromatography and other techniques with a visible baseline.` | `This approach is common in chromatography and other techniques with a visible baseline.` | Frase sin verbo al inicio de la sección |
| 21 | Gramática | Línea 93 | `The curve gives limits about twice as high as the blanks.` | `The curve gives limits about twice as high as those from the blanks.` | Comparación incorrecta: compara «limits» con «blanks» |
| 22 | Gramática | Línea 110 | `**Using the standard deviation of the signal instead of the concentration** in method 1 without dividing by the slope.` | `**Using the standard deviation of the signal in Method 1** without dividing it by the slope to convert it to concentration.` | Tal como está, la frase se entiende mal: parece decir que se usa «la concentración» en lugar de la señal |
| 23 | Gramática | Línea 124 (FAQ) | `3.3 comes from the sum… 10 is a convention:` | `The factor 3.3 comes from the sum… The factor 10 is a convention:` | En inglés americano no se empieza una oración con una cifra |
| 24 | Gramática | Línea 136 (FAQ) | `prepared and measured over different runs if possible` | `prepared and measured in different runs, if possible` | «in different runs» es la colocación habitual. La coma aísla la condición |
| 25 | Claridad | Línea 23 | `limit of quantitation (LOQ), also called limit of quantification` | `limit of quantification (LOQ), also called limit of quantitation` | El post de la serie y la fuente Eurachem usan «quantification». Conviene que sea la forma principal |
| 26 | Claridad | Línea 57 | `Compare the height of the analyte peak with the baseline noise:` | `Compare the height of the analyte peak with the baseline noise (the signal-to-noise ratio, S/N):` | «S/N» aparece en la línea 59 sin haberse definido (guía, 4: cada término se define la primera vez) |
| 27 | Claridad | Línea 62 | `(peak-to-peak or RMS)` | `(peak-to-peak or root mean square, RMS)` | La sigla no está definida |
| 28 | Claridad | Línea 93 | `if precision (RSD) and recovery meet` | `if the precision (relative standard deviation, RSD) and recovery meet` | Primera aparición de la sigla. La FAQ (línea 124) la escribe completa |
| 29 | Claridad | Línea 66 | `Six standards (including the blank) give this curve:` | `Five standards and a blank (six calibration points) give this curve:` | Es la fórmula del post de la serie y evita llamar «standard» al blanco |
| 30 | Claridad | Línea 53 | `The curve should be built with standards close to the expected limit;` | `Build the curve with standards close to the expected limit;` | Pasiva innecesaria. El resto del artículo usa el imperativo |
| 31 | Claridad | Línea 105 | `Two labs can get different LODs for the same method only because they calculated them differently.` | `Two labs can get different LODs for the same analytical method simply because they calculated them differently.` | Con «only» se entiende «solo pueden diferir por eso». Además, «method» se confunde aquí con el método de cálculo |
| 32 | Claridad | Línea 101 (tabla) | `Methods where the blank gives a measurable signal` | `Techniques where the blank gives a measurable signal` | En la misma tabla, «Method» es la forma de cálculo. Aquí se habla de la técnica analítica |
| 33 | Claridad | Línea 111 | `The formula gives an estimate; spiked samples at that level prove it.` | `…; spiked samples at that level confirm it.` | Coherencia con «confirm the LOQ» de las líneas 93 y 132. «prove» es demasiado fuerte |
| 34 | Terminología | Línea 120 (FAQ) | `measure with acceptable precision and accuracy` | `measure with acceptable precision and trueness` | Así se dice en la definición de la línea 23. Hay que usar un solo término (ver la tabla) |
| 35 | Terminología | Líneas 84, 88, 110 | `(method 2)`, `(method 1)`, `in method 1` | `(Method 2)`, `(Method 1)`, `in Method 1` | En los H2 y en el índice va con mayúscula. Conviene tratarlo como nombre propio en todo el texto |
| 36 | Terminología | Líneas 95 y 138 | `choose the blank method… or choose the calibration method`, `with the blank, calibration curve or signal-to-noise method` | `choose the blank replicates method… or the calibration curve method`, `with the blank replicates, calibration curve or signal-to-noise method` | Que coincida con los nombres de los H2. Si la calculadora usa otras etiquetas, copiarlas literalmente |
| 37 | Terminología | Línea 142 | `does the regression, interpolates unknowns and calculates LOD and LOQ.` | `runs the linear regression, interpolates your unknowns and calculates LOD and LOQ. No macros.` | El mismo bloque de plantilla en el post de calibración usa este texto |
| 38 | Formato | Línea 77 | `**1. Regression.** Least squares gives:` | `**1. Regression.** A least-squares fit gives:` | El post de la serie escribe «least-squares» con guion cuando funciona como adjetivo |
| 39 | Formato | Líneas 148–151 (Sources) | `ICH Q2(R2). *Validation of Analytical Procedures*, 2023.` / `Miller, J. N. & Miller, J. C. … 2010 (chapter 5).` | `ICH (2023). *Q2(R2) Validation of Analytical Procedures*.` / `Miller, J. N. and Miller, J. C. (2010). *Statistics and Chemometrics for Analytical Chemistry* (6th ed.). Pearson (Chapter 5).` Aplicar el mismo formato a Eurachem e ISO | Mismo formato de cita que el post de la serie: autor (año), título, ed., «and» en lugar de «&», «Chapter» con mayúscula |
| 40 | Formato | Líneas 162–163 (sidebar) | `How to Make a Calibration Curve and Find an Unknown Concentration`, `How to Document Analytical Method Validation: Report Structure and Example` | `→ How to make a calibration curve`, `→ How to document an analytical method validation` | El sidebar del post de la serie usa mayúscula solo inicial, flecha y el título corto. Aquí falta la flecha y los títulos están en Title Case |
| 41 | Formato | Línea 31 frente a 44, 102, 128 | `ICH Q2(R2)` / `ICH Q2` | Se acepta: forma completa en la primera mención y después «ICH Q2» | Solo una comprobación. Es el mismo criterio del post de la serie |
| 42 | Formato | Línea 35 | `Measure at least 7 to 10 independent blanks (or samples with a very low level of analyte), convert each reading…` (34 palabras) | Opcional: `Measure at least 7 to 10 independent blanks (or samples with a very low level of analyte). Convert each reading to concentration with the calibration slope, then calculate…` | Está al límite de las ~35 palabras |


## 6. FAQ propuesta

> Del revisor SEO, con dos ajustes técnicos pendientes. Primero, en «Why are 3.3 and 10…», usar «normal (z) values», no «t (or z)» (técnico I3). Segundo, en «Which standard deviation…», precisar las ordenadas de varias rectas (técnico I5).

Reemplaza la del borrador. Sale «What is the difference between LOD and LOQ?», que ya responde el 1.er H2 y se parece a la FAQ de la herramienta. Entra la de Excel. Ninguna repite las 3 FAQ de la herramienta. Que el revisor técnico valide la de Excel (STEYX = s<sub>y/x</sub> con n − 2) y el criterio de blancos del hallazgo 2.

**Why are 3.3 and 10 used in the LOD and LOQ formulas?**
The 3.3 comes from adding the one-sided t (or z) values for a 5% false-positive and a 5% false-negative rate, about 1.645 + 1.645. The 10 is a convention: at that level the relative standard deviation of a result is roughly 10%, which most methods accept as the lower limit for quantitation.

**Which standard deviation should I use in 3.3σ/S?**
ICH Q2 accepts three choices: the standard deviation of blank responses, the residual standard deviation of the regression (sy/x, the "standard error" in Excel) or the standard deviation of the intercept. They give different limits, so state which one you used in the validation report and build the curve with standards close to the expected limit.

**How do I calculate LOD and LOQ in Excel?**
Put concentrations in one column and signals in another. Use =SLOPE(y,x) for the slope and =STEYX(y,x) for the residual standard deviation. Then LOD = 3.3*STEYX(y,x)/SLOPE(y,x) and LOQ = 10*STEYX(y,x)/SLOPE(y,x), both in concentration units. Check the result with the LOD and LOQ calculator and confirm the LOQ with spiked samples.

**Why do I get a different LOD with blanks and with the calibration curve?**
Each method measures a different source of noise. The regression residual includes the scatter of every standard across the range, so it usually gives a higher LOD than blank replicates, which only show the noise near zero. That is normal: report the method you used and confirm the LOQ with spiked samples at that level.

**How many blank replicates do I need for the LOD?**
At least 7 to 10 independent blanks, each prepared from scratch and ideally measured on different days or runs. Reading the same blank solution ten times in a row only measures instrument repeatability, so the standard deviation comes out too small and the LOD looks better than the method really is.


## 7. Checklist de aplicación
- [x] Decisión: post diferenciado (a), elegido por el editor. Pendiente: medir la indexación a las 4–6 semanas
- [x] Blancos: herramienta EN y ES ajustada («at least 10 independent blanks» / «10 blancos independientes»); el mínimo de 5 lecturas para calcular no se tocó
- [x] Title A = og:title = twitter:title; H1 nuevo = headline
- [x] Meta A = og/twitter description = posts.json
- [x] Párrafo de respuesta directa + enlace a la calculadora en el primer H2
- [x] Quitar restos de Word; rutas relativas; CTA y bloque de planilla como en la plantilla
- [x] Categoría Quality and standards (#DC2626); fecha December 2026 (2026-12-28)
- [x] I1: 3s y 10s como forma principal, con la explicación de x̄ + 3s y de lo que hace la calculadora (decisión del editor); la calculadora no cambia
- [x] I2: conversión c = (A − intercept)/slope
- [x] I3: z en lugar de t (Currie)
- [x] 🔢 I4: ruido pico a pico vs RMS (5–6 veces; 2H/h)
- [x] I5: σ de la ordenada según ICH
- [x] 🔢 I6: agregar un estándar de 0.05 mg/L
- [x] 🔢 I7: listar las 10 concentraciones de los blancos
- [x] Notación y terminología de la serie (s<sub>y/x</sub>, L/mg, “&lt; LOQ”, quantification, trueness, Method N)
- [x] Correcciones de estilo 8–42
- [x] 🔢 Sugerencias técnicas S8–S15
- [x] H2 con ids + H3 Excel; índice y listas a la barra lateral
- [x] FAQ de 5 = FAQPage JSON-LD
- [x] Imagen principal: copia de que-es-el-limite-de-deteccion.webp como how-to-calculate-lod-and-loq.webp + alt
- [x] Enlaces faltantes en el cuerpo y entrantes
- [x] Registro solo_en en posts.json + sync_indexes
- [x] Verificar JSON-LD, largos, enlaces, batería y chequeo de publicación


Notas de aplicación:
- S11: se quitó ISO 11843-2 de las fuentes (el texto no usa su enfoque) y se agregó Currie (1995), que es la fuente de la explicación del 3.3.
- I6: se recomienda agregar un estándar de 0.05 mg/L. No se recalculó la curva: el ejemplo sigue con los seis puntos verificados.
- Redondeo del LOQ por blancos: con 3s/10s (sin media) queda 0.030 sin ambigüedad. Con la media, como en la calculadora, se informan los valores exactos verificados (0.0093 y 0.0305).
- Omitido: la figura opcional de las 3 zonas y el og_highlight (guardado en posts.json; build_og_images saltea los posts solo_en).
- Enlaces entrantes:
  - herramientas EN de LOD/LOQ, curva y recuperación;
  - posts de la curva y de validación (cuerpo y barra lateral).
  - No se tocó el pie de página.

## Anexos: informes originales
<details><summary>Revisor técnico</summary>

# Revisión técnica: /tmp/claude-0/s/775928119179/scratchpad/lod/borrador.md

(El borrador está en Markdown y no tiene meta description ni JSON-LD. Revisé el cuerpo visible y las FAQ, que después tienen que pasar tal cual al `FAQPage`. Las líneas citadas son las del archivo .md.)

## Resumen
0 críticos · 7 imprecisos · 8 sugerencias. Recalculé 5 ejemplos numéricos (5 correctos; 2 tienen una observación menor de redondeo).

Todos los números del ejemplo del fosfato son correctos. Los problemas están en tres sitios: cómo se atribuye la fórmula del blanco, la explicación del 3.3 y del ruido pico a pico frente a RMS, y que el LOQ queda por debajo del estándar más bajo de la curva.

## Ejemplos recalculados

### Ejemplo 1: regresión (pendiente, ordenada) y residuales de la tabla
- Datos del artículo: c = 0, 0.1, 0.2, 0.4, 0.6, 0.8 mg/L; A = 0.003, 0.052, 0.104, 0.201, 0.306, 0.399.
- Resultado del artículo: S = 0.4978 AU por mg/L, ordenada = 0.00327; residuales −0.0003, −0.0011, +0.0012, −0.0014, +0.0041, −0.0025.
- Recalculado:
  ```python
  x=np.array([0,0.1,0.2,0.4,0.6,0.8]); y=np.array([0.003,0.052,0.104,0.201,0.306,0.399])
  b,a=np.polyfit(x,y,1); r=y-(a+b*x)
  ```
  → b = 0.497789, a = 0.003274. Residuales: −0.000274, −0.001053, +0.001168, −0.001389, +0.004053, −0.002505. R² = 0.99977.
- Veredicto: ✅ correcto. Los seis residuales redondean bien a 4 decimales.

### Ejemplo 2: Σ residuales², sy/x
- Resultado del artículo: Σ = 2.72 × 10⁻⁵; sy/x = 0.00261 AU.
- Recalculado: `ss=(r**2).sum(); syx=np.sqrt(ss/4)` → Σ = 2.7179 × 10⁻⁵; sy/x = 0.0026067.
- Veredicto: ✅ correcto. Observación: con los residuales redondeados de la tabla, Σ da 2.776 × 10⁻⁵, sy/x 0.00263 y LOQ 0.0529 mg/L, es decir 0.053 en vez de 0.052. Un lector que recalcule desde la tabla no llega exactamente al mismo número (hallazgo 12).

### Ejemplo 3: LOD y LOQ por la curva
- Resultado del artículo: LOD = 0.017 mg/L P; LOQ = 0.052 mg/L P.
- Recalculado: `3.3*syx/b, 10*syx/b` → 0.017280 y 0.052365. Con los valores redondeados del artículo (0.00261 / 0.4978): 0.017302 y 0.052431.
- Veredicto: ✅ correcto.

### Ejemplo 4: 10 blancos convertidos a concentración, media, s, LOD, LOQ
- Datos del artículo: A = 0.004, 0.002, 0.005, 0.003, 0.001, 0.004, 0.006, 0.003, 0.002, 0.004; c = (A − 0.00327)/0.4978.
- Resultado del artículo: x̄ = 0.0003 mg/L, s = 0.0030 mg/L, LOD = 0.009 mg/L, LOQ = 0.030 mg/L.
- Recalculado:
  ```python
  c=(bl-0.00327)/0.4978; m=c.mean(); s=c.std(ddof=1); m+3*s; m+10*s
  ```
  → x̄ = 0.000261, s = 0.0030244, LOD = 0.009334, LOQ = 0.030505. Con los coeficientes sin redondear: LOQ = 0.030498. Con la cuenta redondeada del artículo: 0.0003 + 0.030 = 0.0303. La versión sin media (3s, 10s) da 0.00907 y 0.03024.
- Veredicto: ⚠️ redondeo. 0.030505 queda justo en el límite: redondea a 0.031 con los coeficientes publicados y a 0.030 con los exactos. Sugiero dar 2 cifras significativas (LOD 0.0093, LOQ 0.030), o pasar a la forma 3s/10s (hallazgo 1), que da 0.0091 y 0.030 sin ambigüedad.

### Ejemplo 5: «la curva da límites unas dos veces más altos que los blancos»
- Recalculado: 0.017280/0.009334 = 1.85 (LOD) y 0.052365/0.030505 = 1.72 (LOQ). Con los valores redondeados del texto: 1.89 y 1.73.
- Veredicto: ✅ aceptable como «unas dos veces», aunque para el LOQ queda algo generoso (hallazgo 13).

Otras comprobaciones:
- z unilateral al 95 %: `NormalDist().inv_cdf(0.95)` = 1.6449, y 2z = 3.29.
- t(0.95; 9 gl) = 1.833, y 2t = 3.67.
- Error estándar de la ordenada: s_a = 0.001698 AU, con LOD 0.011 y LOQ 0.034 mg/L.
- Si se convierte solo dividiendo por la pendiente (c = A/S): x̄ = 0.00683, LOD = 0.0159, LOQ = 0.0371 mg/L.
- 0.8 mg/L equivale a 46 veces el LOD de la curva.

## Hallazgos

| # | Severidad | Ubicación | Fragmento citado | Problema | Corrección propuesta |
|---|---|---|---|---|---|
| 1 | Impreciso | Método 1, l. 37–40 | «LOQ = x̄blank + 10·sblank» … «This approach follows IUPAC and Eurachem» | Sumar x̄ a los límites es la forma de IUPAC 1976 / Long y Winefordner para el **nivel de señal** (y_L = ȳ_bl + 3s_bl). En concentración, IUPAC da c_L = 3s_bl/S. Eurachem 2014 (6.2) define LOD = 3·s′₀ y LOQ = k_Q·s′₀ (k_Q = 10), sin sumar la media, con s′₀ = s₀·√(1/n + 1/n_b) cuando se corrige por blanco. El «x̄ + 10s» para el LOQ no es de Eurachem. Además, en el ejemplo los blancos ya se convierten restando la ordenada, así que sumar x̄ es incoherente con la frase de la l. 40. | Presentar **LOD = 3·s y LOQ = 10·s** (en concentración, con resultados corregidos por blanco) como forma principal. Indicar que x̄ + 3s se usa cuando los resultados no se corrigen por blanco o cuando se trabaja en señal. Atribuir así: IUPAC para k = 3 y Eurachem 2014 §6.2 para 3s′₀ / 10s′₀. Los números del ejemplo no cambian al redondear (0.009 / 0.030). |
| 2 | Impreciso | Método 1, l. 35 | «convert each reading to concentration with the calibration slope» | Dividir solo por la pendiente no es lo que hace el ejemplo, que usa c = (A − a)/S. Si el lector divide solo por S, la señal del blanco entra en x̄: 0.0068 mg/L en vez de 0.0003, y el LOD sube a 0.016 mg/L, casi el doble. | «convert each reading to concentration with the calibration line, c = (A − intercept)/slope». |
| 3 | Impreciso | FAQ «Why 3.3», l. 124 | «the sum of the one-sided t values … (about 1.645 + 1.645)» | 1.645 es el valor **z** de la normal (σ conocida, infinitos grados de libertad), no un t. Con t para 9 gl serían 2 × 1.833 = 3.67. El origen es Currie (L_D ≈ 2·z·σ₀ = 3.29σ₀, con α = β = 5 %). | «…the one-sided normal (z) values for 5 % false positives and 5 % false negatives (1.645 + 1.645 ≈ 3.3), assuming σ is well known (Currie).» |
| 4 | Impreciso | Método 3, l. 62 | «the two can differ by a factor of about 2 to 5» | Con ruido gaussiano, el ruido pico a pico es unas 5–6 veces el RMS: el factor 2 es demasiado bajo. Además, la Farmacopea Europea (Ph. Eur. 2.2.46) y la USP <621> calculan S/N = 2H/h con h pico a pico, lo que añade un factor 2 respecto de H/h. Según cómo se defina, el S/N puede variar 5–10 veces. | «Peak-to-peak noise is typically about 5 to 6 times the RMS noise, and pharmacopoeias (Ph. Eur. 2.2.46, USP <621>) define S/N = 2H/h, so check the definition your software uses.» |
| 5 | Impreciso | Método 2, l. 53, y FAQ l. 128 | «The standard deviation of the intercept is also accepted» / «the standard deviation of the intercept» | ICH Q2 habla de la «standard deviation of y-intercepts of regression lines», es decir, de varias curvas independientes. El error estándar de la ordenada de una sola regresión se usa en la práctica, pero no es lo mismo y da otro valor: aquí LOD 0.011 y LOQ 0.034 mg/L. | «the standard deviation of the y-intercepts of several regression lines (in practice, the standard error of the intercept of one line is often used)». Opcional: dar los valores 0.011 / 0.034 para ilustrar «they give different results». |
| 6 | Impreciso | Ejemplo, paso 5, l. 93 | «report the higher values (LOD 0.017 mg/L, LOQ 0.052 mg/L)» | El LOQ (0.052 mg/L) queda por debajo del estándar más bajo (0.1 mg/L). Los resultados entre 0.052 y 0.1 serían una extrapolación, cosa que el propio post de la curva de calibración prohíbe («the LOQ falls below the first standard, so confirm it with standards near that level»). Además, la curva llega hasta 46 veces el LOD, lo que contradice el consejo de la l. 53. | Añadir: «Because the LOQ is below the lowest standard (0.1 mg/L), add a 0.05 mg/L standard so the working range starts at the LOQ.» |
| 7 | Impreciso | l. 95, enlace a la calculadora | «choose the blank method and paste the ten concentrations» | La calculadora acepta lecturas en concentración y calcula x̄ + 3s y x̄ + 10s (lod-loq.js, l. 141–142), así que da los mismos números. Pero el artículo no lista las diez concentraciones: el lector tiene que calcularlas. Si pega las absorbancias, obtiene LOD 0.0079 y LOQ 0.0185 en AU, que no son mg/L. | Listar las 10 concentraciones (0.0015, −0.0026, 0.0035, −0.0005, −0.0046, 0.0015, 0.0055, −0.0005, −0.0026, 0.0015 mg/L, redondeadas a 4 decimales) o aclarar «convert them first with c = (A − 0.00327)/0.4978». El método de la curva (sy/x = 0.00261, m = 0.4978) da 0.017302 / 0.052431: ✅ coincide. |
| 8 | Sugerencia | Método 3, l. 62 | «LOD ≈ C × 3 / (S/N)» | La escala es correcta si la respuesta es lineal y el ruido constante. La calculadora no acepta C y S/N: pide el ruido h (pico a pico) y la pendiente (LOD = 3h/m). Lo que dice el CTA (l. 138) se cumple, pero el procedimiento del texto no se puede introducir tal cual. | Añadir «or enter the peak-to-peak noise and the slope in the calculator». |
| 9 | Sugerencia | FAQ l. 128 / Método 2 | «ICH Q2 allows …» | Q2(R2) también admite la evaluación visual y, para el LOQ, la confirmación por precisión y exactitud a bajo nivel. Además, el LOD y el LOQ solo se exigen para impurezas y ensayos límite, no para valoraciones. | Mencionarlo en una frase. |
| 10 | Sugerencia | l. 40 vs l. 124 | «3·sblank» / «3.3» | Conviene aclarar que k = 3 (IUPAC) y 3.3 (Currie/ICH) son el mismo criterio con convenciones distintas. Miller y Miller usan y_B + 3s_y/x, es decir 3 sy/x/S, no 3.3. | Una frase en la FAQ. |
| 11 | Sugerencia | Fuentes, l. 149–150 | «section 6, limits of detection» / ISO 11843-2 | En Eurachem 2014 el LOD y el LOQ están en el **apartado 6.2** (el 6 es «Method performance characteristics»). La ISO 11843-2 se cita, pero el texto no usa su enfoque (valor crítico y valor mínimo detectable con α, β y términos de la calibración). | Citar «section 6.2». Explicar brevemente la ISO 11843-2 o quitarla. |
| 12 | Sugerencia | Tabla, l. 68–75, y l. 81 | «Σ(residuals)² = 2.72 × 10⁻⁵» | Con los residuales redondeados de la tabla sale 2.78 × 10⁻⁵ (LOQ 0.053). | Dar los residuales con 5 decimales o añadir «(from unrounded residuals)». |
| 13 | Sugerencia | l. 93 y FAQ l. 132 | «about twice as high» | Los cocientes reales son 1.85 (LOD) y 1.72 (LOQ). | «about 1.7 to 1.9 times higher». |
| 14 | Sugerencia | l. 23 vs l. 120 | «precision and trueness» / «precision and accuracy» | Terminología inconsistente (ISO 5725: accuracy = trueness + precision). | Usar «precision and trueness» en los dos sitios. |
| 15 | Sugerencia | Ejemplo, l. 66 | «molybdenum blue method at 880 nm» | La sensibilidad, 0.50 AU por mg/L de P, es realista con cubeta de 1 cm (ε ≈ 2 × 10⁴ L·mol⁻¹·cm⁻¹ con dilución por reactivos), pero no se indica el paso óptico. | Añadir «(1 cm cell)». |

### Coherencia con la calculadora y los posts publicados
- **Calculadora** (/home/user/QuimCalc/quimcalc/herramientas/js/lod-loq.js):
  - Método del blanco: trabaja en las unidades que se pegan (la ayuda pide concentración), usa **3s** (no 3.3s) y **suma la media**: LOD = x̄ + 3s, LOQ = x̄ + 10s, con s de n − 1. Coincide con el artículo: con las 10 concentraciones da 0.009334 / 0.030505.
  - Método de la curva: 3.3·Se/m y 10·Se/m, con Se = sy/x. Coincide.
  - Si se adopta la corrección del hallazgo 1 (3s / 10s sin media), habría que cambiar también la calculadora, o explicar en el artículo que la calculadora suma x̄ (≈ 0 si los blancos se convirtieron restando la ordenada).
  - Fuera del alcance de este artículo: la calculadora etiqueta x̄ + 3s como «ISO 11843 / IUPAC», pero ISO 11843 no usa esa fórmula.
- **/home/user/QuimCalc/quimcalc/en/blog/how-to-make-a-calibration-curve.html:** coherente. Usa la misma fórmula de sy/x con n − 2, el blanco como punto x = 0, 3.3·sy/x/m y 10·sy/x/m, y advierte que el LOQ por debajo del primer estándar hay que confirmarlo (de ahí el hallazgo 6). Ojo: ese post advierte contra «subtracting the blank twice». Si los blancos se convierten con (A − a)/S y además se suma x̄, no hay doble resta, pero el hallazgo 2 evita la confusión contraria.
- **/home/user/QuimCalc/quimcalc/en/blog/how-to-document-analytical-method-validation.html:** coherente («from the standard deviation of blanks or from the residual standard deviation of the regression»).

### Fuentes
- ICH Q2(R2) «Validation of Analytical Procedures», adoptada (Step 4) en noviembre de 2023: correcta.
- Eurachem, *The Fitness for Purpose of Analytical Methods*, 2.ª ed., 2014: correcta, pero el apartado es el 6.2.
- ISO 11843-2:2000, «Capability of detection — Part 2: Methodology in the linear calibration case»: título correcto.
- Miller y Miller, 6.ª ed., Pearson, 2010, cap. 5 (calibración; límites de detección en ese capítulo): correcta.
- No pude consultar los textos en línea. Las citas literales de ICH (por ejemplo «y-intercepts of regression lines») y la numeración de Eurachem son de memoria y conviene cotejarlas.

## Cálculos verificados
Se pueden editar con seguridad:
- S = 0.4978 AU por mg/L; ordenada = 0.00327; A = 0.4978·c + 0.00327.
- Residuales −0.0003, −0.0011, +0.0012, −0.0014, +0.0041, −0.0025.
- Σ residuales² = 2.72 × 10⁻⁵ (con residuales sin redondear); n − 2 = 4; sy/x = 0.00261 AU.
- LOD (curva) = 0.017 mg/L P; LOQ (curva) = 0.052 mg/L P.
- x̄_blank = 0.0003 mg/L; s_blank = 0.0030 mg/L; LOD (blancos) = 0.009 mg/L.
- LOQ (blancos) = 0.030 mg/L (límite de redondeo: 0.0305, ver Ejemplo 4).
- Cociente curva/blancos ≈ 1.7–1.9.
- Constantes 3.3 (= 2 × 1.645) y 10; S/N 3 y 10; fórmula de sy/x con n − 2.

No están verificados y no deben tocarse sin una nueva comprobación: el factor «2 to 5» del ruido (hallazgo 4) y cualquier valor nuevo que se añada (concentraciones de los blancos, error estándar de la ordenada, etc.).

Nota fuera de alcance: el borrador todavía tiene el marcador «Month AAAA» en la línea 7.
</details>

<details><summary>Corrector de estilo</summary>

# Corrección de estilo: /tmp/claude-0/s/775928119179/scratchpad/lod/borrador.md

No he editado ningún archivo. He comparado el borrador con /home/user/QuimCalc/.claude/guia-editorial.md (lo que se aplica a inglés) y con el post de la misma serie /home/user/QuimCalc/quimcalc/en/blog/how-to-make-a-calibration-curve.html. El voseo y los regionalismos no aplican porque el texto está en inglés.

## Resumen
42 correcciones: 4 de ortografía (incluido el inglés americano), 6 de gramática, 4 de puntuación, 0 de voseo, 0 de regionalismos, 9 de claridad, 11 de terminología y notación, y 8 restos de la conversión desde Word o de formato.
Tratamiento detectado: segunda persona («you») e imperativo, igual que en el post de calibración. Es coherente en todo el borrador.

## Correcciones
| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 1 | Conversión | Línea 1 | `Method validation` (línea suelta) | Eliminar la línea, o pasarla a la etiqueta de categoría del header (`post-header__categoria`) | Es la etiqueta de categoría de Word, que quedó como texto suelto |
| 2 | Conversión | Línea 7 | `By Sebastián Yedro · Month AAAA · 7 min read` | `By Sebastián Yedro · December 2026 · 7 min read` (o el mes real de publicación) | Placeholder sin completar |
| 3 | Conversión | Líneas 37, 46, 77, 78, 81, 84, 85, 88, 89, 90 | Barra invertida al final de línea (`**LOD = x̄blank + 3·sblank**\`, `Least squares gives:\`, etc.) | Quitar la `\`. En HTML, usar `<br>` dentro de `post-formula` o del `<li>`, como en el post de calibración | Salto de línea forzado que Word convirtió a Markdown |
| 4 | Conversión | Líneas 27 y 28 | `"\< LOD"`, `"detected, \< LOQ"` | `“&lt; LOD”`, `“detected, &lt; LOQ”` | Escape de Markdown. En HTML va `&lt;` |
| 5 | Conversión | Línea 51 | `**sy/x = √\[ Σ(yᵢ − ŷᵢ)² / (n − 2) \]**` | `s<sub>y/x</sub> = √[Σ(y<sub>i</sub> − ŷ<sub>i</sub>)² / (n − 2)]` dentro de un `post-formula` | Corchetes escapados y subíndices Unicode. El post de la serie usa `<sub>` y no deja espacios dentro del corchete |
| 6 | Conversión | Línea 140 (CTA) | `[Calculate LOD and LOQ →](https://quimcalc.com/en/tools/lod-loq-calculator.html)` | `../tools/lod-loq-calculator.html` | URL absoluta interna. Debe ser relativa, como en la CTA del post de calibración |
| 7 | Conversión | Líneas 53, 95, 105, 155–158, 162–163 | `/en/blog/how-to-make-a-calibration-curve.html`, `/en/tools/lod-loq-calculator.html`, etc. | `how-to-make-a-calibration-curve.html`, `../tools/lod-loq-calculator.html`, etc. | Son rutas desde la raíz. El post publicado usa rutas relativas (`../tools/…` y `<slug>.html`). No son absolutas, pero conviene unificarlas. El enlace de Gumroad (línea 144) es externo y queda absoluto |
| 8 | Ortografía (EE. UU.) | Línea 93 | `confirm the LOQ by analysing a few samples` | `by analyzing a few samples` | El sitio en inglés usa inglés americano. No hay otras grafías británicas en el borrador |
| 9 | Notación | Líneas 49, 51, 82, 93, 95 (5 veces) | `sy/x` | `s<sub>y/x</sub>` | Es la notación del post de calibración. En texto plano pierde el subíndice |
| 10 | Notación | Líneas 35, 37, 38, 40 (2), 89 (2), 90, 91 | `x̄blank`, `sblank` | `x̄<sub>blank</sub>`, `s<sub>blank</sub>` | El subíndice se perdió en la conversión y ahora se lee «sblank» |
| 11 | Notación | Línea 78 | `S (slope) = 0.4978 AU per mg/L, intercept = 0.00327` | `S (slope) = 0.4978 L/mg; intercept = 0.00327` | La serie expresa la pendiente en L/mg (el post de calibración pone `m = 0.04950 L/mg`). El punto y coma separa mejor los dos datos |
| 12 | Notación | Línea 82 | `sy/x = √(2.72 × 10⁻⁵ / 4) = **0.00261 AU**` | `s<sub>y/x</sub> = √(2.72 × 10<sup>−5</sup> / 4) = <strong>0.00261</strong> (absorbance)` | El post de calibración escribe «0.00289 (absorbance)», sin «AU». Además, superíndice en HTML con signo menos real (guía, 3.2) |
| 13 | Notación | Línea 81 | `Σ(residuals)² = 2.72 × 10⁻⁵` | `Σ(residuals)² = 2.72 × 10<sup>−5</sup>` | Superíndice en HTML, como pide la guía (3.2) |
| 14 | Notación | Línea 88 | `0.003, 0.002 and 0.004 AU` | `…0.002 and 0.004 (absorbance)`, o bien `Ten independent reagent blanks gave absorbances of 0.004, …, 0.002 and 0.004` | Igual que en las filas 11 y 12: sin «AU» |
| 15 | Puntuación | Líneas 27, 28, 49 | `"not detected" or "\< LOD"`, `"detected, \< LOQ"`, `(the "standard error" in Excel's…` | `“not detected” or “&lt; LOD”`, `“detected, &lt; LOQ”`, `the “standard error”` | El post de la serie usa comillas tipográficas: `“&lt; LOQ”` |
| 16 | Puntuación | Línea 5 (resumen) | `one worked example with real numbers, and how to choose` | `a worked example with real numbers and how to choose` | El resto del borrador y el post de la serie no usan coma serial («ICH Q2(R2), Eurachem and ISO/IEC 17025»). Además, «a» suena más natural que «one» |
| 17 | Puntuación | Línea 25 | `In practice that gives three zones for a result:` | `In practice, that gives three zones for a result:` | Coma tras el complemento introductorio |
| 18 | Puntuación | Línea 150 (Sources) | `ISO 11843-2:2000. *Capability of detection – Part 2:` | `Capability of detection — Part 2:` | El título ISO usa raya (em dash), no semirraya |
| 19 | Gramática | Línea 28 | `**Between LOD and LOQ:** the analyte is present` | `**Between the LOD and the LOQ:**` | Paralelismo con «Below the LOD» y «Above the LOQ» |
| 20 | Gramática | Línea 57 | `Common in chromatography and other techniques with a visible baseline.` | `This approach is common in chromatography and other techniques with a visible baseline.` | Frase sin verbo al inicio de la sección |
| 21 | Gramática | Línea 93 | `The curve gives limits about twice as high as the blanks.` | `The curve gives limits about twice as high as those from the blanks.` | Comparación incorrecta: compara «limits» con «blanks» |
| 22 | Gramática | Línea 110 | `**Using the standard deviation of the signal instead of the concentration** in method 1 without dividing by the slope.` | `**Using the standard deviation of the signal in Method 1** without dividing it by the slope to convert it to concentration.` | Tal como está, la frase se entiende mal: parece decir que se usa «la concentración» en lugar de la señal |
| 23 | Gramática | Línea 124 (FAQ) | `3.3 comes from the sum… 10 is a convention:` | `The factor 3.3 comes from the sum… The factor 10 is a convention:` | En inglés americano no se empieza una oración con una cifra |
| 24 | Gramática | Línea 136 (FAQ) | `prepared and measured over different runs if possible` | `prepared and measured in different runs, if possible` | «in different runs» es la colocación habitual. La coma aísla la condición |
| 25 | Claridad | Línea 23 | `limit of quantitation (LOQ), also called limit of quantification` | `limit of quantification (LOQ), also called limit of quantitation` | El post de la serie y la fuente Eurachem usan «quantification». Conviene que sea la forma principal |
| 26 | Claridad | Línea 57 | `Compare the height of the analyte peak with the baseline noise:` | `Compare the height of the analyte peak with the baseline noise (the signal-to-noise ratio, S/N):` | «S/N» aparece en la línea 59 sin haberse definido (guía, 4: cada término se define la primera vez) |
| 27 | Claridad | Línea 62 | `(peak-to-peak or RMS)` | `(peak-to-peak or root mean square, RMS)` | La sigla no está definida |
| 28 | Claridad | Línea 93 | `if precision (RSD) and recovery meet` | `if the precision (relative standard deviation, RSD) and recovery meet` | Primera aparición de la sigla. La FAQ (línea 124) la escribe completa |
| 29 | Claridad | Línea 66 | `Six standards (including the blank) give this curve:` | `Five standards and a blank (six calibration points) give this curve:` | Es la fórmula del post de la serie y evita llamar «standard» al blanco |
| 30 | Claridad | Línea 53 | `The curve should be built with standards close to the expected limit;` | `Build the curve with standards close to the expected limit;` | Pasiva innecesaria. El resto del artículo usa el imperativo |
| 31 | Claridad | Línea 105 | `Two labs can get different LODs for the same method only because they calculated them differently.` | `Two labs can get different LODs for the same analytical method simply because they calculated them differently.` | Con «only» se entiende «solo pueden diferir por eso». Además, «method» se confunde aquí con el método de cálculo |
| 32 | Claridad | Línea 101 (tabla) | `Methods where the blank gives a measurable signal` | `Techniques where the blank gives a measurable signal` | En la misma tabla, «Method» es la forma de cálculo. Aquí se habla de la técnica analítica |
| 33 | Claridad | Línea 111 | `The formula gives an estimate; spiked samples at that level prove it.` | `…; spiked samples at that level confirm it.` | Coherencia con «confirm the LOQ» de las líneas 93 y 132. «prove» es demasiado fuerte |
| 34 | Terminología | Línea 120 (FAQ) | `measure with acceptable precision and accuracy` | `measure with acceptable precision and trueness` | Así se dice en la definición de la línea 23. Hay que usar un solo término (ver la tabla) |
| 35 | Terminología | Líneas 84, 88, 110 | `(method 2)`, `(method 1)`, `in method 1` | `(Method 2)`, `(Method 1)`, `in Method 1` | En los H2 y en el índice va con mayúscula. Conviene tratarlo como nombre propio en todo el texto |
| 36 | Terminología | Líneas 95 y 138 | `choose the blank method… or choose the calibration method`, `with the blank, calibration curve or signal-to-noise method` | `choose the blank replicates method… or the calibration curve method`, `with the blank replicates, calibration curve or signal-to-noise method` | Que coincida con los nombres de los H2. Si la calculadora usa otras etiquetas, copiarlas literalmente |
| 37 | Terminología | Línea 142 | `does the regression, interpolates unknowns and calculates LOD and LOQ.` | `runs the linear regression, interpolates your unknowns and calculates LOD and LOQ. No macros.` | El mismo bloque de plantilla en el post de calibración usa este texto |
| 38 | Formato | Línea 77 | `**1. Regression.** Least squares gives:` | `**1. Regression.** A least-squares fit gives:` | El post de la serie escribe «least-squares» con guion cuando funciona como adjetivo |
| 39 | Formato | Líneas 148–151 (Sources) | `ICH Q2(R2). *Validation of Analytical Procedures*, 2023.` / `Miller, J. N. & Miller, J. C. … 2010 (chapter 5).` | `ICH (2023). *Q2(R2) Validation of Analytical Procedures*.` / `Miller, J. N. and Miller, J. C. (2010). *Statistics and Chemometrics for Analytical Chemistry* (6th ed.). Pearson (Chapter 5).` Aplicar el mismo formato a Eurachem e ISO | Mismo formato de cita que el post de la serie: autor (año), título, ed., «and» en lugar de «&», «Chapter» con mayúscula |
| 40 | Formato | Líneas 162–163 (sidebar) | `How to Make a Calibration Curve and Find an Unknown Concentration`, `How to Document Analytical Method Validation: Report Structure and Example` | `→ How to make a calibration curve`, `→ How to document an analytical method validation` | El sidebar del post de la serie usa mayúscula solo inicial, flecha y el título corto. Aquí falta la flecha y los títulos están en Title Case |
| 41 | Formato | Línea 31 frente a 44, 102, 128 | `ICH Q2(R2)` / `ICH Q2` | Se acepta: forma completa en la primera mención y después «ICH Q2» | Solo una comprobación. Es el mismo criterio del post de la serie |
| 42 | Formato | Línea 35 | `Measure at least 7 to 10 independent blanks (or samples with a very low level of analyte), convert each reading…` (34 palabras) | Opcional: `Measure at least 7 to 10 independent blanks (or samples with a very low level of analyte). Convert each reading to concentration with the calibration slope, then calculate…` | Está al límite de las ~35 palabras |

## Coherencia terminológica
| Concepto | Variantes encontradas (n.º de veces) | Forma recomendada |
|---|---|---|
| Límite de cuantificación | «limit of quantitation» (1, línea 23); «limit of quantification» (1, línea 23, «also called»); «quantification» en la fuente Eurachem (1) | **limit of quantification (LOQ)**, con «quantitation» como alternativa una sola vez. Es la forma del post de calibración |
| Exactitud | «trueness» (1, línea 23); «accuracy» (1, línea 120) | Elegir una sola. Propuesta: **trueness**, que ya está en la definición. Si se prefiere la forma de ICH, «accuracy» en ambos sitios |
| Desviación estándar residual | «residual standard deviation» (3: líneas 49, 81, 128); «sy/x» (5); «regression residual» (1, línea 132); «standard error» (1, línea 49, como nombre en Excel) | **residual standard deviation, s<sub>y/x</sub>**. «standard error» solo como etiqueta de Excel. En la línea 132, «the residual standard deviation» |
| Señal/ruido | «signal-to-noise» (5); «S/N» (4, sin definir) | **signal-to-noise ratio (S/N)** en la primera mención del cuerpo y después S/N |
| Desviación estándar relativa | «RSD» (1, línea 93, sin definir); «relative standard deviation» (1, línea 124) | **relative standard deviation (RSD)** en la primera aparición |
| Método 1 | «Blank replicates» (H2 e índice); «blank replicates» (líneas 100, 132); «blanks (method 1)» (88); «blank method» (95, 138) | **Method 1 (blank replicates)** / «blank replicates method» |
| Método 2 | «Calibration curve (3.3σ/S)» (H2 e índice); «the curve (method 2)» (84); «calibration method» (95); «calibration curve method» (138) | **Method 2 (calibration curve)** / «calibration curve method» |
| Mayúscula en «Method N» | «Method 1/2/3» (H2 e índice); «method 1/2» (84, 88, 110) | **Method 1, Method 2, Method 3** |
| Unidad de la pendiente y de s<sub>y/x</sub> | «AU per mg/L» (1); «AU» (2) | Pendiente en **L/mg**; s<sub>y/x</sub> y lecturas como «(absorbance)». Así lo hace el post de la serie |
| Subíndices | «sy/x», «x̄blank», «sblank», «yᵢ», «ŷᵢ», «10⁻⁵» | **`<sub>` y `<sup>` en HTML** (s<sub>y/x</sub>, x̄<sub>blank</sub>, s<sub>blank</sub>, y<sub>i</sub>, 10<sup>−5</sup>) |
| Comillas | Rectas "…" (4) | **Comillas tipográficas “…”**, como «“&lt; LOQ”» en el post de la serie |
| Símbolo de la pendiente | «S» en todo el borrador; «m» en el post de calibración | Mantener **S** porque es la fórmula ICH. Si se quiere enlazar mejor la serie, añadir una vez: «S is the slope of the curve (m in the calibration curve guide)» |
| Línea de calibración | «calibration line» (44); «the line» (53); «regression line» (128); «the curve» (varias) | Aceptable. Preferir **calibration curve** y usar «regression line» solo para hablar del ajuste |
| Puntos de calibración | «Six standards (including the blank)» (66) | **Five standards and a blank (six calibration points)**, como en la serie |
| Coma serial | Sin coma serial en general; con coma serial en la línea 5 | **Sin coma serial**, que es el uso del sitio |

## Párrafos a dividir o reescribir
- «**5. Compare and decide.** The curve gives limits about twice as high…» (línea 93): unas 82 palabras y 3 oraciones. La última tiene unas 45. Propuesta: cortarla en dos y aplicar las filas 8, 21 y 28. Por ejemplo: «…while the blanks only show the noise near zero. A conservative, defensible choice is to report the higher values (LOD 0.017 mg/L, LOQ 0.052 mg/L). Then confirm the LOQ by analyzing a few samples spiked at about 0.05 mg/L: if the precision (relative standard deviation, RSD) and recovery meet your acceptance criteria, the LOQ holds.»
- «**4. LOD and LOQ from blanks (method 1).** Ten independent reagent blanks read…» (línea 88): no es largo, pero mezcla datos, fórmula y resultado en una sola línea con saltos forzados. Propuesta: una oración para las lecturas y otra para la conversión («Converted to concentration with c = (A − 0.00327) / 0.4978, they give:»). Después, los resultados en líneas separadas con `<br>`, como en el paso 4 del post de calibración.
- «Inject a low standard of concentration C…» (línea 62): unas 55 palabras y 2 oraciones. Se acepta. Opcional: poner las dos fórmulas de escalado en un `post-formula` aparte para que se lean de un vistazo.

## Otras observaciones (fuera de la tabla)
- El post de la serie abre con un párrafo de respuesta directa antes del primer H2 (guía, 5.4). Este borrador empieza directamente con «What LOD and LOQ mean». Conviene añadir un párrafo de unas 50 palabras con las tres fórmulas resumidas.
- Las respuestas de la FAQ (líneas 118–136) deben copiarse sin cambios al JSON-LD `FAQPage` una vez aplicadas las correcciones 23, 24 y 34.
- Comprobado: /home/user/QuimCalc/quimcalc/en/tools/recovery-bias-calculator.html existe, y el resto de destinos ya se enlazan desde el post de la serie.
</details>

<details><summary>Revisor SEO</summary>

# Revisión SEO: /tmp/claude-0/s/775928119179/scratchpad/lod/borrador.md

(Post solo en inglés. URL prevista: https://quimcalc.com/en/blog/how-to-calculate-lod-and-loq.html. No edité ni creé ningún archivo.)

## Resumen
**Keyword principal:** «how to calculate LOD and LOQ». La investigación del sitio ya la marcaba como la keyword EN de este tema (`revisiones/investigacion-ingles-2026-10-25.md`, l. 62). Secundarias: «LOD and LOQ from calibration curve», «3.3σ/S», «LOD vs LOQ», «LOD and LOQ in Excel», «signal to noise LOD».

**Slug:** conviene mantener `how-to-calculate-lod-and-loq`. Coincide con la keyword, sigue el patrón `how-to-…` de los demás posts EN y no choca con ningún archivo. No conviene acortarlo a `lod-loq`, porque se parecería demasiado a la herramienta.

**Puntos críticos:**
1. **El riesgo de canibalización es mayor que con el post de la curva.**
   - El precedente es exactamente este tema: el post ES `que-es-el-limite-de-deteccion` se fusionó en `herramientas/lod-loq.html`, con un 301 en `quimcalc/vercel.json` (l. 135–140).
   - A diferencia de la herramienta de curva, la herramienta EN de LOD/LOQ ya tiene una sección educativa con los 3 métodos y sus fórmulas.
   - El borrador repite casi literalmente los H2 de la herramienta y el «3 Methods» de su title (ver hallazgo 1).
2. **No hay respuesta directa al principio.** Ni el resumen ni el primer párrafo contienen «calculate LOD and LOQ».
3. **El primer enlace a la calculadora está en el 5.º H2.** La guía lo pide dentro de los dos primeros.
4. **Rutas:** todas empiezan en la raíz (`/en/...`) y el CTA usa una URL absoluta. Las anclas del índice (`#what`, `#blank`…) no tienen ids reales.
5. **Restos del borrador:** «Method validation» suelto (no es una categoría), «Month AAAA», barras invertidas finales y `\[`. Falta la imagen.

## Title y meta
El borrador no tiene `<title>` ni meta. Como title de reserva uso H1 + « | QuimCalc», y el resumen como meta.

| | Texto | Largo |
|---|---|---|
| Title actual (H1 + sufijo) | How to Calculate LOD and LOQ: 3 Methods with a Worked Example \| QuimCalc | 72 |
| Alternativa A | How to Calculate LOD and LOQ (Worked Example) \| QuimCalc | 56 |
| Alternativa B | How to Calculate LOD and LOQ: Blank vs 3.3σ/S \| QuimCalc | 56 |
| Alternativa C | How to Calculate LOD and LOQ: Formulas + Example \| QuimCalc | 59 |
| Meta actual (resumen) | Blank replicates, the calibration curve and signal-to-noise: the formulas, one worked example with real numbers, and how to choose and report the result. | 153 (sin «LOD»/«LOQ») |
| Alternativa A | LOD and LOQ worked example: phosphate at 880 nm, 3.3σ/S from the curve vs 10 blanks (0.017 vs 0.009 mg/L) and which value to report. Free calculator. | 149 |
| Alternativa B | Step-by-step LOD and LOQ from blank replicates, the calibration curve (3.3σ/S) or S/N, with a worked example and the mistakes that skew your limits. | 148 |
| Alternativa C | Why does 3.3σ/S give a higher LOD than your blanks? Formulas, a phosphate example with real data, and how to report LOD and LOQ. Try the free calculator. | 153 |

**Recomendación: title A + meta A.**
- **Title A:** la keyword exacta va al principio y «Worked Example» marca la intención tutorial. Evita a propósito el «3 Methods» del title de la herramienta («LOD and LOQ Calculator: 3 Methods (ICH Q2)»).
- **Meta A:** da datos concretos, como la meta que funcionó en el post de la curva, y lleva un CTA. Sus cifras (0.017 / 0.009 mg/L) tienen que coincidir con las finales después de la revisión técnica.
- **Copias:** title igual en `og:title` y `twitter:title`. Meta idéntica en `description`, `og:description`, `twitter:description` y en `description` / `en.description` de `posts.json`.
- **H1:** propongo «How to Calculate LOD and LOQ: Formulas and a Worked Example» (59). Así sale «3 Methods», que hoy repite el title de la herramienta. El H1 tiene que ser igual al `headline` del JSON-LD.

## Hallazgos
| # | Prioridad | Área | Problema | Propuesta |
|---|---|---|---|---|
| 1 | alta | Canibalización con `/en/tools/lod-loq-calculator.html` | Solapamientos con la herramienta:<br>• H2 «What LOD and LOQ mean» ≈ «What are the LOD and the LOQ?»<br>• H2 «Which method to use» ≈ «Which method should I use?»<br>• Las 3 secciones de método repiten los 3 bloques de la herramienta (mismas fórmulas).<br>• «3 Methods» en el H1 = title de la herramienta.<br>El precedente ES es este mismo tema. | **Decisión del editor.** Si se publica como post, que la diferencia de intención sea clara: la herramienta = «calculator» y definiciones breves; el post = «how to calculate», ejemplo resuelto comparando métodos, Excel, cómo informar y cómo verificar el LOQ. En concreto:<br>• renombrar los H2 (tabla de abajo);<br>• agregar un H3 «In Excel» bajo el método 2 (`=3.3*STEYX(y,x)/SLOPE(y,x)`), que es la búsqueda que hoy ganan BiteSizeBio y thebricks;<br>• no repetir las FAQ de la herramienta;<br>• enlazar el post desde el cuerpo de la herramienta;<br>• antes de publicar, mirar en Search Console qué consultas trae la herramienta EN: si ya recibe impresiones de «how to calculate LOD and LOQ», el post compite de frente;<br>• medir la indexación a las 4–6 semanas. Si no se indexa, llevar el ejemplo resuelto a la herramienta con 301, como en ES.<br>Opción prudente: esperar a ver si el post de la curva (publicado el 22/12) se indexa, a principios de febrero de 2027. |
| 2 | alta | Coherencia con la herramienta | La herramienta dice «Measure the blank at least 10 times» y la ayuda «At least 5 readings». El post dice «7 to 10 independent blanks» y marca como error «Measuring one blank ten times». Dos páginas del sitio se contradicen. | Unificar el criterio. Propuesta: en la herramienta, «Measure at least 10 independent blanks». Que lo valide el revisor técnico. |
| 3 | alta | Fragmento destacado / keyword al principio | No hay respuesta directa antes del primer H2, y las primeras ~50 palabras no contienen «calculate LOD and LOQ». | Primer párrafo (≈55 palabras): «To calculate LOD and LOQ, measure 7 to 10 independent blanks and use LOD = x̄ + 3s and LOQ = x̄ + 10s, or take the slope (S) and the residual standard deviation (σ) of the calibration curve: LOD = 3.3σ/S and LOQ = 10σ/S. In chromatography, use the concentrations that give S/N = 3 and 10.» |
| 4 | alta | Enlace a la calculadora principal | El primer enlace contextual está en «Worked example» (5.º H2). | Agregar uno en el 1.er o 2.º H2 (ver «Faltantes»). |
| 5 | alta | Rutas | `/en/tools/…`, `/en/blog/…` y el CTA `https://quimcalc.com/en/tools/lod-loq-calculator.html`. | Desde `/en/blog/` usar `../tools/<slug>.html` y `<slug>.html`. CTA `../tools/lod-loq-calculator.html` dentro de `div.cta-herramienta`, después de la ficha del autor. Gumroad queda absoluto, con `target="_blank" rel="noopener"` dentro de `aside.bloque-planilla` (`data-planilla="curva-calibracion"`), como en la plantilla. |
| 6 | media | Ids / índice | Las anclas `#what`, `#blank`, `#curve`… no son ids explícitos: un conversor generaría otros y el índice quedaría roto. | Poner los ids a mano (tabla de abajo). «In this article», «Related tools» y «You may also like» van a `sidebar-card`, no como H2. |
| 7 | media | Categoría | «Method validation» no existe en `data/categorias.json`. | `"category": "Normativa y calidad"`, `"category_color": "#DC2626"` (EN «Quality and standards»). Es la del post ES original de LOD y la de los posts de validación y Grubbs. |
| 8 | media | Fecha | «Month AAAA». | Mes real («January 2027») y `date_sort` ISO. Usar la misma fecha en `datePublished`, `dateModified`, `article:published_time` y `posts.json`. |
| 9 | media | FAQ | Las respuestas tienen ~30–45 palabras. «What is the difference between LOD and LOQ?» ya la responde el 1.er H2, y se parece a la FAQ de la herramienta («Why is the LOQ always higher…»). | Usar el bloque propuesto: sale esa pregunta y entra la de Excel. |
| 10 | media | Imagen | El borrador no tiene imagen. | Ver «Imagen». |
| 11 | baja | Anchor | «[validation report]» es poco descriptivo. | «[how to document a method validation](how-to-document-analytical-method-validation.html)». |
| 12 | baja | Breadcrumb | Si se pone «LOD and LOQ», el nombre es igual al de la herramienta. | Usar «How to calculate LOD and LOQ» en el visible y en `BreadcrumbList`. |
| 13 | baja | Errores comunes | Están como lista. | Pueden quedar así, como en los demás posts EN. |

### Jerarquía de encabezados propuesta (sin saltos de nivel)
- H1: How to Calculate LOD and LOQ: Formulas and a Worked Example
- H2 `id="lod-vs-loq"`: LOD vs LOQ: what each limit means for a result
  - Captura «LOD vs LOQ» y se centra en las 3 zonas para informar, que la herramienta no tiene.
- H2 `id="blank-method"`: Method 1: LOD and LOQ from blank replicates
- H2 `id="calibration-curve-method"`: Method 2: LOD and LOQ from the calibration curve (3.3σ/S)
  - H3 `id="excel"`: Calculating 3.3σ/S in Excel (nuevo: SLOPE y STEYX)
- H2 `id="signal-to-noise-method"`: Method 3: Signal-to-noise ratio (S/N = 3 and 10)
- H2 `id="worked-example"`: Worked example: LOD and LOQ of phosphate at 880 nm
- H2 `id="which-method"`: Blank, curve or S/N: which method to use
- H2 `id="common-mistakes"`: Common mistakes when calculating LOD and LOQ
- H2 `id="faq"`: Frequently asked questions
  - un H3 por pregunta
- H2 `id="sources"`: Sources

### Keyword
| Ubicación | ¿Aparece? | Comentario |
|---|---|---|
| Title | no hay title | Las alternativas A, B y C la llevan al principio. |
| H1 | sí | |
| Primeras ~50 palabras | no | Se resuelve con el párrafo del hallazgo 3. |
| H2 | no | Los H2 propuestos de métodos y errores llevan «LOD and LOQ». |

## Imagen
- **Propuesta:** reutilizar `/home/user/QuimCalc/quimcalc/blog/posts/img/que-es-el-limite-de-deteccion.webp`.
  - Quedó sin uso tras la fusión: solo la nombran la redirección de vercel.json y documentos.
  - Ya está en `.webp` y encaja con un ejemplo de UV-Vis.
  - Para seguir el criterio del post de la curva, conviene copiarla como `how-to-calculate-lod-and-loq.webp` y apuntar ahí (`"image": "img/how-to-calculate-lod-and-loq.webp"`).
- **Atributos:** `src="../../blog/posts/img/<archivo>.webp"`, `class="post-figura__img"`, `loading="eager"` (es la principal).
- **`width`/`height`:** hay que medirlos con PIL o `identify`. La proporción es ~2,8:1, como la imagen de la curva.
- **alt:** «Gloved hand pipetting a nearly colorless blank into a cuvette next to a UV-Vis spectrophotometer, with volumetric flasks and vials on the lab bench»
- **Figura opcional en el cuerpo:** un SVG de las 3 zonas en `#lod-vs-loq` (not detected / detected < LOQ / quantified), con `loading="lazy"`, `width` y `height`. alt: «Concentration axis divided at the LOD and the LOQ into three zones: not detected, detected but below the LOQ, and quantified»

## Enlaces internos
Comprobé con Glob que existen todos los destinos del borrador: `lod-loq-calculator`, `calibration-curve-calculator`, `recovery-bias-calculator`, `measurement-uncertainty-calculator` y los posts `how-to-make-a-calibration-curve` y `how-to-document-analytical-method-validation`. No hay enlaces rotos ni anchors «here». Solo falla el formato de las rutas (hallazgo 5).

**Existentes** (con la ruta corregida):
- Method 2 → `how-to-make-a-calibration-curve.html`, anchor «how to make a calibration curve».
- Worked example → `../tools/lod-loq-calculator.html`, anchor «LOD and LOQ calculator».
- Which method → `how-to-document-analytical-method-validation.html`, anchor «validation report» (mejorar, hallazgo 11).
- CTA → herramienta LOD/LOQ (hay que corregir la ruta).
- Bloque de planilla → Gumroad.
- «Related tools» y «You may also like» → barra lateral.

**Faltantes (anchor → destino → dónde):**
- «…There are three common ways to calculate them, and the [LOD and LOQ calculator](../tools/lod-loq-calculator.html) applies all three.» → `../tools/lod-loq-calculator.html` → final del H2 `#lod-vs-loq`. **Alta.** Con el del ejemplo suma 2 enlaces en el cuerpo, que es el máximo.
- «…get the slope and s<sub>y/x</sub> (reported as Se) from the [calibration curve calculator](../tools/calibration-curve-calculator.html)» → `../tools/calibration-curve-calculator.html` → Method 2, después de la fórmula de s<sub>y/x</sub>.
- «…calculate the mean and standard deviation of the blanks, and check them for outliers, with the [Grubbs and Dixon outlier test calculator](../tools/grubbs-dixon-outlier-test.html)» → `../tools/grubbs-dixon-outlier-test.html` → Method 1.
- «…check recovery and RSD of the spiked samples with the [recovery and bias calculator](../tools/recovery-bias-calculator.html)» → `../tools/recovery-bias-calculator.html` → Worked example, paso 5. Hoy solo está en la barra lateral.
- Cambiar el enlace del método 2 para que apunte a `how-to-make-a-calibration-curve.html#check-linearity` o dejarlo a la página. Las dos opciones valen.
- Opcional: «[Grubbs vs Dixon Q test](grubbs-vs-dixon-q-test.html)» → en Common mistakes, si se agrega «Discarding a high blank without a statistical test».
- En «You may also like» de la barra lateral: sumar `grubbs-vs-dixon-q-test.html`.

**Entrantes propuestos desde páginas EN existentes.** No ponerlos en «Further reading» de las herramientas: ese bloque lo regenera `scripts/build_profundizar_en.py`.
1. `/home/user/QuimCalc/quimcalc/en/tools/lod-loq-calculator.html`, H2 «Which method should I use?», después del bloque de S/N (l. ~351) y antes de «Frequently asked questions»: «For a worked example that applies the blank and calibration curve methods to the same data, and explains why they disagree, see [how to calculate LOD and LOQ step by step](../blog/how-to-calculate-lod-and-loq.html).» **Es el más importante:** le dice a Google cuál de las dos páginas responde «how to».
2. `/home/user/QuimCalc/quimcalc/en/tools/calibration-curve-calculator.html`, viñeta «Estimated LOD and LOQ» (l. 437): agregar «…; [how to calculate LOD and LOQ](../blog/how-to-calculate-lod-and-loq.html) compares the methods with a worked example.»
3. `/home/user/QuimCalc/quimcalc/en/blog/how-to-make-a-calibration-curve.html`:
   - Cuerpo, l. 400, después de «…confirm it with standards near that level.»: «[How to calculate LOD and LOQ](how-to-calculate-lod-and-loq.html) explains why the curve and blank methods give different limits.»
   - Barra lateral «You may also like» (l. 580–582).
4. `/home/user/QuimCalc/quimcalc/en/blog/how-to-document-analytical-method-validation.html`:
   - Cuerpo, l. 301, viñeta «LOD and LOQ»: «…(see a [worked example of both methods](how-to-calculate-lod-and-loq.html#worked-example)).»
   - Su barra lateral.
5. `/home/user/QuimCalc/quimcalc/en/tools/recovery-bias-calculator.html`, H2 «Typical acceptance criteria», párrafo de l. 314–316: «Near the LOQ, wider limits are usual; spiked samples at that level are how the [LOQ is confirmed](../blog/how-to-calculate-lod-and-loq.html#worked-example).»
6. Opcional: `/home/user/QuimCalc/quimcalc/en/tools/grubbs-dixon-outlier-test.html`, sección educativa (H2 «Outlier detection», l. ~281): una frase sobre revisar las réplicas del blanco antes de calcular el LOD.
7. Opcional: la columna «From the blog» del pie EN (`scripts/build_layout.py`). Es la misma táctica que se usó en ES para posts sin indexar.
8. El índice del blog EN se genera solo con `sync_indexes.py` (por `solo_en`).

## Datos estructurados, canonical y OG
- **Canonical / og:url:** `https://quimcalc.com/en/blog/how-to-calculate-lod-and-loq.html`.
- **Sin hreflang ni `og:locale:alternate`**, como la plantilla.
- **OG / Twitter:** `og:type` article, `og:site_name` QuimCalc, `og:locale` en_US, `article:published_time` = fecha real.
  - `og:image`: `https://quimcalc.com/assets/og-image.png` (genérica, 1200×630, como la plantilla).
  - `og:image:alt`: «How to Calculate LOD and LOQ (Worked Example) — QuimCalc».
  - `twitter:card` summary_large_image.
- **Article:**
  - `headline` = H1 exacto.
  - `description` = meta A.
  - `image` = `https://quimcalc.com/blog/posts/img/<archivo>.webp`.
  - `datePublished` = `dateModified` = fecha real.
  - `author`, `publisher` y `mainEntityOfPage` copiados de la plantilla (con la URL nueva). `inLanguage` en.
- **FAQPage:** las mismas 5 preguntas y respuestas que la FAQ visible, en texto plano con Unicode (σ, x̄, s<sub>y/x</sub> → «sy/x»), con `inLanguage` en. No debe contradecir el `FAQPage` de la herramienta (hallazgo 2).
- **BreadcrumbList:** Home (`https://quimcalc.com/en/`) › Blog (`https://quimcalc.com/en/blog/index.html`) › «How to calculate LOD and LOQ», sin `item` en el último.
- **HowTo:** no. Son tres métodos alternativos, no un procedimiento único, y ningún post EN lo usa.
- **Script de compartir:** URL y título del post nuevo.
- **posts.json** (modelo de la entrada `how-to-make-a-calibration-curve`):
  - `"slug": "how-to-calculate-lod-and-loq"`, `"solo_en": true`
  - `title` / `en.title` = H1; `description` / `en.description` = meta A
  - `"category": "Normativa y calidad"`, `"category_color": "#DC2626"`
  - `date`, `date_sort`, `minutes` 7, `image`, `image_alt` (también dentro de `en`)
  - opcional: `"en.og_highlight": {"valor": "LOD 0.017 mg/L", "texto": "phosphate, 3.3σ/S vs blanks"}`. Hoy se ignora, porque `build_og_images.mjs` salta los `solo_en`.

## FAQ propuesta
Reemplaza la del borrador. Sale «What is the difference between LOD and LOQ?», que ya responde el 1.er H2 y se parece a la FAQ de la herramienta. Entra la de Excel. Ninguna repite las 3 FAQ de la herramienta. Que el revisor técnico valide la de Excel (STEYX = s<sub>y/x</sub> con n − 2) y el criterio de blancos del hallazgo 2.

**Why are 3.3 and 10 used in the LOD and LOQ formulas?**
The 3.3 comes from adding the one-sided t (or z) values for a 5% false-positive and a 5% false-negative rate, about 1.645 + 1.645. The 10 is a convention: at that level the relative standard deviation of a result is roughly 10%, which most methods accept as the lower limit for quantitation.

**Which standard deviation should I use in 3.3σ/S?**
ICH Q2 accepts three choices: the standard deviation of blank responses, the residual standard deviation of the regression (sy/x, the "standard error" in Excel) or the standard deviation of the intercept. They give different limits, so state which one you used in the validation report and build the curve with standards close to the expected limit.

**How do I calculate LOD and LOQ in Excel?**
Put concentrations in one column and signals in another. Use =SLOPE(y,x) for the slope and =STEYX(y,x) for the residual standard deviation. Then LOD = 3.3*STEYX(y,x)/SLOPE(y,x) and LOQ = 10*STEYX(y,x)/SLOPE(y,x), both in concentration units. Check the result with the LOD and LOQ calculator and confirm the LOQ with spiked samples.

**Why do I get a different LOD with blanks and with the calibration curve?**
Each method measures a different source of noise. The regression residual includes the scatter of every standard across the range, so it usually gives a higher LOD than blank replicates, which only show the noise near zero. That is normal: report the method you used and confirm the LOQ with spiked samples at that level.

**How many blank replicates do I need for the LOD?**
At least 7 to 10 independent blanks, each prepared from scratch and ideally measured on different days or runs. Reading the same blank solution ten times in a row only measures instrument repeatability, so the standard deviation comes out too small and the LOD looks better than the method really is.

## Archivos de referencia
- /home/user/QuimCalc/quimcalc/en/blog/how-to-make-a-calibration-curve.html (plantilla)
- /home/user/QuimCalc/quimcalc/en/tools/lod-loq-calculator.html
- /home/user/QuimCalc/quimcalc/en/tools/calibration-curve-calculator.html
- /home/user/QuimCalc/quimcalc/en/tools/recovery-bias-calculator.html
- /home/user/QuimCalc/quimcalc/en/blog/how-to-document-analytical-method-validation.html
- /home/user/QuimCalc/quimcalc/blog/posts/img/que-es-el-limite-de-deteccion.webp
- /home/user/QuimCalc/data/posts.json
- /home/user/QuimCalc/data/categorias.json
- /home/user/QuimCalc/revisiones/fusion-posts-en-herramientas-2026-12-11.md
- /home/user/QuimCalc/revisiones/investigacion-ingles-2026-10-25.md
</details>

