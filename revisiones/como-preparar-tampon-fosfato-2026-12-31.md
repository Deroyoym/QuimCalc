# Revisión editorial — como-preparar-tampon-fosfato — 2026-12-31

Artículo: borrador Markdown «Borrador blog QuimCalc: cómo preparar un tampón fosfato» · URL prevista: https://quimcalc.com/blog/posts/como-preparar-tampon-fosfato.html

## Resumen
| Área | Críticos | Altos / imprecisos | Menores / sugerencias |
|---|---|---|---|
| Técnica | 2 (+1 prioritario) | 13 | 5 |
| Estilo | 0 | 22 filas de voseo (30 formas) + 4 regionalismos | 20 + restos de conversión |
| SEO | 6 (prioridad alta) | 4 (media) | 1 (baja) |

La aritmética del ejemplo es correcta, pero usa el pKa₂ tabulado (7,20) y el propio artículo reconoce que a 0,1 M el aparente es 6,8–6,9. Por eso **la receta «a pH 7,4» da en realidad pH ≈ 7,0**. Conviene publicarlo como post separado de la calculadora, siempre que sea una receta y no repita la teoría que ya está en la herramienta.

## 1. Críticos (corregir antes de cualquier otra cosa)
1. 🔢 **La receta no da el pH que promete — decisión del editor** (técnico 3 y Ejemplo 4; SEO 2). Con 5,34 g + 8,70 g el pH sale 7,0–7,1. Llegar a 7,40 exige unos 15–19 mL de NaOH 1 M por litro (cientos de gotas), y nunca HCl. El texto dice «ajustalo… de a gotas».
   - **Opción a (recomendada): calcular con el pKa₂ aparente, 6,80.** Da 2,77 g de NaH₂PO₄·H₂O + 11,35 g de Na₂HPO₄ anhidro para 1 L, y solo queda un ajuste fino. Se explica por qué no se usa 7,20.
   - **Opción b: dejar 5,34 g + 8,70 g como «punto de partida»** y avisar que hacen falta 15–19 mL de NaOH 1 M.
   - Contraste hecho al unir los informes (proporción ácido/base para pH 7,4 y 0,1 M, a 25 °C):

     | Fuente | NaH₂PO₄ | Na₂HPO₄ | Cómo se obtuvo |
     |---|---|---|---|
     | Borrador (pKa 7,20) | 38,7 % | 61,3 % | cálculo ideal |
     | Davies autoconsistente | 20,2 % | 79,8 % | recalculado: pKa aparente 6,804 |
     | Tabla de Sigma-Aldrich | 19 % | 81 % | resultado del buscador (9,5 y 40,5 mL de soluciones 0,2 M, a 100 mL); la página no se pudo abrir |
     | Fosfato de potasio 0,1 M (UTEP y PMC) | 19,8 % | 80,2 % | resultado del buscador; es la sal de potasio |
     | Tablas con pKa 6,865 | 22,6 % | 77,4 % | citado de memoria por el revisor técnico; no confirmado |

     La opción a (20,1 / 79,9) queda dentro de ese rango.
2. 🔢 **La corrección de las soluciones madre no funciona** (técnico 2). Partiendo de 38,7 + 61,3 mL, «un poco más» de la básica son en realidad 61–93 mL más. Mezcla realista para 100 mL: 20 mL + 80 mL.
3. **El texto del CTA es falso** (técnico 1; SEO 5). Dice que la calculadora da «la relación base/ácido y las concentraciones»; en ese modo solo da la relación (comprobado en `buffers.js`). Y la de masa molar da g/mol, no gramos: para eso está «solución desde sólido».
4. **Canibalización con la calculadora de buffers** (SEO 1). Un post anterior sobre pKa y buffers ya se fusionó ahí. Este puede ir separado porque la herramienta no tiene ninguna receta de fosfato (su ejemplo es acetato a pH 5,0), pero hay que:
   - quitar «Henderson-Hasselbalch» de title, H1 y H2, y el H2 de la ecuación;
   - reducir «Qué es un tampón» a 2–3 frases y quitar la FAQ «¿Buffer, tampón…?», que ya está en la herramienta;
   - si a las 6–8 semanas no se indexa, llevar la receta a la herramienta con un 301.
5. **Title de 78 caracteres** (89 con la marca). Alternativas:
   - A «Cómo preparar un tampón fosfato (buffer) pH 7,4 | QuimCalc» (58, recomendada);
   - B «Tampón fosfato pH 7,4 (buffer): cómo prepararlo | QuimCalc» (58);
   - C «Buffer fosfato (tampón) pH 7,4: receta en gramos | QuimCalc» (59).
6. **La página de la calculadora contradice al post** (nota del borrador; técnico; SEO 4). La nota para Sebastián es correcta, pero hay **dos** frases que cambiar, no una: «0.05 a 0.1 unidades» y «si la corrección es mayor a 0.2 unidades, conviene revisar… el electrodo». Están en la página ES y también en la EN.
7. **Sin respuesta directa al principio ni enlaces en los primeros H2**; los tres enlaces están al final y con URL absoluta (SEO 6).

## 2. Importantes
**Técnica** (detalle y redacciones en el anexo)
- 🔢 NaOH por mol de H₃PO₄: «un poco más de 1,5» → alrededor de 1,8 a 0,1 M (1,6 ideal).
- 🔢 Rango útil: 6,2–8,2 sale del pKa tabulado; a 0,1 M baja unas 0,3–0,4 unidades.
- Patrones del pHmetro para pH 7,4: 7,00 y 10,00. El par 4,00/7,00 no abarca 7,4.
- 🔢 «Hasta en un 60 %»: es la caída de una sola sal; el fosfato total baja 37 %.
- Otros sistemas: decir cuál va de cada lado. El acetato (3,8–5,8) no llega a 6,2.
- Cristalización en frío: ocurre bastante por debajo de 0,5 M, y la que cristaliza es la disódica. ⚠️ El umbral «0,2 M» del revisor no está confirmado: el buscador dio datos de solubilidad contradictorios. Mejor escribirlo sin número.
- Fosfato de potasio: «funcionan igual» → muy similar; evitarlo con SDS o perclorato.
- Procedimiento: faltan enjuagar el vaso, aforar a temperatura ambiente, homogeneizar y volver a medir.
- H₃PO₄ + NaOH: falta la advertencia de seguridad.
- PBS: ≈ 10 mM de fosfato, 137 mM NaCl y 2,7 mM KCl.

**Estilo**
- Voseo en todo el cuerpo (30 formas) → tú.
- «pHímetro» → «pHmetro», como en el resto del sitio; «heladera» → «nevera o refrigerador»; «se arma» → «se prepara»; «corren el resultado» → «desvían».
- Reescribir el párrafo del pH medido (propuesta en el anexo).

**SEO**
- Meta: A recomendada (150), sin gramos, así que sirve con las dos opciones del punto 1. B y C en el anexo.
- Tabla de sales por hidrato en el primer H2; tabla de volúmenes por pH para las soluciones madre.
- Imagen: `pka-buffers.webp`, sin uso desde la fusión, renombrada.
- Enlaces en el cuerpo (7) y entrantes (8 páginas) en el anexo.

## 3. Menores y sugerencias
- Técnicas: estados de agregación (ac); más hidratos (NaH₂PO₄·2H₂O y Na₂HPO₄·7H₂O); aviso de precipitación con Ca²⁺ y Mg²⁺; efecto práctico de la temperatura; «una de las más usadas»; cifras significativas.
- Estilo: resto de la tabla de la sección 5; definir pKa, fuerza iónica e isotónico; fuentes como lista, que el autor debe confirmar.
- LinkedIn: «casi se triplica» → 2,5 veces; «#química analítica» se corta en el espacio.
- Fuera del artículo, en la calculadora de buffers (ES y EN): «pH objetivo 9.2 – 11.2 → borato (pKa = 9.24)» debería ser 8.2 – 10.2.

## 4. Ejemplos recalculados


### Ejemplo 1: 1 L, 0,1 M, pH 7,4 (líneas 51–65)
```python
r=10**(7.4-7.20); HA=.1/(1+r); A=.1-HA
HA*137.991, A*141.958
```
| Magnitud | Artículo | Recalculado |
|---|---|---|
| r | 1,585 | 1,58489 |
| [HA] / [A⁻] | 0,0387 / 0,0613 mol/L | 0,038686 / 0,061314 |
| NaH₂PO₄·H₂O | 5,34 g | 5,338 g |
| Na₂HPO₄ anhidro | 8,70 g | 8,704 g |

Veredicto: ✅ correcto como cálculo ideal con pKa 7,20.

### Ejemplo 2: masas con hidratos (línea 74)
- ·2H₂O: 0,061314 × 177,988 = 10,913 g (artículo: 10,91) ✅
- ·12H₂O: 0,061314 × 358,138 = 21,959 g (artículo: 21,96) ✅. Con el 0,0613 impreso da 21,95; es solo redondeo intermedio.

**Masas molares con `masas-atomicas.js`:**

| Sal | Calculada | Artículo |
|---|---|---|
| NaH₂PO₄·H₂O | 137,991 | 137,99 ✅ |
| Na₂HPO₄ | 141,958 | 141,96 ✅ |
| Na₂HPO₄·2H₂O | 177,988 | 177,99 ✅ |
| Na₂HPO₄·12H₂O | 358,138 | 358,14 ✅ |

### Ejemplo 3: mezcla de soluciones madre, 100 mL (líneas 78–83)
- 38,69 y 61,31 mL: ✅ la aritmética con pKa 7,20.
- ❌ La corrección propuesta («un poco más de la solución ácida o de la básica») no funciona. Partiendo de 38,7 mL de ácida:

| pKa aparente | Básica total necesaria | Básica extra | Volumen final |
|---|---|---|---|
| 6,80 | 154 mL | +93 mL | 193 mL |
| 6,865 | 133 mL | +71 mL | 171 mL |
| 6,90 | 122 mL | +61 mL | 161 mL |

- **Mezcla realista para 100 mL a pH 7,4:** 20–24 mL de NaH₂PO₄ y 76–80 mL de Na₂HPO₄. Las tablas publicadas dan 22,6 / 77,4 (†), que equivale a un pKa aparente de 6,865.

### Ejemplo 4: pKa₂ aparente y pH medido (línea 87)
```python
I = .5*(HA + 4*A + HA + 2*A)      # = [HA] + 3[A] = 0,2226 mol/L
f = sqrt(I)/(1+sqrt(I)) - 0.3*I   # Davies, A = 0,509
pKa_ap = 7.20 - 3*0.509*f
```
| Método | pKa₂ aparente | pH del ejemplo |
|---|---|---|
| Davies (0,3·I) | 6,81 | 7,01 |
| Davies (0,2·I) | 6,78 | 6,98 |
| Debye-Hückel extendida (Kielland) | 6,75 | 6,95 |
| Patrón NIST 7,413 (†), I = 0,1 | 6,87 | n/a |

- **Validez:** Davies se usa hasta I ≈ 0,5 mol/L, con incertidumbre creciente por encima de 0,1. No incluye el par iónico NaHPO₄⁻, que baja algo más el valor. Debye-Hückel extendida solo es fiable hasta I ≈ 0,1, así que aquí es orientativa.
- Veredicto: ✅ «6,8–6,9» y «7,0–7,1» son correctos. El corrimiento es de 0,3–0,4 unidades.

