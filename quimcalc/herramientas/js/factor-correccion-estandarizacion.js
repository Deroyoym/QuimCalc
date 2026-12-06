/* ============================================================
   FACTOR DE CORRECCIÓN / ESTANDARIZACIÓN DE SOLUCIONES
   Archivo: herramientas/js/factor-correccion-estandarizacion.js

   Para cada réplica:
     n(patrón)    = m × (P/100) / M(patrón)
     n(titulante) = n(patrón) × r            (r = mol titulante / mol patrón)
     C(real)      = n(titulante) / ((V − V_blanco) / 1000)
     f            = C(real) / C(nominal)
   Resultado: media, desvío estándar y CV % de f.

   Las masas molares de los patrones salen de masas-atomicas.js.
   La misma lógica sirve para /herramientas/ (es) y /en/tools/ (en):
   los textos van en T y en los pares [es, en] de PARES.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  const EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  const L = function (par) { return EN ? par[1] : par[0]; };   // [texto en español, texto en inglés]

  const T = EN ? {
    error: 'Error',
    errCn: 'Enter the nominal titrant concentration (mol/L): a number greater than 0.',
    errMp: 'Enter the molar mass of the primary standard (g/mol): a number greater than 0.',
    errR: 'Enter the stoichiometric ratio (mol of titrant per mol of standard): a number greater than 0.',
    errP: 'The purity of the standard must be a number greater than 0 and up to 100 % (or leave it blank to use 100 %).',
    errVb: 'The blank volume is not valid: leave it blank or enter a number greater than or equal to 0.',
    rep: 'Replicate ',
    errRepIncompleta: ': enter both the mass and the volume, or leave both blank.',
    errRepMasa: ': the mass is not a valid number.',
    errRepVol: ': the volume is not a valid number.',
    errRepPos: ': the mass and the volume must be greater than 0.',
    errRepBlanco: ': the titrant volume must be greater than the blank.',
    errSinRep: 'Enter at least one replicate (mass of standard and titrant volume).',
    avisoPocas: 'With fewer than 3 replicates, repeatability cannot be properly assessed. Standardization is usually done in triplicate.',
    avisoCV: 'The CV between replicates exceeds 0.2 %, a common criterion for titrant standardization (a guide only: follow your own procedure). Check the replicates that deviate from the mean.',
    avisoRango: 'The factor is outside 0.95–1.05: the solution deviates by more than 5 % from nominal (some pharmacopeias require 0.970–1.030). Check the data or prepare the solution again.',
    avisoPureza: 'The purity is below 90 %, which is unusual for a primary standard. Did you enter it as a fraction (0.9995) instead of a percentage (99.95)?',
    avisoVol: 'A titrant volume is below 10 mL: with a 25 or 50 mL burette, the relative reading error grows. Weigh out more primary standard.',
    avisoMasa: 'A standard mass is below 0.1 g: with a 0.1 mg balance, the weighing error exceeds 0.1 %. If you take an aliquot of a stock solution of the standard, enter the equivalent mass: m × V(aliquot) / V(total).',
    etiqueta: 'Correction factor for ',
    etiquetaMedia: function (n) { return ' (mean of ' + n + ' replicates)'; },
    formula: 'C(actual) = m × (P/100) / M × r / [(V − V blank) / 1000];  f = C(actual) / ',
    cReal: 'Actual concentration',
    replicas: 'Replicates',
    desvio: 'Standard deviation of f',
    replica: 'Replicate '
  } : {
    error: 'Error',
    errCn: 'Ingresa la concentración nominal del titulante (mol/L): un número mayor que 0.',
    errMp: 'Ingresa la masa molar del patrón (g/mol): un número mayor que 0.',
    errR: 'Ingresa la relación estequiométrica (mol de titulante por mol de patrón): un número mayor que 0.',
    errP: 'La pureza del patrón debe ser un número mayor que 0 y hasta 100 % (o déjala vacía para usar 100 %).',
    errVb: 'El volumen del blanco no es válido: déjalo vacío o ingresa un número mayor o igual a 0.',
    rep: 'Réplica ',
    errRepIncompleta: ': completa la masa y el volumen, o deja los dos vacíos.',
    errRepMasa: ': la masa no es un número válido.',
    errRepVol: ': el volumen no es un número válido.',
    errRepPos: ': la masa y el volumen deben ser mayores que 0.',
    errRepBlanco: ': el volumen gastado debe ser mayor que el blanco.',
    errSinRep: 'Completa al menos una réplica (masa del patrón y volumen gastado).',
    avisoPocas: 'Con menos de 3 réplicas no se puede evaluar bien la repetibilidad. Lo habitual es estandarizar por triplicado.',
    avisoCV: 'El CV entre réplicas supera 0,2 %, un criterio frecuente para estandarizar titulantes (orientativo: sigue el de tu procedimiento). Revisa las réplicas que se alejan de la media.',
    avisoRango: 'El factor está fuera de 0,95–1,05: la solución se aparta más de un 5 % de lo nominal (algunas farmacopeas piden 0,970–1,030). Revisa los datos o prepara la solución de nuevo.',
    avisoPureza: 'La pureza es menor del 90 %, poco habitual en un patrón primario. ¿La escribiste como fracción (0,9995) en lugar de porcentaje (99,95)?',
    avisoVol: 'Algún volumen gastado es menor de 10 mL: con una bureta de 25 o 50 mL el error relativo de lectura crece. Conviene pesar más patrón.',
    avisoMasa: 'Alguna masa de patrón es menor de 0,1 g: con una balanza de 0,1 mg el error de pesada supera el 0,1 %. Si usas una alícuota de una solución madre del patrón, ingresa la masa equivalente: m × V(alícuota) / V(total).',
    etiqueta: 'Factor de corrección del ',
    etiquetaMedia: function (n) { return ' (media de ' + n + ' réplicas)'; },
    formula: 'C(real) = m × (P/100) / M × r / [(V − V blanco) / 1000];  f = C(real) / ',
    cReal: 'Concentración real',
    replicas: 'Réplicas',
    desvio: 'Desvío estándar de f',
    replica: 'Réplica '
  };

  const A = window.QCMasasAtomicas.MASAS;
  const masa = function (comp) {
    return Object.keys(comp).reduce(function (s, el) { return s + A[el] * comp[el]; }, 0);
  };

  /* [titulante, patrón, composición del patrón, r = mol titulante / mol patrón, reacción e indicador]
     Los textos van como [español, inglés]. */
  const PARES = {
    'naoh-khp':     [['NaOH', 'NaOH'], ['biftalato de potasio (KHP)', 'potassium hydrogen phthalate (KHP)'], { C: 8, H: 5, K: 1, O: 4 }, 1,
                     ['HP⁻(ac) + OH⁻(ac) → P²⁻(ac) + H₂O(l). Indicador: fenolftaleína.',
                      'HP⁻(aq) + OH⁻(aq) → P²⁻(aq) + H₂O(l). Indicator: phenolphthalein.']],
    'hcl-na2co3':   [['HCl', 'HCl'], ['carbonato de sodio', 'sodium carbonate'], { Na: 2, C: 1, O: 3 }, 2,
                     ['CO₃²⁻(ac) + 2 H⁺(ac) → CO₂(g) + H₂O(l). Indicador: anaranjado de metilo o verde de bromocresol, hirviendo cerca del punto final para eliminar el CO₂.',
                      'CO₃²⁻(aq) + 2 H⁺(aq) → CO₂(g) + H₂O(l). Indicator: methyl orange or bromocresol green; boil near the end point to expel CO₂.']],
    'hcl-borax':    [['HCl', 'HCl'], ['bórax (Na₂B₄O₇·10H₂O)', 'borax (Na₂B₄O₇·10H₂O)'], { Na: 2, B: 4, O: 17, H: 20 }, 2,
                     ['B₄O₇²⁻(ac) + 2 H⁺(ac) + 5 H₂O(l) → 4 H₃BO₃(ac). Indicador: rojo de metilo.',
                      'B₄O₇²⁻(aq) + 2 H⁺(aq) + 5 H₂O(l) → 4 H₃BO₃(aq). Indicator: methyl red.']],
    'hcl-tris':     [['HCl', 'HCl'], ['TRIS (tris(hidroximetil)aminometano)', 'TRIS (tris(hydroxymethyl)aminomethane)'], { C: 4, H: 11, N: 1, O: 3 }, 1,
                     ['RNH₂(ac) + H⁺(ac) → RNH₃⁺(ac). Indicador: verde de bromocresol.',
                      'RNH₂(aq) + H⁺(aq) → RNH₃⁺(aq). Indicator: bromocresol green.']],
    'edta-caco3':   [['EDTA', 'EDTA'], ['carbonato de calcio', 'calcium carbonate'], { Ca: 1, C: 1, O: 3 }, 1,
                     ['Ca²⁺(ac) + Y⁴⁻(ac) → CaY²⁻(ac), con el CaCO₃ disuelto en HCl. Indicador: negro de eriocromo T o calmagita a pH 10 (con un poco de Mg-EDTA), o calcón a pH 12–13.',
                      'Ca²⁺(aq) + Y⁴⁻(aq) → CaY²⁻(aq), after dissolving the CaCO₃ in HCl. Indicator: Eriochrome Black T or calmagite at pH 10 (with a little Mg-EDTA), or calcon at pH 12–13.']],
    'edta-zn':      [['EDTA', 'EDTA'], ['zinc metálico', 'zinc metal'], { Zn: 1 }, 1,
                     ['Zn²⁺(ac) + Y⁴⁻(ac) → ZnY²⁻(ac). Indicador: negro de eriocromo T a pH 10.',
                      'Zn²⁺(aq) + Y⁴⁻(aq) → ZnY²⁻(aq). Indicator: Eriochrome Black T at pH 10.']],
    'tio-kio3':     [['Na₂S₂O₃', 'Na₂S₂O₃'], ['yodato de potasio', 'potassium iodate'], { K: 1, I: 1, O: 3 }, 6,
                     ['IO₃⁻ + 5 I⁻ + 6 H⁺ → 3 I₂ + 3 H₂O; 3 I₂ + 6 S₂O₃²⁻ → 6 I⁻ + 3 S₄O₆²⁻ (todo en solución acuosa). Indicador: almidón, cerca del punto final.',
                      'IO₃⁻ + 5 I⁻ + 6 H⁺ → 3 I₂ + 3 H₂O; 3 I₂ + 6 S₂O₃²⁻ → 6 I⁻ + 3 S₄O₆²⁻ (all in aqueous solution). Indicator: starch, added near the end point.']],
    'tio-k2cr2o7':  [['Na₂S₂O₃', 'Na₂S₂O₃'], ['dicromato de potasio', 'potassium dichromate'], { K: 2, Cr: 2, O: 7 }, 6,
                     ['Cr₂O₇²⁻ + 6 I⁻ + 14 H⁺ → 2 Cr³⁺ + 3 I₂ + 7 H₂O; 3 I₂ + 6 S₂O₃²⁻ → 6 I⁻ + 3 S₄O₆²⁻ (todo en solución acuosa). Indicador: almidón, cerca del punto final.',
                      'Cr₂O₇²⁻ + 6 I⁻ + 14 H⁺ → 2 Cr³⁺ + 3 I₂ + 7 H₂O; 3 I₂ + 6 S₂O₃²⁻ → 6 I⁻ + 3 S₄O₆²⁻ (all in aqueous solution). Indicator: starch, added near the end point.']],
    'kmno4-oxalato':[['KMnO₄', 'KMnO₄'], ['oxalato de sodio', 'sodium oxalate'], { Na: 2, C: 2, O: 4 }, 0.4,
                     ['2 MnO₄⁻(ac) + 5 C₂O₄²⁻(ac) + 16 H⁺(ac) → 2 Mn²⁺(ac) + 10 CO₂(g) + 8 H₂O(l), en caliente. El permanganato actúa como su propio indicador.',
                      '2 MnO₄⁻(aq) + 5 C₂O₄²⁻(aq) + 16 H⁺(aq) → 2 Mn²⁺(aq) + 10 CO₂(g) + 8 H₂O(l), titrated hot. Permanganate acts as its own indicator.']],
    'agno3-nacl':   [['AgNO₃', 'AgNO₃'], ['cloruro de sodio', 'sodium chloride'], { Na: 1, Cl: 1 }, 1,
                     ['Ag⁺(ac) + Cl⁻(ac) → AgCl(s). Indicador: cromato de potasio (Mohr) o fluoresceína (Fajans).',
                      'Ag⁺(aq) + Cl⁻(aq) → AgCl(s). Indicator: potassium chromate (Mohr) or fluorescein (Fajans).']],
    'otro':         [['Titulante', 'Titrant'], ['patrón', 'standard'], null, null,
                     ['Ingresa la masa molar del patrón y la relación estequiométrica.',
                      'Enter the molar mass of the standard and the stoichiometric ratio.']],
  };

  const $ = function (id) { return document.getElementById(id); };
  const selPar = $('par'), inM = $('m-patron'), inR = $('relacion'), nota = $('nota-par');
  const res = $('resultado'), resEtiq = $('resultado-etiqueta'), resValor = $('resultado-valor'),
        resForm = $('resultado-formula'), resExtra = $('resultado-extra');
  const F = QCFormato.num;
  const E = function (x) { return QCFormato.num(x, 6, true); };   // repetir una entrada sin ceros de relleno
  const NREP = 5;

  /* null = campo vacío; NaN = texto que no es un número */
  function leer(id) {
    /* Campo numérico nativo (página en inglés, sin entrada-decimal.js): «1,2,3» o «1e999» dejan value vacío y badInput */
    if ($(id).validity && $(id).validity.badInput) return NaN;
    const t = String($(id).value).trim();
    return t === '' ? null : parseFloat(t);
  }
  const ok = function (x) { return x !== null && isFinite(x); };

  function elegirPar() {
    const p = PARES[selPar.value];
    if (p[2]) { inM.value = Number(masa(p[2]).toFixed(3)); inR.value = p[3]; }
    else { inM.value = ''; inR.value = ''; }
    nota.textContent = L(p[4]);
    limpiar();
  }
  function limpiar() { res.classList.remove('visible', 'resultado--error'); resExtra.innerHTML = ''; }
  function mostrarError(msg) {
    res.classList.add('visible', 'resultado--error');
    resEtiq.textContent = T.error; resValor.textContent = msg; resForm.textContent = ''; resExtra.innerHTML = '';
  }

  function calcular() {
    const par = PARES[selPar.value];
    const titulante = L(par[0]);
    const Cn = leer('c-nominal'), Mp = leer('m-patron'), r = leer('relacion');
    const Pl = leer('pureza-patron'), P = Pl === null ? 100 : Pl;
    const Vbl = leer('v-blanco'), Vb = Vbl === null ? 0 : Vbl;
    if (!ok(Cn) || Cn <= 0) return mostrarError(T.errCn);
    if (!ok(Mp) || Mp <= 0) return mostrarError(T.errMp);
    if (!ok(r) || r <= 0) return mostrarError(T.errR);
    if (!isFinite(P) || P <= 0 || P > 100) return mostrarError(T.errP);
    if (!isFinite(Vb) || Vb < 0) return mostrarError(T.errVb);

    const filas = [];
    for (let i = 1; i <= NREP; i++) {
      const m = leer('rep-m-' + i), V = leer('rep-v-' + i);
      if (m === null && V === null) continue;
      if (m === null || V === null) return mostrarError(T.rep + i + T.errRepIncompleta);
      if (!isFinite(m)) return mostrarError(T.rep + i + T.errRepMasa);
      if (!isFinite(V)) return mostrarError(T.rep + i + T.errRepVol);
      if (m <= 0 || V <= 0) return mostrarError(T.rep + i + T.errRepPos);
      if (V <= Vb) return mostrarError(T.rep + i + T.errRepBlanco);
      const nPat = m * (P / 100) / Mp;
      const C = nPat * r / ((V - Vb) / 1000);
      filas.push({ i: i, m: m, V: V, C: C, f: C / Cn });
    }
    if (!filas.length) return mostrarError(T.errSinRep);

    const n = filas.length;
    const fs = filas.map(function (x) { return x.f; });
    const media = fs.reduce(function (a, b) { return a + b; }, 0) / n;
    const s = n > 1 ? Math.sqrt(fs.reduce(function (a, v) { return a + (v - media) * (v - media); }, 0) / (n - 1)) : null;
    const cv = s !== null ? 100 * s / media : null;

    const avisos = [];
    if (n < 3) avisos.push(T.avisoPocas);
    if (cv !== null && cv > 0.2) avisos.push(T.avisoCV);
    if (media < 0.95 || media > 1.05) avisos.push(T.avisoRango);
    if (P < 90) avisos.push(T.avisoPureza);
    if (filas.some(function (x) { return x.V - Vb < 10; })) avisos.push(T.avisoVol);
    if (filas.some(function (x) { return x.m < 0.1; })) avisos.push(T.avisoMasa);

    res.classList.remove('resultado--error');
    resEtiq.innerHTML = T.etiqueta + '<span class="sin-mayus">' + titulante + '</span>' + (n > 1 ? T.etiquetaMedia(n) : '');
    resValor.textContent = 'f = ' + F(media, 5);
    resForm.textContent = T.formula + E(Cn) + ' mol/L';
    const minis = [[T.cReal, F(media * Cn, 5) + ' mol/L'], [T.replicas, String(n)]];
    if (s !== null) { minis.push([T.desvio, F(s, 3)]); minis.push(['CV', F(cv, 3) + ' %']); }
    let html = '<div class="resultados-grilla">' + minis.map(function (x) {
      return '<div class="resultado-mini"><p class="resultado-mini__etiqueta">' + x[0] + '</p><p class="resultado-mini__valor">' + x[1] + '</p></div>';
    }).join('') + '</div>';
    html += '<ul class="detalle-replicas">' + filas.map(function (x) {
      return '<li>' + T.replica + x.i + ': ' + E(x.m) + ' g, ' + E(x.V) + ' mL → ' + F(x.C, 5) + ' mol/L (f = ' + F(x.f, 5) + ')</li>';
    }).join('') + '</ul>';
    avisos.forEach(function (a) { html += '<p class="aviso-calculo">⚠️ ' + a + '</p>'; });
    resExtra.innerHTML = html;
    res.classList.add('visible');
    if (window.QuimCalcHistorial) window.QuimCalcHistorial.registrar(titulante + ': ' + resValor.textContent, resForm.textContent);
    res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  selPar.addEventListener('change', elegirPar);
  document.querySelectorAll('.calculadora input').forEach(function (el) { el.addEventListener('input', limpiar); });
  $('btn-calcular').addEventListener('click', calcular);
  elegirPar();
});
