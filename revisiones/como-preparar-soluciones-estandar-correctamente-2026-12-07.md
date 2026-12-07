# Revisión editorial — como-preparar-soluciones-estandar-correctamente — 2026-12-07

Artículo: `quimcalc/blog/posts/como-preparar-soluciones-estandar-correctamente.html` · URL: https://quimcalc.com/blog/posts/como-preparar-soluciones-estandar-correctamente.html

## Resumen
| Área | Críticos | Altos / imprecisos | Menores / sugerencias |
|---|---|---|---|
| Técnica | 1 | 8 | 7 |
| Estilo | 0 | 7 regionalismos + 3 terminología | 28 |
| SEO | 1 (alt de la imagen de otro post) | 5 altos + 7 medios | 4 |

**Veredicto.** El procedimiento general está bien, pero hay que corregir varias cosas:
- La temperatura de secado propuesta (105–110 °C) es incorrecta para uno de los dos patrones que el propio artículo nombra, el Na₂CO₃ (270–300 °C).
- La definición de patrón secundario está mal planteada.
- El título no tiene gancho y el artículo no tiene ningún cálculo, por eso no hay un dato para mostrar en Google ni una forma natural de enlazar la calculadora.
- Explica las pocas visitas: 3 en el último mes.

## 1. Críticos (corregir antes de cualquier otra cosa)
1. 🔢 **Temperatura de secado** (técnico #1). «Generalmente a 105–110 °C» no vale para el Na₂CO₃ anhidro, que se seca a 270–300 °C durante 1 h. El KHP se seca a 110–120 °C durante 1–2 h, sin pasar de unos 125–135 °C. Corrección: «Seca el patrón a la temperatura que indique su certificado o el método: por ejemplo, el ftalato ácido de potasio a 110–120 °C durante 1–2 h y el carbonato de sodio anhidro a 270–300 °C durante 1 h. Deja enfriar en un desecador antes de pesar.»
2. **El `image_alt` de `data/posts.json` describe otra foto** (SEO #9): está copiado del post de LOD. El índice del blog muestra ese texto. Alt correcto, igual en el HTML y en posts.json: «Mano con guante azul sostiene una tarjeta blanca detrás del cuello de un matraz aforado de 100 mL para leer el menisco sobre la línea de aforo».

## 2. Importantes

**Técnica (imprecisos)**
- **T2.** «fitalato» → «ftalato ácido de potasio (KHP, C₈H₅KO₄)» (técnico y estilo #1).
- **T3. Definición de patrón secundario**, en el cuerpo, la FAQ y el JSON-LD. Debe decir que es una *solución* estandarizada frente a un patrón primario. El HCl no es higroscópico: el concentrado es volátil. El NaOH es higroscópico y además absorbe CO₂.
- **T4. El Na₂CO₃ es algo higroscópico.** Usar «no higroscópico o poco higroscópico» y «a ser posible, de masa molar elevada».
- **T5. Efecto térmico.** El calor cambia el volumen de la solución, no el del vidrio. Hay que agregar «espera a que alcance la temperatura ambiente (idealmente 20 °C) antes de transferir y aforar». Va en el cuerpo, la FAQ y el JSON-LD.
- **T6. Transferencia.** «Transferir la mayor parte» no es cuantitativo. Hay que enjuagar el vidrio de reloj, pesar por diferencia o pesar directamente en el vaso.
- **T7. Menisco.** Se lee tangente a «la marca de aforo» (un solo anillo, con el frente y el fondo coincidiendo), y la regla vale para soluciones *incoloras*. En soluciones muy coloreadas, como el KMnO₄, se lee el borde superior. El estilo (#37) coincide.
- **T8. Frasco para bases fuertes:** de polietileno, bien cerrado (para que no absorba CO₂) y enjuagado antes con la propia solución. Va en el cuerpo, la FAQ y el JSON-LD.
- **T9. ISO/IEC 17025.** La norma no «exige» este procedimiento. Exige procedimientos documentados, trazabilidad y material calibrado. Afecta a la meta y al texto de «Buenas prácticas».

**Estilo: regionalismos y terminología**
- **«enrasar» → «aforar» en todo el texto**, mencionando «enrasar» una sola vez (guía 2.2). Afecta a la meta, el alt, el resumen, el H2 4, el cuerpo y la FAQ.
- **Términos con equivalente en España**, con las dos formas la primera vez:
  - «solución (disolución)», «solvente o disolvente», «titulación (valoración)»;
  - «piseta» → «frasco lavador (piseta)»;
  - «vencimiento» → «fecha de caducidad (vencimiento)».
- **Otros reemplazos:** «confiabilidad» → «fiabilidad»; «trabar» → «atascar»; «embocar» → «pasar»; «Tip» → «Consejo»; «el pesado» → «la pesada»; «rigurosidad» → «rigor».
- **«estándares de calidad» → «normas o requisitos de calidad»**, porque en este artículo «estándar» significa solución patrón.

**SEO**
- **Título y meta.** El título actual mide 47 caracteres y no tiene gancho. Alternativas:
  - **A (recomendada):** «Cómo preparar una solución estándar: 5 pasos | QuimCalc» (55)
  - B: «Solución estándar: cómo prepararla sin errores | QuimCalc» (57)
  - C: «Preparar soluciones patrón paso a paso y ejemplo | QuimCalc» (59)

  La meta actual mide 151 y apoya el valor en la ISO 17025, lo que choca con T9. Alternativas:
  - **A (recomendada, si se agrega el ejemplo):** «Para 250 mL de KHP 0,1000 M se pesan 5,106 g. Aprende a preparar una solución estándar en 5 pasos, sin error de paralaje, y calcula la masa gratis.» (147)
  - **B (si no se agrega):** «Patrón primario o secundario, pesada, aforo sin paralaje y almacenamiento: los 5 pasos para preparar soluciones estándar. Calcula la masa gratis.» (145)
  - C: «¿Disuelves el sólido en el matraz aforado? Es un error. Prepara soluciones estándar en 5 pasos, con ejemplo resuelto y calculadora de masa gratis.» (146)
- 🔢 **Ejemplo resuelto nuevo** (SEO #2, técnico #14). H2 «Cuánto pesar: ejemplo con ftalato ácido de potasio»: 0,1000 mol/L × 0,2500 L × 204,22 g/mol = 5,106 g, más la corrección por pureza. Verificado por el técnico (5,1056 g). Es lo que vuelve honesta la meta A y da el dato para la imagen OG.
- **Respuesta directa de unas 45 palabras al inicio**, y el resumen reducido a 1–2 oraciones. El estilo (#28) coincide.
- **Enlaces en el cuerpo:** hoy hay uno solo. Faltan:
  - calculadora de solución desde sólido, de molaridad y de masa molar;
  - dilución desde reactivo comercial;
  - titulación;
  - posts de C₁V₁, diluciones seriadas, molaridad, calibración de material, errores de titulación y HCl 1 M.
- **H2 nuevos con ids cortos**, más un H2 «Errores comunes» con un H3 por error (reemplaza «Buenas Prácticas…»). Ojo: diluciones-seriadas-como-calcularlas enlaza a `#5-homogeneizacion-y-almacenamiento`, así que ese enlace hay que actualizarlo.
- **Datos estructurados:**
  - falta BreadcrumbList;
  - a Article le faltan mainEntityOfPage, inLanguage y el logo del publisher;
  - las fechas no coinciden: el post dice 28/5, posts.json y el sitemap 1/5 y la FAQ 8/6.
- **og_highlight** para la imagen OG: «5,106 g · de KHP para 250 mL 0,1000 M». Si no se agrega el ejemplo: «10–15 veces · invertir el matraz tras aforar».
- **Las 6 calculadoras que enlazan a este post** repiten la meta actual como descripción del enlace: actualizarla.
- **Páginas que deberían enlazar aquí:**
  - posts: errores-comunes-titulacion, como-calibrar-material-de-vidrio-volumetrico, curva de calibración (×2), normalidad-vs-molaridad, calculo-karl-fischer y presupuesto de incertidumbre;
  - herramientas: titulación, curva de calibración y diluciones seriadas.

## 3. Menores y sugerencias
- **Técnica:**
  - T10 corrección por temperatura si el laboratorio no está a 20 °C;
  - T11 material clase A con las tolerancias de la ISO 1042 (orientativas; hay que contrastarlas antes de publicar);
  - T12 NaOH con agua hervida y reestandarización periódica;
  - T13 qué patrón corresponde a cada titulante: KHP para NaOH, Na₂CO₃ o bórax para HCl;
  - T15 «disminuye la repetibilidad deficiente» → «reduce el sesgo y la variabilidad»;
  - T16 notación «110–120 °C» y «100 %».
- **Estilo:** mayúsculas en los H2, coma antes de «sino», «al menos 10 a 15 veces» → «entre 10 y 15 veces», «5 min de lectura», «Dilución de reactivo comercial», «Normalidad vs. molaridad» (en posts.json), frases largas. Ver la tabla.
- **SEO:**
  - `property="article:published_time"`;
  - «solución patrón (o disolución patrón)» como variante de la keyword;
  - el H3 «Técnica de transferencia…» sin dos puntos;
  - HowTo no.

## 4. Ejemplos recalculados
El artículo actual no tiene ejemplos. Verificaciones del técnico:
```python
A=dict(H=1.008,C=12.011,O=15.999,Na=22.990,K=39.098)
khp=8*A['C']+5*A['H']+A['K']+4*A['O']; na=2*A['Na']+A['C']+3*A['O']
print(round(khp,3), round(na,3))   # 204,222 · 105,988 g/mol
print(0.1000*0.2500*204.222)       # 5,1056 g → 5,106 g (ejemplo propuesto)
```
- ✅ La FAQ visible y el JSON-LD coinciden (4/4).
- ✅ 20 °C; 50 mL para un matraz de 250 mL; lavar al menos 3 veces; invertir 10–15 veces; el NaOH ataca el vidrio.

## 5. Tabla de correcciones de estilo
| # | Fragmento | Corrección | Motivo |
|---|---|---|---|
| 1 | fitalato | ftalato | Errata |
| 2–6 | «¿Patrón primario…», «La precisión…», «(Evitando…)», «Buenas Prácticas y Control de Calidad», «Patrón Primario/Secundario» | minúsculas después de los dos puntos y en títulos | Ortografía |
| 7 | «Normalidad vs. Molaridad» (sidebar) | «Normalidad vs. molaridad» (en posts.json) | Mayúscula |
| 8 | «embocar el sólido… al matraz» | «pasar el sólido seco directamente del vidrio de reloj al matraz» | Coloquial y régimen |
| 9 | «alineados a normativas» | «alineados con normas» | Régimen |
| 10 | «al menos 10 a 15 veces» | «entre 10 y 15 veces» | Contradicción |
| 11–12 | «Dilución reactivo comercial», «5 min lectura» | «Dilución de reactivo comercial», «5 min de lectura» | Preposición |
| 13 | «inestable, higroscópico o reactivo» | «… o muy reactivo» | Redundancia |
| 14 | «Suma el solvente» | «Agrega el solvente» | Calco |
| 15 | «Técnica de transferencia por lavado:» | sin dos puntos | Puntuación |
| 16 | «no es un acto aislado, es un hábito» | «…, sino un hábito» | Puntuación |
| 17 | «105-110 °C» | ver crítico 1 (raya corta) | Puntuación y técnica |
| 18 | «destilada/desionizada» | «destilada o desionizada» | Puntuación |
| 19 | «…del matraz y la solución concentrada abajo» | «…del matraz, y la solución concentrada, abajo» | Elipsis |
| 20 | «100%», «80%» | «100 %», «80 %» | Formato SI |
| 21 | confiabilidad | fiabilidad | Regionalismo |
| 22 | piseta | frasco lavador (piseta) | Regionalismo |
| 23 | vencimiento | fecha de caducidad (vencimiento) | Regionalismo |
| 24 | trabar | atascar | Regionalismo |
| 25–27 | titulaciones / soluciones / solvente | 1.ª vez con el equivalente: valoraciones, disoluciones, disolvente | Regionalismo técnico |
| 28 | resumen de 73 palabras | reducir a 2 oraciones | Claridad |
| 29 | «Tip de laboratorio: …» | «Consejo de laboratorio:», en 3 oraciones | Anglicismo, longitud |
| 30 | «El cuello del matraz es estrecho… altera el volumen del vidrio.» | dividir; y ver T5 | Claridad, técnica |
| 31 | «solución estándar directa» | «preparar directamente una solución estándar» | Ambigüedad |
| 32 | «disminuye drásticamente la repetibilidad deficiente» | ver T15 | Claridad |
| 33 | «bajo estándares de calidad» | «con requisitos de calidad rigurosos» | Ambigüedad |
| 34 | «rigurosidad» | «rigor» | Naturalidad |
| 35 | enrase/enrasar (×11) | aforar/aforo; «enrasar» una vez | Terminología |
| 36 | «El pesado» | «La pesada» | Terminología |
| 37 | «línea superior del aforo» | «línea (marca) de aforo» | Terminología, técnica |
| 38 | «…lo que altera el volumen real de enrase» | «si se forman gotas aisladas, hay grasa o suciedad, y eso altera el volumen real» | Claridad |

## 6. FAQ propuesta
(SEO, con las correcciones técnicas T3 y T8 y un ajuste en la vida útil. **Decisión del editor:** el SEO proponía «reestandarizar antes de cada serie» y el técnico «semanalmente o según el procedimiento»; se usa la redacción del técnico.)

**¿Qué es una solución estándar?**
Una solución estándar, o solución patrón, es una solución (disolución) cuya concentración se conoce con exactitud y se usa como referencia en titulaciones y curvas de calibración. Se prepara por pesada directa de un patrón primario o se estandariza frente a uno. Su concentración se informa con las cifras significativas adecuadas, por ejemplo 0,1000 mol/L.

**¿Cómo se calcula la masa a pesar para una solución estándar?**
Se multiplica la molaridad por el volumen en litros y por la masa molar: m = M × V × MM. Para 250 mL de ftalato ácido de potasio 0,1000 M (204,22 g/mol) se pesan 5,106 g. Si la pureza es menor que el 100 %, se divide por la pureza en tanto por uno. La calculadora de solución desde sólido lo hace automáticamente.

**¿Qué diferencia hay entre un patrón primario y uno secundario?**
Un patrón primario es un compuesto de alta pureza y estable, como el ftalato ácido de potasio, que permite preparar la solución por pesada directa. Un patrón secundario es una solución cuya concentración exacta se determina estandarizándola frente a un patrón primario. Es lo que se hace con el NaOH, que es higroscópico y absorbe CO₂, o con el HCl, cuyo concentrado es volátil.

**¿Cómo se evita el error de paralaje al aforar?**
Se colocan los ojos a la altura de la marca de aforo y se agrega el solvente gota a gota hasta que la parte inferior del menisco quede tangente a la marca. Sostener una tarjeta blanca detrás del cuello ayuda a verlo. Mirar desde arriba o desde abajo desplaza el punto de aforo y cambia el volumen final.

**¿Cuánto tiempo dura una solución estándar?**
Depende del compuesto y de cómo se guarde. El NaOH absorbe CO₂ del aire: se prepara con agua hervida y enfriada, se guarda en frasco de polietileno bien cerrado y se reestandariza con frecuencia, por ejemplo semanalmente o según el procedimiento del laboratorio. Las soluciones sensibles a la luz, como el KMnO₄ o el tiosulfato, van en frasco ámbar.

## 7. Checklist de aplicación
Decisiones del editor (7/12): aplicar todo; agregar el ejemplo resuelto; title A; meta A.

- [x] 🔢 Temperatura de secado por patrón: KHP 110–120 °C, 1–2 h, sin superar unos 125 °C; Na₂CO₃ 270–300 °C, 1 h (crítico 1)
- [x] Alt correcto en el HTML y en posts.json (crítico 2)
- [x] T2–T9 en el cuerpo, la FAQ y el JSON-LD
- [x] Title A y meta A, sincronizados (og, twitter, Article y posts.json); las 6 herramientas actualizadas con el H1 y una descripción nueva
- [x] 🔢 H2 «Cuánto pesar»: 5,106 g; 5,108 g con 99,95 %; 0,1001 mol/L con 5,1123 g pesados (verificado con Python)
- [x] Respuesta directa al inicio; resumen de 1 oración
- [x] H2 nuevos («Paso 1…5») con ids cortos, H2 «Errores comunes» con H3; TOC; enlace de diluciones seriadas al ancla nueva
- [x] Estilo #1–38 («enrasar» queda una sola vez, como equivalente). #7 «Normalidad vs. Molaridad»: omitido (es el título de otro post; queda para su propia revisión)
- [x] FAQ de 5 preguntas, igual en el JSON-LD
- [x] BreadcrumbList; Article completo; datePublished 28/5 (posts.json unificado) y dateModified 7/12; property en published_time
- [x] og_highlight «5,106 g» + imagen OG regenerada
- [x] Enlaces en el cuerpo: solución desde sólido, molaridad, masa molar, reactivo comercial, factor de corrección, diluciones seriadas; posts: HCl 1 M, molaridad, C₁V₁, calibración de material y errores de titulación. Sidebar actualizada
- [x] Enlaces entrantes: errores-comunes-titulacion, como-calibrar-material-de-vidrio-volumetrico y las herramientas de titulación y curva de calibración. Pendientes para otra tanda: curva de calibración (×2), normalidad-vs-molaridad, KF y presupuesto de incertidumbre
- [x] T10 (corrección por temperatura), T12 (agua hervida, reestandarización), T13 (patrón por titulante), T15, T16. T11: solo la recomendación de material clase A, sin cifras de tolerancia (no se verificaron con la ISO 1042 vigente)

## Anexos: informes originales
<details><summary>Revisor técnico</summary>

1 crítico · 8 imprecisos · 7 sugerencias; 0 ejemplos en el artículo. Los hallazgos 1–16 están resumidos en las secciones 1–3 (crítico 1, T2–T16).

Coherencia con las herramientas ✅: el factor de corrección (pares NaOH/KHP r = 1, HCl/Na₂CO₃ r = 2) y la solución desde sólido (m = C·V·M/(P/100)).
</details>

<details><summary>Corrector de estilo</summary>

38 correcciones (7 ortografía · 7 gramática · 5 puntuación · 0 voseo · 7 regionalismos · 8 claridad · 3 terminología · 1 formato). Tratamiento en tú, coherente. La tabla está en la sección 5.

Párrafos a dividir: el resumen (73 palabras), el «Tip» (39 palabras en una oración) y el de disolución (38).
</details>

<details><summary>Revisor SEO</summary>

Keyword: «cómo preparar una solución estándar». Hallazgos 1–16:
- title y meta sin gancho; sin ejemplo ni dato;
- calculadora sin enlace en el cuerpo; sin respuesta directa;
- og_highlight faltante; resumen largo;
- H2 con ids largos; H3 con dos puntos;
- alt incoherente con posts.json;
- schema incompleto; fechas que no coinciden;
- 0 enlaces a posts en el cuerpo;
- `name` en published_time; keyword sin la variante «solución patrón»; HowTo no recomendado.

Canibalización baja (solucion-desde-solido, que-es-la-molaridad, factor-correccion, errores-comunes-titulacion).
</details>
