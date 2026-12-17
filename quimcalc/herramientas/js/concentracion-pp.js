/* ============================================================
   CALCULADORA DE PORCENTAJE p/p, p/v y v/v
   Archivo: herramientas/js/concentracion-pp.js

   % p/p = masa soluto (g) / (masa soluto + masa solvente) (g) × 100
   % p/v = masa soluto (g) / volumen de solución (mL) × 100
   % v/v = volumen soluto (mL) / volumen de solución (mL) × 100

   En cada modo hay tres campos (soluto, segundo dato y %): se
   completan dos y se calcula el que quedó vacío. Los ids de los
   inputs se mantienen (masa-soluto, masa-solvente, porc-pp) aunque
   en p/v y v/v el segundo dato sea un volumen.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* Idioma de la página: la misma lógica sirve para /herramientas/ (es) y /en/tools/ (en) */
  const EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  function conComa(s) { return EN ? String(s) : String(s).replace(/(\d)\.(\d)/g, '$1,$2'); }

  const selectTipo     = document.getElementById('tipo-porc');
  const inputSoluto    = document.getElementById('masa-soluto');
  const inputSegundo   = document.getElementById('masa-solvente');
  const inputPorc      = document.getElementById('porc-pp');
  const labelSoluto    = document.getElementById('label-soluto');
  const labelSegundo   = document.getElementById('label-segundo');
  const labelPorc      = document.getElementById('label-porc');
  const ayudaSoluto    = document.getElementById('ayuda-soluto');
  const ayudaSegundo   = document.getElementById('ayuda-solvente');
  const ayudaPorc      = document.getElementById('ayuda-porc');
  const botonCalcular  = document.getElementById('btn-calcular');
  const bloqueResultado  = document.getElementById('resultado');
  const valorResultado   = document.getElementById('resultado-valor');
  const formulaResultado = document.getElementById('resultado-formula');
  const etiquetaResultado = document.getElementById('resultado-etiqueta');

  /* Textos y unidades de cada modo */
  const MODOS = EN ? {
    pp: {
      soluto:  ['Mass of solute (g)', 'Mass of the substance you dissolve (reagent, salt, etc.)', 'g'],
      segundo: ['Mass of solvent (g)', 'Mass of the liquid you dissolve it in (water, ethanol, etc.), without the solute', 'g'],
      porc:    ['% w/w (weight/weight)', 'Grams of solute per 100 g of solution. Between 0 and 100'],
      nombre:  '% w/w',
    },
    pv: {
      soluto:  ['Mass of solute (g)', 'Mass of the substance you dissolve', 'g'],
      segundo: ['Volume of solution (mL)', 'Final volume, after making up to the mark (solute + solvent)', 'mL'],
      porc:    ['% w/v (weight/volume)', 'Grams of solute per 100 mL of solution'],
      nombre:  '% w/v',
    },
    vv: {
      soluto:  ['Volume of solute (mL)', 'Volume of the liquid you dilute (ethanol, acetic acid, etc.)', 'mL'],
      segundo: ['Volume of solution (mL)', 'Final volume, after making up to the mark', 'mL'],
      porc:    ['% v/v (volume/volume)', 'mL of solute per 100 mL of solution. Between 0 and 100'],
      nombre:  '% v/v',
    },
  } : {
    pp: {
      soluto:  ['Masa del soluto (g)', 'Masa de la sustancia que disuelves (el reactivo, sal, etc.)', 'g'],
      segundo: ['Masa del solvente (g)', 'Masa del líquido en que disuelves (agua, etanol, etc.), sin el soluto', 'g'],
      porc:    ['% p/p (peso/peso)', 'Gramos de soluto cada 100 g de solución. Entre 0 y 100'],
      nombre:  '% p/p',
    },
    pv: {
      soluto:  ['Masa del soluto (g)', 'Masa de la sustancia que disuelves', 'g'],
      segundo: ['Volumen de la solución (mL)', 'Volumen final, una vez enrasado (soluto + solvente)', 'mL'],
      porc:    ['% p/v (peso/volumen)', 'Gramos de soluto cada 100 mL de solución'],
      nombre:  '% p/v',
    },
    vv: {
      soluto:  ['Volumen del soluto (mL)', 'Volumen del líquido que diluyes (etanol, ácido acético, etc.)', 'mL'],
      segundo: ['Volumen de la solución (mL)', 'Volumen final, una vez enrasado', 'mL'],
      porc:    ['% v/v (volumen/volumen)', 'mL de soluto cada 100 mL de solución. Entre 0 y 100'],
      nombre:  '% v/v',
    },
  };

  /* Textos de resultados y errores */
  const T = EN ? {
    error: 'Error',
    errNinguno: 'Leave exactly one field empty: that is the unknown to calculate.',
    errVarios: 'Fill in two fields and leave empty only the one you want to calculate.',
    errPositivo: campo => campo + ': must be greater than zero.',
    errPorcPos: 'The percentage must be greater than zero.',
    errPorcMax: nombre => 'The ' + nombre + ' must be less than 100.',
    errVV: 'The volume of solute must be less than the final volume of the solution.',
    descPP: '% w/w (weight/weight)',
    masaSoluto: 'Mass of solute',
    masaSolvente: 'Mass of solvent',
    solutoF: 'solute',
    mSoluto: 'm(solute)',
    mSolvente: 'm(solvent)',
    volSolucion: 'Volume of solution',
    vSolucion: 'V(solution)',
  } : {
    error: 'Error',
    errNinguno: 'Deja exactamente un campo vacío para calcular la incógnita.',
    errVarios: 'Completa dos campos y deja vacío solo el que quieres calcular.',
    errPositivo: campo => campo + ': debe ser mayor a cero.',
    errPorcPos: 'El porcentaje debe ser mayor a cero.',
    errPorcMax: nombre => 'El ' + nombre + ' debe ser menor a 100.',
    errVV: 'El volumen del soluto tiene que ser menor que el volumen final de la solución.',
    descPP: '% p/p (peso en peso)',
    masaSoluto: 'Masa del soluto',
    masaSolvente: 'Masa del solvente',
    solutoF: 'soluto',
    mSoluto: 'm(soluto)',
    mSolvente: 'm(solvente)',
    volSolucion: 'Volumen de la solución',
    vSolucion: 'V(solución)',
  };

  function aplicarModo() {
    const m = MODOS[selectTipo.value];
    labelSoluto.textContent  = m.soluto[0];
    ayudaSoluto.textContent  = m.soluto[1];
    labelSegundo.textContent = m.segundo[0];
    ayudaSegundo.textContent = m.segundo[1];
    labelPorc.textContent    = m.porc[0];
    ayudaPorc.textContent    = m.porc[1];
    bloqueResultado.classList.remove('visible');
  }
  selectTipo.addEventListener('change', aplicarModo);
  aplicarModo();

  function fmt(n) { return QCFormato.num(n, 6, true); }

  botonCalcular.addEventListener('click', function () {

    const tipo = selectTipo.value;
    const m    = MODOS[tipo];
    const a    = parseFloat(inputSoluto.value);   // soluto (g o mL)
    const b    = parseFloat(inputSegundo.value);  // solvente (g) o solución (mL)
    const porc = parseFloat(inputPorc.value);

    const vacios = [
      isNaN(a)    ? 'soluto'  : null,
      isNaN(b)    ? 'segundo' : null,
      isNaN(porc) ? 'porc'    : null,
    ].filter(Boolean);

    if (vacios.length === 0) {
      mostrarError(T.errNinguno);
      return;
    }
    if (vacios.length > 1) {
      mostrarError(T.errVarios);
      return;
    }

    if (!isNaN(a) && a <= 0) { mostrarError(T.errPositivo(m.soluto[0])); return; }
    if (!isNaN(b) && b <= 0) { mostrarError(T.errPositivo(m.segundo[0])); return; }
    if (!isNaN(porc)) {
      if (porc <= 0) { mostrarError(T.errPorcPos); return; }
      if (tipo !== 'pv' && porc >= 100) { mostrarError(T.errPorcMax(m.nombre)); return; }
    }
    /* En p/v y v/v el soluto no puede superar a la solución (v/v) */
    if (tipo === 'vv' && !isNaN(a) && !isNaN(b) && a >= b) {
      mostrarError(T.errVV);
      return;
    }

    const incognita = vacios[0];
    const uA = m.soluto[2], uB = m.segundo[2];

    /* ── % p/p (lógica original) ─────────────────────────── */
    if (tipo === 'pp') {
      if (incognita === 'porc') {
        const total = a + b;
        const r = a / total * 100;
        mostrarResultado(fmt(r) + ' ' + m.nombre, T.descPP,
          `${m.nombre} = ${a} g / (${a} + ${b}) g × 100 = ${fmt(r)} %`);
      } else if (incognita === 'soluto') {
        const r = porc * b / (100 - porc);
        mostrarResultado(fmt(r) + ' g', T.masaSoluto,
          `${T.mSoluto} = ${porc} × ${b} g / (100 − ${porc}) = ${fmt(r)} g`);
      } else {
        const r = a * (100 - porc) / porc;
        mostrarResultado(fmt(r) + ' g', T.masaSolvente,
          `${T.mSolvente} = ${a} g × (100 − ${porc}) / ${porc} = ${fmt(r)} g`);
      }
      return;
    }

    /* ── % p/v y % v/v: soluto / solución × 100 ──────────── */
    if (incognita === 'porc') {
      const r = a / b * 100;
      const extra = tipo === 'pv' ? ` → ${fmt(r * 10)} g/L` : '';
      mostrarResultado(fmt(r) + ' ' + m.nombre, m.nombre,
        `${m.nombre} = ${a} ${uA} / ${b} ${uB} × 100 = ${fmt(r)} %${extra}`);
    } else if (incognita === 'soluto') {
      const r = porc * b / 100;
      mostrarResultado(fmt(r) + ' ' + uA, m.soluto[0].replace(/ \(.*\)/, ''),
        `${T.solutoF} = ${porc} % × ${b} ${uB} / 100 = ${fmt(r)} ${uA}`);
    } else {
      const r = a * 100 / porc;
      mostrarResultado(fmt(r) + ' ' + uB, T.volSolucion,
        `${T.vSolucion} = ${a} ${uA} × 100 / ${porc} % = ${fmt(r)} ${uB}`);
    }
  });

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

  [inputSoluto, inputSegundo, inputPorc].forEach(function (el) {
    el.addEventListener('input', function () {
      bloqueResultado.classList.remove('visible');
    });
  });

});
