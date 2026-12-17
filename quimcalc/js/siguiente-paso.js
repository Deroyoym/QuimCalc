/* ============================================================
   SIGUIENTE PASO — «¿Y ahora qué necesitas?»
   Archivo: js/siguiente-paso.js

   1. En la herramienta de origen: después de un resultado válido,
      la herramienta llama a
          QCSiguientePaso.mostrar([
            { titulo, detalle, herramienta: 'calculadora-diluciones', params: { c1: 250 } },
            { titulo, detalle, url: '../blog/posts/…html' }
          ]);
      y aparece un bloque debajo de la calculadora con enlaces que
      llevan los valores en la URL (?c1=250&desde=conversor-ppm-mgl).
      Si el resultado deja de ser válido: QCSiguientePaso.ocultar().
      Cada clic envía a GA4 el evento «siguiente_paso» { desde, hacia }.

   2. En la herramienta de destino: al cargar, completa los campos
      cuyo id coincide con un parámetro de la URL (los <select> solo
      si la opción existe), dispara input/change para que la página
      reaccione y avisa de dónde vienen los datos.

   Los números viajan con punto decimal; en las páginas en español,
   entrada-decimal.js los muestra con coma.

   En inglés: cada opción puede traer sus textos en `en: { titulo, detalle }`;
   los slugs de herramientas y las URLs de artículos se escriben en español
   y acá se cambian por su par en inglés (SLUG_EN y POST_EN). En GA4,
   «desde» y «hacia» van siempre con el slug español, igual que en medicion.js.
   ============================================================ */