**NaOH para llevar el ejemplo de ~7,0 a 7,40:**

| pKa aparente | NaOH | NaOH 1 M | NaOH 0,1 M |
|---|---|---|---|
| 6,80 | 18,6 mmol | 18,6 mL | 186 mL |
| 6,865 | 16,1 mmol | 16,1 mL | 161 mL |
| 6,90 | 14,7 mmol | 14,7 mL | 147 mL |

- Con gotas de 0,05 mL son unas 290–370 gotas de NaOH 1 M.
- Con NaOH 0,1 M, los 800 mL iniciales quedan en 950–990 mL: casi no hay margen para los enjuagues.
- **Concentración final:** si se ajusta antes de aforar, el fosfato total sigue siendo 0,1 M. El Na⁺ sube de 161 a 176–180 mmol/L.
- Ajustar a 800 mL y aforar a 1 L mueve el pH solo ~+0,01 (Davies).

**Masas que dan ~7,4 casi sin ajuste (1 L):**

| pKa aparente | NaH₂PO₄·H₂O | Na₂HPO₄ anhidro |
|---|---|---|
| 6,80 | 2,77 g | 11,35 g |
| 6,865 | 3,12 g | 10,99 g |

### Ejemplo 5: NaOH por mol de H₃PO₄ (línea 110)
```python
1 + r/(1+r)   # pKa 7,20 -> 1,61 ; pKa 6,90 -> 1,76 ; pKa 6,80 -> 1,80
```
Veredicto: ❌ «un poco más de 1,5» queda corto incluso en el caso ideal (1,61). A 0,1 M son ~1,8.

### Ejemplo 6: efecto del hidrato (líneas 97 y 138)
- Pesar ·12H₂O como si fuera anhidro: la base baja 60,4 %, el **fosfato total baja 37 %** y el pH calculado baja 0,40.
- Error inverso (pesar anhidro con la masa del ·12H₂O): la base sube 152 % y el total 93 %.
- 358,14 / 141,96 = **2,52**, no «casi el triple».

Veredicto: ⚠️ hay que precisar ambos textos.


## 5. Tabla de correcciones de estilo

«L» es la línea del borrador. Cuando una frase tiene varios problemas, la corrección ya los incluye todos: se aplica tal cual.

#### Voseo
| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 1 | Voseo | L42 | Y si querés una concentración total C (la suma de las dos formas del fosfato): | Y si quieres una concentración total C (la suma de las dos formas del fosfato), calcula cada una así: | querés → quieres. Además, la frase quedaba sin oración principal |
| 2 | Voseo | L69 | Disolvé las dos sales en unos 800 mL | Disuelve las dos sales en unos 800 mL | Disolvé → Disuelve |
| 3 | Voseo (2) | L70 | Medí el pH con un pHímetro calibrado y ajustalo a 7,40 con NaOH o HCl diluidos, agregando de a gotas. | Mide el pH con un pHmetro calibrado y ajústalo a 7,40 con NaOH o HCl diluidos, gota a gota. | Medí → Mide; ajustalo → ajústalo. «De a gotas» es regional |
| 4 | Voseo (2) | L71 | Trasvasá a un matraz aforado de 1 L y enrasá con agua. | Trasvasa la solución a un matraz aforado (o volumétrico) de 1 L y llévala a volumen (enrásala) con agua. | Trasvasá → Trasvasa; enrasá → llévala a volumen. Primera mención con ambos términos |
| 5 | Voseo | L72 | Rotulá con nombre, concentración, pH, fecha y quien lo preparó. | Rotula el frasco con el nombre del tampón, la concentración, el pH, la fecha y el nombre de quien lo preparó. | Rotulá → Rotula. Faltaba el objeto y la enumeración no era paralela |
| 6 | Voseo | L74 | **Si tu sal es otra forma hidratada**, recalculá con su masa molar. | **Si tu sal es otra forma hidratada**, recalcula la masa con su masa molar. | recalculá → recalcula |
| 7 | Voseo | L74 | con Na₂HPO₄·2H₂O (177,99 g/mol) necesitás 10,91 g | con Na₂HPO₄·2H₂O (177,99 g/mol) necesitas 10,91 g | necesitás → necesitas |
| 8 | Voseo | L74 | Revisá siempre la etiqueta del frasco. | Revisa siempre la etiqueta del frasco. | Revisá → Revisa |
| 9 | Voseo | L78 | Si preparás tampón seguido, es más práctico | Si preparas tampón a menudo, es más práctico | preparás → preparas. «Seguido» con el sentido de «a menudo» no se usa en España |
| 10 | Voseo (2) | L83 | Después medí el pH y corregí agregando un poco más | Después mide el pH y corrígelo agregando un poco más | medí → mide; corregí → corrígelo |
| 11 | Voseo | L91 | Ajustá el pH a la temperatura de uso. | Ajusta el pH a la temperatura de uso. | Ajustá → Ajusta |
| 12 | Voseo | L99 | Si después agregás NaOH o HCl, el volumen final | Si después agregas NaOH o HCl, el volumen final | agregás → agregas |
| 13 | Voseo (2) | L100 | Es fácil pasarse; usá soluciones diluidas (por ejemplo 1 M) y agregá de a poco. | Es fácil pasarse; usa soluciones diluidas (por ejemplo, 1 M) y agrégalas poco a poco. | usá → usa; agregá → agrégalas. «De a poco» es regional; coma tras «por ejemplo» |
| 14 | Voseo | L102 | el fosfato regula poco; elegí otro sistema (acetato, TRIS, borato). | el fosfato regula poco; elige otro sistema (acetato, TRIS o borato). | elegí → elige |
| 15 | Voseo (2) | L110 | Partís de H₃PO₄ y agregás NaOH hasta llegar al pH deseado midiendo con el pHímetro. | Partes de H₃PO₄ y agregas NaOH hasta llegar al pH deseado, midiendo con el pHmetro. | Partís → Partes; agregás → agregas. Coma ante el gerundio |
| 16 | Voseo | L110 | Para pH 7,4 necesitás un poco más de 1,5 mol | Para pH 7,4 necesitas un poco más de 1,5 mol | necesitás → necesitas |
| 17 | Voseo | L110 | Es útil cuando no tenés las sales | Es útil cuando no tienes las sales | tenés → tienes |
| 18 | Voseo | L119 | Si ves turbidez, descartalo. | Si ves turbidez, deséchalo. | descartalo → descártalo. «Desechar» es más claro para un líquido |
| 19 | Voseo (2) | L122 | Entibialo y agitá hasta que se disuelva antes de usarlo. | Antes de usarlo, caliéntalo ligeramente y agita hasta que los cristales se disuelvan. | Entibialo → caliéntalo ligeramente («entibiar» se usa poco en España); agitá → agita. Se disuelven los cristales, no el tampón |
| 20 | Voseo | L124 (H2) | Calculalo en segundos con QuimCalc | Calcúlalo en segundos con QuimCalc | Calculalo → Calcúlalo |
| 21 | Voseo (2) | L126 | En lugar de hacer las cuentas a mano, usá la [calculadora de buffers de QuimCalc](…): ingresás el pKa y el pH objetivo | En lugar de hacer las cuentas a mano, usa la [calculadora de buffers de QuimCalc](…): introduces el pKa y el pH objetivo | usá → usa; ingresás → introduces (el verbo del CTA del post de NaOH) |
| 22 | Voseo (2) | L126 | usá la calculadora de [masa molar](…), y si querés revisar los pKa de otros sistemas, la [tabla de pKa](…) | usa la calculadora de [masa molar](…) y, si quieres revisar los pKa de otros sistemas, la [tabla de pKa](…) | usá → usa; querés → quieres. El inciso condicional va entre comas |

#### Resto de correcciones
| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 23 | Claridad (opcional) | L17 | En este artículo vas a ver cómo calcular | En este artículo verás cómo calcular | Más breve e igual al post de NaOH («En esta guía verás») |
| 24 | Claridad | L21 | Un tampón (también llamado buffer, solución o disolución reguladora) es | Un tampón (también llamado buffer, solución reguladora o amortiguadora, o disolución reguladora en España) es | «Solución» suelta parece un sinónimo de tampón. Reúne aquí todas las variantes |
| 25 | Regionalismo | L27 | Por eso el tampón fosfato se arma con dos sales: | Por eso el tampón fosfato se prepara con dos sales: | «Armar» en este sentido es rioplatense |
| 26 | Claridad | L32 | Un tampón funciona bien dentro de ±1 unidad de pH alrededor de su pKa. Para el fosfato, eso es aproximadamente pH 6,2 a 8,2. | Un tampón funciona bien en un intervalo de ±1 unidad de pH alrededor de su pKa. En el caso del fosfato, aproximadamente entre pH 6,2 y 8,2. | «Dentro de… alrededor de» es redundante; «entre… y» |
| 27 | Puntuación | L38 | Para preparar un tampón conviene despejar | Para preparar un tampón, conviene despejar | Coma tras la subordinada final antepuesta |
| 28 | Terminología | L47 | la masa de cada sal sale de m = concentración × volumen × masa molar. | la masa de cada sal se calcula con m = c × V × M, donde c es la concentración de esa forma (mol/L), V el volumen (L) y M la masa molar (g/mol). | «Sale de» es coloquial. L51 usa V y M sin haberlos definido. La c minúscula evita confundirla con la C total |
| 29 | Formato | L51 | C = 0,1 mol/L; V = 1,000 L | C = 0,1 mol/L; V = 1 L (o 1,00 L) | En México y Perú, donde se usa punto decimal, «1,000 L» puede leerse como mil litros |
| 30 | Terminología | L70, 89, 101, 110 | pHímetro (× 4) | pHmetro | Es la forma del resto del sitio. Las filas 3, 15 y 36 ya la incluyen; queda L89: «siempre se hace con el pHmetro» |
| 31 | Claridad | L78 | Con la misma relación del ejemplo, para 100 mL de tampón 0,1 M a pH 7,4: | Con la misma relación del ejemplo, para 100 mL de tampón 0,1 M a pH 7,4 se necesitan: | Falta el verbo |
| 32 | Claridad | L87 | Todo el párrafo «Henderson-Hasselbalch usa concentraciones, pero el pH real…» | Ver la reescritura al final | Frase de 37 palabras; «pesa bastante» es ambiguo en un texto sobre pesadas; «actividades» sin definir |
| 33 | Claridad | L92 | agregar NaCl o KCl (como en el PBS) cambia | agregar NaCl o KCl, como en el PBS (tampón fosfato salino), cambia | La sigla no se explica hasta L113 |
| 34 | Regionalismo | L93 | las impurezas también corren el resultado. | las impurezas también desvían el resultado. | «Correr» por «desplazar» es regional |
| 35 | Terminología | L99 | **Enrasar antes de ajustar el pH.** | **Llevar a volumen antes de ajustar el pH.** | Forma preferida en la guía; «enrasar» ya se menciona en el paso 3 |
| 36 | Puntuación | L101 | **No calibrar el pHímetro** con dos patrones que encierren el pH buscado, por ejemplo 4,00 y 7,00 o 7,00 y 10,00. | **No calibrar el pHmetro.** Hay que hacerlo con dos patrones que abarquen el pH buscado: por ejemplo, 4,00 y 7,00, o bien 7,00 y 10,00. | «y… o… y» es ambiguo. Así sigue el esquema de los demás puntos: error en negrita y explicación |
| 37 | Claridad | L102 | **Pedirle al tampón un pH fuera de su rango.** | **Usar el tampón fuera de su rango de pH.** | Más directo |
| 38 | Terminología | L107 | Sí. Son tres nombres para lo mismo. En España se usa más “tampón” o “disolución reguladora”; en América Latina, “buffer” o “solución amortiguadora”. | Sí, son sinónimos. En España se usan más «tampón» y «disolución reguladora»; en Latinoamérica, «buffer» y «solución amortiguadora». | Dice «tres nombres», pero la pregunta y la respuesta suman cinco |
| 39 | Puntuación | L107 | “tampón”, “disolución reguladora”, “buffer”, “solución amortiguadora” | «…» | El blog usa comillas angulares. La fila 38 ya lo incluye |
| 40 | Gramática | L115 | ¿Se puede usar fosfato de potasio en lugar de sodio? | ¿Se puede usar fosfato de potasio en lugar de fosfato de sodio? | Tal como está, compara una sal con un elemento |
| 41 | Gramática | L116 | Algunas aplicaciones prefieren potasio | En algunas aplicaciones se prefiere el de potasio | Una aplicación no «prefiere» |
| 42 | Gramática | L116 | el fosfato de sodio cristaliza más fácil en frío | el fosfato de sodio cristaliza con más facilidad en frío | Adjetivo usado como adverbio, coloquial |
| 43 | Regionalismo | L119 | En heladera y en frasco cerrado suele durar varias semanas | En la nevera o el refrigerador, y en un frasco cerrado, suele durar varias semanas | «Heladera» es rioplatense |
| 44 | Regionalismo | L121–122 | ¿Por qué mi tampón precipita en la heladera? / Las sales de fosfato de sodio, sobre todo en soluciones concentradas (0,5 M o más), cristalizan en frío. | ¿Por qué mi tampón precipita en frío? / Porque las sales de fosfato de sodio cristalizan a baja temperatura, sobre todo en soluciones concentradas (0,5 M o más). | Pregunta sin regionalismo; la respuesta no la repite |
| 45 | Claridad (opcional) | L119 | Filtrarlo o autoclavarlo alarga su vida útil. | Filtrarlo o esterilizarlo en autoclave alarga su vida útil. | Más transparente para estudiantes |
| 46 | Claridad | L128 | **Fuentes sugeridas para citar:** Harris… | H2 «Fuentes consultadas» con lista, como en el post de NaOH; *CRC Handbook of Chemistry and Physics* en cursiva | «Sugeridas para citar» es una nota interna. Antes de titularlo «consultadas», el autor debe confirmar que lo fueron |

