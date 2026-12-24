# Revisión editorial — how-to-make-a-calibration-curve — 2026-12-22

Artículo: borrador Markdown «Borrador_EN__how_to_make_a_calibration_curve.md» (post en inglés, sin versión en español) · URL prevista: https://quimcalc.com/en/blog/how-to-make-a-calibration-curve.html

## Resumen
| Área | Críticos | Altos / imprecisos | Menores / sugerencias |
|---|---|---|---|
| Técnica | 0 | 4 | 9 |
| Estilo | 0 | 13 (claridad) + 7 (restos de Word) | 14 |
| SEO | 6 (prioridad alta) | 7 (media) | 2 (baja) |

Los cálculos del ejemplo del hierro están todos bien (12 de 12 recalculados), y las fórmulas coinciden con Miller & Miller y con las dos calculadoras del sitio. Los problemas son de otro tipo:
- **Estrategia:** en español, un post de este tema se fusionó en la herramienta porque Google no lo indexaba.
- **Registro:** hoy los scripts no permiten registrar un post que solo existe en inglés.
- **Datos del ejemplo:** con cubeta de 1 cm, la pendiente es unas 4 veces menor que la real del complejo de fenantrolina.

## 1. Críticos (corregir antes de cualquier otra cosa)
1. **Canibalización con la calculadora EN — decisión del editor** (SEO 1). En español, el post `como-construir-curva-de-calibracion` se fusionó el 11/12 en `herramientas/curva-calibracion.html`, con redirección 301, porque Google no lo indexaba (ver `revisiones/fusion-posts-en-herramientas-2026-12-11.md`).
   - **Opción a: publicarlo como post.** Hay que diferenciarlo de la herramienta: procedimiento completo, ejemplo resuelto, residuales e incertidumbre de x₀. Además:
     - quitar la FAQ «How many standards», que duplica la de la herramienta;
     - enlazar el post desde el cuerpo de la herramienta;
     - medir la indexación en Search Console a las 4–6 semanas.
   - **Opción b: hacer lo mismo que en español.** Llevar el contenido a la herramienta EN como sección «How to build the curve step by step».
2. **No hay forma de registrar un post solo-EN** (SEO 3). `posts.json` cuelga cada post EN de uno ES, y el sitemap solo agrega URLs EN que tengan par.
   - Propuesta: marca `"solo_en": true` en `posts.json`.
   - Ajustes en los scripts:
     - `update_blog_index`: que lo excluya;
     - `update_sitemap`: que agregue la URL EN;
     - `build_og_images.mjs`: que lo salte o tenga rama EN.
3. **El blanco contradice a la herramienta** (técnico I4 + SEO 2).
   - Qué dice el borrador: «Zero the instrument with the reagent blank» y, a la vez, usa el blanco como punto (0; 0.004).
   - Qué dice la FAQ de la herramienta: si se pone a cero con el blanco, no se agrega como punto.
   - Corrección propuesta (técnico): poner a cero con agua o solvente y medir el blanco de reactivos como punto x = 0. Hay que ajustar Step 2, «Subtracting the blank twice» y la FAQ.
4. **Title de 76 caracteres** (SEO). Alternativas:
   - A «How to Make a Calibration Curve (Worked Example) | QuimCalc» (59);
   - B «How to Make a Calibration Curve in 5 Steps | QuimCalc» (53, recomendada);
   - C «Calibration Curve: Find an Unknown Concentration | QuimCalc» (59).
5. **Enlace a la calculadora tarde y sin respuesta directa** (SEO 4–5). El primer enlace a la calculadora está en el 4.º H2. Falta el párrafo de respuesta directa (~50 palabras) antes del primer H2.
6. **Restos del borrador** (estilo 1–6, SEO 6, 8):
   - «Data analysis» suelto: categoría inexistente; usar «Instrumentation»;
   - «Month AAAA»;
   - barras invertidas finales y `\[`;
   - rutas `/en/...` y la URL absoluta del CTA (deben ser relativas).

## 2. Importantes
**Técnica**
- **I1 🔢 Realismo del ejemplo — decisión del editor.** Con ε ≈ 1,1 × 10⁴ L·mol⁻¹·cm⁻¹ y 1 cm, la pendiente real es ≈ 0,20 por mg/L, y a 10 mg/L la absorbancia llegaría a ≈ 2.
  - **Opción a:** aclarar que los patrones de 0–10 mg/L se diluyen 1:4 al desarrollar el color (25 mL a 100 mL). Los números quedan igual.
  - **Opción b:** cambiar el rango a 0–2,5 mg/L y recalcular todo.
- **I2:** «the slope is ε·l» vale solo con c en mol/L. Con c en mg/L, m = ε·l/(1000·M).
- **I3:** «Even spacing gives each point a similar weight» → «avoids a single isolated point dominating the slope».
- **I4:** el blanco (ver Críticos 3).

**Estilo**
- **Claridad:**
  - definir la ordenada, ŷᵢ, n, LOD/LOQ y check standard;
  - «diluted 1:10 (1 mL made up to 10 mL)»;
  - «(here y = A and x = c)»;
  - «± 1 standard deviation» en lugar de «1 s»;
  - «calibration range» de forma uniforme;
  - «diluted solution» en lugar de «measured solution».
- **Términos:**
  - «Class A»;
  - «carryover»;
  - «cuvette» (como en Beer-Lambert);
  - «five standards and a blank», también en el ejemplo, que dice «Six standards (including the blank)»;
  - viñetas de errores con gerundio;
  - «deviates by more than the acceptance limit».
- **Unidad de absorbancia (técnico S11 + estilo 31):** «AU» aparece en unos valores y en otros no, y el post de Beer-Lambert dice que la absorbancia no tiene unidades. Propuesta del técnico: «m = 0.04950 L/mg» y quitar «AU».

**SEO**
- **Meta:** alternativas A, B y C. La recomendada es la C: «Calibration curve example: 6 iron standards, slope, intercept, R² and residuals, and an unknown of 50.4 mg/L. Each step explained, plus a free calculator.» (154).
- **H2 con ids** y nombres más buscados (lista en el anexo SEO).
- «In this article», «Related tools» y «You may also like» van a la barra lateral, no como H2.
- **FAQ de 5** con respuestas de 40–60 palabras (sección 6).
- **Imagen:** `blog/posts/img/como-construir-curva-de-calibracion.webp`, que quedó sin uso tras la fusión. Ojo: los patrones de la imagen son azules y la fenantrolina da un color rojo anaranjado.
- **Enlaces faltantes en el cuerpo:**
  - calculadora en el primer H2;
  - calibración de material (Class A);
  - incertidumbre (paso 6);
  - validación (Step 4).
- **Enlaces entrantes:**
  - herramienta de curva («What does R² tell you?») y LOD/LOQ;
  - posts Beer-Lambert, validación y soluciones estándar;
  - diluciones seriadas.
  - No ponerlo en «Further reading»: ese bloque se regenera desde el español y el enlace se perdería.

## 3. Menores y sugerencias
- **Técnicas:**
  - S5: criterio cuantitativo para los residuales (el máximo es 1,3·s<sub>y/x</sub>, por debajo del umbral 2·s<sub>y/x</sub> de la calculadora);
  - S6: prueba t de la ordenada: s(b) = 0,0021, t = 1,75 < 2,78;
  - S7: IC 95 % ±1,1 mg/L; la pipeta de 1 mL aporta ≈ 0,17 mg/L;
  - S8: LOQ < primer patrón; en la muestra, LOD 1,9 y LOQ 5,8 mg/L;
  - S9: informar «< LOQ»;
  - S10: dejar registro al acortar el rango;
  - S12: ICH (5 niveles) / Eurachem (6 más blanco);
  - S13: edición de Standard Methods; hierro total tras reducir con hidroxilamina.
- **Estilo:**
  - coma tras frase introductoria;
  - resumen dividido;
  - subíndices s<sub>y/x</sub> y s<sub>x₀</sub>;
  - formato de las fuentes;
  - «→» en «You may also like»;
  - CTA «Enter the concentrations and signals».
- **SEO:**
  - errores comunes como H3 (opcional);
  - `og_highlight` «50.4 ± 0.4 mg/L», que necesita la rama EN de `build_og_images.mjs`;
  - sin HowTo;
  - sin hreflang ni `og:locale:alternate`.

## 4. Ejemplos recalculados

### Ejemplo 1: hierro por 1,10-fenantrolina a 510 nm (líneas 83–115)
- Datos del artículo: x = 0, 2, 4, 6, 8, 10 mg/L; A = 0.004, 0.101, 0.205, 0.297, 0.402, 0.498. Muestra: 3 lecturas, media y₀ = 0.253, dilución 1 mL → 10 mL, k = 3, n = 6.
- Resultados del artículo: x̄ = 5.000; ȳ = 0.25117; Σ(x−x̄)² = 70.0; m = 0.04950; b = 0.00367; R² = 0.9998; residuales +0.0003/−0.0017/+0.0033/−0.0037/+0.0023/−0.0007; SSres = 0.0000333; sy/x = 0.00289; c(diluida) = 5.04 mg/L; c(muestra) = 50.4 mg/L; sx₀ = 0.041 (diluida) y 0.41 (muestra); resultado 50.4 ± 0.4 mg/L; LOD = 0.19 mg/L; LOQ = 0.58 mg/L.
- Recalculado:
  ```python
  import math
  x=[0,2,4,6,8,10];y=[0.004,0.101,0.205,0.297,0.402,0.498];n=6
  xm=sum(x)/n;ym=sum(y)/n
  Sxx=sum((a-xm)**2 for a in x);Sxy=sum((a-xm)*(b-ym) for a,b in zip(x,y))
  m=Sxy/Sxx;b=ym-m*xm
  res=[yi-(m*xi+b) for xi,yi in zip(x,y)]
  SSr=sum(r*r for r in res);SSt=sum((yi-ym)**2 for yi in y)
  syx=math.sqrt(SSr/(n-2))
  y0=0.253;c=(y0-b)/m
  k=3;sx0=syx/m*math.sqrt(1/k+1/n+(y0-ym)**2/(m**2*Sxx))
  print(xm,ym,Sxx,m,b,1-SSr/SSt); print([round(r,4) for r in res],SSr,syx)
  print(c,c*10,sx0,sx0*10,3.3*syx/m,10*syx/m)
  sb=syx/math.sqrt(Sxx); sa=syx*math.sqrt(sum(a*a for a in x)/(n*Sxx)); print(sa,b/sa)
  ```
  → x̄ = 5.0; ȳ = 0.251167; Sxx = 70.0; m = 0.049500; b = 0.0036667; R² = 0.999806
  → residuales [0.0003, −0.0017, 0.0033, −0.0037, 0.0023, −0.0007]; SSres = 3.333e−5; sy/x = 0.0028868
  → c(diluida) = 5.0370; c(muestra) = 50.370; sx₀ = 0.041238 (diluida) y 0.41238 (muestra)
  → LOD = 0.19245; LOQ = 0.58318 (3σ/S daría 0.175)
  → s(b) = 0.00209; t = b/s(b) = 1.75, menor que t(0.975; 4) = 2.776, así que la ordenada no es significativamente distinta de cero
