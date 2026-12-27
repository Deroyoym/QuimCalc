/* ============================================================
   AVISO DE COOKIES PROPIO (Google Consent Mode v2)
   Archivo: js/consent-banner.js

   SIN ADSENSE (situación actual, desde diciembre de 2026): las
   páginas no cargan adsbygoogle.js, así que no hay banner de Google.
   Este aviso se muestra en todo el mundo, Europa incluida, sin
   esperas, y solo habilita la medición de Google Analytics.

   CON ADSENSE (si la etiqueta vuelve al <head>, este archivo la
   detecta solo), quién decide depende de la región:
   • EEE, Reino Unido y Suiza → el banner de consentimiento
     certificado de Google (AdSense > Privacidad y mensajes), que
     carga adsbygoogle.js y actualiza solo el Consent Mode. Este
     script NO muestra su aviso ahí, para que nadie vea dos avisos.
   • Resto del mundo → este aviso, igual que antes: Aceptar o
     Rechazar, y la decisión se guarda en localStorage.

   Los valores por defecto (todo denegado) se definen al principio
   del <head> de cada página, antes de cargar gtag.js (y AdSense).

   Cómo se sabe la región: el banner de Google expone la API TCF
   (window.__tcfapi), que informa gdprApplies = true en el EEE, el
   Reino Unido y Suiza. Para no demorar a los visitantes de fuera
   de Europa, se usa la zona horaria del navegador:
   • zona horaria fuera de Europa → aviso propio al instante (como
     antes); si igual aparece el banner de Google con gdprApplies =
     true (viaje, VPN), se retira el aviso propio sin guardar nada.
   • zona horaria europea → se espera la respuesta del banner de
     Google hasta ESPERA_EUROPA ms. Si no aplica el RGPD (Rusia,
     Turquía, Serbia…) o el banner de Google no cargó (por ejemplo,
     porque el mensaje todavía no está publicado en AdSense), se usa
     el aviso propio.
   ============================================================ */
(function () {
  'use strict';

  var CLAVE = 'quimcalc-consent';   /* valores: 'granted' | 'denied' */
  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  var POLITICA = EN ? '/en/privacy.html' : '/politicas-de-privacidad.html';
  var ESPERA_EUROPA = 4000;  /* ms que se espera al banner de Google con zona horaria europea */
  var LIMITE_TCF = 15000;    /* ms durante los que se sigue atento a la API TCF */

  /* ¿La página carga AdSense, y con él el banner de consentimiento de Google? */
  var HAY_ADSENSE = !!document.querySelector('script[src*="adsbygoogle.js"]');

  var almacen;
  try { almacen = window.localStorage; } catch (e) { almacen = null; }

  function leer() {
    try { return almacen ? almacen.getItem(CLAVE) : null; }
    catch (e) { return null; }
  }
  function guardar(valor) {
    try { if (almacen) almacen.setItem(CLAVE, valor); } catch (e) {}
  }

  function actualizarConsentimiento(estado) {
    if (typeof window.gtag !== 'function') return;
    /* Sin AdSense, el aviso solo pregunta por la medición: lo publicitario sigue denegado. */
    var publicidad = HAY_ADSENSE ? estado : 'denied';
    window.gtag('consent', 'update', {
      analytics_storage: estado,
      ad_storage: publicidad,
      ad_user_data: publicidad,
      ad_personalization: publicidad
    });
  }

  /* ── Región ─────────────────────────────────────────────── */
  function zonaHorariaEuropea() {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    return /^Europe\//.test(tz) ||
      /^Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)$/.test(tz) ||
      tz === 'Arctic/Longyearbyen';
  }

  /* Llama a alAplicar(true|false) una sola vez, cuando el banner de Google
     informa si aplica el RGPD. Si no aparece en LIMITE_TCF ms, no llama. */
  function escucharTcf(alAplicar) {
    var inicio = Date.now();
    var avisado = false;
    function avisar(valor) { if (!avisado) { avisado = true; alAplicar(valor); } }
    (function sondear() {
      if (typeof window.__tcfapi === 'function') {
        try {
          window.__tcfapi('addEventListener', 2, function (tcData, ok) {
            if (ok && tcData && typeof tcData.gdprApplies === 'boolean') avisar(tcData.gdprApplies);
          });
        } catch (e) {}
        return;
      }
      if (Date.now() - inicio < LIMITE_TCF) setTimeout(sondear, 200);
    })();
  }

  /* ── Aviso propio ───────────────────────────────────────── */
  var banner = null;        /* aviso visible, si lo hay */
  var modoPropioActivo = false;

  function construirBanner() {
    var el = document.createElement('div');
    el.className = 'consent-banner';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-label', EN ? 'Cookie notice' : 'Aviso de cookies');
    el.innerHTML =
      '<p class="consent-banner__texto">' +
        (EN
          ? 'We use Google Analytics cookies to measure site usage anonymously. ' +
            'You can accept or reject them. More information in our ' +
            '<a href="' + POLITICA + '" class="consent-banner__link">privacy policy</a>.'
          : 'Usamos Google Analytics con cookies para medir el uso del sitio de forma anónima. ' +
            'Puedes aceptarlas o rechazarlas. Más información en nuestra ' +
            '<a href="' + POLITICA + '" class="consent-banner__link">política de privacidad</a>.') +
      '</p>' +
      '<div class="consent-banner__acciones">' +
        '<button type="button" class="consent-banner__btn consent-banner__btn--rechazar" data-consent="denied">' + (EN ? 'Reject' : 'Rechazar') + '</button>' +
        '<button type="button" class="consent-banner__btn consent-banner__btn--aceptar" data-consent="granted">' + (EN ? 'Accept' : 'Aceptar') + '</button>' +
      '</div>';
    return el;
  }

  function ocultar(el) {
    el.classList.add('consent-banner--oculto');
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 300);
  }

  function mostrarBanner() {
    banner = construirBanner();
    banner.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('[data-consent]') : null;
      if (!btn) return;
      var decision = btn.getAttribute('data-consent');
      guardar(decision);
      actualizarConsentimiento(decision);
      ocultar(banner);
      banner = null;
    });
    document.body.appendChild(banner);
  }

  /* Sin AdSense, en todo el mundo; con AdSense, fuera del EEE, el Reino Unido y Suiza. */
  function modoPropio() {
    if (modoPropioActivo) return;
    modoPropioActivo = true;
    var previa = leer();
    if (previa === 'granted') { actualizarConsentimiento('granted'); return; }
    if (previa === 'denied') return;  /* sigue denegado por defecto */
    if (document.body) mostrarBanner();
    else document.addEventListener('DOMContentLoaded', mostrarBanner);
  }

  /* EEE, Reino Unido y Suiza: decide el banner de Google. Si el aviso
     propio llegó a mostrarse y nadie respondió, se retira sin guardar. */
  function modoGoogle() {
    if (banner) { ocultar(banner); banner = null; }
  }

  /* ── Arranque ───────────────────────────────────────────── */
  if (!HAY_ADSENSE) {
    modoPropio();
  } else if (zonaHorariaEuropea()) {
    var resuelto = false;
    escucharTcf(function (aplica) {
      if (resuelto) { if (aplica) modoGoogle(); return; }
      resuelto = true;
      if (aplica) modoGoogle(); else modoPropio();
    });
    setTimeout(function () {
      if (!resuelto) { resuelto = true; modoPropio(); }
    }, ESPERA_EUROPA);
  } else {
    modoPropio();
    escucharTcf(function (aplica) { if (aplica) modoGoogle(); });
  }

})();
