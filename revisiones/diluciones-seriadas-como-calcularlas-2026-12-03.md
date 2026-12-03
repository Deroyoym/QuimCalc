# Revisión editorial — diluciones-seriadas-como-calcularlas — 2026-12-03

Artículo: borrador `Borrador_blog_QuimCalc___Diluciones_seriadas.md` (sin maquetar) · URL prevista: https://quimcalc.com/blog/posts/diluciones-seriadas-como-calcularlas.html

## Resumen
| Área | Críticos | Altos / imprecisos | Menores / sugerencias |
|---|---|---|---|
| Técnica | 0 | 7 | 6 |
| Estilo | 0 | 6 regionalismos + 2 terminología | 28 |
| SEO | 0 | 6 altos + 8 medios | 3 |

**Veredicto.** Los números están todos bien: se recalcularon 9 ejemplos y los 9 son correctos. Lo que hay que corregir es cómo se explican y en qué contexto se presentan:
- la fórmula de UFC/mL es ambigua;
- con la norma ISO 7218 el resultado del ejemplo cambia;
- un recuento de 10⁸ UFC/mL no es verosímil para una muestra de «agua»;
- algunas afirmaciones son demasiado generales (la notación 1:10, la FAQ del volumen final, las unidades en % y ppm).

En SEO, el riesgo principal es que el post compita con la propia calculadora: los títulos son casi iguales.

## 1. Críticos (corregir antes de cualquier otra cosa)
Ninguno. No hay errores de cálculo, enlaces rotos ni títulos de más de 60 caracteres. Lo más urgente está al principio de la sección 2: la canibalización con la herramienta y la fórmula de UFC/mL.

## 2. Importantes

**Técnica (imprecisos)**
- 🔢 **T1. La fórmula de UFC/mL es ambigua** (técnico, y la terminología de estilo). Solo funciona si «dilución» es la fracción (10⁻⁵). Si alguien usa el factor (10⁵), el resultado sale 10¹⁰ veces menor. Hay dos formas de resolverlo:
  - definir d = dilución como fracción = 1/F_total;
  - o escribir UFC/mL = colonias × F_total / V_sembrado = 156 × 10⁵ / 0,1 mL.

  Y en la sección de notación: «F = 10; la dilución es 1/10, que en microbiología se escribe 10⁻¹».
- **T2. Rango contable.** 30–300 es el rango de Standard Methods (APHA). Otras normas usan otros: FDA BAM y NOM, 25–250; la ISO, como máximo 300 y al menos 10 colonias. Hay que atribuir el rango y decir que se siga el de la norma propia. La ISO 7218:2024 no se pudo consultar, así que no se citan sus cifras exactas.
- 🔢 **T3. Con la ISO 7218 también se retiene la placa 10⁻⁶** (14 colonias). Entonces N = ΣC / (V × 1,1 × d) = 170 / (0,1 × 1,1 × 10⁻⁵) = **1,5 × 10⁸ UFC/mL**, no 1,6 × 10⁸. Conviene aclarar «válida según el criterio 30–300» y mostrar el cálculo ISO.
- **T4. 10⁸ UFC/mL en «una muestra de agua» no es realista.** El agua potable tiene de 10⁰ a 10² UFC/mL. Hay que cambiar la matriz a un cultivo o caldo bacteriano, o bajar las diluciones. **Decisión del editor.**
- **T5. Notación 1:10.** En microbiología es 1 parte en 10 totales, pero en la preparación de reactivos («HCl 1:1», «1+1») se usa parte:parte. Decir «casi siempre en química analítica» es exagerado.
- **T6. La FAQ «¿Por qué el volumen final debe ser igual?» parte de una premisa falsa.** Lo que tiene que mantenerse constante es la relación alícuota/volumen final. Además, el SEO la quiere quitar porque repite la FAQ de la herramienta. **Se quita.**
- **T7. Unidades.** C/F vale tal cual para unidades por volumen (mg/L, mol/L, % m/v). Con ppm o % en masa solo es una buena aproximación en soluciones acuosas diluidas. En la llamada a la acción y en la FAQ de ppm hay que agregar esa salvedad.