Las preguntas y respuestas corregidas deben quedar iguales en el JSON-LD `FAQPage`. Title y meta description: sin errores de lengua.

### Restos de conversión de Markdown
| Resto | Ubicación | Qué hacer |
|---|---|---|
| Barra invertida al final de línea (× 12) | L55, 56, 59, 60, 63, 64, 106, 109, 112, 115, 118, 121 | Quitarla. En los pasos, `<br>` o elementos separados; en la FAQ, `<h3>` + `<p>` dentro de `div.faq-item` |
| `&#91;` (× 4) | L44, 45, 56, 57 | `[` |
| `\[` (× 4) | L36 (2), L40 (2) | `[` |
| `\]` (× 8) | L36 (2), L40 (2), L44, 45, 56, 57 | `]` |
| `\#` (× 1) | L146, LinkedIn | `#` |
| URL absolutas (× 3) | L126 | `../../herramientas/calculadora-buffers.html`, `../../herramientas/masa-molar.html`, `../../herramientas/tabla-pka.html` |
| Exponentes con `^` | L40, L53 (2) | `10<sup>…</sup>` |
| Subíndices y superíndices Unicode (H₂PO₄⁻, pKa₂…) | Todo el cuerpo | `<sub>` / `<sup>`; Unicode solo en title, meta y JSON-LD |
| Fórmulas en texto corrido | L25, 36, 40, 44, 45 | `div.post-formula`. En L25, quitar los espacios triples; la guía pide además estados de agregación, (ac) |
| Errores en lista numerada con negrita | L97–102 | H3 por error, como pide la guía |


## 6. FAQ propuesta

> Del revisor SEO. Los gramos y el umbral de 0,5 M dependen de lo decidido en Críticos 1 y en «Cristalización en frío».


Ninguna repite las seis de la herramienta. Entre 52 y 55 palabras cada una.

**¿Cuántos gramos de fosfato se pesan para 1 L de tampón 0,1 M a pH 7,4?**
Con pKa₂ = 7,20, el cálculo da 5,34 g de NaH₂PO₄·H₂O y 8,70 g de Na₂HPO₄ anhidro por litro. Es un punto de partida: a 0,1 M el pH medido queda por debajo de 7,4 y se corrige con NaOH diluido antes de aforar. Si la sal tiene otra hidratación, la masa cambia.
*(Cifras sujetas al hallazgo 2.)*

**¿Qué diferencia hay entre el tampón fosfato y el PBS?**
El PBS (tampón fosfato salino) es un tampón fosfato diluido, de unos 10 mmol/L, al que se agregan NaCl y KCl para que sea isotónico con las células. El tampón fosfato a secas lleva solo las sales de fosfato y suele prepararse más concentrado, por ejemplo 0,1 M. No son intercambiables en cultivo celular.

**¿Se puede usar fosfato de potasio en lugar de sodio?**
Sí. KH₂PO₄ (136,08 g/mol) y K₂HPO₄ (174,17 g/mol) regulan en el mismo rango de pH; solo hay que recalcular las masas. Las sales de potasio son más solubles en frío, pero el potasio precipita con el SDS y puede interferir en algunos ensayos, así que conviene seguir lo que indique el método.

**¿Se puede preparar un tampón fosfato con ácido fosfórico y NaOH?**
Sí. Se parte de la cantidad de H₃PO₄ que da la concentración total y se agrega NaOH, con agitación y pHmetro, hasta el pH buscado. Para pH 7,4 se consumen entre 1,6 y 1,8 mol de NaOH por mol de ácido. La mezcla se calienta: conviene dejarla enfriar antes del ajuste final y del aforo.

**¿Cuánto dura un tampón fosfato y por qué precipita en la nevera?**
En frasco cerrado y en la nevera o refrigerador dura varias semanas; si aparece turbidez o hay crecimiento, se descarta. Filtrarlo por 0,22 µm o esterilizarlo en autoclave alarga su vida útil. Los cristales en soluciones de 0,5 M o más son fosfato de sodio: se redisuelven al templar el frasco y agitar.

El revisor técnico debería validar los datos nuevos de estas respuestas: potasio y SDS, 1,6–1,8 mol de NaOH y filtración por 0,22 µm.

## 7. Checklist de aplicación
- [x] 🔢 Receta: opción a (pKa aparente 6,80), elegida por el editor
- [x] 🔢 Soluciones madre: 20 + 80 mL para pH 7,4
- [x] CTA y texto sobre la calculadora corregidos
- [x] Quitar la teoría repetida (H2 de la ecuación, FAQ de sinónimos)
- [x] Title A = og:title = twitter:title; H1 = headline
- [x] Meta A = og/twitter description = Article = posts.json
- [x] Primer párrafo con respuesta directa; enlaces relativos
- [x] Calculadora de buffers ES y EN: las dos frases sobre la diferencia de pH
- [x] 🔢 NaOH por mol de H₃PO₄, rango útil, 60 %, patrones, otros sistemas
- [x] Cristalización sin umbral numérico; potasio; PBS; seguridad del H₃PO₄
- [x] Procedimiento completo (enjuagues, temperatura, homogeneizar, volver a medir)
- [x] Voseo, regionalismos y resto de la tabla de estilo
- [x] Tablas de sales y de soluciones madre
- [x] FAQ de 5 = FAQPage
- [x] Imagen, alt, og_highlight, tarjeta OG
- [x] posts.json, planilla, enlaces entrantes, scripts
- [x] Quitar ficha SEO, LinkedIn y nota interna
- [x] Borato 8.2 – 10.2 en la calculadora ES y EN (fuera del artículo)
- [x] Verificar JSON-LD, largos, enlaces, batería y chequeo de publicación


Notas de aplicación:
- Receta: 2,77 g de NaH₂PO₄·H₂O + 11,35 g de Na₂HPO₄. Con Davies da pH 7,40; con un pKa aparente de 6,87 daría 7,46. Está calculada, no medida en el laboratorio.
- Tabla de soluciones madre (pH 6,2 a 7,8): calculada con Davies para cada mezcla, no copiada de una tabla publicada.
- Cristalización en frío: se quitó el umbral de 0,5 M y no se puso el de 0,2 M, porque los datos de solubilidad encontrados se contradicen.
- Fuentes: Harris, Skoog y CRC venían en el borrador; se agregó Davies (1962) por la ecuación. El autor debe confirmar que las consultó.
- Tablas: clases compacta y «formulas» (nueva en styles.css) para que la columna de gramos se vea en el celular.
- Omitido: sumar el post a HOME_BLOG (cambia la portada y no fue parte de lo aprobado); el texto de LinkedIn, que no va al sitio.

## Anexos: informes originales
<details><summary>Revisor técnico</summary>

# Revisión técnica: borrador.md (tampón fosfato)

Archivo: `/tmp/claude-0/s/775928119179/scratchpad/tampon/borrador.md`. Las líneas citadas son del Markdown. No edité nada.

## Resumen
**2 críticos · 14 imprecisos · 5 sugerencias.** Ejemplos numéricos recalculados: 6 (4 correctos, 2 con discrepancia).

- **La aritmética del ejemplo de 1 L está bien.** Relación, concentraciones, moles, masas, hidratos y masas molares coinciden.
- **El problema de fondo es de coherencia.** El artículo dice, con razón, que a 0,1 M el pKa₂ aparente es 6,8–6,9. Pero la receta, las soluciones madre, el rango útil y el NaOH por mol de H₃PO₄ siguen calculados con 7,20.
- **La receta da pH ≈ 7,0–7,1.** Para llegar a 7,40 hacen falta unos 15–19 mL de NaOH 1 M por litro, no unas gotas, y nunca HCl.
- **La calculadora de buffers no devuelve concentraciones,** aunque el artículo lo afirma.
- **La nota para Sebastián es correcta,** pero se queda corta: hay una segunda frase que también se contradice, y la página en inglés tiene las dos.

**Límite de la revisión:** no consulté fuentes en línea. Lo marcado con (†) es dato de referencia que conozco y que hay que cotejar antes de citarlo.

## Ejemplos recalculados

### Ejemplo 1: 1 L, 0,1 M, pH 7,4 (líneas 51–65)
```python
r=10**(7.4-7.20); HA=.1/(1+r); A=.1-HA
HA*137.991, A*141.958
```
| Magnitud | Artículo | Recalculado |
|---|---|---|
| r | 1,585 | 1,58489 |
| [HA] / [A⁻] | 0,0387 / 0,0613 mol/L | 0,038686 / 0,061314 |
| NaH₂PO₄·H₂O | 5,34 g | 5,338 g |
| Na₂HPO₄ anhidro | 8,70 g | 8,704 g |

