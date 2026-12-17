/* ============================================================
   CALCULADORA DE % DE RENDIMIENTO
   Archivo: herramientas/js/rendimiento.js

   Fórmula: % Rendimiento = (masa obtenida / masa teórica) × 100

   También puede calcular:
     - masa teórica si se conocen % y masa obtenida
     - masa obtenida si se conocen % y masa teórica
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* Idioma de la página: la misma lógica sirve para /herramientas/ (es) y /en/tools/ (en) */
  const EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  const T = EN ? {
    obt: 'Actual yield', teo: 'Theoretical yield', rend: 'Percent yield',
    errUno: 'Leave exactly one field empty to calculate the unknown.',
    errFaltan: f => `Fill in all fields but one. Missing: ${f}.`,
    errObt: 'The actual yield must be greater than zero.',
    errTeo: 'The theoretical yield must be greater than zero.',
    errRend: 'The percent yield must be between 0 and 100%.',
    descRend: 'Percent yield',
    aviso100: ' — ⚠️ above 100 %: the product is probably wet, impure or contains residual solvent. Check the drying and purity, and the theoretical yield too.',
    fRend: '% yield',
    descTeo: 'Theoretical yield',
    fTeo: 'Theoretical yield',
    descObt: 'Expected actual yield',
    fObt: 'Actual yield',
    error: 'Error'
  } : {
    obt: 'Masa obtenida', teo: 'Masa teórica', rend: '% Rendimiento',
    errUno: 'Deja exactamente un campo vacío para calcular la incógnita.',
    errFaltan: f => `Completa todos los campos menos uno. Faltan: ${f}.`,
    errObt: 'La masa obtenida debe ser mayor a cero.',
    errTeo: 'La masa teórica debe ser mayor a cero.',
    errRend: 'El rendimiento debe estar entre 0 y 100%.',
    descRend: '% de Rendimiento',
    aviso100: ' — ⚠️ supera el 100 %: el producto probablemente está húmedo, impuro o con restos de solvente. Revisa el secado y la pureza, y también la masa teórica.',
    fRend: '% Rend.',
    descTeo: 'Masa teórica',
    fTeo: 'Masa teórica',
    descObt: 'Masa obtenida esperada',
    fObt: 'Masa obtenida',
    error: 'Error'
  };

  function conComa(s) { return EN ? String(s) : String(s).replace(/(\d)\.(\d)/g, '$1,$2'); }

  const inputObtenida  = document.getElementById('masa-obtenida');
  const inputTeorica   = document.getElementById('masa-teorica');
  const inputRend      = document.getElementById('rendimiento');
  const botonCalcular  = document.getElementById('btn-calcular');
  const bloqueResultado  = document.getElementById('resultado');
  const valorResultado   = document.getElementById('resultado-valor');
  const formulaResultado = document.getElementById('resultado-formula');
  const etiquetaResultado = document.getElementById('resultado-etiqueta');

  botonCalcular.addEventListener('click', function () {

    const mObt = parseFloat(inputObtenida.value);
    const mTeo = parseFloat(inputTeorica.value);
    const rend = parseFloat(inputRend.value);

    /* Contamos cuántos campos están vacíos */
    const vacios = [
      isNaN(mObt) ? T.obt  : null,
      isNaN(mTeo) ? T.teo  : null,
      isNaN(rend) ? T.rend : null,
    ].filter(Boolean);

    if (vacios.length === 0) {
      mostrarError(T.errUno);
      return;
    }
    if (vacios.length > 1) {
      mostrarError(T.errFaltan(vacios.join(', ')));
      return;
    }

    /* Validamos que los valores conocidos sean positivos */
    if (!isNaN(mObt) && mObt <= 0) { mostrarError(T.errObt); return; }
    if (!isNaN(mTeo) && mTeo <= 0) { mostrarError(T.errTeo); return; }
    if (!isNaN(rend) && (rend <= 0 || rend > 100)) { mostrarError(T.errRend); return; }

    let resultado, descripcion, formula;
    const incognita = vacios[0];

    /* ── Calcular % de rendimiento ── */
    if (incognita === T.rend) {
      resultado   = (mObt / mTeo) * 100;
      descripcion = T.descRend;
      /* Más del 100 % ocurre con producto húmedo o impuro: se muestra con aviso */
      if (mObt > mTeo) {
        descripcion += T.aviso100;
      }
      formula     = `${T.fRend} = (${mObt} g / ${mTeo} g) × 100`;
    }

    /* ── Calcular masa teórica ── */
    else if (incognita === T.teo) {
      resultado   = (mObt * 100) / rend;
      descripcion = T.descTeo;
      formula     = `${T.fTeo} = (${mObt} g × 100) / ${rend}%`;
    }

    /* ── Calcular masa obtenida ── */
    else if (incognita === T.obt) {
      resultado   = (mTeo * rend) / 100;
      descripcion = T.descObt;
      formula     = `${T.fObt} = (${mTeo} g × ${rend}%) / 100`;
    }

    /* Unidad según incógnita */
    const unidad = incognita === T.rend ? '%' : ' g';
    mostrarResultado(resultado.toFixed(4) + unidad, descripcion, formula);
  });

  function mostrarResultado(valor, descripcion, formula) {
    /* Solo para mostrar: coma decimal */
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
    bloqueResultado.classList.add('resultado--error');
    etiquetaResultado.textContent = T.error;
    valorResultado.textContent    = mensaje;
    formulaResultado.textContent  = '';
    bloqueResultado.classList.add('visible');
  }

  [inputObtenida, inputTeorica, inputRend].forEach(function (el) {
    el.addEventListener('input', function () {
      bloqueResultado.classList.remove('visible');
    });
  });

});
