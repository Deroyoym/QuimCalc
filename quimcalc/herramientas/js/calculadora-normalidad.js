/* ============================================================
   CALCULADORA DE NORMALIDAD Y PESO EQUIVALENTE
   Archivo: herramientas/js/calculadora-normalidad.js

     N = M × f          (f = factor de equivalencia: H⁺, OH⁻ o e⁻ por mol)
     PE = M_m / f       (peso equivalente, g/eq)
     masa a pesar = N × V(L) × PE / (pureza / 100)

   Las masas molares de los reactivos precargados se calculan con
   herramientas/js/masas-atomicas.js (CIAAW/IUPAC), así coinciden
   con la calculadora de masa molar.

   Bilingüe: la misma lógica sirve para /herramientas/ (es) y
   /en/tools/normality-calculator.html (en); los textos están en T.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  const A = window.QCMasasAtomicas.MASAS;
  const masa = function (comp) {
    return Object.keys(comp).reduce(function (s, el) { return s + A[el] * comp[el]; }, 0);
  };

  /* Idioma de la página (<html lang>) */
  const EN = document.documentElement.lang === 'en';
  const T = EN ? {
    notas: {
      hcl: 'Monoprotic acid: 1 M = 1 N.',
      hno3: 'Monoprotic acid: 1 M = 1 N.',
      h2so4: 'Gives up 2 H⁺ in an acid-base titration: 1 M = 2 N.',
      h3po4: 'f depends on the end point: 1 up to pH ≈ 4.7 and 2 up to pH ≈ 9.7. The third H⁺ (pKa₃ ≈ 12.35) cannot be titrated directly in water; f = 3 only when all three react, for example when Ag₃PO₄ precipitates.',
      acetico: 'Monoprotic acid: 1 M = 1 N.',
      oxalico: 'Dihydrate (the usual solid). f = 2 as an acid and also as a reducing agent (2 e⁻ per mol).',
      naoh: 'Releases 1 OH⁻: 1 M = 1 N.',
      koh: 'Releases 1 OH⁻: 1 M = 1 N.',
      caoh2: 'Releases 2 OH⁻: 1 M = 2 N. Poorly soluble: in water it does not exceed about 0.047 N at 20 °C.',
      na2co3: 'f = 2 if titrated to CO₂ (methyl orange); f = 1 if titrated only to HCO₃⁻ (phenolphthalein).',
      kmno4: 'In acidic medium it gains 5 e⁻ (MnO₄⁻ → Mn²⁺); in neutral or weakly basic medium, 3 e⁻ (→ MnO₂).',
      k2cr2o7: 'Gains 6 e⁻ per mol (Cr₂O₇²⁻ → 2 Cr³⁺). It is a primary standard.',
      tiosulf: 'Pentahydrate (the usual solid). Gives up 1 e⁻ per mol in the reaction with iodine.',
      iodo: 'Gains 2 e⁻ per mol (I₂ → 2 I⁻). Dissolve it in KI solution, not in plain water.',
      agno3: 'Precipitation: 1 Ag⁺ per mol.',
      otro: 'Enter the molar mass and the equivalence factor of your reagent.',
    },
    otro: 'Other reagent',
    error: 'Error',
    errMm: 'Enter the molar mass (g/mol): a number greater than 0.',
    errF: 'Enter the equivalence factor f (H⁺, OH⁻ or e⁻ per mol): a number greater than 0.',
    errConc: 'Enter the concentration: a number greater than 0.',
    errN: 'Enter the target normality: a number greater than 0.',
    errV: 'Enter the volume to prepare: a number greater than 0.',
    errP: 'Purity must be a number greater than 0 and no more than 100 % (or leave it blank to use 100 %).',
    avisoEntero: 'The equivalence factor is usually a whole number (1, 2, 3, 5, 6…). Check the value.',
    avisoLiquido: function (M) { return 'This reagent is sold as a concentrated liquid. Instead of weighing it, calculate the volume with the <a href="concentrated-acid-dilution-calculator.html">concentrated acid dilution calculator</a>, using M = N / f = ' + M + ' mol/L.'; },
    avisoCaOH2: 'This exceeds the solubility of Ca(OH)₂ (about 0.047 N at 20 °C): not all of it will dissolve. For higher concentrations, use NaOH or KOH.',
    avisoIodo: 'I₂ is almost insoluble in water (about 0.0026 N). Dissolve it in concentrated KI solution (about 40 g/L for 0.1 N), which forms I₃⁻.',
    avisoEstandarizar: function (nombre) { return nombre + ' is not a primary standard, so weighing it does not give the exact normality. Prepare an approximate concentration and standardize it with the <a href="titrant-standardization-calculator.html">titrant standardization calculator</a>.'; },
    molaridad: 'molarity', normalidad: 'normality',
    masaDe: function (etq) { return 'Mass of ' + etq + ' to weigh'; },
    pe: 'EW',
    miniN: 'Normality', miniM: 'Molarity', miniPE: 'Equivalent weight', miniEq: 'Equivalents',
  } : {
    notas: {
      hcl: 'Ácido monoprótico: 1 M = 1 N.',
      hno3: 'Ácido monoprótico: 1 M = 1 N.',
      h2so4: 'Cede 2 H⁺ en una titulación ácido-base: 1 M = 2 N.',
      h3po4: 'f depende del punto final: 1 hasta pH ≈ 4,7 y 2 hasta pH ≈ 9,7. El tercer H⁺ (pKa₃ ≈ 12,35) no se titula directamente en agua; f = 3 solo si reaccionan los tres, por ejemplo al precipitar Ag₃PO₄.',
      acetico: 'Ácido monoprótico: 1 M = 1 N.',
      oxalico: 'Dihidratado (sólido habitual). f = 2 como ácido y también como reductor (2 e⁻ por mol).',
      naoh: 'Libera 1 OH⁻: 1 M = 1 N.',
      koh: 'Libera 1 OH⁻: 1 M = 1 N.',
      caoh2: 'Libera 2 OH⁻: 1 M = 2 N. Es poco soluble: en agua no supera ≈ 0,047 N a 20 °C.',
      na2co3: 'f = 2 si se titula hasta CO₂ (anaranjado de metilo); f = 1 si solo hasta HCO₃⁻ (fenolftaleína).',
      kmno4: 'En medio ácido gana 5 e⁻ (MnO₄⁻ → Mn²⁺); en medio neutro o débilmente básico, 3 e⁻ (→ MnO₂).',
      k2cr2o7: 'Gana 6 e⁻ por mol (Cr₂O₇²⁻ → 2 Cr³⁺). Es patrón primario.',
      tiosulf: 'Pentahidratado (sólido habitual). Cede 1 e⁻ por mol frente al yodo.',
      iodo: 'Gana 2 e⁻ por mol (I₂ → 2 I⁻). Se disuelve en solución de KI, no en agua sola.',
      agno3: 'Precipitación: 1 Ag⁺ por mol.',
      otro: 'Ingresa la masa molar y el factor de equivalencia de tu reactivo.',
    },
    otro: 'Otro reactivo',
    error: 'Error',
    errMm: 'Ingresa la masa molar (g/mol): un número mayor que 0.',
    errF: 'Ingresa el factor de equivalencia f (H⁺, OH⁻ o e⁻ por mol): un número mayor que 0.',
    errConc: 'Ingresa la concentración: un número mayor que 0.',
    errN: 'Ingresa la normalidad deseada: un número mayor que 0.',
    errV: 'Ingresa el volumen a preparar: un número mayor que 0.',
    errP: 'La pureza debe ser un número mayor que 0 y hasta 100 % (o déjala vacía para usar 100 %).',
    avisoEntero: 'El factor de equivalencia suele ser un entero (1, 2, 3, 5, 6…). Revisa el valor.',
    avisoLiquido: function (M) { return 'Este reactivo se compra como líquido concentrado: en lugar de pesarlo, calcula el volumen con la <a href="diluciones-reactivo-comercial.html">calculadora de dilución desde reactivo comercial</a> usando M = N / f = ' + M + ' mol/L.'; },
    avisoCaOH2: 'Supera la solubilidad del Ca(OH)₂ (≈ 0,047 N a 20 °C): no se disuelve todo. Para concentraciones mayores usa NaOH o KOH.',
    avisoIodo: 'El I₂ casi no se disuelve en agua (≈ 0,0026 N): disuélvelo en solución concentrada de KI (unos 40 g/L para 0,1 N), que forma I₃⁻.',
    avisoEstandarizar: function (nombre) { return 'El ' + nombre + ' no es patrón primario: pesándolo no se obtiene la normalidad exacta. Prepara una concentración aproximada y estandarízala con la <a href="factor-correccion-estandarizacion.html">calculadora de factor de corrección</a>.'; },
    molaridad: 'molaridad', normalidad: 'normalidad',
    masaDe: function (etq) { return 'Masa de ' + etq + ' a pesar'; },
    pe: 'PE',
    miniN: 'Normalidad', miniM: 'Molaridad', miniPE: 'Peso equivalente', miniEq: 'Equivalentes',
  };

  /* [nombre, composición, f por defecto, nota] */
  const REACTIVOS = {
    hcl:     ['HCl', { H: 1, Cl: 1 }, 1],
    hno3:    ['HNO₃', { H: 1, N: 1, O: 3 }, 1],
    h2so4:   ['H₂SO₄', { H: 2, S: 1, O: 4 }, 2],
    h3po4:   ['H₃PO₄', { H: 3, P: 1, O: 4 }, 2],
    acetico: ['CH₃COOH', { C: 2, H: 4, O: 2 }, 1],
    oxalico: ['H₂C₂O₄·2H₂O', { H: 6, C: 2, O: 6 }, 2],
    naoh:    ['NaOH', { Na: 1, O: 1, H: 1 }, 1],
    koh:     ['KOH', { K: 1, O: 1, H: 1 }, 1],
    caoh2:   ['Ca(OH)₂', { Ca: 1, O: 2, H: 2 }, 2],
    na2co3:  ['Na₂CO₃', { Na: 2, C: 1, O: 3 }, 2],
    kmno4:   ['KMnO₄', { K: 1, Mn: 1, O: 4 }, 5],
    k2cr2o7: ['K₂Cr₂O₇', { K: 2, Cr: 2, O: 7 }, 6],
    tiosulf: ['Na₂S₂O₃·5H₂O', { Na: 2, S: 2, O: 8, H: 10 }, 1],
    iodo:    ['I₂', { I: 2 }, 2],
    agno3:   ['AgNO₃', { Ag: 1, N: 1, O: 3 }, 1],
    otro:    [T.otro, null, null],
  };
  Object.keys(REACTIVOS).forEach(function (k) { REACTIVOS[k].push(T.notas[k]); });
  const LIQUIDOS = ['hcl', 'hno3', 'h2so4', 'h3po4', 'acetico'];
  const A_ESTANDARIZAR = ['naoh', 'koh', 'kmno4', 'tiosulf', 'iodo', 'caoh2'];

  const $ = function (id) { return document.getElementById(id); };
  const selReactivo = $('reactivo'), inMasa = $('masa-molar'), inF = $('feq'), nota = $('nota-reactivo');
  const selModo = $('modo');
  const res = $('resultado'), resEtiq = $('resultado-etiqueta'), resValor = $('resultado-valor'),
        resForm = $('resultado-formula'), resExtra = $('resultado-extra');
  const F = QCFormato.num;
  const E = function (x) { return QCFormato.num(x, 6, true); };

  function leer(id) {
    const t = String($(id).value).trim();
    return t === '' ? null : parseFloat(t);
  }
  const ok = function (x) { return x !== null && isFinite(x); };

  function elegirReactivo() {
    const r = REACTIVOS[selReactivo.value];
    if (r[1]) { inMasa.value = Number(masa(r[1]).toFixed(3)); inF.value = r[2]; }
    else { inMasa.value = ''; inF.value = ''; }
    nota.textContent = r[3];
    limpiar();
  }
  function mostrarModo() {
    document.querySelectorAll('.bloque-modo').forEach(function (b) { b.hidden = b.dataset.modo !== selModo.value; });
    limpiar();
  }
  function limpiar() { res.classList.remove('visible', 'resultado--error'); resExtra.innerHTML = ''; if (window.QCSiguientePaso) QCSiguientePaso.ocultar(); }

  function mostrarError(msg) {
    if (window.QCSiguientePaso) QCSiguientePaso.ocultar();
    res.classList.add('visible', 'resultado--error');
    resEtiq.textContent = T.error; resValor.textContent = msg; resForm.textContent = ''; resExtra.innerHTML = '';
  }
  function mostrar(etiqueta, valor, formula, minis, avisos, nombre) {
    res.classList.remove('resultado--error');
    resEtiq.innerHTML = etiqueta;   /* texto interno, con la fórmula en .sin-mayus */
    resValor.textContent = valor; resForm.textContent = formula;
    let html = '<div class="resultados-grilla">' + minis.map(function (m) {
      return '<div class="resultado-mini"><p class="resultado-mini__etiqueta">' + m[0] + '</p><p class="resultado-mini__valor">' + m[1] + '</p></div>';
    }).join('') + '</div>';
    (avisos || []).forEach(function (a) { html += '<p class="aviso-calculo">⚠️ ' + a + '</p>'; });
    resExtra.innerHTML = html;
    res.classList.add('visible');
    if (window.QuimCalcHistorial) window.QuimCalcHistorial.registrar(nombre + ': ' + valor, formula);
    res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* Masa en g; por encima de 1 kg se muestra en kg */
  function masaTexto(g) {
    return g >= 1000 ? F(g / 1000, 5) + ' kg' : QCFormato.masa(g, 5);
  }

  function calcular() {
    const Mm = leer('masa-molar'), f = leer('feq');
    if (!ok(Mm) || Mm <= 0) return mostrarError(T.errMm);
    if (!ok(f) || f <= 0) return mostrarError(T.errF);
    const PE = Mm / f;
    const clave = selReactivo.value;
    const nombre = REACTIVOS[clave][0];
    const etq = '<span class="sin-mayus">' + nombre + '</span>';
    const avisos = [];
    if (!Number.isInteger(f)) avisos.push(T.avisoEntero);

    if (selModo.value === 'convertir') {
      const c = leer('conc'), u = $('unidad-conc').value;
      if (!ok(c) || c <= 0) return mostrarError(T.errConc);
      const N = u === 'N' ? c : c * f;
      const M = u === 'M' ? c : c / f;
      mostrar(etq + ': ' + (u === 'N' ? T.molaridad : T.normalidad),
        u === 'N' ? F(M, 5) + ' mol/L (M)' : F(N, 5) + ' eq/L (N)',
        u === 'N' ? 'M = N / f = ' + E(c) + ' / ' + E(f) : 'N = M × f = ' + E(c) + ' × ' + E(f),
        [[T.miniN, F(N, 5) + ' N'], [T.miniM, F(M, 5) + ' M'], [T.miniPE, F(PE, 5) + ' g/eq']], avisos, nombre);
      if (window.QCSiguientePaso) {
        QCSiguientePaso.mostrar([
          { titulo: 'Diluir esta solución', detalle: 'C₁V₁ = C₂V₂ a partir de ' + F(c, 4) + (u === 'N' ? ' N' : ' M'),
            herramienta: 'calculadora-diluciones', params: { c1: c },
            en: { titulo: 'Dilute this solution', detalle: 'C₁V₁ = C₂V₂ starting from ' + F(c, 4) + (u === 'N' ? ' N' : ' M') } },
          { titulo: 'Normalidad vs. molaridad', detalle: 'Artículo · cuándo conviene usar cada una',
            url: '../blog/posts/normalidad-vs-molaridad.html',
            en: { titulo: 'Normality vs. molarity', detalle: 'Article · when to use each one' } }
        ]);
      }
    } else {
      const N = leer('n-deseada'), V = leer('v-prep'), Pl = leer('pureza');
      const P = Pl === null ? 100 : Pl;
      const uV = $('unidad-v').value;
      if (!ok(N) || N <= 0) return mostrarError(T.errN);
      if (!ok(V) || V <= 0) return mostrarError(T.errV);
      if (!isFinite(P) || P <= 0 || P > 100) return mostrarError(T.errP);
      const VL = uV === 'mL' ? V / 1000 : V;
      const m = N * VL * PE / (P / 100);

      if (LIQUIDOS.indexOf(clave) >= 0) {
        avisos.push(T.avisoLiquido(F(N / f, 4)));
      }
      if (clave === 'caoh2' && N > 0.047) {   /* solubilidad ≈ 0,047 N a 20 °C */
        avisos.push(T.avisoCaOH2);
      }
      if (clave === 'iodo') {
        avisos.push(T.avisoIodo);
      }
      if (A_ESTANDARIZAR.indexOf(clave) >= 0) {
        avisos.push(T.avisoEstandarizar(nombre));
      }
      mostrar(T.masaDe(etq), masaTexto(m),
        'm = N × V × ' + T.pe + ' / (P/100) = ' + E(N) + ' eq/L × ' + E(VL) + ' L × ' + F(PE, 5) + ' g/eq' + (P < 100 ? ' / ' + E(P / 100) : ''),
        [[T.miniPE, F(PE, 5) + ' g/eq'], [T.miniEq, F(N * VL, 5) + ' eq'], [T.miniM, F(N / f, 5) + ' M']], avisos, nombre);
      if (window.QCSiguientePaso) {
        const pasos = [];
        if (LIQUIDOS.indexOf(clave) >= 0) {
          pasos.push({ titulo: 'Calcular el volumen del ácido concentrado', detalle: 'Se compra líquido: la molaridad (' + F(N / f, 4) + ' mol/L) ya va cargada',
            herramienta: 'diluciones-reactivo-comercial', params: { 'c-final': N / f, 'unidad-c': 'mol/L', 'v-final': V, 'unidad-v': uV, 'masa-molar': Mm } });
        }
        if (A_ESTANDARIZAR.indexOf(clave) >= 0 || LIQUIDOS.indexOf(clave) >= 0) {
          pasos.push({ titulo: 'Estandarizar la solución', detalle: 'No es patrón primario: calcula su factor de corrección',
            herramienta: 'factor-correccion-estandarizacion', params: { 'c-nominal': N / f } });
        }
        pasos.push({ titulo: 'Preparar soluciones más diluidas', detalle: 'C₁V₁ = C₂V₂ a partir de ' + F(N, 4) + ' N',
          herramienta: 'calculadora-diluciones', params: { c1: N } });
        QCSiguientePaso.mostrar(pasos);
      }
    }
  }

  selReactivo.addEventListener('change', elegirReactivo);
  selModo.addEventListener('change', mostrarModo);
  document.querySelectorAll('.calculadora input, .calculadora select').forEach(function (el) {
    if (el !== selReactivo && el !== selModo) el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', limpiar);
  });
  $('btn-calcular').addEventListener('click', calcular);
  elegirReactivo();
  mostrarModo();
});