Veredicto: ✅ correcto como cálculo ideal con pKa 7,20.

### Ejemplo 2: masas con hidratos (línea 74)
- ·2H₂O: 0,061314 × 177,988 = 10,913 g (artículo: 10,91) ✅
- ·12H₂O: 0,061314 × 358,138 = 21,959 g (artículo: 21,96) ✅. Con el 0,0613 impreso da 21,95; es solo redondeo intermedio.

**Masas molares con `masas-atomicas.js`:**

| Sal | Calculada | Artículo |
|---|---|---|
| NaH₂PO₄·H₂O | 137,991 | 137,99 ✅ |
| Na₂HPO₄ | 141,958 | 141,96 ✅ |
| Na₂HPO₄·2H₂O | 177,988 | 177,99 ✅ |
| Na₂HPO₄·12H₂O | 358,138 | 358,14 ✅ |

### Ejemplo 3: mezcla de soluciones madre, 100 mL (líneas 78–83)
- 38,69 y 61,31 mL: ✅ la aritmética con pKa 7,20.
- ❌ La corrección propuesta («un poco más de la solución ácida o de la básica») no funciona. Partiendo de 38,7 mL de ácida:

| pKa aparente | Básica total necesaria | Básica extra | Volumen final |
|---|---|---|---|
| 6,80 | 154 mL | +93 mL | 193 mL |
| 6,865 | 133 mL | +71 mL | 171 mL |
| 6,90 | 122 mL | +61 mL | 161 mL |

- **Mezcla realista para 100 mL a pH 7,4:** 20–24 mL de NaH₂PO₄ y 76–80 mL de Na₂HPO₄. Las tablas publicadas dan 22,6 / 77,4 (†), que equivale a un pKa aparente de 6,865.

### Ejemplo 4: pKa₂ aparente y pH medido (línea 87)
```python
I = .5*(HA + 4*A + HA + 2*A)      # = [HA] + 3[A] = 0,2226 mol/L
f = sqrt(I)/(1+sqrt(I)) - 0.3*I   # Davies, A = 0,509
pKa_ap = 7.20 - 3*0.509*f
```
| Método | pKa₂ aparente | pH del ejemplo |
|---|---|---|
| Davies (0,3·I) | 6,81 | 7,01 |
| Davies (0,2·I) | 6,78 | 6,98 |
| Debye-Hückel extendida (Kielland) | 6,75 | 6,95 |
| Patrón NIST 7,413 (†), I = 0,1 | 6,87 | n/a |

- **Validez:** Davies se usa hasta I ≈ 0,5 mol/L, con incertidumbre creciente por encima de 0,1. No incluye el par iónico NaHPO₄⁻, que baja algo más el valor. Debye-Hückel extendida solo es fiable hasta I ≈ 0,1, así que aquí es orientativa.
- Veredicto: ✅ «6,8–6,9» y «7,0–7,1» son correctos. El corrimiento es de 0,3–0,4 unidades.

**NaOH para llevar el ejemplo de ~7,0 a 7,40:**

| pKa aparente | NaOH | NaOH 1 M | NaOH 0,1 M |
|---|---|---|---|
| 6,80 | 18,6 mmol | 18,6 mL | 186 mL |
| 6,865 | 16,1 mmol | 16,1 mL | 161 mL |
| 6,90 | 14,7 mmol | 14,7 mL | 147 mL |

- Con gotas de 0,05 mL son unas 290–370 gotas de NaOH 1 M.
- Con NaOH 0,1 M, los 800 mL iniciales quedan en 950–990 mL: casi no hay margen para los enjuagues.
- **Concentración final:** si se ajusta antes de aforar, el fosfato total sigue siendo 0,1 M. El Na⁺ sube de 161 a 176–180 mmol/L.
- Ajustar a 800 mL y aforar a 1 L mueve el pH solo ~+0,01 (Davies).

**Masas que dan ~7,4 casi sin ajuste (1 L):**

| pKa aparente | NaH₂PO₄·H₂O | Na₂HPO₄ anhidro |
|---|---|---|
| 6,80 | 2,77 g | 11,35 g |
| 6,865 | 3,12 g | 10,99 g |

### Ejemplo 5: NaOH por mol de H₃PO₄ (línea 110)
```python
1 + r/(1+r)   # pKa 7,20 -> 1,61 ; pKa 6,90 -> 1,76 ; pKa 6,80 -> 1,80
```
Veredicto: ❌ «un poco más de 1,5» queda corto incluso en el caso ideal (1,61). A 0,1 M son ~1,8.

### Ejemplo 6: efecto del hidrato (líneas 97 y 138)
- Pesar ·12H₂O como si fuera anhidro: la base baja 60,4 %, el **fosfato total baja 37 %** y el pH calculado baja 0,40.
- Error inverso (pesar anhidro con la masa del ·12H₂O): la base sube 152 % y el total 93 %.
- 358,14 / 141,96 = **2,52**, no «casi el triple».

Veredicto: ⚠️ hay que precisar ambos textos.

## Hallazgos
| # | Severidad | Línea | Fragmento | Problema | Corrección propuesta |
|---|---|---|---|---|---|
| 1 | **Crítico** | 126 | «ingresás el pKa y el pH objetivo y te da la relación base/ácido y las concentraciones» y «Para pasar a gramos […] usá la calculadora de masa molar» | En modo relación, `buffers.js` pide solo pH y pKa y devuelve solo la relación. No pide la concentración total ni da concentraciones ni gramos. La de masa molar da g/mol, no gramos. | «Con el pKa y el pH objetivo da la relación [A⁻]/[HA]; las concentraciones salen de C/(1 + r) y C·r/(1 + r). La masa de cada sal se calcula con `solucion-desde-solido.html`, usando la masa molar del hidrato y la pureza.» |
| 2 | **Crítico** | 83 | «corregí agregando un poco más de la solución ácida o de la básica» | Hacen falta 61–93 mL más de básica; el volumen casi se duplica (Ejemplo 3). | Dar la mezcla realista (≈ 22 mL + 78 mL) y ajustar con pequeñas porciones. Otra opción: 38,7 + 61,3 mL y ~1,5–1,9 mL de NaOH 1 M, que diluye ~2 %. |
| 3 | Impreciso (prioritario) | 70 | «ajustalo a 7,40 con NaOH o HCl diluidos, agregando de a gotas» | El pH queda por debajo: solo sirve NaOH, y son 15–19 mL 1 M. El lector creerá que se equivocó. | «El pH inicial será de 7,0–7,1. Se sube con NaOH 1 M (unos 15–19 mL), en porciones pequeñas y a gotas cerca de 7,40.» O usar las masas del Ejemplo 4. |
| 4 | Impreciso | 32, 102 | «aproximadamente pH 6,2 a 8,2» | Vale para I → 0. Con pKa aparente 6,8–6,9, a 0,1 M es ≈ 5,8–7,9. A pH 8,2 queda ~15 % de la capacidad máxima (33 % en el límite de ±1). | Aclarar que 6,2–8,2 sale del pKa tabulado y que a 0,1 M el rango baja unas 0,3–0,4 unidades. |
| 5 | Impreciso | 110 | «un poco más de 1,5 mol de NaOH» | Ver Ejemplo 5. | «alrededor de 1,8 mol (1,6 según el cálculo ideal)». |
| 6 | Impreciso | 101 | «por ejemplo 4,00 y 7,00 o 7,00 y 10,00» | 4,00 y 7,00 no encierran 7,4, el pH del ejemplo. | «Para pH 7,4: 7,00 y 10,00 (o 6,86 y 9,18). El par 4,00/7,00 solo sirve por debajo de 7.» |
| 7 | Impreciso | 97 | «cambia la concentración real hasta en un 60 %» | Es la caída de **una** sal en un solo sentido; el fosfato total baja 37 %. En sentido inverso el error supera el 100 %. «Es el error más frecuente» no tiene fuente. | «Pesar Na₂HPO₄·12H₂O con la masa calculada para la anhidra deja un 60 % menos de HPO₄²⁻ (37 % menos de fosfato total).» |
| 8 | Impreciso | 138 (LinkedIn) | «la masa casi se triplica» | Es 2,5 veces. | «hay que pesar 2,5 veces más». |
| 9 | Impreciso | 102 | «(acetato, TRIS, borato)» | El acetato cubre 3,8–5,8 y no llega a 6,2. Falta decir cuál va en cada lado. | «Por debajo: MES (pKa 6,10), citrato (6,40) o acetato (4,76). Por encima: TRIS (~8,1) o borato (9,24).» Son los pKa del sitio. |
| 10 | Impreciso | 122 | «soluciones concentradas (0,5 M o más)» | La solubilidad del Na₂HPO₄ cae mucho en frío: ≈ 1,7 g/100 g a 0 °C (~0,12 M) y 3,5 a 10 °C (~0,25 M) (†). Un tampón 0,2 M a pH 7,4 ya tiene ~0,16 M de HPO₄²⁻. | «a partir de unos 0,2 M», y precisar que la que cristaliza es la disódica. |
| 11 | Impreciso | 116 | «funcionan igual; solo cambia la masa molar» | El pKa aparente cambia un poco con el catión. El K⁺ precipita con SDS y con perclorato. La preferencia por potasio en frío sí es correcta. | «Funcionan de forma muy similar; se recalcula con su masa molar (136,08 y 174,17 g/mol) y se verifica el pH. Evitar potasio con SDS o perclorato.» |
| 12 | Impreciso | 71 | «Trasvasá a un matraz aforado de 1 L y enrasá con agua» | Faltan enjuagar el vaso, temperatura ambiente y homogeneizar. El post de soluciones estándar exige las tres cosas. | Enjuagar 3 veces, aforar a temperatura ambiente, invertir 10–15 veces y volver a medir el pH. |
| 13 | Impreciso | 110 | «Partís de H₃PO₄ y agregás NaOH» | Sin advertencia de seguridad: el H₃PO₄ 85 % es corrosivo y la neutralización libera calor. | Añadir: guantes y gafas, ácido sobre agua, NaOH de a poco y medir el pH ya frío. |
| 14 | Impreciso | 51 | «C = 0,1 mol/L» | Una cifra significativa en el dato y tres en el resultado. | «0,100 mol/L» y «pH 7,40». |
| 15 | Impreciso | 113 | «con NaCl y KCl agregados» | Faltan valores, y hay fórmulas sin KCl. | «≈ 10 mM de fosfato, 137 mM NaCl y 2,7 mM KCl, pH 7,4; la composición varía.» |
| 16 | Impreciso | 119 | «suele durar varias semanas» | Sin fuente ni condiciones. | «Como orientación, unas semanas a 4 °C; más si se filtra por 0,22 µm o se autoclava. Comprobar el pH antes de usar.» |
| 17 | Sugerencia | 25 | «H₂PO₄⁻ ⇌ HPO₄²⁻ + H⁺» | Faltan estados de agregación (guía 3.3). | Añadir (ac). |
| 18 | Sugerencia | 74 | Lista de hidratos | Faltan dos formas comerciales. | NaH₂PO₄·2H₂O (156,01) y Na₂HPO₄·7H₂O (268,06 g/mol). |
| 19 | Sugerencia | 95–102 | Errores comunes | No se avisa que el fosfato precipita con Ca²⁺ y Mg²⁺. | Añadirlo. |
| 20 | Sugerencia | 91 | «unas 0,003 unidades por °C» | Correcto. Falta el efecto práctico. | De 25 a 37 °C baja ~0,03; de 25 a 4 °C sube ~0,06. |
| 21 | Sugerencia | 17 | «probablemente la solución reguladora más usada» | Afirmación sin fuente. | «una de las más usadas». |

