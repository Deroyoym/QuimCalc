/* ============================================================
   CUÁNTO AGREGAR PARA LLEGAR A X ppm
   Archivo: herramientas/js/dosis-ppm.js
   Segunda calculadora de conversor-ppm-mgl.html (solo en español).

   En agua y soluciones diluidas (densidad ≈ 1 g/mL):
     mg de soluto = ppm × litros de solución
     Sólido:  g de producto  = g de soluto ÷ (% de pureza / 100)
     Líquido: mL de producto = mg de soluto ÷ (10 × % p/v)
              (1 % p/v = 1 g/100 mL = 10 mg/mL)
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  const $ = function (id) { return document.getElementById(id); };
  const boton = $('btn-dosis');
  if (!boton) return;

  const bloque = $('resultado-dosis');
  const LITROS = { L: 1, mL: 0.001, m3: 1000 };

  function n(x) { return QCFormato.num(x, 4, true); }
  function masa(g) { return g >= 1000 ? n(g / 1000) + ' kg' : g >= 1 ? n(g) + ' g' : n(g * 1000) + ' mg'; }
  function volumen(mL) { return mL >= 1000 ? n(mL / 1000) + ' L' : mL >= 0.1 ? n(mL) + ' mL' : n(mL * 1000) + ' µL'; }

  function mostrar(etiqueta, valor, detalle, error) {
    bloque.classList.toggle('resultado--error', !!error);
    $('dosis-etiqueta').textContent = etiqueta;
    $('dosis-valor').textContent = valor;
    $('dosis-formula').textContent = detalle;
    bloque.classList.add('visible');
  }
  function fallar(mensaje) { mostrar('Error', mensaje, '', true); }

  boton.addEventListener('click', function () {
    const ppm = parseFloat($('dosis-ppm').value);
    const vol = parseFloat($('dosis-volumen').value);
    const pct = parseFloat($('dosis-pct').value);
    const liquido = $('dosis-producto').value === 'liquido';

    if (!(ppm > 0) || !isFinite(ppm)) return fallar('Ingresa las ppm que quieres alcanzar (mayor que 0).');
    if (!(vol > 0) || !isFinite(vol)) return fallar('Ingresa el volumen final (mayor que 0).');
    if (!(pct > 0 && pct <= 100)) return fallar('La concentración del producto debe estar entre 0 y 100 %.');

    const litros = vol * LITROS[$('dosis-unidad').value];
    const mg = ppm * litros;
    const soluto = 'Soluto: ' + n(ppm) + ' ppm × ' + n(litros) + ' L = ' + n(mg) + ' mg. ';

    let valor, detalle;
    if (liquido) {
      const mL = mg / (10 * pct);
      if (mL >= litros * 1000) return fallar('Con ese producto no se llega: hace falta más volumen de producto que de solución final.');
      valor = volumen(mL);
      detalle = soluto + 'Producto: ' + n(mg) + ' mg ÷ ' + n(10 * pct) + ' mg/mL = ' + valor;
    } else {
      valor = masa(mg / 1000 / (pct / 100));
      detalle = soluto + (pct === 100 ? 'Producto puro: ' + valor : 'Producto: ' + n(mg) + ' mg ÷ ' + n(pct / 100) + ' = ' + valor);
    }
    mostrar('Cantidad de producto', valor, detalle);
    if (window.QuimCalcHistorial) {
      QuimCalcHistorial.registrar(valor, n(ppm) + ' ppm en ' + n(litros) + ' L, producto al ' + n(pct) + (liquido ? ' % p/v' : ' %'));
    }
  });

  /* Si cambia un dato, el resultado anterior deja de valer */
  ['dosis-ppm', 'dosis-volumen', 'dosis-pct'].forEach(function (id) {
    $(id).addEventListener('input', function () { bloque.classList.remove('visible'); });
  });
  ['dosis-unidad', 'dosis-producto'].forEach(function (id) {
    $(id).addEventListener('change', function () { bloque.classList.remove('visible'); });
  });
});
