    /* ── Calculadora: solución desde sólido con pureza ── */
    document.addEventListener('DOMContentLoaded', function () {
      var campos = ['c-deseada', 'v-final', 'masa-molar', 'pureza'];
      campos.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.addEventListener('input', limpiar);
      });
      document.getElementById('unidad-c').addEventListener('change', limpiar);
      document.getElementById('unidad-v').addEventListener('change', limpiar);
    });

    /* Idioma de la página: la misma lógica sirve para /herramientas/ (es) y /en/tools/ (en) */
    var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
    var T = EN ? {
      purezaMax: 'Purity cannot exceed 100 %',
      purezaLbl: function (p, i) { return 'Purity: ' + p + ' %  —  Impurities: ' + i + ' %'; },
      error: 'Error',
      errC: 'Enter a valid concentration (> 0).',
      errV: 'Enter a valid volume (> 0).',
      errMM: 'Enter a valid molar mass (> 0).',
      errMMgl: 'The molar mass must be greater than 0 (or leave it empty: it is not needed for g/L).',
      errP: 'Purity must be between 0 and 100 %.',
      etiqueta: 'Mass of reagent to weigh',
      pasos: function (masa, vol) { return [
        'Weigh out <strong>' + masa + '</strong> of the reagent on an analytical balance, in a clean, dry, tared container.',
        'Dissolve the reagent in a beaker with about 70–80 % of the final volume of deionized water. Stir until fully dissolved.',
        'Transfer quantitatively to a <strong>' + vol + '</strong> volumetric flask.',
        'Rinse the beaker 2 or 3 times with small portions of deionized water and add the rinses to the flask.',
        'If the solution warmed up on dissolving, let it cool to room temperature.',
        'Dilute to the mark with deionized water. Stopper and invert several times to mix.',
        'Label: reagent name, concentration, date, purity used and analyst.'
      ]; }
    } : {
      purezaMax: 'La pureza no puede superar el 100 %',
      purezaLbl: function (p, i) { return 'Pureza: ' + p + ' %  —  Impurezas: ' + i + ' %'; },
      error: 'Error',
      errC: 'Ingresa una concentración válida (> 0).',
      errV: 'Ingresa un volumen válido (> 0).',
      errMM: 'Ingresa una masa molar válida (> 0).',
      errMMgl: 'La masa molar debe ser mayor que 0 (o déjala vacía: en g/L no hace falta).',
      errP: 'La pureza debe estar entre 0 y 100 %.',
      etiqueta: 'Masa a pesar del reactivo',
      pasos: function (masa, vol) { return [
        'Pesa <strong>' + masa + '</strong> del reactivo en una balanza analítica usando un recipiente seco y tarado.',
        'Disuelve el reactivo en un vaso de precipitados con aproximadamente el 70–80 % del volumen final de agua destilada. Agita hasta disolución completa.',
        'Trasvasa cuantitativamente al matraz aforado de <strong>' + vol + '</strong>.',
        'Enjuaga el vaso de precipitados 2 o 3 veces con porciones pequeñas de agua destilada y agrega los enjuagues al matraz.',
        'Si la disolución generó calor, espera que vuelva a temperatura ambiente.',
        'Completa con agua destilada hasta la marca del matraz. Tapa e invierte varias veces para homogeneizar.',
        'Etiqueta: nombre del reactivo, concentración, fecha, pureza usada y operador.'
      ]; }
    };

    /* Coma decimal para todo texto visible (en inglés, el número queda con punto) */
    function conComa(s) { return EN ? String(s) : String(s).replace(/(\d)\.(\d)/g, '$1,$2'); }

    function actualizarBarra(val) {
      var pct = Math.min(100, Math.max(0, parseFloat(val) || 0));
      var bar  = document.getElementById('pureza-bar');
      var lbl  = document.getElementById('pureza-label');
      if (parseFloat(val) > 100) {
        bar.style.setProperty('--pureza-pct', '100%');
        lbl.textContent = T.purezaMax;
        return;
      }
      bar.style.setProperty('--pureza-pct', pct + '%');
      var impurezas = (100 - pct).toFixed(1);
      lbl.textContent = T.purezaLbl(conComa(pct.toFixed(1)), conComa(impurezas));
    }

    function limpiar() {
      document.getElementById('resultado').classList.remove('visible', 'resultado--error');
      document.getElementById('pasos').classList.remove('visible');
    }

    function mostrarError(msg) {
      var r = document.getElementById('resultado');
      r.className = 'resultado resultado--error visible';
      r.querySelector('.resultado__etiqueta').textContent = T.error;
      r.querySelector('.resultado__valor').textContent    = msg;
      r.querySelector('.resultado__formula').textContent  = '';
      /* No dejar a la vista valores de un cálculo anterior */
      ['res-masa-pura', 'res-extra'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.textContent = '—';
      });
      document.getElementById('pasos').classList.remove('visible');
    }

    function calcular() {
      var cDeseada  = parseFloat(document.getElementById('c-deseada').value);
      var vFinal    = parseFloat(document.getElementById('v-final').value);
      var masaMolar = parseFloat(document.getElementById('masa-molar').value);
      var pureza    = parseFloat(document.getElementById('pureza').value);
      var unidadC   = document.getElementById('unidad-c').value;
      var unidadV   = document.getElementById('unidad-v').value;

      /* Validaciones */
      if (isNaN(cDeseada)  || cDeseada  <= 0)               return mostrarError(T.errC);
      if (isNaN(vFinal)    || vFinal    <= 0)               return mostrarError(T.errV);
      if (unidadC === 'mol/L' && (isNaN(masaMolar) || masaMolar <= 0)) return mostrarError(T.errMM);
      if (unidadC === 'g/L' && !isNaN(masaMolar) && masaMolar <= 0) return mostrarError(T.errMMgl);
      if (isNaN(pureza)    || pureza <= 0 || pureza > 100)  return mostrarError(T.errP);

      /* Conversiones */
      var vL    = unidadV === 'mL'    ? vFinal / 1000 : vFinal;

      /* Cálculo (en g/L la masa molar no interviene: m = C × V) */
      var masaPura    = unidadC === 'mol/L' ? cDeseada * vL * masaMolar : cDeseada * vL;   // g de sustancia pura
      var masaReact   = masaPura / (pureza / 100);         // g de reactivo a pesar
      var masaExtra   = masaReact - masaPura;              // g de impurezas

      /* Mostrar resultado */
      var r = document.getElementById('resultado');
      r.className = 'resultado visible';
      r.querySelector('.resultado__etiqueta').textContent = T.etiqueta;
      r.querySelector('.resultado__valor').textContent    = QCFormato.masa(masaReact);
      r.querySelector('.resultado__formula').textContent  = conComa(unidadC === 'mol/L'
        ? 'm = (C × V × M) / (P/100) = (' + cDeseada + ' mol/L × ' + vL + ' L × ' +
          masaMolar + ' g/mol) / ' + (pureza / 100)
        : 'm = (C × V) / (P/100) = (' + cDeseada + ' g/L × ' + vL + ' L) / ' + (pureza / 100));

      document.getElementById('res-masa-pura').textContent = QCFormato.masa(masaPura);
      document.getElementById('res-extra').textContent     = QCFormato.masa(masaExtra);

      /* Pasos de preparación */
      var vLabel = conComa(unidadV === 'mL' ? vFinal + ' mL' : vFinal + ' L');
      var pasos  = document.getElementById('lista-pasos');

      pasos.innerHTML = T.pasos(QCFormato.masa(masaReact), vLabel).map(function (p) { return '<li>' + p + '</li>'; }).join('');

      document.getElementById('pasos').classList.add('visible');
      if (window.trackCalculo) trackCalculo('solucion-desde-solido');   /* medición: resultado válido */
    }


/* ── Wiring de eventos (reemplaza los on* inline del HTML) ── */
document.addEventListener('DOMContentLoaded', function () {
  var pureza = document.getElementById('pureza');
  if (pureza) pureza.addEventListener('input', function () { actualizarBarra(this.value); });
  var btn = document.getElementById('btn-calcular');
  if (btn) btn.addEventListener('click', calcular);
});
