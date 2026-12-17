/* ============================================================
   CALCULADORA DE DILUCIONES — C₁V₁ = C₂V₂
   Archivo: herramientas/js/diluciones.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* Idioma de la página: la misma lógica sirve para /herramientas/ (es) y /en/tools/ (en) */
  const EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  const T = EN ? {
    errNinguno: 'Leave exactly one field empty so the calculator can solve for the unknown.',
    errVarios: (n, lista) => `${n} fields are empty (${lista}). Fill in all but one.`,
    errPositivo: nombre => `${nombre} must be greater than zero.`,
    C1: 'Initial concentration (C₁)',
    V1: 'Volume to take (V₁)',
    C2: 'Final concentration (C₂)',
    V2: 'Final volume (V₂)',
    errC2: 'C₂ cannot be greater than C₁: diluting lowers the concentration. Check whether you swapped the values.',
    mismaV: ' (same volume unit as the other V)',
    mismaC: ' (same unit as the other C)',
    factor: 'Dilution factor: 1:',
    solvente: 'Diluent to add: V₂ − V₁ = ',
    error: 'Error'
  } : {
    errNinguno: 'Deja exactamente un campo vacío para que la calculadora encuentre la incógnita.',
    errVarios: (n, lista) => `Hay ${n} campos vacíos (${lista}). Necesitas completar todos menos uno.`,
    errPositivo: nombre => `El valor de ${nombre} debe ser mayor a cero.`,
    C1: 'Concentración inicial (C₁)',
    V1: 'Volumen a tomar (V₁)',
    C2: 'Concentración final (C₂)',
    V2: 'Volumen final (V₂)',
    errC2: 'C₂ no puede ser mayor que C₁: al diluir, la concentración baja. Revisa si invertiste los valores.',
    mismaV: ' (misma unidad de volumen que el otro V)',
    mismaC: ' (misma unidad que la otra C)',
    factor: 'Factor de dilución: 1:',
    solvente: 'Solvente a agregar: V₂ − V₁ = ',
    error: 'Error'
  };

  /* Coma decimal para todo texto visible (en inglés, el número queda con punto) */
  function conComa(s) { return EN ? String(s) : String(s).replace(/(\d)\.(\d)/g, '$1,$2'); }

  /* ── Referencias a los elementos del HTML ──────────────── */
  const inputC1 = document.getElementById('c1');
  const inputV1 = document.getElementById('v1');
  const inputC2 = document.getElementById('c2');
  const inputV2 = document.getElementById('v2');
  const botonCalcular    = document.getElementById('btn-calcular');
  const bloqueResultado  = document.getElementById('resultado');
  const valorResultado   = document.getElementById('resultado-valor');
  const formulaResultado = document.getElementById('resultado-formula');
  const etiquetaResultado = document.getElementById('resultado-etiqueta');

  /* ── Función principal ──────────────────────────────────── */
  botonCalcular.addEventListener('click', function () {

    /* Leemos los valores. Si el campo está vacío, parseFloat devuelve NaN */
    const C1 = parseFloat(inputC1.value);
    const V1 = parseFloat(inputV1.value);
    const C2 = parseFloat(inputC2.value);
    const V2 = parseFloat(inputV2.value);

    /* Contamos cuántos campos están vacíos */
    const vacios = [
      isNaN(C1) ? 'C1' : null,
      isNaN(V1) ? 'V1' : null,
      isNaN(C2) ? 'C2' : null,
      isNaN(V2) ? 'V2' : null,
    ].filter(Boolean); /* filter(Boolean) elimina los null del array */

    /* ── Validación ─────────────────────────────────────────
       La ecuación C₁V₁ = C₂V₂ tiene 4 variables.
       Necesitamos exactamente 3 conocidas para resolver la 1 incógnita.
       ──────────────────────────────────────────────────────── */
    if (vacios.length === 0) {
      mostrarError(T.errNinguno);
      return;
    }

    if (vacios.length > 1) {
      mostrarError(T.errVarios(vacios.length, vacios.join(', ')));
      return;
    }

    /* Verificamos que los valores conocidos sean positivos */
    const valoresConocidos = { C1, V1, C2, V2 };
    for (const [nombre, valor] of Object.entries(valoresConocidos)) {
      if (!isNaN(valor) && valor <= 0) {
        mostrarError(T.errPositivo(nombre));
        return;
      }
    }

    /* ── LÓGICA DE CÁLCULO ───────────────────────────────────
       Según cuál sea la incógnita (el campo vacío), aplicamos
       la forma despejada de C₁V₁ = C₂V₂.
       ──────────────────────────────────────────────────────── */
    let resultado, descripcion, formula, unidad;
    const incognita = vacios[0]; /* El único campo vacío */

    if (incognita === 'C1') {
      resultado   = (C2 * V2) / V1;
      descripcion = T.C1;
      formula     = `C₁ = (C₂ × V₂) / V₁ = (${C2} × ${V2}) / ${V1}`;
      unidad      = ''; /* El usuario define las unidades de concentración */
    }
    else if (incognita === 'V1') {
      resultado   = (C2 * V2) / C1;
      descripcion = T.V1;
      formula     = `V₁ = (C₂ × V₂) / C₁ = (${C2} × ${V2}) / ${C1}`;
      unidad      = '';
    }
    else if (incognita === 'C2') {
      resultado   = (C1 * V1) / V2;
      descripcion = T.C2;
      formula     = `C₂ = (C₁ × V₁) / V₂ = (${C1} × ${V1}) / ${V2}`;
      unidad      = '';
    }
    else if (incognita === 'V2') {
      resultado   = (C1 * V1) / C2;
      descripcion = T.V2;
      formula     = `V₂ = (C₁ × V₁) / C₂ = (${C1} × ${V1}) / ${C2}`;
      unidad      = '';
    }

    /* Valores completos para el resumen y los controles */
    const c1 = incognita === 'C1' ? resultado : C1;
    const v1 = incognita === 'V1' ? resultado : V1;
    const c2 = incognita === 'C2' ? resultado : C2;
    const v2 = incognita === 'V2' ? resultado : V2;

    /* Una dilución no puede aumentar la concentración */
    if (c2 > c1 * (1 + 1e-9)) {
      mostrarError(T.errC2);
      return;
    }

    const esVolumen = incognita === 'V1' || incognita === 'V2';
    let valorTexto = QCFormato.num(resultado);
    valorTexto += esVolumen ? T.mismaV : T.mismaC;

    const extras = [];
    if (c2 > 0) extras.push(T.factor + QCFormato.num(c1 / c2, 4));
    if (v2 > v1) extras.push(T.solvente + QCFormato.num(v2 - v1));

    mostrarResultado(valorTexto, descripcion, formula + (extras.length ? '  ·  ' + extras.join('  ·  ') : ''));
  });

  /* ── Funciones auxiliares ───────────────────────────────── */
  function mostrarResultado(valor, descripcion, formula) {
    valor = conComa(valor);
    formula = conComa(formula);
    if (window.QuimCalcHistorial) window.QuimCalcHistorial.registrar(valor, formula);
    bloqueResultado.classList.remove('resultado--error');
    etiquetaResultado.textContent = descripcion;
    valorResultado.textContent    = valor;
    formulaResultado.textContent  = formula;
    bloqueResultado.classList.add('visible');
    bloqueResultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function mostrarError(mensaje) {
    bloqueResultado.classList.add('resultado--error');
    etiquetaResultado.textContent = T.error;
    valorResultado.textContent    = mensaje;
    formulaResultado.textContent  = '';
    bloqueResultado.classList.add('visible');
  }

  /* ── Limpiamos el resultado al editar cualquier campo ───── */
  [inputC1, inputV1, inputC2, inputV2].forEach(function (campo) {
    campo.addEventListener('input', function () {
      bloqueResultado.classList.remove('visible');
    });
  });

});
