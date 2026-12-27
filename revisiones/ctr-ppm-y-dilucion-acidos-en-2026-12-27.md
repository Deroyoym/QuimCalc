# CTR: ppm ↔ mg/L (ES) y dilución de ácidos (EN) — 2026-12-27

Pedido: mejorar las dos páginas que más aparecen en Google y menos clics reciben.

## Punto de partida (Search Console, 27/11 al 27/12/2026)

| Página | Impresiones | Clics | CTR | Posición |
|---|---|---|---|---|
| herramientas/conversor-ppm-mgl.html | 3.403 | 8 | 0,24 % | 10,3 |
| en/tools/concentrated-acid-dilution-calculator.html | 2.424 | 8 | 0,33 % | 9,8 |

Los últimos días pueden estar incompletos.

### ppm ↔ mg/L
- La mejora del 7/11 no se sostuvo: del 7 al 25/11, 25 clics en 5.093 impresiones (0,49 %); del 26/11 al 26/12, 8 en 3.547 (0,23 %). También cayeron las impresiones por día (de unas 270 a unas 115) y la posición.
- «ppm a mg/l»: 602 impresiones, 1 clic, posición 5,3. «mg/l a ppm»: 220, 0 clics, posición 7,2.
- Búsqueda hecha el 27/12 (Google México, escritorio, sin sesión): un resumen con IA ocupa el primer pantallazo y ya dice «1 ppm equivale a 1 mg/L». QuimCalc sale 5.º entre los resultados comunes. Google no usaba nuestra description: mostraba «Depende de la cantidad de muestra…» (de las preguntas frecuentes) y el H1 en lugar del title.
- Consultas donde la equivalencia sola no alcanza (1/8 al 27/12): ppm a % (411 impresiones), ppm a mg (317), ppm a mg/mL (260), mg a ppm (245), ppm a g/L (118), mg/mL a ppm (92). La calculadora solo ofrecía ppm ↔ mg/L.

### Dilución de ácidos (EN)
- El title nuevo (PR #14, publicado el 16/12) parece ayudar: del 27/11 al 16/12, 3 clics en 1.531 impresiones (0,20 %); del 17 al 26/12, 5 en 884 (0,57 %). Son números muy chicos.
- Search Console oculta la consulta en unas 9 de cada 10 impresiones. En las consultas visibles la página está lejos: acid dilution calculator 13,8; hcl concentration calculator 13,7; nitric acid dilution calculator 22,2; sulfuric acid dilution calculator 23,2; hcl dilution calculator 26,8. Ahí el freno es la posición, no el texto.
- Búsqueda hecha el 27/12 (Google EE. UU., escritorio, sin sesión): sale en la primera página para «acid dilution calculator», detrás de Sigma-Aldrich (dos veces), dilutionscalculator.com, Alliance Chemical («41 Chemicals») y R&D Systems. Google mostraba el primer párrafo de la página, no la description.

## Cambios

| | Antes | Después |
|---|---|---|
| ppm: title | sin cambios | ppm a mg/L y mg/L a ppm: calculadora y tabla \| QuimCalc |
| ppm: H1 | Conversor de ppm a mg/L (y de mg/L a ppm) | ppm a mg/L y mg/L a ppm: calculadora con %, mg/mL y ppb |
| ppm: description | …al instante, con tabla de equivalencias y corrección por densidad. Gratis. | mismo comienzo; termina «…y calcula cuántos mg o mL agregar para llegar a tus ppm. Gratis.» |
| ppm: calculadora | 2 conversiones | 10 conversiones, y una segunda calculadora: cuánto producto agregar para llegar a X ppm |
| ácidos: title | sin cambios | Acid Dilution Calculator: HCl, Sulfuric, Nitric \| QuimCalc |
| ácidos: H1 | Concentrated Acid Dilution Calculator | Acid Dilution Calculator: HCl, Sulfuric, Nitric and Other Concentrated Acids |
| ácidos: calculadora | había que escribir densidad, pureza y masa molar | lista con 9 reactivos que completa los datos y muestra la molaridad del frasco |

También: tabla de 1 a 10 000 ppm, y en ppm la pregunta que Google mostraba («Depende de…») ahora empieza con la cuenta. En ácidos: tabla de mL de concentrado para 1 L (0,1 a 2 M), dilución a % m/m y dos preguntas nuevas.

Los title no se tocaron: el de ppm viene de la prueba del 7/11 y el de ácidos tiene 10 días.

## Fuentes de los datos químicos
- Densidad, % y molaridad de reactivos concentrados: OpenStax, Chemistry, apéndice F; ficha de HNO₃ 70 % de Sigma-Aldrich (1,413 g/mL a 20 °C). Los volúmenes de la tabla se calcularon con C = ρ × 10 × % / M.
- Dilución de lejía: la cuenta coincide con la fórmula de partes del CDC (apéndice E, desinfección con cloro).

## Cómo medir (a partir del 26/1/2027)
Search Console → Rendimiento → filtro por página → últimas 4 semanas contra la tabla de arriba.
- ppm: mirar «ppm a %», «ppm a mg», «ppm a mg/ml» y «mg/ml a ppm». De «ppm a mg/l» no se espera casi nada.
- Ácidos: mirar primero la posición de las consultas visibles y después los clics.
