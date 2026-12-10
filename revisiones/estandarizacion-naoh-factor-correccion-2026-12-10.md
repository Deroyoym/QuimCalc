# Revisión editorial — estandarizacion-naoh-factor-correccion — 2026-12-10

Artículo: borrador Word «Borrador_blog_QuimCalc_estandarización_de_NaOH_y_factor_de_corrección.docx» (convertido a `borrador.md`) · URL prevista: https://quimcalc.com/blog/posts/estandarizacion-naoh-factor-correccion.html

## Resumen
| Área | Críticos | Altos / imprecisos | Menores / sugerencias |
|---|---|---|---|
| Técnica | 2 | 5 | 7 |
| Estilo | 0 | 8 (regionalismos) + 5 (gramática) | 23 |
| SEO | 7 (prioridad alta) | 8 (media) | 4 (baja) |

Todos los números del ejemplo son correctos: 3 réplicas, media, s, CV, concentración real y vinagre. La calculadora da los mismos resultados y no muestra avisos. Los dos críticos técnicos son conceptuales: el error por no secar el KHP está al revés y la temperatura de secado contradice al post de soluciones estándar. En SEO, lo más urgente es el title, que tiene 87 caracteres, y repartir las búsquedas con la herramienta de factor de corrección para que no compitan entre sí. También hay que quitar las secciones internas del borrador antes de maquetar.

## 1. Críticos (corregir antes de cualquier otra cosa)
1. 🔢 **Error invertido al no secar el KHP** (técnico C1; el estilo también corrige «pesas» → «peses»). En «Errores comunes» dice que el factor «sale bajo», pero con KHP húmedo los moles reales son menos que los calculados, se gasta menos NaOH y el factor sale **alto**. → «No secar el KHP: la humedad hace que peses menos patrón del que crees; se gasta menos NaOH y el factor sale alto.»
2. **Temperatura de secado** (técnico C2). Dice «105–110 °C durante 1–2 horas», pero el post publicado como-preparar-soluciones-estandar dice 110–120 °C, y ACS/USP indican 120 °C durante 2 h. → «Seca el KHP en estufa a 110–120 °C durante 1–2 h (sin superar unos 125 °C) y déjalo enfriar en desecador.»
3. **Title de 87 caracteres** (SEO 1). Alternativas:
   - A «Estandarización de NaOH con biftalato: 3 réplicas | QuimCalc» (60, recomendada);
   - B «Estandarización de NaOH: factor paso a paso | QuimCalc» (54);
   - C «Estandarización de NaOH: cuánto pesar y factor | QuimCalc» (57).

   El H1 largo se mantiene.
4. **Canibalización con la herramienta** (SEO 2–3).
   - No empezar el title ni ningún H2 por «Factor de corrección».
   - Renombrar el H2 a «Por qué el NaOH no es un patrón primario».
   - Renombrar el H3 a «Cómo aplicar el factor: ejemplo con vinagre».
   - Quitar la FAQ «¿Cada cuánto…?».
5. **Respuesta directa al principio** (SEO 4). Abrir con un párrafo de ≤ 50 palabras que contenga «estandarización de NaOH». ⚠️ **Decisión del editor:** el texto que propone SEO dice «secado a 110 °C». Según C2, conviene escribir «secado a 110–120 °C» o simplemente «seco».
6. **Estructura** (SEO 5–7).
   - Quitar el H1 «Borrador…», la ficha SEO y el post de LinkedIn.
   - Poner `id` a los H2.
   - Usar `div.cta-herramienta` con un solo enlace.
   - Pasar las referencias a «Fuentes consultadas».
   - Pasar el enlace a la calculadora de la introducción a «Qué es el factor».
   - Usar enlaces relativos.

## 2. Importantes
**Técnica (imprecisiones)**
- **I1:** poner estados de agregación en las ecuaciones: (ac), (s), (g), (l).
- **I2 + estilo 26:** «valorar» es el término habitual en España, no en Latinoamérica. ⚠️ **Decisión del editor:**
  - técnico: «"Valorar" se usa en todos los países; "normalizar" y "factorizar" son más frecuentes en España, y "estandarizar" en Latinoamérica»;
  - estilo: «"Valorar", "normalizar" y "factorizar" son más comunes en España; "estandarizar", en Latinoamérica».

  La FAQ propuesta por SEO repite el error original y hay que corregirla igual.
- **I3 🔢:** pesar 0,45 g da 22,0 mL (44 % de la bureta), así que no cumple la regla del «50–90 %». → Cambiar la regla a «gastar al menos 20 mL (40–90 % de una bureta de 50 mL)». ⚠️ La FAQ de SEO repite «entre 0,45 y 0,55 g» y debe quedar coherente con esa regla.
- **I4:** el blanco debe usar el mismo volumen final (unos 75 mL) de agua libre de CO₂, con las mismas gotas de fenolftaleína.
- **I5:** explicar el error de carbonato. Depende del indicador, así que conviene estandarizar con el mismo indicador que se usará después. Para trabajo exacto, preparar la solución a partir de NaOH al 50 %.

**Estilo (regionalismos y gramática)**
- Mencionar ambos términos la primera vez que aparecen:
  - lentejas (o perlas);
  - solución (o disolución);
  - titulante (o agente valorante, en España);
  - desviación estándar (desviación típica, en España);
  - curar/enrasar → «enjuaga la bureta con la propia solución (curarla o ambientarla)… llévala a cero (enrásala)»;
  - celular → «móvil o celular», que también señala SEO 17.
- Correcciones gramaticales:
  - «más concentrada de lo previsto»;
  - «peses» (subjuntivo);
  - «tres matraces Erlenmeyer»;
  - «Las tres cosas que más…» y «apenas salga» (en el texto de LinkedIn).

**SEO**
- Meta: alternativas A, B (recomendada, 129 caracteres) y C (ver tabla en el anexo SEO).
- H2 con la keyword: «Cómo estandarizar NaOH con biftalato paso a paso».
- FAQ con 5 preguntas (sección 6).
- Errores comunes: pasar cada uno a H3.
- Enlaces faltantes:
  - como-preparar-soluciones-estandar (paso 1);
  - como-preparar-hcl-1m (FAQ HCl);
  - calculadora-normalidad (FAQ normalidad);
  - opcional: estadistica-laboratorio.
- Datos del post:
  - imagen 1536×864 con su alt;
  - `og_highlight`: «f = 0,9929» o «0,51 g»;
  - categoría existente «Análisis volumétrico», color #D97706.
- Enlaces entrantes:
  - prioridad alta: herramienta factor `#ejemplo-naoh-khp`, errores-comunes-titulacion, como-preparar-soluciones-estandar;
  - prioridad media: HCl 1 M, calculadora-titulacion, formula-dilucion;
  - prioridad baja: que-es-la-molaridad, presupuesto-incertidumbre.

## 3. Menores y sugerencias
- Sugerencias técnicas:
  - S1 🔢: usar 204,22 g/mol en todo el texto y aclarar que la calculadora muestra 204,222;
  - S2: aclarar que la calculadora muestra f = 0,99285;
  - S3 🔢: «unos 0,7 %, igual a 1/f − 1»;
  - S4: citar la farmacopea del rango 0,970–1,030, o dejarlo genérico;
  - S5: r = mol de titulante por mol de patrón (2 para HCl/Na₂CO₃; 0,4 para KMnO₄/oxalato);
  - S6: la IUPAC desaconseja la normalidad;
  - S7: agua hervida unos 5 min y enfriada tapada.
- Estilo: el resto de la tabla de la sección 5 (puntuación, claridad, comillas angulares, «por ejemplo,», «opcional, pero», subíndices con `<sub>`, definir «patrón primario», «título» y «pesar por diferencia»).
- SEO:
  - byline «Por Sebastián Yedro», «Diciembre 2026», «8 min de lectura»;
  - resumen en el header;
  - no usar HowTo.

## 4. Ejemplos recalculados

### Ejemplo 1: masa molar del KHP (C₈H₅KO₄)
- Datos del artículo: 204,22 g/mol (L100, L128) y 204,222 g/mol (L182).
- Recalculado con las masas atómicas de masas-atomicas.js (C 12,011; H 1,008; K 39,098; O 15,999):
  ```python
  M = 8*12.011 + 5*1.008 + 39.098 + 4*15.999
  ```
  → 204,222 g/mol. La calculadora rellena el campo con `Number(masa.toFixed(3))` y muestra 204,222.
- Veredicto: ✅ correcto (las dos formas son válidas; ver la sugerencia S1 sobre la coherencia).

### Ejemplo 2: cuánto pesar para unos 25 mL de NaOH 0,1 M
- Resultado del artículo: «≈ 0,51 g de KHP». Rango de pesada: «entre 0,45 y 0,55 g».
- Recalculado:
  ```python
  0.1*0.025*204.222                      # 0.510555 g
  for m in (0.45, 0.55): m*0.9995/204.222/0.1*1000   # 22.0 mL ; 26.9 mL
  ```
  → 0,5106 g ≈ 0,51 g ✅. Pero 0,45 g gasta 22,0 mL, que es el 44 % de una bureta de 50 mL: queda por debajo del «50 %–90 %» que el propio artículo recomienda (hallazgo I3).
- Veredicto: ✅ el cálculo es correcto; el rango de pesada es incoherente con la regla.

### Ejemplo 3: tres réplicas (P = 99,95 %, V_blanco = 0,03 mL, C nominal = 0,1 mol/L)
- Datos del artículo: (0,4987 g; 24,62 mL), (0,5214 g; 25,71 mL), (0,5093 g; 25,15 mL).
- Resultados del artículo:

| Réplica | n | V neto | C | f |
|---|---|---|---|---|
| 1 | 0,0024407 | 24,59 | 0,09926 | 0,9926 |
| 2 | 0,0025518 | 25,68 | 0,09937 | 0,9937 |
| 3 | 0,0024926 | 25,12 | 0,09923 | 0,9923 |

  Media 0,9929; s = 0,00075; CV = 0,08 %; C real = 0,09929 mol/L.
- Recalculado:
  ```python
  import statistics as st
  M=204.222; P=99.95; Vb=0.03
  data=[(0.4987,24.62),(0.5214,25.71),(0.5093,25.15)]
  fs=[]
  for m,V in data:
      n=m*P/100/M; C=n/((V-Vb)/1000); fs.append(C/0.1)
  st.mean(fs), st.stdev(fs), 100*st.stdev(fs)/st.mean(fs)
  ```
  Resultados por réplica:

| Réplica | n | V neto | C | f |
|---|---|---|---|---|
| 1 | 0,0024407 | 24,59 | 0,099257 | 0,99257 |
| 2 | 0,0025518 | 25,68 | 0,099370 | 0,99370 |
| 3 | 0,0024926 | 25,12 | 0,099228 | 0,99228 |

  → media 0,992851; s = 0,0007515; CV = 0,0757 %; C real = 0,099285 mol/L.
  - Con M = 204,22 la media sale 0,992861: igual con 4 decimales.
  - Sin blanco, f = 0,9917: el blanco sí cambia el resultado.
- Veredicto: ✅ correcto. Todos los valores redondean bien con 4 decimales en f y 4 cifras significativas en C. La desviación estándar (n − 1) es la misma que usa el JS.