**Estilo: regionalismos y terminología (guía 2.2)**
- «curva de calibración» → «curva de calibración (o de calibrado)» la primera vez.
- «patrón (o estándar)» la primera vez, y «solución madre» para la de partida (no «estándar de 1000 mg/L»).
- «diluciones al medio» → «1:2 (a la mitad)».
- «ingresas» → «introduces».
- «celular» → «móvil o celular».
- En las notas internas: «pisarlo» → «solaparse»; «sumar» → «añadir».
- «dilución simple (o directa)» la primera vez y después siempre «dilución simple».
- Definir las siglas UFC y CMI.

**SEO (altos y medios)**
- **Title casi idéntico al de la herramienta** («…paso a paso»). Alternativas:
  - **A (recomendada):** «Diluciones seriadas: fórmula y 3 ejemplos | QuimCalc» (52)
  - B: «Diluciones seriadas: factor, UFC/mL y ejemplos | QuimCalc» (57)
  - C: «Diluciones seriadas: qué son y cómo calcularlas | QuimCalc» (58)
- **Meta.** La actual mide 140 y es válida, pero la keyword aparece recién en el carácter 76. El estilo propone otra redacción. Alternativas:
  - **A (recomendada):** «Tres diluciones 1:10 dan 1:1000, no 1:30. Aprende a calcular diluciones seriadas, UFC/mL y cuántos pasos necesitas, con 3 ejemplos y calculadora.» (145)
  - B: «Diluciones seriadas explicadas: factor total, concentración de cada tubo y recuento en UFC/mL. 3 ejemplos resueltos y tabla gratis con la calculadora.» (150)
  - C: «¿De 1000 a 0,1 mg/L? Con 4 diluciones 1:10 basta. Calcula diluciones seriadas paso a paso, con 3 ejemplos (incluido UFC/mL) y calculadora gratis.» (145)
