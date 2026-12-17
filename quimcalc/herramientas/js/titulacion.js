/* ============================================================
   CALCULADORA DE TITULACIÓN
   Archivo: herramientas/js/titulacion.js

   Fórmula base: N₁ × V₁ = N₂ × V₂
   (igual que C₁V₁=C₂V₂ pero con normalidad)

   También puede calcular:
     - Concentración molar del analito: M = N / valencia
     - Masa del analito en la muestra: masa = M × V_muestra × PM
     - % del analito en la muestra: % = (masa_analito / masa_muestra) × 100

   Modos:
     1. Calcular concentración del analito (modo más común)
     2. Calcular volumen de titulante gastado (para verificar)
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* Idioma de la página: la misma lógica sirve para /herramientas/ (es) y /en/tools/ (en) */
  const EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  const T = EN ? {
    lblVtit: 'Titrant volume used (mL)',
    lblVtitCalc: 'Titrant volume to calculate — leave empty',
    phCalc: 'Calculated automatically',
    phVtit: 'e.g. 12.5',
    errNtit: 'Enter the titrant normality (greater than zero).',
    errVtit: 'Enter the titrant volume used.',
    errVm: 'Enter the sample volume.',
    descN: 'Analyte normality',
    faltaVal: 'Analyte valence (n) missing',
    faltaValTxt: 'Enter the valence to calculate the molarity, the mass and the %.',
    tMolar: 'Analyte molar concentration',
    tMasa: 'Analyte mass in the aliquot',
    fMasa: 'mass = M × V(sample in L) × MW',
    tMatraz: 'Check the flask volume',
    tMatrazTxt: 'The flask volume cannot be smaller than the titrated aliquot.',
    tPct: '% analyte in the sample',
    errNtit2: 'Enter the titrant normality.',
    errNan: 'Enter the analyte normality.',
    descV: 'Expected titrant volume',
    an: 'analyte', tit: 'titrant', val: 'valence',
    error: 'Error'
  } : {
    lblVtit: 'Volumen de titulante gastado (mL)',
    lblVtitCalc: 'Volumen de titulante a calcular — deja vacío',
    phCalc: 'Se calculará automáticamente',
    phVtit: 'Ej: 12,5',
    errNtit: 'Ingresa la normalidad del titulante (mayor a cero).',
    errVtit: 'Ingresa el volumen de titulante gastado.',
    errVm: 'Ingresa el volumen de la muestra.',
    descN: 'Normalidad del analito',
    faltaVal: 'Falta la valencia del analito',
    faltaValTxt: 'Completa la valencia para calcular la molaridad, la masa y el %.',
    tMolar: 'Concentración molar del analito',
    tMasa: 'Masa del analito en la alícuota',
    fMasa: 'masa = M × V(muestra en L) × PM',
    tMatraz: 'Revisa el volumen del matraz',
    tMatrazTxt: 'El volumen del matraz no puede ser menor que el de la alícuota titulada.',
    tPct: '% del analito en la muestra',
    errNtit2: 'Ingresa la normalidad del titulante.',
    errNan: 'Ingresa la normalidad del analito.',
    descV: 'Volumen de titulante esperado',
    an: 'analito', tit: 'titulante', val: 'valencia',
    error: 'Error'
  };

  function conComa(s) { return EN ? String(s) : String(s).replace(/(\d)\.(\d)/g, '$1,$2'); }

  /* ── Referencias ────────────────────────────────────────── */
  const selectModo       = document.getElementById('modo');
  const inputNtit        = document.getElementById('n-titulante');
  const inputVtit        = document.getElementById('v-titulante');
  const inputVmuestra    = document.getElementById('v-muestra');
  const inputValenciaAn  = document.getElementById('valencia-analito');
  const inputPM          = document.getElementById('pm-analito');
  const inputMasaMuestra = document.getElementById('masa-muestra');
  const inputVolMatraz   = document.getElementById('vol-matraz');
  const botonCalcular    = document.getElementById('btn-calcular');
  const bloqueResultado  = document.getElementById('resultado');
  const valorResultado   = document.getElementById('resultado-valor');
  const formulaResultado = document.getElementById('resultado-formula');
  const etiquetaResultado = document.getElementById('resultado-etiqueta');
  const contenedorExtra  = document.getElementById('resultado-extra');

  /* Campos opcionales que aparecen solo en modo 1 */
  const grupoOpcionales = document.getElementById('grupo-opcionales');
  const campoVtit       = document.getElementById('campo-vtit');
  const campoNanalito   = document.getElementById('campo-nanalito');

  /* ── Cambio de modo ─────────────────────────────────────── */
  selectModo.addEventListener('change', function () {
    const modo = selectModo.value;
    /* Modo 1: calcular concentración → V titulante es dato */
    /* Modo 2: calcular V titulante → es la incógnita */
    campoVtit.querySelector('label').textContent =
      modo === 'conc'
        ? T.lblVtit
        : T.lblVtitCalc;

    if (modo === 'vtit') {
      inputVtit.value = '';
      inputVtit.placeholder = T.phCalc;
      inputVtit.readOnly = true;
      grupoOpcionales.hidden = true;
    } else {
      inputVtit.placeholder = T.phVtit;
      inputVtit.readOnly = false;
      grupoOpcionales.hidden = false;
    }
    /* La normalidad conocida del analito solo se pide en el modo «volumen esperado» */
    if (campoNanalito) campoNanalito.hidden = modo !== 'vtit';
    bloqueResultado.classList.remove('visible');
    contenedorExtra.innerHTML = '';
  });

  /* ── Cálculo principal ──────────────────────────────────── */
  botonCalcular.addEventListener('click', function () {

    const modo      = selectModo.value;
    const Ntit      = parseFloat(inputNtit.value);
    const Vtit      = parseFloat(inputVtit.value);
    const Vmuestra  = parseFloat(inputVmuestra.value);

    /* ── Modo 1: Calcular concentración del analito ─────────
       N_analito = (N_titulante × V_titulante) / V_muestra
       ──────────────────────────────────────────────────────── */
    if (modo === 'conc') {

      if (isNaN(Ntit) || Ntit <= 0)    { mostrarError(T.errNtit); return; }
      if (isNaN(Vtit) || Vtit <= 0)    { mostrarError(T.errVtit); return; }
      if (isNaN(Vmuestra) || Vmuestra <= 0) { mostrarError(T.errVm); return; }

      const Nanalito = (Ntit * Vtit) / Vmuestra;
      const formula  = `N(${T.an}) = (${Ntit} N × ${Vtit} mL) / ${Vmuestra} mL`;

      mostrarResultado(
        `N(${T.an}) = ${QCFormato.num(Nanalito, 5)} N`,
        T.descN,
        formula
      );

      /* ── Cálculos opcionales si se ingresaron datos extra ── */
      const valencia    = parseFloat(inputValenciaAn.value);
      const PM          = parseFloat(inputPM.value);
      const masaMuestra = parseFloat(inputMasaMuestra.value);
      const vMatraz     = parseFloat(inputVolMatraz.value);
      const extras      = [];

      /* Datos opcionales cargados sin la valencia: avisar en lugar de ignorarlos */
      if ((isNaN(valencia) || valencia <= 0) && (!isNaN(PM) || !isNaN(masaMuestra))) {
        extras.push({
          titulo: T.faltaVal,
          valor:  T.faltaValTxt,
          formula: `M = N / ${T.val}`,
        });
      }

      /* Concentración molar */
      if (!isNaN(valencia) && valencia > 0) {
        const Manalito = Nanalito / valencia;
        extras.push({
          titulo: T.tMolar,
          valor:  `M(${T.an}) = ${QCFormato.num(Manalito, 5)} mol/L`,
          formula: `M = N / ${T.val} = ${QCFormato.num(Nanalito, 5)} / ${valencia}`,
        });

        /* Masa del analito en la muestra */
        if (!isNaN(PM) && PM > 0) {
          /* V_muestra está en mL → lo convertimos a L */
          const masaAnalito = Manalito * (Vmuestra / 1000) * PM;
          extras.push({
            titulo: T.tMasa,
            valor:  QCFormato.masa(masaAnalito, 5),
            formula: `${T.fMasa} = ${QCFormato.num(Manalito, 5)} × ${Vmuestra/1000} × ${PM}`,
          });

          /* % del analito en muestra sólida */
          if (!isNaN(masaMuestra) && masaMuestra > 0) {
            /* Si se tituló una alícuota de un matraz, la masa total es mayor */
            const usaMatraz  = !isNaN(vMatraz) && vMatraz > 0;
            if (usaMatraz && vMatraz < Vmuestra) {
              extras.push({
                titulo: T.tMatraz,
                valor:  T.tMatrazTxt,
                formula: '',
              });
            } else {
              const factorAl   = usaMatraz ? vMatraz / Vmuestra : 1;
              const porcentaje = (masaAnalito * factorAl / masaMuestra) * 100;
              extras.push({
                titulo: T.tPct,
                valor:  `${QCFormato.num(porcentaje, 5)} %`,
                formula: usaMatraz
                  ? `% = (${QCFormato.num(masaAnalito, 5)} g × ${vMatraz} mL / ${Vmuestra} mL) / ${masaMuestra} g × 100`
                  : `% = (${QCFormato.num(masaAnalito, 5)} g / ${masaMuestra} g) × 100`,
              });
            }
          }
        }
      }

      mostrarExtras(extras);
    }

    /* ── Modo 2: Calcular volumen de titulante ───────────────
       V_titulante = (N_analito × V_muestra) / N_titulante
       ──────────────────────────────────────────────────────── */
    else if (modo === 'vtit') {

      const Nanalito = parseFloat(document.getElementById('n-analito-conocida').value);

      if (isNaN(Ntit) || Ntit <= 0)       { mostrarError(T.errNtit2); return; }
      if (isNaN(Nanalito) || Nanalito <= 0) { mostrarError(T.errNan); return; }
      if (isNaN(Vmuestra) || Vmuestra <= 0) { mostrarError(T.errVm); return; }

      const VtitCalc = (Nanalito * Vmuestra) / Ntit;
      const formula  = `V(tit) = (${Nanalito} N × ${Vmuestra} mL) / ${Ntit} N`;

      inputVtit.value = Number(VtitCalc.toPrecision(5));   /* el campo decía «Se calculará automáticamente» */
      mostrarResultado(
        `V(${T.tit}) = ${QCFormato.num(VtitCalc, 5)} mL`,
        T.descV,
        formula
      );
    }
  });

  /* ── Funciones auxiliares ───────────────────────────────── */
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

  function mostrarExtras(extras) {
    contenedorExtra.innerHTML = '';
    if (extras.length === 0) return;

    extras.forEach(function (e) {
      const div = document.createElement('div');
      div.style.cssText = `
        margin-top: var(--espacio-md);
        padding-top: var(--espacio-md);
        border-top: 1px solid rgba(37,99,235,0.2);
      `;
      div.innerHTML = `
        <p style="font-size:0.8rem;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--color-acento);margin-bottom:4px;">
          ${e.titulo}
        </p>
        <p style="font-size:1.2rem;font-weight:700;color:var(--color-texto);margin-bottom:4px;">${conComa(e.valor)}</p>
        <p style="font-size:0.85rem;color:var(--color-texto-suave);font-family:monospace;">${conComa(e.formula)}</p>
      `;
      contenedorExtra.appendChild(div);
    });
  }

  function mostrarError(mensaje) {
    bloqueResultado.classList.add('resultado--error');
    etiquetaResultado.textContent = T.error;
    valorResultado.textContent    = mensaje;
    formulaResultado.textContent  = '';
    bloqueResultado.classList.add('visible');
    contenedorExtra.innerHTML     = '';
  }

  document.querySelectorAll('input, select').forEach(function (el) {
    el.addEventListener('input', function () {
      if (!el.readOnly) bloqueResultado.classList.remove('visible');
    });
  });

});