### Ejemplo 4: el mismo ejemplo en la calculadora
- Entradas: par naoh-khp (M 204,222; r = 1), C nominal 0,1, pureza 99,95, blanco 0,03 y las 3 réplicas.
- Fórmula del JS (L172–173): `C = m*(P/100)/Mp * r / ((V - Vb)/1000)`. Es idéntica a la del artículo con r = 1.
- Salida esperada, con `QCFormato.num` a 5 cifras significativas:
  - f = 0,99285
  - C real = 0,099285 mol/L
  - desvío estándar = 0,000751 (3 cifras)
  - CV = 0,0757 %
  - réplicas: f = 0,99257 / 0,99370 / 0,99228
- Avisos: ninguno. n = 3, CV < 0,2, f dentro de 0,95–1,05, P ≥ 90, todos los V netos > 10 mL y todas las masas > 0,1 g.
- Veredicto: ⚠️ redondeo. Es el mismo resultado, pero la calculadora muestra 0,99285 y el artículo 0,9929 (sugerencia S2).

### Ejemplo 5: uso del factor con vinagre (2,00 mL de muestra, 16,60 mL gastados)
- Resultados del artículo:
  - n = 0,0016482 mol; 0,09898 g; 4,95 g/100 mL
  - sin el factor, 4,98 g/100 mL
  - diferencia «0,7 %»
- Recalculado:
  ```python
  n=0.09929*0.01660          # 0.00164821
  g=n*60.052                 # 0.098979 g
  g/2.00*100                 # 4.9489 -> 4.95
  0.1*0.01660*60.052/2*100   # 4.9843 -> 4.98
  (1/0.992851-1)*100         # 0.72 %
  (4.98-4.95)/4.95*100       # 0.61 %
  ```
- Veredicto: ⚠️ redondeo. 4,95 y 4,98 son correctos. El «0,7 %» es correcto como diferencia real (0,72 %), pero si el lector lo calcula con los valores redondeados que se muestran le sale 0,6 % (sugerencia S3).

### Verificación adicional: pH en el punto de equivalencia
```python
import math
n=0.5106*0.9995/204.222; c=n/0.075; Kb=1e-14/10**-5.41   # pKa2 ftálico 5,41
14+math.log10(math.sqrt(Kb*c))
```
→ pH 8,97. ✅ «cerca de 9» es correcto.


## 5. Tabla de correcciones de estilo

| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 1 | Formato | Cabecera (l. 3) | «Dec 10, 2026 · @…» | «10 de diciembre de 2026 · …» | Fecha en formato inglés que viene de la conversión desde Word. |
| 2 | Regionalismo | 1.er párrafo (l. 42) | «Si preparas NaOH 0,1 M pesando las lentejas, tu solución» | «Si preparas NaOH 0,1 M pesando las lentejas (o perlas), tu solución» | «Lentejas» se usa sobre todo en España. En parte de LATAM se dice «perlas», «pastillas» o «pellets». Se mencionan ambos solo la primera vez. |
| 3 | Claridad | 1.er párrafo (l. 44) | «así que la masa que pesas no es toda NaOH.» | «así que no toda la masa que pesas es NaOH.» | «Toda» concuerda con «masa» y choca con «el NaOH». El orden propuesto se entiende mejor. |
| 4 | Regionalismo (y claridad) | 1.er párrafo (l. 45-46) | «Por eso, antes de usarla como titulante, hay que estandarizarla» | «Por eso, antes de usar la solución como titulante (o agente valorante, como se dice en España), hay que estandarizarla» | Es la primera vez que aparece la familia titulación/valoración, así que van ambos términos. Después, solo «titular/titulación». Además, «usarla» podía referirse a «la masa», que es el sustantivo más cercano. |
| 5 | Claridad | 1.er párrafo (l. 46-47) | «contra un patrón primario y calcular su **factor de corrección**» | «contra un patrón primario (una sustancia muy pura y estable que se puede pesar con exactitud) y calcular su **factor de corrección**» | La guía pide definir cada término técnico la primera vez que aparece, y «patrón primario» no se define hasta mucho después. |
| 6 | Regionalismo | 2.º párrafo (l. 49) | «por qué el biftalato de potasio es el patrón más usado» | «por qué el biftalato de potasio (ftalato ácido de potasio) es el patrón más usado» | Es la primera mención en el cuerpo y los sinónimos no llegan hasta el H2 «El patrón primario». Prioridad baja: si se prefiere, basta con la definición del H2. |
| 7 | Regionalismo | H2 «Qué es el factor…» (l. 57-58) | «concentración nominal de una solución para obtener su concentración real» | «concentración nominal de una solución (o disolución) para obtener su concentración real» | Solución (LATAM) / disolución (España): se citan ambos la primera vez y después solo «solución». Lo pongo en la frase de definición para no recargar la entrada en negrita. |
| 8 | Puntuación | l. 63, 213, 267-268 (y ficha, l. 31-32) | «rotulada "NaOH 0,1 M" con», «el NaOH "0,1 M" tiene», «"Normalizar" y "factorizar"…» | «rotulada «NaOH 0,1 M» con», «el NaOH «0,1 M» tiene», «Normalizar» y «factorizar»… | Las comillas rectas vienen de Word. En español se usan comillas angulares, como en la propia guía. |
| 9 | Gramática | H2 «Qué es el factor…» (l. 64-65) | «está más concentrada que lo previsto» | «está más concentrada de lo previsto» | Cuando el segundo término es una oración, el comparativo se construye con «de lo». |
| 10 | Formato | Lista «Por qué hay que estandarizar» (l. 79-80) | «y forma carbonato de sodio: 2 / NaOH + CO₂ → Na₂CO₃ + H₂O» | «2&nbsp;NaOH + CO<sub>2</sub> → Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O» | El salto de línea separa el coeficiente de la fórmula. Hace falta un espacio de no separación. Al maquetar, los subíndices Unicode del cuerpo se pasan a `<sub>` (esto vale para todo el artículo). |
| 11 | Claridad | Lista, punto 3 (l. 83-84) | «sigue absorbiendo CO₂ y pierde título.» | «sigue absorbiendo CO₂ y pierde título (es decir, baja su concentración efectiva).» | «Título» no se define y vuelve a aparecer en la FAQ («mantiene su título»). |
| 12 | Claridad | H2 «La fórmula…» (l. 115-116) | «son iguales a los moles de KHP pesados» | «son iguales a los moles del KHP pesado» | Lo que se pesa es el KHP, no los moles. |
| 13 | Ortografía | H2 «La fórmula…» (l. 122) | «Donde:» | «donde:» | La frase sigue a la fórmula y continúa la misma oración, así que va en minúscula. |
| 14 | Puntuación | H2 «La fórmula…» (l. 135) | «(por ejemplo HCl con carbonato de sodio, donde la relación es 2:1)» | «(por ejemplo, HCl con carbonato de sodio, donde la relación es 2:1)» | «Por ejemplo» lleva coma detrás, como en las l. 69 y 289. |
| 15 | Claridad | H2 «Cuánto biftalato pesar» (l. 147-148) | «con balanza analítica (0,1 mg) y anota la masa exacta: no hace falta que sea exactamente 0,5100 g» | «con balanza analítica (resolución de 0,1 mg) y anota la masa exacta: no hace falta que sea justo 0,5100 g» | Evita repetir «exacta… exactamente» y aclara qué significa «(0,1 mg)». |
| 16 | Claridad | Procedimiento, paso 2 (l. 156) | «**Prepara el NaOH** con agua recién hervida» | «**Prepara la solución de NaOH** con agua recién hervida» | Lo que se prepara con agua es la solución, no el reactivo sólido. |
| 17 | Claridad | Procedimiento, paso 2 (l. 157-158) | «el vidrio se ataca lentamente con soluciones alcalinas.» | «las soluciones alcalinas atacan lentamente el vidrio.» | Voz pasiva innecesaria con un agente introducido por «con». |
| 18 | Claridad | Procedimiento, paso 3 (l. 160) | «(≈ 0,51 g cada una) por diferencia, directamente en tres» | «(≈ 0,51 g cada una) por diferencia (pesando el pesasustancias antes y después de verter cada porción), directamente en tres» | «Pesar por diferencia» es un término técnico que no se ha definido. |
| 19 | Gramática | Procedimiento, paso 3 (l. 161) | «directamente en tres Erlenmeyer de 250 mL» | «directamente en tres matraces Erlenmeyer de 250 mL» | Falta el sustantivo y la forma no tiene plural. Como nombre común sería «erlenmeyers», en minúscula. |
| 20 | Regionalismo | Procedimiento, paso 5 (l. 166-167) | «**Cura y enrasa la bureta** con la solución de NaOH, sin burbujas en la punta.» | «**Enjuaga la bureta** dos o tres veces con la propia solución de NaOH (lo que se llama curarla o ambientarla), llénala y llévala a cero (enrásala), sin burbujas en la punta.» | «Curar» el material es un término de LATAM y en España no se entiende igual. «Enrasar» se usa sobre todo en España. En una bureta, «llevar a cero» es lo más claro. Después de esta mención, conviene usar una sola forma. |
| 21 | Claridad | Procedimiento, paso 6 (l. 170-171) | «Un rosa intenso indica que te pasaste.» | «Un rosa intenso indica que te pasaste del punto final.» | Sin el complemento queda demasiado coloquial e impreciso. |
| 22 | Puntuación | Procedimiento, paso 7 (l. 173) | «**Haz un blanco** (opcional pero recomendable)» | «**Haz un blanco** (opcional, pero recomendable)» | Va coma antes de la adversativa «pero». |
| 23 | Regionalismo | Ejemplo, paso 6 (l. 210) | «f medio = **0,9929** · desviación estándar = 0,00075» | «f medio = **0,9929** · desviación estándar (desviación típica, en España) = 0,00075» | Es un término técnico que cambia entre España y LATAM, así que van ambos en la primera mención. |
| 24 | Gramática | Errores comunes, «No secar el KHP» (l. 239-240) | «la humedad hace que pesas menos patrón del que crees» | «la humedad hace que peses menos patrón del que crees» | «Hacer que» exige subjuntivo. |
| 25 | Claridad | Errores comunes, «Olvidar la pureza» (l. 251-252) | «con un KHP de 99,5 % el error ya es de 0,5 %.» | «si no se corrige por pureza, con un KHP del 99,5 % el error ya es del 0,5 %.» | Explicita la condición. Además, con porcentajes lo natural es usar artículo («del 99,5 %»). |
| 26 | Regionalismo | FAQ 1 (l. 267-268) y su respuesta en el JSON-LD | «"Normalizar" y "factorizar" son más comunes en España; "estandarizar" y "valorar", en Latinoamérica.» | «Valorar», «normalizar» y «factorizar» son más comunes en España; «estandarizar», en Latinoamérica. | «Valorar/valoración» es el término habitual en España, como indica el propio encargo («titulación/valoración»). Conviene que lo confirme el editor. |
| 27 | Puntuación | FAQ 3 (l. 280) | «Revisa primero los cálculos, la pureza y el secado del patrón y la lectura de la bureta.» | «Revisa primero los cálculos, la pureza y el secado del patrón, y la lectura de la bureta.» | Con dos «y» seguidas, la frase es ambigua. La coma separa los tres elementos. |
| 28 | Claridad | FAQ 4 (l. 288) | «Sí, pero solo si el HCl ya fue estandarizado contra un patrón primario» | «Sí, pero solo si antes se estandarizó el HCl contra un patrón primario» | Voz pasiva innecesaria. |
| 29 | Terminología | FAQ 5 (l. 296) | «de un ácido débil (el biftalato) con una base fuerte» | «de un ácido débil (el KHP) con una base fuerte» | Después de la definición, el texto corrido usa «KHP». «Biftalato» se puede mantener en el H1, los H2 y el enunciado de las preguntas por búsqueda. |
| 30 | Claridad | FAQ 6 (l. 302-306) | «Una solución en polietileno bien tapado, idealmente con un tubo de cal sodada que retenga el CO₂, mantiene su título varias semanas, pero lo habitual es…» | «Guardada en un frasco de polietileno bien tapado, idealmente con un tubo de cal sodada que retenga el CO₂, la solución mantiene su título varias semanas. Aun así, lo habitual es verificarla con una frecuencia fija y antes de análisis críticos.» | La frase tiene 35 palabras. Además, «bien tapado» concordaba con «polietileno» en lugar de con el frasco. |
| 31 | Formato | CTA (l. 314) | «la media y el CV %» | «la media y el CV (%)» | «CV %» puede leerse como si fueran dos magnitudes. |
| 32 | Puntuación | CTA (l. 317-318) | «Es gratis, sin registro, y funciona» | «Es gratis, no requiere registro y funciona» | La enumeración no lleva coma antes de «y», y los tres elementos quedan con una estructura paralela. |
| 33 | Regionalismo | CTA (l. 318) | «y funciona desde el celular.» | «y funciona desde el móvil o el celular.» (o «desde el teléfono») | Celular (LATAM) / móvil (España). |
| 34 | Gramática | LinkedIn (l. 349) | «Tres cosas que más arruinan una estandarización:» | «Las tres cosas que más arruinan una estandarización:» | Con el superlativo relativo «que más», hace falta el artículo. |
| 35 | Formato | LinkedIn (l. 341-343, 349-350, 357, 362) | «🔹 3 réplicas… 🔹 Factor medio…», «1️⃣ No secar… 2️⃣…», «\#QuímicaAnalítica», «\[link al artículo\]» | Cada viñeta y cada número en su propia línea. Quitar las barras invertidas: «#QuímicaAnalítica», «[link al artículo]». | La conversión desde Word juntó las listas en una sola línea y dejó caracteres de escape. |
| 36 | Gramática | LinkedIn, nota (l. 359) | «(publicarlo vos apenas sale el post)» | «(publicarlo vos apenas salga el post)» | Con valor de futuro, «apenas» exige subjuntivo. No marco el voseo porque es intencional. |


