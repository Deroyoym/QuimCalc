/* ============================================================
   CALCULADORA DE BUFFERS — Henderson-Hasselbalch
   Archivo: herramientas/js/buffers.js

   pH = pKa + log([A⁻] / [HA])

   Puede calcular:
     - pH del buffer
     - Relación [A⁻]/[HA] necesaria para un pH objetivo
     - pKa del ácido a partir de pH y concentraciones
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* Idioma de la página: la misma lógica sirve para /herramientas/ (es) y /en/tools/ (en) */
  const EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  const T = EN ? {
    errPKa: 'Enter the pKa of the weak acid.',
    errBase: 'Enter the concentration of the conjugate base [A⁻] (greater than zero).',
    errAcido: 'Enter the concentration of the weak acid [HA] (greater than zero).',
    errRango: ph => `The calculated pH (${ph}) is outside the 0–14 range. Check the data.`,
    descPH: 'Buffer pH (Henderson-Hasselbalch)',
    avisoExacto: ph => `⚠️ The Henderson-Hasselbalch equation is not valid with these data: the exact pH (charge balance, 25 °C) is ${ph}`,
    avisoRelacion: '⚠️ The [A⁻]/[HA] ratio is outside 0.1–10: buffer capacity is low',
    errPH: 'Enter a valid pH between 0 and 14.',
    errBase2: 'Enter the concentration of the conjugate base [A⁻].',
    errAcido2: 'Enter the concentration of the weak acid [HA].',
    descPKa: 'pKa of the acid',
    descRel: 'Ratio [conjugate base] / [weak acid]',
    masBase: 'more base than acid',
    masAcido: 'more acid than base',
    avisoLejos: ' — ⚠️ the pH is more than 1 unit away from the pKa: choose an acid with a pKa closer to the target pH',
    error: 'Error'
  } : {
    errPKa: 'Ingresa el pKa del ácido débil.',
    errBase: 'Ingresa la concentración de la base conjugada [A⁻] (mayor a cero).',
    errAcido: 'Ingresa la concentración del ácido débil [HA] (mayor a cero).',
    errRango: ph => `El pH calculado (${ph}) está fuera del rango 0–14. Verifica los datos.`,
    descPH: 'pH del buffer (Henderson-Hasselbalch)',
    avisoExacto: ph => `⚠️ Henderson-Hasselbalch no es válida con estos datos: el pH exacto (balance de carga, 25 °C) es ${ph}`,
    avisoRelacion: '⚠️ La relación [A⁻]/[HA] está fuera de 0,1–10: la capacidad amortiguadora es baja',
    errPH: 'Ingresa un pH válido entre 0 y 14.',
    errBase2: 'Ingresa la concentración de la base conjugada [A⁻].',
    errAcido2: 'Ingresa la concentración del ácido débil [HA].',
    descPKa: 'pKa del ácido',
    descRel: 'Relación [base conjugada] / [ácido débil]',
    masBase: 'más base que ácido',
    masAcido: 'más ácido que base',
    avisoLejos: ' — ⚠️ el pH está a más de 1 unidad del pKa: elige un ácido con pKa más cercano al pH buscado',
    error: 'Error'
  };

  function conComa(s) { return EN ? String(s) : String(s).replace(/(\d)\.(\d)/g, '$1,$2'); }

  /* ── Referencias ────────────────────────────────────────── */
  const selectIncognita  = document.getElementById('incognita');
  const inputPH          = document.getElementById('ph');
  const inputPKa         = document.getElementById('pka');
  const inputBase        = document.getElementById('conc-base');   /* [A⁻] */
  const inputAcido       = document.getElementById('conc-acido');  /* [HA] */
  const botonCalcular    = document.getElementById('btn-calcular');
  const bloqueResultado  = document.getElementById('resultado');
  const valorResultado   = document.getElementById('resultado-valor');
  const formulaResultado = document.getElementById('resultado-formula');
  const etiquetaResultado = document.getElementById('resultado-etiqueta');

  /* Paneles de campos que cambian según la incógnita */
  const campoPH   = document.getElementById('campo-ph');
  const campoPKa  = document.getElementById('campo-pka');
  const campoBase = document.getElementById('campo-base');
  const campoAcido = document.getElementById('campo-acido');

  /* ── Mostramos/ocultamos el campo de la incógnita ────────── */
  selectIncognita.addEventListener('change', actualizarCampos);
  actualizarCampos(); /* Llamada inicial */

  function actualizarCampos() {
    const incognita = selectIncognita.value;

    /* Todos visibles por defecto */
    campoPH.hidden    = false;
    campoPKa.hidden   = false;
    campoBase.hidden  = false;
    campoAcido.hidden = false;

    /* Ocultamos el campo de la incógnita y lo vaciamos */
    if (incognita === 'ph') {
      campoPH.hidden = true;
      inputPH.value  = '';
    } else if (incognita === 'pka') {
      campoPKa.hidden = true;
      inputPKa.value  = '';
    } else if (incognita === 'relacion') {
      /* Para la relación necesitamos pH y pKa, pero no las concentraciones individuales */
      campoBase.hidden  = true;
      campoAcido.hidden = true;
      inputBase.value   = '';
      inputAcido.value  = '';
    }

    bloqueResultado.classList.remove('visible');
  }

  /* ── Cálculo principal ──────────────────────────────────── */
  botonCalcular.addEventListener('click', function () {

    const incognita = selectIncognita.value;
    const pH   = parseFloat(inputPH.value);
    const pKa  = parseFloat(inputPKa.value);
    const cBase  = parseFloat(inputBase.value);   /* [A⁻] */
    const cAcido = parseFloat(inputAcido.value);  /* [HA] */

    let resultado, descripcion, formula;

    /* ── Calcular pH del buffer ──────────────────────────────
       pH = pKa + log([A⁻] / [HA])
       ──────────────────────────────────────────────────────── */
    if (incognita === 'ph') {
      if (isNaN(pKa))           { mostrarError(T.errPKa); return; }
      if (isNaN(cBase) || cBase <= 0)  { mostrarError(T.errBase); return; }
      if (isNaN(cAcido) || cAcido <= 0) { mostrarError(T.errAcido); return; }

      const relacion = cBase / cAcido;
      const logRel   = Math.log10(relacion);
      resultado      = pKa + logRel;

      if (resultado < 0 || resultado > 14) {
        mostrarError(T.errRango(resultado.toFixed(4)));
        return;
      }

      descripcion = T.descPH;
      formula     = `pH = ${pKa} + log(${cBase} / ${cAcido}) = ${pKa} + log(${relacion.toFixed(4)}) = ${pKa} + (${logRel.toFixed(4)})`;

      /* Control de validez: pH exacto por balance de carga (25 °C).
         H-H supone que [HA] y [A⁻] no cambian al disolverse; falla con
         soluciones muy diluidas, relaciones extremas o pKa muy bajos/altos. */
      const exacto = pHExacto(pKa, cAcido, cBase);
      const avisos = [];
      if (exacto !== null && Math.abs(exacto - resultado) > 0.05) {
        avisos.push(T.avisoExacto(exacto.toFixed(2)));
      }
      if (relacion < 0.1 || relacion > 10) {
        avisos.push(T.avisoRelacion);
      }
      if (avisos.length) descripcion += ' — ' + avisos.join(' · ');
      mostrarResultado(`pH = ${resultado.toFixed(2)}`, descripcion, formula);
    }

    /* ── Calcular pKa ────────────────────────────────────────
       pKa = pH - log([A⁻] / [HA])
       ──────────────────────────────────────────────────────── */
    else if (incognita === 'pka') {
      if (isNaN(pH) || pH < 0 || pH > 14) { mostrarError(T.errPH); return; }
      if (isNaN(cBase) || cBase <= 0)  { mostrarError(T.errBase2); return; }
      if (isNaN(cAcido) || cAcido <= 0) { mostrarError(T.errAcido2); return; }

      const relacion = cBase / cAcido;
      resultado      = pH - Math.log10(relacion);
      descripcion    = T.descPKa;
      formula        = `pKa = pH − log([A⁻]/[HA]) = ${pH} − log(${relacion.toFixed(4)})`;
      mostrarResultado(`pKa = ${resultado.toFixed(2)}`, descripcion, formula);
    }

    /* ── Calcular relación [A⁻]/[HA] necesaria ───────────────
       log([A⁻]/[HA]) = pH - pKa
       [A⁻]/[HA] = 10^(pH - pKa)
       ──────────────────────────────────────────────────────── */
    else if (incognita === 'relacion') {
      if (isNaN(pH) || pH < 0 || pH > 14) { mostrarError(T.errPH); return; }
      if (isNaN(pKa)) { mostrarError(T.errPKa); return; }

      const exponente = pH - pKa;
      resultado       = Math.pow(10, exponente);
      descripcion     = T.descRel;
      formula         = `[A⁻]/[HA] = 10^(pH − pKa) = 10^(${pH} − ${pKa}) = 10^${exponente.toFixed(4)}`;

      /* Expresamos la relación de forma legible */
      let relacionTexto;
      if (resultado >= 1) {
        relacionTexto = `${resultado.toFixed(4)} : 1  (${T.masBase})`;
      } else {
        relacionTexto = `1 : ${(1/resultado).toFixed(4)}  (${T.masAcido})`;
      }

      if (Math.abs(exponente) > 1) {
        relacionTexto += T.avisoLejos;
      }
      mostrarResultado(`[A⁻]/[HA] = ${QCFormato.num(resultado, 4)}`, descripcion + ` — ${relacionTexto}`, formula);
    }
  });

  /* ── Funciones auxiliares ───────────────────────────────── */

  /* pH exacto de una mezcla HA (Ca) + NaA (Cb), Kw = 1,0e-14 (25 °C).
     Balance de carga: [H⁺] + [Na⁺] = [A⁻] + [OH⁻], con [Na⁺] = Cb y
     [A⁻] = (Ca + Cb)·Ka / (Ka + [H⁺]). Se resuelve por bisección en log[H⁺]. */
  function pHExacto(pKa, Ca, Cb) {
    const Ka = Math.pow(10, -pKa), Kw = 1e-14, Ct = Ca + Cb;
    const f = function (h) { return h + Cb - Ct * Ka / (Ka + h) - Kw / h; };
    let lo = -16, hi = 1;   /* log10[H⁺] */
    if (f(Math.pow(10, lo)) > 0 || f(Math.pow(10, hi)) < 0) return null;
    for (let i = 0; i < 200; i++) {
      const mid = (lo + hi) / 2;
      if (f(Math.pow(10, mid)) > 0) hi = mid; else lo = mid;
    }
    return -(lo + hi) / 2;
  }

  function mostrarResultado(valor, descripcion, formula) {
    valor = conComa(valor); descripcion = conComa(descripcion); formula = conComa(formula);
    if (window.QuimCalcHistorial) window.QuimCalcHistorial.registrar(valor, formula);
    bloqueResultado.classList.remove('resultado--error');
    etiquetaResultado.textContent = descripcion;
    valorResultado.textContent    = valor;
    formulaResultado.textContent  = formula;
    bloqueResultado.classList.add('visible');
    bloqueResultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function mostrarError(mensaje) {
    mensaje = conComa(mensaje);
    bloqueResultado.classList.add('resultado--error');
    etiquetaResultado.textContent = T.error;
    valorResultado.textContent    = mensaje;
    formulaResultado.textContent  = '';
    bloqueResultado.classList.add('visible');
  }

  [inputPH, inputPKa, inputBase, inputAcido, selectIncognita].forEach(function (el) {
    el.addEventListener('input', function () {
      bloqueResultado.classList.remove('visible');
    });
  });

});
