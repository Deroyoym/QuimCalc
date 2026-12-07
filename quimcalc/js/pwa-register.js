// ============================================================
// PWA REGISTER — QuimCalc
// ============================================================
// Este script registra el Service Worker y maneja
// la tarjeta «Instalar» que aparece después del primer cálculo.
// Inclúyelo en TODAS las páginas del sitio (al final del <body>).
// ============================================================

(function () {

  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';

  // ── 1. Registro del Service Worker ─────────────────────
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' })
        .then((registro) => {
          console.log('[QuimCalc PWA] Service Worker registrado. Scope:', registro.scope);

          // Avisamos si hay una actualización disponible
          registro.addEventListener('updatefound', () => {
            const swNuevo = registro.installing;
            swNuevo.addEventListener('statechange', () => {
              if (swNuevo.state === 'installed' && navigator.serviceWorker.controller) {
                console.log('[QuimCalc PWA] Nueva versión disponible. Recarga la página.');
              }
            });
          });
        })
        .catch((error) => {
          console.warn('[QuimCalc PWA] Error al registrar Service Worker:', error);
        });
    });
  }

  // ── 2. Tarjeta «Instalar» después del primer cálculo ────
  // Chrome/Android dispara beforeinstallprompt cuando la PWA se puede instalar.
  // No lo mostramos al entrar: la tarjeta aparece debajo de la calculadora
  // recién cuando la persona obtuvo un resultado (evento «quimcalc:calculo»
  // de js/medicion.js). En páginas sin calculadora no se ofrece.
  let eventoInstalacion = null;
  let huboCalculo = false;

  window.addEventListener('beforeinstallprompt', (evento) => {
    evento.preventDefault();             // evitamos el banner automático
    eventoInstalacion = evento;
    if (huboCalculo) mostrarTarjeta();
  });
  window.addEventListener('quimcalc:calculo', () => {
    huboCalculo = true;
    if (eventoInstalacion) mostrarTarjeta();
  });

  // Si la persona elige «Ahora no», no la volvemos a mostrar por 30 días.
  const CLAVE_DESCARTE = 'quimcalc-pwa-dismissed';
  const DIAS_DESCARTE  = 30;

  function fueDescartadoRecientemente() {
    try {
      const ts = parseInt(window.localStorage.getItem(CLAVE_DESCARTE), 10);
      if (!ts) return false;
      return (Date.now() - ts) / (1000 * 60 * 60 * 24) < DIAS_DESCARTE;
    } catch (e) {
      return false;
    }
  }

  function guardarDescarte() {
    try { window.localStorage.setItem(CLAVE_DESCARTE, String(Date.now())); } catch (e) {}
  }

  function mostrarTarjeta() {
    if (document.getElementById('pwa-tarjeta') || fueDescartadoRecientemente()) return;
    const calc = document.querySelector('.calculadora');
    if (!calc) return;

    const tarjeta = document.createElement('div');
    tarjeta.id = 'pwa-tarjeta';
    tarjeta.className = 'pwa-tarjeta';
    tarjeta.setAttribute('role', 'region');
    tarjeta.setAttribute('aria-label', EN ? 'Install QuimCalc' : 'Instalar QuimCalc');
    tarjeta.innerHTML =
      '<p class="pwa-tarjeta__titulo">' + (EN ? 'Keep it handy in the lab' : 'Tenlo a mano en el laboratorio') + '</p>' +
      '<p class="pwa-tarjeta__texto">' + (EN
        ? 'Add QuimCalc to your home screen: it opens like an app and works offline.'
        : 'Agrega QuimCalc a la pantalla de inicio: se abre como una app y funciona sin conexión.') + '</p>' +
      '<div class="pwa-tarjeta__acciones">' +
        '<button type="button" class="btn btn--primario" id="btn-instalar-pwa">' + (EN ? 'Install' : 'Instalar') + '</button>' +
        '<button type="button" class="pwa-tarjeta__cerrar" id="btn-cerrar-pwa">' + (EN ? 'Not now' : 'Ahora no') + '</button>' +
      '</div>';
    (document.getElementById('siguiente-paso') || calc).insertAdjacentElement('afterend', tarjeta);

    tarjeta.querySelector('#btn-instalar-pwa').addEventListener('click', async () => {
      if (!eventoInstalacion) return;
      eventoInstalacion.prompt();
      const { outcome } = await eventoInstalacion.userChoice;
      if (typeof gtag === 'function') gtag('event', 'instalar_app', { resultado: outcome });
      eventoInstalacion = null;
      tarjeta.remove();
    });
    tarjeta.querySelector('#btn-cerrar-pwa').addEventListener('click', () => {
      guardarDescarte();
      tarjeta.remove();
    });
  }

  // Cuando la app se instala, ocultamos la tarjeta
  window.addEventListener('appinstalled', () => {
    const t = document.getElementById('pwa-tarjeta');
    if (t) t.remove();
  });

})();