## 6. FAQ propuesta

> ⚠️ Texto de SEO con dos ajustes técnicos pendientes: P1 debe corregirse según I2 (decisión del editor) y P2 debe alinearse con I3 (regla de «al menos 20 mL»).


**¿Es lo mismo estandarizar, valorar, normalizar y factorizar?**
Sí. En la práctica de laboratorio son sinónimos: todos designan el proceso de determinar la concentración exacta de una solución titulándola contra un patrón primario. «Normalizar» y «factorizar» son más comunes en España; «estandarizar» y «valorar», en Latinoamérica. El resultado siempre se expresa como concentración real o como factor de corrección.

**¿Cuánto biftalato de potasio hay que pesar para estandarizar NaOH 0,1 M?**
Con una bureta de 50 mL conviene gastar unos 25 mL, así que se pesan alrededor de 0,51 g de biftalato de potasio (m = 0,1 mol/L × 0,025 L × 204,22 g/mol). Basta con pesar entre 0,45 y 0,55 g en balanza analítica y anotar la masa exacta con cuatro decimales.

**¿El factor de corrección cambia si trabajo con normalidad en vez de molaridad?**
Para el NaOH, no: tiene un solo OH⁻, así que 0,1 M y 0,1 N son la misma concentración y el factor es idéntico. En general, el factor no depende de la unidad siempre que la concentración nominal y la real se expresen igual. En reactivos con varios equivalentes, conviene revisar la normalidad antes de comparar.

**¿Qué hago si el factor sale fuera de 0,95–1,05?**
Primero revisa los cálculos, la pureza y el secado del patrón y la lectura de la bureta. Si todo está bien, la solución se preparó con una concentración muy distinta de la nominal. Puedes corregirla agregando NaOH concentrado o agua y volver a estandarizarla, o prepararla de nuevo desde el principio.

**¿Puedo estandarizar NaOH con HCl en lugar de biftalato?**
Sí, pero solo si el HCl ya se estandarizó contra un patrón primario, por ejemplo carbonato de sodio. En ese caso el HCl actúa como patrón secundario y la incertidumbre del resultado es mayor, porque se suman los errores de las dos valoraciones. Con el biftalato de potasio la trazabilidad es directa y el cálculo, más simple.