**Afirmaciones comprobadas y correctas**
- pKa₁ 2,15, pKa₂ 7,20 y pKa₃ 12,35 a 25 °C e I = 0; coinciden con `tabla-pka.html`.
- Coeficiente térmico del pKa₂: −0,0028 por °C (†). Signo y magnitud correctos.
- Orden disolver, ajustar pH y aforar. Enrasar antes y añadir 16–19 mL diluye 1,6–1,9 %.
- NaCl y KCl modifican la fuerza iónica y el pH.

## Comparación con las herramientas
- **Mismos números:** con pH 7,4 y pKa 7,2, el código daría «[A⁻]/[HA] = 1,585» (1,5849 : 1). Con 0,0613 y 0,0387 daría pH 7,40, sin avisos. Lo deduje leyendo el JS y recalculando en Python; no ejecuté la página.
- **La calculadora no corrige por fuerza iónica.** Su «pH exacto» es un balance de carga sin actividades (7,40 aquí), así que no avisará del corrimiento.
- **`tabla-pka.html`** aclara que sus valores son a 25 °C y fuerza iónica cero, lo que respalda la explicación del artículo.
- **Fuera del borrador:**
  - `calculadora-buffers.html` línea 387 y la página en inglés dan borato «9.2 – 11.2» con pKa 9.24. Debería ser 8,2–10,2.
  - El TRIS figura con 8,06 y −0,031/°C en la calculadora, y con 8,07 y −0,028/°C en la tabla.

## Nota para Sebastián (línea 152)
**La propuesta es correcta.** Texto actual en `/home/user/QuimCalc/quimcalc/herramientas/calculadora-buffers.html`, línea 471:

«…pueden hacer que el pH real difiera del calculado en 0.05 a 0.1 unidades.»

- Ese valor es razonable para el acetato 0,1 M de la página (Davies: ~0,09), pero no para fosfato 0,1 M (0,3–0,4).
- **También hay que cambiar el párrafo siguiente:** «Si la corrección requerida es mayor a 0.2 unidades, conviene revisar la calidad de los reactivos y la calibración del electrodo». Con fosfato, haría desconfiar de un tampón bien preparado.
- Las mismas dos frases están en `/home/user/QuimCalc/quimcalc/en/tools/buffer-calculator.html` (sección `check-the-ph`).

Redacción propuesta:

> …pueden hacer que el pH real difiera del calculado. En tampones de iones monovalentes, como el acetato 0,1 M, la diferencia suele ser de alrededor de 0,1 unidades. En el fosfato es mayor, porque el HPO₄²⁻ tiene carga −2: a 0,1 M el pKa₂ aparente baja de 7,20 a 6,8–6,9 y el pH medido queda unas 0,3–0,4 unidades por debajo del calculado.
>
> […] Si la corrección es mucho mayor que la esperada para ese sistema (más de 0,2 unidades en un acetato 0,1 M, más de 0,5 en un fosfato 0,1 M), conviene revisar los reactivos, el hidrato usado y la calibración del electrodo.

Los umbrales de 0,2 y 0,5 son criterio mío, no de una norma.

## Coherencia con otros posts
- **`como-preparar-soluciones-estandar-correctamente.html`:** pide lavado cuantitativo (≥ 3 veces), temperatura ambiente, invertir 10–15 veces y rotular con caducidad. El borrador omite todo eso (hallazgo 12). Sus 800 mL iniciales sí cuadran con el «80 %» de ese post.
- **`formula-dilucion-c1v1-c2v2.html` y `como-preparar-hcl-1m-desde-hcl-37.html`:** sin contradicciones; ambos insisten en aforar a temperatura ambiente.
- **Posts sobre tampones o pH:** no encontré ninguno dedicado al tema. La afirmación de la línea 13 se sostiene.

## Bloque de LinkedIn
- «tres décimas menos»: ✅ (0,3–0,4).
- «a 0,1 M el pKa aparente baja de 7,2 a cerca de 6,8»: ✅. El artículo dice 6,8–6,9; conviene usar el mismo rango.
- «la masa casi se triplica»: ⚠️ es 2,5 veces (hallazgo 8).
- «1 L a pH 7,4»: ✅.

## Cálculos verificados
Se pueden editar con seguridad, sin cambiar el valor:
- ✅ r = 1,585; [HA] = 0,0387; [A⁻] = 0,0613 mol/L; los mismos moles en 1 L
- ✅ 5,34 g; 8,70 g; 10,91 g; 21,96 g
- ✅ 137,99; 141,96; 177,99; 358,14 g/mol
- ✅ 38,7 mL y 61,3 mL, solo como resultado ideal con pKa 7,20
- ✅ pKa 2,15 / 7,20 / 12,35 a 25 °C
- ✅ pKa₂ aparente 6,8–6,9 y pH medido 7,0–7,1
- ✅ −0,003 por °C
- ✅ PBS ≈ 10 mM
- ✅ Meta descripción: 146 caracteres

**No verificados o por corregir:** «1,5 mol de NaOH», «60 %», «casi se triplica», «0,5 M o más», «varias semanas», el rango 6,2–8,2 aplicado a 0,1 M y los patrones 4,00/7,00 para pH 7,4.
</details>

<details><summary>Corrector de estilo</summary>

# Corrección de estilo — /tmp/claude-0/s/775928119179/scratchpad/tampon/borrador.md

## Resumen
46 correcciones en el texto que va a la página, líneas 15–128 (0 ortografía · 3 gramática · 3 puntuación · 22 voseo · 4 regionalismos · 9 claridad · 4 terminología · 1 formato de números). Aparte van los restos de conversión y las secciones internas.

- **Tratamiento detectado:** voseo en todo el cuerpo. Las 22 filas reúnen **30 formas voseantes**.
- **Tratamiento propuesto:** tú, con imperativo en los pasos («Disuelve», «Mide»), como en el post publicado de NaOH («Seca», «Pesa», «Titula»).
- **«Vas a ver» (L17) no es voseo:** la forma coincide con la de tú. El cambio de la fila 23 es solo de tono.

## Correcciones
«L» es la línea del borrador. Cuando una frase tiene varios problemas, la corrección ya los incluye todos: se aplica tal cual.

### Voseo
| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 1 | Voseo | L42 | Y si querés una concentración total C (la suma de las dos formas del fosfato): | Y si quieres una concentración total C (la suma de las dos formas del fosfato), calcula cada una así: | querés → quieres. Además, la frase quedaba sin oración principal |
| 2 | Voseo | L69 | Disolvé las dos sales en unos 800 mL | Disuelve las dos sales en unos 800 mL | Disolvé → Disuelve |
| 3 | Voseo (2) | L70 | Medí el pH con un pHímetro calibrado y ajustalo a 7,40 con NaOH o HCl diluidos, agregando de a gotas. | Mide el pH con un pHmetro calibrado y ajústalo a 7,40 con NaOH o HCl diluidos, gota a gota. | Medí → Mide; ajustalo → ajústalo. «De a gotas» es regional |
| 4 | Voseo (2) | L71 | Trasvasá a un matraz aforado de 1 L y enrasá con agua. | Trasvasa la solución a un matraz aforado (o volumétrico) de 1 L y llévala a volumen (enrásala) con agua. | Trasvasá → Trasvasa; enrasá → llévala a volumen. Primera mención con ambos términos |
| 5 | Voseo | L72 | Rotulá con nombre, concentración, pH, fecha y quien lo preparó. | Rotula el frasco con el nombre del tampón, la concentración, el pH, la fecha y el nombre de quien lo preparó. | Rotulá → Rotula. Faltaba el objeto y la enumeración no era paralela |
| 6 | Voseo | L74 | **Si tu sal es otra forma hidratada**, recalculá con su masa molar. | **Si tu sal es otra forma hidratada**, recalcula la masa con su masa molar. | recalculá → recalcula |
| 7 | Voseo | L74 | con Na₂HPO₄·2H₂O (177,99 g/mol) necesitás 10,91 g | con Na₂HPO₄·2H₂O (177,99 g/mol) necesitas 10,91 g | necesitás → necesitas |
| 8 | Voseo | L74 | Revisá siempre la etiqueta del frasco. | Revisa siempre la etiqueta del frasco. | Revisá → Revisa |
| 9 | Voseo | L78 | Si preparás tampón seguido, es más práctico | Si preparas tampón a menudo, es más práctico | preparás → preparas. «Seguido» con el sentido de «a menudo» no se usa en España |
| 10 | Voseo (2) | L83 | Después medí el pH y corregí agregando un poco más | Después mide el pH y corrígelo agregando un poco más | medí → mide; corregí → corrígelo |
| 11 | Voseo | L91 | Ajustá el pH a la temperatura de uso. | Ajusta el pH a la temperatura de uso. | Ajustá → Ajusta |
| 12 | Voseo | L99 | Si después agregás NaOH o HCl, el volumen final | Si después agregas NaOH o HCl, el volumen final | agregás → agregas |
| 13 | Voseo (2) | L100 | Es fácil pasarse; usá soluciones diluidas (por ejemplo 1 M) y agregá de a poco. | Es fácil pasarse; usa soluciones diluidas (por ejemplo, 1 M) y agrégalas poco a poco. | usá → usa; agregá → agrégalas. «De a poco» es regional; coma tras «por ejemplo» |
| 14 | Voseo | L102 | el fosfato regula poco; elegí otro sistema (acetato, TRIS, borato). | el fosfato regula poco; elige otro sistema (acetato, TRIS o borato). | elegí → elige |
| 15 | Voseo (2) | L110 | Partís de H₃PO₄ y agregás NaOH hasta llegar al pH deseado midiendo con el pHímetro. | Partes de H₃PO₄ y agregas NaOH hasta llegar al pH deseado, midiendo con el pHmetro. | Partís → Partes; agregás → agregas. Coma ante el gerundio |
| 16 | Voseo | L110 | Para pH 7,4 necesitás un poco más de 1,5 mol | Para pH 7,4 necesitas un poco más de 1,5 mol | necesitás → necesitas |
| 17 | Voseo | L110 | Es útil cuando no tenés las sales | Es útil cuando no tienes las sales | tenés → tienes |
| 18 | Voseo | L119 | Si ves turbidez, descartalo. | Si ves turbidez, deséchalo. | descartalo → descártalo. «Desechar» es más claro para un líquido |
| 19 | Voseo (2) | L122 | Entibialo y agitá hasta que se disuelva antes de usarlo. | Antes de usarlo, caliéntalo ligeramente y agita hasta que los cristales se disuelvan. | Entibialo → caliéntalo ligeramente («entibiar» se usa poco en España); agitá → agita. Se disuelven los cristales, no el tampón |
| 20 | Voseo | L124 (H2) | Calculalo en segundos con QuimCalc | Calcúlalo en segundos con QuimCalc | Calculalo → Calcúlalo |
| 21 | Voseo (2) | L126 | En lugar de hacer las cuentas a mano, usá la [calculadora de buffers de QuimCalc](…): ingresás el pKa y el pH objetivo | En lugar de hacer las cuentas a mano, usa la [calculadora de buffers de QuimCalc](…): introduces el pKa y el pH objetivo | usá → usa; ingresás → introduces (el verbo del CTA del post de NaOH) |
| 22 | Voseo (2) | L126 | usá la calculadora de [masa molar](…), y si querés revisar los pKa de otros sistemas, la [tabla de pKa](…) | usa la calculadora de [masa molar](…) y, si quieres revisar los pKa de otros sistemas, la [tabla de pKa](…) | usá → usa; querés → quieres. El inciso condicional va entre comas |

