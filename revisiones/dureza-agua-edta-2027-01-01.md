# Revisión editorial — dureza-agua-edta — 2027-01-01

Artículo: borrador «Dureza del agua con EDTA» (Markdown, sin publicar) · URL prevista: https://quimcalc.com/blog/posts/dureza-agua-edta.html

## Resumen

| Área | Críticos | Altos / imprecisos | Menores / sugerencias |
|---|---|---|---|
| Técnica | 3 | 14 | 8 |
| Estilo | 0 | 50 (voseo) | 46 |
| SEO | 2 | 4 altas | 10 medias y bajas |

Toda la aritmética está bien: la tabla, el CV, los 188 mg/L, el buffer y las equivalencias se recalcularon y coinciden. Lo que hay que corregir es la fórmula del título del EDTA (no resta el blanco), una idea equivocada sobre las réplicas y el aviso de seguridad del amoníaco. Conviene un post separado: el conversor de dureza no habla de EDTA, pero un apartado del post del Gran Rosario sí repite el método y debe recortarse.

Las altas de SEO que rompen algo (title e imagen) están en Críticos; las otras cuatro, en Importantes.

## 1. Críticos (corregir antes de cualquier otra cosa)

1. 🔢 **El título B del EDTA no resta el blanco** (L50, técnico). La muestra sí lo resta y el patrón no. Con los datos del ejemplo, B sale 1,008 en lugar de 1,013 y todas las durezas dan un 0,5 % bajas. Corrección: `B = 10,00 mg ÷ (V_EDTA − V_blanco)`; con molaridad, `M_EDTA = 10,00 ÷ [100,09 × (V_EDTA − V_blanco)]`.
2. **«Con pocas réplicas ese sesgo no se ve»** (L118, técnico). Un error sistemático no se ve con ningún número de réplicas, porque todas se desvían igual. Así como está, invita a repetir en vez de estandarizar. Falta decir que el error es por defecto (186 en lugar de 188).
3. **El amoníaco concentrado se describe como «irritante»** (L58, técnico). Es corrosivo: quema piel y ojos. Se manipulan 143 mL y no se piden guantes ni gafas.
4. **El H1 no sirve como title** (SEO). Con la marca tiene 74 caracteres; el límite es 60. Ver las alternativas en la sección 2.
5. **Falta la imagen** (SEO). `posts.json` y la tarjeta para redes la necesitan, y ninguna de las nueve imágenes sin uso del repo sirve. El autor ya pidió un prompt para generarla.

## 2. Importantes

### Técnica
6. 🔢 **Volumen de muestra diluida** (L95). Si se toman 25 mL, se diluyen a 50 y se usa 50 en la fórmula, el resultado sale a la mitad. Aclarar que es el volumen original, sin el agua de dilución.
7. 🔢 **«Para agua muy dura, 25,0 mL»** (L72). El ejemplo es agua muy dura (188) y usa 50 mL. El límite real sale de los 15 mL de EDTA: 50 mL de muestra alcanzan hasta unos 300 mg/L y 25 mL, hasta unos 600.
8. **Ecuaciones** (L32-33). Están balanceadas, pero a pH 10 predomina HY³⁻ (cerca del 70 %), no H₂Y²⁻. Propuesta: `Ca²⁺(ac) + HY³⁻(ac) → CaY²⁻(ac) + H⁺(ac)`, igual para el magnesio, con una frase que explique la «Y» (también lo pide estilo).
9. **«Iones divalentes»** (L30). El EDTA también compleja iones 3+, como dice el propio error 5.
10. **Patrón de CaCO₃** (L42; técnico y estilo). Una oración de 45 palabras que no dice con qué se ajusta el color, qué es «HCl 1+1» ni el tiempo de secado. Redacción completa en el anexo técnico, n.º 8.
11. **Error 1, pH fuera de rango** (L133) y su pregunta frecuente (L161). A ese pH precipita el hidróxido de magnesio, no «hidróxidos»; 10,5 no es un umbral; el buffer viejo explica solo el pH bajo; «la causa más frecuente» no tiene fuente.
12. **Error 2, muestra sin magnesio** (L137). El viraje empieza antes y es gradual. Al estandarizar con CaCO₃ puro, B sale alto y todas las durezas dan altas.
13. **Error 5, metales** (L149). Cobre, níquel, cobalto, aluminio y hierro(III) bloquean el indicador; manganeso y zinc más bien suman dureza. El sulfuro de sodio con ácidos libera H₂S, muy tóxico: falta avisarlo.
14. **NET en trietanolamina** (L44, L141). Las que se degradan en días son las soluciones acuosas y alcohólicas; en trietanolamina dura más.
15. 🔢 **Pregunta «¿Cuánto EDTA equivale a 1 mg de CaCO₃?»** (L167; técnico y estilo). La respuesta contesta lo inverso. Son 0,999 mL.
16. 🔢 **Dureza cálcica** (L124). Faltan la cantidad de NaOH (unos 2 mL 1 mol/L en 50 mL), titular de inmediato y el efecto del precipitado, que arrastra calcio.
17. **Por qué el pH es aproximado** (L68). Además de la fuerza iónica influyen la temperatura (pKa cerca de 9,4 a 20 °C), los H⁺ que libera el EDTA y la pérdida de amoníaco del frasco.
18. **Seguridad y residuos** (omisión). Ácido sobre agua al preparar HCl 1+1; no mezclar el buffer con lejía ni con ácidos concentrados; gestionar los residuos amoniacales.

### Estilo
19. **Voseo: 50 casos**, más un «Prepáralo» en tú. Todo a tuteo (tabla A del anexo de estilo).
20. **Subíndices perdidos** en V<sub>EDTA</sub>, V<sub>blanco</sub>, M<sub>EDTA</sub> y V<sub>muestra</sub>.
21. **Siglas sin definir:** CV, °fH, °dH, gpg, mEq/L, EBT.

### SEO
22. **Canibalización con el post del Gran Rosario** (`#metodo-analisis`): repite método y fórmula, y la da en normalidad (× 50,045), mientras que el borrador usa molaridad (× 100,09). Son equivalentes, pero quien mezcle las dos obtiene el doble o la mitad. Recortar ese apartado y enlazar al post nuevo.
23. **Fragmento destacado:** la fórmula llega recién en el quinto H2 y el primer párrafo pasa de 50 palabras. Subir la fórmula al segundo H2 y usar la apertura del anexo SEO.
24. **Preguntas frecuentes:** 4 de 5 repiten el cuerpo. Ver sección 6.
25. **Enlaces entrantes:** 11 propuestas, 4 de prioridad alta (conversor de dureza ×2, Gran Rosario, factor de corrección).

**Title** (largos comprobados)

| | Texto | Largo |
|---|---|---|
| **A (recomendada)** | Dureza del agua con EDTA: fórmula y 8 pasos \| QuimCalc | 54 |
| B | Dureza del agua con EDTA: buffer pH 10 y fórmula \| QuimCalc | 59 |
| C | Determinar la dureza del agua con EDTA en 8 pasos \| QuimCalc | 60 |

**Meta description**

| | Texto | Largo |
|---|---|---|
| **A (recomendada)** | Con 50 mL de muestra, cada mL de EDTA 0,01 M suma unos 20 mg/L de dureza. Reactivos, buffer pH 10, ejemplo con 3 réplicas y conversor de unidades gratis. | 153 |
| B | Aprende a medir la dureza del agua con EDTA: qué reactivos usar, cómo preparar el buffer amoniacal, la fórmula en mg/L de CaCO₃ y los 6 errores típicos. | 152 |
| C | Dureza total por titulación con EDTA a pH 10: cómo preparar los reactivos, cuándo parar y un ejemplo de agua de red que da 188 mg/L de CaCO₃. | 141 |

## 3. Menores y sugerencias

- 🔢 **3,723 g o 3,722 g de EDTA:** 0,01 × 372,24 = 3,722. El técnico recuerda 3,723 como la cifra del método; la calculadora del sitio da 3,722.
- **CV de 0,54 % «aceptable»** (estilo y SEO): `errores-comunes-titulacion.html` pide menos de 0,5 % en réplicas de rutina. Decisión del editor.
- **Menos de 15 mL de EDTA:** el post de NaOH recomienda gastar al menos 20 mL. Explicar el motivo del límite (tiempo y precipitación) y usar una bureta de 25 mL.
- **Tabla de indicadores:** no trae el negro de eriocromo T, la murexida ni el calcón (comprobado). El técnico propone llamarla «tabla de indicadores ácido-base» o quitar el enlace; SEO, moverlo al rojo de metilo, que sí está.
- **Sección «cuenta rápida»:** SEO la mantiene en el H3; estilo la considera coloquial y propone «cálculo rápido».
- **Conversor:** indicar «introduce 188,4 (sin redondear)» para que dé 10,6 °dH. La caja final promete lo que la herramienta hace.
- **Calculadora de factor:** elegir el par EDTA/CaCO₃ e introducir 0,01000 g; los avisos de masa baja son normales con esta alícuota.
- **MgEDTA equimolar:** 3,17 mmol de cada sal; si la relación no queda exacta, el blanco lo muestra.
- **Verificar el pH en una alícuota aparte**, para no gastar los 5 minutos.
- **Secado del CaCO₃:** 105 °C en el borrador, 110 °C y 1-2 h en otro post.
- **Variantes:** mencionar una vez «valoración», «disolución» y «tampón».
- **Planilla:** no pegar la caja manual; la genera `build_planillas.py`.
- **Calculadora de buffers, fuera de alcance:** aparece «amoniaco» sin tilde una vez; y el post del Gran Rosario atribuye a la OMS los rangos que son del USGS.
- El resto de los 46 puntos de estilo está en la sección 5.

### Qué se pudo confirmar sobre el método normalizado
No se pudo abrir el texto de Standard Methods 2340 C: la red de la sesión bloquea los sitios que lo publican. En resultados de búsqueda:

| Dato | Estado |
|---|---|
| pH 10,0 ± 0,1 y descarte del buffer cuando no lo alcanza | Coincide |
| Terminar en 5 minutos para evitar que precipite CaCO₃ | Coincide |
| Buffer: no más de un mes, en plástico o vidrio borosilicato | Coincide |
| Sulfuro de sodio como inhibidor | Coincide |
| NET + NaCl, 0,5 g en 100 g | Aparece en EPA 130.2 |
| USGS: más de 180 mg/L, muy dura | Coincide |
| La sal MgEDTA del buffer evita la corrección por blanco | Aparece en la búsqueda; el borrador igual hace un blanco, que no molesta |
| **16,9 g de NH₄Cl, 143 mL de NH₃, 1,25 g de MgEDTA, 250 mL; 1,179 g y 0,780 g** | **Sin confirmar.** El técnico las recuerda igual y son coherentes entre sí |
| **Menos de 15 mL de EDTA; cortes de pH 9,5 y 10,5** | **Sin confirmar** |