En la versión visible, la cuarta pregunta puede enlazar a `../../herramientas/calculadora-normalidad.html` o a `normalidad-vs-molaridad.html`, y la quinta a `como-preparar-hcl-1m-desde-hcl-37.html`. Se quitan las preguntas «¿Cada cuánto hay que volver a estandarizar el NaOH?» (se solapa con errores-comunes-titulacion y con soluciones estándar) y «¿Por qué se usa fenolftaleína…?» (ya cubierta en el cuerpo).
## 7. Checklist de aplicación
- [x] 🔢 C1: «el factor sale alto» (+ «peses»)
- [x] C2: secado 110–120 °C, 1–2 h, sin superar 125 °C, desecador
- [x] Title A elegido = og:title = twitter:title
- [x] Meta B elegida = og/twitter description = posts.json
- [x] Párrafo de respuesta directa (temperatura alineada con C2)
- [x] Renombrar H2 «Por qué el NaOH no es un patrón primario», H3 «Cómo aplicar el factor: ejemplo con vinagre», H2 «Cómo estandarizar NaOH con biftalato paso a paso»
- [x] Ids en H2 + índice lateral; «Fuentes consultadas»
- [x] Quitar ficha SEO, H1 «Borrador» y bloque LinkedIn del HTML
- [x] CTA como div.cta-herramienta; enlace de la intro → H2 «Qué es el factor»; enlaces relativos
- [x] I1: estados de agregación con <sub>
- [x] I2: «valorar se usa en todos los países» (elegido por el editor)
- [x] 🔢 I3: regla «al menos 20 mL (40–90 %)»
- [x] I4: blanco ≈ 75 mL agua libre de CO₂
- [x] I5: párrafo sobre el error de carbonato y NaOH 50 %
- [x] 🔢 S1: 204,22 g/mol uniforme (nota 204,222 en calculadora)
- [x] S2, S3 🔢, S4, S5, S6, S7
- [x] Correcciones de estilo 1–33 (34–36 son del texto de LinkedIn, que no va al sitio). La 6 (sinónimos del biftalato en la intro) se aplicó con «ftalato ácido de potasio»; la 29 se aplicó en la FAQ 5 original, que se reemplazó por la de SEO
- [x] Errores comunes como H3
- [x] FAQ de 5 preguntas = FAQPage JSON-LD
- [x] Enlaces nuevos: soluciones estándar, HCl 1 M, calculadora-normalidad (y opcional estadística)
- [x] Enlaces entrantes (alta / media / baja)
- [x] posts.json (categoría Análisis volumétrico #D97706, og_highlight, image_alt) + sync_indexes.py
- [ ] Imagen 1536×864 + OG con build_og_images.mjs (pendiente: falta la imagen)
- [x] Verificar JSON-LD, largos, enlaces, batería y chequeo de publicación


Notas de aplicación:
- og_highlight: «f = 0,9929» / «tu NaOH «0,1 M» tiene 0,09929 mol/L».
- La FAQ «¿Por qué fenolftaleína…?» se quitó y su contenido (naranja de metilo) pasó al cuerpo; la de «¿Cada cuánto…?» se fusionó con el error 6.
- S4: se dejó genérico («algunos procedimientos internos y farmacopeas»), sin nombrar una farmacopea concreta.
- Opcional no aplicado: enlace a estadistica-laboratorio (para no exceder el número de enlaces).

## Anexos: informes originales
<details><summary>Revisor técnico</summary>

# Revisión técnica: borrador `estandarizacion-naoh-factor-correccion`
Archivo revisado: /tmp/claude-0/-home-user-QuimCalc/89dcf180-5b77-5e55-98e1-96ec294f1622/scratchpad/naoh/borrador.md
Comparado con estos archivos:
- /home/user/QuimCalc/quimcalc/herramientas/factor-correccion-estandarizacion.html
- /home/user/QuimCalc/quimcalc/herramientas/js/factor-correccion-estandarizacion.js
- /home/user/QuimCalc/quimcalc/herramientas/js/masas-atomicas.js
- /home/user/QuimCalc/quimcalc/js/formato-numero.js
- /home/user/QuimCalc/quimcalc/blog/posts/como-preparar-soluciones-estandar-correctamente.html
- /home/user/QuimCalc/quimcalc/blog/posts/errores-comunes-titulacion.html

No he editado ningún archivo.

## Resumen
2 críticos · 5 imprecisos · 7 sugerencias. Ejemplos numéricos recalculados: 5. Correctos: 4. El quinto tiene una diferencia de redondeo menor.

Todos los números del ejemplo de 3 réplicas son correctos: moles, V neto, C, f, media, s y CV. La calculadora da el mismo resultado sin mostrar ningún aviso. Los dos críticos son conceptuales y no afectan a ningún número del ejemplo:
- el sentido del error por no secar el KHP está invertido;
- la temperatura de secado contradice al post existente.

## Ejemplos recalculados

### Ejemplo 1: masa molar del KHP (C₈H₅KO₄)
- Datos del artículo: 204,22 g/mol (L100, L128) y 204,222 g/mol (L182).
- Recalculado con las masas atómicas de masas-atomicas.js (C 12,011; H 1,008; K 39,098; O 15,999):
  ```python
  M = 8*12.011 + 5*1.008 + 39.098 + 4*15.999
  ```
  → 204,222 g/mol. La calculadora rellena el campo con `Number(masa.toFixed(3))` y muestra 204,222.
- Veredicto: ✅ correcto (las dos formas son válidas; ver la sugerencia S1 sobre la coherencia).

### Ejemplo 2: cuánto pesar para unos 25 mL de NaOH 0,1 M
- Resultado del artículo: «≈ 0,51 g de KHP». Rango de pesada: «entre 0,45 y 0,55 g».
- Recalculado:
  ```python
  0.1*0.025*204.222                      # 0.510555 g
  for m in (0.45, 0.55): m*0.9995/204.222/0.1*1000   # 22.0 mL ; 26.9 mL
  ```
  → 0,5106 g ≈ 0,51 g ✅. Pero 0,45 g gasta 22,0 mL, que es el 44 % de una bureta de 50 mL: queda por debajo del «50 %–90 %» que el propio artículo recomienda (hallazgo I3).
- Veredicto: ✅ el cálculo es correcto; el rango de pesada es incoherente con la regla.

### Ejemplo 3: tres réplicas (P = 99,95 %, V_blanco = 0,03 mL, C nominal = 0,1 mol/L)
- Datos del artículo: (0,4987 g; 24,62 mL), (0,5214 g; 25,71 mL), (0,5093 g; 25,15 mL).
- Resultados del artículo:

| Réplica | n | V neto | C | f |
|---|---|---|---|---|
| 1 | 0,0024407 | 24,59 | 0,09926 | 0,9926 |
| 2 | 0,0025518 | 25,68 | 0,09937 | 0,9937 |
| 3 | 0,0024926 | 25,12 | 0,09923 | 0,9923 |

  Media 0,9929; s = 0,00075; CV = 0,08 %; C real = 0,09929 mol/L.
- Recalculado:
  ```python
  import statistics as st
  M=204.222; P=99.95; Vb=0.03
  data=[(0.4987,24.62),(0.5214,25.71),(0.5093,25.15)]
  fs=[]
  for m,V in data:
      n=m*P/100/M; C=n/((V-Vb)/1000); fs.append(C/0.1)
  st.mean(fs), st.stdev(fs), 100*st.stdev(fs)/st.mean(fs)
  ```
  Resultados por réplica:

| Réplica | n | V neto | C | f |
|---|---|---|---|---|
| 1 | 0,0024407 | 24,59 | 0,099257 | 0,99257 |
| 2 | 0,0025518 | 25,68 | 0,099370 | 0,99370 |
| 3 | 0,0024926 | 25,12 | 0,099228 | 0,99228 |

  → media 0,992851; s = 0,0007515; CV = 0,0757 %; C real = 0,099285 mol/L.
  - Con M = 204,22 la media sale 0,992861: igual con 4 decimales.
  - Sin blanco, f = 0,9917: el blanco sí cambia el resultado.
- Veredicto: ✅ correcto. Todos los valores redondean bien con 4 decimales en f y 4 cifras significativas en C. La desviación estándar (n − 1) es la misma que usa el JS.

### Ejemplo 4: el mismo ejemplo en la calculadora
- Entradas: par naoh-khp (M 204,222; r = 1), C nominal 0,1, pureza 99,95, blanco 0,03 y las 3 réplicas.
- Fórmula del JS (L172–173): `C = m*(P/100)/Mp * r / ((V - Vb)/1000)`. Es idéntica a la del artículo con r = 1.
- Salida esperada, con `QCFormato.num` a 5 cifras significativas:
  - f = 0,99285
  - C real = 0,099285 mol/L
  - desvío estándar = 0,000751 (3 cifras)
  - CV = 0,0757 %
  - réplicas: f = 0,99257 / 0,99370 / 0,99228
- Avisos: ninguno. n = 3, CV < 0,2, f dentro de 0,95–1,05, P ≥ 90, todos los V netos > 10 mL y todas las masas > 0,1 g.
- Veredicto: ⚠️ redondeo. Es el mismo resultado, pero la calculadora muestra 0,99285 y el artículo 0,9929 (sugerencia S2).

### Ejemplo 5: uso del factor con vinagre (2,00 mL de muestra, 16,60 mL gastados)
- Resultados del artículo:
  - n = 0,0016482 mol; 0,09898 g; 4,95 g/100 mL
  - sin el factor, 4,98 g/100 mL
  - diferencia «0,7 %»
- Recalculado:
  ```python
  n=0.09929*0.01660          # 0.00164821
  g=n*60.052                 # 0.098979 g
  g/2.00*100                 # 4.9489 -> 4.95
  0.1*0.01660*60.052/2*100   # 4.9843 -> 4.98
  (1/0.992851-1)*100         # 0.72 %
  (4.98-4.95)/4.95*100       # 0.61 %
  ```
- Veredicto: ⚠️ redondeo. 4,95 y 4,98 son correctos. El «0,7 %» es correcto como diferencia real (0,72 %), pero si el lector lo calcula con los valores redondeados que se muestran le sale 0,6 % (sugerencia S3).

### Verificación adicional: pH en el punto de equivalencia
```python
import math
n=0.5106*0.9995/204.222; c=n/0.075; Kb=1e-14/10**-5.41   # pKa2 ftálico 5,41
14+math.log10(math.sqrt(Kb*c))
```
→ pH 8,97. ✅ «cerca de 9» es correcto.

## Hallazgos

| # | Severidad | Ubicación | Fragmento citado | Problema | Corrección propuesta |
|---|---|---|---|---|---|
| C1 | **Crítico** | Errores comunes, L239–240 | «No secar el KHP: la humedad hace que pesas menos patrón del que crees y el factor sale bajo.» | El sentido está invertido. Con KHP húmedo, los moles reales son menos que los calculados, así que se gasta menos NaOH. Como C = n_calculado / V, la concentración y el factor salen **altos**. | «No secar el KHP: la humedad hace que peses menos patrón del que crees; se gasta menos NaOH y el factor sale **alto**.» |
| C2 | **Crítico** (incoherencia con un post publicado) | Procedimiento, paso 1, L153 | «Seca el KHP en estufa a 105–110 °C durante 1–2 horas» | Contradice a como-preparar-soluciones-estandar-correctamente.html (L281): «a 110–120 °C durante 1–2 h (sin superar unos 125 °C, porque empieza a descomponerse)». También contradice el criterio pedido (110–120 °C). Las especificaciones ACS/USP del KHP patrón indican 120 °C durante 2 h. | «Seca el KHP en estufa a 110–120 °C durante 1–2 h (sin superar unos 125 °C) y déjalo enfriar en desecador.» |
| I1 | Impreciso | Patrón primario, L105; Por qué estandarizar, L79–80 | «KHC₈H₄O₄ + NaOH → KNaC₈H₄O₄ + H₂O» / «2 NaOH + CO₂ → Na₂CO₃ + H₂O» | Faltan los estados de agregación (guía 3.3). La calculadora usa la forma iónica con (ac). | «KHC₈H₄O₄(ac) + NaOH(ac) → KNaC₈H₄O₄(ac) + H₂O(l)», o en forma iónica «HC₈H₄O₄⁻(ac) + OH⁻(ac) → C₈H₄O₄²⁻(ac) + H₂O(l)». Para el sólido: «2 NaOH(s) + CO₂(g) → Na₂CO₃(s) + H₂O(l)». En el HTML, con `<sub>`. Mantener (ac) en todo el artículo, como la calculadora. |
| I2 | Impreciso | FAQ 1, L267–268 (y su copia en FAQPage) | «"Normalizar" y "factorizar" son más comunes en España; "estandarizar" y "valorar", en Latinoamérica.» | En España «valorar», «valoración» y «disolución valorada» son los términos normales; la propia calculadora dice «disolución valorada, en España». Atribuir «valorar» a Latinoamérica es inexacto. | «"Valorar" se usa en todos los países; "normalizar" y "factorizar" son más frecuentes en España, y "estandarizar" en Latinoamérica.» |
| I3 | Impreciso | Cuánto pesar, L141–147 | «gaste entre el 50 % y el 90 % de la bureta» … «Pesa entre 0,45 y 0,55 g» | 0,45 g gasta 22,0 mL, es decir, el 44 % de una bureta de 50 mL: no cumple la regla del propio texto. El ejemplo también la roza (24,59 mL en la réplica 1). | Cambiar la regla a «gastar al menos 20 mL (40–90 % de una bureta de 50 mL)», o subir el rango de pesada a 0,51–0,90 g. Lo más simple es la primera opción. |
| I4 | Impreciso | Procedimiento, paso 7, L173–174 | «titula 50 mL de agua con el mismo indicador» | El blanco debe reproducir el volumen final y la cantidad de indicador. En el punto final hay unos 75 mL (50 mL de agua y unos 25 mL de NaOH), y el agua debe ser la misma agua libre de CO₂. | «titula el mismo volumen de agua libre de CO₂ (unos 75 mL, el volumen final aproximado) con las mismas gotas de fenolftaleína y resta ese volumen.» |
| I5 | Impreciso | Por qué estandarizar, L79–84; errores comunes | «Las lentejas comerciales ya traen una fracción de carbonato» / «sigue absorbiendo CO₂ y pierde título» | No explica el error de carbonato, que se pidió verificar. Con fenolftaleína, el CO₃²⁻ solo pasa a HCO₃⁻: consume 1 H⁺ por cada 2 OH⁻ perdidos. Si después la solución se usa con un indicador ácido (naranja de metilo), el error cambia de signo o tamaño. Lo que dice el texto no es falso, pero está incompleto para un analista. | Agregar: «El carbonato produce un error que depende del indicador. Por eso conviene estandarizar con el mismo indicador con que se usará la solución. Para trabajo exacto, se prepara a partir de NaOH al 50 % decantado o filtrado, donde el Na₂CO₃ es insoluble.» |
| S1 | Sugerencia | L100/L128 frente a L182 | «204,22 g/mol» / «M = 204,222 g/mol» | Dos precisiones distintas para el mismo dato. | Usar 204,22 g/mol en todo el texto y aclarar en el ejemplo que la calculadora muestra 204,222. Con 4 decimales, f no cambia (0,99285 frente a 0,99286). |
| S2 | Sugerencia | Ejemplo, L210–213 | «f medio = 0,9929 · desviación estándar = 0,00075 · CV = 0,08 %» | La calculadora muestra «f = 0,99285», «0,000751» y «0,0757 %». El lector puede creer que algo no coincide. | Añadir: «La calculadora muestra f = 0,99285 (5 cifras significativas); redondeado a cuatro decimales, 0,9929.» |
| S3 | Sugerencia | Uso del factor, L231 | «La diferencia (0,7 %)» | Con los valores mostrados (4,98 y 4,95) sale 0,6 %; el 0,72 % sale de 1/f − 1. | «La diferencia (unos 0,7 %, igual a 1/f − 1)», o mostrar 4,949 y 4,984. |
| S4 | Sugerencia | Qué es el factor, L68–69 | «Algunas farmacopeas … (por ejemplo, 0,970–1,030)» | No da fuente. Hasta donde sé, el rango 0,970–1,030 es el de la Farmacopea Japonesa, pero hay que confirmarlo antes de nombrarla. Es coherente con la calculadora. | Citar la farmacopea concreta o dejarlo como «algunos procedimientos internos y farmacopeas». |
| S5 | Sugerencia | Fórmula, L135–137 | «multiplicar los moles de patrón por la relación estequiométrica correspondiente» | No dice en qué sentido va la relación. Para KMnO₄ con oxalato, r = 0,4, no 2,5. | «… por r = mol de titulante por mol de patrón (2 para HCl con Na₂CO₃; 0,4 para KMnO₄ con oxalato)», como en la calculadora. |
| S6 | Sugerencia | FAQ normalidad, L272–274 | «0,1 M y 0,1 N son la misma concentración» | Es correcto para el NaOH. Conviene añadir que la IUPAC desaconseja la normalidad, para no reforzar «0,1 N» como unidad preferente. | Añadir media frase: «la normalidad está en desuso (IUPAC recomienda mol/L)». |
| S7 | Sugerencia | Procedimiento, paso 2, L156–157 | «agua recién hervida y enfriada (libre de CO₂)» | Es correcto. Conviene añadir que se enfríe tapada (o con tubo de cal sodada) para que no vuelva a absorber CO₂. | «… hervida unos 5 min y enfriada tapada.» |

**Afirmaciones verificadas sin objeciones:**
- ✅ El NaOH no es patrón primario: higroscópico y carbonatación.
- ✅ KHP: pureza ≥ 99,95 % en calidad patrón; estable y no higroscópico; masa molar alta; un único protón ácido, relación 1:1.
- ✅ Fenolftaleína: viraje 8,2–10, incoloro a rosa. Es coherente con errores-comunes-titulacion.html (L242).
- ✅ Naranja de metilo: 3,1–4,4, daría un punto final muy anticipado.
- ✅ Punto final: rosa pálido que persiste ≥ 30 s (coherente con errores-comunes-titulacion.html, L271). Un rosa intenso indica exceso: más V y factor bajo.
- ✅ Agua con CO₂: consume NaOH, factor bajo.
- ✅ Pureza de 99,5 % ignorada: 0,5 % de error.
- ✅ CV ≤ 0,2 % como criterio orientativo. Coincide con la calculadora (`avisoCV`, `cv > 0.2`) y con errores-comunes-titulacion.html (L198 y L320). No hay contradicción con el 0,5 % de ese post, que se refiere a análisis de rutina.
- ✅ Rango del factor 0,95–1,05 / 0,970–1,030 y cuatro decimales: coincide con el JS (`avisoRango`) y con la FAQ de la calculadora.
- ✅ Conservación: frasco de polietileno porque el vidrio se ataca; tubo de cal sodada.
- ✅ Frecuencia semanal o mensual y siempre con una solución nueva: es razonable y queda presentado como orientativo.
- ✅ Estandarizar con HCl solo si el HCl ya fue estandarizado: es patrón secundario y aumenta la incertidumbre.
- ✅ La FAQ de corrección (agregar NaOH concentrado o agua y reestandarizar) es correcta.
- ✅ Lo que el artículo dice de la calculadora es correcto:
  - hasta 5 réplicas (`NREP = 5`);
  - pureza y blanco;
  - factor por réplica, media y CV;
  - pares NaOH/KHP, HCl/Na₂CO₃, HCl/bórax, EDTA/CaCO₃ y tiosulfato/yodato, todos presentes en `PARES`.
- ✅ La calculadora de titulación (`masa = M × V_muestra × PM`) sirve para el cálculo del vinagre.
- ✅ Los posts enlazados existen: normalidad-vs-molaridad.html, dixon-o-grubbs-test-valores-anomalos.html y errores-comunes-titulacion.html.

## Cálculos verificados
Estos valores se pueden mantener o editar con seguridad. Cualquier otro necesita una nueva verificación.

- ✅ M(KHP) = 204,22 g/mol / 204,222 g/mol.
- ✅ m = 0,1 × 0,025 × 204,22 ≈ 0,51 g (0,5106 g).
- ✅ Rango 0,45–0,55 g → 22,0–26,9 mL. El cálculo es correcto, pero el rango es incoherente con la regla del 50 % (I3).
- ✅ Réplica 1: n = 0,0024407 mol; V neto 24,59 mL = 0,02459 L; C = 0,09926 mol/L; f₁ = 0,9926.
- ✅ Réplica 2: n = 0,0025518 mol; V neto 25,68 mL; C = 0,09937 mol/L; f = 0,9937.
- ✅ Réplica 3: n = 0,0024926 mol; V neto 25,12 mL; C = 0,09923 mol/L; f = 0,9923.
- ✅ f medio 0,9929; s = 0,00075; CV = 0,08 %; C real = 0,09929 mol/L. Los mismos valores salen en la calculadora sin avisos.
- ✅ Ejemplo 0,1 M con f = 0,9929 → 0,09929 mol/L (L63).
- ✅ Vinagre:
  - n = 0,0016482 mol
  - 0,09898 g
  - 4,95 g/100 mL
  - sin el factor, 4,98 g/100 mL
  - diferencia 0,7 %, aunque 0,6 % con los valores redondeados (S3)
  - M(ácido acético) = 60,05 g/mol
- ✅ pH en el punto de equivalencia ≈ 9 (8,97).
- ✅ Error por una pureza de 99,5 %: 0,5 %.
- ✅ Las cifras del post de LinkedIn (0,9929; CV 0,08 %; 0,09929 mol/L; 4,98 % frente a 4,95 %) coinciden con las del cuerpo.
</details>

<details><summary>Corrector de estilo</summary>

# Corrección de estilo: borrador.md (estandarización de NaOH)

Archivo revisado: /tmp/claude-0/-home-user-QuimCalc/89dcf180-5b77-5e55-98e1-96ec294f1622/scratchpad/naoh/borrador.md
Guía aplicada: /home/user/QuimCalc/.claude/guia-editorial.md
No he editado ningún archivo.

## Resumen
Hay 36 correcciones: 32 de estilo y 4 de formato. Las de estilo son 1 de ortografía, 5 de gramática, 5 de puntuación, 0 de voseo, 8 de regionalismos, 12 de claridad y 1 de terminología.

**Tratamiento detectado:** el artículo usa **tú** de forma uniforme y no tiene voseo. El post de LinkedIn final está en voseo rioplatense a propósito («pesás», «titulás», «informás», «vos», «acá», «así nomás», «chupa»). Ahí solo he revisado ortografía, gramática y claridad.

Comprobaciones sin incidencias:
- Las tildes de los interrogativos («Qué es», «Por qué», «Cuánto», «Cómo») están bien.
- Todas las preguntas llevan «¿».
- Los números usan coma decimal, sin punto de miles.
- Los «%» llevan espacio y los rangos llevan «–».
- «mL» es uniforme y «masa molar» se usa siempre (no aparece «peso molecular»).

## Correcciones
| # | Tipo | Ubicación | Fragmento original | Corrección | Motivo |
|---|---|---|---|---|---|
| 1 | Formato | Cabecera (l. 3) | «Dec 10, 2026 · @…» | «10 de diciembre de 2026 · …» | Fecha en formato inglés que viene de la conversión desde Word. |
| 2 | Regionalismo | 1.er párrafo (l. 42) | «Si preparas NaOH 0,1 M pesando las lentejas, tu solución» | «Si preparas NaOH 0,1 M pesando las lentejas (o perlas), tu solución» | «Lentejas» se usa sobre todo en España. En parte de LATAM se dice «perlas», «pastillas» o «pellets». Se mencionan ambos solo la primera vez. |
| 3 | Claridad | 1.er párrafo (l. 44) | «así que la masa que pesas no es toda NaOH.» | «así que no toda la masa que pesas es NaOH.» | «Toda» concuerda con «masa» y choca con «el NaOH». El orden propuesto se entiende mejor. |
| 4 | Regionalismo (y claridad) | 1.er párrafo (l. 45-46) | «Por eso, antes de usarla como titulante, hay que estandarizarla» | «Por eso, antes de usar la solución como titulante (o agente valorante, como se dice en España), hay que estandarizarla» | Es la primera vez que aparece la familia titulación/valoración, así que van ambos términos. Después, solo «titular/titulación». Además, «usarla» podía referirse a «la masa», que es el sustantivo más cercano. |
| 5 | Claridad | 1.er párrafo (l. 46-47) | «contra un patrón primario y calcular su **factor de corrección**» | «contra un patrón primario (una sustancia muy pura y estable que se puede pesar con exactitud) y calcular su **factor de corrección**» | La guía pide definir cada término técnico la primera vez que aparece, y «patrón primario» no se define hasta mucho después. |
| 6 | Regionalismo | 2.º párrafo (l. 49) | «por qué el biftalato de potasio es el patrón más usado» | «por qué el biftalato de potasio (ftalato ácido de potasio) es el patrón más usado» | Es la primera mención en el cuerpo y los sinónimos no llegan hasta el H2 «El patrón primario». Prioridad baja: si se prefiere, basta con la definición del H2. |
| 7 | Regionalismo | H2 «Qué es el factor…» (l. 57-58) | «concentración nominal de una solución para obtener su concentración real» | «concentración nominal de una solución (o disolución) para obtener su concentración real» | Solución (LATAM) / disolución (España): se citan ambos la primera vez y después solo «solución». Lo pongo en la frase de definición para no recargar la entrada en negrita. |
| 8 | Puntuación | l. 63, 213, 267-268 (y ficha, l. 31-32) | «rotulada "NaOH 0,1 M" con», «el NaOH "0,1 M" tiene», «"Normalizar" y "factorizar"…» | «rotulada «NaOH 0,1 M» con», «el NaOH «0,1 M» tiene», «Normalizar» y «factorizar»… | Las comillas rectas vienen de Word. En español se usan comillas angulares, como en la propia guía. |
| 9 | Gramática | H2 «Qué es el factor…» (l. 64-65) | «está más concentrada que lo previsto» | «está más concentrada de lo previsto» | Cuando el segundo término es una oración, el comparativo se construye con «de lo». |
| 10 | Formato | Lista «Por qué hay que estandarizar» (l. 79-80) | «y forma carbonato de sodio: 2 / NaOH + CO₂ → Na₂CO₃ + H₂O» | «2&nbsp;NaOH + CO<sub>2</sub> → Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O» | El salto de línea separa el coeficiente de la fórmula. Hace falta un espacio de no separación. Al maquetar, los subíndices Unicode del cuerpo se pasan a `<sub>` (esto vale para todo el artículo). |
| 11 | Claridad | Lista, punto 3 (l. 83-84) | «sigue absorbiendo CO₂ y pierde título.» | «sigue absorbiendo CO₂ y pierde título (es decir, baja su concentración efectiva).» | «Título» no se define y vuelve a aparecer en la FAQ («mantiene su título»). |
| 12 | Claridad | H2 «La fórmula…» (l. 115-116) | «son iguales a los moles de KHP pesados» | «son iguales a los moles del KHP pesado» | Lo que se pesa es el KHP, no los moles. |
| 13 | Ortografía | H2 «La fórmula…» (l. 122) | «Donde:» | «donde:» | La frase sigue a la fórmula y continúa la misma oración, así que va en minúscula. |
| 14 | Puntuación | H2 «La fórmula…» (l. 135) | «(por ejemplo HCl con carbonato de sodio, donde la relación es 2:1)» | «(por ejemplo, HCl con carbonato de sodio, donde la relación es 2:1)» | «Por ejemplo» lleva coma detrás, como en las l. 69 y 289. |
| 15 | Claridad | H2 «Cuánto biftalato pesar» (l. 147-148) | «con balanza analítica (0,1 mg) y anota la masa exacta: no hace falta que sea exactamente 0,5100 g» | «con balanza analítica (resolución de 0,1 mg) y anota la masa exacta: no hace falta que sea justo 0,5100 g» | Evita repetir «exacta… exactamente» y aclara qué significa «(0,1 mg)». |
| 16 | Claridad | Procedimiento, paso 2 (l. 156) | «**Prepara el NaOH** con agua recién hervida» | «**Prepara la solución de NaOH** con agua recién hervida» | Lo que se prepara con agua es la solución, no el reactivo sólido. |
| 17 | Claridad | Procedimiento, paso 2 (l. 157-158) | «el vidrio se ataca lentamente con soluciones alcalinas.» | «las soluciones alcalinas atacan lentamente el vidrio.» | Voz pasiva innecesaria con un agente introducido por «con». |
| 18 | Claridad | Procedimiento, paso 3 (l. 160) | «(≈ 0,51 g cada una) por diferencia, directamente en tres» | «(≈ 0,51 g cada una) por diferencia (pesando el pesasustancias antes y después de verter cada porción), directamente en tres» | «Pesar por diferencia» es un término técnico que no se ha definido. |
| 19 | Gramática | Procedimiento, paso 3 (l. 161) | «directamente en tres Erlenmeyer de 250 mL» | «directamente en tres matraces Erlenmeyer de 250 mL» | Falta el sustantivo y la forma no tiene plural. Como nombre común sería «erlenmeyers», en minúscula. |
| 20 | Regionalismo | Procedimiento, paso 5 (l. 166-167) | «**Cura y enrasa la bureta** con la solución de NaOH, sin burbujas en la punta.» | «**Enjuaga la bureta** dos o tres veces con la propia solución de NaOH (lo que se llama curarla o ambientarla), llénala y llévala a cero (enrásala), sin burbujas en la punta.» | «Curar» el material es un término de LATAM y en España no se entiende igual. «Enrasar» se usa sobre todo en España. En una bureta, «llevar a cero» es lo más claro. Después de esta mención, conviene usar una sola forma. |
| 21 | Claridad | Procedimiento, paso 6 (l. 170-171) | «Un rosa intenso indica que te pasaste.» | «Un rosa intenso indica que te pasaste del punto final.» | Sin el complemento queda demasiado coloquial e impreciso. |
| 22 | Puntuación | Procedimiento, paso 7 (l. 173) | «**Haz un blanco** (opcional pero recomendable)» | «**Haz un blanco** (opcional, pero recomendable)» | Va coma antes de la adversativa «pero». |
| 23 | Regionalismo | Ejemplo, paso 6 (l. 210) | «f medio = **0,9929** · desviación estándar = 0,00075» | «f medio = **0,9929** · desviación estándar (desviación típica, en España) = 0,00075» | Es un término técnico que cambia entre España y LATAM, así que van ambos en la primera mención. |
| 24 | Gramática | Errores comunes, «No secar el KHP» (l. 239-240) | «la humedad hace que pesas menos patrón del que crees» | «la humedad hace que peses menos patrón del que crees» | «Hacer que» exige subjuntivo. |
| 25 | Claridad | Errores comunes, «Olvidar la pureza» (l. 251-252) | «con un KHP de 99,5 % el error ya es de 0,5 %.» | «si no se corrige por pureza, con un KHP del 99,5 % el error ya es del 0,5 %.» | Explicita la condición. Además, con porcentajes lo natural es usar artículo («del 99,5 %»). |
| 26 | Regionalismo | FAQ 1 (l. 267-268) y su respuesta en el JSON-LD | «"Normalizar" y "factorizar" son más comunes en España; "estandarizar" y "valorar", en Latinoamérica.» | «Valorar», «normalizar» y «factorizar» son más comunes en España; «estandarizar», en Latinoamérica. | «Valorar/valoración» es el término habitual en España, como indica el propio encargo («titulación/valoración»). Conviene que lo confirme el editor. |
| 27 | Puntuación | FAQ 3 (l. 280) | «Revisa primero los cálculos, la pureza y el secado del patrón y la lectura de la bureta.» | «Revisa primero los cálculos, la pureza y el secado del patrón, y la lectura de la bureta.» | Con dos «y» seguidas, la frase es ambigua. La coma separa los tres elementos. |
| 28 | Claridad | FAQ 4 (l. 288) | «Sí, pero solo si el HCl ya fue estandarizado contra un patrón primario» | «Sí, pero solo si antes se estandarizó el HCl contra un patrón primario» | Voz pasiva innecesaria. |
| 29 | Terminología | FAQ 5 (l. 296) | «de un ácido débil (el biftalato) con una base fuerte» | «de un ácido débil (el KHP) con una base fuerte» | Después de la definición, el texto corrido usa «KHP». «Biftalato» se puede mantener en el H1, los H2 y el enunciado de las preguntas por búsqueda. |
| 30 | Claridad | FAQ 6 (l. 302-306) | «Una solución en polietileno bien tapado, idealmente con un tubo de cal sodada que retenga el CO₂, mantiene su título varias semanas, pero lo habitual es…» | «Guardada en un frasco de polietileno bien tapado, idealmente con un tubo de cal sodada que retenga el CO₂, la solución mantiene su título varias semanas. Aun así, lo habitual es verificarla con una frecuencia fija y antes de análisis críticos.» | La frase tiene 35 palabras. Además, «bien tapado» concordaba con «polietileno» en lugar de con el frasco. |
| 31 | Formato | CTA (l. 314) | «la media y el CV %» | «la media y el CV (%)» | «CV %» puede leerse como si fueran dos magnitudes. |
| 32 | Puntuación | CTA (l. 317-318) | «Es gratis, sin registro, y funciona» | «Es gratis, no requiere registro y funciona» | La enumeración no lleva coma antes de «y», y los tres elementos quedan con una estructura paralela. |
| 33 | Regionalismo | CTA (l. 318) | «y funciona desde el celular.» | «y funciona desde el móvil o el celular.» (o «desde el teléfono») | Celular (LATAM) / móvil (España). |
| 34 | Gramática | LinkedIn (l. 349) | «Tres cosas que más arruinan una estandarización:» | «Las tres cosas que más arruinan una estandarización:» | Con el superlativo relativo «que más», hace falta el artículo. |
| 35 | Formato | LinkedIn (l. 341-343, 349-350, 357, 362) | «🔹 3 réplicas… 🔹 Factor medio…», «1️⃣ No secar… 2️⃣…», «\#QuímicaAnalítica», «\[link al artículo\]» | Cada viñeta y cada número en su propia línea. Quitar las barras invertidas: «#QuímicaAnalítica», «[link al artículo]». | La conversión desde Word juntó las listas en una sola línea y dejó caracteres de escape. |
| 36 | Gramática | LinkedIn, nota (l. 359) | «(publicarlo vos apenas sale el post)» | «(publicarlo vos apenas salga el post)» | Con valor de futuro, «apenas» exige subjuntivo. No marco el voseo porque es intencional. |

## Coherencia terminológica
| Concepto | Variantes encontradas (n.º de veces) | Forma recomendada |
|---|---|---|
| Solución / disolución | solución/soluciones (≈15), disolución (0) | «solución (o disolución)» la primera vez (fila 7) y después «solución». |
| Titulación / valoración | titular, titulante, titulación, titulando (≈13), valoración como proceso (0) | «titulante (o agente valorante, en España)» la primera vez (fila 4) y después «titulación/titular». |
| Determinación de la concentración exacta | estandarizar/estandarización (≈12), reestandarizar (1), valorar (2), normalizar (2), factorizar (2) | «Estandarizar». Los sinónimos ya aparecen en la l. 46 y en la FAQ 1, así que está bien. Solo hay que corregir a qué región se atribuye «valorar» (fila 26). |
| Patrón ácido | biftalato (de potasio) (7, de ellas 3 «biftalato de potasio»), ftalato ácido de potasio (1), hidrogenoftalato de potasio (1), KHP (≈20) | Sinónimos en la primera mención y después «KHP» en el texto corrido. «Biftalato» queda para el H1, los H2 y las preguntas de la FAQ. |
| Aforar / enrasar | enrasar (1, l. 166), aforar (0) | En la bureta, «llevar a cero (enrasar)» la primera vez (fila 20). |
| Lavar el material con la propia solución | curar (1) | «Enjuagar con la propia solución (curar o ambientar)» la primera vez. |
| Dispersión de las réplicas | desviación estándar (1), desviación típica (0) | «Desviación estándar (desviación típica, en España)» la primera vez. |
| NaOH sólido | lentejas (2 en el artículo y 1 en LinkedIn) | «Lentejas (o perlas)» la primera vez y después «lentejas». |
| Masa molar del KHP | «204,22 g/mol» (l. 100, 128, 145), «204,222 g/mol» (l. 182) | Unificar la cifra. Que lo decida el revisor técnico. |
| Mediciones repetidas | réplica (≈12), determinación (1, l. 248), porción (2, para la masa pesada) | «Réplica» para cada titulación. «Una sola determinación» se entiende, pero «una sola réplica» o «una sola titulación» encaja mejor con el resto. |
| Concentración | «0,1 M» y «0,1 mol/L» alternan | Ambas formas son válidas según la guía. Se puede mantener la alternancia. |

## Párrafos a dividir o reescribir
- **«Si ya tienes tus masas y volúmenes…»** (CTA, l. 310-318): unas 91 palabras y 4 oraciones, y la segunda llega a 35 palabras. Propuesta: dejar en un primer párrafo qué hace la calculadora («acepta hasta cinco réplicas, la pureza del patrón y el volumen del blanco. Te da el factor de cada réplica, la media y el CV (%).»). En un segundo párrafo, los pares incluidos y «Es gratis, no requiere registro y funciona desde el móvil o el celular».
- **«Depende de cómo se almacene…»** (FAQ 6, l. 302-306): la segunda frase tiene 35 palabras. Hay que partirla en dos (fila 30). Si se cambia la respuesta, hay que copiar el mismo texto en el JSON-LD `FAQPage`.
- **«Por qué este tema»** (ficha SEO, l. 27-33): es una sola oración de unas 70 palabras. Como es interna y no se publica, es opcional. Si se quiere, se puede partir después de «que la respalde».

Notas de maquetación:
- Las filas 8, 26, 27 y 28 afectan a las respuestas de la FAQ. Cuando se maquete el artículo, el JSON-LD `FAQPage` tiene que tener exactamente el mismo texto.
- El cuerpo usa subíndices y superíndices Unicode (CO₂, OH⁻). En el texto visible hay que pasarlos a `<sub>`/`<sup>`. En el `<title>`, la meta description y el JSON-LD pueden quedar en Unicode.
</details>

<details><summary>Revisor SEO</summary>

# Revisión SEO: borrador.md (estandarización de NaOH)

Archivo revisado: /tmp/claude-0/-home-user-QuimCalc/89dcf180-5b77-5e55-98e1-96ec294f1622/scratchpad/naoh/borrador.md
Slug previsto: /blog/posts/estandarizacion-naoh-factor-correccion.html. El slug es correcto y contiene la keyword. No edité ningún archivo.

## Resumen
Keyword principal: **«estandarización de NaOH»**. Secundarias con volumen: «estandarización de NaOH con biftalato», «normalización de NaOH» (España), «factor de corrección NaOH».

Puntos críticos:
1. **El title no cumple la convención.** La ficha usa el H1 como title: 76 caracteres, 87 con « | QuimCalc». Hay que usar un title corto y dejar el H1 largo en `data/posts.json`, como en los posts recientes.
2. **El post compite con la propia herramienta.** El title de la herramienta empieza por «Factor de corrección» y tiene un H2 «Ejemplo: factor de corrección de NaOH 0,1 M con biftalato». Además, una de sus preguntas frecuentes (FAQ) coincide con un H2 del borrador y otra con un H3. El post debe buscar la intención de procedimiento («estandarizar NaOH / con biftalato / paso a paso») y la herramienta quedarse con «calcular factor de corrección».
3. **Falta una respuesta directa al principio.** El primer párrafo explica el problema, pero no dice cómo se hace la estandarización, y la keyword exacta no aparece.
4. **Ningún H2 lleva `id`.** Además sobran secciones que no deben ir al HTML: el H1 «# Borrador…», «Ficha SEO» y «Idea de post para LinkedIn» (esta última con voseo). «Calcula tu factor en segundos» debe convertirse en `div.cta-herramienta`.
5. **Hay 6 preguntas en la FAQ; el máximo es 5.** Dos se solapan con errores-comunes-titulacion.html y con la herramienta.
6. **Enlaces internos.** Todos son URL absolutas (`https://quimcalc.com/...`) y deben ser relativas. No hay enlace a la calculadora dentro de los dos primeros H2. Falta el enlace a como-preparar-soluciones-estandar-correctamente, aunque la ficha lo pide.
7. **Faltan imagen, `image_alt` y `og_highlight`.**

Categoría: **«Análisis volumétrico» ya existe** en `data/posts.json` (la usa errores-comunes-titulacion, con `category_color` **#D97706**). Se puede usar tal cual, no hace falta crearla.

## Title y meta
| | Texto | Largo |
|---|---|---|
| Title actual (ficha = H1) | Estandarización de NaOH con biftalato: cómo calcular el factor de corrección \| QuimCalc | 87 (76 sin sufijo) |
| Alternativa A | Estandarización de NaOH con biftalato: 3 réplicas \| QuimCalc | 60 |
| Alternativa B | Estandarización de NaOH: factor paso a paso \| QuimCalc | 54 |
| Alternativa C | Estandarización de NaOH: cuánto pesar y factor \| QuimCalc | 57 |
| Meta actual (la ficha dice 148, pero son 137) | Estandariza NaOH 0,1 M con biftalato de potasio paso a paso: fórmula, cuánto pesar, ejemplo resuelto con 3 réplicas y calculadora gratis. | 137 |
| Alternativa A | Tu NaOH 0,1 M casi nunca es 0,1000 M. Estandarízalo con biftalato en 8 pasos, con ejemplo de 3 réplicas (f = 0,9929) y calculadora gratis. | 138 |
| Alternativa B | Para estandarizar NaOH 0,1 M se pesan unos 0,51 g de biftalato. Fórmula del factor, 8 pasos, errores comunes y calculadora gratis. | 129 |
| Alternativa C | Estandarización (normalización) de NaOH con biftalato: cuánto pesar, fórmula del factor y ejemplo con 3 réplicas. Calcúlalo gratis. | 131 |

Recomendación:
- **Title A + meta B.** El title lleva la keyword al principio, el patrón «con biftalato», que es la búsqueda más concreta, y un número (exactamente 60 caracteres). La meta abre con un dato concreto (0,51 g), como las de los posts recientes, y no repite «3 réplicas».
- Si se prefiere no mencionar el número de réplicas en el title: **title B + meta A**.
- La meta C sirve para captar «normalización» (España).
- En los tres titles conviene **no empezar por «Factor de corrección»**: ese arranque es de la herramienta.
- El H1 se mantiene tal cual («Estandarización de NaOH con biftalato: cómo calcular el factor de corrección»). Es coherente con los tres titles y va como `title` en `data/posts.json`.
- `og:title` y `twitter:title` deben ser idénticos al `<title>`. `description`, `og:description`, `twitter:description` y la `description` de `posts.json` deben ser idénticas a la meta elegida.

## Hallazgos
| # | Prioridad | Área | Problema | Propuesta |
|---|---|---|---|---|
| 1 | alta | Title | El title de la ficha es el H1: 87 caracteres con el sufijo. Los posts recientes usan un title corto (p. ej. «Reactivo limitante y rendimiento: 2 ejemplos \| QuimCalc», «Diluciones seriadas: fórmula y 3 ejemplos \| QuimCalc») y el H1 largo en posts.json. | Usar el title A. El H1 va en `posts.json.title`, en el `headline` del JSON-LD y en `og:image:alt` («<H1> — QuimCalc»). |
| 2 | alta | Canibalización con la herramienta | La herramienta tiene el title «Factor de corrección: estandariza NaOH, HCl, EDTA \| QuimCalc» y un H2 `#ejemplo-naoh-khp` con un ejemplo de NaOH y KHP en 3 réplicas. El H1 del post termina en «cómo calcular el factor de corrección» y entre las secundarias está «factor de corrección NaOH». | Repartir intenciones. **Post:** «estandarización/normalización de NaOH», «con biftalato», «paso a paso», «cuánto pesar». **Herramienta:** «calcular factor de corrección». No poner «factor de corrección» al principio del title ni de ningún H2 del post. Enlazar en ambos sentidos con anchors distintos: post → «calculadora de factor de corrección»; herramienta → «cómo estandarizar NaOH con biftalato paso a paso». |
| 3 | alta | Canibalización de FAQ y encabezados | El H2 «Por qué hay que estandarizar el NaOH» es literal a la pregunta de la FAQ de la herramienta «¿Por qué hay que estandarizar el NaOH?». El H3 «Cómo se usa el factor después» es literal a otra pregunta de la herramienta. La pregunta «¿Cada cuánto hay que volver a estandarizar el NaOH?» se solapa con «¿Con qué frecuencia debo re-estandarizar el titulante?» de errores-comunes-titulacion.html y con la FAQ de almacenamiento de como-preparar-soluciones-estandar. | Renombrar el H2 a «Por qué el NaOH no es un patrón primario» (`id="por-que-estandarizar"`). Renombrar el H3 a «Cómo aplicar el factor: ejemplo con vinagre». Quitar la pregunta «¿Cada cuánto…?»; ya está cubierta en la lista de errores («No volver a estandarizar»). |
| 4 | alta | Respuesta directa / fragmento destacado | El primer párrafo describe el problema, pero no da el procedimiento. La keyword exacta no aparece; solo «estandarizarla», hacia la palabra 45. | Abrir con un párrafo de ≤ 50 palabras (texto propuesto debajo de la tabla). Después, el párrafo actual del NaOH higroscópico. |
| 5 | alta | Enlace a la calculadora principal | Hay un enlace en la introducción (antes de cualquier H2) y otros dos en «Calcula tu factor» (párrafo y botón), pero ninguno dentro de los dos primeros H2. Eso deja 3 enlaces al mismo destino en el cuerpo; el máximo es 2. | Pasar el enlace de la introducción al H2 «Qué es el factor de corrección», por ejemplo: «…se informa con cuatro decimales; puedes obtenerlo directamente con la calculadora de factor de corrección». Convertir «Calcula tu factor en segundos» en `div.cta-herramienta` con un solo enlace (texto + botón «Calcular el factor de corrección →»). |
| 6 | alta | Estructura | El .md tiene dos H1: «# Borrador…» y el H1 real. Además trae «Ficha SEO», la línea de estado y «Idea de post para LinkedIn» (con voseo: «pesás», «titulás», «publicarlo vos»). Ninguna de estas partes va en la página. | Maquetar solo desde el H1 real hasta las referencias. Quitar el bloque de LinkedIn del HTML; si se publica fuera del sitio, que sea en español neutro. |
| 7 | alta | Encabezados con id | Ningún H2 tiene `id`. | Ids propuestos: `factor-de-correccion`, `por-que-estandarizar`, `patron-primario-khp`, `formula`, `cuanto-pesar`, `procedimiento`, `ejemplo-resuelto`, `errores-comunes`, `preguntas-frecuentes`, `fuentes-consultadas`. Las referencias deben ir en un H2 «Fuentes consultadas», como en los posts recientes, no en una nota en cursiva. Usar los mismos ids en el índice de la barra lateral. |
| 8 | media | Keyword en los H2 | Ningún H2 contiene «estandarizar/estandarización de NaOH» salvo «Errores comunes al estandarizar NaOH». | Renombrar «Procedimiento paso a paso» a «Cómo estandarizar NaOH con biftalato paso a paso» (`id="procedimiento"`). Ese H2 responde a la búsqueda «cómo estandarizar NaOH». |
| 9 | media | FAQ | Hay 6 preguntas; el máximo es 5. Falta la búsqueda más repetida: «¿cuánto biftalato pesar?». | Usar el bloque propuesto al final del informe: 5 preguntas, iguales en la FAQ visible y en `FAQPage`. La de fenolftaleína ya está cubierta en el cuerpo, en «El patrón primario». |
| 10 | media | Enlaces | Todos los enlaces son absolutos. | Usar rutas relativas: `../../herramientas/<slug>.html` y `<slug>.html`. |
| 11 | media | Enlaces faltantes | La ficha pide enlazar el artículo de solución estándar, pero no aparece en el texto. Tampoco están como-preparar-hcl-1m ni calculadora-normalidad. | Ver «Faltantes» más abajo. |
| 12 | media | Imagen | El borrador no tiene imagen ni `image_alt`. | Ver «Datos estructurados, canonical y OG». |
| 13 | media | og_highlight | Falta. Los posts recientes lo usan; scripts/build_og_images.mjs genera con él `img/og/<slug>.jpg`. | `"og_highlight": {"valor": "f = 0,9929", "texto": "tu NaOH «0,1 M» tiene 0,09929 mol/L"}`. Alternativa coherente con la meta B: `{"valor": "0,51 g", "texto": "de biftalato por réplica (NaOH 0,1 M)"}`. |
| 14 | media | Errores comunes | Están en una lista. La guía pide un H3 por error. | Pasar cada error a un H3 bajo `#errores-comunes`. Esto también ayuda a captar búsquedas largas («por qué sale bajo el factor de NaOH»). |
| 15 | baja | Cantidad de enlaces | Con las incorporaciones propuestas habría 5 artículos y 3 o 4 calculadoras secundarias. La guía pide 2–3 y 1–3. | Dar prioridad a soluciones-estandar, errores-comunes y dixon-grubbs en el cuerpo. Normalidad y HCl pueden ir en la FAQ, donde son naturales. Si sobra alguno, quitar estadistica-laboratorio. |
| 16 | baja | Byline y resumen | La firma «@Sebastian» no sigue la plantilla. Falta el `post-header__resumen`. | Usar «Por Sebastián Yedro» con enlace a `/sobre-el-proyecto.html#sobre-mi`, «Diciembre 2026» y «8 min de lectura». Para el resumen, adaptar el segundo párrafo: «Qué es el factor de corrección, por qué el biftalato de potasio es el patrón de referencia, cuánto pesar, el procedimiento en 8 pasos y un ejemplo resuelto con tres réplicas». |
| 17 | baja | Mercado España | En el CTA aparece «funciona desde el celular». | Cambiar a «desde el móvil o el celular» o a «desde cualquier dispositivo» (el tráfico principal viene de España). |
| 18 | baja | HowTo | El procedimiento tiene 8 pasos numerados reales, así que la guía lo admite. Pero ningún post reciente usa HowTo y Google ya no muestra resultados enriquecidos de HowTo. | No añadirlo. Mantener Article + FAQPage + BreadcrumbList. |
| 19 | baja | Fuera de alcance (contexto) | errores-comunes-titulacion.html, del mismo grupo, tiene un title sin « \| QuimCalc» («Los 5 errores más comunes en titulaciones»). Su meta del HTML («De la preparación…») no coincide con la de posts.json («Desde la preparación…»). Usa `<meta name="article:published_time">` en lugar de `property`. | Revisarlo aparte cuando se le añada el enlace al post nuevo. |

Texto propuesto para el primer párrafo (hallazgo 4):
> «La **estandarización de NaOH** consiste en titular una masa exacta de biftalato de potasio (KHP), secado a 110 °C, con la solución de NaOH y fenolftaleína hasta el primer rosa pálido. Con la masa y el volumen gastado se calcula la concentración real, y el factor de corrección es f = C real / C nominal.»

## Enlaces internos

Todos los destinos se comprobaron con Glob y existen.

**Existentes en el borrador** (hay que pasarlos a rutas relativas):
- Herramienta principal `../../herramientas/factor-correccion-estandarizacion.html`: 3 veces en el cuerpo más el botón. Anchors: «calculadora de factor de corrección», «calculadora de factor de corrección de QuimCalc», «Calcular el factor de corrección».
- `../../herramientas/tabla-indicadores.html`, anchor «tabla de indicadores», en «El patrón primario». Correcto.
- `../../herramientas/calculadora-titulacion.html`, anchor «calculadora de titulación volumétrica», en «Cómo se usa el factor después». Correcto.
- `dixon-o-grubbs-test-valores-anomalos.html`, anchor «prueba de Dixon o de Grubbs», en el ejemplo resuelto. Correcto. Ojo: la herramienta usa el mismo anchor y el mismo destino, sin conflicto.
- `errores-comunes-titulacion.html`, anchor «Los 5 errores más comunes en titulaciones», al final de los errores. Correcto.
- `normalidad-vs-molaridad.html`, anchor «Normalidad vs. molaridad», en la FAQ. Correcto.
- No hay enlaces rotos ni anchors genéricos.

**Faltantes** (anchor → destino → dónde):
- «calculadora de factor de corrección» → `../../herramientas/factor-correccion-estandarizacion.html` → H2 «Qué es el factor de corrección». Este es el enlace obligatorio dentro de los dos primeros H2; sustituye al de la introducción.
- «cómo preparar una solución estándar» → `como-preparar-soluciones-estandar-correctamente.html` → paso 1 del procedimiento («Seca el KHP…») o la viñeta «se seca sin descomponerse» de «El patrón primario».
- «estandarizar HCl con carbonato de sodio» → `como-preparar-hcl-1m-desde-hcl-37.html` → párrafo final de «La fórmula» («Para otros pares titulante/patrón…») o la pregunta de la FAQ «¿Puedo estandarizar NaOH con HCl…?».
- «calculadora de normalidad» → `../../herramientas/calculadora-normalidad.html` → pregunta de la FAQ sobre normalidad y molaridad.
- Opcional: «media, desviación estándar y CV» → `../../herramientas/estadistica-laboratorio.html` → paso 6 del ejemplo («Media y CV»).

**Páginas que deben enlazar al post nuevo** (ruta de destino desde blog/posts: `estandarizacion-naoh-factor-correccion.html`; desde herramientas: `../blog/posts/estandarizacion-naoh-factor-correccion.html`):

| Página | Lugar | Anchor sugerido | Prioridad |
|---|---|---|---|
| /home/user/QuimCalc/quimcalc/herramientas/factor-correccion-estandarizacion.html | Dentro de `#ejemplo-naoh-khp` (después de la línea 315) y primero en la lista de artículos relacionados (líneas 361–366) | «cómo estandarizar NaOH con biftalato paso a paso» | alta |
| /home/user/QuimCalc/quimcalc/blog/posts/errores-comunes-titulacion.html | H3 «Cómo estandarizar correctamente» (línea 198) | «guía de estandarización de NaOH con biftalato» | alta |
| /home/user/QuimCalc/quimcalc/blog/posts/como-preparar-soluciones-estandar-correctamente.html | H3 «4. Usar un titulante sin estandarizar» (línea 382) | «cómo estandarizar NaOH» | alta |
| /home/user/QuimCalc/quimcalc/blog/posts/como-preparar-hcl-1m-desde-hcl-37.html | H2 `#estandarizar` (líneas 366–375) | «el procedimiento es análogo a la estandarización de NaOH con biftalato» | media |
| /home/user/QuimCalc/quimcalc/herramientas/calculadora-titulacion.html | Lista de artículos relacionados (línea 385) | «Estandarización de NaOH con biftalato» | media |
| /home/user/QuimCalc/quimcalc/blog/posts/formula-dilucion-c1v1-c2v2.html | Ejemplo de NaOH (línea 285: «la solución se valora…») | «se valora con biftalato» | media |
| /home/user/QuimCalc/quimcalc/blog/posts/que-es-la-molaridad.html | Línea 298 («valorarse con biftalato de potasio»; hoy apunta a la herramienta) | Mantener el enlace a la herramienta y añadir: «(ver el procedimiento de estandarización de NaOH)» | baja |
| /home/user/QuimCalc/quimcalc/blog/posts/como-armar-presupuesto-incertidumbre-volumetria.html | Línea 240 (ejemplo «estandarizando una solución de hidróxido de sodio») | «procedimiento de estandarización de NaOH» | baja |

Contexto: /home/user/QuimCalc/quimcalc/en/tools/titrant-standardization-calculator.html enlaza posts en español con `hreflang="es"` y «(in Spanish)». Se podría añadir el post nuevo a su lista (líneas 346–349), con prioridad baja. No afecta a la canibalización en español.

## Datos estructurados, canonical y OG
- **Canonical:** `<link rel="canonical" href="https://quimcalc.com/blog/posts/estandarizacion-naoh-factor-correccion.html" />`. `og:url` con la misma URL.
- **OG y Twitter:**
  - `og:type` = `article`; `og:site_name` = `QuimCalc`.
  - `og:image` = `https://quimcalc.com/blog/posts/img/og/estandarizacion-naoh-factor-correccion.jpg`, con width 1200 y height 630. Se genera con scripts/build_og_images.mjs a partir de `og_highlight`.
  - `og:image:alt` = «Estandarización de NaOH con biftalato: cómo calcular el factor de corrección — QuimCalc».
  - `twitter:card` = `summary_large_image`; `twitter:title`, `twitter:description` y `twitter:image` iguales a los OG.
  - `<meta name="author" content="QuimCalc">` y `<meta property="article:published_time" content="2026-12-10">`.
- **Article** (igual que reactivo-limitante-y-rendimiento.html):
  - `headline` = H1 exacto; `description` = meta elegida.
  - `image` = `https://quimcalc.com/blog/posts/img/estandarizacion-naoh-factor-correccion.webp`.
  - `datePublished` y `dateModified` = `2026-12-10`.
  - `author` Person con `@id` `https://quimcalc.com/sobre-el-proyecto.html#sobre-mi`, `name` «Sebastián Yedro», `jobTitle` «Técnico Químico», `url`, `sameAs` LinkedIn e `image` `https://quimcalc.com/assets/autor-sebastian-yedro.webp`.
  - `publisher` Organization con logo `android-chrome-512x512.png`.
  - `mainEntityOfPage` = canonical; `inLanguage` = `es`.
- **FAQPage:** `dateModified` 2026-12-10 y las 5 preguntas del bloque propuesto, con el mismo texto que la FAQ visible. En el JSON-LD van fórmulas en texto plano o Unicode (OH⁻, Na₂CO₃) y sin enlaces.
- **BreadcrumbList:** Inicio (`https://quimcalc.com/`) → Blog (`https://quimcalc.com/blog/index.html`) → «Estandarización de NaOH», sin `item` en la posición 3, igual que los posts recientes. La miga visible debe usar el mismo texto.
- **HowTo:** no recomendado (hallazgo 18).
- **Imagen sugerida:**
  - Archivo `img/estandarizacion-naoh-factor-correccion.webp`, 1536×864, `class="post-figura__img"`, `loading="eager"` porque es la principal.
  - `alt`: «Bureta con solución de NaOH sobre un matraz Erlenmeyer con biftalato de potasio que muestra el primer rosa pálido de la fenolftaleína, junto a una balanza analítica en una mesa de laboratorio».
  - Ese mismo texto va en `image_alt` de posts.json.
- **Entrada en data/posts.json:**
  - `slug` = `estandarizacion-naoh-factor-correccion`; `title` = H1; `description` = meta elegida.
  - `category` = «Análisis volumétrico», `category_color` = «#D97706».
  - `date` = «Diciembre 2026», `date_sort` = «2026-12-10», `minutes` = 8.
  - `image`, `image_alt` y `og_highlight` según lo indicado arriba.
  - Después hay que correr `python3 scripts/sync_indexes.py`.

## FAQ propuesta

**¿Es lo mismo estandarizar, valorar, normalizar y factorizar?**
Sí. En la práctica de laboratorio son sinónimos: todos designan el proceso de determinar la concentración exacta de una solución titulándola contra un patrón primario. «Normalizar» y «factorizar» son más comunes en España; «estandarizar» y «valorar», en Latinoamérica. El resultado siempre se expresa como concentración real o como factor de corrección.

**¿Cuánto biftalato de potasio hay que pesar para estandarizar NaOH 0,1 M?**
Con una bureta de 50 mL conviene gastar unos 25 mL, así que se pesan alrededor de 0,51 g de biftalato de potasio (m = 0,1 mol/L × 0,025 L × 204,22 g/mol). Basta con pesar entre 0,45 y 0,55 g en balanza analítica y anotar la masa exacta con cuatro decimales.

**¿El factor de corrección cambia si trabajo con normalidad en vez de molaridad?**
Para el NaOH, no: tiene un solo OH⁻, así que 0,1 M y 0,1 N son la misma concentración y el factor es idéntico. En general, el factor no depende de la unidad siempre que la concentración nominal y la real se expresen igual. En reactivos con varios equivalentes, conviene revisar la normalidad antes de comparar.

**¿Qué hago si el factor sale fuera de 0,95–1,05?**
Primero revisa los cálculos, la pureza y el secado del patrón y la lectura de la bureta. Si todo está bien, la solución se preparó con una concentración muy distinta de la nominal. Puedes corregirla agregando NaOH concentrado o agua y volver a estandarizarla, o prepararla de nuevo desde el principio.

**¿Puedo estandarizar NaOH con HCl en lugar de biftalato?**
Sí, pero solo si el HCl ya se estandarizó contra un patrón primario, por ejemplo carbonato de sodio. En ese caso el HCl actúa como patrón secundario y la incertidumbre del resultado es mayor, porque se suman los errores de las dos valoraciones. Con el biftalato de potasio la trazabilidad es directa y el cálculo, más simple.

En la versión visible, la cuarta pregunta puede enlazar a `../../herramientas/calculadora-normalidad.html` o a `normalidad-vs-molaridad.html`, y la quinta a `como-preparar-hcl-1m-desde-hcl-37.html`. Se quitan las preguntas «¿Cada cuánto hay que volver a estandarizar el NaOH?» (se solapa con errores-comunes-titulacion y con soluciones estándar) y «¿Por qué se usa fenolftaleína…?» (ya cubierta en el cuerpo).
</details>