### Resto de correcciones
| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 23 | Claridad (opcional) | L17 | En este artículo vas a ver cómo calcular | En este artículo verás cómo calcular | Más breve e igual al post de NaOH («En esta guía verás») |
| 24 | Claridad | L21 | Un tampón (también llamado buffer, solución o disolución reguladora) es | Un tampón (también llamado buffer, solución reguladora o amortiguadora, o disolución reguladora en España) es | «Solución» suelta parece un sinónimo de tampón. Reúne aquí todas las variantes |
| 25 | Regionalismo | L27 | Por eso el tampón fosfato se arma con dos sales: | Por eso el tampón fosfato se prepara con dos sales: | «Armar» en este sentido es rioplatense |
| 26 | Claridad | L32 | Un tampón funciona bien dentro de ±1 unidad de pH alrededor de su pKa. Para el fosfato, eso es aproximadamente pH 6,2 a 8,2. | Un tampón funciona bien en un intervalo de ±1 unidad de pH alrededor de su pKa. En el caso del fosfato, aproximadamente entre pH 6,2 y 8,2. | «Dentro de… alrededor de» es redundante; «entre… y» |
| 27 | Puntuación | L38 | Para preparar un tampón conviene despejar | Para preparar un tampón, conviene despejar | Coma tras la subordinada final antepuesta |
| 28 | Terminología | L47 | la masa de cada sal sale de m = concentración × volumen × masa molar. | la masa de cada sal se calcula con m = c × V × M, donde c es la concentración de esa forma (mol/L), V el volumen (L) y M la masa molar (g/mol). | «Sale de» es coloquial. L51 usa V y M sin haberlos definido. La c minúscula evita confundirla con la C total |
| 29 | Formato | L51 | C = 0,1 mol/L; V = 1,000 L | C = 0,1 mol/L; V = 1 L (o 1,00 L) | En México y Perú, donde se usa punto decimal, «1,000 L» puede leerse como mil litros |
| 30 | Terminología | L70, 89, 101, 110 | pHímetro (× 4) | pHmetro | Es la forma del resto del sitio. Las filas 3, 15 y 36 ya la incluyen; queda L89: «siempre se hace con el pHmetro» |
| 31 | Claridad | L78 | Con la misma relación del ejemplo, para 100 mL de tampón 0,1 M a pH 7,4: | Con la misma relación del ejemplo, para 100 mL de tampón 0,1 M a pH 7,4 se necesitan: | Falta el verbo |
| 32 | Claridad | L87 | Todo el párrafo «Henderson-Hasselbalch usa concentraciones, pero el pH real…» | Ver la reescritura al final | Frase de 37 palabras; «pesa bastante» es ambiguo en un texto sobre pesadas; «actividades» sin definir |
| 33 | Claridad | L92 | agregar NaCl o KCl (como en el PBS) cambia | agregar NaCl o KCl, como en el PBS (tampón fosfato salino), cambia | La sigla no se explica hasta L113 |
| 34 | Regionalismo | L93 | las impurezas también corren el resultado. | las impurezas también desvían el resultado. | «Correr» por «desplazar» es regional |
| 35 | Terminología | L99 | **Enrasar antes de ajustar el pH.** | **Llevar a volumen antes de ajustar el pH.** | Forma preferida en la guía; «enrasar» ya se menciona en el paso 3 |
| 36 | Puntuación | L101 | **No calibrar el pHímetro** con dos patrones que encierren el pH buscado, por ejemplo 4,00 y 7,00 o 7,00 y 10,00. | **No calibrar el pHmetro.** Hay que hacerlo con dos patrones que abarquen el pH buscado: por ejemplo, 4,00 y 7,00, o bien 7,00 y 10,00. | «y… o… y» es ambiguo. Así sigue el esquema de los demás puntos: error en negrita y explicación |
| 37 | Claridad | L102 | **Pedirle al tampón un pH fuera de su rango.** | **Usar el tampón fuera de su rango de pH.** | Más directo |
| 38 | Terminología | L107 | Sí. Son tres nombres para lo mismo. En España se usa más “tampón” o “disolución reguladora”; en América Latina, “buffer” o “solución amortiguadora”. | Sí, son sinónimos. En España se usan más «tampón» y «disolución reguladora»; en Latinoamérica, «buffer» y «solución amortiguadora». | Dice «tres nombres», pero la pregunta y la respuesta suman cinco |
| 39 | Puntuación | L107 | “tampón”, “disolución reguladora”, “buffer”, “solución amortiguadora” | «…» | El blog usa comillas angulares. La fila 38 ya lo incluye |
| 40 | Gramática | L115 | ¿Se puede usar fosfato de potasio en lugar de sodio? | ¿Se puede usar fosfato de potasio en lugar de fosfato de sodio? | Tal como está, compara una sal con un elemento |
| 41 | Gramática | L116 | Algunas aplicaciones prefieren potasio | En algunas aplicaciones se prefiere el de potasio | Una aplicación no «prefiere» |
| 42 | Gramática | L116 | el fosfato de sodio cristaliza más fácil en frío | el fosfato de sodio cristaliza con más facilidad en frío | Adjetivo usado como adverbio, coloquial |
| 43 | Regionalismo | L119 | En heladera y en frasco cerrado suele durar varias semanas | En la nevera o el refrigerador, y en un frasco cerrado, suele durar varias semanas | «Heladera» es rioplatense |
| 44 | Regionalismo | L121–122 | ¿Por qué mi tampón precipita en la heladera? / Las sales de fosfato de sodio, sobre todo en soluciones concentradas (0,5 M o más), cristalizan en frío. | ¿Por qué mi tampón precipita en frío? / Porque las sales de fosfato de sodio cristalizan a baja temperatura, sobre todo en soluciones concentradas (0,5 M o más). | Pregunta sin regionalismo; la respuesta no la repite |
| 45 | Claridad (opcional) | L119 | Filtrarlo o autoclavarlo alarga su vida útil. | Filtrarlo o esterilizarlo en autoclave alarga su vida útil. | Más transparente para estudiantes |
| 46 | Claridad | L128 | **Fuentes sugeridas para citar:** Harris… | H2 «Fuentes consultadas» con lista, como en el post de NaOH; *CRC Handbook of Chemistry and Physics* en cursiva | «Sugeridas para citar» es una nota interna. Antes de titularlo «consultadas», el autor debe confirmar que lo fueron |

Las preguntas y respuestas corregidas deben quedar iguales en el JSON-LD `FAQPage`. Title y meta description: sin errores de lengua.

## Restos de conversión de Markdown
| Resto | Ubicación | Qué hacer |
|---|---|---|
| Barra invertida al final de línea (× 12) | L55, 56, 59, 60, 63, 64, 106, 109, 112, 115, 118, 121 | Quitarla. En los pasos, `<br>` o elementos separados; en la FAQ, `<h3>` + `<p>` dentro de `div.faq-item` |
| `&#91;` (× 4) | L44, 45, 56, 57 | `[` |
| `\[` (× 4) | L36 (2), L40 (2) | `[` |
| `\]` (× 8) | L36 (2), L40 (2), L44, 45, 56, 57 | `]` |
| `\#` (× 1) | L146, LinkedIn | `#` |
| URL absolutas (× 3) | L126 | `../../herramientas/calculadora-buffers.html`, `../../herramientas/masa-molar.html`, `../../herramientas/tabla-pka.html` |
| Exponentes con `^` | L40, L53 (2) | `10<sup>…</sup>` |
| Subíndices y superíndices Unicode (H₂PO₄⁻, pKa₂…) | Todo el cuerpo | `<sub>` / `<sup>`; Unicode solo en title, meta y JSON-LD |
| Fórmulas en texto corrido | L25, 36, 40, 44, 45 | `div.post-formula`. En L25, quitar los espacios triples; la guía pide además estados de agregación, (ac) |
| Errores en lista numerada con negrita | L97–102 | H3 por error, como pide la guía |

## Coherencia terminológica
Recuentos del cuerpo (L15–128), sin las secciones internas.

| Concepto | Variantes encontradas (n.º de veces) | Forma recomendada |
|---|---|---|
| Tampón / buffer | tampón (21), buffer(s) (6), solución reguladora (2), disolución reguladora (2), solución amortiguadora (1) | **tampón**. «Buffer» en el H1, la definición (L21), la FAQ (L106–107) y el nombre de la calculadora |
| Solución / disolución | «solución» en general; «disolución» solo en «disolución reguladora» | **solución**, como en el post de NaOH. Mencionar «disolución» en L21 |
| Medidor de pH | pHímetro (4) | **pHmetro**, usado 7 veces en las páginas en español del sitio; «pHímetro» no aparece en ninguna. En L70 se puede aclarar «(medidor de pH)» |
| Llevar a volumen | enrasar (2) | **llevar a volumen**, con «(enrásala)» una vez en L71 |
| Matraz aforado | matraz aforado (1) | **matraz aforado**, la forma del sitio. En L71, «(o volumétrico)» por México; en Perú también se dice «fiola» |
| Nevera / refrigerador | heladera (2) | **nevera o refrigerador** en L119; «en frío» en L121 |
| Agregar / añadir | agregar (8) | **agregar**: se entiende en todos los países y es lo que usa el post de NaOH |
| Solución madre | solución madre (1) | **solución madre**, ya habitual en el sitio |
| TRIS | TRIS (1) | **TRIS**, como en la calculadora de buffers y la tabla de pKa |
| Rotular | rotular (1) | **rotular**: el post de NaOH ya usa «rotulada» |

## Párrafos a dividir o reescribir
Ningún párrafo supera las 90 palabras ni las 4 oraciones. Solo hace falta reescribir uno:

- «Henderson-Hasselbalch usa concentraciones, pero el pH real…» (L87) — unas 63 palabras, con una frase de 37. Propuesta:
  > La ecuación de Henderson-Hasselbalch usa concentraciones, pero el pH real depende de las actividades de los iones (sus concentraciones efectivas). En el fosfato esa diferencia es importante, porque el HPO₄²⁻ tiene carga −2. A 0,1 M, el pKa₂ aparente baja a valores cercanos a 6,8–6,9. Como consecuencia, el pH medido puede quedar varias décimas por debajo del calculado: en el ejemplo, alrededor de 7,0–7,1 en lugar de 7,4.

Términos sin definir en su primera aparición: «pKa» (L17/L25), «fuerza iónica» (L92) e «isotónico» (L113). Basta una aclaración breve entre paréntesis en cada uno.

