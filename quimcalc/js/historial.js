/* ============================================================
   HISTORIAL DE CÁLCULOS (por herramienta) — QuimCalc
   Archivo: js/historial.js

   Guarda los últimos 10 resultados de cada herramienta en
   localStorage (clave derivada del nombre de la página) y los
   muestra en un panel flotante. Cada herramienta lo usa llamando:
       QuimCalcHistorial.registrar(valor, detalle)
   normalmente desde su función mostrarResultado(). El módulo se
   encarga solo de la persistencia y de su propia UI; no requiere
   HTML adicional en la página. registrar() también envía el evento
   de medición «calcular» (js/medicion.js) con el slug de la página.
   ============================================================ */
(function () {
  'use strict';
  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';

  var MAX = 10;
  var pagina = (location.pathname.split('/').pop() || 'index').replace('.html', '') || 'index';
  var CLAVE = 'quimcalc-hist-' + pagina;

  var store;
  try { store = window.localStorage; } catch (e) { store = null; }

  function leer() {
    if (!store) return [];
    try { return JSON.parse(store.getItem(CLAVE)) || []; }
    catch (e) { return []; }
  }
  function escribir(arr) {
    if (!store) return;
    try { store.setItem(CLAVE, JSON.stringify(arr.slice(0, MAX))); } catch (e) {}
  }

  function tiempoRelativo(ts) {
    var seg = Math.round((Date.now() - ts) / 1000);
    if (seg < 60) return EN ? 'just now' : 'hace instantes';
    var min = Math.round(seg / 60);
    if (min < 60) return EN ? min + ' min ago' : 'hace ' + min + ' min';
    var hs = Math.round(min / 60);
    if (hs < 24) return EN ? hs + ' h ago' : 'hace ' + hs + ' h';
    return EN ? Math.round(hs / 24) + ' d ago' : 'hace ' + Math.round(hs / 24) + ' d';
  }

  /* ── UI ── */
  var boton, panel, lista;

  function construirUI() {
    boton = document.createElement('button');
    boton.className = 'historial-boton';
    boton.type = 'button';
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-controls', 'historial-panel');

    panel = document.createElement('div');
    panel.className = 'historial-panel';
    panel.id = 'historial-panel';
    panel.hidden = true;
    panel.innerHTML =
      '<div class="historial-panel__cab">' +
        '<span class="historial-panel__titulo">' + (EN ? 'Your recent calculations' : 'Tus últimos cálculos') + '</span>' +
        '<button type="button" class="historial-panel__borrar">' + (EN ? 'Clear' : 'Borrar') + '</button>' +
      '</div>' +
      '<ul class="historial-lista"></ul>';
    lista = panel.querySelector('.historial-lista');

    boton.addEventListener('click', function () {
      var abierto = !panel.hidden;
      panel.hidden = abierto;
      boton.setAttribute('aria-expanded', String(!abierto));
    });
    panel.querySelector('.historial-panel__borrar').addEventListener('click', function () {
      escribir([]);
      render();
    });

    // Si la página tiene una calculadora, el historial va debajo de ella,
    // en el flujo normal: un botón fijo tapaba resultados en mobile.
    var calc = document.querySelector('.calculadora');
    if (calc) {
      boton.classList.add('historial-boton--linea');
      panel.classList.add('historial-panel--linea');
      calc.insertAdjacentElement('afterend', boton);
      boton.insertAdjacentElement('afterend', panel);
    } else {
      document.body.appendChild(panel);
      document.body.appendChild(boton);
    }
  }

  function render() {
    if (!boton) construirUI();
    var arr = leer();

    if (!arr.length) {
      boton.hidden = true;
      panel.hidden = true;
      boton.setAttribute('aria-expanded', 'false');
      return;
    }

    boton.hidden = false;
    boton.textContent = (EN ? '🕘 History (' : '🕘 Historial (') + arr.length + ')';

    lista.innerHTML = arr.map(function (e) {
      var detalle = e.d ? '<span class="historial-item__detalle">' + e.d + '</span>' : '';
      return '<li class="historial-item">' +
        '<span class="historial-item__valor">' + e.r + '</span>' +
        detalle +
        '<span class="historial-item__tiempo">' + tiempoRelativo(e.t) + '</span>' +
        '</li>';
    }).join('');
  }

  window.QuimCalcHistorial = {
    registrar: function (valor, detalle) {
      if (valor == null || valor === '') return;
      /* Medición: un resultado válido = un evento «calcular» (js/medicion.js).
         Va antes del chequeo de localStorage para contar igual si está bloqueado. */
      /* En las páginas en inglés, <html data-herramienta="slug-es"> mantiene el slug en español */
      if (typeof window.trackCalculo === 'function') {
        window.trackCalculo(document.documentElement.getAttribute('data-herramienta') || pagina);
      }
      if (!store) return;
      var arr = leer();
      arr.unshift({ r: String(valor), d: detalle ? String(detalle) : '', t: Date.now() });
      escribir(arr);
      render();
    }
  };

  if (document.body) render();
  else document.addEventListener('DOMContentLoaded', render);

})();
