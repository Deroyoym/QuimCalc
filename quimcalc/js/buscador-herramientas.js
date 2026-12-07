/* ============================================================
   BUSCADOR DE HERRAMIENTAS — portada
   Archivo: js/buscador-herramientas.js

   Filtra las tarjetas de la portada mientras se escribe, sin
   distinguir mayúsculas ni tildes. Oculta las categorías que se
   quedan sin resultados y muestra un aviso si no hay ninguno.
   ============================================================ */
(function () {
  'use strict';
  var input = document.getElementById('buscar-herramienta');
  if (!input) return;
  var vacio = document.getElementById('buscar-sin-resultados');
  var masUsadas = document.querySelector('.mas-usadas');
  var categorias = document.querySelectorAll('.categoria-herramientas');

  function normalizar(t) {
    return String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[₀-₉]/g, function (c) { return String(c.charCodeAt(0) - 8320); });
  }

  /* Texto de búsqueda de cada tarjeta: nombre visible + slug (molaridad, ppm, titulacion…) */
  categorias.forEach(function (cat) {
    cat.querySelectorAll('.indice-item').forEach(function (a) {
      var slug = (a.getAttribute('href') || '').replace(/^.*\//, '').replace('.html', '').replace(/-/g, ' ');
      a.dataset.buscar = normalizar(a.textContent + ' ' + slug);
    });
  });

  function filtrar() {
    var q = normalizar(input.value.trim());
    var total = 0;
    categorias.forEach(function (cat) {
      var visibles = 0;
      cat.querySelectorAll('.indice-item').forEach(function (a) {
        var ok = !q || q.split(/\s+/).every(function (p) { return a.dataset.buscar.indexOf(p) >= 0; });
        a.hidden = !ok;
        if (ok) visibles++;
      });
      cat.hidden = visibles === 0;
      total += visibles;
    });
    if (vacio) vacio.hidden = total > 0;
    if (masUsadas) masUsadas.hidden = q.length > 0;
  }

  input.addEventListener('input', filtrar);
})();