## Secciones internas (solo errores claros)
- **L9, slug:** dice `/posts/…`; la ruta real es `/blog/posts/como-preparar-tampon-fosfato.html`.
- **L132, LinkedIn:** «“perfecto” en papel» → «“perfecto” en el papel».
- **L146, LinkedIn:** «#química analítica» se corta en el espacio y repite «#química» → «#químicaanalítica».
- **L152, nota:** si esa línea pasa a la página de la calculadora, usar «desviarse» en lugar de «correrse», que en España tiene un doble sentido sexual.

## Para el revisor técnico
No son correcciones de estilo:
- **L138, LinkedIn:** «la masa casi se triplica» no cuadra con las cifras del artículo: 21,96 g frente a 8,70 g es unas 2,5 veces.
- **L134, LinkedIn:** da un pKa aparente «cerca de 6,8»; el artículo dice «6,8–6,9».

No edité ningún archivo.
</details>

<details><summary>Revisor SEO</summary>

# Revisión SEO — borrador «Cómo preparar un tampón fosfato»

Archivo revisado: `/tmp/claude-0/s/775928119179/scratchpad/tampon/borrador.md`. No edité nada. Conté los largos a mano, carácter por carácter.

## Resumen

**Keyword principal:** «cómo preparar un tampón fosfato». Variante corta con más potencial: «tampón fosfato pH 7,4» / «buffer fosfato pH 7,4».

**Veredicto: conviene publicarlo como post separado, pero no como está.** Hay que convertirlo en una receta (gramos por sal, hidratos, soluciones madre, ajuste de pH) y quitarle la teoría que ya tiene la herramienta.

**Puntos críticos**
1. **Canibalización.** El title y dos H2 repiten «Henderson-Hasselbalch», que es la keyword de `calculadora-buffers.html`.
2. **La receta no da el pH que promete.** El propio borrador dice que el ejemplo «a pH 7,4» mide 7,0–7,1 (línea 87). Esos gramos irían al fragmento destacado. Hay que resolverlo con el revisor técnico antes de fijar cifras en la meta, el primer párrafo, la FAQ o la tarjeta OG.
3. **El title mide 78 caracteres** (89 con « | QuimCalc»).
4. **No hay respuesta directa al principio** ni enlaces en los primeros H2. Los tres enlaces están al final, con URL absoluta.
5. **El texto del CTA es falso.** Dice que la calculadora da «la relación base/ácido y las concentraciones». En ese modo solo da la relación (`herramientas/js/buffers.js`, líneas 169–190).

**Sin comprobar:** no tuve acceso a Search Console ni a volúmenes de búsqueda. Antes de publicar conviene consultar en OpenSEO «tampón fosfato», «buffer fosfato», «buffer de fosfatos», «tampón fosfato pH 7,4» y «PBS».

## Canibalización

### Qué cubre hoy `quimcalc/herramientas/calculadora-buffers.html`
- **Title:** «Calculadora de Buffers Henderson-Hasselbalch | QuimCalc». **H1:** «Calculadora de Buffers».
- **H2:** Ka y pKa (293), significado del pKa (323), ecuación de Henderson-Hasselbalch (351), elegir el ácido (375), tabla de pKa (390), **«Cómo preparar un buffer paso a paso» (419)**, verificar el pH con electrodo (468) y FAQ (478).
- **Ejemplo resuelto:** 500 mL de buffer **acetato** a pH 5,0 y 0,1 mol/L (líneas 422–466).
- **No resuelve un tampón fosfato a pH 7,4.** El fosfato aparece solo como dato: líneas 104 y 483 (FAQ), 320, 384 y 405–407 (tabla).
- En `quimcalc/` tampoco hay ninguna página en español con esa receta, ni menciones de PBS.

### Solapamiento del borrador

| Sección del borrador | En la herramienta | Qué hacer |
|---|---|---|
| Qué es un tampón (19) | FAQ (483) y elegir el ácido (375) | Reducir a 2–3 frases, centradas en el fosfato |
| La ecuación de Henderson-Hasselbalch (34) | H2 completo (351) y el mismo despeje (433–453) | Quitar el H2; una línea de fórmula dentro del cálculo y enlace |
| Ejemplo a pH 7,4 (49) | No está | **Núcleo del post** |
| Soluciones madre (76) | No está | Subir a H2 y ampliar con una tabla |
| pH medido y calculado (85) | Parcial y genérico (468) | Mantener, solo para fosfato |
| Error 6, fuera de rango (102) | FAQ 1 y 3 | Una frase |
| FAQ «¿Buffer, tampón…?» (106) | FAQ (509) | Quitar; pasar los sinónimos al texto |

### Por qué un post separado
- **La intención es distinta:** la herramienta atiende «calculadora» y el concepto; el post, una receta concreta.
- **Hay precedentes en el sitio:** Beer-Lambert se mantuvo como post al sacarle lo que ya tenía la herramienta (informe del 13/12). `como-preparar-hcl-1m-desde-hcl-37` también es una receta que convive con su calculadora.
- **El riesgo es real:** el 11/12, 17 de 23 posts no estaban indexados, casi todos por tratar lo mismo que una herramienta. Con la teoría actual, este repetiría el patrón.

### Condiciones y plan B
- No poner «Henderson-Hasselbalch» en title, H1 ni H2, ni «calculadora de buffers» en el title.
- No agregar un ejemplo de fosfato a pH 7,4 a la herramienta: solo una frase con enlace al post.
- Si a las 6–8 semanas sigue sin indexar, llevar la receta a la herramienta con un 301, como en la fusión.
- **Mejora de fondo:** la «receta de tampón en gramos» ya figura como pendiente en `revisiones/herramientas-2026-11-05.md` (líneas 151 y 250). Con ese modo, el CTA del post sería mucho más fuerte.

### Corrección a la ficha del borrador (línea 13)
Dice que la calculadora «no tiene un artículo que la acompañe». Lo tenía: es el que se fusionó.

## Title y meta

| | Texto | Largo |
|---|---|---|
| Title actual | Cómo preparar un tampón fosfato (buffer) paso a paso con Henderson-Hasselbalch | 78 (89 con marca) |
| **Alternativa A** | Cómo preparar un tampón fosfato (buffer) pH 7,4 \| QuimCalc | 58 |
| Alternativa B | Tampón fosfato pH 7,4 (buffer): cómo prepararlo \| QuimCalc | 58 |
| Alternativa C | Buffer fosfato (tampón) pH 7,4: receta en gramos \| QuimCalc | 59 |
| Meta actual | Aprende a preparar un tampón fosfato con Henderson-Hasselbalch: cálculo de sales, ejemplo resuelto a pH 7,4 y errores comunes. Calculadora gratis. | 146 |
| **Alternativa A** | Cuánto NaH₂PO₄ y Na₂HPO₄ pesar para 1 L de tampón fosfato 0,1 M a pH 7,4, según la sal sea anhidra o hidratada. Ejemplo resuelto y calculadora gratis. | 150 |
| Alternativa B | ¿Cuántos gramos de cada sal lleva un buffer fosfato (tampón) a pH 7,4? Cálculo para 1 L, tabla de sales hidratadas y cómo ajustar el pH sin pasarte. | 148 |
| Alternativa C | Receta de tampón fosfato 0,1 M a pH 7,4 para 1 L: masas de cada sal, mezcla de soluciones madre y por qué el pHmetro marca menos de lo calculado. | 145 |

**Recomendación:** title A con meta A. El title lleva la keyword exacta, las dos variantes regionales y un número. La meta aporta lo que el title no dice. Ninguna alternativa fija gramos, así que sirven aunque cambie el cálculo.

La meta debe ser idéntica en `description`, `og:description`, `twitter:description`, el JSON-LD `Article` y `data/posts.json`.

**Slug:** mantener `como-preparar-tampon-fosfato`. Es corto, lleva la keyword, sigue la serie `como-preparar-…` y no choca con ningún redirect de `vercel.json`. La ruta correcta es `/blog/posts/…`, no `/posts/…` como dice la ficha.

## Keyword y variantes
- **España:** tampón fosfato, disolución reguladora (o tampón) de fosfato.
- **Latinoamérica:** buffer fosfato, buffer de fosfatos, solución amortiguadora o reguladora.
- **Uso:** «tampón fosfato» como término base, «buffer» en title, H1 y primer párrafo, y las otras una vez en `#por-que-fosfato`.
- **En el borrador:** la keyword está en el título, pero el primer párrafo no responde la pregunta.

**Primer párrafo propuesto** (gramos por confirmar):
> Para preparar 1 L de **tampón fosfato** (buffer fosfato) 0,1 M a pH 7,4 se disuelven [X] g de NaH₂PO₄·H₂O y [Y] g de Na₂HPO₄ anhidro en unos 800 mL de agua, se ajusta el pH con NaOH o HCl diluidos y se afora a 1 L.

## Encabezados propuestos

**H1:** Cómo preparar un tampón fosfato (buffer) a pH 7,4: cuánto pesar y ejemplo de 1 L

| Nivel | id | Texto |
|---|---|---|
| H2 | `cuanto-pesar` | Cuánto fosfato pesar para 1 L de tampón 0,1 M a pH 7,4 (tabla: sal, masa molar, gramos) |
| H2 | `por-que-fosfato` | Por qué el fosfato sirve cerca de pH 7 |
| H2 | `calculo` | Cómo calcular las masas paso a paso |
| H2 | `procedimiento` | Procedimiento: disolver, ajustar el pH y aforar |
| H2 | `soluciones-madre` | Cómo mezclar dos soluciones madre (tabla de volúmenes por pH) |
| H2 | `ph-medido` | Por qué el pH medido sale más bajo que el calculado |
| H2 | `errores-comunes` | Errores comunes al preparar un tampón fosfato (un H3 por error) |
| H2 | `preguntas-frecuentes` | Preguntas frecuentes (un H3 por pregunta) |
| H2 | `fuentes-consultadas` | Fuentes consultadas |

En el borrador, el título del artículo es un H2 al mismo nivel que sus secciones. «Calculalo en segundos con QuimCalc» no debe ser un H2, sino el bloque `div.cta-herramienta`.

## Hallazgos

| # | Prioridad | Área | Problema | Propuesta |
|---|---|---|---|---|
| 1 | Alta | Canibalización | Teoría repetida con la herramienta | Aplicar la tabla de solapamiento |
| 2 | Alta | Fragmento destacado | Los gramos (5,34 y 8,70) salen de pKa 7,20, y el texto admite que a 0,1 M el aparente es 6,8–6,9 | Que el revisor técnico decida entre calcular con el pKa aparente o presentarlos como punto de partida. De memoria, las tablas publicadas dan cerca de 77 mL de Na₂HPO₄ y 23 mL de NaH₂PO₄ para pH 7,4 a 0,1 M, frente a 61,3 y 38,7 del borrador. Verificar con la fuente |
| 3 | Alta | Title | 78 caracteres | Alternativa A |
| 4 | Alta | Coherencia del sitio | La herramienta dice que el pH real difiere «0.05 a 0.1 unidades» (línea 471) **y** que si la corrección supera 0,2 hay que revisar reactivos y electrodo (línea 475). Las dos frases contradicen el post; la nota interna solo menciona la primera | Aclarar en ambas que en fosfato 0,1 M la diferencia es mayor. Lo mismo en `quimcalc/en/tools/buffer-calculator.html`, líneas 479 y 483 |
| 5 | Alta | CTA | Atribuye a la calculadora algo que no hace | Texto propuesto más abajo |
| 6 | Alta | Enlaces | Ninguno en los dos primeros H2, ninguno a posts, URL absolutas | Ver «Enlaces internos» |
| 7 | Media | Contenido | Las masas por hidrato están en un párrafo (línea 74) | Tabla `tabla-referencia` en el primer H2; es lo que promete la meta |
| 8 | Media | Contenido | Las soluciones madre solo cubren pH 7,4 | Tabla de pH 6,2 a 8,2 con valores publicados, no calculados con pKa 7,20 |
| 9 | Media | FAQ | 6 preguntas, una repetida | Las 5 de abajo |
| 10 | Media | Idioma | Voseo en todo el texto y «heladera» | Tú o impersonal; «nevera o refrigerador» |
| 11 | Baja | Fuentes | «Fuentes sugeridas para citar» | Lista en `#fuentes-consultadas`, con edición y año |

