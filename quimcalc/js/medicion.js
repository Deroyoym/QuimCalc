/* ============================================================
   MEDICIÓN DE USO DE LAS CALCULADORAS — QuimCalc
   Archivo: js/medicion.js

   Envía a Google Analytics 4 un evento «calcular» cada vez que
   una calculadora muestra un resultado válido:
       gtag('event', 'calcular', { herramienta: '<slug>', idioma: 'es' | 'en' })

   - herramienta: slug de la página en español (p. ej. 'conversor-ppm-mgl').
     Las páginas en inglés usan el mismo JS y el mismo slug; se
     distinguen por «idioma».
   - Las calculadoras que guardan el resultado en el historial
     (js/historial.js) lo envían desde QuimCalcHistorial.registrar().
     Las demás llaman a trackCalculo() en su propio JS.
   - Las que recalculan mientras se escribe usan trackCalculoDiferido():
     el evento sale una sola vez, 1,5 s después de la última tecla, y
     solo si el resultado sigue siendo válido.

   No envía nada si gtag no existe ni si el navegador está marcado como
   tráfico interno (localStorage 'quimcalc_interno' = '1'; ver el
   bloque «ga-disable» antes de gtag en cada página).
   ============================================================ */
(function () {
  'use strict';

  var IDIOMA = (document.documentElement.lang || '').slice(0, 2) === 'en' ? 'en' : 'es';
  var ESPERA_MS = 1500;
  var pendientes = {};

  function trackCalculo(herramienta) {
    if (typeof gtag === 'function') {
      gtag('event', 'calcular', { herramienta: herramienta, idioma: IDIOMA });
    }
    /* Aviso para otros scripts (p. ej. la tarjeta «Instalar» de pwa-register.js) */
    try { window.dispatchEvent(new CustomEvent('quimcalc:calculo', { detail: { herramienta: herramienta } })); } catch (e) {}
  }

  /* Para cálculos en vivo: reinicia la espera en cada resultado válido */
  function trackCalculoDiferido(herramienta) {
    clearTimeout(pendientes[herramienta]);
    pendientes[herramienta] = setTimeout(function () {
      delete pendientes[herramienta];
      trackCalculo(herramienta);
    }, ESPERA_MS);
  }

  /* Si el resultado deja de ser válido antes de que venza la espera, no se envía */
  function cancelarCalculoDiferido(herramienta) {
    clearTimeout(pendientes[herramienta]);
    delete pendientes[herramienta];
  }

  window.trackCalculo = trackCalculo;
  window.trackCalculoDiferido = trackCalculoDiferido;
  window.cancelarCalculoDiferido = cancelarCalculoDiferido;
})();