(function () {
  'use strict';

  var EN = (document.documentElement.lang || '').slice(0, 2) === 'en';

  /* Pares español → inglés de las herramientas y artículos que se enlazan desde acá */
  var SLUG_EN = {
    'calculadora-diluciones': 'dilution-calculator',
    'conversor-concentracion': 'concentration-converter',
    'solucion-desde-solido': 'solution-from-solid-calculator',
    'lod-loq': 'lod-loq-calculator',
    'diluciones-seriadas': 'serial-dilution-calculator',
    'recuperacion-error': 'recovery-bias-calculator',
    'factor-correccion-estandarizacion': 'titrant-standardization-calculator',
    'conversor-ppm-mgl': 'ppm-to-mg-l-converter',
    'calculadora-molaridad': 'molarity-calculator',
    'diluciones-reactivo-comercial': 'concentrated-acid-dilution-calculator',
    'curva-calibracion': 'calibration-curve-calculator',
    'calculadora-normalidad': 'normality-calculator'
  };
  var POST_EN = {
    'que-son-las-ppm-y-como-convertirlas': 'what-is-ppm-and-how-to-convert-it',
    'normalidad-vs-molaridad': 'normality-vs-molarity',
    'como-preparar-soluciones-estandar-correctamente': 'how-to-prepare-standard-solutions',
    'como-preparar-hcl-1m-desde-hcl-37': 'how-to-prepare-1m-hcl-from-37-hcl'
  };
  var SLUG_ES = {};
  Object.keys(SLUG_EN).forEach(function (k) { SLUG_ES[SLUG_EN[k]] = k; });

  var archivo = (location.pathname.split('/').pop() || '').replace('.html', '');
  /* Slug español de esta página (para GA4 y los nombres del aviso) */
  var pagina = SLUG_ES[archivo] || archivo;

  /* Nombres para el aviso «Traje los datos desde…» */
  var NOMBRES = {
    'conversor-ppm-mgl': 'el conversor ppm ↔ mg/L',
    'calculadora-molaridad': 'la calculadora de molaridad',
    'diluciones-reactivo-comercial': 'la dilución desde reactivo comercial',
    'curva-calibracion': 'la curva de calibración',
    'calculadora-normalidad': 'la calculadora de normalidad'
  };
  var NOMBRES_EN = {
    'conversor-ppm-mgl': 'the ppm ↔ mg/L converter',
    'calculadora-molaridad': 'the molarity calculator',
    'diluciones-reactivo-comercial': 'the concentrated acid dilution calculator',
    'curva-calibracion': 'the calibration curve calculator',
    'calculadora-normalidad': 'the normality calculator'
  };

  /* Número → texto corto para la URL (6 cifras significativas, sin ceros de más) */
  function num(n) {
    if (typeof n !== 'number') return String(n);
    if (!isFinite(n)) return '';
    return String(Number(n.toPrecision(6)));
  }

  /* ── 1. Bloque en la herramienta de origen ─────────────── */
  function ocultar() {
    var b = document.getElementById('siguiente-paso');
    if (b) b.remove();
  }

  function mostrar(opciones) {
    ocultar();
    var calc = document.querySelector('.calculadora');
    if (!calc || !opciones || !opciones.length) return;

    var bloque = document.createElement('section');
    bloque.id = 'siguiente-paso';
    bloque.className = 'siguiente-paso';
    bloque.setAttribute('aria-labelledby', 'siguiente-paso-titulo');

    var html = '<h2 class="siguiente-paso__titulo" id="siguiente-paso-titulo">' +
      (EN ? 'What do you need next?' : '¿Y ahora qué necesitas?') + '</h2><ul class="siguiente-paso__lista">';
    opciones.forEach(function (o) {
      var href = o.url || '';
      var titulo = (EN && o.en && o.en.titulo) || o.titulo;
      var detalle = EN && o.en ? o.en.detalle : o.detalle;
      if (EN && href) {
        var post = href.replace(/^.*\//, '').replace('.html', '');
        if (POST_EN[post]) href = '../blog/' + POST_EN[post] + '.html';
      }
      if (o.herramienta) {
        var q = new URLSearchParams();
        Object.keys(o.params || {}).forEach(function (k) {
          var v = num(o.params[k]);
          if (v !== '') q.set(k, v);
        });
        q.set('desde', pagina);
        href = ((EN && SLUG_EN[o.herramienta]) || o.herramienta) + '.html?' + q.toString();
      }
      var hacia = o.herramienta || (o.url || href).replace(/^.*\//, '').replace('.html', '');
      html += '<li><a class="siguiente-paso__opcion" href="' + href + '" data-hacia="' + hacia + '">' +
        '<span class="siguiente-paso__texto"><strong>' + titulo + '</strong>' +
        (detalle ? '<span>' + detalle + '</span>' : '') + '</span>' +
        '<span class="siguiente-paso__flecha" aria-hidden="true">›</span></a></li>';
    });
    html += '</ul>';
    bloque.innerHTML = html;
    calc.insertAdjacentElement('afterend', bloque);

    bloque.addEventListener('click', function (e) {
      var a = e.target.closest('a.siguiente-paso__opcion');
      if (a && typeof gtag === 'function') {
        gtag('event', 'siguiente_paso', { desde: pagina, hacia: a.dataset.hacia });
      }
    });
  }

  /* ── 2. Completar campos en la herramienta de destino ───── */
  function completarDesdeURL() {
    var q = new URLSearchParams(location.search);
    var desde = q.get('desde');
    var completados = 0;
    q.forEach(function (valor, clave) {
      if (clave === 'desde') return;
      var el = document.getElementById(clave);
      if (!el || !/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) return;
      if (el.tagName === 'SELECT') {
        var existe = Array.prototype.some.call(el.options, function (o) { return o.value === valor; });
        if (!existe) return;
        el.value = valor;
        el.dispatchEvent(new Event('change', { bubbles: true }));
      } else {
        el.value = valor;
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }
      completados++;
    });
    if (!completados) return;

    var calc = document.querySelector('.calculadora');
    if (calc) {
      var aviso = document.createElement('p');
      aviso.className = 'siguiente-paso__aviso';
      aviso.setAttribute('role', 'status');
      aviso.textContent = (EN ? 'We filled in the data you brought' : 'Completamos los datos que traes') +
        (desde && !EN && NOMBRES[desde] ? ' desde ' + NOMBRES[desde] : '') +
        (desde && EN && NOMBRES_EN[desde] ? ' from ' + NOMBRES_EN[desde] : '') +
        (EN ? '. Fill in the rest and calculate.' : '. Completa lo que falta y calcula.');
      calc.insertBefore(aviso, calc.firstChild);
      /* Foco en el primer campo vacío y visible */
      var vacio = Array.prototype.find.call(calc.querySelectorAll('input'), function (i) {
        return !i.value && i.offsetParent !== null && i.type !== 'hidden';
      });
      if (vacio) vacio.focus({ preventScroll: true });
    }
  }

  /* Después de los DOMContentLoaded de la herramienta, para que sus
     manejadores de input/change ya estén conectados */
  document.addEventListener('DOMContentLoaded', function () { setTimeout(completarDesdeURL, 0); });

  window.QCSiguientePaso = { mostrar: mostrar, ocultar: ocultar, num: num };
})();