No van a la página: «Datos SEO» (5–13), LinkedIn (130–148) y «Nota para Sebastián» (150–152).

## Imagen, tarjeta OG y categoría

**Imagen existente sin uso: sí.** `quimcalc/blog/posts/img/pka-buffers.webp` era la del post fusionado y hoy ninguna página la referencia. Se ve a 1774 × 887 (confirmar al poner `width`/`height`). Muestra un electrodo de pH en un vaso, y el recorte de la tarjeta OG funciona: ya se usó en la tarjeta vieja.
- Conviene renombrarla a `como-preparar-tampon-fosfato.webp`. Es la imagen principal: `loading="eager"`.
- **Alt:** «Electrodo de pH sumergido en un vaso de precipitados con solución incolora, sujeto a un soporte junto a un pHmetro en una mesa de laboratorio».
- **Alternativa:** `img/como-calcular-el-ph.webp` (1536 × 1024, también sin uso). Es más luminosa y muestra matraces, pero el vaso con el electrodo quedaría en el borde del recorte OG.
- **Ideal a futuro:** dos sales blancas pesadas, balanza y pHmetro.
- No reutilizar `img/og/que-es-el-pka-y-como-usar-buffers.jpg`: lleva el título viejo.

**og_highlight:** `{"valor": "pH 7,4 · 0,1 M", "texto": "cuánto pesar para 1 L"}`. Si se confirman los gramos, «X g + Y g» atrae más.

**Categoría:** «Química básica» (`#1A5C38`), igual que HCl 1 M y solución estándar.

## Enlaces internos

**Existentes en el borrador (línea 126):** `calculadora-buffers`, `masa-molar` y `tabla-pka`. Los tres archivos existen. Hay que pasarlos a ruta relativa. También existen los otros cuatro destinos que nombra la ficha.

### Faltantes en el post

| Anchor | Destino | Dónde |
|---|---|---|
| calculadora de buffers | `../../herramientas/calculadora-buffers.html` | `#cuanto-pesar`, además del CTA |
| tabla de pKa | `../../herramientas/tabla-pka.html` | `#por-que-fosfato` |
| calculadora de solución desde sólido | `../../herramientas/solucion-desde-solido.html` | `#calculo`, al pasar a gramos (corrige por pureza) |
| masa molar de la sal hidratada | `../../herramientas/masa-molar.html` | Bajo la tabla de sales (acepta hidratos con «·») |
| aforar sin error de paralaje | `como-preparar-soluciones-estandar-correctamente.html#aforo-sin-paralaje` | `#procedimiento` |
| fórmula de dilución C₁V₁ = C₂V₂ | `formula-dilucion-c1v1-c2v2.html` | `#soluciones-madre` |
| molaridad del ácido fosfórico al 85 % | `como-preparar-hcl-1m-desde-hcl-37.html#tabla-reactivos` | FAQ del ácido fosfórico |

**CTA:** «Escribe el pH que buscas y el pKa₂ del fosfato, y la calculadora de buffers te da la relación base/ácido para repartir las dos sales. Es gratis y no requiere registro.» Botón: «Calcular la relación base/ácido →».

### Entrantes (en `quimcalc/`)

| Prioridad | Archivo y línea | Anchor | Cambio |
|---|---|---|---|
| Alta | `herramientas/calculadora-buffers.html`, tras 466 | cómo preparar un tampón fosfato a pH 7,4 | Párrafo nuevo: «Si lo que necesitas es fosfato, mira…» |
| Alta | `herramientas/calculadora-buffers.html`, tras 528 | Cómo preparar un tampón fosfato (buffer) a pH 7,4 | `<li>` en «Para profundizar»: «cuánto pesar de cada sal, anhidra o hidratada, y cómo ajustar el pH» |
| Alta | `herramientas/tabla-pka.html`, tras 495 | Cómo preparar un tampón fosfato | `<li>`: «del pKa₂ del fosfórico a los gramos de cada sal» |
| Alta | `herramientas/solucion-desde-solido.html`, tras 351 | Cómo preparar un tampón fosfato | `<li>`: «un ejemplo con dos sales y sus hidratos» |
| Media | `blog/posts/como-preparar-soluciones-estandar-correctamente.html`, tras 574 | → Cómo preparar un tampón fosfato | Barra lateral |
| Media | `blog/posts/como-preparar-hcl-1m-desde-hcl-37.html`, tras 592 | → Cómo preparar un tampón fosfato | Barra lateral |
| Baja | `herramientas/calculadora-ph.html`, tras 535 | Cómo preparar un tampón fosfato | `<li>` |
| Baja | `herramientas/masa-molar.html`, tras 310 | Cómo preparar un tampón fosfato | `<li>`, por los hidratos |

- **Portada:** sumarlo a `HOME_BLOG` (`scripts/sync_indexes.py`, línea 422), que se usa para dar enlaces a posts sin indexar. En la portada inglesa no aparece mientras no haya traducción.
- **Versión inglesa:** `build_profundizar_en.py` copiará los `<li>` nuevos con el enlace al post en español y la marca «(in Spanish)». Es lo previsto, pero conviene saberlo antes de correrlo.

## Datos estructurados, canonical y OG

### Estado actual de la plantilla
- **Sin AdSense.** `scripts/chequeo_publicacion.py` tiene `ADSENSE_ACTIVO = False` y falla si la etiqueta aparece.
- **Consent Mode v2:** dos bloques `default` en `denied` (por región y resto del mundo) antes de gtag.js, y `js/consent-banner.js`.
- Copiar el `<head>` de `estandarizacion-naoh-factor-correccion.html` tal como está hoy, no de una copia anterior.

### Para este post
- **Canonical y `og:url`:** `https://quimcalc.com/blog/posts/como-preparar-tampon-fosfato.html`. `og:type` = `article`, `og:site_name` = `QuimCalc`, Twitter Card = `summary_large_image`.
- **Sin versión inglesa:** quitar el bloque hreflang, `og:locale:alternate` y el enlace EN del header. Dejar solo `og:locale` = `es_ES`, como en `dureza-agua-gran-rosario.html`.
- **Article:** `headline` igual al H1, `datePublished` y `dateModified` con la fecha real de publicación, mismo `author` y `publisher`.
- **FAQPage:** las 5 preguntas, con el mismo texto que la FAQ visible y Unicode en lugar de HTML.
- **BreadcrumbList:** Inicio › Blog › «Tampón fosfato».
- **HowTo: no agregarlo.** Hay procedimiento real, pero Google ya no muestra ese resultado enriquecido y ninguna página del sitio lo usa.

### Entrada para `data/posts.json`
```json
{
  "slug": "como-preparar-tampon-fosfato",
  "title": "Cómo preparar un tampón fosfato (buffer) a pH 7,4: cuánto pesar y ejemplo de 1 L",
  "description": "Cuánto NaH₂PO₄ y Na₂HPO₄ pesar para 1 L de tampón fosfato 0,1 M a pH 7,4, según la sal sea anhidra o hidratada. Ejemplo resuelto y calculadora gratis.",
  "category": "Química básica",
  "category_color": "#1A5C38",
  "date": "<mes y año de publicación>",
  "date_sort": "<AAAA-MM-DD>",
  "minutes": 7,
  "image": "img/como-preparar-tampon-fosfato.webp",
  "image_alt": "Electrodo de pH sumergido en un vaso de precipitados con solución incolora, sujeto a un soporte junto a un pHmetro en una mesa de laboratorio",
  "og_highlight": { "valor": "pH 7,4 · 0,1 M", "texto": "cuánto pesar para 1 L" }
}
```
`minutes` es una estimación: ajustarlo al texto final.

### Al publicar
1. **Planilla:** agregar el post a `PAGINAS` en `scripts/build_planillas.py` (tras la línea 81) con `preparacion-de-soluciones`, y correrlo con `--write`.
2. **Resto de los scripts:** `build_layout.py --write`, `build_og_images.mjs como-preparar-tampon-fosfato` (necesita Chromium), `build_profundizar_en.py --write`, `sync_indexes.py` y `chequeo_publicacion.py`.
3. **Search Console:** pedir la indexación.

## FAQ propuesta

Ninguna repite las seis de la herramienta. Entre 52 y 55 palabras cada una.

**¿Cuántos gramos de fosfato se pesan para 1 L de tampón 0,1 M a pH 7,4?**
Con pKa₂ = 7,20, el cálculo da 5,34 g de NaH₂PO₄·H₂O y 8,70 g de Na₂HPO₄ anhidro por litro. Es un punto de partida: a 0,1 M el pH medido queda por debajo de 7,4 y se corrige con NaOH diluido antes de aforar. Si la sal tiene otra hidratación, la masa cambia.
*(Cifras sujetas al hallazgo 2.)*

**¿Qué diferencia hay entre el tampón fosfato y el PBS?**
El PBS (tampón fosfato salino) es un tampón fosfato diluido, de unos 10 mmol/L, al que se agregan NaCl y KCl para que sea isotónico con las células. El tampón fosfato a secas lleva solo las sales de fosfato y suele prepararse más concentrado, por ejemplo 0,1 M. No son intercambiables en cultivo celular.

**¿Se puede usar fosfato de potasio en lugar de sodio?**
Sí. KH₂PO₄ (136,08 g/mol) y K₂HPO₄ (174,17 g/mol) regulan en el mismo rango de pH; solo hay que recalcular las masas. Las sales de potasio son más solubles en frío, pero el potasio precipita con el SDS y puede interferir en algunos ensayos, así que conviene seguir lo que indique el método.

**¿Se puede preparar un tampón fosfato con ácido fosfórico y NaOH?**
Sí. Se parte de la cantidad de H₃PO₄ que da la concentración total y se agrega NaOH, con agitación y pHmetro, hasta el pH buscado. Para pH 7,4 se consumen entre 1,6 y 1,8 mol de NaOH por mol de ácido. La mezcla se calienta: conviene dejarla enfriar antes del ajuste final y del aforo.

**¿Cuánto dura un tampón fosfato y por qué precipita en la nevera?**
En frasco cerrado y en la nevera o refrigerador dura varias semanas; si aparece turbidez o hay crecimiento, se descarta. Filtrarlo por 0,22 µm o esterilizarlo en autoclave alarga su vida útil. Los cristales en soluciones de 0,5 M o más son fosfato de sodio: se redisuelven al templar el frasco y agitar.

El revisor técnico debería validar los datos nuevos de estas respuestas: potasio y SDS, 1,6–1,8 mol de NaOH y filtración por 0,22 µm.
</details>

