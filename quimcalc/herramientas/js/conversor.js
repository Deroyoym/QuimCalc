/* ============================================================
   CONVERSOR ppm ↔ mg/L (y %, mg/mL, g/L, ppb)
   Archivo: herramientas/js/conversor.js

   Convierte ppm ↔ mg/L corrigiendo por la densidad de la solución.
   Las opciones del <select id="dir-ppm"> definen qué pares ofrece cada
   página: el valor es «origen-a-destino» con las claves de UNIDADES.
   Recalcula mientras se escribe; el botón «Convertir» muestra
   además los errores. Molaridad ↔ normalidad está en
   calculadora-normalidad.html.

   Historial y medición (QuimCalcHistorial.registrar → evento GA4
   «calcular»): al tocar el botón se registra enseguida; mientras se
   escribe, una sola vez, 1,5 s después de la última tecla.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* Idioma de la página: la misma lógica sirve para /herramientas/ (es) y /en/tools/ (en) */
  const EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  const T = EN ? {
    errValor: 'Enter a valid number (zero or greater).',
    errDensidad: 'Density must be a number greater than 0 (or leave it empty to use 1 g/mL).',
    densidad: 'density (g/mL)',
    pctMv: '% w/v (g/100 mL)',
    pctMm: '% w/w',
    error: 'Error'
  } : {
    errValor: 'Ingresa un valor numérico válido (mayor o igual a cero).',
    errDensidad: 'La densidad debe ser un número mayor que 0 (o déjala vacía para usar 1 g/mL).',
    densidad: 'densidad (g/mL)',
    pctMv: '% m/v (g/100 mL)',
    pctMm: '% m/m',
    error: 'Error'
  };

  /* Coma decimal para todo texto visible (en inglés, el número queda con punto) */
  function conComa(s) { return EN ? String(s) : String(s).replace(/(\d)\.(\d)/g, '$1,$2'); }

  /* ── Unidades ───────────────────────────────────────────
     masa: true  → masa/masa (referida a ppm = mg/kg)
     masa: false → masa/volumen (referida a mg/L)
     Pasar de una familia a la otra necesita la densidad.
     f = cuántas ppm (o mg/L) vale 1 unidad.
     ──────────────────────────────────────────────────────── */
  const UNIDADES = {
    ppm:  { txt: 'ppm',    masa: true,  f: 1 },
    pct:  { txt: T.pctMm,  masa: true,  f: 10000 },
    ppb:  { txt: 'ppb',    masa: true,  f: 0.001 },
    mgl:  { txt: 'mg/L',   masa: false, f: 1 },
    mgml: { txt: 'mg/mL',  masa: false, f: 1000 },
    gl:   { txt: 'g/L',    masa: false, f: 1000 }
  };

  /* ── Referencias a elementos del HTML ──────────────────── */
  const botonCalcular    = document.getElementById('btn-calcular');
  const bloqueResultado  = document.getElementById('resultado');
  const valorResultado   = document.getElementById('resultado-valor');
  const formulaResultado = document.getElementById('resultado-formula');
  const etiquetaResultado = document.getElementById('resultado-etiqueta');
  const listaEquiv       = document.getElementById('resultado-equivalencias');

  const inputPpm      = document.getElementById('valor-ppm');
  const selectDirPpm  = document.getElementById('dir-ppm');
  const inputDensidad = document.getElementById('densidad-ppm');

  const ESPERA_MS = 1500;
  let pendiente = null;

  /* ── Cálculo ────────────────────────────────────────────
     mg/L = ppm × densidad (g/mL);  ppm = mg/L ÷ densidad (g/mL)
     Con densidad = 1 g/mL (acuosa diluida): 1 ppm = 1 mg/L.
     modo 'boton': muestra errores y registra enseguida.
     modo 'vivo':  si falta un dato o es inválido, solo oculta el
                   resultado; registra con espera.
     ──────────────────────────────────────────────────────── */
  function calcular(modo) {
    clearTimeout(pendiente);
    const enVivo = modo === 'vivo';
    const texto = String(inputPpm.value).trim();
    const valor = parseFloat(inputPpm.value);
    const par   = selectDirPpm.value.split('-a-'); /* 'ppm-a-mgl' → ['ppm', 'mgl'] */
    const de = UNIDADES[par[0]], a = UNIDADES[par[1]];

    if (texto === '' || isNaN(valor) || valor < 0) {
      if (enVivo) return ocultar();
      return mostrarError(T.errValor);
    }

    /* Densidad: vacía → 1 g/mL (acuosa diluida); inválida o ≤ 0 → error */
    let densidad = 1;
    if (String(inputDensidad.value).trim() !== '') {
      densidad = parseFloat(inputDensidad.value);
      if (isNaN(densidad) || densidad <= 0) {
        if (enVivo) return ocultar();
        return mostrarError(T.errDensidad);
      }
    }

    /* Todo pasa por ppm (masa/masa) y mg/L (masa/volumen) */
    let ppm, mgl;
    if (de.masa) { ppm = valor * de.f; mgl = ppm * densidad; }
    else         { mgl = valor * de.f; ppm = mgl / densidad; }
    const salida = formatear((a.masa ? ppm : mgl) / a.f) + ' ' + a.txt;

    /* Pasos: primero la densidad (solo si cambia de masa/masa a masa/volumen), después la potencia de 10 */
    const factor = Number((de.f / a.f).toPrecision(12));
    const escala = factor === 1 ? '' : factor > 1 ? ' × ' + formatear(factor) : ' ÷ ' + formatear(1 / factor);
    const signo  = de.masa === a.masa ? '' : de.masa ? ' × ' : ' ÷ ';
    const res = [
      salida,
      a.txt + ' = ' + de.txt + (signo ? signo + T.densidad : '') + escala,
      `${valor} ${de.txt}` + (signo ? `${signo}${densidad} g/mL` : '') + escala + ` = ${salida}`
    ];
    mostrarResultado(res[0], res[1], res[2], !enVivo);
    mostrarEquivalencias(ppm, mgl);
    if (window.QCSiguientePaso) {
      const mglTxt = conComa(formatear(mgl));
      QCSiguientePaso.mostrar([
        { titulo: 'Preparar este patrón diluyendo', detalle: 'Paso ' + mglTxt + ' mg/L a la calculadora C₁V₁ = C₂V₂',
          herramienta: 'calculadora-diluciones', params: { c1: mgl },
          en: { titulo: 'Prepare this standard by dilution', detalle: 'Takes ' + mglTxt + ' mg/L to the C₁V₁ = C₂V₂ calculator' } },
        { titulo: 'Pasarlo a molaridad', detalle: 'Con la masa molar del soluto',
          herramienta: 'conversor-concentracion', params: { valor: mgl, 'unidad-entrada': 'mg/L' },
          en: { titulo: 'Convert it to molarity', detalle: 'Using the molar mass of the solute' } },
        { titulo: 'Entender cuándo ppm ≠ mg/L', detalle: 'Artículo · densidad, sólidos y gases',
          url: '../blog/posts/que-son-las-ppm-y-como-convertirlas.html',
          en: { titulo: 'When ppm ≠ mg/L', detalle: 'Article · density, solids and gases' } }
      ]);
    }

    const registrar = function () {
      if (window.QuimCalcHistorial) window.QuimCalcHistorial.registrar(conComa(res[0]), conComa(res[2]));
    };
    if (enVivo) pendiente = setTimeout(registrar, ESPERA_MS);
    else registrar();
  }

  botonCalcular.addEventListener('click', function () { calcular('boton'); });
  [inputPpm, inputDensidad].forEach(function (el) {
    el.addEventListener('input', function () { calcular('vivo'); });
  });
  selectDirPpm.addEventListener('change', function () { calcular('vivo'); });

  /* ── Funciones auxiliares ───────────────────────────────── */

  /* Hasta 6 cifras significativas, sin ceros de relleno;
     notación científica para valores muy chicos o muy grandes. */
  function formatear(n) {
    return QCFormato.num(n, 6, true);
  }

  /* Equivalencias del resultado ppm ↔ mg/L.
     ppm es masa/masa (mg/kg); mg/L es masa/volumen. */
  function mostrarEquivalencias(ppm, mgl) {
    const filas = [
      ['mg/L',             mgl],
      ['µg/mL',            mgl],          // 1 mg/L = 1 µg/mL
      ['mg/mL',            mgl / 1000],
      ['g/L',              mgl / 1000],
      [T.pctMv,          mgl / 10000],
      ['ppm (mg/kg)',      ppm],
      [T.pctMm,           ppm / 10000],  // 1 % = 10 000 ppm
      ['ppb (µg/kg)',      ppm * 1000],
    ];
    listaEquiv.innerHTML = filas.map(function (f) {
      return '<li><span>' + f[0] + '</span><strong>' + conComa(formatear(f[1])) + '</strong></li>';
    }).join('');
    listaEquiv.hidden = false;
  }

  function ocultarEquivalencias() {
    listaEquiv.innerHTML = '';
    listaEquiv.hidden = true;
  }

  function mostrarResultado(valor, descripcion, formula, desplazar) {
    valor = conComa(valor); descripcion = conComa(descripcion); formula = conComa(formula);
    ocultarEquivalencias();
    bloqueResultado.classList.remove('resultado--error');
    etiquetaResultado.textContent = descripcion;
    valorResultado.textContent    = valor;
    formulaResultado.textContent  = formula;
    bloqueResultado.classList.add('visible');
    if (desplazar) bloqueResultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function ocultar() {
    bloqueResultado.classList.remove('visible');
    ocultarEquivalencias();
    if (window.QCSiguientePaso) QCSiguientePaso.ocultar();
  }

  function mostrarError(mensaje) {
    mensaje = conComa(mensaje);
    ocultarEquivalencias();
    if (window.QCSiguientePaso) QCSiguientePaso.ocultar();
    bloqueResultado.classList.add('resultado--error');
    etiquetaResultado.textContent = T.error;
    valorResultado.textContent    = mensaje;
    formulaResultado.textContent  = '';
    bloqueResultado.classList.add('visible');
  }

});
