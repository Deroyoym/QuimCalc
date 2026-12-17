/* ============================================================
   CALCULADORA DE DILUCIONES SERIADAS
   Archivo: herramientas/js/diluciones-serie.js

   Genera la tabla completa de una serie de diluciones:
     - Factor de dilución constante (1:10, 1:5, etc.)
     - Concentración inicial y número de pasos
     - Volumen de transferencia y volumen final de cada tubo

   Para cada paso:
     C_n = C_(n-1) / factor
     V_transferencia = V_final / factor
     V_solvente = V_final - V_transferencia
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* Idioma de la página: la misma lógica sirve para /herramientas/ (es) y /en/tools/ (en) */
  const EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  const T = EN ? {
    errC0: 'The initial concentration must be greater than zero.',
    errFactor: 'The dilution factor must be greater than 1 (e.g. 10 for 1:10).',
    errPasos: 'The number of steps must be a whole number from 1 to 20.',
    errV: 'The final volume of each tube must be greater than zero.',
    madre: 'Stock',
    madreNota: 'Starting solution',
    tubo: i => `Tube ${i}`,
    etiqueta: (f, n) => `Series generated — Factor 1:${f} · ${n} steps`,
    valor: n => `${n} dilutions`,
    formula: (vt, vs) => `Transfer volume: ${vt} · Diluent volume: ${vs}`,
    aria: 'Serial dilution table',
    thTubo: 'Tube',
    thConc: u => `Concentration (${u})`,
    thFactor: 'Cumulative factor',
    thTomar: 'Transfer',
    thSolv: 'Add diluent',
    error: 'Error'
  } : {
    errC0: 'La concentración inicial debe ser mayor a cero.',
    errFactor: 'El factor de dilución debe ser mayor a 1 (ej: 10 para 1:10).',
    errPasos: 'El número de pasos debe ser un entero entre 1 y 20.',
    errV: 'El volumen final de cada tubo debe ser mayor a cero.',
    madre: 'Madre',
    madreNota: 'Solución de partida',
    tubo: i => `Tubo ${i}`,
    etiqueta: (f, n) => `Serie generada — Factor 1:${f} · ${n} pasos`,
    valor: n => `${n} diluciones`,
    formula: (vt, vs) => `Volumen de transferencia: ${vt} · Volumen de solvente: ${vs}`,
    aria: 'Tabla de diluciones seriadas',
    thTubo: 'Tubo',
    thConc: u => `Concentración (${u})`,
    thFactor: 'Factor acumulado',
    thTomar: 'Tomar',
    thSolv: 'Agregar solvente',
    error: 'Error'
  };

  /* Coma decimal para todo texto visible (en inglés, el número queda con punto) */
  function conComa(s) { return EN ? String(s) : String(s).replace(/(\d)\.(\d)/g, '$1,$2'); }

  /* Factor acumulado: en español, miles con espacio fino sin corte (no punto) y coma decimal;
     en inglés, coma de miles y punto decimal */
  function fmtFactor(n) {
    const s = n.toLocaleString('en-US', { maximumFractionDigits: 4 });
    return EN ? s : s.replace(/,/g, '\u202F').replace('.', ',');
  }

  const inputConcInicial  = document.getElementById('conc-inicial');
  const inputFactor       = document.getElementById('factor');
  const inputPasos        = document.getElementById('pasos');
  const inputVolFinal     = document.getElementById('vol-final');
  const selectUnidadConc  = document.getElementById('unidad-conc');
  const botonCalcular     = document.getElementById('btn-calcular');
  const contenedorTabla   = document.getElementById('contenedor-tabla');
  const bloqueResultado   = document.getElementById('resultado');
  const valorResultado    = document.getElementById('resultado-valor');
  const formulaResultado  = document.getElementById('resultado-formula');
  const etiquetaResultado = document.getElementById('resultado-etiqueta');

  botonCalcular.addEventListener('click', function () {

    const C0     = parseFloat(inputConcInicial.value);
    const factor = parseFloat(inputFactor.value);
    const pasos  = Number(inputPasos.value);
    const vFinal = parseFloat(inputVolFinal.value);
    const unidad = selectUnidadConc.value;

    /* ── Validaciones ─────────────────────────────────────── */
    if (isNaN(C0) || C0 <= 0)              { mostrarError(T.errC0); return; }
    if (isNaN(factor) || factor <= 1)      { mostrarError(T.errFactor); return; }
    if (!Number.isInteger(pasos) || pasos < 1 || pasos > 20) { mostrarError(T.errPasos); return; }
    if (isNaN(vFinal) || vFinal <= 0)      { mostrarError(T.errV); return; }

    /* ── Cálculo de la serie ──────────────────────────────── */
    const vTransferencia = vFinal / factor;  /* Volumen que se pasa de un tubo al siguiente */
    const vSolvente      = vFinal - vTransferencia;

    /* Construimos la tabla de resultados */
    const filas = [];

    /* Fila 0: solución madre (punto de partida) */
    filas.push({
      tubo:           T.madre,
      concFinal:      C0,
      factorAcum:     1,
      vTransferencia: vTransferencia,
      vSolvente:      '—',
      nota:           T.madreNota
    });

    /* Filas 1 a N: cada paso de dilución */
    let concActual = C0;
    for (let i = 1; i <= pasos; i++) {
      concActual = concActual / factor;
      filas.push({
        tubo:           T.tubo(i),
        concFinal:      concActual,
        factorAcum:     Math.pow(factor, i),
        vTransferencia: i < pasos ? vTransferencia : '—', /* El último tubo no transfiere */
        vSolvente:      vSolvente,
        nota:           `1:${fmtFactor(Math.pow(factor, i))}`
      });
    }

    /* ── Renderizamos la tabla ────────────────────────────── */
    mostrarTabla(filas, unidad, vFinal, factor, vTransferencia, vSolvente);
    if (window.trackCalculo) trackCalculo('diluciones-seriadas');   /* medición: resultado válido */
  });

  /* ── Función que construye la tabla HTML ──────────────────  */
  function mostrarTabla(filas, unidad, vFinal, factor, vTransf, vSolv) {

    /* Mostramos el resumen en el bloque de resultado */
    bloqueResultado.classList.remove('resultado--error');
    etiquetaResultado.textContent = conComa(T.etiqueta(factor, filas.length - 1));
    valorResultado.textContent    = T.valor(filas.length - 1);
    formulaResultado.textContent  = conComa(
      T.formula(QCFormato.volumen(vTransf, 4), QCFormato.volumen(vSolv, 4)));
    bloqueResultado.classList.add('visible');

    /* Construimos la tabla */
    const tabla = document.createElement('table');
    tabla.className  = 'tabla-serie';
    tabla.setAttribute('role', 'table');
    tabla.setAttribute('aria-label', T.aria);

    /* Encabezados */
    tabla.innerHTML = `
      <thead>
        <tr>
          <th scope="col">${T.thTubo}</th>
          <th scope="col">${T.thConc(unidad)}</th>
          <th scope="col">${T.thFactor}</th>
          <th scope="col">${T.thTomar}</th>
          <th scope="col">${T.thSolv}</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;

    const tbody = tabla.querySelector('tbody');

    filas.forEach(function (fila, index) {
      const tr = document.createElement('tr');
      if (index === 0) tr.style.fontWeight = '600'; /* Fila madre en negrita */

      /* Formateamos la concentración con notación científica si es muy pequeña */
      const concFormateada = formatearConc(fila.concFinal);

      /* Formateamos el volumen de transferencia */
      const vTransfFormateado = fila.vTransferencia === '—'
        ? '—'
        : QCFormato.volumen(fila.vTransferencia, 4);

      tr.innerHTML = conComa(`
        <td>${fila.tubo}</td>
        <td>${concFormateada}</td>
        <td>1:${fmtFactor(fila.factorAcum)}</td>
        <td>${vTransfFormateado}</td>
        <td>${fila.vSolvente === '—' ? '—' : QCFormato.volumen(fila.vSolvente, 4)}</td>
      `);
      tbody.appendChild(tr);
    });

    /* Limpiamos y mostramos */
    contenedorTabla.innerHTML = '';
    contenedorTabla.appendChild(tabla);
    contenedorTabla.style.display = 'block';
    contenedorTabla.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* Formatea números muy pequeños en notación científica legible */
  function formatearConc(valor) {
    /* 4 cifras significativas; «× 10ⁿ» fuera de [10⁻³, 10⁶). Antes, «1,000e+4» se leía como 1 */
    return QCFormato.num(valor, 4);
  }

  function mostrarError(mensaje) {
    mensaje = conComa(mensaje);
    bloqueResultado.classList.add('resultado--error');
    etiquetaResultado.textContent = T.error;
    valorResultado.textContent    = mensaje;
    formulaResultado.textContent  = '';
    bloqueResultado.classList.add('visible');
    contenedorTabla.style.display = 'none';
  }

  /* Limpiamos al cambiar cualquier campo */
  [inputConcInicial, inputFactor, inputPasos, inputVolFinal].forEach(function (el) {
    el.addEventListener('input', function () {
      bloqueResultado.classList.remove('visible');
      contenedorTabla.style.display = 'none';
    });
  });

});
