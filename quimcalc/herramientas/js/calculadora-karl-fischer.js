/* ============================================================
   CALCULADORA DE KARL FISCHER
   Archivo: herramientas/js/calculadora-karl-fischer.js

   Modos:
     1. Factor (título) del reactivo, F en mg de agua por mL:
          F = m(agua) / V
        con agua pura, tartrato sódico dihidratado (15,66 % de agua)
        o un estándar líquido certificado (mg de agua por g).
        Hasta 3 réplicas: media, desvío estándar y CV %.
     2. % de agua por KF volumétrico:
          % H₂O = (V − V_blanco) × F / (10 × m_muestra[g])
     3. % de agua por KF coulométrico (el equipo da µg de agua):
          % H₂O = (µg − µg_blanco) / (m_muestra[g] × 10⁴)
   Usa QCFormato (js/formato-numero.js) para los números.
   Bilingüe: textos en T según <html lang> (es / en).
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* Agua en el tartrato sódico dihidratado, Na₂C₄H₄O₆·2H₂O:
     2 × 18,015 / 230,08 = 0,15660 (masas atómicas CIAAW) */
  const FRACCION_TARTRATO = 2 * 18.015 / 230.08;

  /* Idioma de la página: el mismo JS sirve para /herramientas/ (es) y /en/tools/ (en).
     Los números pasan por QCFormato, que ya usa punto decimal en inglés. */
  const EN = document.documentElement.lang === 'en';
  const T = EN ? {
    error: 'Error',
    pAgua: 'pure water',
    pTartrato: 'sodium tartrate dihydrate',
    pEstandar: 'liquid standard',
    errContenido: 'Enter the water content of the standard (mg/g): a number greater than 0.',
    errContenidoMax: 'The water content cannot exceed 1000 mg/g.',
    errRepIncompleta: i => 'Replicate ' + i + ': enter both the mass and the volume, or leave both blank.',
    errRepMasa: i => 'Replicate ' + i + ': the mass is not a valid number.',
    errRepVol: i => 'Replicate ' + i + ': the volume is not a valid number.',
    errRepPositivo: i => 'Replicate ' + i + ': the mass and the volume must be greater than 0.',
    detalleRep: (i, agua, v, f) => 'Replicate ' + i + ': ' + agua + ' mg of water / ' + v + ' mL = ' + f + ' mg/mL',
    errSinRep: 'Fill in at least one replicate (standard mass and titrant volume).',
    avUnaRep: 'A single replicate cannot show repeatability. Determine the titer in duplicate or triplicate.',
    avCV: 'The CV between replicates is above 1 %. Check the standard addition, the drift and the end-point stability before using the titer (your lab procedure sets the acceptance limit; many require 0.5 % or less).',
    avRango: 'The titer is far from common reagents (≈ 1, 2 or 5 mg/mL). Check the units: the standard mass goes in mg.',
    fAgua: 'F = m(water) / V',
    fTartrato: 'F = m(tartrate) × 0.1566 / V   (0.1566 = 2 × 18.015 / 230.08)',
    fEstandar: 'F = m(standard) × content / 1000 / V',
    replicas: 'Replicates',
    desvio: 'Standard deviation',
    cv: 'CV',
    etFactor: (patron, n) => 'Reagent titer (' + patron + ')' + (n > 1 ? ', mean of ' + n + ' replicates' : ''),
    errVolFactor: 'Enter the reagent titer (mg/mL): a number greater than 0.',
    errVolV: 'Enter the titrant volume consumed (mL): a number greater than 0.',
    errVolBlanco: 'The blank is not a valid number: leave it blank or enter a volume of 0 or more.',
    errVolBlancoMayor: 'The blank volume must be less than the volume consumed by the sample.',
    errMasa: 'Enter the sample mass (g): a number greater than 0.',
    avVol100: 'The result is above 100 %: check the units (mass in g, titer in mg/mL).',
    avVolPoco: 'Less than 0.5 mL was consumed: the burette error has a large effect. If possible, increase the sample mass.',
    etVol: 'Water in the sample (volumetric KF)',
    aguaTitulada: 'Water titrated',
    contenido: 'Content',
    errCouUg: 'Enter the µg of water reported by the instrument: a number greater than 0.',
    errCouBlanco: 'The blank is not a valid number: leave it blank or enter a value of 0 or more.',
    errCouBlancoMayor: 'The blank must be less than the water measured in the sample.',
    avCou100: 'The result is above 100 %: check the units (sample mass in g, water in µg).',
    avCouPoco: 'Less than 10 µg of net water: the result is very sensitive to drift. If possible, increase the sample mass.',
    avCouMucho: 'More than 10 mg of water: coulometric KF is meant for trace levels; use volumetric KF for high water contents.',
    etCou: 'Water in the sample (coulometric KF)',
    aguaNeta: 'Net water'
  } : {
    error: 'Error',
    pAgua: 'agua',
    pTartrato: 'tartrato sódico dihidratado',
    pEstandar: 'estándar líquido',
    errContenido: 'Ingresa el contenido de agua del estándar (mg/g): un número mayor que 0.',
    errContenidoMax: 'El contenido de agua no puede superar 1000 mg/g.',
    errRepIncompleta: i => 'Réplica ' + i + ': completa la masa y el volumen, o deja los dos vacíos.',
    errRepMasa: i => 'Réplica ' + i + ': la masa no es un número válido.',
    errRepVol: i => 'Réplica ' + i + ': el volumen no es un número válido.',
    errRepPositivo: i => 'Réplica ' + i + ': la masa y el volumen deben ser mayores que 0.',
    detalleRep: (i, agua, v, f) => 'Réplica ' + i + ': ' + agua + ' mg de agua / ' + v + ' mL = ' + f + ' mg/mL',
    errSinRep: 'Completa al menos una réplica (masa del patrón y volumen gastado).',
    avUnaRep: 'Con una sola réplica no se puede evaluar la repetibilidad. Se recomienda determinar el factor por duplicado o triplicado.',
    avCV: 'El CV entre réplicas supera el 1 %. Revisa la inyección del patrón, la deriva y la estabilidad del punto final antes de usar el factor (el criterio de aceptación lo fija el procedimiento del laboratorio; muchos piden 0,5 % o menos).',
    avRango: 'El factor queda lejos de los reactivos habituales (≈ 1, 2 o 5 mg/mL). Revisa las unidades: la masa del patrón va en mg.',
    fAgua: 'F = m(agua) / V',
    fTartrato: 'F = m(tartrato) × 0,1566 / V   (0,1566 = 2 × 18,015 / 230,08)',
    fEstandar: 'F = m(estándar) × contenido / 1000 / V',
    replicas: 'Réplicas',
    desvio: 'Desvío estándar',
    cv: 'CV',
    etFactor: (patron, n) => 'Factor del reactivo (' + patron + ')' + (n > 1 ? ', media de ' + n + ' réplicas' : ''),
    errVolFactor: 'Ingresa el factor del reactivo (mg/mL): un número mayor que 0.',
    errVolV: 'Ingresa el volumen de reactivo gastado (mL): un número mayor que 0.',
    errVolBlanco: 'El blanco no es un número válido: déjalo vacío o ingresa un volumen mayor o igual a 0.',
    errVolBlancoMayor: 'El volumen del blanco debe ser menor que el gastado con la muestra.',
    errMasa: 'Ingresa la masa de muestra (g): un número mayor que 0.',
    avVol100: 'El resultado supera el 100 %: revisa las unidades (masa en g, factor en mg/mL).',
    avVolPoco: 'Se gastaron menos de 0,5 mL: el error de la bureta pesa mucho. Si es posible, aumenta la masa de muestra.',
    etVol: 'Agua en la muestra (KF volumétrico)',
    aguaTitulada: 'Agua titulada',
    contenido: 'Contenido',
    errCouUg: 'Ingresa los µg de agua que informa el equipo: un número mayor que 0.',
    errCouBlanco: 'El blanco no es un número válido: déjalo vacío o ingresa un valor mayor o igual a 0.',
    errCouBlancoMayor: 'El blanco debe ser menor que el agua medida en la muestra.',
    avCou100: 'El resultado supera el 100 %: revisa las unidades (masa de muestra en g, agua en µg).',
    avCouPoco: 'Menos de 10 µg de agua neta: el resultado es muy sensible a la deriva. Si es posible, aumenta la masa de muestra.',
    avCouMucho: 'Más de 10 mg de agua: el método coulométrico es para trazas; para contenidos altos conviene el volumétrico.',
    etCou: 'Agua en la muestra (KF coulométrico)',
    aguaNeta: 'Agua neta'
  };

  const $ = function (id) { return document.getElementById(id); };
  const selModo   = $('modo');
  const selPatron = $('patron');
  const bloques   = document.querySelectorAll('.bloque-modo');
  const res       = $('resultado');
  const resEtiq   = $('resultado-etiqueta');
  const resValor  = $('resultado-valor');
  const resForm   = $('resultado-formula');
  const resExtra  = $('resultado-extra');

  /* null = campo vacío; NaN = texto que no es un número */
  function leer(id) {
    const el = $(id);
    const t = el ? String(el.value).trim() : '';
    return t === '' ? null : parseFloat(t);
  }
  const ok = function (x) { return x !== null && isFinite(x); };
  const F = QCFormato.num;
  const E = function (x) { return QCFormato.num(x, 6, true); };   // repetir una entrada sin ceros de relleno

  function mostrarModo() {
    bloques.forEach(function (b) { b.hidden = b.dataset.modo !== selModo.value; });
    $('campo-contenido').hidden = selPatron.value !== 'estandar';
    limpiar();
  }
  function limpiar() { res.classList.remove('visible', 'resultado--error'); resExtra.innerHTML = ''; }

  function mostrarError(msg) {
    res.classList.add('visible', 'resultado--error');
    resEtiq.textContent = T.error;
    resValor.textContent = msg;
    resForm.textContent = '';
    resExtra.innerHTML = '';
  }

  function mostrar(etiqueta, valor, formula, minis, avisos, detalle) {
    res.classList.remove('resultado--error');
    resEtiq.textContent = etiqueta;
    resValor.textContent = valor;
    resForm.textContent = formula;
    let html = '';
    if (minis && minis.length) {
      html += '<div class="resultados-grilla">' + minis.map(function (m) {
        return '<div class="resultado-mini"><p class="resultado-mini__etiqueta">' + m[0] +
               '</p><p class="resultado-mini__valor">' + m[1] + '</p></div>';
      }).join('') + '</div>';
    }
    if (detalle && detalle.length) html += '<ul class="detalle-replicas">' + detalle.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul>';
    (avisos || []).forEach(function (a) { html += '<p class="aviso-calculo">⚠️ ' + a + '</p>'; });
    resExtra.innerHTML = html;
    res.classList.add('visible');
    if (window.QuimCalcHistorial) window.QuimCalcHistorial.registrar(valor, formula);
    res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* Campo opcional (blanco): vacío → 0; texto inválido → NaN (da error) */
  function opcional(id) {
    const v = leer(id);
    return v === null ? 0 : v;
  }

  function estadistica(valores) {
    const n = valores.length;
    const media = valores.reduce(function (a, b) { return a + b; }, 0) / n;
    if (n < 2) return { n: n, media: media, s: null, cv: null };
    const s = Math.sqrt(valores.reduce(function (a, v) { return a + (v - media) * (v - media); }, 0) / (n - 1));
    return { n: n, media: media, s: s, cv: 100 * s / media };
  }

  /* ── 1. Factor del reactivo ─────────────────────────────── */
  function calcularFactor() {
    const patron = selPatron.value;
    let fraccion, nombrePatron;
    if (patron === 'agua') { fraccion = 1; nombrePatron = T.pAgua; }
    else if (patron === 'tartrato') { fraccion = FRACCION_TARTRATO; nombrePatron = T.pTartrato; }
    else {
      const cont = leer('contenido');
      if (!ok(cont) || cont <= 0) return mostrarError(T.errContenido);
      if (cont > 1000) return mostrarError(T.errContenidoMax);
      fraccion = cont / 1000; nombrePatron = T.pEstandar;
    }

    const factores = [], detalle = [];
    for (let i = 1; i <= 3; i++) {
      const m = leer('rep-m-' + i), v = leer('rep-v-' + i);
      if (m === null && v === null) continue;
      if (m === null || v === null) return mostrarError(T.errRepIncompleta(i));
      if (!isFinite(m)) return mostrarError(T.errRepMasa(i));
      if (!isFinite(v)) return mostrarError(T.errRepVol(i));
      if (m <= 0 || v <= 0) return mostrarError(T.errRepPositivo(i));
      const agua = m * fraccion;
      const f = agua / v;
      factores.push(f);
      detalle.push(T.detalleRep(i, F(agua, 4), E(v), F(f, 5)));
    }
    if (!factores.length) return mostrarError(T.errSinRep);

    const st = estadistica(factores);
    const avisos = [];
    if (st.n === 1) avisos.push(T.avUnaRep);
    if (st.cv !== null && st.cv > 1) avisos.push(T.avCV);
    if (st.media < 0.5 || st.media > 10) avisos.push(T.avRango);

    const formula = patron === 'agua'
      ? T.fAgua
      : patron === 'tartrato'
        ? T.fTartrato
        : T.fEstandar;
    const minis = [[T.replicas, String(st.n)]];
    if (st.s !== null) { minis.push([T.desvio, F(st.s, 3) + ' mg/mL']); minis.push([T.cv, F(st.cv, 3) + ' %']); }
    mostrar(T.etFactor(nombrePatron, st.n),
      'F = ' + F(st.media, 5) + ' mg/mL', formula, minis, avisos, st.n > 1 ? detalle : null);
  }

  /* ── 2. Volumétrico ─────────────────────────────────────── */
  function calcularVolumetrico() {
    const f = leer('vol-factor'), v = leer('vol-v'), vb = opcional('vol-blanco'), m = leer('vol-masa');
    if (!ok(f) || f <= 0) return mostrarError(T.errVolFactor);
    if (!ok(v) || v <= 0) return mostrarError(T.errVolV);
    if (!isFinite(vb) || vb < 0) return mostrarError(T.errVolBlanco);
    if (vb >= v) return mostrarError(T.errVolBlancoMayor);
    if (!ok(m) || m <= 0) return mostrarError(T.errMasa);

    const agua = (v - vb) * f;              // mg
    const pct  = agua / (10 * m);
    const ppm  = agua / m * 1000;           // mg/kg
    const avisos = [];
    if (pct > 100) avisos.push(T.avVol100);
    if (v - vb < 0.5) avisos.push(T.avVolPoco);
    const vTxt = vb ? '(' + E(v) + ' − ' + E(vb) + ') mL' : E(v) + ' mL';
    mostrar(T.etVol, F(pct, 4) + ' %',
      '% H₂O = ' + vTxt + ' × ' + E(f) + ' mg/mL / (10 × ' + E(m) + ' g)',
      [[T.aguaTitulada, F(agua, 4) + ' mg'], [T.contenido, F(ppm, 4) + ' mg/kg (ppm)']], avisos);
  }

  /* ── 3. Coulométrico ────────────────────────────────────── */
  function calcularCoulometrico() {
    const ug = leer('cou-ug'), b = opcional('cou-blanco'), m = leer('cou-masa');
    if (!ok(ug) || ug <= 0) return mostrarError(T.errCouUg);
    if (!isFinite(b) || b < 0) return mostrarError(T.errCouBlanco);
    if (b >= ug) return mostrarError(T.errCouBlancoMayor);
    if (!ok(m) || m <= 0) return mostrarError(T.errMasa);

    const neto = ug - b;
    const ppm = neto / m;                    // µg/g = mg/kg
    const pct = ppm / 1e4;
    const avisos = [];
    if (pct > 100) avisos.push(T.avCou100);
    if (neto < 10) avisos.push(T.avCouPoco);
    if (neto > 10000) avisos.push(T.avCouMucho);
    const ugTxt = b ? '(' + E(ug) + ' − ' + E(b) + ') µg' : E(ug) + ' µg';
    mostrar(T.etCou, F(pct, 4) + ' %',
      '% H₂O = ' + ugTxt + ' / (' + E(m) + ' g × 10⁴)',
      [[T.aguaNeta, F(neto, 4) + ' µg'], [T.contenido, F(ppm, 4) + ' mg/kg (ppm)']], avisos);
  }

  selModo.addEventListener('change', mostrarModo);
  selPatron.addEventListener('change', mostrarModo);
  document.querySelectorAll('.calculadora input').forEach(function (el) { el.addEventListener('input', limpiar); });
  $('btn-calcular').addEventListener('click', function () {
    if (selModo.value === 'factor') calcularFactor();
    else if (selModo.value === 'volumetrico') calcularVolumetrico();
    else calcularCoulometrico();
  });
  mostrarModo();
});