Fuentes: [NEMI, SM 2340C](https://www.nemi.gov/methods/method_summary/5701/) · [SMEWW 2340, 21.ª ed.](https://fenix.ciencias.ulisboa.pt/downloadFile/1688987299217889/2340_SMEWW_21stEd_Hardness.pdf) · [SOP AMBL 104A](https://www.cefns.nau.edu/~teb/ambl/sop/SOP_AMBL_104A_Hardness.pdf) · [EPA 130.2](https://webarchive.library.unt.edu/eot2008/20081023204122/http:/www.epa.gov/earth1r6/6lab/methods/130_2.pdf) · [USGS, Hardness of Water](https://www.usgs.gov/water-science-school/science/hardness-water). Son resultados de búsqueda; no se leyeron las páginas.

## 4. Ejemplos recalculados

### 1. Tabla, media, precisión y dureza (L101-112)
```python
M=0.01012; net=[9.35-.05, 9.30-.05, 9.40-.05]
D=[v*M*100.09*1000/50 for v in net]   # 188.401, 187.388, 189.414
# media 9.300 mL; s = 0.0500 mL; CV = 0.5376 %; dureza media 188.40; s = 1.01 mg/L
# 188.40/10 = 18.84 °fH; 188.40/17.848 = 10.556 °dH; /50.045 = 3.765 mEq/L; /17.118 = 11.0 gpg
```
Veredicto: ✅ 188,4 / 187,4 / 189,4; 9,30 mL; 0,05 mL; 0,54 %; 188 mg/L; 18,8 °fH; 10,6 °dH.

Coincide con los factores de `/home/user/QuimCalc/quimcalc/herramientas/js/dureza-agua.js` (°fH 10; °dH 17,848; mEq 50,045; mmol 100,09). La herramienta también clasifica 188 como «muy dura».

### 2. Sin factor (L118)
```python
9.30*0.01000*100.09*20        # 186.17
100*(186.17-188.40)/188.40    # -1.19 %
```
✅ 186 mg/L y 1,2 %. El error es **por defecto** y el texto no lo dice.

### 3. Equivalencias (L97, L169)
```python
0.01*100.09       # 1.0009 mg por mL
0.01*100.09*20    # 20.018 mg/L por mL (muestra de 50 mL)
1/1.0009          # 0.9991 mL por mg de CaCO3
```
✅ 1,001 mg y «unos 20 mg/L».

### 4. EDTA y patrón (L41-42, L50)
```python
MM_EDTA = 372.238           # Na2H2Y·2H2O, masas IUPAC
0.01*372.238                # 3.7224 g ; 3.723/372.238 = 0.0100017 M
MM_CaCO3 = 100.086          # 1.000 g/L = 1.000 mg/mL ; 10.00 mL = 10.00 mg
1000/100.086*2/6            # 3.3 mL de HCl 1+1 (~6 M) para disolver 1 g
```
✅ La diferencia entre 3,723 y 3,722 es de redondeo (ver sugerencia 18).

### 5. Sustituto de MgEDTA (L60)
```python
1179/372.238   # 3.1673 mmol Na2H2Y·2H2O
780/246.466    # 3.1647 mmol MgSO4·7H2O   -> relación 1.0008
```
✅ Es 1:1 molar. El exceso de EDTA equivale a 0,002 mL de EDTA 0,01 M por cada 2 mL de buffer: despreciable.
- 1,25 g de MgEDTA son 3,49 mmol como sal anhidra (358,5 g/mol) o 2,90 mmol como tetrahidrato (430,6 g/mol). Es del mismo orden que el sustituto.

### 6. Buffer (L64-68)
```python
16.9/53.489                       # 0.3160 mol NH4Cl
0.28*898/17.031 ; 0.25*910/17.031 # 14.76 ; 13.36 mol/L (13.31 con d = 0.907)
0.143*14.8 ; 0.143*13.4           # 2.116 ; 1.916 mol
9.25+log10(2.116/0.316)           # 10.08
9.25+log10(1.916/0.316)           # 10.03
```
✅ 0,316 mol; 2,12 mol; 14,8 y 13,4 mol/L; 10,1 y 10,0. El rango 8,3-10,3 es pKa ± 1 y coincide con la tabla de pKa y con la calculadora de buffers.

### 7. ¿Es realista 10,0 ± 0,1 en la muestra? (L68)
Modelo [C]: balance de protones con actividades (Davies), pKa corregido por temperatura (ΔH ≈ 52,2 kJ/mol [G]) y alcalinidad de 3 mmol/L. El punto final es con 0,094 mmol de EDTA.

| NH₃ | T | Buffer | Agua destilada | Muestra, inicio | Punto final |
|---|---|---|---|---|---|
| 28 % | 25 °C | 1 mL | 10,14 | 10,12 | 10,05 |
| 28 % | 25 °C | 2 mL | 10,16 | 10,15 | 10,11 |
| 25 % | 25 °C | 1 mL | 10,10 | 10,07 | 10,01 |
| 28 % | 20 °C | 1 mL | 10,30 | 10,27 | 10,20 |

```python
# pH = pKa + log([NH3]/[NH4+]) - log g(NH4+)
# NH4+ final = NH4+ inicial + 2·n(EDTA) + (HCO3- -> CO3^2-) + OH-   (resuelto por bisección)
```
- La **fuerza iónica sube** el pH respecto de la cuenta simple, porque γ(NH₄⁺) < 1: unas 0,06 unidades en la muestra y más en el buffer concentrado (I ≈ 1,26 mol/L).
- La **dilución** por sí sola casi no lo cambia, porque el cociente se mantiene.
- Los **H⁺ que libera el EDTA y el HCO₃⁻** lo bajan entre 0,05 y 0,1.
- El **frío lo sube**: el pKa es ≈ 9,40 a 20 °C.
- Veredicto: ✅ 10,0 ± 0,1 es realista a 25 °C, con tendencia a quedar entre 10,0 y 10,15. A 20 °C puede leerse 10,2-10,3.

## 5. Tabla de correcciones de estilo

### A. Voseo (50 casos, uno por uno)
| # | Ubicación | Fragmento original | Corrección |
|---|---|---|---|
| V1 | L35 | Si **necesitás** el resultado en grados franceses | necesitas |
| V2 | L35 | lo **pasás** después con el [conversor | conviértelo con el (ver n.º 6) |
| V3 | L41 | **Disolvé** 3,723 g de Na₂H₂Y·2H₂O | Disuelve |
| V4 | L41 | en agua destilada y **llevá** a 1 L | afora (ver n.º 10) |
| V5 | L41 | **Guardala** en frasco de polietileno | Guarda la solución (ver n.º 9) |
| V6 | L42 | **Pesá** 1,000 g de CaCO₃ anhidro | Pesa |
| V7 | L42 | **disolvelo** con HCl 1+1 agregado | disuélvelo |
| V8 | L42 | **agregá** 200 mL de agua | agrega |
| V9 | L42 | **hervilo** unos minutos para eliminar | hierve la solución |
| V10 | L42 | **enfrialo**, ajustá a color naranja | deja enfriar |
| V11 | L42 | **ajustá** a color naranja intermedio | ajusta |
| V12 | L42 | con rojo de metilo y **llevalo** a 1 L | afora |
| V13 | L48 | **Titulá** 10,00 mL del patrón | Titula |
| V14 | L52 | Si **trabajás** con molaridad | trabajas |
| V15 | L52 | y **podés** hacerlo con la [calculadora | puedes |
| V16 | L56 | (lo **tenés** en la [tabla de pKa] | (consulta la [tabla de pKa]) |
| V17 | L58 | **disolvé** 16,9 g de NH₄Cl | disuelve |
| V18 | L58 | **agregá** 1,25 g de sal de magnesio | agrega |
| V19 | L58 | y **llevá** a 250 mL con agua destilada | afora |
| V20 | L60 | Si no **tenés** la sal MgEDTA | tienes |
| V21 | L60 | **podés** reemplazarla disolviendo | puedes (ver n.º 16) |
| V22 | L68 | así que **verificá** siempre con pHmetro | verifica |
| V23 | L68 | Para otras proporciones, **usá** la | usa |
| V24 | L72 | **Elegí** el volumen de muestra | Elige |
| V25 | L72 | para agua muy dura, **tomá** 25,0 mL | toma |
| V26 | L72 | y **diluí** a 50 mL con agua destilada | diluye |
| V27 | L73 | **Medí** la muestra con pipeta aforada | Mide |
| V28 | L74 | **Agregá** 1 a 2 mL de buffer | Agrega |
| V29 | L74 | y **verificá** el pH la primera vez | verifica |
| V30 | L75 | **Agregá** el indicador: una punta | Agrega |
| V31 | L76 | **Titulá** con EDTA agitando | Titula |
| V32 | L77 | **Detené** en el viraje a azul puro | Detén la titulación (ver n.º 22) |
| V33 | L77 | **esperá** 3 a 5 segundos entre una y otra | espera |
| V34 | L78 | **Terminá** dentro de los 5 minutos | Termina |
| V35 | L79 | **Hacé** un blanco con 50 mL | Haz |
| V36 | L79 | y **repetí** por triplicado | titula la muestra por triplicado (ver n.º 24) |
| V37 | L110 | (**podés** calcularlo con la [estadística | puedes |
| V38 | L114 | en una zona real, **mirá** el análisis | consulta |
| V39 | L116 | Qué pasa si no **usás** el factor | usas |
| V40 | L118 | cada vez que **preparás** un lote nuevo | preparas |
| V41 | L124 | **llevá** otra alícuota a pH 12 a 13 | lleva |
| V42 | L124 | **Usá** murexida (rosa a violeta) | Usa |
| V43 | L141 | **Usá** la mezcla sólida y siempre | Usa |
| V44 | L145 | Si **pasás** de largo, el resultado | Si te pasas del punto final |
| V45 | L153 | **Agregá** el buffer justo antes de titular | Agrega |
| V46 | L155 | los **tenés** resumidos en [los 5 errores | los tienes / consulta |
| V47 | L186 | **Convertí** el resultado a cualquier unidad | Convierte |
| V48 | L188 | **Pasá** de mg/L de CaCO₃ a °fH | Pasa |
| V49 | L194 | **Calculá** las pesadas de soluciones | Calcula (ver n.º 45) |
| V50 | L194 | y **llevá** el registro del factor | lleva |

Son válidas en tú y no se cambian: «Prepáralo» (L58), «uses un lote nuevo» (L74) y «También te puede interesar» (L200).

### B. Resto de correcciones
| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 1 | Regionalismo | L7 | por titulación complejométrica: qué reactivos usar | por titulación (valoración) complejométrica: qué reactivos usar | En España se dice «valoración». Basta mencionarlo una vez. |
| 2 | Regionalismo | L7 | cómo preparar el buffer amoniacal | cómo preparar el buffer (tampón) amoniacal | El post de fosfato usa «tampón». Conviene dar ambos la primera vez. |
| 3 | Claridad | L11 | se mide titulando una muestra con EDTA a pH 10 […] quedaron complejados | «La **dureza total del agua** se mide titulando una muestra con EDTA a pH 10, con negro de eriocromo T como indicador. El color pasa de rojo vino a azul cuando todo el calcio y el magnesio quedan complejados. El método está normalizado (*Standard Methods* 2340 C).» | La primera oración tiene 39 palabras y el párrafo, 58; la guía pide ≤ 50. El presente es más adecuado para un hecho general. El título de la obra va en cursiva, como en L181. |
| 4 | Claridad | L13 | En esta guía vas a ver la reacción | En esta guía verás la reacción | Más directo e igual que en el post de NaOH. |
| 5 | Claridad | L30 | (ácido etilendiaminotetraacético, usado como sal disódica) | (ácido etilendiaminotetraacético, abreviado H₄Y en las fórmulas; se usa como sal disódica, Na₂H₂Y·2H₂O) | La «Y» de H₂Y²⁻ y CaY²⁻ nunca se explica. |
| 6 | Claridad | L35 | en grados franceses, alemanes o mEq/L, lo pasás después | en grados franceses (°fH), grados alemanes (°dH) o miliequivalentes por litro (mEq/L), conviértelo | °fH y °dH aparecen en L112 sin definir, y mEq/L no se define nunca. |
| 7 | Claridad | L37 | **negro de eriocromo T** (NET o EBT) | **negro de eriocromo T** (NET; en inglés, EBT, de *eriochrome black T*) | Explica de dónde sale la segunda sigla. Después, solo NET. |
| 8 | Regionalismo | L37 | el EDTA le saca el último magnesio al indicador | el EDTA le quita al indicador el magnesio que queda | «Sacar» en este sentido es coloquial y rioplatense. |
| 9 | Gramática | L41 | conviene estandarizarla (ver abajo). Guardala en frasco | conviene estandarizar la solución (ver «Estandarizar el EDTA»). Guárdala en un frasco | «La» remite a la sal, pero lo que se estandariza y se guarda es la solución. |
| 10 | Terminología | L41, L42, L58 | llevá a 1 L / llevalo a 1 L / llevá a 250 mL | afora a 1 L en un matraz aforado (o volumétrico); después, solo «afora a…» | L60 ya usa «aforar», forma preferida de la guía. Los otros posts usan «matraz aforado (o volumétrico)». |
| 11 | Claridad | L42 | Pesá 1,000 g de CaCO₃ anhidro […] y llevalo a 1 L. | «Pesa 1,000 g de CaCO₃ anhidro, secado a 105 °C. Disuélvelo con HCl 1+1 (1 volumen de HCl concentrado + 1 volumen de agua), agregado gota a gota. Agrega 200 mL de agua y hierve unos minutos para eliminar el CO₂. Deja enfriar, agrega rojo de metilo y ajusta hasta un color naranja intermedio. Afora a 1 L.» | Una sola oración de 45 palabras con siete órdenes. Además, no dice con qué se ajusta el color: lo debe completar el autor o el revisor técnico. |
| 12 | Claridad | L48 | El título *B* del EDTA, en mg de CaCO₃ por mL, es: | El título *B* del EDTA (los mg de CaCO₃ que equivalen a 1 mL de solución) es: | «Título» es un término técnico que aparece sin definir. |
| 13 | Formato | L50, L85, L89, L91–95 | VEDTA (×4), Vblanco (×3), MEDTA (×2), Vmuestra (×3) | V<sub>EDTA</sub>, V<sub>blanco</sub>, M<sub>EDTA</sub>, V<sub>muestra</sub> | Subíndices perdidos. Usa también *B* en cursiva siempre: en L50 y L85 está en redonda. |
| 14 | Claridad | L56 | El buffer NH₃/NH₄Cl es el que fija el pH | El buffer NH₃/NH₄Cl fija el pH | Relleno. |
| 15 | Regionalismo | L58 | Prepáralo bajo campana: el amoníaco concentrado es irritante | Prepáralo en una campana de extracción (vitrina de gases, en España): el amoníaco concentrado es irritante | Es la fórmula que usa el post de HCl. Mejor colocar el aviso antes de la receta. |
| 16 | Claridad | L60 | podés reemplazarla disolviendo 1,179 g […] antes de aforar | «Si no tienes la sal MgEDTA, disuelve 1,179 g de Na₂H₂Y·2H₂O y 0,780 g de MgSO₄·7H₂O en 50 mL de agua. Agrega esa solución a la de NH₄Cl y amoníaco antes de aforar.» | 36 palabras y dos gerundios encadenados. |
| 17 | Regionalismo | L62, L68 | cuenta rápida con Henderson-Hasselbalch / La cuenta es aproximada porque | cálculo rápido con… / El cálculo es aproximado porque | «Cuenta» es coloquial. |
| 18 | Gramática | L68 | así que verificá siempre con pHmetro: 1 a 2 mL | …la fuerza iónica. Verifica siempre el pH con el pHmetro: 1 a 2 mL | Faltan el artículo y el complemento. Al dividirla, la oración queda más corta. |
| 19 | Regionalismo | L72 | 50,0 mL suele andar bien | suelen bastar 50,0 mL | «Andar bien» es rioplatense. Además, el verbo va en plural, como en L68 y L177 («1 a 2 mL… tienen», «llevan»). |
| 20 | Regionalismo | L72 (y título de L99) | Para agua de red, 50,0 mL | Para agua de red (del grifo o de la llave), | La guía pide ambas formas. Basta en L72; el título puede quedar igual. |
| 21 | Regionalismo | L73 | con pipeta aforada en un Erlenmeyer de 250 mL | con una pipeta aforada (o volumétrica) y pásala a un matraz Erlenmeyer de 250 mL | Mismo criterio que «matraz aforado (o volumétrico)». Además, no se mide «en» el Erlenmeyer. |
| 22 | Gramática | L77 | Detené en el viraje a azul puro | Detén la titulación en el viraje a azul puro | «Detener» necesita complemento. |
| 23 | Claridad | L78 | Terminá dentro de los 5 minutos desde que agregaste el buffer | Termina en menos de 5 minutos desde que agregas el buffer | Construcción pesada y cambio de tiempo verbal. |
| 24 | Claridad | L79 | y **repetí por triplicado** | y titula cada muestra **por triplicado** | «Repetir por triplicado» es ambiguo: no queda claro si se repite el blanco o la muestra. |
| 25 | Regionalismo | L94 | en g/mol (que acá rinde mg/mmol) | en g/mol (numéricamente igual a mg/mmol) | «Acá» y «rinde» suenan rioplatenses. |
| 26 | Claridad | L97 | y con 50 mL de muestra cada mL de EDTA suma unos 20 mg/L | …de CaCO₃. Con 50 mL de muestra, cada mL de EDTA equivale a unos 20 mg/L | Conviene dividir la oración. «Suma» es impreciso. |
| 27 | Terminología | L101 | (M real = 0,01012 mol/L) | (M<sub>EDTA</sub> = 0,01012 mol/L) | Mismo símbolo que en la fórmula de L89. |
| 28 | Claridad | L110 | desviación estándar 0,05 mL, CV = 0,54 % | desviación estándar (desviación típica, en España) = 0,05 mL; coeficiente de variación (CV) = 0,54 % | Sigla sin definir. Es la misma fórmula que usa el post de NaOH. |
| 29 | Claridad | L110 | calcularlo con la [estadística para laboratorio] | calcularlo con la [calculadora de estadística para laboratorio] | No se calcula «con la estadística». |
| 30 | Gramática | L118 | da 186 mg/L: un error de 1,2 % | da 186 mg/L: un error del 1,2 % | El porcentaje lleva artículo, como en el post de NaOH. |
| 31 | Puntuación | L118 | ese sesgo no se ve, por eso conviene | ese sesgo no se ve; por eso, conviene | La coma sola une dos oraciones independientes. |
| 32 | Regionalismo | L118 | que se arrastra a todas las muestras del día | que afecta a todas las muestras del día | Coloquial. |
| 33 | Puntuación | L127 | incrustaciones de carbonato y el magnesio de silicatos | incrustaciones de carbonato y el magnesio, de silicatos | Coma por verbo omitido. Sin ella se lee «magnesio de silicatos». |
| 34 | Gramática | L133 | Con pH menor a 9,5 […] con pH mayor a 10,5 | menor que 9,5 […] mayor que 10,5 | Los comparativos llevan «que». |
| 35 | Terminología | L133 | precipitan carbonato e hidróxidos | precipitan carbonato de calcio e hidróxido de magnesio | Singular y plural no coinciden con la pregunta frecuente de L161. |
| 36 | Claridad | L133, L145 | el resultado da bajo / el resultado da alto | el resultado es menor que el real / mayor que el real | «Da bajo/alto» es coloquial. |
| 37 | Claridad | L137 | el punto final se adelanta o se arrastra | el punto final se anticipa o el viraje se vuelve lento y gradual | «Se arrastra» no se entiende en todos los países. |
| 38 | Claridad | L145 | sobre todo en muestras frías […] templarla a temperatura ambiente ayuda | «Cerca del punto final la reacción es lenta, sobre todo en muestras frías: deja que alcancen la temperatura ambiente antes de titular. Si te pasas del punto final, el resultado es mayor que el real.» | Repite «muestra fría» y dos oraciones con «Si». «Templar» varía según el país. |
| 39 | Gramática | L149 | Hierro, cobre, aluminio o manganeso en concentraciones altas […] cuando aparecen | El hierro, el cobre, el aluminio o el manganeso en concentraciones altas […] En el método normalizado se agrega un inhibidor, por ejemplo sulfuro de sodio, cuando estos metales están presentes. | Faltan los artículos, y el sujeto de «aparecen» queda lejos. |
| 40 | Claridad | L153 | A pH 10 el calcio empieza a precipitar como carbonato con el tiempo | A pH 10, el calcio precipita poco a poco como carbonato | «Empieza» y «con el tiempo» son redundantes. |
| 41 | Puntuación | L161 | Por encima de pH 10,5 aproximadamente precipitan | Por encima de pH 10,5, aproximadamente, precipitan | Sin comas, «aproximadamente» parece modificar a «precipitan». |
| 42 | Claridad | L165 | da un viraje neto con el magnesio, no con el calcio solo | da un viraje neto con el magnesio, pero no cuando solo hay calcio | Evita la ambigüedad de «solo». |
| 43 | Claridad | L188 | a °fH, °dH, mEq/L, gpg y ppm en un clic | a grados franceses (°fH), grados alemanes (°dH), mEq/L, granos por galón (gpg) y ppm en un clic | La caja se lee suelta y «gpg» no se define en todo el texto. |
| 44 | Regionalismo | L192, L196 | **Planilla de Excel** / Ver la planilla (12 USD) | Mantener si se usa el bloque estándar del sitio; en texto propio, «hoja de cálculo de Excel» | «Planilla» no es habitual en España ni en México, pero los posts publicados ya la usan en ese bloque. Cambiarla es una decisión para todo el sitio. |
| 45 | Regionalismo | L194 | Calculá las pesadas de soluciones como el EDTA 0,01 M por molaridad | Calcula cuánto pesar para preparar soluciones por molaridad, como el EDTA 0,01 M, | «Las pesadas» es poco claro, y «por molaridad» queda lejos de lo que modifica. |
| 46 | Formato | L32–33 | Ca²⁺ + H₂Y²⁻ → CaY²⁻ + 2 H⁺ (y la de Mg²⁺) | Añadir (ac) a cada especie y pasar a `<sub>`/`<sup>` en el HTML | La guía (3.3) pide estados de agregación, y el post de NaOH usa «(ac)». |

## Coherencia terminológica
| Concepto | Variantes encontradas (n.º de veces) | Forma recomendada |
|---|---|---|
| Solución reguladora | buffer(s) (15), tampón (0) | «buffer (tampón)» la primera vez; después, «buffer», como la calculadora enlazada |
| Técnica | titulación(es) (10), valoraciones (1, L183), volumetrías (1, L155) | «titulación», con «(valoración)» la primera vez. L183 puede quedar; L155: «en otras titulaciones» |
| Estandarizar | estandarizar, estandarizarla, estandarización (5) | «estandarizar», con «(o valorar)» la primera vez, en L41 |
| Indicador | negro de eriocromo T (5), NET (5), EBT (1) | Nombre completo y sigla en L37; después, NET. En las preguntas frecuentes, nombre completo |
| Sal de Mg y EDTA | MgEDTA (3), sal de magnesio del EDTA (2) | En L58: «sal de magnesio del EDTA (MgEDTA)»; después, MgEDTA |
| Llevar a volumen | llevar a 1 L / 250 mL (3), aforar (1) | aforar |
| Unidad de dureza | mg/L de CaCO₃ (5), mg/L CaCO₃ (3: L85, L89, L103) | «mg/L de CaCO₃» en el texto; sin «de» solo en fórmulas y tablas |
| Unidad del título | mg de CaCO₃/mL (2), mg de CaCO₃ por mL (1) | mg de CaCO₃/mL |
| Concentración del EDTA | molaridad real (2), M real (1), MEDTA (2) | «molaridad real» y M<sub>EDTA</sub> |
| Amoníaco | amoníaco (7) | Correcto: es la forma mayoritaria del sitio. Hay un «amoniaco» en `/home/user/QuimCalc/quimcalc/herramientas/calculadora-buffers.html` (L386) |
| Miliequivalentes | mEq/L (2) | Correcto: coincide con el conversor de dureza. `calculadora-normalidad.html` usa «meq/L» |
| pHmetro, réplica, agua destilada, Erlenmeyer | uniformes | Sin cambios, salvo «matraz Erlenmeyer» (n.º 21) |

## Párrafos a dividir o reescribir
Ningún párrafo supera las 90 palabras ni las 4 oraciones. El problema está en oraciones sueltas:
- «La **dureza total del agua** se mide titulando…» (L11): 58 palabras, primera oración de 39. Versión en n.º 3, de 47 palabras.
- «Patrón de CaCO₃ (1,000 mg de CaCO₃/mL). Pesá…» (L42): oración de 45 palabras. Versión en n.º 11.
- «Si no tenés la sal MgEDTA…» (L60): 36 palabras. Versión en n.º 16.
- «Con amoníaco al 25 %…» (L68): una oración de unas 33 palabras. Dividir en «fuerza iónica. Verifica…».

### Repetición entre el cuerpo y las preguntas frecuentes
| Pregunta | Repite | Propuesta |
|---|---|---|
| ¿Por qué… a pH 10? (L159) | L11, L37 y L133 | Mantener: responde a una búsqueda directa |
| ¿Para qué se agrega la sal de magnesio…? (L163) | L137 | Mantener aquí y acortar L137 |
| ¿Cuánto EDTA equivale a 1 mg de CaCO₃? (L167) | L97, casi literal | La respuesta está invertida: dice a cuántos mg equivale 1 mL. Cambiar la pregunta a «¿A cuántos mg de CaCO₃ equivale 1 mL de EDTA 0,01 M?» y añadir: «Si el EDTA tiene otro factor, multiplica ese valor por el factor.» |
| ¿Cómo se mide la dureza cálcica…? (L171) | L124–125, casi completa | Es la más prescindible. Eliminarla o dejarla en una oración |
| ¿Cuánto dura el buffer amoniacal? (L175) | L133 en parte | Mantener: el plazo de un mes solo aparece aquí |

Si se cambia una respuesta, hay que usar el mismo texto en el JSON-LD `FAQPage`.

## 6. FAQ propuesta

Los revisores proponen cosas distintas. **Decisión del editor.**

- **SEO:** sustituir cuatro de las cinco, porque repiten el cuerpo. Quedarían: cuánto dura el buffer; por qué la muestra queda azul antes de agregar EDTA; cómo medir un agua muy blanda; qué indicador usar en lugar del NET (calmagita); se puede calcular con la normalidad. Textos completos en el anexo SEO.
- **Técnico y estilo:** corregir las actuales (pH 10, MgEDTA, 1 mg de CaCO₃, dureza cálcica).

El contenido nuevo de la propuesta de SEO no pasó por el revisor técnico. Revisión posterior, hecha al unir: la relación N = 2 × M para el EDTA es la misma que usa el post del Gran Rosario (50,045 = 100,09 ÷ 2), y la calmagita aparece como indicador del método 2340C en la búsqueda. Que sea más estable en solución y lo del azul inicial es conocimiento general.

## 7. Checklist de aplicación

- [x] 🔢 Título B con el blanco restado, y versión en molaridad
- [x] Sesgo sin factor: las réplicas no lo revelan; error por defecto
- [x] Amoníaco corrosivo: campana, guantes, gafas y bata
- [x] Title = og:title = twitter:title
- [x] Meta = og:description = twitter:description = Article = posts.json
- [x] Imagen del viraje, alt y tarjeta OG
- [x] 🔢 V<sub>muestra</sub> es el volumen original, sin dilución
- [x] 🔢 Criterio de 300 mg/L para pasar de 50 a 25 mL
- [x] Ecuaciones con HY³⁻, estados (ac) y significado de «Y»
- [x] EDTA con iones 2+ y 3+
- [x] Patrón de CaCO₃ reescrito (1+1, ajuste, secado)
- [x] Error 1 (pH) y su pregunta frecuente
- [x] Error 2 (sin magnesio), con el efecto en el título B
- [x] Error 5 (metales) y aviso de H₂S
- [x] NET en trietanolamina frente a soluciones acuosas
- [x] 🔢 Dureza cálcica: 2 mL de NaOH, titular de inmediato, precipitado
- [x] Causas de que el pH sea aproximado
- [x] Seguridad y residuos
- [x] 50 casos de voseo a tuteo
- [x] Subíndices y siglas
- [x] Resto de la tabla de estilo
- [x] Apertura de 49 palabras y fórmula en el segundo H2
- [x] FAQ según la decisión del editor; visible = JSON-LD
- [x] 🔢 EDTA: 3,722 g
- [x] Criterio de CV coherente con los otros posts
- [ ] Cantidades del buffer: confirmar con un ejemplar del método (pendiente del autor; van como «receta habitual», sin atribuirlas)
- [x] Recorte de `#metodo-analisis` en el post del Gran Rosario
- [x] Enlaces entrantes
- [x] `posts.json`, `PAGINAS` de `build_planillas.py`, índices y verificación final


Notas de aplicación:
- Title A y meta A. FAQ: queda la duración del buffer y entran las cuatro nuevas de la propuesta de SEO.
- Imagen aportada por el autor: matraz azul bajo la bureta y otro en rojo vino.
- CV de 0,54 %: se explica que queda apenas por encima del 0,5 % orientativo de los otros posts.
- Estandarización: se agregó un ejemplo (9,92 mL, blanco 0,05 mL → 0,01012 mol/L) que enlaza con el factor del ejemplo resuelto.
- El post de Gran Rosario conserva el apartado `#metodo-analisis`, reducido a un párrafo con el enlace.
- Omitido: atribución a la OMS de los rangos del USGS en el post del Gran Rosario (fuera de alcance); normas ISO 6059 y NMX-AA-072 (citadas de memoria, sin verificar); modo «desde la titulación» en el conversor (función nueva).
- Sin confirmar en la fuente: menos de 15 mL de EDTA y los cortes de pH 9,5 y 10,5, que van como aproximados.

## Anexos: informes originales

<details><summary>Revisor técnico</summary>

# Revisión técnica: 15dfeb86-Borrador_ES__Dureza_del_agua_con_EDTA.md

Archivo: `/root/.claude/uploads/89dcf180-5b77-5e55-98e1-96ec294f1622/15dfeb86-Borrador_ES__Dureza_del_agua_con_EDTA.md` (L = línea del Markdown). No edité nada.

## Resumen
**3 críticos · 14 imprecisos · 8 sugerencias.** Bloques numéricos recalculados: 7 (7 correctos).

La aritmética está bien. Los problemas son conceptuales, de procedimiento y de seguridad.

**Origen de cada afirmación**
- **[C]** = cálculo mío.
- **[G]** = conocimiento general, sin contrastar con el documento.
- No pude abrir Standard Methods (SM) 2340 C ni la página del USGS: la red de la sesión bloqueó usgs.gov, nemi.gov y umass.edu. Todo lo que atribuyo a SM o al USGS es [G].

## Ejemplos recalculados

### 1. Tabla, media, precisión y dureza (L101-112)
```python
M=0.01012; net=[9.35-.05, 9.30-.05, 9.40-.05]
D=[v*M*100.09*1000/50 for v in net]   # 188.401, 187.388, 189.414
# media 9.300 mL; s = 0.0500 mL; CV = 0.5376 %; dureza media 188.40; s = 1.01 mg/L
# 188.40/10 = 18.84 °fH; 188.40/17.848 = 10.556 °dH; /50.045 = 3.765 mEq/L; /17.118 = 11.0 gpg
```
Veredicto: ✅ 188,4 / 187,4 / 189,4; 9,30 mL; 0,05 mL; 0,54 %; 188 mg/L; 18,8 °fH; 10,6 °dH.

Coincide con los factores de `/home/user/QuimCalc/quimcalc/herramientas/js/dureza-agua.js` (°fH 10; °dH 17,848; mEq 50,045; mmol 100,09). La herramienta también clasifica 188 como «muy dura».

### 2. Sin factor (L118)
```python
9.30*0.01000*100.09*20        # 186.17
100*(186.17-188.40)/188.40    # -1.19 %
```
✅ 186 mg/L y 1,2 %. El error es **por defecto** y el texto no lo dice.

### 3. Equivalencias (L97, L169)
```python
0.01*100.09       # 1.0009 mg por mL
0.01*100.09*20    # 20.018 mg/L por mL (muestra de 50 mL)
1/1.0009          # 0.9991 mL por mg de CaCO3
```
✅ 1,001 mg y «unos 20 mg/L».

### 4. EDTA y patrón (L41-42, L50)
```python
MM_EDTA = 372.238           # Na2H2Y·2H2O, masas IUPAC
0.01*372.238                # 3.7224 g ; 3.723/372.238 = 0.0100017 M
MM_CaCO3 = 100.086          # 1.000 g/L = 1.000 mg/mL ; 10.00 mL = 10.00 mg
1000/100.086*2/6            # 3.3 mL de HCl 1+1 (~6 M) para disolver 1 g
```
✅ La diferencia entre 3,723 y 3,722 es de redondeo (ver sugerencia 18).

### 5. Sustituto de MgEDTA (L60)
```python
1179/372.238   # 3.1673 mmol Na2H2Y·2H2O
780/246.466    # 3.1647 mmol MgSO4·7H2O   -> relación 1.0008
```
✅ Es 1:1 molar. El exceso de EDTA equivale a 0,002 mL de EDTA 0,01 M por cada 2 mL de buffer: despreciable.
- 1,25 g de MgEDTA son 3,49 mmol como sal anhidra (358,5 g/mol) o 2,90 mmol como tetrahidrato (430,6 g/mol). Es del mismo orden que el sustituto.

### 6. Buffer (L64-68)
```python
16.9/53.489                       # 0.3160 mol NH4Cl
0.28*898/17.031 ; 0.25*910/17.031 # 14.76 ; 13.36 mol/L (13.31 con d = 0.907)
0.143*14.8 ; 0.143*13.4           # 2.116 ; 1.916 mol
9.25+log10(2.116/0.316)           # 10.08
9.25+log10(1.916/0.316)           # 10.03
```
✅ 0,316 mol; 2,12 mol; 14,8 y 13,4 mol/L; 10,1 y 10,0. El rango 8,3-10,3 es pKa ± 1 y coincide con la tabla de pKa y con la calculadora de buffers.

### 7. ¿Es realista 10,0 ± 0,1 en la muestra? (L68)
Modelo [C]: balance de protones con actividades (Davies), pKa corregido por temperatura (ΔH ≈ 52,2 kJ/mol [G]) y alcalinidad de 3 mmol/L. El punto final es con 0,094 mmol de EDTA.

| NH₃ | T | Buffer | Agua destilada | Muestra, inicio | Punto final |
|---|---|---|---|---|---|
| 28 % | 25 °C | 1 mL | 10,14 | 10,12 | 10,05 |
| 28 % | 25 °C | 2 mL | 10,16 | 10,15 | 10,11 |
| 25 % | 25 °C | 1 mL | 10,10 | 10,07 | 10,01 |
| 28 % | 20 °C | 1 mL | 10,30 | 10,27 | 10,20 |

```python
# pH = pKa + log([NH3]/[NH4+]) - log g(NH4+)
# NH4+ final = NH4+ inicial + 2·n(EDTA) + (HCO3- -> CO3^2-) + OH-   (resuelto por bisección)
```
- La **fuerza iónica sube** el pH respecto de la cuenta simple, porque γ(NH₄⁺) < 1: unas 0,06 unidades en la muestra y más en el buffer concentrado (I ≈ 1,26 mol/L).
- La **dilución** por sí sola casi no lo cambia, porque el cociente se mantiene.
- Los **H⁺ que libera el EDTA y el HCO₃⁻** lo bajan entre 0,05 y 0,1.
- El **frío lo sube**: el pKa es ≈ 9,40 a 20 °C.
- Veredicto: ✅ 10,0 ± 0,1 es realista a 25 °C, con tendencia a quedar entre 10,0 y 10,15. A 20 °C puede leerse 10,2-10,3.

## Hallazgos

| # | Severidad | Ubicación | Fragmento citado | Problema | Corrección propuesta |
|---|---|---|---|---|---|
| 1 | **Crítico** (seguridad) | Buffer, L58 | «Prepáralo bajo campana: el amoníaco concentrado es irritante.» | Subestima el peligro. El amoníaco al 25-28 % es **corrosivo**: causa quemaduras en piel y ojos, y el vapor daña las vías respiratorias [G]. Se manipulan 143 mL y no se piden guantes ni gafas. | «Prepáralo en campana extractora, con guantes, gafas y bata: el amoníaco concentrado es corrosivo, causa quemaduras en la piel y los ojos, y su vapor irrita gravemente las vías respiratorias. No lo mezcles con lejía (cloro).» |
| 2 | **Crítico** (concepto) | Ejemplo, L118 | «Con pocas réplicas ese sesgo no se ve» | Da a entender que con más réplicas sí se vería. Un error sistemático no se detecta con **ningún** número de réplicas. El lector podría repetir en vez de estandarizar. Tampoco indica el signo del error. | «Con la molaridad nominal (0,01000 mol/L) el resultado da 186 mg/L: un error de 1,2 % por defecto que se arrastra a todas las muestras. Repetir la titulación no lo revela, porque es un error sistemático: todas las réplicas se desvían igual. Por eso conviene estandarizar el EDTA al preparar cada lote y repetir la estandarización de forma periódica.» |
| 3 | **Crítico** (fórmula, efecto pequeño) | Estandarizar, L50 | «B = 10,00 mg ÷ VEDTA (mL)» | La muestra resta el blanco (L85) y el patrón no. Con los datos del ejemplo, V neto del patrón = 9,87 mL. Sin restar 0,05 mL, B = 1,0078 en vez de 1,0129 y la dureza sale **0,5 % baja** [C], tanto como el CV del ejemplo. La calculadora de factor enlazada sí resta el blanco. La definición de B (mg de CaCO₃ por 1,00 mL de EDTA) sí coincide con la de SM 2340 C [G]. | «B (mg de CaCO₃/mL) = 10,00 mg ÷ (V<sub>EDTA</sub> − V<sub>blanco</sub>)». Añadir: «Si prefieres la molaridad: M<sub>EDTA</sub> = 10,00 ÷ [100,09 × (V<sub>EDTA</sub> − V<sub>blanco</sub>)], en mol/L.» |
| 4 | Impreciso | Ecuaciones, L32-33 | «Ca²⁺ + H₂Y²⁻ → CaY²⁻ + 2 H⁺» | Está balanceada en masa y carga. Pero H₂Y²⁻ es la especie del titulante en el frasco (96 % a pH 4,5), no la que predomina a pH 10: HY³⁻ 70 %, Y⁴⁻ 30 %, H₂Y²⁻ 0,01 % [C, pKa de Harris]. Faltan los estados, que exige la guía 3.3. La herramienta de factor usa Y⁴⁻. | «Ca²⁺(ac) + HY³⁻(ac) → CaY²⁻(ac) + H⁺(ac)» y «Mg²⁺(ac) + HY³⁻(ac) → MgY²⁻(ac) + H⁺(ac)». Añadir: «Y⁴⁻ es el EDTA totalmente desprotonado. A pH 10 predomina HY³⁻ (cerca del 70 %) y el resto es casi todo Y⁴⁻. La reacción libera H⁺: por eso hace falta un buffer.» |
| 5 | Impreciso | L30 | «complejos 1:1 muy estables con los iones metálicos divalentes» | También los forma con los trivalentes (Fe³⁺, Al³⁺), incluso más estables. Choca con el error 5 del artículo. | «forma complejos 1:1 muy estables con la mayoría de los iones metálicos de carga 2+ y 3+» |
| 6 | Impreciso (prioritario) | Procedimiento, L72 | «para agua muy dura, tomá 25,0 mL» | El ejemplo es agua «muy dura» (188) y usa 50,0 mL: se contradice. El límite real sale de los 15 mL: 50 mL alcanzan hasta 300 mg/L y 25 mL hasta 600 mg/L [C]. | «Para agua de red, 50,0 mL suele funcionar. Si esperas más de unos 300 mg/L de CaCO₃, toma 25,0 mL y dilúyelos a unos 50 mL con agua destilada: con 50,0 mL gastarías más de 15 mL de EDTA 0,01 M.» |
| 7 | Impreciso (prioritario) | Fórmula, L95 | «Vmuestra: volumen de muestra, en mL.» | Si se diluyen 25 mL a 50 mL y se usa 50 en la fórmula, el resultado sale a la **mitad**. | «V<sub>muestra</sub>: volumen de muestra original, en mL, sin contar el agua de dilución. Si tomaste 25,0 mL y diluiste a 50 mL, usa 25,0.» |
| 8 | Impreciso | Patrón, L42 | «ajustá a color naranja intermedio con rojo de metilo» | No dice con qué se ajusta, qué es «1+1», el tiempo de secado ni la calidad del reactivo. Otro post del sitio (`como-preparar-soluciones-estandar-correctamente.html`, L303) indica 110 °C durante 1-2 h. | «Pesa 1,000 g de CaCO₃ anhidro de calidad patrón primario, secado a 105-110 °C durante 1-2 h y enfriado en desecador. Ponlo en un Erlenmeyer de 500 mL con un embudo en la boca para evitar salpicaduras y agrega HCl 1+1 (un volumen de HCl concentrado en un volumen de agua, unos 6 mol/L) poco a poco, hasta disolverlo; bastan unos 4 mL. Agrega 200 mL de agua destilada, hierve unos minutos para eliminar el CO₂ y enfría. Agrega unas gotas de rojo de metilo y ajusta a naranja intermedio con amoníaco 3 mol/L o HCl 1+1. Trasvasa cuantitativamente a un matraz aforado y lleva a 1 L.» |
| 9 | Impreciso | Error 1, L133 | «con pH mayor a 10,5 precipitan carbonato e hidróxidos y el resultado da bajo. Un buffer viejo… es la causa más frecuente.» | a) Solo precipita el hidróxido de **magnesio**; el de calcio no, a ese pH. b) El CaCO₃ ya está sobresaturado a pH 10 (Ω ≈ 190 con Ca 1,3 mM y alcalinidad 3 mM [C]), así que 10,5 no es un umbral. Además contradice el error 6. c) El buffer viejo explica solo el pH **bajo**. d) «la más frecuente» no tiene fuente. e) A pH bajo el viraje además se **adelanta**: −0,7 % a pH 9,5 y −2,4 % a pH 9 para Mg [C]. Los cortes 9,5 y 10,5: **no confirmados en SM**. | «Con pH bajo (menor de 9,5, aproximadamente) el viraje es difuso y se adelanta, y el resultado tiende a dar bajo. Una causa típica es un buffer viejo que perdió amoníaco. Con pH alto (mayor de 10,5, aproximadamente) precipitan con más facilidad el carbonato de calcio y el hidróxido de magnesio, y el resultado también da bajo.» |
| 10 | Impreciso | FAQ, L161 (y JSON-LD) | «Por encima de pH 10,5 aproximadamente precipitan carbonato de calcio e hidróxido de magnesio.» | Mismo problema de umbral. | «A pH más alto aumenta el riesgo de que precipiten carbonato de calcio e hidróxido de magnesio; a pH más bajo, los complejos son menos estables y el viraje pierde nitidez. Por eso se trabaja a pH 10,0 ± 0,1.» |
| 11 | Impreciso | Error 2, L137 | «el punto final se adelanta o se arrastra» | Ocurren **ambas** cosas y falta el signo. Con Ca solo a pH 10, el indicador está a medio virar un 10 % antes de la equivalencia [C]. En el patrón de CaCO₃ el efecto es inverso: gasta menos, B sale alto y todas las durezas salen altas. | «el viraje empieza antes de la equivalencia y es gradual, así que el resultado tiende a dar bajo. Si ocurre al estandarizar con CaCO₃ puro, el título *B* sale alto y todas las durezas dan altas: por eso el buffer debe llevar MgEDTA también en la estandarización.» |
| 12 | Impreciso (incluye seguridad) | Error 5, L149 | «Hierro, cobre, aluminio o manganeso en concentraciones altas dejan el indicador rojo… por ejemplo sulfuro de sodio» | Cu, Ni, Co, Al y Fe(III) bloquean el NET incluso a concentraciones bajas [G]. Mn, Zn y otros más bien se titulan y **suman** dureza [G]. El sulfuro con ácido libera **H₂S tóxico** y en este método se usa HCl. Los límites por metal de SM: no confirmados. | «El cobre, el níquel, el cobalto, el aluminio y el hierro(III) pueden bloquear el indicador, incluso en concentraciones bajas: la muestra sigue roja aunque haya exceso de EDTA. Otros, como el manganeso y el zinc, también reaccionan con el EDTA y dan un resultado alto. Cuando aparecen, el método normalizado prevé inhibidores como el sulfuro de sodio. Nunca lo mezcles con ácidos: libera sulfuro de hidrógeno (H₂S), un gas muy tóxico.» No nombrar el cianuro como opción. Si se menciona, aclarar que libera HCN con ácidos y que se evita. |
| 13 | Impreciso | Indicador, L44 | «En solución (0,5 g en 100 g de trietanolamina) se degrada en unas semanas.» | Las que se degradan en días o semanas son las acuosas y alcohólicas. En trietanolamina suele durar meses [G]. Plazo no confirmado en SM. | «La solución en trietanolamina (0,5 g en 100 g) se conserva mejor que las acuosas o alcohólicas, que se degradan en días, pero también pierde nitidez con el tiempo.» En L141: «El NET en solución, sobre todo acuosa o alcohólica, se degrada…» |
| 14 | Impreciso | FAQ, L167-169 (y JSON-LD) | «¿Cuánto EDTA equivale a 1 mg de CaCO₃?» → «1,00 mL… equivale a 1,001 mg» | Responde la pregunta inversa. | «1 mg de CaCO₃ equivale a 0,999 mL de EDTA 0,01000 M (0,00999 mmol), prácticamente 1 mL. A la inversa, 1,00 mL de EDTA 0,01000 M equivale a 1,001 mg de CaCO₃, porque la reacción es 1:1 y la masa molar del CaCO₃ es 100,09 g/mol.» |
| 15 | Impreciso | Dureza cálcica, L124 | «llevá otra alícuota a pH 12 a 13 con NaOH 1 M…» | Faltan la cantidad de NaOH, el tiempo y la coprecipitación. Los indicadores y colores son correctos [G]. 2 mL de NaOH 1 M en 50 mL dan pH ≈ 12,6 sin contar lo que consume la muestra [C]. | «Agrega unos 2 mL de NaOH 1 mol/L a otra alícuota de 50 mL y comprueba que el pH quede entre 12 y 13 (el NaOH es corrosivo: usa guantes y gafas). El magnesio precipita como Mg(OH)₂ y el EDTA titula solo el calcio. Titula de inmediato, porque a ese pH también puede precipitar CaCO₃. Si hay mucho magnesio, diluye la muestra: el precipitado arrastra calcio y adsorbe indicador, y la dureza cálcica da baja.» |
| 16 | Impreciso | H-H, L68 | «La cuenta es aproximada porque ignora la fuerza iónica» | Es cierto, pero omite la temperatura (≈ −0,03 de pKa por °C), la pérdida de NH₃ del frasco y el sentido del efecto. | «La cuenta es aproximada: la fuerza iónica sube un poco el pH real, los H⁺ que libera el EDTA lo bajan, el pKa aumenta con el frío (cerca de 9,4 a 20 °C) y un frasco de amoníaco abierto tiene menos NH₃ del que indica la etiqueta. Por eso conviene verificar con pHmetro…» |
| 17 | Impreciso (seguridad) | Sin sección de residuos ni de HCl | (omisión) | No hay precaución para el HCl ni gestión de residuos. El amoníaco es tóxico para la vida acuática [G]. | «**Seguridad y residuos.** Prepara el HCl 1+1 agregando el ácido sobre el agua, nunca al revés. No mezcles los restos de buffer con ácidos concentrados ni con lejía (cloro), que forma cloraminas tóxicas. Recoge los residuos amoniacales y gestiónalos según las normas de tu laboratorio.» |
| 18 | Sugerencia | L41 | «3,723 g … (372,24 g/mol)» | 0,01 × 372,24 = 3,722 g. Quien lo compruebe, o use la calculadora de molaridad, verá 3,722. Los 3,723 g son la cifra de SM [G]. | «Disuelve 3,723 g (la pesada que indica el método; 0,0100 mol son 3,722 g)…» o usar 3,722 g. |
| 19 | Sugerencia | L41 | «el vidrio común cede calcio» | Correcto. Falta la consecuencia. | «el vidrio común (sodocálcico) cede calcio y magnesio, que consumen EDTA y bajan su título.» |
| 20 | Sugerencia | L60 y FAQ L165 | «sin cambiar el resultado» | Correcto solo si la relación es exactamente 1:1. Un desajuste del 5 % (por ejemplo, MgSO₄·7H₂O que perdió agua) equivale a 0,13 mL de EDTA por cada 2 mL de buffer, o sea 2,5 mg/L [C]. | «Las dos pesadas son equimolares (3,17 mmol de cada una). Si la relación no queda exacta, el blanco ayuda a detectarlo y corregirlo.» En la FAQ, el mecanismo: «el calcio desplaza al magnesio del MgEDTA, y ese magnesio libre es el que colorea el indicador.» |
| 21 | Sugerencia | L48-52 | «Titulá 10,00 mL del patrón» | Falta pedir triplicado. En la calculadora de factor hay que ingresar la masa equivalente (0,01000 g). Mostrará avisos por V < 10 mL y masa < 0,1 g, normales en este caso. | «Hazlo por triplicado y promedia. En la calculadora, elige «EDTA con carbonato de calcio» e ingresa 0,01000 g como masa del patrón (la que contiene la alícuota de 10,00 mL).» |
| 22 | Sugerencia | L74 | «verificá el pH la primera vez» | Medir el pH consume parte de los 5 minutos. | «verifica el pH en una alícuota aparte la primera vez que uses un lote nuevo.» |
| 23 | Sugerencia | Error 6, L153 | «A pH 10 el calcio empieza a precipitar» | Falta el signo del error. | «… y el resultado da bajo, o el color rojo reaparece después del punto final al redisolverse el precipitado.» |
| 24 | Sugerencia | Tabla, L103-112 | «188,4» | El V neto tiene 3 cifras, así que 188,4 es un valor intermedio. El resultado final «188» es correcto. | Nota bajo la tabla: «Los valores por réplica llevan una cifra de más para no arrastrar redondeos; el resultado se informa con tres cifras significativas.» Opcional: «188 ± 1 mg/L (media ± desviación estándar, n = 3)». |
| 25 | Sugerencia | Enlace final, L200 | «Tabla de indicadores» | La tabla no incluye NET, murexida ni calcón (sin coincidencias en el HTML ni en el JS). | Presentarla como «Tabla de indicadores ácido-base» o quitar el enlace. |

## Puntos consultados que están bien
- **Blanco y volumen:** 0,05 mL (una gota) es realista y 9,35 mL cumple < 15 mL.
- **Buffer, 1 a 2 mL:** correcto; cambia la capacidad, casi no el pH.
- **Indicador, 0,2 g de mezcla:** aporta ≈ 1 mg de NET [C]; razonable.
- **Límite de 5 min, pausas de 3-5 s, < 15 mL, 10,0 ± 0,1 y receta del buffer:** coinciden con lo que recuerdo de SM 2340 C [G]. **No confirmado con el documento.**
- **Buffer ~1 mes:** recuerdo ese plazo en alguna edición de SM. **No confirmado.** El criterio de descarte por pH es sólido. Según mi modelo, tendría que perderse la mitad del NH₃ para bajar a ≈ 9,8 [C].
- **Murexida rosa a violeta; calcón carboxílico rojo a azul; pH 12-13:** correctos [G].
- **Mg(OH)₂ a pH 12-13:** precipitación prácticamente completa; Mg residual ≈ 0,0006 mg/L como CaCO₃ a pH 12,5 [C].
- **Silicatos de magnesio en calderas y torres:** correcto [G].
- **USGS > 180 mg/L, muy dura:** correcto [G] y coherente con la herramienta. Nota fuera de alcance: el post `dureza-agua-gran-rosario.html` atribuye los mismos rangos a la «OMS»; conviene unificar.
- **Patrón de CaCO₃ puro con este buffer:** válido, porque el buffer lleva MgEDTA.
- **Fórmulas de L85 y L89:** correctas y dimensionalmente coherentes. Equivalen a la del post de Gran Rosario (N × 50,045, con N = 2M).
- **Conversor de dureza:** solo convierte unidades y el texto lo describe así, sin prometer más.

## Cálculos verificados ✅
Se pueden editar con seguridad alrededor de estos valores; no cambiar las cifras:
- **Masas molares:** 372,24 (EDTA·2H₂O); 100,09 (CaCO₃); 53,49 (NH₄Cl) g/mol.
- **EDTA:** 3,723 g/L → 0,01000 M.
- **Patrón:** 1,000 g/L = 1,000 mg/mL; 10,00 mL = 10,00 mg.
- **MgEDTA alternativa:** 1,179 g y 0,780 g (1:1 molar, 3,17 mmol).
- **Buffer:** 0,316 mol; 14,8 mol/L (28 %); 13,4 mol/L (25 %); 2,12 mol; +0,83; pH 10,1 y 10,0; pKa 9,25; rango 8,3-10,3.
- **Equivalencias:** 1 mL = 1,001 mg; unos 20 mg/L por mL con 50 mL.
- **Ejemplo:** M = 0,01012; netos 9,30 / 9,25 / 9,35; durezas 188,4 / 187,4 / 189,4; media 9,30 mL; s 0,05 mL; CV 0,54 %; 188 mg/L; 18,8 °fH; 10,6 °dH.
- **Sin factor:** 186 mg/L; 1,2 % (por defecto).
- **Valores nuevos de mis propuestas:** 0,999 mL y 0,00999 mmol por mg de CaCO₃; 300 mg/L (50 mL) y 600 mg/L (25 mL) con 15 mL de EDTA; HY³⁻ ≈ 70 % a pH 10; unos 4 mL de HCl 1+1 (estequiométrico 3,3 mL); 3,722 g; pKa ≈ 9,4 a 20 °C.

**No verificados contra la fuente (no presentarlos como cita textual):**
- cortes de pH 9,5 y 10,5;
- duración de un mes del buffer;
- plazo de degradación del NET en trietanolamina;
- cantidades exactas de la receta «del método normalizado»: 16,9 g, 143 mL, 1,25 g, 250 mL. Coinciden con lo que recuerdo; conviene cotejarlas con un ejemplar de SM 2340 C antes de publicar.

</details>

<details><summary>Corrector de estilo</summary>

# Corrección de estilo — /root/.claude/uploads/89dcf180-5b77-5e55-98e1-96ec294f1622/15dfeb86-Borrador_ES__Dureza_del_agua_con_EDTA.md

## Resumen
96 correcciones: 0 ortografía · 6 gramática · 3 puntuación · 50 voseo · 12 regionalismos o coloquialismos · 20 claridad · 3 terminología · 2 formato.

**Tratamiento detectado:** mezcla. Hay 50 formas voseantes y una de tú («Prepáralo bajo campana», L58). Todo debe pasar a tú.

**Lo más importante:**
1. El voseo.
2. Los subíndices perdidos en las fórmulas.
3. El paso del patrón de CaCO₃ (L42): 45 palabras en una sola oración y «HCl 1+1» sin explicar.
4. Las siglas sin definir: CV, °fH, °dH, gpg, mEq/L, EBT, y la «Y» de H₂Y²⁻.

**Alcance:**
- El borrador no trae `<title>`, meta description, `alt` ni JSON-LD, así que no están revisados.
- Leí el cuerpo del post de NaOH. Los de tampón fosfato y Gran Rosario los consulté solo con búsquedas de términos.
- «L» es la línea del borrador.

## Correcciones

### A. Voseo (50 casos, uno por uno)
| # | Ubicación | Fragmento original | Corrección |
|---|---|---|---|
| V1 | L35 | Si **necesitás** el resultado en grados franceses | necesitas |
| V2 | L35 | lo **pasás** después con el [conversor | conviértelo con el (ver n.º 6) |
| V3 | L41 | **Disolvé** 3,723 g de Na₂H₂Y·2H₂O | Disuelve |
| V4 | L41 | en agua destilada y **llevá** a 1 L | afora (ver n.º 10) |
| V5 | L41 | **Guardala** en frasco de polietileno | Guarda la solución (ver n.º 9) |
| V6 | L42 | **Pesá** 1,000 g de CaCO₃ anhidro | Pesa |
| V7 | L42 | **disolvelo** con HCl 1+1 agregado | disuélvelo |
| V8 | L42 | **agregá** 200 mL de agua | agrega |
| V9 | L42 | **hervilo** unos minutos para eliminar | hierve la solución |
| V10 | L42 | **enfrialo**, ajustá a color naranja | deja enfriar |
| V11 | L42 | **ajustá** a color naranja intermedio | ajusta |
| V12 | L42 | con rojo de metilo y **llevalo** a 1 L | afora |
| V13 | L48 | **Titulá** 10,00 mL del patrón | Titula |
| V14 | L52 | Si **trabajás** con molaridad | trabajas |
| V15 | L52 | y **podés** hacerlo con la [calculadora | puedes |
| V16 | L56 | (lo **tenés** en la [tabla de pKa] | (consulta la [tabla de pKa]) |
| V17 | L58 | **disolvé** 16,9 g de NH₄Cl | disuelve |
| V18 | L58 | **agregá** 1,25 g de sal de magnesio | agrega |
| V19 | L58 | y **llevá** a 250 mL con agua destilada | afora |
| V20 | L60 | Si no **tenés** la sal MgEDTA | tienes |
| V21 | L60 | **podés** reemplazarla disolviendo | puedes (ver n.º 16) |
| V22 | L68 | así que **verificá** siempre con pHmetro | verifica |
| V23 | L68 | Para otras proporciones, **usá** la | usa |
| V24 | L72 | **Elegí** el volumen de muestra | Elige |
| V25 | L72 | para agua muy dura, **tomá** 25,0 mL | toma |
| V26 | L72 | y **diluí** a 50 mL con agua destilada | diluye |
| V27 | L73 | **Medí** la muestra con pipeta aforada | Mide |
| V28 | L74 | **Agregá** 1 a 2 mL de buffer | Agrega |
| V29 | L74 | y **verificá** el pH la primera vez | verifica |
| V30 | L75 | **Agregá** el indicador: una punta | Agrega |
| V31 | L76 | **Titulá** con EDTA agitando | Titula |
| V32 | L77 | **Detené** en el viraje a azul puro | Detén la titulación (ver n.º 22) |
| V33 | L77 | **esperá** 3 a 5 segundos entre una y otra | espera |
| V34 | L78 | **Terminá** dentro de los 5 minutos | Termina |
| V35 | L79 | **Hacé** un blanco con 50 mL | Haz |
| V36 | L79 | y **repetí** por triplicado | titula la muestra por triplicado (ver n.º 24) |
| V37 | L110 | (**podés** calcularlo con la [estadística | puedes |
| V38 | L114 | en una zona real, **mirá** el análisis | consulta |
| V39 | L116 | Qué pasa si no **usás** el factor | usas |
| V40 | L118 | cada vez que **preparás** un lote nuevo | preparas |
| V41 | L124 | **llevá** otra alícuota a pH 12 a 13 | lleva |
| V42 | L124 | **Usá** murexida (rosa a violeta) | Usa |
| V43 | L141 | **Usá** la mezcla sólida y siempre | Usa |
| V44 | L145 | Si **pasás** de largo, el resultado | Si te pasas del punto final |
| V45 | L153 | **Agregá** el buffer justo antes de titular | Agrega |
| V46 | L155 | los **tenés** resumidos en [los 5 errores | los tienes / consulta |
| V47 | L186 | **Convertí** el resultado a cualquier unidad | Convierte |
| V48 | L188 | **Pasá** de mg/L de CaCO₃ a °fH | Pasa |
| V49 | L194 | **Calculá** las pesadas de soluciones | Calcula (ver n.º 45) |
| V50 | L194 | y **llevá** el registro del factor | lleva |

Son válidas en tú y no se cambian: «Prepáralo» (L58), «uses un lote nuevo» (L74) y «También te puede interesar» (L200).

### B. Resto de correcciones
| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 1 | Regionalismo | L7 | por titulación complejométrica: qué reactivos usar | por titulación (valoración) complejométrica: qué reactivos usar | En España se dice «valoración». Basta mencionarlo una vez. |
| 2 | Regionalismo | L7 | cómo preparar el buffer amoniacal | cómo preparar el buffer (tampón) amoniacal | El post de fosfato usa «tampón». Conviene dar ambos la primera vez. |
| 3 | Claridad | L11 | se mide titulando una muestra con EDTA a pH 10 […] quedaron complejados | «La **dureza total del agua** se mide titulando una muestra con EDTA a pH 10, con negro de eriocromo T como indicador. El color pasa de rojo vino a azul cuando todo el calcio y el magnesio quedan complejados. El método está normalizado (*Standard Methods* 2340 C).» | La primera oración tiene 39 palabras y el párrafo, 58; la guía pide ≤ 50. El presente es más adecuado para un hecho general. El título de la obra va en cursiva, como en L181. |
| 4 | Claridad | L13 | En esta guía vas a ver la reacción | En esta guía verás la reacción | Más directo e igual que en el post de NaOH. |
| 5 | Claridad | L30 | (ácido etilendiaminotetraacético, usado como sal disódica) | (ácido etilendiaminotetraacético, abreviado H₄Y en las fórmulas; se usa como sal disódica, Na₂H₂Y·2H₂O) | La «Y» de H₂Y²⁻ y CaY²⁻ nunca se explica. |
| 6 | Claridad | L35 | en grados franceses, alemanes o mEq/L, lo pasás después | en grados franceses (°fH), grados alemanes (°dH) o miliequivalentes por litro (mEq/L), conviértelo | °fH y °dH aparecen en L112 sin definir, y mEq/L no se define nunca. |
| 7 | Claridad | L37 | **negro de eriocromo T** (NET o EBT) | **negro de eriocromo T** (NET; en inglés, EBT, de *eriochrome black T*) | Explica de dónde sale la segunda sigla. Después, solo NET. |
| 8 | Regionalismo | L37 | el EDTA le saca el último magnesio al indicador | el EDTA le quita al indicador el magnesio que queda | «Sacar» en este sentido es coloquial y rioplatense. |
| 9 | Gramática | L41 | conviene estandarizarla (ver abajo). Guardala en frasco | conviene estandarizar la solución (ver «Estandarizar el EDTA»). Guárdala en un frasco | «La» remite a la sal, pero lo que se estandariza y se guarda es la solución. |
| 10 | Terminología | L41, L42, L58 | llevá a 1 L / llevalo a 1 L / llevá a 250 mL | afora a 1 L en un matraz aforado (o volumétrico); después, solo «afora a…» | L60 ya usa «aforar», forma preferida de la guía. Los otros posts usan «matraz aforado (o volumétrico)». |
| 11 | Claridad | L42 | Pesá 1,000 g de CaCO₃ anhidro […] y llevalo a 1 L. | «Pesa 1,000 g de CaCO₃ anhidro, secado a 105 °C. Disuélvelo con HCl 1+1 (1 volumen de HCl concentrado + 1 volumen de agua), agregado gota a gota. Agrega 200 mL de agua y hierve unos minutos para eliminar el CO₂. Deja enfriar, agrega rojo de metilo y ajusta hasta un color naranja intermedio. Afora a 1 L.» | Una sola oración de 45 palabras con siete órdenes. Además, no dice con qué se ajusta el color: lo debe completar el autor o el revisor técnico. |
| 12 | Claridad | L48 | El título *B* del EDTA, en mg de CaCO₃ por mL, es: | El título *B* del EDTA (los mg de CaCO₃ que equivalen a 1 mL de solución) es: | «Título» es un término técnico que aparece sin definir. |
| 13 | Formato | L50, L85, L89, L91–95 | VEDTA (×4), Vblanco (×3), MEDTA (×2), Vmuestra (×3) | V<sub>EDTA</sub>, V<sub>blanco</sub>, M<sub>EDTA</sub>, V<sub>muestra</sub> | Subíndices perdidos. Usa también *B* en cursiva siempre: en L50 y L85 está en redonda. |
| 14 | Claridad | L56 | El buffer NH₃/NH₄Cl es el que fija el pH | El buffer NH₃/NH₄Cl fija el pH | Relleno. |
| 15 | Regionalismo | L58 | Prepáralo bajo campana: el amoníaco concentrado es irritante | Prepáralo en una campana de extracción (vitrina de gases, en España): el amoníaco concentrado es irritante | Es la fórmula que usa el post de HCl. Mejor colocar el aviso antes de la receta. |
| 16 | Claridad | L60 | podés reemplazarla disolviendo 1,179 g […] antes de aforar | «Si no tienes la sal MgEDTA, disuelve 1,179 g de Na₂H₂Y·2H₂O y 0,780 g de MgSO₄·7H₂O en 50 mL de agua. Agrega esa solución a la de NH₄Cl y amoníaco antes de aforar.» | 36 palabras y dos gerundios encadenados. |
| 17 | Regionalismo | L62, L68 | cuenta rápida con Henderson-Hasselbalch / La cuenta es aproximada porque | cálculo rápido con… / El cálculo es aproximado porque | «Cuenta» es coloquial. |
| 18 | Gramática | L68 | así que verificá siempre con pHmetro: 1 a 2 mL | …la fuerza iónica. Verifica siempre el pH con el pHmetro: 1 a 2 mL | Faltan el artículo y el complemento. Al dividirla, la oración queda más corta. |
| 19 | Regionalismo | L72 | 50,0 mL suele andar bien | suelen bastar 50,0 mL | «Andar bien» es rioplatense. Además, el verbo va en plural, como en L68 y L177 («1 a 2 mL… tienen», «llevan»). |
| 20 | Regionalismo | L72 (y título de L99) | Para agua de red, 50,0 mL | Para agua de red (del grifo o de la llave), | La guía pide ambas formas. Basta en L72; el título puede quedar igual. |
| 21 | Regionalismo | L73 | con pipeta aforada en un Erlenmeyer de 250 mL | con una pipeta aforada (o volumétrica) y pásala a un matraz Erlenmeyer de 250 mL | Mismo criterio que «matraz aforado (o volumétrico)». Además, no se mide «en» el Erlenmeyer. |
| 22 | Gramática | L77 | Detené en el viraje a azul puro | Detén la titulación en el viraje a azul puro | «Detener» necesita complemento. |
| 23 | Claridad | L78 | Terminá dentro de los 5 minutos desde que agregaste el buffer | Termina en menos de 5 minutos desde que agregas el buffer | Construcción pesada y cambio de tiempo verbal. |
| 24 | Claridad | L79 | y **repetí por triplicado** | y titula cada muestra **por triplicado** | «Repetir por triplicado» es ambiguo: no queda claro si se repite el blanco o la muestra. |
| 25 | Regionalismo | L94 | en g/mol (que acá rinde mg/mmol) | en g/mol (numéricamente igual a mg/mmol) | «Acá» y «rinde» suenan rioplatenses. |
| 26 | Claridad | L97 | y con 50 mL de muestra cada mL de EDTA suma unos 20 mg/L | …de CaCO₃. Con 50 mL de muestra, cada mL de EDTA equivale a unos 20 mg/L | Conviene dividir la oración. «Suma» es impreciso. |
| 27 | Terminología | L101 | (M real = 0,01012 mol/L) | (M<sub>EDTA</sub> = 0,01012 mol/L) | Mismo símbolo que en la fórmula de L89. |
| 28 | Claridad | L110 | desviación estándar 0,05 mL, CV = 0,54 % | desviación estándar (desviación típica, en España) = 0,05 mL; coeficiente de variación (CV) = 0,54 % | Sigla sin definir. Es la misma fórmula que usa el post de NaOH. |
| 29 | Claridad | L110 | calcularlo con la [estadística para laboratorio] | calcularlo con la [calculadora de estadística para laboratorio] | No se calcula «con la estadística». |
| 30 | Gramática | L118 | da 186 mg/L: un error de 1,2 % | da 186 mg/L: un error del 1,2 % | El porcentaje lleva artículo, como en el post de NaOH. |
| 31 | Puntuación | L118 | ese sesgo no se ve, por eso conviene | ese sesgo no se ve; por eso, conviene | La coma sola une dos oraciones independientes. |
| 32 | Regionalismo | L118 | que se arrastra a todas las muestras del día | que afecta a todas las muestras del día | Coloquial. |
| 33 | Puntuación | L127 | incrustaciones de carbonato y el magnesio de silicatos | incrustaciones de carbonato y el magnesio, de silicatos | Coma por verbo omitido. Sin ella se lee «magnesio de silicatos». |
| 34 | Gramática | L133 | Con pH menor a 9,5 […] con pH mayor a 10,5 | menor que 9,5 […] mayor que 10,5 | Los comparativos llevan «que». |
| 35 | Terminología | L133 | precipitan carbonato e hidróxidos | precipitan carbonato de calcio e hidróxido de magnesio | Singular y plural no coinciden con la pregunta frecuente de L161. |
| 36 | Claridad | L133, L145 | el resultado da bajo / el resultado da alto | el resultado es menor que el real / mayor que el real | «Da bajo/alto» es coloquial. |
| 37 | Claridad | L137 | el punto final se adelanta o se arrastra | el punto final se anticipa o el viraje se vuelve lento y gradual | «Se arrastra» no se entiende en todos los países. |
| 38 | Claridad | L145 | sobre todo en muestras frías […] templarla a temperatura ambiente ayuda | «Cerca del punto final la reacción es lenta, sobre todo en muestras frías: deja que alcancen la temperatura ambiente antes de titular. Si te pasas del punto final, el resultado es mayor que el real.» | Repite «muestra fría» y dos oraciones con «Si». «Templar» varía según el país. |
| 39 | Gramática | L149 | Hierro, cobre, aluminio o manganeso en concentraciones altas […] cuando aparecen | El hierro, el cobre, el aluminio o el manganeso en concentraciones altas […] En el método normalizado se agrega un inhibidor, por ejemplo sulfuro de sodio, cuando estos metales están presentes. | Faltan los artículos, y el sujeto de «aparecen» queda lejos. |
| 40 | Claridad | L153 | A pH 10 el calcio empieza a precipitar como carbonato con el tiempo | A pH 10, el calcio precipita poco a poco como carbonato | «Empieza» y «con el tiempo» son redundantes. |
| 41 | Puntuación | L161 | Por encima de pH 10,5 aproximadamente precipitan | Por encima de pH 10,5, aproximadamente, precipitan | Sin comas, «aproximadamente» parece modificar a «precipitan». |
| 42 | Claridad | L165 | da un viraje neto con el magnesio, no con el calcio solo | da un viraje neto con el magnesio, pero no cuando solo hay calcio | Evita la ambigüedad de «solo». |
| 43 | Claridad | L188 | a °fH, °dH, mEq/L, gpg y ppm en un clic | a grados franceses (°fH), grados alemanes (°dH), mEq/L, granos por galón (gpg) y ppm en un clic | La caja se lee suelta y «gpg» no se define en todo el texto. |
| 44 | Regionalismo | L192, L196 | **Planilla de Excel** / Ver la planilla (12 USD) | Mantener si se usa el bloque estándar del sitio; en texto propio, «hoja de cálculo de Excel» | «Planilla» no es habitual en España ni en México, pero los posts publicados ya la usan en ese bloque. Cambiarla es una decisión para todo el sitio. |
| 45 | Regionalismo | L194 | Calculá las pesadas de soluciones como el EDTA 0,01 M por molaridad | Calcula cuánto pesar para preparar soluciones por molaridad, como el EDTA 0,01 M, | «Las pesadas» es poco claro, y «por molaridad» queda lejos de lo que modifica. |
| 46 | Formato | L32–33 | Ca²⁺ + H₂Y²⁻ → CaY²⁻ + 2 H⁺ (y la de Mg²⁺) | Añadir (ac) a cada especie y pasar a `<sub>`/`<sup>` en el HTML | La guía (3.3) pide estados de agregación, y el post de NaOH usa «(ac)». |

## Coherencia terminológica
| Concepto | Variantes encontradas (n.º de veces) | Forma recomendada |
|---|---|---|
| Solución reguladora | buffer(s) (15), tampón (0) | «buffer (tampón)» la primera vez; después, «buffer», como la calculadora enlazada |
| Técnica | titulación(es) (10), valoraciones (1, L183), volumetrías (1, L155) | «titulación», con «(valoración)» la primera vez. L183 puede quedar; L155: «en otras titulaciones» |
| Estandarizar | estandarizar, estandarizarla, estandarización (5) | «estandarizar», con «(o valorar)» la primera vez, en L41 |
| Indicador | negro de eriocromo T (5), NET (5), EBT (1) | Nombre completo y sigla en L37; después, NET. En las preguntas frecuentes, nombre completo |
| Sal de Mg y EDTA | MgEDTA (3), sal de magnesio del EDTA (2) | En L58: «sal de magnesio del EDTA (MgEDTA)»; después, MgEDTA |
| Llevar a volumen | llevar a 1 L / 250 mL (3), aforar (1) | aforar |
| Unidad de dureza | mg/L de CaCO₃ (5), mg/L CaCO₃ (3: L85, L89, L103) | «mg/L de CaCO₃» en el texto; sin «de» solo en fórmulas y tablas |
| Unidad del título | mg de CaCO₃/mL (2), mg de CaCO₃ por mL (1) | mg de CaCO₃/mL |
| Concentración del EDTA | molaridad real (2), M real (1), MEDTA (2) | «molaridad real» y M<sub>EDTA</sub> |
| Amoníaco | amoníaco (7) | Correcto: es la forma mayoritaria del sitio. Hay un «amoniaco» en `/home/user/QuimCalc/quimcalc/herramientas/calculadora-buffers.html` (L386) |
| Miliequivalentes | mEq/L (2) | Correcto: coincide con el conversor de dureza. `calculadora-normalidad.html` usa «meq/L» |
| pHmetro, réplica, agua destilada, Erlenmeyer | uniformes | Sin cambios, salvo «matraz Erlenmeyer» (n.º 21) |

## Párrafos a dividir o reescribir
Ningún párrafo supera las 90 palabras ni las 4 oraciones. El problema está en oraciones sueltas:
- «La **dureza total del agua** se mide titulando…» (L11): 58 palabras, primera oración de 39. Versión en n.º 3, de 47 palabras.
- «Patrón de CaCO₃ (1,000 mg de CaCO₃/mL). Pesá…» (L42): oración de 45 palabras. Versión en n.º 11.
- «Si no tenés la sal MgEDTA…» (L60): 36 palabras. Versión en n.º 16.
- «Con amoníaco al 25 %…» (L68): una oración de unas 33 palabras. Dividir en «fuerza iónica. Verifica…».

### Repetición entre el cuerpo y las preguntas frecuentes
| Pregunta | Repite | Propuesta |
|---|---|---|
| ¿Por qué… a pH 10? (L159) | L11, L37 y L133 | Mantener: responde a una búsqueda directa |
| ¿Para qué se agrega la sal de magnesio…? (L163) | L137 | Mantener aquí y acortar L137 |
| ¿Cuánto EDTA equivale a 1 mg de CaCO₃? (L167) | L97, casi literal | La respuesta está invertida: dice a cuántos mg equivale 1 mL. Cambiar la pregunta a «¿A cuántos mg de CaCO₃ equivale 1 mL de EDTA 0,01 M?» y añadir: «Si el EDTA tiene otro factor, multiplica ese valor por el factor.» |
| ¿Cómo se mide la dureza cálcica…? (L171) | L124–125, casi completa | Es la más prescindible. Eliminarla o dejarla en una oración |
| ¿Cuánto dura el buffer amoniacal? (L175) | L133 en parte | Mantener: el plazo de un mes solo aparece aquí |

Si se cambia una respuesta, hay que usar el mismo texto en el JSON-LD `FAQPage`.

## Números para revisar (no modificados)
La aritmética del ejemplo (L103–112), del buffer (L64–68) y del error sin factor (L118) es coherente. Estos puntos pueden chocar con otros posts:
1. **CV de 0,54 % «aceptable» (L110).** El post de NaOH dice que muchos procedimientos aceptan un CV ≤ 0,2 %. Conviene una frase que explique la diferencia.
2. **Gastar «menos de 15 mL» (L72).** El post de NaOH recomienda al menos 20 mL con una bureta de 50 mL. Conviene aclarar el motivo (¿el límite de 5 minutos?) o indicar el volumen de la bureta.
3. **Fórmula de Gran Rosario.** `/home/user/QuimCalc/quimcalc/blog/posts/dureza-agua-gran-rosario.html` (L334) usa N_EDTA × 50.045, con punto decimal. Este borrador usa molaridad × 100,09. El lector que siga el enlace verá dos fórmulas distintas.
4. **«calcón carboxílico» (L124, L173).** El nombre habitual es «ácido calconcarboxílico». Que lo confirme el revisor técnico.

</details>

<details><summary>Revisor SEO</summary>

# Revisión SEO: Borrador_ES__Dureza_del_agua_con_EDTA.md

## Resumen
**Keyword principal:** «dureza del agua con EDTA» (variantes: «determinación de dureza total», «titulación/valoración con EDTA»).

**Veredicto:** conviene un post separado, no fusionarlo. El conversor responde a otra intención (cambiar unidades) y no menciona el EDTA. El choque real es con un apartado del post del Gran Rosario, que hay que recortar.

**Puntos críticos:**
1. Todo el borrador está en voseo.
2. La fórmula aparece recién en el quinto H2.
3. La FAQ repite el cuerpo.
4. No hay imagen apta en el repo.
5. Hay que recortar `#metodo-analisis` en el post del Gran Rosario.

**Límites de esta revisión:**
- No consulté Search Console ni volúmenes de búsqueda. La elección de queries se basa en el contenido del sitio y en `revisiones/ideas-2026-10-16.md` (propuesta 5).
- No abrí enlaces externos (Gumroad).
- Los cálculos los hice a mano; no ejecuté las calculadoras.

## Canibalización

| Página | Qué dice del tema | Riesgo | Qué hacer |
|---|---|---|---|
| `herramientas/dureza-agua.html` | Definición, clasificación USGS, unidades, FAQ sobre total/cálcica/magnésica y temporal/permanente. Nada de EDTA ni de procedimiento | Bajo | Le quedan «calcular/convertir dureza del agua», °fH, °dH y la clasificación. El post no debe llevar tabla de rangos ni de unidades |
| `blog/posts/dureza-agua-gran-rosario.html` | H2 `#metodo-analisis` (líneas 323-337): EDTA, pH 10, NET, viraje y fórmula | **Alto en ese bloque** | Recortar y enlazar (texto abajo). Le queda la query regional |
| `herramientas/calculadora-titulacion.html` | N·V genérico, ejemplo de vinagre. «Ca²⁺» y «CaCO₃» solo en placeholders | Bajo | Solo enlazar |
| `herramientas/calculadora-buffers.html` | Henderson-Hasselbalch; amonio/amoniaco en una regla y en la tabla. Sin receta | Bajo | No explicar la ecuación en el post, solo aplicarla |
| `herramientas/tabla-pka.html` | Bloque «pKa del amoníaco» y rango del buffer amoniacal | Bajo | No apuntar a «pKa amoníaco»; enlazar |
| `herramientas/factor-correccion-estandarizacion.html` | Par EDTA/CaCO₃ incluido, sin procedimiento | Bajo | Enlazar en los dos sentidos |
| `blog/posts/errores-comunes-titulacion.html` | Una frase sobre Fe/Mn y NET (línea 323) | Bajo | Mantener los errores del post específicos del EDTA |
| `blog/posts/como-preparar-tampon-fosfato.html` | Otro tampón, otro pH | Nulo | Nada |

**Diferencia con el precedente:** el post de pKa se fusionó porque explicaba lo mismo que la sección educativa de la calculadora. Aquí reactivos, procedimiento, viraje, blanco y réplicas no están en ninguna herramienta. Aun así, 17 de 23 posts no estaban indexados el 11/12/2026, así que los enlaces entrantes importan desde el primer día.

**Partes del borrador que duplican otra página:**
- Fundamento y viraje: Gran Rosario, líneas 325-327.
- Fórmula: Gran Rosario, líneas 333-337. Allí usa **N** y 50,045; el borrador usa **mol/L** y 100,09. Son equivalentes solo si N = 2 × M. Quien mezcle las dos páginas obtiene el doble o la mitad.
- FAQ «¿Cómo se mide la dureza cálcica por separado?»: se pisa con la FAQ total/cálcica/magnésica de `dureza-agua.html`.
- Clasificación USGS: está en el conversor. Una sola frase en el ejemplo es correcta.

## Slug
**`dureza-agua-edta`** → `https://quimcalc.com/blog/posts/dureza-agua-edta.html`. Sigue el patrón del sitio, no existe y no choca con ningún redirect de `vercel.json`.

## Title y meta

| | Texto | Largo |
|---|---|---|
| Title actual (solo hay H1) | Dureza del agua con EDTA: procedimiento, buffer pH 10 y cálculo | 63 (74 con la marca) |
| **Alternativa A** | Dureza del agua con EDTA: fórmula y 8 pasos \| QuimCalc | **54** |
| Alternativa B | Dureza del agua con EDTA: buffer pH 10 y fórmula \| QuimCalc | **59** |
| Alternativa C | Determinar la dureza del agua con EDTA en 8 pasos \| QuimCalc | **60** |
| Meta actual | No hay. El resumen del H1 podría servir de base, pero es largo | — |
| **Alternativa A** | Con 50 mL de muestra, cada mL de EDTA 0,01 M suma unos 20 mg/L de dureza. Reactivos, buffer pH 10, ejemplo con 3 réplicas y conversor de unidades gratis. | **153** |
| Alternativa B | Aprende a medir la dureza del agua con EDTA: qué reactivos usar, cómo preparar el buffer amoniacal, la fórmula en mg/L de CaCO₃ y los 6 errores típicos. | **152** |
| Alternativa C | Dureza total por titulación con EDTA a pH 10: cómo preparar los reactivos, cuándo parar y un ejemplo de agua de red que da 188 mg/L de CaCO₃. | **141** |

**Recomendación: title A + meta A.** Keyword al principio, un número en el title y un dato útil en la meta, sin repetirse. Todo lo prometido está en el post: 8 pasos, 6 errores, 3 réplicas y atajo de 20 mg/L. Si al editar cambia el número de pasos, cambia el title. Usa el mismo texto en `description`, `og:`, `twitter:` y `posts.json`.

## H1 y jerarquía
**H1:** «Dureza del agua con EDTA: procedimiento, buffer pH 10 y cálculo». Se puede dejar como está; va igual en `headline` y en `title` de `posts.json`. No hay saltos de nivel.

| Nivel | Texto propuesto | id |
|---|---|---|
| H2 | Qué mide la titulación con EDTA | `que-se-mide` |
| H2 | **Fórmula para calcular la dureza total (mg/L de CaCO₃)** (subirla aquí) | `formula` |
| H2 | Reactivos: EDTA 0,01 M, patrón de CaCO₃ e indicador | `reactivos` |
| H3 | Cómo estandarizar el EDTA con CaCO₃ | `estandarizar-edta` |
| H2 | Cómo preparar el buffer (tampón) amoniacal de pH 10 | `buffer-ph-10` |
| H3 | Por qué da pH 10: cuenta rápida | `por-que-ph-10` |
| H2 | Procedimiento: dureza total en 8 pasos | `procedimiento` |
| H2 | Ejemplo resuelto: agua de red con tres réplicas | `ejemplo-resuelto` |
| H3 | Qué pasa si no usas el factor | `sin-factor` |
| H2 | Cómo separar la dureza cálcica y la magnésica | `dureza-calcica` |
| H2 | Errores comunes en la titulación con EDTA (6 H3) | `errores-comunes` |
| H2 | Preguntas frecuentes | `preguntas-frecuentes` |
| H2 | Fuentes consultadas | `fuentes-consultadas` |

Si se sube la fórmula, define ahí el título *B* o deja primero la versión con molaridad. El índice va en el sidebar (`toc-lista`), no en el cuerpo.

## Hallazgos

| # | Prioridad | Área | Problema | Propuesta |
|---|---|---|---|---|
| 1 | Alta | Idioma | Voseo en todo el texto («vas a ver», «Disolvé», «podés», «Hacé», «Si pasás») y un «Prepáralo» suelto en tú. La guía (2.1) lo prohíbe y el tráfico principal es España | Pasar todo a tú, incluidas las cajas finales |
| 2 | Alta | Canibalización | Gran Rosario repite método y fórmula, con otra unidad | Recortar `#metodo-analisis` en el mismo PR |
| 3 | Alta | Fragmento destacado | Primer párrafo de más de 50 palabras y sin fórmula ni número; la fórmula llega en el quinto H2 | Usar la apertura propuesta y subir la fórmula |
| 4 | Alta | FAQ | 4 de 5 preguntas repiten el cuerpo | Sustituir por el bloque de abajo |
| 5 | Alta | Imagen | No hay imagen, y `posts.json` y la tarjeta OG la necesitan | Foto nueva del viraje |
| 6 | Alta | Enlaces entrantes | El post nacería sin enlaces | Ver la tabla de entrantes |
| 7 | Media | Variantes ES | No aparecen «valoración», «disolución» ni «tampón» en el texto | Mencionarlas una vez: «titulando (valorando)», «buffer (tampón)», «solución (disolución)» |
| 8 | Media | Coherencia con el conversor | El ejemplo redondea a 188 y da 10,6 °dH. Con 188 el conversor da unos 10,53; con 188,4 da 10,56 | Escribir: «introduce 188,4 (sin redondear)» |
| 9 | Media | Coherencia con la calculadora de factor | Con 10,00 mL de patrón la masa es 0,0100 g. La herramienta calcula bien, pero avisa de masa < 0,1 g y, si el gasto neto baja de 10 mL, también del volumen | Añadir: «elige el par EDTA con carbonato de calcio e introduce 0,0100 g como masa; los avisos de masa o volumen bajos son esperables con esta alícuota» |
| 10 | Media | Coherencia entre posts | CV de 0,54 % «aceptable», pero `errores-comunes-titulacion.html` (línea 358) pide menos de 0,5 % en rutina | Decidir un criterio único; lo resuelve el revisor técnico |
| 11 | Media | Tabla de indicadores | Solo trae indicadores ácido-base; el NET no está. El ancla «Tabla de indicadores» engaña | Moverlo al rojo de metilo del patrón de CaCO₃, que sí está |
| 12 | Media | Planilla | La caja manual duplicaría el bloque que genera `build_planillas.py` | No pegarla en el HTML; usar el script |
| 13 | Media | E-E-A-T | Fuentes sin edición ni año, USGS sin URL, ninguna observación propia | Ver la sección E-E-A-T |
| 14 | Baja | Coherencia | EDTA: 3,723 g en el texto, pero 372,24 × 0,01 = 3,7224 g. La calculadora de sólidos trae 99,5 % de pureza por defecto | Poner 3,722 g o «unos 3,72 g» e indicar la pureza del frasco |
| 15 | Baja | Coherencia | CaCO₃ secado a 105 °C; la tabla de patrones del sitio dice 110 °C, 1-2 h | Unificar o citar el método |
| 16 | Baja | Rutas | Rutas absolutas desde la raíz | Pasar a `../../herramientas/…` y `<slug>.html` |

## Enlaces internos

### Existentes en el borrador: todos los destinos existen

| Destino | Veredicto | Ancla propuesta |
|---|---|---|
| `dureza-agua.html` (fundamento + CTA) | Correcto, 2 usos | «pásalo a °fH, °dH o mEq/L con el conversor de dureza del agua» |
| `estandarizacion-naoh-factor-correccion.html` | Correcto | «igual que al estandarizar NaOH con biftalato» |
| `factor-correccion-estandarizacion.html` | Correcto, incluye EDTA/CaCO₃ | «calcula el factor del EDTA con CaCO₃» |
| `tabla-pka.html` | Mejorable | «pKa del amoníaco (9,25 a 25 °C)» → `tabla-pka.html#amonio` |
| `calculadora-buffers.html` | Correcto; pide concentraciones, no masas | «calcula el pH con otra proporción NH₃/NH₄Cl» |
| `estadistica-laboratorio.html` | Correcto, calcula media, s y CV | «calcula la media y el CV de tus réplicas» |
| `dureza-agua-gran-rosario.html` | Correcto | «valores de dureza del agua en el Gran Rosario» |
| `errores-comunes-titulacion.html` | Correcto | «los 5 errores más comunes en titulaciones» |
| `como-preparar-soluciones-estandar-correctamente.html` | Solo está en el pie | Subirlo al patrón: «cómo secar el CaCO₃ y otros patrones primarios» → `#patrones-primarios` |
| `tabla-indicadores.html` | Ver hallazgo 11 | «rojo de metilo» |
| `descargas.html`, `sobre-el-proyecto.html#sobre-mi`, `blog/index.html` | Correctos | — |

«También te puede interesar» va en el sidebar, no al final del cuerpo.

### Faltante
- «calcula la masa de EDTA según la pureza del frasco» → `../../herramientas/solucion-desde-solido.html`, en Reactivos.
- No recomiendo enlazar `calculadora-titulacion.html` en la fórmula: trabaja en N y no devuelve mg/L de CaCO₃. Basta el sidebar.

### Caja final del conversor
**Lo que promete es cierto.** `js/dureza-agua.js` convierte entre 8 unidades (mg/L, ppm, mmol/L, mEq/L, °fH, °dH, °e, gpg) con un botón y muestra la clasificación (blanda, moderadamente dura, dura, muy dura). Falta aclarar que **no calcula la dureza a partir de los mL de EDTA**. Texto propuesto:

> **Convierte el resultado a cualquier unidad.** Introduce los mg/L de CaCO₃ que obtuviste y verás su equivalente en °fH, °dH, mEq/L, gpg y otras unidades, con la clasificación del agua. Gratis y sin registro.
> Botón: **Convertir la dureza del agua →**

Idea aparte: un modo «desde la titulación» (V, blanco, M, V muestra) en el conversor haría que el CTA resolviera justo lo que busca este lector.

### Planilla
**Encaja.** `descargas.html` dice que calcula por M, N, % m/v, g/L o mg/L y el factor con hasta 3 réplicas; URL y precio coinciden con el script. No pude comprobar que el EDTA esté en su lista de reactivos. Añadir en `PAGINAS` de `scripts/build_planillas.py`:

`'blog/posts/dureza-agua-edta.html': 'preparacion-de-soluciones',`

El script inserta su propio texto después de `div.cta-herramienta`, que tiene que existir.

### Enlaces entrantes

| Prioridad | Archivo y lugar | Texto exacto |
|---|---|---|
| Alta | `herramientas/dureza-agua.html`, tras el segundo párrafo de «¿Qué es la dureza del agua?» (línea 255) | `<p>Si todavía no tienes el resultado, sigue la guía para <a href="../blog/posts/dureza-agua-edta.html">medir la dureza del agua con EDTA</a>: reactivos, procedimiento y fórmula.</p>` |
| Alta | `herramientas/dureza-agua.html`, primer ítem de «Para profundizar» (línea 295) | `<li><a href="../blog/posts/dureza-agua-edta.html">Dureza del agua con EDTA</a>: procedimiento en 8 pasos, buffer de pH 10 y ejemplo con tres réplicas.</li>` |
| Alta | `blog/posts/dureza-agua-gran-rosario.html`, `#metodo-analisis`: reemplaza las líneas 325-337 | `<p>El método de referencia más usado es la <strong>titulación con EDTA</strong> (método APHA 2340 C), a pH 10 y con negro de eriocromo T como indicador. Los reactivos, el procedimiento, la fórmula y un ejemplo resuelto están en la guía para <a href="dureza-agua-edta.html">medir la dureza del agua con EDTA</a>.</p>` |
| Alta | `herramientas/factor-correccion-estandarizacion.html`, «Para profundizar» (línea 372) | `<li><a href="../blog/posts/dureza-agua-edta.html">Dureza del agua con EDTA</a>: cómo estandarizar el EDTA con CaCO₃ y usar el factor en el cálculo.</li>` |
| Media | `blog/posts/errores-comunes-titulacion.html`, línea 323 | Enlazar: «En <a href="dureza-agua-edta.html">titulaciones de dureza del agua con EDTA</a>, por ejemplo, …» |
| Media | `herramientas/calculadora-titulacion.html`, «Para profundizar» (línea 391) | `<li><a href="../blog/posts/dureza-agua-edta.html">Dureza del agua con EDTA</a>: una titulación complejométrica resuelta paso a paso.</li>` |
| Media | `herramientas/tabla-indicadores.html`, «Para profundizar» (línea 418) | `<li><a href="../blog/posts/dureza-agua-edta.html">Negro de eriocromo T en la dureza del agua</a>: un indicador de iones metálicos, no ácido-base, que vira de rojo vino a azul a pH 10.</li>` |
| Media | `herramientas/tabla-pka.html`, bloque del amoníaco (línea 161), antes de «Ver en la tabla» | `Receta: <a href="../blog/posts/dureza-agua-edta.html#buffer-ph-10">buffer amoniacal de pH 10</a>.` |
| Media | `herramientas/calculadora-buffers.html`, «Para profundizar» (línea 527) | `<li><a href="../blog/posts/dureza-agua-edta.html#buffer-ph-10">Buffer amoniacal de pH 10</a>: receta y comprobación con Henderson-Hasselbalch.</li>` |
| Baja | `blog/posts/como-preparar-soluciones-estandar-correctamente.html`, fila CaCO₃ (línea 303) | `<td><a href="dureza-agua-edta.html#estandarizar-edta">EDTA</a></td>` |
| Baja | `blog/posts/que-son-las-ppm-y-como-convertirlas.html`, línea 284 | Enlazar «la dureza total» |

Notas sobre estos cambios:
- El recorte del Gran Rosario elimina su enlace a `calculadora-normalidad.html`. Actualiza también su `dateModified`.
- `tabla-indicadores` y `tabla-pka` figuran entre las herramientas más usadas (`MAS_USADAS` en `sync_indexes.py`), así que son buenos puntos de entrada.

## FAQ propuesta
Sustituye a las cinco actuales. Solo se conserva la duración del buffer. No hay cifras nuevas, pero **el azul inicial, el agua muy blanda, la calmagita y la relación N/M son contenido que no está en el borrador: debe validarlo el revisor técnico.**

**¿Cuánto dura el buffer amoniacal de pH 10?**
Bien tapado, alrededor de un mes. El amoníaco se evapora cada vez que abres el frasco y el pH baja, así que conviene preparar poca cantidad y anotar la fecha. Descártalo cuando 1 a 2 mL ya no lleven la muestra a pH 10,0 ± 0,1.

**¿Por qué la muestra queda azul antes de agregar el EDTA?**
Porque casi no hay calcio ni magnesio libres que formen el complejo rojo con el indicador. Es lo normal en agua destilada o ablandada. Si esperabas dureza, comprueba que agregaste el buffer y que el pH es 10,0 ± 0,1, y repite la titulación con un volumen de muestra mayor.

**¿Cómo se mide la dureza de un agua muy blanda?**
Con un volumen de muestra mayor, para gastar un volumen de EDTA que la bureta pueda leer con buena precisión. Aumenta el buffer y el indicador en la misma proporción, verifica que el pH siga en 10,0 ± 0,1 y resta siempre el blanco: con gastos pequeños, su peso en el resultado es mucho mayor.

**¿Qué indicador se puede usar en lugar del negro de eriocromo T?**
La calmagita. También trabaja a pH 10, vira de rojo a azul y en solución es más estable que el negro de eriocromo T. La murexida y el calcón carboxílico no lo reemplazan: se usan a pH 12 a 13 y dan solo la dureza cálcica, no la total.

**¿Se puede calcular la dureza con la normalidad del EDTA?**
Sí, pero no en la misma fórmula. En los métodos que usan normalidad se cuentan dos equivalentes por mol, así que la normalidad del EDTA es el doble de su molaridad. Si pones N donde la fórmula pide mol/L, la dureza sale el doble de la real. Convierte antes el valor a molaridad.

**Qué hacer con las cuatro que salen:**
- «Por qué pH 10»: pasa a abrir la sección del buffer.
- «Para qué la sal MgEDTA»: va justo después de la receta. Hoy el cuerpo la pide sin explicar por qué no altera el resultado.
- «Cuánto EDTA equivale a 1 mg»: ya está en el atajo de la fórmula.
- «Dureza cálcica»: ya tiene su H2.

## Datos estructurados, canonical y OG
- **Article:** copiar el patrón de `como-preparar-tampon-fosfato.html` (autor con `@id`, `publisher` con logo, `mainEntityOfPage`, `inLanguage: es`). `headline` = H1, `image` = `.webp`, `datePublished` = `dateModified` = fecha real de publicación.
- **FAQPage:** las cinco preguntas, con texto idéntico al visible. Google ya no suele mostrar el resultado enriquecido de FAQ en sitios de este tipo; no esperes CTR extra por eso.
- **BreadcrumbList:** Inicio (`https://quimcalc.com/`) › Blog (`https://quimcalc.com/blog/index.html`) › «Dureza del agua con EDTA».
- **HowTo:** no lo recomiendo. El procedimiento es real, pero Google retiró ese resultado enriquecido.
- **Canonical y `og:url`:** la URL del slug. `og:type` = `article`, `og:site_name`, `og:locale` = `es_ES`, `twitter:card` = `summary_large_image`. Sin hreflang, `og:locale:alternate` ni enlace EN, porque no hay versión inglesa.
- **og:image:** la genera `node scripts/build_og_images.mjs dureza-agua-edta`.

**Categoría:** «Análisis volumétrico», `#D97706`. Describe mejor el método y lo separa del post del Gran Rosario («Agua y medio ambiente»).

Entrada para `data/posts.json` (ajusta fecha y minutos):
```json
{
  "slug": "dureza-agua-edta",
  "title": "Dureza del agua con EDTA: procedimiento, buffer pH 10 y cálculo",
  "description": "Con 50 mL de muestra, cada mL de EDTA 0,01 M suma unos 20 mg/L de dureza. Reactivos, buffer pH 10, ejemplo con 3 réplicas y conversor de unidades gratis.",
  "category": "Análisis volumétrico",
  "category_color": "#D97706",
  "date": "Enero 2027",
  "date_sort": "2027-01-DD",
  "minutes": 8,
  "image": "img/dureza-agua-edta.webp",
  "image_alt": "…",
  "og_highlight": { "valor": "1 mL ≈ 20 mg/L", "texto": "EDTA 0,01 M, 50 mL de muestra" }
}
```

### Imagen
**No hay ninguna sin uso que sea apta.** Revisé las nueve sin uso en `quimcalc/blog/posts/img/`:
- `calculo-karl-fischer-humedad-factor`: titulador Karl Fischer.
- `incertidumbre-para-no-estadisticos` y `concentracion-porcentual-pp-pv-vv`: balanzas.
- `como-calcular-el-ph` y `pka-buffers`: pHmetro. `pka-buffers.webp` serviría como mucho de apoyo en la sección del buffer.
- `post-molaridad`: matraz aforado.
- `que-es-el-limite-de-deteccion` y `como-construir-curva-de-calibracion`: cubetas.
- `diluciones-seriadas-como-calcularlas`: tubos violetas y placas de cultivo.

`titulacion.webp` muestra una bureta, pero la usa `errores-comunes-titulacion` y no tiene color.

**Recomendación:** foto propia del viraje, unos 1536 × 864, `.webp`, con `width`/`height` y `loading="eager"`. Alt, si la foto muestra eso: «Dos matraces Erlenmeyer junto a una bureta: a la izquierda, la muestra de agua en rojo vino antes del punto final; a la derecha, en azul al terminar la titulación con EDTA».

## Fragmento destacado
Apertura propuesta (49 palabras, solo con datos del borrador):

> La **dureza total del agua** se determina titulando (valorando) la muestra con **EDTA 0,01 M** a pH 10, con negro de eriocromo T como indicador, hasta que pasa de rojo vino a azul. Con 50 mL de muestra, cada mL de EDTA equivale a unos 20 mg/L de CaCO₃.

- Justo después, la fórmula con molaridad en `div.post-formula`.
- «Método normalizado (Standard Methods 2340 C)» pasa al segundo párrafo.
- Los 8 pasos en `<ol>`, cada uno con la acción en negrita (ya está así).
- La tabla de réplicas en `tabla-referencia` con `<th scope="col">`.

## E-E-A-T
- **Fuentes:** unificar con los otros posts: Harris (2016), 9.ª ed.; Skoog et al. (2014), 9.ª ed. Añadir la edición de Standard Methods que se consultó de verdad y la URL del USGS.
- **Normas de otros países:** el borrador solo cita APHA. Para España y México convendría nombrar equivalentes; los candidatos son ISO 6059 y NMX-AA-072-SCFI. **Los cito de memoria: hay que verificar número y vigencia antes de publicarlos.**
- **Experiencia propia:** una o dos observaciones reales del autor (cómo reconoce el viraje, qué falla más). Tiene que aportarlas Sebastián, no inventarlas.
- **Datos del ejemplo:** aclarar si son reales o ilustrativos.
- **Seguridad:** la advertencia del amoníaco está. Falta una frase para HCl, NaOH y el sulfuro de sodio; que la redacte el revisor técnico.

## Orden sugerido
1. Pasar a tuteo y resolver con el revisor técnico los hallazgos 8, 9, 10, 14 y 15 y la FAQ.
2. Conseguir la foto.
3. Crear el HTML y la entrada en `posts.json`.
4. En el mismo PR: recorte del Gran Rosario y enlaces entrantes de prioridad alta.
5. Ejecutar `build_planillas.py --write`, `build_og_images.mjs dureza-agua-edta`, `sync_indexes.py` y `chequeo_publicacion.py`.
6. Pedir la indexación en Search Console.

No edité ningún archivo.

</details>
