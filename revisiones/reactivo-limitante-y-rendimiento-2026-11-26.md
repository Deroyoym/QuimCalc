# Revisión editorial — reactivo-limitante-y-rendimiento — 2026-11-26

Artículo: borrador `Borrador_QuimCalc___Reactivo_limitante_y_rendimiento.md` (sin maquetar) · URL prevista: https://quimcalc.com/blog/posts/reactivo-limitante-y-rendimiento.html

## Resumen
| Área | Críticos | Altos / imprecisos | Menores / sugerencias |
|---|---|---|---|
| Técnica | 0 | 6 | 7 |
| Estilo | 0 | 8 (regionalismos) | 26 |
| SEO | 1 (title de 73 caracteres) | 4 altos + 7 medios | 4 |

**Veredicto.** El tema está bien elegido: el blog no tiene nada de estequiometría y la calculadora de rendimiento es la única sin artículo de respaldo. La química es correcta: los dos ejemplos, los reactivos limitantes y los rendimientos teóricos se verificaron con Python. Lo que más pesa:
- El ejemplo 2 casi no muestra la «trampa» que anuncia: 0,0999 frente a 0,100 mol es una diferencia del 0,1 %.
- Hay redondeos en la última cifra.
- El title es demasiado largo.
- Faltan una respuesta directa al principio y enlaces internos en el cuerpo.