- **Respuesta directa de unas 50 palabras al inicio**, con la keyword en plural. La escena de 1000 → 0,1 mg/L pasa al segundo párrafo.
- **Encabezados:** sin los H2 «Artículo: …»; los H3 suben a H2 con id; H2 «Ejemplos resueltos de diluciones seriadas»; un H3 por error.
- **Enlace a la calculadora** en el H2 «Factor de dilución de cada paso». El cierre pasa a ser un `div.cta-herramienta`.
- **Enlaces faltantes:**
  - fórmula C₁V₁ (#factor-de-dilucion), al resumir la notación;
  - curva de calibración (post y herramienta) en el ejemplo 1;
  - ppm, en la frase de unidades;
  - opcionales: incertidumbre y homogeneización.

  Todos con rutas relativas.
- **FAQ de 5 preguntas:** sale la del volumen final, la de ppm pasa al cuerpo y entra una de UFC/mL. Ver la sección 6.
- **Slug:** se mantiene `diluciones-seriadas-como-calcularlas`. Se diferencia de la herramienta y ya figura en LinkedIn.
- **Imagen, og_highlight, resumen y entrada en posts.json.**
- **Herramienta:** el artículo va primero en «Para profundizar», con enlaces desde la FAQ «¿Cuántos pasos…?» y desde «Aplicaciones comunes». No se amplía su FAQ. El title, solo si en 4–6 semanas las dos URL se alternan en los resultados.
- **Enlaces entrantes** desde formula-dilucion-c1v1-c2v2 (#factor-de-dilucion), como-construir-curva-de-calibracion (#paso-1) y que-son-las-ppm.

## 3. Menores y sugerencias
- **Técnica:**
  - T8 atribuir lo de «dos cifras significativas» a ISO 7218 y Standard Methods;
  - T9 el error de pipeteo no «se multiplica»: es mayor en términos relativos;
  - T10 nota práctica: pipeta aforada, matraz aforado y matriz HNO₃ al 1 % para metales;
  - T11 «más de 100» presentado como regla práctica que depende del material;
  - T12 cómo se combinan los errores, opcional;
  - T13 en LinkedIn, «no dicen los libros» → «pasan desapercibidas».
- **Estilo:** gramática, puntuación, imperativo uniforme, puntos suspensivos y C<sub>f</sub> con subíndice. Ver la tabla.
- **SEO:**
  - fórmulas en HTML (`div.post-formula`);
  - H2 «Fuentes consultadas»;
  - que LinkedIn y las notas internas no pasen al HTML.
- **Coherencia con la calculadora** (técnico ✅). La calculadora solo admite un factor constante y no calcula n ni UFC/mL, así que en la llamada a la acción conviene decir «serie con factor constante». También muestra el factor acumulado.

## 4. Ejemplos recalculados
(del revisor técnico)
```python
F=1000/0.1; print(F, 100/F*1000)            # 10000 · 10 µL en 100 mL
print((1+9)/1, (1+10)/1, 10*5, 10**3, 10+10+10)   # 10 · 11 · 50 · 1000 · 30
import math
for n in range(1,5): print(n, 10**n, 1000/10**n)  # 100 / 10 / 1 / 0,1
print(math.log10(1000/0.1))                 # n = 4
print(10-1, (2+18)/2, 20-2)                 # 9 · F=10 · 18 mL
print(156/(0.1*1e-5))                       # 1,56e8 → 1,6 × 10⁸ (criterio 30–300)
print((156+14)/(0.1*1.1*1e-5))              # 1,545e8 → 1,5 × 10⁸ (ISO 7218)
print(math.log10(1000)/math.log10(2), 1000/2**10, 1000/2**9)  # 9,97 · 0,98 · 1,95
```
✅ Todo correcto. Las coherencias: con 10⁻⁶ se esperan unas 15,6 colonias y se observaron 14; con 10⁻⁴ se esperan unas 1560, lo que coincide con «más de 300».

## 5. Tabla de correcciones de estilo
| # | Fragmento | Corrección | Motivo |
|---|---|---|---|
| 1 | «tomar 10 µL y llevarlo a 100 mL» | «llevarlos» | Concordancia |
| 2 | «despejas n» / «Mezclas bien, tomas…» / «Redondeas» | «despeja» / «Mezcla bien y toma…» / «Redondea» | Imperativo uniforme |
| 3 | comillas rectas | «» | Comillas angulares |
| 4 | «por ejemplo 1:10» / «por ejemplo 2 mL» | «(por ejemplo, 1:10)» / «por ejemplo, 2 mL» | Coma |
| 5–7 | complementos antepuestos sin coma | «…y microbiología, «1:10»…»; «…de sensibilidad, partes…»; «En una seriada, cada tubo se prepara a partir del anterior» | Puntuación |
| 8 | «1, ...» | «1…» | Puntos suspensivos |
| 9 | «estándares de una curva de calibración» | «patrones de una curva de calibración (o de calibrado)» | Regionalismo |
| 10 | «un estándar de 1000 mg/L» | «una solución madre de 1000 mg/L»; «patrón (o estándar)» | Regionalismo y terminología |
| 11 | «diluciones al medio (1:2)» | «diluciones 1:2 (a la mitad)» | Regionalismo |
| 12 | «ingresas» | «introduces» | Regionalismo |
| 13 | «funciona en el celular» | «en el móvil o celular» | Regionalismo |
| 15 | «La solución es repartir…» | «Lo práctico es repartir…» | Ambigüedad (solución) |
| 16 | frase de 48 palabras, «concentraciones mínimas inhibitorias» | dividir y definir CMI | Claridad |
| 17 | UFC sin definir | «unidades formadoras de colonias por mililitro» | Sigla |
| 18 | «dice cuántas veces» | «indica cuántas veces» | Registro |
| 19 | «Con pasos distintos se multiplican» | «Con pasos distintos, los factores se multiplican» | Sujeto |
| 20 | «Si n no da entero» | «Si n no es un número entero» | Registro |
| 21 | párrafo del volumen perdido (49 palabras) | dividir; «2 mL en 18 mL de diluyente» | Claridad |
| 22 | «Para una curva… real conviene…» | dividir en dos oraciones | Claridad |
| 23 | «cada tubo baja un exponente» | «cada tubo añade un orden de magnitud a la dilución» | Imprecisión |
| 24 | llamada a la acción con frase de 37 palabras | dividir | Claridad |
| 25 | meta telegráfica | ver las alternativas SEO | Claridad |
| 26 | n calculado después del procedimiento | pasarlo antes (opcional) | Orden lógico |
| 27 | simple / directa / de un paso | «dilución simple (o directa)» | Terminología |
| 28 | «estándar» / «solución madre» | «solución madre» y «patrones» | Terminología |
| 29 | «Cf» | C<sub>f</sub> | Se confunde con el californio |
| 30 | «3 ejemplos» en el texto corrido | «tres ejemplos» | Números con letra |
| 31–36 | LinkedIn: «Dos cosas que no dicen los libros, pero que en la mesada importan»; «es uno de los errores»; «que les arma la tabla»; «Para 1 mL + 9 mL, ¿ustedes escriben 1:10 o 1:9?»; «1 µg/mL o menos»; Cₙ = C₀ ÷ Fⁿ | — | Gramática y coherencia |

El voseo y el registro coloquial de LinkedIn se mantienen. Si se quisieran suavizar: «pavada», «laburo», «mesada», «Acá».

## 6. FAQ propuesta
(del revisor SEO, **con los ajustes técnicos T1–T4** y la corrección de estilo #23)

**¿Qué diferencia hay entre una dilución simple y una seriada?**
En una dilución simple (o directa), la solución final se prepara en un solo paso a partir de la solución madre, con C₁V₁ = C₂V₂. En una dilución seriada, cada tubo se prepara a partir del anterior. Así se llega a diluciones de 1 en 10 000 o más con volúmenes cómodos de pipetear, como 1 mL en 9 mL.

**¿Cómo se calcula el factor de dilución total de una serie?**
Se multiplican los factores de cada paso; nunca se suman. Si todos usan el mismo factor F, el total después de n pasos es Fⁿ: cuatro diluciones 1:10 dan 10⁴ = 10 000. Con factores distintos se multiplican uno a uno: una dilución 1:10 seguida de una 1:5 da un factor total de 50.

**¿Qué significa 10⁻³ en una dilución?**
Es la notación de microbiología para una dilución total de 1 en 1000: la muestra está diluida mil veces, es decir, la dilución es 1/F. En una serie decimal, cada tubo añade un orden de magnitud: 10⁻¹, 10⁻², 10⁻³… Para volver a la concentración original se multiplica por el factor, en este caso 1000.

**¿Cómo se calculan las UFC/mL a partir de una dilución seriada?**
Se elige la placa con un número contable de colonias (30–300 según Standard Methods) y se multiplica el recuento por el factor de dilución total, dividido por el volumen sembrado. Con 156 colonias en 0,1 mL de la dilución 10⁻⁵: 156 × 10⁵ / 0,1 = 1,6 × 10⁸ UFC/mL. La ISO 7218 usa un promedio ponderado de dos diluciones.

**¿Cuándo conviene una dilución seriada y cuándo una directa?**
Como regla práctica, conviene la seriada cuando el factor total supera unas 100 veces o cuando se necesitan varios niveles, como los patrones de una curva de calibración. Para un único patrón con un factor pequeño es mejor la dilución directa, porque cada paso adicional suma error de pipeteo y aforo.

## 7. Checklist de aplicación
Decisiones del editor (3/12): aplicar todo; ejemplo 2 con un cultivo bacteriano en caldo; title A; meta A.

- [x] Title A y meta A, sincronizados en og y twitter, en el JSON-LD y en posts.json
- [x] 🔢 Fórmula de UFC/mL con F_total (156 × 10⁵ / 0,1) y notación «dilución = 1/F» (T1)
- [x] 🔢 Rango contable: Standard Methods 30–300; otras normas 25–250 o un mínimo de 10 (T2). No se citan las cifras de la ISO 7218:2024
- [x] 🔢 Nota con el cálculo ISO 7218: (156 + 14) / (0,1 × 1,1 × 10⁻⁵) = 1,5 × 10⁸ UFC/mL (T3)
- [x] Ejemplo 2 con un cultivo bacteriano en caldo (T4); los números no cambian
- [x] Notación 1:10 frente a parte:parte en reactivos (T5)
- [x] FAQ del volumen final eliminada (T6, SEO #5)
- [x] Salvedad de ppm y % en masa en el H2 «Factor total» (T7), con el enlace al post de ppm
- [x] T8 (atribución de las cifras significativas), T9 (error relativo), T10 (pipeta y matraz aforados, HNO₃), T11 (regla práctica), T12 (combinación de errores, con el enlace a incertidumbre); llamada a la acción con «factor constante» y «factor acumulado»
- [x] Regionalismos, terminología y estilo #1–30
- [x] Respuesta directa al inicio; H2 con ids; H3 por error; fórmulas en HTML
- [x] Enlace a la calculadora en el H2 «Factor de dilución»; `div.cta-herramienta`; enlaces con rutas relativas (C₁V₁ #factor-de-dilucion, curva de calibración, ppm, incertidumbre, homogeneización)
- [x] FAQ de 5 preguntas, igual en el JSON-LD
- [x] Article + FAQPage + BreadcrumbList; canonical; OG; resumen; fuentes consultadas
- [x] Entrada en posts.json + og_highlight «1:1000, no 1:30»
- [ ] Imagen 1536×864 y tarjeta OG (pendiente: falta la imagen)
- [x] Herramienta: «Para profundizar» (post, C₁V₁, ppm), enlace desde la FAQ «¿Cuántos pasos…?» y desde «Aplicaciones comunes», id en «Aplicaciones», dateModified. Title de la herramienta: sin cambios; se revisa en 4–6 semanas
- [x] Enlaces entrantes desde los posts de C₁V₁, curva de calibración y ppm (con dateModified)
- [x] LinkedIn: correcciones 31–36 y T13, en el chat

## Anexos: informes originales
<details><summary>Revisor técnico</summary>

0 críticos · 7 imprecisos · 6 sugerencias; 9 ejemplos correctos. Los hallazgos 1–13 están en las secciones 2 y 3 (T1–T13).

Coherencia con la calculadora ✅:
- entradas: C₀ + unidad, F > 1, pasos de 1 a 20 y volumen final;
- unidades: mg/L, ppm, mol/L, µg/mL, ng/mL, %;
- salida: tabla de tubo, concentración (4 cifras significativas), factor acumulado, volumen a tomar y solvente a agregar.

No resuelve factores distintos, n ni UFC/mL.

No verificado: los rangos de la ISO 7218:2024.
</details>

<details><summary>Corrector de estilo</summary>

36 correcciones (0 ortografía · 5 gramática · 6 puntuación · 0 voseo · 6 regionalismos · 14 claridad · 2 terminología · 3 formato). El artículo está en tú, sin voseo; LinkedIn usa voseo intencional. La tabla está en la sección 5.

Párrafos a dividir: aplicaciones (48 palabras), volumen perdido (66), curva (40) y llamada a la acción (54).
</details>

<details><summary>Revisor SEO</summary>

Hallazgos 1–17: title casi igual al de la herramienta; sin respuesta directa; H2 de organización del borrador; enlace a la calculadora fuera de los dos primeros H2; 6 FAQ que se superponen con la herramienta y con C₁V₁; enlaces absolutos; slug (se mantiene); resumen; keyword en H2; imagen; og_highlight; errores como H3; canibalización con la sección #factor-de-dilucion de C₁V₁; página de la herramienta; fórmulas en HTML; fuentes; contenido ajeno.

No hay posts de microbiología en el blog. Enlaces verificados.

Datos de Search Console: la herramienta tuvo 1.564 impresiones, CTR 0,77 % y posición 9,2; la consulta, 281 impresiones y posición 8,35.
</details>