- Veredicto: correcto en todas las magnitudes. El factor de dilución 10 también está bien. Las cifras informadas están bien redondeadas y la incertidumbre (0.4) tiene los mismos decimales que el resultado.

Comprobaciones aparte:
- Hierro y ε: ε(Fe(phen)₃²⁺, 510 nm) ≈ 1.11 × 10⁴ L·mol⁻¹·cm⁻¹. Con 1 cm eso da una pendiente de 0.199 por mg/L y A ≈ 1.99 a 10 mg/L. La pendiente del artículo implica ε·l ≈ 2.76 × 10³ L/mol.
- Intervalo de confianza: el IC 95 % de la muestra sería ±2.776 × 0.412 = ±1.1 mg/L.
- Residuales: el máximo |residual|/sy/x es 1.28. Ningún punto supera 2·Se, que es el umbral con el que la calculadora marca un punto.


## 5. Tabla de correcciones de estilo

| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 1 | Conversión | L1 | «Data analysis» (línea suelta antes del H1) | Quitarla del cuerpo y llevarla a `post-header__categoria` | Es la etiqueta de categoría que quedó de Word |
| 2 | Conversión | L7 | «By Sebastián Yedro · Month AAAA · 7 min read» | «By Sebastián Yedro · December 2026 · 7 min read» (o el mes real de publicación) | Placeholder sin rellenar. El post EN publicado usa el formato «December 2026» |
| 3 | Conversión | L52, L96, L97, L98, L101, L104, L105, L108, L111, L112 | «**b = ȳ − m·x̄**», «m = 0.04950 AU per mg/L\», «c (diluted) = (0.253 − 0.00367) / 0.04950 = **5.04 mg/L**\», etc. (× 10, todas con «\» final) | Quitar la «\» final y usar `<br>` en el HTML o separar en líneas o párrafos | Salto de línea forzado de la conversión Markdown |
| 4 | Conversión | L62, L77, L112 | «sy/x = √\[Σ(yᵢ − ŷᵢ)² / (n − 2)\]», «√\[ 1/k + 1/n + …\]», «· √\[1/3 + 1/6 + …\]» | «√[ … ]» sin barras | Corchetes escapados de la conversión |
| 5 | Conversión | L150 | «[Build your calibration curve →](https://quimcalc.com/en/tools/calibration-curve-calculator.html)» | `../tools/calibration-curve-calculator.html` | URL absoluta interna. El CTA del post publicado usa ruta relativa. El enlace a Gumroad (L154) es externo y puede quedar absoluto |
| 6 | Conversión | L30, L36, L39, L55, L115, L165–L169, L173–L174 | «(/en/blog/beer-lambert-law.html)», «(/en/tools/serial-dilution-calculator.html)», «(/en/tools/dilution-calculator.html)», etc. | `/en/tools/x.html` → `../tools/x.html`; `/en/blog/x.html` → `x.html` | Las rutas desde la raíz no coinciden con las relativas que usan los posts EN publicados (guía §7.1) |
| 7 | Formato | L62, L75, L77, L102, L112, L115 | «sy/x», «sx₀ = (sy/x / m)», «LOD ≈ 3.3·sy/x/m» | s<sub>y/x</sub>, s<sub>x₀</sub>; «LOD ≈ 3.3·s<sub>y/x</sub> / m» | Con texto plano, «sy/x/m» es ambiguo y se lee mal. La guía §3.3 pide subíndices en HTML |
| 8 | Puntuación / claridad | L5 (resumen) | «fit the line, check that it really is linear, and back-calculate your sample, with a full worked example.» | «From preparing the standards to reporting the result: fit the line, check that it is really linear and back-calculate the sample concentration. Includes a full worked example.» | Se quita la coma serial, que el sitio no usa. Lo que se calcula es la concentración, no «the sample». Se divide la frase, que encadenaba 4 comas |
| 9 | Puntuación | L26, L30 | «For a linear response the model is:» / «In UV-Vis spectrophotometry the slope is ε·l» | «For a linear response, the model is:» / «In UV-Vis spectrophotometry, the slope is ε·l» | Coma tras la frase introductoria, como en el post de referencia («If you know…, a single absorbance reading…») |
| 10 | Claridad | L30 | «*m* is the slope (the sensitivity of the method) and *b* is the intercept.» | «… and *b* is the intercept (the signal predicted at zero concentration).» | La guía pide definir cada término técnico la primera vez que aparece. A la pendiente se le dio definición y al intercepto no |
| 11 | Ortografía | L36 | «from the same stock with class A glassware is safer» | «with Class A glassware» | En inglés americano se escribe «Class A» con mayúscula (clase de tolerancia ASTM) |
| 12 | Claridad | L36 | «Diluting each standard from the same stock with class A glassware is safer.» | «Diluting each standard directly from the stock solution with Class A glassware is safer.» | «independently… from the same stock» parece contradictorio. «directly» aclara que no se hace en cadena |
| 13 | Ortografía (US) | L44 | «from lowest to highest concentration to limit carry-over.» | «to limit carryover.» | En inglés americano el sustantivo se escribe sin guion |
| 14 | Terminología | L45 | «(wavelength, cell, temperature, reaction time)» | «(wavelength, cuvette, temperature, reaction time)» | El post Beer-Lambert usa «cuvette» de forma sistemática |
| 15 | Claridad | L37 | «as the samples, so the blank and the samples see the same background.» | «…as the samples, so that standards, blank and samples share the same background.» | El punto es igualar estándares y muestras, pero la frase solo nombra el blanco y las muestras |
| 16 | Claridad | L55 | «Keep the full number of decimals in the calculation and round only the final result.» | «Keep all decimal places in intermediate steps and round only the final result.» | «full number of decimals» no es idiomático |
| 17 | Claridad | L61 | «**Residuals** (yᵢ − ŷᵢ). Plot them against concentration.» | «**Residuals** (yᵢ − ŷᵢ), the difference between each measured signal and the value predicted by the line (ŷᵢ). Plot them…» | ŷᵢ aparece sin definir |
| 18 | Claridad | L62 / L75 | «sy/x = √\[Σ(yᵢ − ŷᵢ)² / (n − 2)\]» / «for a sample measured k times» | Añadir «where n is the number of calibration points (blank included)» en L62. Mantener «k» como está | n se usa en dos fórmulas sin definirse |
| 19 | Terminología | L83 | «Six standards (including the blank) are prepared» | «Five standards and a blank (six calibration points) are prepared» | El paso 1 y la FAQ dicen «five standards plus a blank». Hay que decidir si el blanco cuenta como estándar |
| 20 | Claridad | L83 y L108 | «an effluent sample is diluted 1 mL to 10 mL before measurement» / «1 mL to 10 mL is a factor of 10.» | «…is diluted 1:10 (1 mL made up to 10 mL) before measurement» / «A 1:10 dilution gives a dilution factor of 10.» | «diluted 1 mL to 10 mL» es ambiguo (¿se añaden 10 mL o se lleva a 10 mL?). «made up to» es la expresión de laboratorio habitual |
| 21 | Claridad | L99 | «**A = 0.04950·c + 0.00367**» | Añadir antes: «(here y = A and x = c)» | Cambia de y/x (modelo y pasos 3–5) a A/c sin avisar |
| 22 | Claridad | L101 | «The residuals (table) alternate in sign with no trend» | «The residuals (last column of the table) alternate in sign with no trend» | «(table)» suelto suena a nota de borrador |
| 23 | Terminología / formato | L102 | «The intercept (0.0037) is small next to the 2 mg/L standard (0.101).» | «The intercept (0.00367) is small compared with the signal of the 2 mg/L standard (0.101).» | Usa la misma fórmula que el paso 4 («small compared with the signal of your lowest standard»). Lo que se compara con el intercepto es la señal, no el estándar. En L98 se escribió 0.00367 |
| 24 | Claridad | L106 | «The reading falls inside the range (0 to 10 mg/L) and close to the middle.» | «The result falls inside the calibration range (0 to 10 mg/L), close to the middle.» | «reading» es una absorbancia y el rango está en mg/L, así que no concuerdan |
| 25 | Claridad | L113 | «(1 s, calibration contribution only)» | «(± 1 standard deviation, calibration contribution only)» | «1 s» puede leerse como «1 second» |
| 26 | Claridad | L115 | «The same residual standard deviation gives a quick estimate of the detection limits: LOD ≈ … = 0.19 mg/L and LOQ ≈ … = 0.58 mg/L (in the measured solution).» | «The same residual standard deviation gives a quick estimate of the limit of detection (LOD) and the limit of quantification (LOQ). In the diluted solution, LOD ≈ 3.3·s<sub>y/x</sub> / m = 0.19 mg/L and LOQ ≈ 10·s<sub>y/x</sub> / m = 0.58 mg/L.» | Las siglas no estaban definidas. «detection limits» no incluye el LOQ. «measured solution» se llama «diluted solution» en L105 y L112. Frase de ~35 palabras con fórmulas, mejor dividirla |
| 27 | Gramática (paralelismo) | L124 | «**Standards in a different matrix** from the samples, which shifts the slope.» | «**Preparing standards in a different matrix** from the samples, which can shift the slope.» | Las demás viñetas empiezan con gerundio («Trusting», «Extrapolating», «Subtracting», «Forcing», «Reusing») |
| 28 | Terminología | L123 | «**Reusing yesterday's curve** without a check standard.» | «…without a check standard (a mid-range standard measured to confirm the curve).» | Se define en su primera aparición. La FAQ (L146) habla de «mid-range standard» para lo mismo |
| 29 | Gramática | L146 | «recalibrating if the check deviates more than the accepted limit.» | «recalibrating if the check deviates by more than the acceptance limit.» | Falta «by» con «deviate». El término habitual en calidad es «acceptance limit» |
| 30 | Gramática | L148 (CTA) | «Enter concentration and signal to get the slope…» | «Enter the concentrations and signals to get the slope…» | Son varios puntos, así que va en plural con artículo |
| 31 | Formato | L94, L97, L98, L102 | «ȳ = 0.25117», «m = 0.04950 AU per mg/L», «b = … = 0.00367», «**0.00289 AU**» | Usar «AU» siempre o no usarlo nunca | La unidad aparece en unos valores de absorbancia y en otros no. El post Beer-Lambert dice que la absorbancia «has no units» (la decisión química corresponde al revisor técnico) |
| 32 | Formato | L158, L161 | «(chapter 5, calibration methods)» / «*Standard Methods…*, method 3500-Fe B (phenanthroline method).» | «(Chapter 5, Calibration Methods)». En Standard Methods, añadir edición y año como en las demás fuentes | Formato bibliográfico desigual: es la única fuente sin edición ni año |
| 33 | Formato | L173–L174 | «- [Beer-Lambert Law: Formula, Absorbance and Worked Examples](…)» | «- [→ Beer-Lambert Law: …](…)» | En «Related tools» (L165–L169) y en el sidebar publicado, los enlaces llevan «→» y aquí no |
| 34 | Gramática / estilo | L83 | «Iron is determined by the 1,10-phenanthroline method at 510 nm. Six standards … are prepared, and an effluent sample is diluted…» | Opcional: «In this example, iron is determined by the 1,10-phenanthroline method at 510 nm. Five standards and a blank are prepared…» | Las tres pasivas seguidas rompen el tono en segunda persona del resto. Son aceptables en la descripción de un método, así que el cambio es menor |


## 6. FAQ propuesta

> Del revisor SEO. Ajustes técnicos pendientes: la pregunta sobre forzar por cero puede mencionar la prueba t de la ordenada (técnico S6). La pregunta sobre el rango puede sumar «below the LOQ, report < LOQ» (técnico S9).

Reemplaza la del borrador. Sale «How many standards…», duplicada con la herramienta, y entra la búsqueda principal sobre la concentración desconocida.

**How do you find an unknown concentration from a calibration curve?**
Measure the sample's signal under the same conditions as the standards, then rearrange the line equation: x = (y − b) / m, where m is the slope and b the intercept. Multiply the result by any dilution factor applied to the sample, and report it only if the signal falls inside the range of the standards.

**Is R² = 0.999 enough to prove linearity?**
No. R² can exceed 0.998 even when the points curve slightly at the top of the range. Plot the residuals against concentration: they should scatter randomly around zero. A U shape or a steady trend means the response is not linear, so narrow the range instead of forcing a straight line through a curve.

**Should I force the calibration curve through zero?**
Only if the intercept is not statistically different from zero, for example when zero falls inside its confidence interval, and the method allows it. In most routine work, keep the fitted intercept: forcing the line through the origin when the intercept is real biases every result, especially near the bottom of the range.

**Can I report a sample that falls outside the calibration range?**
No. A result outside the range of the standards is an extrapolation, and the line may not hold there. Dilute the sample so its signal falls inside the range, ideally near the middle of the curve, measure it again and multiply by the dilution factor. If it reads below the lowest standard, concentrate it or extend the range.

**How often should I prepare a new calibration curve?**
It depends on the method and on how stable the instrument is. Many labs prepare a new curve on each analysis day and run a mid-range check standard every 10 to 20 samples. If the check deviates more than the limit set in the method, they recalibrate before measuring more samples.

(Que el revisor de química valide la respuesta sobre forzar la recta por cero y la decisión sobre el blanco del hallazgo 2.)


## 7. Checklist de aplicación
- [x] Decisión: post separado (opción a), elegida por el editor. Pendiente: medir la indexación en Search Console a las 4–6 semanas
- [x] Registro solo-EN: marca `solo_en` en posts.json + sync_indexes (blog ES y sitemap) + build_og_images
- [x] Blanco: cero con agua/solvente y blanco de reactivos como punto x = 0 (Step 2, errores, FAQ), coherente con la herramienta
- [x] Title B = og:title = twitter:title
- [x] Meta C = og/twitter description = posts.json
- [x] Párrafo de respuesta directa + enlace a la calculadora en el primer H2
- [x] Quitar «Data analysis», «Month AAAA», barras invertidas y `\[`; rutas relativas y CTA en div.cta-herramienta
- [x] Categoría Instrumentation (#7C3AED); fecha December 2026
- [x] 🔢 I1: opción a (dilución 1:4 al desarrollar el color); números sin cambios
- [x] I2: ε·l solo con mol/L; I3: espaciado uniforme
- [x] 🔢 Unidad de absorbancia: «L/mg» y sin «AU»
- [x] H2 con ids; índice, «Related tools» y «You may also like» a la barra lateral
- [x] Correcciones de estilo 7–34
- [x] 🔢 Sugerencias técnicas S5–S13 (valores nuevos ya verificados por el técnico)
- [x] FAQ de 5 = FAQPage JSON-LD
- [x] Imagen principal + alt (reutiliza como-construir-curva-de-calibracion.webp). Omitido: la figura opcional de residuales
- [x] Enlaces faltantes en el cuerpo y entrantes (herramienta de curva, LOD/LOQ, Beer-Lambert, validación, soluciones estándar, diluciones seriadas)
- [x] Verificar JSON-LD, largos, enlaces, batería y chequeo de publicación


Notas de aplicación:
- Estilo 34 (pasivas del ejemplo): aplicado a medias, con «In this example, …»; el resto de las pasivas quedan porque describen un método.
- Estilo 14 / SEO 14: los errores comunes quedaron como lista, igual que en los demás posts EN.
- og_highlight: guardado en `en.og_highlight` de posts.json. Hoy no se usa: build_og_images.mjs saltea los posts solo_en y el post usa la og:image genérica, como los demás posts EN.
- Scripts: marca `solo_en` en sync_indexes.py (blog ES y sitemap), build_og_images.mjs e i18n.py (comentario).
- Enlaces entrantes agregados: herramientas de curva, LOD/LOQ y diluciones seriadas; posts Beer-Lambert (cuerpo y barra lateral), validación y soluciones estándar. No se tocó el pie de página.

## Anexos: informes originales
<details><summary>Revisor técnico</summary>

# Revisión técnica: /tmp/claude-0/-home-user-QuimCalc/89dcf180-5b77-5e55-98e1-96ec294f1622/scratchpad/curva/borrador.md

(Destino: /en/blog/how-to-make-a-calibration-curve.html. Es Markdown, así que cito números de línea del .md. El punto decimal se acepta por ser un texto en inglés.)

## Resumen
0 críticos · 4 imprecisos · 9 sugerencias. Ejemplos recalculados: 1 ejemplo con 12 magnitudes (las 12 correctas).

Todos los cálculos del ejemplo del hierro son correctos y las fórmulas coinciden con Miller & Miller y con lo que hacen las calculadoras del sitio. El problema más importante es de realismo: con cubeta de 1 cm, la pendiente del ejemplo es unas 4 veces menor de lo que da el complejo Fe(phen)₃²⁺ (hallazgo 1).

## Ejemplos recalculados
### Ejemplo 1: hierro por 1,10-fenantrolina a 510 nm (líneas 83–115)
- Datos del artículo: x = 0, 2, 4, 6, 8, 10 mg/L; A = 0.004, 0.101, 0.205, 0.297, 0.402, 0.498. Muestra: 3 lecturas, media y₀ = 0.253, dilución 1 mL → 10 mL, k = 3, n = 6.
- Resultados del artículo: x̄ = 5.000; ȳ = 0.25117; Σ(x−x̄)² = 70.0; m = 0.04950; b = 0.00367; R² = 0.9998; residuales +0.0003/−0.0017/+0.0033/−0.0037/+0.0023/−0.0007; SSres = 0.0000333; sy/x = 0.00289; c(diluida) = 5.04 mg/L; c(muestra) = 50.4 mg/L; sx₀ = 0.041 (diluida) y 0.41 (muestra); resultado 50.4 ± 0.4 mg/L; LOD = 0.19 mg/L; LOQ = 0.58 mg/L.
- Recalculado:
  ```python
  import math
  x=[0,2,4,6,8,10];y=[0.004,0.101,0.205,0.297,0.402,0.498];n=6
  xm=sum(x)/n;ym=sum(y)/n
  Sxx=sum((a-xm)**2 for a in x);Sxy=sum((a-xm)*(b-ym) for a,b in zip(x,y))
  m=Sxy/Sxx;b=ym-m*xm
  res=[yi-(m*xi+b) for xi,yi in zip(x,y)]
  SSr=sum(r*r for r in res);SSt=sum((yi-ym)**2 for yi in y)
  syx=math.sqrt(SSr/(n-2))
  y0=0.253;c=(y0-b)/m
  k=3;sx0=syx/m*math.sqrt(1/k+1/n+(y0-ym)**2/(m**2*Sxx))
  print(xm,ym,Sxx,m,b,1-SSr/SSt); print([round(r,4) for r in res],SSr,syx)
  print(c,c*10,sx0,sx0*10,3.3*syx/m,10*syx/m)
  sb=syx/math.sqrt(Sxx); sa=syx*math.sqrt(sum(a*a for a in x)/(n*Sxx)); print(sa,b/sa)
  ```
  → x̄ = 5.0; ȳ = 0.251167; Sxx = 70.0; m = 0.049500; b = 0.0036667; R² = 0.999806
  → residuales [0.0003, −0.0017, 0.0033, −0.0037, 0.0023, −0.0007]; SSres = 3.333e−5; sy/x = 0.0028868
  → c(diluida) = 5.0370; c(muestra) = 50.370; sx₀ = 0.041238 (diluida) y 0.41238 (muestra)
  → LOD = 0.19245; LOQ = 0.58318 (3σ/S daría 0.175)
  → s(b) = 0.00209; t = b/s(b) = 1.75, menor que t(0.975; 4) = 2.776, así que la ordenada no es significativamente distinta de cero
- Veredicto: correcto en todas las magnitudes. El factor de dilución 10 también está bien. Las cifras informadas están bien redondeadas y la incertidumbre (0.4) tiene los mismos decimales que el resultado.

Comprobaciones aparte:
- Hierro y ε: ε(Fe(phen)₃²⁺, 510 nm) ≈ 1.11 × 10⁴ L·mol⁻¹·cm⁻¹. Con 1 cm eso da una pendiente de 0.199 por mg/L y A ≈ 1.99 a 10 mg/L. La pendiente del artículo implica ε·l ≈ 2.76 × 10³ L/mol.
- Intervalo de confianza: el IC 95 % de la muestra sería ±2.776 × 0.412 = ±1.1 mg/L.
- Residuales: el máximo |residual|/sy/x es 1.28. Ningún punto supera 2·Se, que es el umbral con el que la calculadora marca un punto.

## Hallazgos
| # | Severidad | Ubicación | Fragmento citado | Problema | Corrección propuesta |
|---|---|---|---|---|---|
| 1 | Impreciso (realismo) | Worked example, l. 83–99 | «Iron is determined by the 1,10-phenanthroline method at 510 nm… m = 0.04950 AU per mg/L» | Con ε ≈ 1.1 × 10⁴ y cubeta de 1 cm, la pendiente real es ≈ 0.20 por mg/L. La curva de 0–10 mg/L llegaría a A ≈ 2, por encima del rango útil de 0.1–1.0 que da el post beer-lambert-law.html. Los datos no son reproducibles tal como están descritos, aunque la estadística sea correcta. | Opción a: aclarar que las concentraciones son las del patrón antes de desarrollar el color, con dilución 1:4 en el matraz (p. ej. «25.0 mL of each standard diluted to 100 mL after adding the reagents»; la muestra diluida se trata igual). Opción b: dejar la pendiente y cambiar el rango a 0–2.5 mg/L en la solución medida, ajustando los números. |
| 2 | Impreciso | What a calibration curve is, l. 30 | «In UV-Vis spectrophotometry the slope is ε·l» | Solo vale si c está en mol/L. El ejemplo usa mg/L, y entonces m = ε·l/(1000·M) (o a·l con absortividad en L·g⁻¹·cm⁻¹, como explica el post de Beer-Lambert). | «…the slope is ε·l when c is in mol/L (with c in mg/L, m = ε·l / (1000·M))». |
| 3 | Impreciso | Step 1, l. 35 | «Even spacing gives each point a similar weight in the fit» | En mínimos cuadrados ordinarios todos los puntos pesan lo mismo. El espaciado uniforme evita que un punto aislado (p. ej. el más alto) tenga demasiada influencia o *leverage*. | «Even spacing avoids a single isolated point (usually the top one) dominating the slope». |
| 4 | Impreciso | Step 2, l. 43, y tabla, l. 87 | «Zero the instrument with the reagent blank.» / «0 \| 0.004» | Si se pone a cero con el blanco de reactivos, ese mismo blanco debería leer 0.000. El 0.004 del ejemplo y la advertencia «Subtracting the blank twice» (l. 121) quedan confusos. | Poner a cero con agua o solvente y medir el blanco de reactivos como punto x = 0. O bien aclarar que el punto 0 es un segundo blanco preparado por separado. |
| 5 | Sugerencia | Worked example 3, l. 101 | «The residuals (table) alternate in sign with no trend» | Que los signos alternen perfectamente es también un patrón (rachas), aunque con n = 6 no significa nada. Es mejor un criterio cuantitativo. | «…scatter around zero with no trend; the largest residual (0.0037) is 1.3·sy/x, below the 2·sy/x flag used by the calculator». |
| 6 | Sugerencia | Step 4, l. 63, y FAQ, l. 138 | «It should be small compared with the signal of your lowest standard» | Criterio cualitativo. El FAQ habla de «statistically different from zero» pero no explica cómo comprobarlo. | Añadir: comparar b con t·s(b), donde s(b) = sy/x·√(Σx²/(n·Σ(x−x̄)²)). En el ejemplo, s(b) = 0.0021 y t = 1.75 < 2.78, así que no es significativa. |
| 7 | Sugerencia | Ejemplo 6, l. 113 | «50.4 ± 0.4 mg/L Fe (1 s, calibration contribution only)» | Es correcto y está bien etiquetado. Conviene recordar que un intervalo de confianza usa t con n−2 grados de libertad: ±1.1 mg/L al 95 %. Además, la pipeta de 1 mL aporta ≈ 0.35 % (±0.006 mL, rectangular), unos 0.17 mg/L, que no es despreciable. | Añadir una frase sobre t(4) = 2.78 y recomendar una alícuota mayor (10 mL → 100 mL) para reducir la contribución de la dilución, o enlazar la measurement uncertainty calculator. |
| 8 | Sugerencia | l. 115 | «LOD ≈ 3.3·sy/x/m = 0.19 mg/L and LOQ ≈ 10·sy/x/m = 0.58 mg/L (in the measured solution)» | La fórmula coincide con ICH Q2(R2) y con las dos calculadoras. Pero el LOQ (0.58) queda por debajo del primer patrón no nulo (2 mg/L), y ICH recomienda estimarlo con una curva en la zona del límite. Además, en la muestra los límites son 10 veces mayores. | Añadir: «a rough estimate; confirm with standards near the LOQ. In the original sample (×10): LOD ≈ 1.9 mg/L, LOQ ≈ 5.8 mg/L». |
| 9 | Sugerencia | Step 5, l. 73 | «Only report results whose signal falls inside the range of the standards» | Falta el caso de una señal dentro del rango pero por debajo del LOQ. | «Results below the LOQ are reported as “< LOQ”». |
| 10 | Sugerencia | Step 4, l. 65 | «drop it and narrow the range» | Correcto, pero hay que dejar registro. | «…refit and document the reason in the validation record». |
| 11 | Sugerencia | Ejemplo 2, l. 97–102 | «0.04950 AU per mg/L», «0.00289 AU» | El post de Beer-Lambert dice que la absorbancia «has no units», y aquí se usa «AU». | Para ser coherente: «m = 0.04950 L/mg» y «sy/x = 0.00289 (absorbance)», o explicar AU una vez. |
| 12 | Sugerencia | Step 1 y FAQ, l. 35 y 130 | «at least five standards plus a blank» | Coincide con ICH Q2 (mínimo 5 concentraciones) y con el ejemplo. Eurachem (2014) habla de blanco más 6 niveles para estudiar la linealidad. | Opcional: «ICH Q2 asks for at least 5 concentrations; Eurachem suggests 6 plus a blank». |
| 13 | Sugerencia | Sources, l. 161, y ejemplo | «method 3500-Fe B (phenanthroline method)» | Verificado: 3500-Fe B es el método de la fenantrolina y 510 nm es correcto (λmax ≈ 508–510 nm). Falta la edición, y el método mide hierro total tras reducir con hidroxilamina. | Añadir la edición y el año (p. ej. 24th ed., 2023). Opcional: «total iron, after reduction with hydroxylamine». |

Fuera del alcance técnico (lo aviso solo para que no se pase): l. 7 todavía dice «Month AAAA».

## Coherencia con herramientas y posts
- **Calculadora de curva** (quimcalc/herramientas/js/curva-calibracion.js): usa la misma regresión. Calcula Se = √(SSres/(n−2)) (l. 232), LOD = 3.3·Se/m y LOQ = 10·Se/m (l. 237–238), muestra la tabla de residuales marcando los que superan 2·Se, interpola x = (y−b)/m y avisa si hay extrapolación. El CTA de l. 148 («slope, intercept, R², residuals and the concentration») es exacto.
  - La calculadora no calcula sx₀ ni aplica el factor de dilución. El artículo no dice que lo haga, así que está bien.
  - Pide un mínimo de 3 puntos. No contradice la recomendación del artículo de usar 5 patrones más el blanco.
- **Calculadora de LOD/LOQ** (quimcalc/herramientas/js/lod-loq.js): el método «curva» usa 3.3·Se/m y 10·Se/m (l. 168), igual que el artículo. El método «blanco» trabaja en señal (media + 3s / +10s). El artículo no lo menciona y no hay contradicción.
- **beer-lambert-law.html**: es coherente en general (pendiente = ε·l, desviación negativa a concentración alta). Hay dos roces: el rango 0.1–1.0 (hallazgo 1) y las unidades de absorbancia (hallazgo 11).
- **how-to-document-analytical-method-validation.html**: pide patrones preparados de forma independiente, pendiente, ordenada, R² y gráfico de residuales, y LOD/LOQ desde la sd del blanco o la sd residual. Todo es coherente.
- Todos los enlaces internos del borrador existen en quimcalc/en/ (los posts beer-lambert, how-to-prepare-standard-solutions y method-validation, y las calculadoras de dilución, dilución seriada, incertidumbre, curva y LOD/LOQ).
- No existe todavía un post ES equivalente en quimcalc/blog/posts/.

## Fórmulas y afirmaciones verificadas
- m y b por mínimos cuadrados (l. 52–53): correctas.
- sy/x con n−2 (l. 62): correcta.
- sx₀ (l. 77): coincide con Miller & Miller (6.ª ed., cap. 5, ec. 5.9).
- x₀ = (y₀−b)/m: correcta.
- «R² no prueba linealidad», «no extrapolar», blanco como punto x = 0 sin restarlo dos veces, «forzar por cero solo si b no es significativa»: correctas.
- Recalibración diaria con un patrón de control cada 10–20 muestras: es práctica habitual (los métodos EPA usan cada 10) y está bien presentada como «many labs».
- LOD/LOQ = 3.3σ/S y 10σ/S: coinciden con ICH Q2(R2).
- Fuentes: Miller & Miller 6.ª ed. 2010, Eurachem 2.ª ed. 2014 e ICH Q2(R2) 2023 son correctas.

## Cálculos verificados
Se pueden editar con seguridad (recalculados con Python; si se cambian los datos del hallazgo 1, todo esto hay que recalcularlo):
- Tabla l. 87–92: los seis pares x/A y los seis residuales (+0.0003, −0.0017, +0.0033, −0.0037, +0.0023, −0.0007)
- x̄ = 5.000 mg/L; ȳ = 0.25117; Σ(xᵢ − x̄)² = 70.0
- m = 0.04950; b = 0.00367 (0.0037 en l. 102); A = 0.04950·c + 0.00367
- R² = 0.9998
- SSres = 0.0000333; sy/x = 0.00289
- c(diluida) = 5.04 mg/L; factor 10; c(muestra) = 50.4 mg/L
- sx₀ = 0.041 mg/L (diluida) y 0.41 mg/L (muestra); resultado 50.4 ± 0.4 mg/L (1 s)
- LOD = 0.19 mg/L; LOQ = 0.58 mg/L (en la solución medida)
- «R² = 0.998» de l. 59 es una cifra ilustrativa, no un cálculo; es plausible.

Valores nuevos propuestos en los hallazgos, ya verificados: s(b) = 0.0021; t = 1.75; IC 95 % ±1.1 mg/L; LOD y LOQ en la muestra 1.9 y 5.8 mg/L; máximo |residual|/sy/x = 1.3; pendiente esperada con 1 cm ≈ 0.199 por mg/L.
</details>

<details><summary>Corrector de estilo</summary>

# Corrección de estilo: /tmp/claude-0/-home-user-QuimCalc/89dcf180-5b77-5e55-98e1-96ec294f1622/scratchpad/curva/borrador.md

## Resumen
34 correcciones (2 ortografía/inglés americano · 4 gramática · 2 puntuación · 0 voseo · 0 regionalismos · 13 claridad · 6 terminología/formato · 7 restos de conversión de Word).
Tratamiento detectado: segunda persona («you»), igual que en el post publicado. Se mantiene en todo el texto, salvo la voz pasiva del ejemplo resuelto (L83).
El voseo y los regionalismos no aplican porque el texto está en inglés. En su lugar revisé si el inglés era americano o británico. Es americano en todo el artículo («liter» no aparece y no hay «colour», «analyse» ni «-isation»). La única desviación es «carry-over» (fila 13). El uso de la coma serial coincide con el post de referencia, que no la usa, salvo en el resumen (fila 8).

## Correcciones
| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 1 | Conversión | L1 | «Data analysis» (línea suelta antes del H1) | Quitarla del cuerpo y llevarla a `post-header__categoria` | Es la etiqueta de categoría que quedó de Word |
| 2 | Conversión | L7 | «By Sebastián Yedro · Month AAAA · 7 min read» | «By Sebastián Yedro · December 2026 · 7 min read» (o el mes real de publicación) | Placeholder sin rellenar. El post EN publicado usa el formato «December 2026» |
| 3 | Conversión | L52, L96, L97, L98, L101, L104, L105, L108, L111, L112 | «**b = ȳ − m·x̄**», «m = 0.04950 AU per mg/L\», «c (diluted) = (0.253 − 0.00367) / 0.04950 = **5.04 mg/L**\», etc. (× 10, todas con «\» final) | Quitar la «\» final y usar `<br>` en el HTML o separar en líneas o párrafos | Salto de línea forzado de la conversión Markdown |
| 4 | Conversión | L62, L77, L112 | «sy/x = √\[Σ(yᵢ − ŷᵢ)² / (n − 2)\]», «√\[ 1/k + 1/n + …\]», «· √\[1/3 + 1/6 + …\]» | «√[ … ]» sin barras | Corchetes escapados de la conversión |
| 5 | Conversión | L150 | «[Build your calibration curve →](https://quimcalc.com/en/tools/calibration-curve-calculator.html)» | `../tools/calibration-curve-calculator.html` | URL absoluta interna. El CTA del post publicado usa ruta relativa. El enlace a Gumroad (L154) es externo y puede quedar absoluto |
| 6 | Conversión | L30, L36, L39, L55, L115, L165–L169, L173–L174 | «(/en/blog/beer-lambert-law.html)», «(/en/tools/serial-dilution-calculator.html)», «(/en/tools/dilution-calculator.html)», etc. | `/en/tools/x.html` → `../tools/x.html`; `/en/blog/x.html` → `x.html` | Las rutas desde la raíz no coinciden con las relativas que usan los posts EN publicados (guía §7.1) |
| 7 | Formato | L62, L75, L77, L102, L112, L115 | «sy/x», «sx₀ = (sy/x / m)», «LOD ≈ 3.3·sy/x/m» | s<sub>y/x</sub>, s<sub>x₀</sub>; «LOD ≈ 3.3·s<sub>y/x</sub> / m» | Con texto plano, «sy/x/m» es ambiguo y se lee mal. La guía §3.3 pide subíndices en HTML |
| 8 | Puntuación / claridad | L5 (resumen) | «fit the line, check that it really is linear, and back-calculate your sample, with a full worked example.» | «From preparing the standards to reporting the result: fit the line, check that it is really linear and back-calculate the sample concentration. Includes a full worked example.» | Se quita la coma serial, que el sitio no usa. Lo que se calcula es la concentración, no «the sample». Se divide la frase, que encadenaba 4 comas |
| 9 | Puntuación | L26, L30 | «For a linear response the model is:» / «In UV-Vis spectrophotometry the slope is ε·l» | «For a linear response, the model is:» / «In UV-Vis spectrophotometry, the slope is ε·l» | Coma tras la frase introductoria, como en el post de referencia («If you know…, a single absorbance reading…») |
| 10 | Claridad | L30 | «*m* is the slope (the sensitivity of the method) and *b* is the intercept.» | «… and *b* is the intercept (the signal predicted at zero concentration).» | La guía pide definir cada término técnico la primera vez que aparece. A la pendiente se le dio definición y al intercepto no |
| 11 | Ortografía | L36 | «from the same stock with class A glassware is safer» | «with Class A glassware» | En inglés americano se escribe «Class A» con mayúscula (clase de tolerancia ASTM) |
| 12 | Claridad | L36 | «Diluting each standard from the same stock with class A glassware is safer.» | «Diluting each standard directly from the stock solution with Class A glassware is safer.» | «independently… from the same stock» parece contradictorio. «directly» aclara que no se hace en cadena |
| 13 | Ortografía (US) | L44 | «from lowest to highest concentration to limit carry-over.» | «to limit carryover.» | En inglés americano el sustantivo se escribe sin guion |
| 14 | Terminología | L45 | «(wavelength, cell, temperature, reaction time)» | «(wavelength, cuvette, temperature, reaction time)» | El post Beer-Lambert usa «cuvette» de forma sistemática |
| 15 | Claridad | L37 | «as the samples, so the blank and the samples see the same background.» | «…as the samples, so that standards, blank and samples share the same background.» | El punto es igualar estándares y muestras, pero la frase solo nombra el blanco y las muestras |
| 16 | Claridad | L55 | «Keep the full number of decimals in the calculation and round only the final result.» | «Keep all decimal places in intermediate steps and round only the final result.» | «full number of decimals» no es idiomático |
| 17 | Claridad | L61 | «**Residuals** (yᵢ − ŷᵢ). Plot them against concentration.» | «**Residuals** (yᵢ − ŷᵢ), the difference between each measured signal and the value predicted by the line (ŷᵢ). Plot them…» | ŷᵢ aparece sin definir |
| 18 | Claridad | L62 / L75 | «sy/x = √\[Σ(yᵢ − ŷᵢ)² / (n − 2)\]» / «for a sample measured k times» | Añadir «where n is the number of calibration points (blank included)» en L62. Mantener «k» como está | n se usa en dos fórmulas sin definirse |
| 19 | Terminología | L83 | «Six standards (including the blank) are prepared» | «Five standards and a blank (six calibration points) are prepared» | El paso 1 y la FAQ dicen «five standards plus a blank». Hay que decidir si el blanco cuenta como estándar |
| 20 | Claridad | L83 y L108 | «an effluent sample is diluted 1 mL to 10 mL before measurement» / «1 mL to 10 mL is a factor of 10.» | «…is diluted 1:10 (1 mL made up to 10 mL) before measurement» / «A 1:10 dilution gives a dilution factor of 10.» | «diluted 1 mL to 10 mL» es ambiguo (¿se añaden 10 mL o se lleva a 10 mL?). «made up to» es la expresión de laboratorio habitual |
| 21 | Claridad | L99 | «**A = 0.04950·c + 0.00367**» | Añadir antes: «(here y = A and x = c)» | Cambia de y/x (modelo y pasos 3–5) a A/c sin avisar |
| 22 | Claridad | L101 | «The residuals (table) alternate in sign with no trend» | «The residuals (last column of the table) alternate in sign with no trend» | «(table)» suelto suena a nota de borrador |
| 23 | Terminología / formato | L102 | «The intercept (0.0037) is small next to the 2 mg/L standard (0.101).» | «The intercept (0.00367) is small compared with the signal of the 2 mg/L standard (0.101).» | Usa la misma fórmula que el paso 4 («small compared with the signal of your lowest standard»). Lo que se compara con el intercepto es la señal, no el estándar. En L98 se escribió 0.00367 |
| 24 | Claridad | L106 | «The reading falls inside the range (0 to 10 mg/L) and close to the middle.» | «The result falls inside the calibration range (0 to 10 mg/L), close to the middle.» | «reading» es una absorbancia y el rango está en mg/L, así que no concuerdan |
| 25 | Claridad | L113 | «(1 s, calibration contribution only)» | «(± 1 standard deviation, calibration contribution only)» | «1 s» puede leerse como «1 second» |
| 26 | Claridad | L115 | «The same residual standard deviation gives a quick estimate of the detection limits: LOD ≈ … = 0.19 mg/L and LOQ ≈ … = 0.58 mg/L (in the measured solution).» | «The same residual standard deviation gives a quick estimate of the limit of detection (LOD) and the limit of quantification (LOQ). In the diluted solution, LOD ≈ 3.3·s<sub>y/x</sub> / m = 0.19 mg/L and LOQ ≈ 10·s<sub>y/x</sub> / m = 0.58 mg/L.» | Las siglas no estaban definidas. «detection limits» no incluye el LOQ. «measured solution» se llama «diluted solution» en L105 y L112. Frase de ~35 palabras con fórmulas, mejor dividirla |
| 27 | Gramática (paralelismo) | L124 | «**Standards in a different matrix** from the samples, which shifts the slope.» | «**Preparing standards in a different matrix** from the samples, which can shift the slope.» | Las demás viñetas empiezan con gerundio («Trusting», «Extrapolating», «Subtracting», «Forcing», «Reusing») |
| 28 | Terminología | L123 | «**Reusing yesterday's curve** without a check standard.» | «…without a check standard (a mid-range standard measured to confirm the curve).» | Se define en su primera aparición. La FAQ (L146) habla de «mid-range standard» para lo mismo |
| 29 | Gramática | L146 | «recalibrating if the check deviates more than the accepted limit.» | «recalibrating if the check deviates by more than the acceptance limit.» | Falta «by» con «deviate». El término habitual en calidad es «acceptance limit» |
| 30 | Gramática | L148 (CTA) | «Enter concentration and signal to get the slope…» | «Enter the concentrations and signals to get the slope…» | Son varios puntos, así que va en plural con artículo |
| 31 | Formato | L94, L97, L98, L102 | «ȳ = 0.25117», «m = 0.04950 AU per mg/L», «b = … = 0.00367», «**0.00289 AU**» | Usar «AU» siempre o no usarlo nunca | La unidad aparece en unos valores de absorbancia y en otros no. El post Beer-Lambert dice que la absorbancia «has no units» (la decisión química corresponde al revisor técnico) |
| 32 | Formato | L158, L161 | «(chapter 5, calibration methods)» / «*Standard Methods…*, method 3500-Fe B (phenanthroline method).» | «(Chapter 5, Calibration Methods)». En Standard Methods, añadir edición y año como en las demás fuentes | Formato bibliográfico desigual: es la única fuente sin edición ni año |
| 33 | Formato | L173–L174 | «- [Beer-Lambert Law: Formula, Absorbance and Worked Examples](…)» | «- [→ Beer-Lambert Law: …](…)» | En «Related tools» (L165–L169) y en el sidebar publicado, los enlaces llevan «→» y aquí no |
| 34 | Gramática / estilo | L83 | «Iron is determined by the 1,10-phenanthroline method at 510 nm. Six standards … are prepared, and an effluent sample is diluted…» | Opcional: «In this example, iron is determined by the 1,10-phenanthroline method at 510 nm. Five standards and a blank are prepared…» | Las tres pasivas seguidas rompen el tono en segunda persona del resto. Son aceptables en la descripción de un método, así que el cambio es menor |

## Coherencia terminológica
| Concepto | Variantes encontradas (n.º de veces) | Forma recomendada |
|---|---|---|
| Curva de calibración | «calibration curve» (8: H1, L24, L55, L128, L144, L150, L152, L165); «standard curve» (1, L24); «calibration line» (1, L136); «curve»/«new curve» (varias) | «calibration curve». «standard curve» solo una vez como sinónimo (L24, correcto) |
| Desviación estándar residual | «residual standard deviation» (2: L62, L115); «sy/x» (6) | Definir una vez como «residual standard deviation (s<sub>y/x</sub>)» y luego usar el símbolo con subíndice |
| Blanco | «blank» (varias); «reagent blank» (1, L43) | Definir «reagent blank» en el paso 1 y después usar «blank» |
| Número de puntos | «five standards plus a blank» (2: L35, L130); «Six standards (including the blank)» (1, L83) | «five standards and a blank» |
| Estándar de control | «check standard» (1, L123); «mid-range standard» (1, L146) | «check standard», definido como estándar de mitad de rango |
| Rango | «working range» (2: L34, L130); «range of the standards» (2: L73, L142); «calibration range» (1: L140); «range» (L65, L106) | «calibration range» (o «working range», pero siempre el mismo) |
| Solución diluida | «diluted solution» (L112); «c (diluted)» (L105); «measured solution» (L115) | «diluted solution» |
| Dilución | «diluted 1 mL to 10 mL» (L83); «1 mL to 10 mL is a factor of 10» (L108); «dilution factor» (L73, L142) | «1:10 dilution (1 mL made up to 10 mL)» y «dilution factor» |
| Celda | «cell» (1, L45); «cuvette» (post Beer-Lambert) | «cuvette» |
| Variables | «y / x» (modelo, pasos 3–5); «A / c» (ejemplo) | Mantener las dos, pero indicar la equivalencia en L99 |
| Unidad de absorbancia | «AU» (L97, L102); sin unidad (L94, L98, L102 «0.0037», «0.101», L104) | Elegir una forma (lo decide el revisor técnico) |
| Valor del intercepto | «0.00367» (L98, L99, L105); «0.0037» (L102) | «0.00367» |
| Enlace a la guía de soluciones | anchor «how to prepare a standard solution» (L39) / título del post «How to prepare standard solutions» | Opcional: «how to prepare standard solutions» |

## Párrafos a dividir o reescribir
- Ningún párrafo pasa de ~90 palabras ni de 4 oraciones. Los más largos son L24 (~55 palabras) y la viñeta de L36 (~50), y están dentro del límite.
- «The same residual standard deviation gives a quick estimate…» (L115): ~45 palabras en 2 oraciones, pero la primera mezcla definición, dos fórmulas y una aclaración entre paréntesis. Conviene dividirla como se propone en la fila 26.
- «From preparing standards to reporting the result…» (L5, resumen): 27 palabras y 4 comas. Es mejor dividirla en dos oraciones (fila 8).
- «It depends on the method and instrument stability. Many labs build a new curve…» (L146): la segunda oración tiene ~30 palabras. Es aceptable. Si se quiere acortar: «…every 10 to 20 samples. If the check deviates by more than the acceptance limit, recalibrate.»

No he editado ningún archivo.
</details>

<details><summary>Revisor SEO</summary>

# Revisión SEO: borrador «How to Make a Calibration Curve» (EN)

Archivo revisado: `/tmp/claude-0/-home-user-QuimCalc/89dcf180-5b77-5e55-98e1-96ec294f1622/scratchpad/curva/borrador.md`. No edité ni creé ningún archivo.

## Resumen
**Keyword principal:** «how to make a calibration curve».
**Secundarias:** «find unknown concentration from calibration curve», «calibration curve example», «calibration curve linearity / residuals», «standard curve».

**Slug:** recomiendo mantener `how-to-make-a-calibration-curve`. Coincide con la consulta principal, sigue el patrón `how-to-…` de los demás posts EN y no choca con ningún archivo existente. No conviene alargarlo con «…-and-find-unknown».

**Puntos críticos:**
1. **Riesgo de canibalización, y hay un precedente directo.** El post ES equivalente (`como-construir-curva-de-calibracion`) se fusionó el 11/12/2026 dentro de `herramientas/curva-calibracion.html`, con un 301 en `quimcalc/vercel.json`. El motivo está en `/home/user/QuimCalc/revisiones/fusion-posts-en-herramientas-2026-12-11.md`: Google no indexaba los posts que trataban el mismo tema que una herramienta. Este artículo repite ese patrón en inglés. La herramienta EN (`/home/user/QuimCalc/quimcalc/en/tools/calibration-curve-calculator.html`) no tiene la sección «paso a paso» que sí tiene la ES. Hay que tomar una decisión (ver hallazgo 1).
2. **No hay forma de registrar un post solo en inglés.** Con los scripts actuales no entra en el sitemap y no puede ir en `posts.json` sin generar enlaces rotos en ES (ver más abajo).
3. **Faltan title, meta, fecha, imagen y CTA en formato de la plantilla.** La categoría «Data analysis» no existe en `categorias.json`. El primer enlace a la calculadora principal aparece recién en el 4.º H2.
4. **Todos los enlaces internos usan rutas desde la raíz (`/en/...`)** y el CTA usa una URL absoluta. Hay que pasarlos a rutas relativas.

## Title y meta
El borrador no tiene `<title>` ni meta. Uso el H1 como title de reserva y el resumen como meta de reserva.

| | Texto | Largo |
|---|---|---|
| Title actual (H1 + « \| QuimCalc») | How to Make a Calibration Curve and Find an Unknown Concentration \| QuimCalc | 76 |
| Alternativa A | How to Make a Calibration Curve (Worked Example) \| QuimCalc | 59 |
| Alternativa B | How to Make a Calibration Curve in 5 Steps \| QuimCalc | 53 |
| Alternativa C | Calibration Curve: Find an Unknown Concentration \| QuimCalc | 59 |
| Meta actual (resumen) | From preparing standards to reporting the result: fit the line, check that it really is linear, and back-calculate your sample, with a full worked example. | 155 (sin keyword) |
| Alternativa A | Make a calibration curve in 5 steps: prepare standards, fit y = mx + b, check residuals and calculate the unknown. Worked example and free calculator. | 150 |
| Alternativa B | Why R² = 0.999 is not enough: build a calibration curve, check linearity with residuals and back-calculate your sample, step by step with a real example. | 153 |
| Alternativa C | Calibration curve example: 6 iron standards, slope, intercept, R² and residuals, and an unknown of 50.4 mg/L. Each step explained, plus a free calculator. | 154 |

**Recomendación:** title B («in 5 Steps»: keyword al principio, número y coincide con los H2 Step 1–5) con meta C (dato concreto, keyword al principio, CTA, sin repetir el title).
- Si se prefiere seguir el patrón del post de NaOH («(Worked Example)»), title A con meta B.
- El H1 puede quedar como está (65 caracteres está bien para un H1) y debe ser igual a `headline` del JSON-LD.
- La misma meta tiene que ir en `description`, `og:description`, `twitter:description` y `en.description` de `posts.json`.
- Ojo: en los posts EN publicados la meta del HTML y la de `posts.json` ya no coinciden (beer-lambert-law, NaOH). En este post conviene que sean idénticas desde el inicio.

## Hallazgos
| # | Prioridad | Área | Problema | Propuesta |
|---|---|---|---|---|
| 1 | alta | Canibalización / estrategia | En ES este tema se fusionó en la herramienta para que se indexara. Solapamientos con la herramienta EN:<br>• FAQ «How many standards do I need…» ≈ «How many points do I need for a valid calibration curve?»<br>• H2 «Step 4: Check linearity (not just R²)» ≈ «What does R² tell you?»<br>• H2 «What a calibration curve is» ≈ «Calibration curve, standard curve or calibration graph?» | Publicar como post solo si se diferencia la intención: procedimiento completo + ejemplo resuelto + residuos + incertidumbre de x₀. La herramienta queda como «calculator».<br>• Quitar del post la FAQ «How many standards» (ver FAQ propuesta).<br>• Enlazar el post desde el cuerpo de la herramienta.<br>• Medir la indexación en GSC 4–6 semanas después.<br>• Si no se indexa: llevar el contenido a la herramienta EN como sección «How to build the curve step by step» con 301, igual que en ES. |
| 2 | alta | Coherencia con la herramienta | El blanco se trata distinto. El post dice «Zero the instrument with the reagent blank» y además lo usa como punto (0; 0.004), y la FAQ dice «use the blank as a regular calibration point». La FAQ de la herramienta dice: si se pone a cero con el blanco, no se añade como punto. | Unificar el criterio entre las dos páginas. Los dos `FAQPage` no deben contradecirse. Que lo valide el revisor de química. |
| 3 | alta | Registro / indexación | Con un post solo EN, el sitemap no lo incluye y `posts.json` no lo admite sin romper ES. | Ver la sección «Registro del post solo-EN». |
| 4 | alta | Enlace a la calculadora principal | El primer enlace contextual está en «Step 3» (4.º H2). La guía pide uno dentro de los dos primeros H2. | Añadir en «What is a calibration curve?» (ver la lista de enlaces faltantes). |
| 5 | alta | Fragmento destacado | No hay respuesta directa antes del primer H2. El resumen no contiene la keyword. | Añadir un primer párrafo de ≈50 palabras: «To make a calibration curve, measure the signal of at least five standards of known concentration plus a blank, fit a line y = m·x + b by least squares, check the residuals, and calculate the unknown as x = (y − b) / m, multiplied by the dilution factor.» Los H2 «Step 1…5» ya sirven para un fragmento en forma de lista. |
| 6 | alta | Rutas | `/en/blog/...`, `/en/tools/...` y CTA `https://quimcalc.com/en/tools/...` | Desde `/en/blog/`: `../tools/<slug>.html` y `<slug>.html`. CTA: `../tools/calibration-curve-calculator.html`, en `div.cta-herramienta` después de la ficha del autor, como en beer-lambert-law.html. |
| 7 | media | Categoría | «Data analysis» no existe en `data/categorias.json`. | `"category": "Instrumentación"` (EN «Instrumentation», #7C3AED, la misma que Beer-Lambert). Alternativa: «Normativa y calidad» / «Quality and standards». |
| 8 | media | Fecha | «Month AAAA» | «December 2026» (o la fecha real) y `date_sort` ISO. Lo mismo en `datePublished`, `article:published_time` y `posts.json`. |
| 9 | media | Encabezados / ids | Las anclas del índice (`#what`, `#standards`…) no son ids explícitos. Un conversor de Markdown generaría otros y el índice quedaría roto. | Poner los ids a mano (tabla de encabezados más abajo). |
| 10 | media | H2 y búsquedas reales | Algunos H2 son genéricos. | «What is a calibration curve?»; «Step 3: Fit the line (slope and intercept)»; «Step 5: Calculate the unknown concentration»; «Worked example: iron by UV-Vis at 510 nm»; «Common calibration curve mistakes». |
| 11 | media | Estructura de plantilla | «In this article», «Related tools» y «You may also like» están como contenido o H2 del cuerpo. | Moverlos a la barra lateral (`sidebar-card`, como en la plantilla). No deben ser H2. |
| 12 | media | FAQ | Las respuestas tienen 25–40 palabras. La guía pide 40–60. | Usar el bloque propuesto. |
| 13 | media | Imagen | El borrador no tiene imagen. | Ver la sección «Imágenes». |
| 14 | baja | Errores comunes | Lista de viñetas. La guía sugiere un H3 por error. | Opcional en EN. Se puede mantener la lista (los demás posts EN usan listas). |
| 15 | baja | og:image | Los posts EN usan el genérico `assets/og-image.png`. `build_og_images.mjs` solo funciona con ES (usa `p.title`/`p.category` en ES, el texto «blog de química de laboratorio» y escribe en `quimcalc/blog/posts/<slug>.html`). | Proponer `en.og_highlight` y, más adelante, una rama EN en el script (ver la sección de datos estructurados). |

### Jerarquía de encabezados propuesta
- H1 (único): How to Make a Calibration Curve and Find an Unknown Concentration
- H2 `id="what-is-a-calibration-curve"`: What is a calibration curve?
- H2 `id="prepare-standards"`: Step 1: Plan and prepare the standards
- H2 `id="measure"`: Step 2: Measure the standards and samples
- H2 `id="fit-the-line"`: Step 3: Fit the line (slope and intercept)
- H2 `id="check-linearity"`: Step 4: Check linearity (not just R²)
- H2 `id="calculate-unknown"`: Step 5: Calculate the unknown concentration
- H2 `id="worked-example"`: Worked example: iron by UV-Vis at 510 nm
- H2 `id="common-mistakes"`: Common calibration curve mistakes
- H2 `id="faq"`: Frequently asked questions
  - H3 por cada pregunta
- H2 `id="sources"`: Sources

No hay saltos de nivel.

### Keyword
| Ubicación | ¿Aparece? | Comentario |
|---|---|---|
| H1 | sí | |
| Title | no hay title | Las alternativas A y B la llevan al principio. |
| Primeras ~50 palabras | parcial | «calibration curve» sí; «how to make» no. Se resuelve con el párrafo del hallazgo 5. |
| H2 | parcial | Solo «What a calibration curve is». Se refuerza con «Common calibration curve mistakes». |

## Imágenes
- **Imagen principal sugerida:** `/home/user/QuimCalc/quimcalc/blog/posts/img/como-construir-curva-de-calibracion.webp`. Quedó sin uso tras la fusión del post ES, ya es `.webp` y no la usa ninguna página. No conviene `espectrofotometria-curva-calibracion.webp`: ya es la de Beer-Lambert.
  - `src="../../blog/posts/img/como-construir-curva-de-calibracion.webp"`, `class="post-figura__img"`, `loading="eager"` (es la principal), `width`/`height` con las dimensiones reales. Proporción aproximada 2.8:1; hay que medirla con PIL o `identify`.
  - **alt:** «Five cuvettes on a white lab bench holding blue solutions that range from colorless to deep blue, a set of calibration standards of increasing concentration»
  - Nota: el ejemplo es hierro con fenantrolina, que da color rojo anaranjado. La imagen azul no lo representa. Sirve como imagen genérica; si se genera una nueva, que sea con estándares rojo anaranjados.
- **Figura recomendada en el cuerpo** (aporta mucho al tema «check linearity»): el gráfico de residuos del ejemplo en `.webp` o SVG, con `loading="lazy"` y `width`/`height`.
  - alt: «Residual plot of the iron calibration: residuals alternate above and below zero with no trend across 0 to 10 mg/L»

## Enlaces internos
Comprobé con Glob que existen todos los destinos del borrador: `beer-lambert-law`, `how-to-prepare-standard-solutions`, `how-to-document-analytical-method-validation`, `calibration-curve-calculator`, `lod-loq-calculator`, `dilution-calculator`, `serial-dilution-calculator` y `measurement-uncertainty-calculator`. No hay enlaces rotos ni anchors genéricos. Lo único que falla es el formato de las rutas (hallazgo 6).

**Existentes en el cuerpo** (rutas corregidas):
| Ubicación | Destino | Anchor |
|---|---|---|
| H2 1 | `beer-lambert-law.html` | «Beer-Lambert law» |
| Step 1 | `../tools/serial-dilution-calculator.html` | «serial dilution» |
| Step 1 | `../tools/dilution-calculator.html` | «C₁V₁ = C₂V₂ dilution calculator» |
| Step 1 | `how-to-prepare-standard-solutions.html` | «how to prepare a standard solution» |
| Step 3 | `../tools/calibration-curve-calculator.html` | «calibration curve calculator» |
| Worked example | `../tools/lod-loq-calculator.html` | «LOD and LOQ calculator» |
| CTA | calibration-curve-calculator | (ruta absoluta, hay que corregirla) |
| CTA | Gumroad | externo; añadir `target="_blank" rel="noopener"`, como en la herramienta |

**Faltantes (anchor → destino → dónde):**
- «the [calibration curve calculator](../tools/calibration-curve-calculator.html) fits the line and back-calculates your samples» → al final del H2 «What is a calibration curve?» (**alta**; con Step 3 suma 2 apariciones en el cuerpo, el máximo).
- «[class A glassware](how-to-calibrate-volumetric-glassware.html)» → Step 1, viñeta «Prepare them independently».
- «combine it with the weighing and volumetric contributions in the [measurement uncertainty calculator](../tools/measurement-uncertainty-calculator.html)» → Worked example, paso 6, después de «calibration contribution only». Hoy solo está en la barra lateral.
- «report the residual plot as described in [how to document an analytical method validation](how-to-document-analytical-method-validation.html)» → final de Step 4. Hoy solo está en «You may also like».
- Opcional (baja): «check standard» → `../tools/recovery-bias-calculator.html` en Common mistakes, para evaluar la recuperación del estándar de control. Con esto serían 5 calculadoras secundarias en el cuerpo, por encima del 1–3 de la guía. Priorizar la de incertidumbre.

**Entrantes propuestos desde páginas EN existentes:**
1. `/home/user/QuimCalc/quimcalc/en/tools/calibration-curve-calculator.html`, sección «What does R² tell you?», al final del párrafo que termina en «…always look at the residuals as well.» (línea ~456): «For a full worked example with residuals and the uncertainty of the result, see [how to make a calibration curve step by step](../blog/how-to-make-a-calibration-curve.html).»
   - **No** ponerlo en el bloque «Further reading». Ese bloque lo regenera `scripts/build_profundizar_en.py` a partir del bloque ES, y como el post no tiene par ES, el enlace se perdería en la siguiente ejecución con `--write`.
2. `/home/user/QuimCalc/quimcalc/en/tools/lod-loq-calculator.html`, línea ~343 («…requires a calibration curve: fit it first…»): anchor «[build the calibration curve](../blog/how-to-make-a-calibration-curve.html)».
3. `/home/user/QuimCalc/quimcalc/en/blog/beer-lambert-law.html`:
   - Línea ~350, en «The usual practice is to measure several standards under your own conditions…»: anchor «[measure several standards and build a calibration curve](how-to-make-a-calibration-curve.html)».
   - Añadir también a la barra lateral «You may also like».
4. `/home/user/QuimCalc/quimcalc/en/blog/how-to-document-analytical-method-validation.html`, línea ~300 («Linearity and range: … R² and a residual plot»): anchor «[how to check linearity with residuals](how-to-make-a-calibration-curve.html#check-linearity)».
5. `/home/user/QuimCalc/quimcalc/en/blog/how-to-prepare-standard-solutions.html`, línea ~380 (después de «…for the standards of a calibration curve, with the serial dilution calculator»): «…and then [build and check the calibration curve](how-to-make-a-calibration-curve.html)». También en su barra lateral.
6. `/home/user/QuimCalc/quimcalc/en/tools/serial-dilution-calculator.html`, línea ~416 («Once you have measured the standards, fit the line with the calibration curve calculator»): añadir «and check linearity as shown in [how to make a calibration curve](../blog/how-to-make-a-calibration-curve.html)».
7. Opcional: `/home/user/QuimCalc/quimcalc/en/blog/what-is-ppm-and-how-to-convert-it.html`, línea ~353 («calibration standards»).
8. Opcional: la columna «From the blog» del pie EN (generada en `scripts/build_layout.py`, `build_footer_en`). Da un enlace desde todo el sitio a un post que todavía no está indexado, la misma táctica que se usó en ES.

## Registro del post solo-EN (scripts)
Cómo funciona hoy:
- `i18n.pares()` exige que existan los dos archivos, ES y EN.
- `update_sitemap` solo añade URL EN a través de los pares, así que un post solo-EN **no entra en el sitemap**.
- `update_en_blog_index` y `_portada_blog('en')` solo leen `p['en']`, así que ahí funcionaría.
- `update_hreflang` borra el bloque hreflang de las páginas sin par, y `build_layout.selector_idioma` oculta el botón «ES». Eso está bien.

Por qué no basta un post ES de relleno en `posts.json`: `update_blog_index` crearía una tarjeta ES y el sitemap una URL `/blog/posts/<slug>.html` que da 404. Además, `build_og_images.mjs` fallaría al leer el HTML ES inexistente. Y si se reutiliza el slug `como-construir-curva-de-calibracion`, el sitemap listaría una URL con 301.

Propuesta mínima: una marca `"solo_en": true` en `posts.json`.
```json
{
  "slug": "how-to-make-a-calibration-curve",
  "solo_en": true,
  "category": "Instrumentación",
  "category_color": "#7C3AED",
  "image": "img/como-construir-curva-de-calibracion.webp",
  "date": "December 2026", "date_sort": "2026-12-XX", "minutes": 7,
  "en": { "slug": "how-to-make-a-calibration-curve", "title": "<H1>", "description": "<meta>",
          "image_alt": "<alt>", "minutes": 7, "date": "December 2026", "date_sort": "2026-12-XX",
          "og_highlight": { "valor": "50.4 ± 0.4 mg/L", "texto": "Fe from a 6-point curve" } }
}
```
Cambios necesarios en los scripts:
- `sync_indexes.update_blog_index`: filtrar `not p.get('solo_en')`.
- `update_sitemap`: excluir los `solo_en` de `post_urls` y añadir `https://quimcalc.com/en/blog/<en.slug>.html` (0.7, monthly, `en.date_sort`) cuando el archivo existe.
- `i18n.pares()` y `build_profundizar_en.py` funcionan sin cambios, porque el par se descarta al no existir el archivo ES.
- `build_og_images.mjs`: saltar los `solo_en`, o mejor añadir una rama EN que use `en.title`, la categoría EN y `en.og_highlight`, y escriba en `quimcalc/en/blog/<slug>.html`.

## Datos estructurados, canonical y OG
- **Canonical / og:url:** `https://quimcalc.com/en/blog/how-to-make-a-calibration-curve.html`.
- **OG / Twitter:** `og:type` article, `og:site_name` QuimCalc, `og:locale` en_US. **Quitar `og:locale:alternate es_ES`**: no hay versión ES. `twitter:card` summary_large_image. `og:image:alt` = «<title> — QuimCalc». Title idéntico en `og:title` y `twitter:title`.
- **Sin hreflang:** el script lo gestiona; no copiar el bloque de la plantilla.
- **Article:**
  - `headline` = H1 exacto (65 caracteres).
  - `description` = la meta.
  - `image`: `https://quimcalc.com/blog/posts/img/como-construir-curva-de-calibracion.webp`.
  - `datePublished` = `dateModified` = fecha real.
  - `author`, `publisher` y `mainEntityOfPage` iguales a la plantilla.
  - `inLanguage` en.
- **FAQPage:** las mismas 5 preguntas y respuestas que la FAQ visible, en texto plano con caracteres Unicode (R², x₀), y `inLanguage` en.
- **BreadcrumbList:** Home (`/en/`) › Blog (`/en/blog/index.html`) › «Calibration curve» (sin `item` en el último).
- **HowTo:** no lo recomiendo. El contenido sí es un procedimiento real, pero Google ya no muestra resultados enriquecidos HowTo y ningún post EN lo usa. Si se añade igual, que use los 5 pasos exactos.
- **og_highlight sugerido:** `{"valor": "50.4 ± 0.4 mg/L", "texto": "Fe from a 6-point curve"}`. Alternativa con gancho de CTR: `{"valor": "R² = 0.9998", "texto": "still check the residuals"}`. Requiere la rama EN de `build_og_images.mjs`; hoy se ignoraría.

## FAQ propuesta
Reemplaza la del borrador. Sale «How many standards…», duplicada con la herramienta, y entra la búsqueda principal sobre la concentración desconocida.

**How do you find an unknown concentration from a calibration curve?**
Measure the sample's signal under the same conditions as the standards, then rearrange the line equation: x = (y − b) / m, where m is the slope and b the intercept. Multiply the result by any dilution factor applied to the sample, and report it only if the signal falls inside the range of the standards.

**Is R² = 0.999 enough to prove linearity?**
No. R² can exceed 0.998 even when the points curve slightly at the top of the range. Plot the residuals against concentration: they should scatter randomly around zero. A U shape or a steady trend means the response is not linear, so narrow the range instead of forcing a straight line through a curve.

**Should I force the calibration curve through zero?**
Only if the intercept is not statistically different from zero, for example when zero falls inside its confidence interval, and the method allows it. In most routine work, keep the fitted intercept: forcing the line through the origin when the intercept is real biases every result, especially near the bottom of the range.

**Can I report a sample that falls outside the calibration range?**
No. A result outside the range of the standards is an extrapolation, and the line may not hold there. Dilute the sample so its signal falls inside the range, ideally near the middle of the curve, measure it again and multiply by the dilution factor. If it reads below the lowest standard, concentrate it or extend the range.

**How often should I prepare a new calibration curve?**
It depends on the method and on how stable the instrument is. Many labs prepare a new curve on each analysis day and run a mid-range check standard every 10 to 20 samples. If the check deviates more than the limit set in the method, they recalibrate before measuring more samples.

(Que el revisor de química valide la respuesta sobre forzar la recta por cero y la decisión sobre el blanco del hallazgo 2.)

## Archivos de referencia
- `/home/user/QuimCalc/quimcalc/en/blog/beer-lambert-law.html` (plantilla)
- `/home/user/QuimCalc/quimcalc/en/tools/calibration-curve-calculator.html`
- `/home/user/QuimCalc/quimcalc/en/tools/lod-loq-calculator.html`
- `/home/user/QuimCalc/revisiones/fusion-posts-en-herramientas-2026-12-11.md`
- `/home/user/QuimCalc/scripts/sync_indexes.py`
- `/home/user/QuimCalc/scripts/i18n.py`
- `/home/user/QuimCalc/scripts/build_og_images.mjs`
- `/home/user/QuimCalc/scripts/build_profundizar_en.py`
- `/home/user/QuimCalc/data/posts.json`
- `/home/user/QuimCalc/data/categorias.json`
- `/home/user/QuimCalc/quimcalc/blog/posts/img/como-construir-curva-de-calibracion.webp`
</details>