## 1. Críticos (corregir antes de cualquier otra cosa)
1. **Title de 73 caracteres con « | QuimCalc»** (SEO #1). Google lo cortaría. Alternativas:
   - **A (recomendada por SEO):** «Reactivo limitante y rendimiento: 2 ejemplos | QuimCalc» (55)
   - **B:** «Reactivo limitante: cómo hallarlo paso a paso | QuimCalc» (56)
   - **C:** «Reactivo limitante: cómo calcularlo (2 ejemplos) | QuimCalc» (59)

No hay errores técnicos críticos.

## 2. Importantes

**Técnica (imprecisos)**
- 🔢 **I1. La «trampa» del ejemplo 2 es casi nula** (técnico). 0,0999 frente a 0,100 mol difieren un 0,1 %, menos que la incertidumbre de los datos. Lo mismo vale para el gancho del post de LinkedIn y para la meta A de SEO.
  - Propuesta verificada: usar **8,00 g de CaCO₃** (0,0799 mol). El HCl sigue siendo el limitante, el teórico sigue en 2,20 g y el rendimiento en 90,0 %, y quedan 3,00 g de CaCO₃.
  - **Decisión del editor:** el SEO propone una meta y una FAQ con los datos actuales («10 g de CaCO₃… 0,100 frente a 0,0999»). Si se cambian los datos, hay que actualizar la meta, la FAQ, LinkedIn y la imagen sugerida.
- **I2. El 90 % medido por pérdida de masa no es un rendimiento químico bajo** (técnico). Proviene de errores de medida: CO₂ disuelto, Ca(HCO₃)₂ y evaporación de agua. Agregar una frase que lo aclare.
- 🔢 **I3. Cifras significativas del ejemplo 1** (técnico). Con 5,0 mL corresponden 5,4 g y 3,9 g. Propuesta: escribir el dato como «5,00 mL» y conservar 5,40 g y 3,92 g. El estilo (#21) pide además unificar con la intro, que dice «5 mL».
- 🔢 **I4. 78,6 % contra 78,5 %** (técnico). La operación (2,05 / 2,61) × 100, tal como está escrita, da 78,54 %, y es lo que muestra la calculadora enlazada. Dos opciones:
  - escribir «2,609 g ≈ 2,61 g» y «(2,05 / 2,609) × 100 = 78,6 %»;
  - o dejar 2,61 g y poner 78,5 %.

  La FAQ propuesta por SEO usa 78,6 % con 2,61 g, así que hay que alinearla con la opción que se elija.
- 🔢 **I5. Cifras de más en el ejemplo 2** (técnico): «0,1998 mol» debe ser 0,200 mol y «quedan 5,00 g» debe ser 5,0 g. El estilo (#20) pide agregar la unidad en «solo hay 0,100».
- **I6. En el post de LinkedIn la aspirina figura como «segundo ejemplo»**, pero en el artículo es el primero (técnico y estilo #28).

**Estilo: regionalismos (guía 2.2)**
- «más chico» aparece 3 veces en el artículo. Estilo propone «menor» y SEO «más pequeño»: **decisión del editor**, aunque se recomienda «menor» por ser más técnico.
- «celular» → «móvil o celular».
- «armar un sándwich» → «preparar».
- «solución»: la primera vez, «disolución (solución)».
- «solvente» → «disolvente (solvente)».
- «balancea»: la primera vez, «balancea (ajusta)».
- «sumar» con el sentido de «añadir» aparece solo en una nota interna.

**SEO (altos y medios)**
- **Enlace a la calculadora principal en el cuerpo** (SEO #2): agregarlo después de la fórmula del H2 «Rendimiento teórico, real y porcentual».
- **Respuesta directa de 50 palabras o menos al inicio** (SEO #3), para competir por el fragmento destacado. Va antes del gancho de la aspirina.
- **Rutas relativas** al maquetar (SEO #4).
- **Canibalización con la calculadora** (SEO #5): el post apunta a «reactivo limitante» y deja «calcular rendimiento» a la herramienta. La FAQ del 100 % debe enfocarse en las causas.
- **Encabezados** (SEO #6–8):
  - sin H2 «Introducción»;
  - la llamada a la acción como `div.cta-herramienta`;
  - ids en los H2;
  - un H3 por error y por pregunta;
  - H2 «Cómo calcular el reactivo limitante paso a paso»;
  - un H3 nuevo «Cómo calcular el reactivo en exceso».
- **FAQ:** bajar de 7 a 5 preguntas con respuestas de 40–60 palabras (SEO #9). Ver la sección 6.
- **Calculadora y masa molar enlazan al post** (SEO #10): un bloque «Para profundizar» en `calculadora-rendimiento.html`, un enlace en su FAQ y un ítem en el bloque de `masa-molar.html`.
- **Imagen** (SEO #11–12): `img/reactivo-limitante-y-rendimiento.webp` de 1536×864, imagen OG generada y `og_highlight`.
- **Meta description.** La actual cumple el largo (141), pero repite «paso a paso». Alternativas:
  - A: «10 g de CaCO₃ y 50 mL de HCl 2 M: limita el HCl, aunque tiene más moles. Aprende a hallar el reactivo limitante y el rendimiento, con calculadora gratis.» (153). Depende de I1.
  - **B (recomendada por SEO):** «El reactivo limitante no siempre es el que tiene menos moles. Calcúlalo en 7 pasos y comprueba tu rendimiento con la calculadora gratis.» (136)
  - C: «Con 2,00 g de ácido salicílico se obtienen como máximo 2,61 g de aspirina. Halla el reactivo limitante y el % de rendimiento con 2 ejemplos y calculadora.» (154)

## 3. Menores y sugerencias
- **Técnica:**
  - S1 intro: 5 mL → mismo valor que el ejemplo.
  - S2 estados de agregación en las ecuaciones.
  - S3 catalizador (H₂SO₄) y campana en la práctica de aspirina.
  - S4 aclarar una vez que se arrastra una cifra de guarda.
  - S5 0,03842 → 0,03841 con los valores mostrados.
  - S6 exceso de anhídrido: «para que la reacción sea más rápida y completa».
  - S7 «al 95 %» → 9,5 g o «al 95,0 %».
- **Estilo:** 26 correcciones de gramática, puntuación, claridad y formato. Ver la tabla de la sección 5.
- **SEO:**
  - #13 un solo botón en la llamada a la acción;
  - #14 un H2 «Fuentes consultadas»;
  - #15 regionalismos (cubiertos por el estilo);
  - #16 no incluir el bloque de LinkedIn en el HTML.

## 4. Ejemplos recalculados
(del revisor técnico)

**Intro y ejemplo 1: aspirina**
```python
H,C,O=1.008,12.011,15.999
M=lambda c,h,o:c*C+h*H+o*O
Msal,Mac,Masp=M(7,6,3),M(4,6,3),M(9,8,4)   # 138.122, 102.089, 180.159
n1=2.00/Msal; n2=5.0*1.08/Mac               # 0.014480, 0.052895
teo=n1*Masp                                 # 2.6087 g
2.05/teo*100                                # 78.58 %
2.05/2.61*100                               # 78.54 %  (con el valor redondeado del texto)
0.05289-0.01448                             # 0.03841 (el texto dice 0.03842)
(n2-n1)*Mac                                 # 3.9218 g
```
✅ Masas molares, moles, limitante, 2,61 g y 3,92 g. ⚠️ 78,6 % solo sale con el teórico sin redondear; 0,03842 → 0,03841.

**Ejemplo 2: CaCO₃ + HCl**
```python
Ca,C,O=40.078,12.011,15.999
Mcaco3=Ca+C+3*O; Mco2=C+2*O                 # 100.086, 44.009
nca=10.0/Mcaco3; nh=2.00*0.0500             # 0.099914, 0.100
nca/1, nh/2                                  # 0.0999 vs 0.0500 → limita el HCl
2*nca                                        # 0.19983 mol de HCl necesarios
t=nh/2*Mco2                                  # 2.2005 g
1.98/t*100                                   # 89.98 % → 90.0 %
nh/2*Mcaco3, 10.0-nh/2*Mcaco3                # 5.004 g consumidos, 4.996 g restantes
```
✅ Todo correcto. Alternativa verificada con 8,00 g: 0,0799 mol, 2,20 g, 90,0 %, quedan 3,00 g (2,996).

**FAQ de pureza:** 10,0 × 0,95 = 9,5 g ✅

## 5. Tabla de correcciones de estilo
| # | Fragmento | Corrección | Motivo |
|---|---|---|---|
| 1 | «el cociente más chico» (× 3) | «el cociente menor» | Regionalismo |
| 2 | «funciona desde el celular» | «desde el móvil o el celular» | Guía 2.2 |
| 3 | «armar un sándwich» / «solo armas 3» | «preparar un sándwich» / «solo puedes preparar 3» | Regionalismo |
| 4 | «Para soluciones, n = M × V» | «Para disoluciones (soluciones)…» la primera vez | Término técnico regional |
| 5 | «producto con agua o solvente» | «agua o disolvente (solvente) retenido» | Término técnico regional |
| 6 | «Escribe y balancea la ecuación» | «Escribe y balancea (ajusta) la ecuación» | Término técnico regional |
| 7 | «Paso 4 y 5» (× 2) | «Pasos 4 y 5» | Concordancia |
| 8 | «la masa de producto… ya seca y pesada» | «…una vez seco y pesado» | Concordancia con «producto» |
| 9 | «mayor al 100 %» | «mayor que el 100 %» | Norma |
| 10 | «deja vacío el que quieres calcular» | «el que quieras calcular» | Subjuntivo |
| 11 | «para llevar la reacción a completarse» | «para que la reacción se complete» | Construcción forzada |
| 12 | «Sin coeficientes correctos todo lo que sigue falla» | «Sin coeficientes correctos, todo…» | Coma |
| 13 | «Tras filtrar y secar se obtienen» | «Tras filtrar y secar, se obtienen» | Coma |
| 14 | comillas "…" en notas internas | «…» | Comillas angulares |
| 15 | «Completa dos campos (masa obtenida, masa teórica o rendimiento)…» | «De los tres campos (…), completa dos y deja vacío el que quieras calcular.» | Claridad |
| 16 | «La relación es 1 : 1 : 1.» | «La relación ácido salicílico : anhídrido acético : aspirina es 1 : 1 : 1.» | Claridad |
| 17 | «0,05289 − 0,01448 = 0,03842 mol × 102,09 = 3,92 g» | Dos líneas: moles sobrantes y masa sobrante | Cadena de igualdades incorrecta |
| 18 | «Para líquidos puros, primero masa = volumen × densidad.» | «…primero calcula la masa (masa = volumen × densidad) y luego divide por la masa molar.» | Frase elíptica |
| 19 | «se consume por completo primero» | «se agota primero» | Claridad |
| 20 | «solo hay 0,100.» | «solo hay 0,100 mol.» | Unidad |
| 21 | intro «5 mL» | «5,0 mL» (o 5,00 si se aplica I3) | Coherencia |
| 22 | meta «2 ejemplos» | «dos ejemplos» | Opcional |
| 23 | alt de la imagen | «Balanza analítica con ácido salicílico pesado, junto a un matraz Erlenmeyer y un embudo Büchner con cristales de aspirina filtrados» | Ambigüedad |
| 24 | «desde el limitante» | «a partir del limitante» | Unificar |
| 25 | «+ CH₃COOH» | «+ CH₃COOH (ácido acético)» | Coherencia |
| 26 | «la pureza (en fracción)» | «la pureza expresada en decimal (0,95 para un 95 %)» | Claridad |
| 27–33 | Post de LinkedIn: «Eso es» → «Eso equivale a»; «segundo ejemplo» → «primer ejemplo»; flechas en líneas separadas y 0,0500; quitar la «\» de «\#Química»; «chequear» → «comprobar» (opcional); «apenas sale» → «en cuanto salga»; «vs» → «vs.» | — | Gramática y formato |
| 34 | «conviene sumar…» (nota interna) | «conviene añadir…» | Regionalismo |

Coherencia terminológica: usar «calculadora de rendimiento», «balancear» («ajustar» la primera vez), «masa real», «rendimiento porcentual» en el texto y «% rendimiento» solo en las fórmulas, y «a partir del limitante».

El voseo del post de LinkedIn es intencional y se mantiene. Si se quisiera la versión neutra, la conversión está en el anexo de estilo.

## 6. FAQ propuesta
(del revisor SEO; **hay que alinear los números con I1 e I4**)

**¿Cómo se calcula el reactivo limitante?**
Se escribe la ecuación balanceada, se pasa cada reactivo a moles y se divide cada valor por su coeficiente estequiométrico. El reactivo con el cociente menor es el limitante. Si todos los coeficientes son iguales, basta con comparar los moles. Nunca se comparan gramos, porque la masa no refleja la proporción en que reaccionan.

**¿El reactivo limitante es siempre el que tiene menos masa o menos moles?**
No. Una sustancia con masa molar baja aporta muchos moles con poca masa, y los coeficientes de la ecuación cambian la proporción necesaria. En CaCO₃ + 2 HCl, 0,100 mol de HCl limitan frente a 0,0999 mol de CaCO₃ *(o 0,0799 si se aplica I1)*, porque cada mol de carbonato necesita dos de ácido.

**¿Cómo se calcula el rendimiento teórico y el porcentual?**
El rendimiento teórico se obtiene a partir del reactivo limitante: sus moles se multiplican por la relación de coeficientes producto/limitante y por la masa molar del producto. El rendimiento porcentual es la masa real dividida por la teórica, multiplicada por 100. Con 2,05 g reales y 2,609 g teóricos, el rendimiento es 78,6 %.

**¿Puede el rendimiento superar el 100 %?**
Con producto puro, no. Un rendimiento mayor que el 100 % suele indicar que el producto se pesó húmedo o con restos de disolvente, que contiene impurezas, o que el teórico se calculó con el reactivo equivocado. Conviene secar hasta masa constante y repetir el cálculo antes de informar el resultado.

**¿Cómo se calcula cuánto sobra del reactivo en exceso?**
Se calculan los moles del reactivo en exceso que consume el limitante, con la relación de coeficientes, y se restan de los moles iniciales. El resultado se multiplica por la masa molar para pasarlo a gramos. En el ejemplo del carbonato se consumen 0,0500 mol de CaCO₃ y quedan unos 5,0 g *(3,00 g si se aplica I1)*.

Las preguntas de pureza, de qué rendimiento se considera bueno y de por qué se usa exceso pasan al cuerpo del artículo.

## 7. Checklist de aplicación
Decisiones del editor (26/11): aplicar todo; ejemplo 2 con 8,00 g; title A; meta B; «menor» en lugar de «más chico».

- [x] Title A y meta B, sincronizados en og y twitter y en posts.json
- [x] 🔢 Ejemplo 2 con 8,00 g de CaCO₃: 0,0799 mol, 0,160 mol de HCl necesarios, quedan 3,00 g; propagado a la FAQ (verificado con Python)
- [x] Ejemplo 2: frase sobre el CO₂ disuelto y el vapor de agua (I2)
- [x] 🔢 Ejemplo 1 e intro con «5,00 mL»; 5,40 g y 3,92 g (I3, S1)
- [x] 🔢 2,609 g ≈ 2,61 g y 78,6 % (I4); la FAQ usa 2,609 g
- [x] 🔢 «solo hay 0,100 mol» (I5); «0,200 mol» ya no corresponde con 8,00 g (pasa a 0,160)
- [x] 🔢 0,03841 mol, con el paso en dos líneas (S5, estilo #17)
- [x] 🔢 Pureza: 9,5 g, pasada al cuerpo (Errores comunes 4) (S7)
- [x] Estados de agregación (S2); catalizador y campana (S3); cifra de guarda (S4); propósito del exceso (S6)
- [x] Regionalismos y estilo #1–26
- [x] Respuesta directa al inicio; sin H2 «Introducción»; H2 con ids; H2 «Cómo calcular…»; H3 «Cómo calcular el reactivo en exceso»
- [x] Enlace a la calculadora después de la fórmula; enlaces a molaridad, concentración %, solución desde sólido y HCl 1 M
- [x] FAQ de 5 preguntas, igual en el JSON-LD; «qué rendimiento es bueno» y «por qué exceso» pasados al cuerpo
- [x] Article + FAQPage + BreadcrumbList; canonical; OG
- [ ] Imagen 1536×864 + tarjeta OG (pendiente: falta la imagen; og_highlight «0,0500 < 0,0799» ya cargado)
- [x] «Para profundizar» en calculadora-rendimiento y masa-molar; enlace en la FAQ de la calculadora (y «masa .» corregido); dateModified
- [x] Fuentes consultadas
- [x] LinkedIn: corregido en el chat (8,00 g, «primer ejemplo», sin «\», flechas en líneas separadas)

## Anexos: informes originales
<details><summary>Revisor técnico</summary>

0 críticos · 6 imprecisos · 7 sugerencias. Masas atómicas: H 1,008; C 12,011; O 15,999; Ca 40,078; Cl 35,45 (masas-atomicas.js y CIAAW).

| # | Severidad | Ubicación | Problema | Corrección |
|---|---|---|---|---|
| I1 | Impreciso | Ejemplo 2 y LinkedIn | 0,0999 frente a 0,100 mol: diferencia del 0,1 %, la «trampa» queda floja | 8,00 g de CaCO₃ (0,0799 mol), 2,20 g, 90,0 %, quedan 3,00 g |
| I2 | Impreciso | Ejemplo 2 | 90 % por pérdida de masa = errores de medida (CO₂ disuelto ≈ 0,07 g, Ca(HCO₃)₂, evaporación) | Frase aclaratoria |
| I3 | Impreciso | Ejemplo 1 | 5,0 mL → 5,4 g y 3,9 g | 5,00 mL o informar 5,4 g y 3,9 g |
| I4 | Impreciso | Ejemplo 1, paso 6 | (2,05 / 2,61) × 100 = 78,54 % | 2,609 g → 78,6 %, o 78,5 % |
| I5 | Impreciso | Ejemplo 2 | 0,1998 → 0,200; 5,00 g → 5,0 g | — |
| I6 | Impreciso | LinkedIn | La aspirina como «segundo ejemplo» | «primer ejemplo» |
| S1–S7 | Sugerencia | — | Intro 5 mL, estados de agregación, catalizador y campana, cifra de guarda, 0,03841, propósito del exceso, 9,5 g | — |

Verificado ✅: definiciones, fórmula del % (igual a rendimiento.js), sándwich, pasos del método, densidad del anhídrido 1,08 g/mL (1,082 a 20 °C), cantidades realistas, rendimientos de 70–90 % razonables, pureza, > 100 % por producto húmedo, coherencia con la calculadora.
</details>

<details><summary>Corrector de estilo</summary>

34 correcciones (1 ortografía · 7 gramática · 3 puntuación · 0 voseo · 8 regionalismos · 9 claridad · 1 terminología · 5 formato). Artículo en tú, sin voseo. LinkedIn en voseo intencional (no se cuenta como error).

La tabla completa está en la sección 5. Ningún párrafo supera las ~90 palabras; la llamada a la acción está en el límite (~55).

Conversión de LinkedIn a neutro (solo si se pide): Tenés → Tienes; necesitás → necesitas; te equivocás / calculás / no entendés → te equivocas / calculas / no entiendes; A vos / tenés → A ti / tienes; más chico → menor; Acá → Aquí; chequear → comprobar.
</details>

<details><summary>Revisor SEO</summary>

Keyword: «reactivo limitante». Sin canibalización con otros posts; sí parcial con la calculadora de rendimiento.

| # | Prioridad | Problema |
|---|---|---|
| 1 | alta | Title de 73 caracteres con sufijo |
| 2 | alta | Calculadora principal enlazada solo en la llamada a la acción |
| 3 | alta | Sin respuesta directa al inicio (la keyword aparece en la palabra 46) |
| 4 | alta | URL absolutas |
| 5 | alta | Canibalización con la calculadora (FAQ del 100 %) |
| 6 | media | H2 «Introducción», llamada a la acción como H2, pasos y errores sin H3 |
| 7 | media | H2 sin id |
| 8 | media | H2 «Cómo calcular…» y H3 «reactivo en exceso» |
| 9 | media | FAQ de 7 preguntas con respuestas cortas |
| 10 | media | La calculadora no enlaza al post |
| 11 | media | Imagen: archivo, tamaño, alt |
| 12 | media | Imagen OG y og_highlight |
| 13 | baja | Destinos repetidos en la llamada a la acción |
| 14 | baja | Fuentes consultadas |
| 15 | baja | Regionalismos visibles |
| 16 | baja | No meter LinkedIn en el HTML |

Enlaces verificados (existen): calculadora-rendimiento, masa-molar, calculadora-molaridad, solucion-desde-solido, tabla-periodica, que-es-la-molaridad, como-preparar-hcl-1m-desde-hcl-37, concentracion-porcentual-pp-pv-vv, normalidad-vs-molaridad. Schema: Article + FAQPage + BreadcrumbList (no HowTo), con concentracion-porcentual-pp-pv-vv.html como modelo.
</details>
