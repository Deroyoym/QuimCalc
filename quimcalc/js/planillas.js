/* ============================================================
   CLICS EN LAS PLANILLAS — QuimCalc
   Archivo: js/planillas.js

   Mide en GA4 los clics hacia las fichas de las planillas de Excel
   (bloque «Planilla de Excel» y página descargas.html) y la descarga
   de la planilla gratis desde descargas.html:
       gtag('event', 'ver_planilla', { planilla: '<clave>', desde: '<ruta>' })
   No envía nada si gtag no existe. Se puede cargar varias veces en la
   misma página: el listener se registra una sola vez.
   ============================================================ */
(function () {
  'use strict';
  if (window.__qcPlanillas) return;
  window.__qcPlanillas = true;

  document.addEventListener('click', function (e) {
    var enlace = e.target.closest && e.target.closest('a[href*="gumroad.com"], a[href$=".xlsx"]');
    if (!enlace) return;
    var bloque = enlace.closest('[data-planilla]');
    if (!bloque || typeof gtag !== 'function') return;
    gtag('event', 'ver_planilla', {
      planilla: bloque.getAttribute('data-planilla'),
      desde: location.pathname
    });
  });
})();
