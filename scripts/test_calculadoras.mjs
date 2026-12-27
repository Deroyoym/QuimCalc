#!/usr/bin/env node
// ============================================================
// test_calculadoras.mjs — Batería de pruebas de las herramientas
// ============================================================
// Abre cada herramienta en Chromium (Playwright) y comprueba:
//   1. Controles comunes en TODAS las páginas de herramientas (ES y EN):
//      sin errores de JavaScript y sin scroll horizontal a 375 px.
//   2. Casos por calculadora: entrada → resultado esperado, incluidos
//      valores muy chicos, entradas inválidas y avisos.
//   3. En español, ningún resultado con punto decimal ni «0,0000»
//      cuando el valor esperado no es cero. En inglés, ningún
//      resultado con coma decimal ni texto en español.
//   3b. Todas las páginas de /en/: sin restos en español en el texto
//      visible, title, description, alt, aria-label, placeholder ni JSON-LD.
//   3c. Medición (js/medicion.js): cada caso cuenta los eventos «calcular»
//      que llegan a gtag. Un caso con error (resultado--error, sección sin
//      mostrar, «Todavía no hay…») debe dar 0; uno válido, un evento por
//      cada clic en Calcular o Enter.
//   4. Datos: las masas de la tabla periódica coinciden con
//      herramientas/js/masas-atomicas.js (fuente única, CIAAW/IUPAC).
//
// Uso (desde la raíz del repo):
//   node scripts/test_calculadoras.mjs            → todo
//   node scripts/test_calculadoras.mjs masa-molar → solo las páginas que contengan ese texto
//
// Requiere Playwright (igual que build_og_images.mjs):
//   npm i --no-save playwright && npx playwright install chromium
// o, con un Chromium ya instalado: CHROMIUM_PATH=/ruta/al/chrome node scripts/…
//
// Para agregar un caso: sumarlo a CASOS con los pasos y lo esperado.
// En CALC, la página es el slug de herramientas/ ('calculadora-molaridad')
// o la ruta inglesa sin .html ('en/tools/lod-loq-calculator').
// Correr antes de cada merge a main. Sale con código 1 si algo falla.
// ============================================================

import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = resolve(ROOT, 'quimcalc');
const FILTRO = process.argv[2] || '';

function loadChromium() {
  const require = createRequire(resolve(ROOT, 'package.json'));
  for (const mod of ['playwright', 'playwright-core']) {
    try { return require(mod).chromium; } catch { /* probar el siguiente */ }
  }
  console.error('✗ Falta Playwright. Instalalo con: npm i --no-save playwright && npx playwright install chromium');
  process.exit(1);
}

// ── Servidor estático mínimo ─────────────────────────────────
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain', '.xml': 'application/xml' };

function servidor() {
  const srv = createServer((req, res) => {
    let ruta = decodeURIComponent(req.url.split('?')[0]);
    let archivo = join(SITE, ruta);
    if (!archivo.startsWith(SITE)) { res.writeHead(403); return res.end(); }
    if (existsSync(archivo) && statSync(archivo).isDirectory()) archivo = join(archivo, 'index.html');
    if (!existsSync(archivo)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': MIME[extname(archivo)] || 'application/octet-stream' });
    res.end(readFileSync(archivo));
  });
  return new Promise(ok => srv.listen(0, '127.0.0.1', () => ok(srv)));
}

// ── Casos por calculadora ────────────────────────────────────
// pasos: [accion, selector, valor]. Acciones: fill, select, click, press.
// espera: lista de { sel, contiene | regex | no | visible | clase | aria }.
const CALC = (pagina, nombre, pasos, espera) => ({ pagina, nombre, pasos, espera });
const fill = (sel, v) => ['fill', sel, String(v)];
const select = (sel, v) => ['select', sel, v];
const click = (sel = '#btn-calcular') => ['click', sel];
const press = (sel, tecla) => ['press', sel, tecla];
const RV = '#resultado-valor';
const esEN = (pagina) => pagina.startsWith('en/');
const rutaDe = (pagina) => esEN(pagina) ? `${pagina}.html` : `herramientas/${pagina}.html`;

// Restos en español en una página inglesa: tildes, ñ, ¿¡ o palabras muy
// frecuentes. Se ignoran los elementos marcados con lang="es" (selector ES,
// enlaces a la versión en español).
const ESPANOL = /[áéíóúñÁÉÍÓÚÑ¿¡]|\b(el|los|las|del|para|con|una|que|calculadora|resultado|herramienta|ingresa|ingrese|valor|muestra|solución|ejemplo)\b/i;
async function restosEspanol(page) {
  return page.evaluate((src) => {
    const re = new RegExp(src, 'i');
    const hallados = [];
    const mirar = (donde, txt) => { const m = txt && txt.match(re); if (m) hallados.push(`${donde}: «${m[0]}» en «${txt.trim().slice(0, 80)}»`); };
    const clon = document.body.cloneNode(true);
    clon.querySelectorAll('[lang="es"], script, style, noscript, svg').forEach(e => e.remove());
    // textContent incluye bloques ocultos (otros modos, avisos) que también deben estar en inglés
    clon.querySelectorAll('*').forEach(e => {
      for (const n of e.childNodes) if (n.nodeType === 3) mirar('texto', n.textContent);
      for (const a of ['alt', 'aria-label', 'placeholder', 'title']) if (e.hasAttribute(a)) mirar(a, e.getAttribute(a));
    });
    mirar('title', document.title);
    mirar('description', document.querySelector('meta[name="description"]')?.content);
    document.querySelectorAll('script[type="application/ld+json"]').forEach(s => mirar('JSON-LD', s.textContent));
    return hallados.slice(0, 5);
  }, ESPANOL.source);
}

const CASOS = [
  // Molaridad
  CALC('calculadora-molaridad', 'NaOH 0,1 M en 500 mL, pureza 98 %',
    [fill('#molaridad', '0,1'), fill('#volumen', 500), fill('#peso-molecular', 40), fill('#pureza', 98), click()],
    [{ sel: RV, contiene: '2,0408 g' }]),
  CALC('calculadora-molaridad', 'Masa chica: se pasa a µg (antes «0,0000 g»)',
    [fill('#molaridad', '0,0001'), fill('#volumen', 10), fill('#peso-molecular', 40), fill('#pureza', 100), click()],
    [{ sel: RV, contiene: '40,000 µg' }]),
  CALC('calculadora-molaridad', 'Separador de miles «1.000,5»: error, no 1',
    [fill('#molaridad', '1.000,5'), fill('#volumen', 500), fill('#peso-molecular', 40), fill('#pureza', 100), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: '#molaridad', aria: ['aria-invalid', 'true'] }]),
  CALC('calculadora-molaridad', 'Enter calcula',
    [fill('#molaridad', '0,1'), fill('#volumen', 500), fill('#peso-molecular', 40), fill('#pureza', 98), press('#pureza', 'Enter')],
    [{ sel: RV, contiene: '2,0408 g' }]),
  CALC('en/tools/molarity-calculator', 'NaOH 0.1 M in 500 mL, purity 98 % (EN)',
    [fill('#molaridad', '0.1'), fill('#volumen', 500), fill('#peso-molecular', 40), fill('#pureza', 98), click()],
    [{ sel: RV, contiene: '2.0408 g' }, { sel: '#resultado-etiqueta', contiene: 'Mass of solute to weigh' },
     { sel: '#resultado-formula', contiene: 'mass = (0.1 mol/L × 0.5 L × 40 g/mol)' }]),
  CALC('en/tools/molarity-calculator', 'Small mass in µg (EN)',
    [fill('#molaridad', '0.0001'), fill('#volumen', 10), fill('#peso-molecular', 40), fill('#pureza', 100), click()],
    [{ sel: RV, contiene: '40.000 µg' }]),
  CALC('en/tools/molarity-calculator', 'Purity 120 %: error in English (EN)',
    [fill('#molaridad', '0.1'), fill('#volumen', 500), fill('#peso-molecular', 40), fill('#pureza', 120), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Check the following fields: Purity' }]),

  // Diluciones C1V1 = C2V2
  CALC('calculadora-diluciones', 'V₁ con solvente y factor',
    [fill('#c1', 1), fill('#c2', '0,1'), fill('#v2', 100), click()],
    [{ sel: RV, contiene: '10,000' }, { sel: '#resultado-formula', contiene: 'Solvente a agregar: V₂ − V₁ = 90,000' },
     { sel: '#resultado-formula', contiene: 'Factor de dilución: 1:10,00' }]),
  CALC('calculadora-diluciones', 'Volumen traza: notación científica (antes «0,0000»)',
    [fill('#c1', 1000), fill('#c2', '0,001'), fill('#v2', 10), click()],
    [{ sel: RV, contiene: '1,0000 × 10⁻⁵' }]),
  CALC('calculadora-diluciones', 'C₂ > C₁: error',
    [fill('#c1', '0,1'), fill('#c2', 1), fill('#v2', 100), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('en/tools/dilution-calculator', 'V₁ with diluent and factor (EN)',
    [fill('#c1', 1), fill('#c2', '0.1'), fill('#v2', 100), click()],
    [{ sel: RV, contiene: '10.000' }, { sel: '#resultado-etiqueta', contiene: 'Volume to take (V₁)' },
     { sel: '#resultado-formula', contiene: 'Diluent to add: V₂ − V₁ = 90.000' },
     { sel: '#resultado-formula', contiene: 'Dilution factor: 1:10.00' }]),
  CALC('en/tools/dilution-calculator', 'Trace volume: scientific notation (EN)',
    [fill('#c1', 1000), fill('#c2', '0.001'), fill('#v2', 10), click()],
    [{ sel: RV, contiene: '1.0000 × 10⁻⁵' }]),
  CALC('en/tools/dilution-calculator', 'C₂ > C₁: error (EN)',
    [fill('#c1', '0.1'), fill('#c2', 1), fill('#v2', 100), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'C₂ cannot be greater than C₁' }]),
  CALC('en/tools/dilution-calculator', 'Two empty fields: error (EN)',
    [fill('#c1', 1), fill('#v2', 100), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: '2 fields are empty (V1, C2)' }]),

  // Diluciones seriadas
  CALC('diluciones-seriadas', 'Transferencia de 1 µL (antes «0,00 mL») y 10 000 sin «e+4»',
    [fill('#conc-inicial', 10000), fill('#factor', 1000), fill('#pasos', 2), fill('#vol-final', 1), click()],
    [{ sel: '#resultado-formula', contiene: '1,000 µL' }, { sel: '#contenedor-tabla', contiene: 'Madre 10 000' },
     { sel: '#contenedor-tabla', no: 'e+' }]),
  CALC('diluciones-seriadas', 'Pasos no enteros: error',
    [fill('#conc-inicial', 100), fill('#factor', 10), fill('#pasos', '2,7'), fill('#vol-final', 10), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('en/tools/serial-dilution-calculator', '1 µL transfer and 10,000 without «e+4» (EN)',
    [fill('#conc-inicial', 10000), fill('#factor', 1000), fill('#pasos', 2), fill('#vol-final', 1), click()],
    [{ sel: '#resultado-formula', contiene: 'Transfer volume: 1.000 µL' }, { sel: '#contenedor-tabla', contiene: 'Stock 10,000' },
     { sel: '#contenedor-tabla', contiene: 'Cumulative factor' }, { sel: '#contenedor-tabla', contiene: 'Tube 2' },
     { sel: '#contenedor-tabla', no: 'e+' }]),
  CALC('en/tools/serial-dilution-calculator', 'Non-integer steps: error (EN)',
    [fill('#conc-inicial', 100), fill('#factor', 10), fill('#pasos', '2.7'), fill('#vol-final', 10), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'whole number from 1 to 20' }]),

  // Solución desde sólido
  CALC('solucion-desde-solido', 'NaCl 0,1 M en 500 mL, pureza 99,5 % (ejemplo de la página)',
    [fill('#c-deseada', '0,1'), fill('#v-final', 500), fill('#masa-molar', '58,44'), fill('#pureza', '99,5'), click()],
    [{ sel: '#res-masa', contiene: '2,9367 g' }]),
  CALC('solucion-desde-solido', 'Masa chica en µg',
    [fill('#c-deseada', '0,00001'), fill('#v-final', 100), fill('#masa-molar', '58,44'), fill('#pureza', '99,5'), click()],
    [{ sel: '#res-masa', contiene: '58,734 µg' }]),
  CALC('solucion-desde-solido', 'g/L sin masa molar',
    [select('#unidad-c', 'g/L'), fill('#c-deseada', 10), fill('#v-final', 100), fill('#masa-molar', ''), fill('#pureza', 100), click()],
    [{ sel: '#res-masa', contiene: '1,0000 g' }]),
  CALC('en/tools/solution-from-solid-calculator', 'NaCl 0.1 M in 500 mL, purity 99.5 % (EN, page example)',
    [fill('#c-deseada', '0.1'), fill('#v-final', 500), fill('#masa-molar', '58.44'), fill('#pureza', '99.5'), click()],
    [{ sel: '#res-masa', contiene: '2.9367 g' }, { sel: '#lista-pasos', contiene: 'Weigh out 2.9367 g' },
     { sel: '#lista-pasos', contiene: '500 mL volumetric flask' }]),
  CALC('en/tools/solution-from-solid-calculator', 'Small mass in µg (EN)',
    [fill('#c-deseada', '0.00001'), fill('#v-final', 100), fill('#masa-molar', '58.44'), fill('#pureza', '99.5'), click()],
    [{ sel: '#res-masa', contiene: '58.734 µg' }]),
  CALC('en/tools/solution-from-solid-calculator', 'g/L without molar mass (EN)',
    [select('#unidad-c', 'g/L'), fill('#c-deseada', 10), fill('#v-final', 100), fill('#masa-molar', ''), fill('#pureza', 100), click()],
    [{ sel: '#res-masa', contiene: '1.0000 g' }]),
  CALC('en/tools/solution-from-solid-calculator', 'Purity 120 %: error (EN)',
    [fill('#c-deseada', '0.1'), fill('#v-final', 500), fill('#masa-molar', '58.44'), fill('#pureza', 120), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: '#res-masa', contiene: 'Purity must be between 0 and 100 %' }]),

  // Conversor ppm / normalidad
  CALC('conversor-ppm-mgl', 'mg/L → ppm con densidad 1,02',
    [select('#dir-ppm', 'mgl-a-ppm'), fill('#valor-ppm', '4,08'), fill('#densidad-ppm', '1,02'), click()],
    [{ sel: RV, contiene: '4 ppm' }]),
  CALC('conversor-ppm-mgl', 'Densidad negativa: error (antes se usaba 1 sin avisar)',
    [fill('#valor-ppm', 10), fill('#densidad-ppm', -3), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('conversor-ppm-mgl', '2500 ppm → 0,25 % (no depende de la densidad)',
    [select('#dir-ppm', 'ppm-a-pct'), fill('#valor-ppm', 2500), fill('#densidad-ppm', '0,79'), click()],
    [{ sel: RV, contiene: '0,25 % m/m' }, { sel: '#resultado-formula', contiene: '2500 ppm ÷ 10 000 = 0,25 % m/m' }]),
  CALC('conversor-ppm-mgl', '0,05 % → 500 ppm',
    [select('#dir-ppm', 'pct-a-ppm'), fill('#valor-ppm', '0,05'), click()],
    [{ sel: RV, contiene: '500 ppm' }]),
  CALC('conversor-ppm-mgl', '500 ppm → 0,5 mg/mL',
    [select('#dir-ppm', 'ppm-a-mgml'), fill('#valor-ppm', 500), click()],
    [{ sel: RV, contiene: '0,5 mg/mL' }]),
  CALC('conversor-ppm-mgl', '2 mg/mL → ppm con densidad 1,25: 1600 ppm',
    [select('#dir-ppm', 'mgml-a-ppm'), fill('#valor-ppm', 2), fill('#densidad-ppm', '1,25'), click()],
    [{ sel: RV, contiene: '1600 ppm' }, { sel: '#resultado-formula', contiene: '2 mg/mL ÷ 1,25 g/mL × 1000 = 1600 ppm' }]),
  CALC('conversor-ppm-mgl', '0,3 g/L → 300 ppm',
    [select('#dir-ppm', 'gl-a-ppm'), fill('#valor-ppm', '0,3'), click()],
    [{ sel: RV, contiene: '300 ppm' }, { sel: '#resultado-equivalencias', contiene: '0,3' }]),
  CALC('conversor-ppm-mgl', '15 ppb → 0,015 mg/L',
    [select('#dir-ppm', 'ppb-a-mgl'), fill('#valor-ppm', 15), click()],
    [{ sel: RV, contiene: '0,015 mg/L' }]),
  CALC('conversor-ppm-mgl', '0,01 mg/L → 10 ppb',
    [select('#dir-ppm', 'mgl-a-ppb'), fill('#valor-ppm', '0,01'), click()],
    [{ sel: RV, contiene: '10 ppb' }]),
  // Cuánto agregar para llegar a X ppm (js/dosis-ppm.js)
  CALC('conversor-ppm-mgl', '100 ppm en 10 L con líquido al 5 % p/v: 20 mL',
    [fill('#dosis-ppm', 100), fill('#dosis-volumen', 10), select('#dosis-producto', 'liquido'), fill('#dosis-pct', 5), click('#btn-dosis')],
    [{ sel: '#dosis-valor', contiene: '20 mL' }, { sel: '#dosis-formula', contiene: '100 ppm × 10 L = 1000 mg' }]),
  CALC('conversor-ppm-mgl', '50 ppm en 250 mL con sólido al 98 %: 12,76 mg',
    [fill('#dosis-ppm', 50), fill('#dosis-volumen', 250), select('#dosis-unidad', 'mL'), fill('#dosis-pct', 98), click('#btn-dosis')],
    [{ sel: '#dosis-valor', contiene: '12,76 mg' }]),
  CALC('conversor-ppm-mgl', '2 ppm en 30 m³ con sólido al 65 %: 92,31 g',
    [fill('#dosis-ppm', 2), fill('#dosis-volumen', 30), select('#dosis-unidad', 'm3'), fill('#dosis-pct', 65), click('#btn-dosis')],
    [{ sel: '#dosis-valor', contiene: '92,31 g' }]),
  CALC('en/tools/ppm-to-mg-l-converter', 'mg/L → ppm with density 1.02 (EN)',
    [select('#dir-ppm', 'mgl-a-ppm'), fill('#valor-ppm', '4.08'), fill('#densidad-ppm', '1.02'), click()],
    [{ sel: RV, contiene: '4 ppm' }, { sel: '#resultado-formula', contiene: '4.08 mg/L ÷ 1.02 g/mL = 4 ppm' },
     { sel: '#resultado-equivalencias', contiene: '% w/w' }]),
  CALC('en/tools/ppm-to-mg-l-converter', 'ppm → mg/L in ethanol (0.79): 39.5 mg/L (EN)',
    [fill('#valor-ppm', 50), fill('#densidad-ppm', '0.79'), click()],
    [{ sel: RV, contiene: '39.5 mg/L' }]),
  CALC('en/tools/ppm-to-mg-l-converter', 'Negative density: error (EN)',
    [fill('#valor-ppm', 10), fill('#densidad-ppm', -3), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Density must be a number greater than 0' }]),

  // Dureza
  CALC('dureza-agua', '0,5 mmol/L sin notación «e-1»',
    [fill('#valor-dureza', '0,5'), select('#unidad-de', 'mmol'), click()],
    [{ sel: RV, contiene: '50,045 mg/L CaCO₃' }, { sel: '#contenedor-resultados', no: 'e-' }]),
  CALC('en/tools/water-hardness-calculator', '0.5 mmol/L sin notación «e-1» (EN)',
    [fill('#valor-dureza', '0.5'), select('#unidad-de', 'mmol'), click()],
    [{ sel: RV, contiene: '50.045 mg/L CaCO₃' }, { sel: '#contenedor-resultados', no: 'e-' },
     { sel: '#contenedor-resultados', contiene: 'Soft water' }]),
  CALC('en/tools/water-hardness-calculator', '10 gpg → 171.18 mg/L (EN)',
    [fill('#valor-dureza', 10), select('#unidad-de', 'gpg'), click()],
    [{ sel: RV, contiene: '171.18 mg/L CaCO₃' }, { sel: '#contenedor-resultados', contiene: 'Hard water' }]),
  CALC('en/tools/water-hardness-calculator', 'Valor negativo: error (EN)',
    [fill('#valor-dureza', -5), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Enter a valid number' }]),

  // Temperatura
  CALC('conversor-temperatura', '121 °C → °F',
    [fill('#valor-temp', 121), select('#unidad-de', 'C'), select('#unidad-a', 'F'), click()],
    [{ sel: RV, contiene: '249,8' }]),
  CALC('conversor-temperatura', '−500 °F: bajo el cero absoluto',
    [fill('#valor-temp', -500), select('#unidad-de', 'F'), select('#unidad-a', 'K'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('en/tools/temperature-converter', '121 °C → °F (EN)',
    [fill('#valor-temp', 121), select('#unidad-de', 'C'), select('#unidad-a', 'F'), click()],
    [{ sel: RV, contiene: '249.8' }]),
  CALC('en/tools/temperature-converter', '−500 °F: below absolute zero (EN)',
    [fill('#valor-temp', -500), select('#unidad-de', 'F'), select('#unidad-a', 'K'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'absolute zero' }]),
  CALC('en/tools/temperature-converter', 'Negative kelvin: error (EN)',
    [fill('#valor-temp', -5), select('#unidad-de', 'K'), select('#unidad-a', 'C'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),

  // Rendimiento
  CALC('calculadora-rendimiento', '> 100 %: resultado con aviso',
    [fill('#masa-obtenida', '5,3'), fill('#masa-teorica', '5,2'), click()],
    [{ sel: RV, contiene: '101,9' }, { sel: '#resultado-etiqueta', contiene: 'supera el 100' }]),
  CALC('en/tools/percent-yield-calculator', '> 100 %: resultado con aviso (EN)',
    [fill('#masa-obtenida', '5.3'), fill('#masa-teorica', '5.2'), click()],
    [{ sel: RV, contiene: '101.9' }, { sel: '#resultado-etiqueta', contiene: 'above 100' }]),
  CALC('en/tools/percent-yield-calculator', 'Aspirina 4.35/5.20 → 83.65 % (EN)',
    [fill('#masa-obtenida', '4.35'), fill('#masa-teorica', '5.20'), click()],
    [{ sel: RV, contiene: '83.6538%' }, { sel: '#resultado-etiqueta', contiene: 'Percent yield' }]),
  CALC('en/tools/percent-yield-calculator', 'Tres campos completos: error (EN)',
    [fill('#masa-obtenida', '4.35'), fill('#masa-teorica', '5.20'), fill('#rendimiento', 80), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Leave exactly one field empty' }]),

  // Buffers
  CALC('calculadora-buffers', 'H-H válida: acético 0,1/0,1',
    [select('#incognita', 'ph'), fill('#pka', '4,76'), fill('#conc-base', '0,1'), fill('#conc-acido', '0,1'), click()],
    [{ sel: RV, contiene: 'pH = 4,76' }, { sel: '#resultado-etiqueta', no: '⚠️' }]),
  CALC('calculadora-buffers', 'H-H no válida en 1e-4 M: aviso con pH exacto 4,88',
    [select('#incognita', 'ph'), fill('#pka', '4,76'), fill('#conc-base', '0,0001'), fill('#conc-acido', '0,0001'), click()],
    [{ sel: '#resultado-etiqueta', contiene: 'pH exacto (balance de carga, 25 °C) es 4,88' }]),
  CALC('en/tools/buffer-calculator', 'H-H válida: acético 0.1/0.1 (EN)',
    [select('#incognita', 'ph'), fill('#pka', '4.76'), fill('#conc-base', '0.1'), fill('#conc-acido', '0.1'), click()],
    [{ sel: RV, contiene: 'pH = 4.76' }, { sel: '#resultado-etiqueta', no: '⚠️' }]),
  CALC('en/tools/buffer-calculator', 'H-H no válida en 1e-4 M: aviso con pH exacto 4.88 (EN)',
    [select('#incognita', 'ph'), fill('#pka', '4.76'), fill('#conc-base', '0.0001'), fill('#conc-acido', '0.0001'), click()],
    [{ sel: '#resultado-etiqueta', contiene: 'exact pH (charge balance, 25 °C) is 4.88' }]),
  CALC('en/tools/buffer-calculator', 'Sin pKa: error (EN)',
    [select('#incognita', 'ph'), fill('#conc-base', '0.1'), fill('#conc-acido', '0.1'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Enter the pKa' }]),

  // Titulación
  CALC('calculadora-titulacion', 'Alícuota de un matraz: % corregido',
    [fill('#n-titulante', '0,1'), fill('#v-titulante', '18,5'), fill('#v-muestra', 10), fill('#valencia-analito', 1),
     fill('#pm-analito', '60,05'), fill('#masa-muestra', 10), fill('#vol-matraz', 100), click()],
    [{ sel: RV, contiene: '0,18500 N' }, { sel: '#resultado-extra', contiene: '11,109 %' }]),
  CALC('calculadora-titulacion', 'Sin valencia: aviso',
    [fill('#n-titulante', '0,1'), fill('#v-titulante', '18,5'), fill('#v-muestra', 10), fill('#pm-analito', '60,05'), click()],
    [{ sel: '#resultado-extra', contiene: 'Falta la valencia' }]),
  CALC('en/tools/titration-calculator', 'Alícuota de un matraz: % corregido (EN)',
    [fill('#n-titulante', '0.1'), fill('#v-titulante', '18.5'), fill('#v-muestra', 10), fill('#valencia-analito', 1),
     fill('#pm-analito', '60.05'), fill('#masa-muestra', 10), fill('#vol-matraz', 100), click()],
    [{ sel: RV, contiene: '0.18500 N' }, { sel: '#resultado-extra', contiene: '11.109 %' }]),
  CALC('en/tools/titration-calculator', 'Sin valencia: aviso (EN)',
    [fill('#n-titulante', '0.1'), fill('#v-titulante', '18.5'), fill('#v-muestra', 10), fill('#pm-analito', '60.05'), click()],
    [{ sel: '#resultado-extra', contiene: 'Analyte valence (n) missing' }]),
  CALC('en/tools/titration-calculator', 'Normalidad del titulante 0: error (EN)',
    [fill('#n-titulante', 0), fill('#v-titulante', '18.5'), fill('#v-muestra', 10), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'titrant normality' }]),

  // Masa molar
  ...[
    ['H2SO4', '98,072 g/mol'], ['NaCl', '58,440 g/mol'], ['CuSO4·5H2O', '249,677 g/mol'], ['CuSO4*5H2O', '249,677 g/mol'],
    ['K4[Fe(CN)6]', '368,345 g/mol'], ['2H2O', '36,030 g/mol'], ['Bi(NO3)3', '394,992 g/mol'], ['((CH3)3C)2O', '130,231 g/mol'],
  ].map(([f, esp]) => CALC('masa-molar', `Fórmula ${f}`, [fill('#formula', f), click()], [{ sel: RV, contiene: esp }])),
  ...['h2o', 'fe2O3', 'H2O()', 'Xx2', 'H2O·'].map(f =>
    CALC('masa-molar', `Fórmula inválida «${f}»: error`, [fill('#formula', f), click()], [{ sel: '#resultado', clase: 'resultado--error' }])),
  ...[
    ['H2SO4', '98.072 g/mol'], ['NaCl', '58.440 g/mol'], ['CuSO4·5H2O', '249.677 g/mol'], ['CuSO4*5H2O', '249.677 g/mol'],
    ['K4[Fe(CN)6]', '368.345 g/mol'], ['2H2O', '36.030 g/mol'], ['Bi(NO3)3', '394.992 g/mol'], ['((CH3)3C)2O', '130.231 g/mol'],
  ].map(([f, esp]) => CALC('en/tools/molar-mass-calculator', `Formula ${f} (EN)`, [fill('#formula', f), click()],
    [{ sel: RV, contiene: esp }, { sel: '#resultado-etiqueta', contiene: 'Molar mass of' }])),
  ...['h2o', 'fe2O3', 'H2O()', 'Xx2', 'H2O·'].map(f =>
    CALC('en/tools/molar-mass-calculator', `Invalid formula «${f}»: error (EN)`, [fill('#formula', f), click()], [{ sel: '#resultado', clase: 'resultado--error' }])),
  CALC('en/tools/molar-mass-calculator', 'Unknown element: message in English (EN)',
    [fill('#formula', 'Xx2'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Unknown element' }]),

  // Concentración %
  CALC('concentracion-pp', '25 g en 225 g de agua → 10 % p/p',
    [select('#tipo-porc', 'pp'), fill('#masa-soluto', 25), fill('#masa-solvente', 225), click()],
    [{ sel: RV, contiene: '10 % p/p' }]),
  CALC('en/tools/percent-concentration-calculator', '25 g in 225 g of water → 10 % w/w (EN)',
    [select('#tipo-porc', 'pp'), fill('#masa-soluto', 25), fill('#masa-solvente', 225), click()],
    [{ sel: RV, contiene: '10 % w/w' }]),
  CALC('en/tools/percent-concentration-calculator', 'Normal saline: 0.9 % w/v in 500 mL → 4.5 g (EN)',
    [select('#tipo-porc', 'pv'), fill('#masa-solvente', 500), fill('#porc-pp', '0.9'), click()],
    [{ sel: RV, contiene: '4.5 g' }, { sel: '#resultado-etiqueta', contiene: 'Mass of solute' }]),
  CALC('en/tools/percent-concentration-calculator', 'Only one field filled: error (EN)',
    [select('#tipo-porc', 'pp'), fill('#masa-soluto', 25), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Fill in two fields' }]),
  CALC('en/tools/percent-concentration-calculator', '% v/v: solute ≥ solution, error (EN)',
    [select('#tipo-porc', 'vv'), fill('#masa-soluto', 300), fill('#masa-solvente', 250), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),

  // Conversor de concentración (EN): recalcula en vivo; Enter cuenta como un cálculo
  CALC('en/tools/concentration-converter', '0.1 mol/L NaCl → 5.844 g/L (EN)',
    [select('#unidad-entrada', 'mol/L'), fill('#masa-molar', '58.44'), fill('#valor', '0.1'), press('#valor', 'Enter')],
    [{ sel: '#conv-grid', contiene: '5.844' }, { sel: '#conv-grid', contiene: '5844' }, { sel: '#conv-grid', no: 'requires M' }]),
  CALC('en/tools/concentration-converter', '100 mg/dL without molar mass: mass units only (EN)',
    [select('#unidad-entrada', 'mg/dL'), fill('#valor', 100), press('#valor', 'Enter')],
    [{ sel: '#conv-grid', contiene: 'requires M' }, { sel: '#conv-grid', contiene: 'Without the molar mass' }]),
  CALC('en/tools/concentration-converter', 'Negative concentration: error (EN)',
    [select('#unidad-entrada', 'mol/L'), fill('#valor', -1)],
    [{ sel: '#error-msg', clase: 'resultado--error' }, { sel: '#error-texto', contiene: 'Enter a valid concentration' }]),

  // Karl Fischer
  CALC('calculadora-karl-fischer', 'Factor con agua pura (ejemplo del post)',
    [select('#modo', 'factor'), select('#patron', 'agua'), fill('#rep-m-1', '15,2'), fill('#rep-v-1', '3,12'), click()],
    [{ sel: RV, contiene: 'F = 4,8718 mg/mL' }]),
  CALC('calculadora-karl-fischer', 'Factor con tartrato',
    [select('#modo', 'factor'), select('#patron', 'tartrato'), fill('#rep-m-1', '150,0'), fill('#rep-v-1', '4,70'), click()],
    [{ sel: RV, contiene: 'F = 4,9978 mg/mL' }]),
  CALC('calculadora-karl-fischer', 'Réplica incompleta: error',
    [select('#modo', 'factor'), fill('#rep-m-1', '15,2'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('calculadora-karl-fischer', '% de agua volumétrico',
    [select('#modo', 'volumetrico'), fill('#vol-factor', '4,998'), fill('#vol-v', '2,35'), fill('#vol-masa', 1), click()],
    [{ sel: RV, contiene: '1,175 %' }, { sel: '#resultado-extra', contiene: '11 745 mg/kg' }]),
  CALC('calculadora-karl-fischer', '% de agua coulométrico',
    [select('#modo', 'coulometrico'), fill('#cou-ug', 1250), fill('#cou-masa', '0,5'), click()],
    [{ sel: RV, contiene: '0,2500 %' }, { sel: '#resultado-extra', contiene: '2500 mg/kg' }]),

  // Normalidad
  CALC('calculadora-normalidad', 'H₂SO₄ 0,1 M → 0,2 N y peso equivalente',
    [select('#reactivo', 'h2so4'), select('#modo', 'convertir'), fill('#conc', '0,1'), select('#unidad-conc', 'M'), click()],
    [{ sel: RV, contiene: '0,20000 eq/L' }, { sel: '#resultado-extra', contiene: '49,036 g/eq' }]),
  CALC('calculadora-normalidad', 'Na₂CO₃ 0,1 N en 250 mL',
    [select('#reactivo', 'na2co3'), select('#modo', 'preparar'), fill('#n-deseada', '0,1'), fill('#v-prep', 250), click()],
    [{ sel: RV, contiene: '1,3249 g' }]),
  CALC('calculadora-normalidad', 'KMnO₄ 0,1 N en 1 L',
    [select('#reactivo', 'kmno4'), select('#modo', 'preparar'), fill('#n-deseada', '0,1'), fill('#v-prep', 1), select('#unidad-v', 'L'), click()],
    [{ sel: RV, contiene: '3,1606 g' }]),
  CALC('calculadora-normalidad', 'Factor de equivalencia vacío: error',
    [select('#reactivo', 'otro'), fill('#masa-molar', 100), fill('#conc', '0,1'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),

  // Factor de corrección
  CALC('factor-correccion-estandarizacion', 'NaOH con KHP, una réplica',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0,1'), fill('#pureza-patron', '99,95'), fill('#rep-m-1', '0,5105'), fill('#rep-v-1', '24,85'), click()],
    [{ sel: RV, contiene: 'f = 1,0054' }]),
  CALC('factor-correccion-estandarizacion', 'NaOH con KHP, tres réplicas (media y CV)',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0,1'), fill('#pureza-patron', '99,95'),
     fill('#rep-m-1', '0,5105'), fill('#rep-v-1', '24,85'), fill('#rep-m-2', '0,5022'), fill('#rep-v-2', '24,42'),
     fill('#rep-m-3', '0,5187'), fill('#rep-v-3', '25,27'), click()],
    [{ sel: RV, contiene: 'f = 1,0055' }, { sel: '#resultado-extra', contiene: '0,0947 %' }]),
  CALC('factor-correccion-estandarizacion', 'Tiosulfato con KIO₃ (r = 6)',
    [select('#par', 'tio-kio3'), fill('#c-nominal', '0,1'), fill('#rep-m-1', '0,1427'), fill('#rep-v-1', '40,00'), click()],
    [{ sel: RV, contiene: 'f = 1,0003' }]),
  CALC('factor-correccion-estandarizacion', 'Volumen menor que el blanco: error',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0,1'), fill('#v-blanco', 5), fill('#rep-m-1', '0,5'), fill('#rep-v-1', 4), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),

  // Casos de la auditoría de las herramientas nuevas (2026-11-05)
  CALC('calculadora-karl-fischer', 'Blanco volumétrico inválido: error',
    [select('#modo', 'volumetrico'), fill('#vol-factor', '4,998'), fill('#vol-v', '2,35'), fill('#vol-blanco', '1,2,3'), fill('#vol-masa', 1), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('calculadora-karl-fischer', 'Blanco coulométrico inválido: error',
    [select('#modo', 'coulometrico'), fill('#cou-ug', 1250), fill('#cou-blanco', '1.000,5'), fill('#cou-masa', '0,5'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('calculadora-karl-fischer', 'Tartrato, 3 réplicas: media y CV',
    [select('#modo', 'factor'), select('#patron', 'tartrato'), fill('#rep-m-1', '152,3'), fill('#rep-v-1', '4,78'), fill('#rep-m-2', '148,9'), fill('#rep-v-2', '4,66'), fill('#rep-m-3', '155,0'), fill('#rep-v-3', '4,86'), click()],
    [{ sel: RV, contiene: 'F = 4,9959 mg/mL' }, { sel: '#resultado-extra', contiene: '0,145 %' }]),
  CALC('calculadora-karl-fischer', 'Factor con CV > 1 %: aviso',
    [select('#modo', 'factor'), select('#patron', 'agua'), fill('#rep-m-1', '20,0'), fill('#rep-v-1', '4,00'), fill('#rep-m-2', '20,0'), fill('#rep-v-2', '4,20'), click()],
    [{ sel: RV, contiene: 'F = 4,8810 mg/mL' }, { sel: '#resultado-extra', contiene: 'supera el 1 %' }]),
  CALC('calculadora-karl-fischer', 'Estándar líquido 10 mg/g',
    [select('#modo', 'factor'), select('#patron', 'estandar'), fill('#contenido', '10,0'), fill('#rep-m-1', 1500), fill('#rep-v-1', '3,05'), click()],
    [{ sel: RV, contiene: 'F = 4,9180 mg/mL' }]),
  CALC('calculadora-karl-fischer', 'Volumétrico con blanco',
    [select('#modo', 'volumetrico'), fill('#vol-factor', '5,012'), fill('#vol-v', '3,48'), fill('#vol-blanco', '0,06'), fill('#vol-masa', '0,2513'), click()],
    [{ sel: RV, contiene: '6,821 %' }, { sel: '#resultado-extra', contiene: '68 209 mg/kg' }, { sel: '#resultado-formula', contiene: '(3,48 − 0,06) mL' }]),
  CALC('calculadora-karl-fischer', 'Coulométrico trazas: notación científica y aviso',
    [select('#modo', 'coulometrico'), fill('#cou-ug', '8,5'), fill('#cou-blanco', '1,2'), fill('#cou-masa', 2), click()],
    [{ sel: RV, contiene: '3,650 × 10⁻⁴ %' }, { sel: '#resultado-extra', contiene: 'Menos de 10 µg' }]),
  CALC('calculadora-karl-fischer', 'Coulométrico > 100 %: aviso',
    [select('#modo', 'coulometrico'), fill('#cou-ug', 5000), fill('#cou-masa', '0,001'), click()],
    [{ sel: '#resultado-extra', contiene: 'supera el 100 %' }]),
  CALC('calculadora-normalidad', 'f no entero: aviso y coma decimal en la fórmula',
    [select('#reactivo', 'otro'), fill('#masa-molar', 100), fill('#feq', '2,5'), fill('#conc', 1), select('#unidad-conc', 'M'), click()],
    [{ sel: RV, contiene: '2,5000 eq/L' }, { sel: '#resultado-extra', contiene: 'suele ser un entero' }, { sel: '#resultado-formula', no: '2.5' }]),
  CALC('calculadora-normalidad', 'KMnO₄ 0,1 N → 0,02 M',
    [select('#reactivo', 'kmno4'), fill('#conc', '0,1'), select('#unidad-conc', 'N'), click()],
    [{ sel: RV, contiene: '0,020000 mol/L' }, { sel: '#resultado-extra', contiene: '31,606 g/eq' }]),
  CALC('calculadora-normalidad', 'Masa muy chica en µg',
    [select('#reactivo', 'kmno4'), select('#modo', 'preparar'), fill('#n-deseada', '0,00001'), fill('#v-prep', 10), click()],
    [{ sel: RV, contiene: '3,1606 µg' }]),
  CALC('calculadora-normalidad', 'Masa muy grande en kg',
    [select('#reactivo', 'agno3'), select('#modo', 'preparar'), fill('#n-deseada', 5), fill('#v-prep', 1000), select('#unidad-v', 'L'), click()],
    [{ sel: RV, contiene: '849,37 kg' }]),
  CALC('calculadora-normalidad', 'NaOH con pureza 98 %: masa y aviso de estandarizar',
    [select('#reactivo', 'naoh'), select('#modo', 'preparar'), fill('#n-deseada', '0,1'), fill('#v-prep', 500), fill('#pureza', 98), click()],
    [{ sel: RV, contiene: '2,0407 g' }, { sel: '#resultado-extra', contiene: 'estandarízala' }]),
  CALC('calculadora-normalidad', 'H₂SO₄: aviso de líquido concentrado con M = N / f',
    [select('#reactivo', 'h2so4'), select('#modo', 'preparar'), fill('#n-deseada', 1), fill('#v-prep', 1), select('#unidad-v', 'L'), click()],
    [{ sel: RV, contiene: '49,036 g' }, { sel: '#resultado-extra', contiene: '0,5000 mol/L' }]),
  CALC('calculadora-normalidad', 'Ca(OH)₂ 0,1 N: aviso de solubilidad',
    [select('#reactivo', 'caoh2'), select('#modo', 'preparar'), fill('#n-deseada', '0,1'), fill('#v-prep', 1), select('#unidad-v', 'L'), click()],
    [{ sel: '#resultado-extra', contiene: 'Supera la solubilidad' }]),
  CALC('calculadora-normalidad', 'I₂: aviso de KI',
    [select('#reactivo', 'iodo'), select('#modo', 'preparar'), fill('#n-deseada', '0,1'), fill('#v-prep', 1), select('#unidad-v', 'L'), click()],
    [{ sel: '#resultado-extra', contiene: 'KI' }]),
  CALC('calculadora-normalidad', 'Volumen «1.000,5»: error',
    [select('#modo', 'preparar'), fill('#n-deseada', '0,1'), fill('#v-prep', '1.000,5'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('calculadora-normalidad', 'Pureza 120 %: error',
    [select('#modo', 'preparar'), fill('#n-deseada', '0,1'), fill('#v-prep', 100), fill('#pureza', 120), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('calculadora-normalidad', 'Concentración 1e400: error',
    [fill('#conc', '1e400'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('factor-correccion-estandarizacion', 'HCl con Na₂CO₃ (r = 2)',
    [select('#par', 'hcl-na2co3'), fill('#c-nominal', '0,1'), fill('#pureza-patron', '99,95'), fill('#rep-m-1', '0,2120'), fill('#rep-v-1', '39,80'), click()],
    [{ sel: RV, contiene: 'f = 1,0046' }]),
  CALC('factor-correccion-estandarizacion', 'HCl con bórax (r = 2)',
    [select('#par', 'hcl-borax'), fill('#c-nominal', '0,1'), fill('#rep-m-1', '0,3814'), fill('#rep-v-1', '19,95'), click()],
    [{ sel: RV, contiene: 'f = 1,0026' }]),
  CALC('factor-correccion-estandarizacion', 'Tiosulfato con K₂Cr₂O₇ (r = 6)',
    [select('#par', 'tio-k2cr2o7'), fill('#c-nominal', '0,1'), fill('#rep-m-1', '0,0490'), fill('#rep-v-1', '10,05'), click()],
    [{ sel: RV, contiene: 'f = 0,99441' }]),
  CALC('factor-correccion-estandarizacion', 'KMnO₄ con oxalato (r = 0,4) y blanco',
    [select('#par', 'kmno4-oxalato'), fill('#c-nominal', '0,02'), fill('#v-blanco', '0,03'), fill('#rep-m-1', '0,1675'), fill('#rep-v-1', '25,00'), click()],
    [{ sel: RV, contiene: 'f = 1,0012' }, { sel: '#resultado-extra', contiene: '0,020024 mol/L' }]),
  CALC('factor-correccion-estandarizacion', 'Concentración muy chica en notación × 10ⁿ',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0,00001'), fill('#rep-m-1', '0,0001'), fill('#rep-v-1', 12), click()],
    [{ sel: '#resultado-extra', contiene: '4,0805 × 10⁻⁵ mol/L' }]),
  CALC('factor-correccion-estandarizacion', 'Tres réplicas: desvío estándar',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0,1'), fill('#pureza-patron', '99,95'),
     fill('#rep-m-1', '0,5105'), fill('#rep-v-1', '24,85'), fill('#rep-m-2', '0,5022'), fill('#rep-v-2', '24,42'),
     fill('#rep-m-3', '0,5187'), fill('#rep-v-3', '25,27'), click()],
    [{ sel: '#resultado-extra', contiene: '9,52 × 10⁻⁴' }]),
  CALC('factor-correccion-estandarizacion', 'CV alto: aviso',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0,1'), fill('#rep-m-1', '0,5105'), fill('#rep-v-1', '24,85'), fill('#rep-m-2', '0,5105'), fill('#rep-v-2', '25,30'), click()],
    [{ sel: '#resultado-extra', contiene: 'supera 0,2 %' }]),
  CALC('factor-correccion-estandarizacion', 'Masa «1,2,3»: error',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0,1'), fill('#rep-m-1', '1,2,3'), fill('#rep-v-1', '24,85'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('factor-correccion-estandarizacion', 'Blanco «1,2,3»: error',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0,1'), fill('#v-blanco', '1,2,3'), fill('#rep-m-1', '0,5105'), fill('#rep-v-1', '24,85'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('factor-correccion-estandarizacion', 'Concentración nominal 1e999: error',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '1e999'), fill('#rep-m-1', '0,5105'), fill('#rep-v-1', '24,85'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),

  // pH (revisada en octubre; caso de regresión)
  CALC('calculadora-ph', 'Ácido acético 0,1 M → pH 2,88',
    [select('#tipo-sustancia', 'acido-debil'), fill('#concentracion', '0,1'), fill('#ka', '1,8e-5'), click()],
    [{ sel: RV, contiene: '2,875' }]),
  CALC('en/tools/ph-calculator', 'Acetic acid 0.1 M → pH 2.88 (EN)',
    [select('#tipo-sustancia', 'acido-debil'), fill('#concentracion', '0.1'), fill('#ka', '1.8e-5'), click()],
    [{ sel: RV, contiene: '2.875' }, { sel: '#resultado-formula', contiene: 'dissociation' }]),
  CALC('en/tools/ph-calculator', '0.0100 M NaOH → pH 12.00 (EN)',
    [select('#tipo-sustancia', 'base-fuerte'), fill('#concentracion', '0.0100'), click()],
    [{ sel: RV, contiene: 'pH = 12.0000' }, { sel: '#resultado-etiqueta', contiene: 'strong base' }]),
  CALC('en/tools/ph-calculator', 'Concentración 0: error (EN)',
    [select('#tipo-sustancia', 'acido-fuerte'), fill('#concentracion', 0), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'greater than zero' }]),
  // Curva de calibración (ES/EN). Sin #resultado-valor: lo esperado va en los ids reales.
  ...(() => {
    const X = [0, 1, 2, 3, 4, 5], Y = ['0.002', '0.101', '0.205', '0.298', '0.402', '0.499'];
    const puntos = (coma) => X.flatMap((x, i) => [fill('#input-x', x), fill('#input-y', coma ? Y[i].replace('.', ',') : Y[i]), click('#btn-agregar')]);
    return [
      CALC('curva-calibracion', 'Seis puntos: recta, R², Se, LOD/LOQ e interpolación',
        [...puntos(true), click(), fill('#senal-desconocida', '0,25'), click('#btn-interpolar')],
        [{ sel: '#res-ecuacion', contiene: 'y = 0,099457x + 0,002524' }, { sel: '#res-r2', contiene: '0,999852' },
         { sel: '#res-r', contiene: '0,999926' }, { sel: '#res-se', contiene: '0,002534' },
         { sel: '#res-lod', contiene: '0,08406' }, { sel: '#res-loq', contiene: '0,2547' },
         { sel: '#interp-concentracion', contiene: '2,488270' }]),
      CALC('curva-calibracion', 'Punto «1,2,3»: no se agrega',
        [fill('#input-x', '1,2,3'), fill('#input-y', '0,1'), click('#btn-agregar')],
        [{ sel: '#tabla-puntos', contiene: 'Todavía no hay puntos ingresados' }, { sel: '#input-x', aria: ['aria-invalid', 'true'] }]),
      CALC('en/tools/calibration-curve-calculator', 'Seis puntos (EN): recta, R², LOD e interpolación',
        [...puntos(false), click(), fill('#senal-desconocida', '0.25'), click('#btn-interpolar')],
        [{ sel: '#res-ecuacion', contiene: 'y = 0.099457x + 0.002524' }, { sel: '#res-r2', contiene: '0.999852' },
         { sel: '#res-se', contiene: '0.002534' }, { sel: '#res-lod', contiene: '0.08406' }, { sel: '#res-loq', contiene: '0.2547' },
         { sel: '#interp-concentracion', contiene: '2.488270' }]),
      CALC('en/tools/calibration-curve-calculator', 'Dos puntos (EN): no calcula la curva',
        [fill('#input-x', 0), fill('#input-y', '0.002'), click('#btn-agregar'), fill('#input-x', 1), fill('#input-y', '0.101'), click('#btn-agregar'), click()],
        [{ sel: '#res-ecuacion', contiene: '—' }, { sel: '#tabla-puntos', contiene: '0.101' }]),
    ];
  })(),

  // LOD y LOQ (ES/EN)
  CALC('lod-loq', 'Método del blanco: 10 lecturas con coma decimal',
    [select('#metodo', 'blanco'), fill('#lecturas-blanco', '0,0021\n0,0019\n0,0023\n0,0018\n0,0022\n0,0020\n0,0024\n0,0019\n0,0021\n0,0020'), click()],
    [{ sel: '#valor-lod', contiene: '0,002637 mg/L' }, { sel: '#valor-loq', contiene: '0,003959 mg/L' }]),
  CALC('lod-loq', 'Curva (ICH Q2): LOD = 3,3·Se/m y LOQ = 10·Se/m',
    [select('#metodo', 'curva'), select('#unidad-resultado', 'µg/L'), fill('#pendiente', '0,04523'), fill('#se-regresion', '0,00124'), click()],
    [{ sel: '#valor-lod', contiene: '0,090471 µg/L' }, { sel: '#valor-loq', contiene: '0,274154 µg/L' }]),
  CALC('lod-loq', 'Menos de 5 lecturas del blanco: error',
    [select('#metodo', 'blanco'), fill('#lecturas-blanco', '0,0021; 0,0019; 0,0023'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: '#valor-lod', contiene: 'ingresaste 3' }]),
  CALC('lod-loq', 'Pendiente «1,2,3»: error',
    [select('#metodo', 'curva'), fill('#pendiente', '1,2,3'), fill('#se-regresion', '0,00124'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: '#pendiente', aria: ['aria-invalid', 'true'] }]),
  CALC('en/tools/lod-loq-calculator', 'Método del blanco (EN): lecturas con punto decimal',
    [select('#metodo', 'blanco'), fill('#lecturas-blanco', '0.0021, 0.0019, 0.0023, 0.0018, 0.0022, 0.0020, 0.0024, 0.0019, 0.0021, 0.0020'), click()],
    [{ sel: '#valor-lod', contiene: '0.002637 mg/L' }, { sel: '#valor-loq', contiene: '0.003959 mg/L' }]),
  CALC('en/tools/lod-loq-calculator', 'Señal/ruido (EN): LOD = 3·h/m',
    [select('#metodo', 'sn'), fill('#ruido', '0.0015'), fill('#pendiente-sn', '0.04523'), click()],
    [{ sel: '#valor-lod', contiene: '0.099491 mg/L' }, { sel: '#valor-loq', contiene: '0.331638 mg/L' }]),
  CALC('en/tools/lod-loq-calculator', 'Se negativo (EN): error',
    [select('#metodo', 'curva'), fill('#pendiente', '0.04523'), fill('#se-regresion', '-0.001'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: '#valor-lod', contiene: 'standard error of the regression' }]),

  // Incertidumbre de medición (ES/EN)
  CALC('incertidumbre', 'Tipo A (6 lecturas) + Tipo B rectangular ±0,01, k = 2',
    [select('#tipo-componente', 'A'), fill('#lecturas-tipo-a', '10,23; 10,25; 10,22; 10,24; 10,26; 10,23'), click('#btn-agregar-componente'),
     select('#tipo-componente', 'B'), fill('#semirango', '0,01'), select('#distribucion', 'rectangular'), click('#btn-agregar-componente'),
     select('#factor-cobertura', '2'), click()],
    [{ sel: '#res-uc', contiene: '0,008333' }, { sel: '#res-u', contiene: '0,016667' }, { sel: '#res-nivel', contiene: '~95%' },
     { sel: '#tabla-desglose', contiene: '52,0%' }, { sel: '#tabla-desglose', contiene: '0,005774' }]),
  CALC('incertidumbre', 'Semirango 0: la componente no se agrega',
    [select('#tipo-componente', 'B'), fill('#semirango', 0), click('#btn-agregar-componente')],
    [{ sel: '#lista-componentes', contiene: 'Todavía no hay componentes agregados' }]),
  CALC('incertidumbre', 'Coeficiente de sensibilidad 0: error, no se usa 1 en silencio',
    [select('#tipo-componente', 'B'), fill('#semirango', '0,01'), fill('#coef-sensibilidad', 0), click('#btn-agregar-componente')],
    [{ sel: '#lista-componentes', contiene: 'Todavía no hay componentes agregados' }]),
  CALC('en/tools/measurement-uncertainty-calculator', 'Tipo A + Tipo B (EN), k = 3',
    [select('#tipo-componente', 'A'), fill('#lecturas-tipo-a', '10.23, 10.25, 10.22, 10.24, 10.26, 10.23'), click('#btn-agregar-componente'),
     select('#tipo-componente', 'B'), fill('#semirango', '0.01'), select('#distribucion', 'rectangular'), click('#btn-agregar-componente'),
     select('#factor-cobertura', '3'), click()],
    [{ sel: '#res-uc', contiene: '0.008333' }, { sel: '#res-u', contiene: '0.025000' }, { sel: '#res-nivel', contiene: '~99.7%' },
     { sel: '#tabla-desglose', contiene: '48.0%' }]),
  CALC('en/tools/measurement-uncertainty-calculator', 'Una sola lectura Tipo A (EN): no se agrega',
    [select('#tipo-componente', 'A'), fill('#lecturas-tipo-a', '10.23'), click('#btn-agregar-componente'), click()],
    [{ sel: '#lista-componentes', contiene: 'No components added yet' }, { sel: '#res-uc', contiene: '—' }]),
  // Dilución desde reactivo comercial (ES/EN). El resultado está en #res-volumen.
  CALC('diluciones-reactivo-comercial', 'HCl 37 %, ρ 1,19: 1 M × 1 L → 82,81 mL',
    [fill('#densidad', '1,19'), fill('#pureza', 37), fill('#masa-molar', '36,46'), fill('#c-final', 1), fill('#v-final', 1000), click()],
    [{ sel: '#res-volumen', contiene: '82,81 mL' }, { sel: '#res-stock-mol', contiene: '12,0762 mol/L' },
     { sel: '#res-stock-g', contiene: '440,30 g/L' }, { sel: '#res-formula', contiene: '(1,0000 mol/L × 1000,0 mL) / 12,0762 mol/L' },
     { sel: '#lista-pasos', contiene: 'mide 82,81 mL' }]),
  CALC('diluciones-reactivo-comercial', 'H₂SO₄ 96 %, ρ 1,84: 0,5 M × 250 mL → 6,941 mL',
    [fill('#densidad', '1,84'), fill('#pureza', 96), fill('#masa-molar', '98,08'), fill('#c-final', '0,5'), fill('#v-final', 250), click()],
    [{ sel: '#res-volumen', contiene: '6,941 mL' }, { sel: '#res-stock-mol', contiene: '18,0098 mol/L' },
     { sel: '#alerta-seguridad', clase: 'visible' }]),
  CALC('diluciones-reactivo-comercial', 'C deseada > C del reactivo: error',
    [fill('#densidad', '1,84'), fill('#pureza', 96), fill('#masa-molar', '98,08'), fill('#c-final', 20), fill('#v-final', 100), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: '#res-volumen', contiene: '18,0098 mol/L' }]),
  CALC('diluciones-reactivo-comercial', 'Pureza 120 %: error',
    [fill('#densidad', '1,19'), fill('#pureza', 120), fill('#masa-molar', '36,46'), fill('#c-final', 1), fill('#v-final', 1000), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
  CALC('en/tools/concentrated-acid-dilution-calculator', 'HCl 37 %, ρ 1.19: 1 M × 1 L → 82.81 mL (EN)',
    [fill('#densidad', '1.19'), fill('#pureza', 37), fill('#masa-molar', '36.46'), fill('#c-final', 1), fill('#v-final', 1000), click()],
    [{ sel: '#res-volumen', contiene: '82.81 mL' }, { sel: '#res-stock-mol', contiene: '12.0762 mol/L' },
     { sel: '#res-stock-g', contiene: '440.30 g/L' }, { sel: '#lista-pasos', contiene: 'measure 82.81 mL' }]),
  CALC('en/tools/concentrated-acid-dilution-calculator', 'Preset HCl 37 %: 1 M × 1 L → 82.81 mL (EN)',
    [select('#reactivo', 'hcl-37'), fill('#c-final', 1), fill('#v-final', 1000), click()],
    [{ sel: '#conc-frasco', contiene: '12.08 mol/L' }, { sel: '#res-volumen', contiene: '82.81 mL' }]),
  CALC('en/tools/concentrated-acid-dilution-calculator', 'Preset HNO₃ 70 %: 0.5 M × 500 mL → 15.96 mL (EN)',
    [select('#reactivo', 'hno3-70'), fill('#c-final', '0.5'), fill('#v-final', 500), click()],
    [{ sel: '#conc-frasco', contiene: '15.66 mol/L' }, { sel: '#res-volumen', contiene: '15.96 mL' }]),
  CALC('en/tools/concentrated-acid-dilution-calculator', 'Preset glacial acetic acid: safety alert visible (EN)',
    [select('#reactivo', 'acetic-998'), fill('#c-final', 1), fill('#v-final', 1000), click()],
    [{ sel: '#res-volumen', contiene: '57.31 mL' }, { sel: '#alerta-seguridad', clase: 'visible' }]),
  CALC('en/tools/concentrated-acid-dilution-calculator', 'Label values edited after the preset are used (EN)',
    [select('#reactivo', 'h2so4-96'), fill('#pureza', 98), fill('#c-final', 1), fill('#v-final', 1000), click()],
    [{ sel: '#conc-frasco', contiene: '18.38 mol/L' }, { sel: '#res-volumen', contiene: '54.39 mL' }]),
  CALC('en/tools/concentrated-acid-dilution-calculator', 'C deseada > C del reactivo: error en inglés (EN)',
    [fill('#densidad', '1.84'), fill('#pureza', 96), fill('#masa-molar', '98.08'), fill('#c-final', 20), fill('#v-final', 100), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: '#res-volumen', contiene: 'stock reagent (18.0098 mol/L)' }]),

  // Estadística de laboratorio: Dixon Q (n ≤ 10) y Grubbs (n > 10) (ES/EN).
  // Los errores salen por alert(): se comprueba que no aparezcan resultados.
  CALC('estadistica-laboratorio', 'Ejemplo con outlier: Dixon Q = 0,8571 > 0,466',
    [click('#btn-ejemplo-outlier'), click()],
    [{ sel: '#outlier-bloque', clase: 'warn' }, { sel: '#outlier-bloque', contiene: 'el valor 5,87 es un posible outlier' },
     { sel: '#outlier-bloque', contiene: 'Q-stat = 0,8571 > Q-crit = 0,466' }, { sel: '#stats-grid', contiene: '5,46' },
     { sel: '#stats-grid', contiene: '2,668 %' }]),
  CALC('estadistica-laboratorio', 'Ejemplo sin outlier: Q = 0,1429 ≤ 0,466',
    [click('#btn-ejemplo-normal'), click()],
    [{ sel: '#outlier-bloque', clase: 'ok' }, { sel: '#outlier-bloque', contiene: 'Q-stat = 0,1429 ≤ Q-crit = 0,466' },
     { sel: '#stats-grid', contiene: '5,415' }]),
  CALC('estadistica-laboratorio', 'Grubbs con n = 12 y coma decimal: G = 2,9312 > 2,412',
    [fill('#datos', '10,1\n10,3\n9,9\n10,0\n10,2\n10,1\n9,8\n10,0\n10,2\n10,1\n11,2\n10,0'), click()],
    [{ sel: '#outlier-bloque', clase: 'warn' }, { sel: '#outlier-bloque', contiene: 'el valor 11,2 es un posible outlier' },
     { sel: '#outlier-bloque', contiene: 'G-stat = 2,9312 > G-crit = 2,412' }, { sel: '#stats-grid', contiene: '10,158' },
     { sel: '#stats-grid', contiene: '0,35537' }, { sel: '#stats-grid', contiene: '3,498 %' }]),
  CALC('estadistica-laboratorio', 'Menos de 3 valores: no calcula',
    [fill('#datos', '5,42\n5,38'), click()],
    [{ sel: '#seccion-resultados:not(.visible)', clase: 'seccion-resultados' }, { sel: '#stats-grid', no: '5,4' }]),
  CALC('en/tools/grubbs-dixon-outlier-test', 'Grubbs con n = 12: G = 2.9312 > 2.412 (EN)',
    [fill('#datos', '10.1, 10.3, 9.9, 10.0, 10.2, 10.1, 9.8, 10.0, 10.2, 10.1, 11.2, 10.0'), click()],
    [{ sel: '#outlier-bloque', clase: 'warn' }, { sel: '#outlier-bloque', contiene: "Grubbs' test (α = 0.05): the value 11.2 is a possible outlier" },
     { sel: '#outlier-bloque', contiene: 'G-stat = 2.9312 > G-crit = 2.412' }, { sel: '#stats-grid', contiene: '10.158' },
     { sel: '#stats-grid', contiene: '3.498 %' }]),
  CALC('en/tools/grubbs-dixon-outlier-test', 'Ejemplo con outlier: Dixon Q = 0.8571 (EN)',
    [click('#btn-ejemplo-outlier'), click()],
    [{ sel: '#outlier-bloque', contiene: "Dixon's Q test (α = 0.05): the value 5.87 is a possible outlier" },
     { sel: '#outlier-bloque', contiene: 'Q-stat = 0.8571 > Q-crit = 0.466' }, { sel: '#stats-grid', contiene: '2.668 %' }]),
  CALC('en/tools/grubbs-dixon-outlier-test', 'Menos de 3 valores: no calcula (EN)',
    [fill('#datos', '5.42, 5.38'), click()],
    [{ sel: '#seccion-resultados:not(.visible)', clase: 'seccion-resultados' }]),

  // % Recuperación y error sistemático (ES/EN). Filas creadas por JS: #fila-N.
  CALC('recuperacion-error', 'Tres pares: media 99,20 %, s 2,706, CV 2,73 %, bias −0,80',
    [fill('#fila-1 td:nth-child(3) input', 5), fill('#fila-1 td:nth-child(4) input', '4,83'),
     fill('#fila-2 td:nth-child(3) input', 5), fill('#fila-2 td:nth-child(4) input', '4,95'),
     fill('#fila-3 td:nth-child(3) input', 5), fill('#fila-3 td:nth-child(4) input', '5,10'), click()],
    [{ sel: '#rec-1', contiene: '96,60 %' }, { sel: '#eabs-1', contiene: '-0,1700' }, { sel: '#erel-1', contiene: '-3,40 %' },
     { sel: '#resumen-grid', contiene: '99,20' }, { sel: '#resumen-grid', contiene: '2,706' }, { sel: '#resumen-grid', contiene: '2,73' },
     { sel: '#resumen-grid', contiene: '-0,80' }, { sel: '#evaluacion', clase: 'ok' }, { sel: '#evaluacion', contiene: 'cumple los criterios' }]),
  CALC('recuperacion-error', 'Recuperación 75 %: fuera de rango (sesgo)',
    [fill('#fila-1 td:nth-child(3) input', 10), fill('#fila-1 td:nth-child(4) input', '7,5'),
     fill('#fila-2 td:nth-child(3) input', 10), fill('#fila-2 td:nth-child(4) input', '7,6'),
     fill('#fila-3 td:nth-child(3) input', 10), fill('#fila-3 td:nth-child(4) input', '7,4'), click()],
    [{ sel: '#evaluacion', clase: 'warn' }, { sel: '#evaluacion', contiene: 'recuperación media (75,00 %) está fuera del rango 80–120 %' },
     { sel: '#resumen-grid', contiene: '-25,00' }]),
  CALC('recuperacion-error', 'Límite inferior 0 se respeta (antes volvía a 80)',
    [fill('#lim-inf', 0), fill('#fila-1 td:nth-child(3) input', 10), fill('#fila-1 td:nth-child(4) input', '7,5'),
     fill('#fila-2 td:nth-child(3) input', 10), fill('#fila-2 td:nth-child(4) input', '7,6'),
     fill('#fila-3 td:nth-child(3) input', 10), fill('#fila-3 td:nth-child(4) input', '7,4'), click()],
    [{ sel: '#evaluacion', clase: 'ok' }]),
  CALC('recuperacion-error', 'Un solo par: no calcula el resumen',
    [fill('#fila-1 td:nth-child(3) input', 5), fill('#fila-1 td:nth-child(4) input', '4,83'), click()],
    [{ sel: '#seccion-resultados:not(.visible)', clase: 'seccion-resultados' }, { sel: '#rec-1', contiene: '96,60 %' }]),
  CALC('en/tools/recovery-bias-calculator', 'Tres pares: mean 99.20 %, CV 2.73 %, bias −0.80 (EN)',
    [fill('#fila-1 td:nth-child(3) input', 5), fill('#fila-1 td:nth-child(4) input', '4.83'),
     fill('#fila-2 td:nth-child(3) input', 5), fill('#fila-2 td:nth-child(4) input', '4.95'),
     fill('#fila-3 td:nth-child(3) input', 5), fill('#fila-3 td:nth-child(4) input', '5.10'), click()],
    [{ sel: '#rec-1', contiene: '96.60 %' }, { sel: '#erel-1', contiene: '-3.40 %' },
     { sel: '#resumen-grid', contiene: '99.20' }, { sel: '#resumen-grid', contiene: '2.706' }, { sel: '#resumen-grid', contiene: '-0.80' },
     { sel: '#evaluacion', contiene: 'meets the acceptance criteria' }]),
  CALC('en/tools/recovery-bias-calculator', 'Recuperación 75 %: fuera de rango (EN)',
    [fill('#fila-1 td:nth-child(3) input', 10), fill('#fila-1 td:nth-child(4) input', '7.5'),
     fill('#fila-2 td:nth-child(3) input', 10), fill('#fila-2 td:nth-child(4) input', '7.6'),
     fill('#fila-3 td:nth-child(3) input', 10), fill('#fila-3 td:nth-child(4) input', '7.4'), click()],
    [{ sel: '#evaluacion', clase: 'warn' }, { sel: '#evaluacion', contiene: 'mean recovery (75.00 %) is outside the 80–120 % range' }]),
  // Karl Fischer (EN)
  CALC('en/tools/karl-fischer-calculator', 'Titer with pure water (EN)',
    [select('#modo', 'factor'), select('#patron', 'agua'), fill('#rep-m-1', '15.2'), fill('#rep-v-1', '3.12'), click()],
    [{ sel: RV, contiene: 'F = 4.8718 mg/mL' }, { sel: '#resultado-etiqueta', contiene: 'Reagent titer (pure water)' }]),
  CALC('en/tools/karl-fischer-calculator', 'Titer with sodium tartrate (EN)',
    [select('#modo', 'factor'), select('#patron', 'tartrato'), fill('#rep-m-1', '150.0'), fill('#rep-v-1', '4.70'), click()],
    [{ sel: RV, contiene: 'F = 4.9978 mg/mL' }, { sel: '#resultado-formula', contiene: '× 0.1566 / V' }]),
  CALC('en/tools/karl-fischer-calculator', 'Incomplete replicate (EN): error',
    [select('#modo', 'factor'), fill('#rep-m-1', '15.2'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Replicate 1: enter both the mass and the volume' }]),
  CALC('en/tools/karl-fischer-calculator', 'Volumetric % water (EN)',
    [select('#modo', 'volumetrico'), fill('#vol-factor', '4.998'), fill('#vol-v', '2.35'), fill('#vol-masa', 1), click()],
    [{ sel: RV, contiene: '1.175 %' }, { sel: '#resultado-extra', contiene: '11,745 mg/kg' }]),
  CALC('en/tools/karl-fischer-calculator', 'Coulometric % water (EN)',
    [select('#modo', 'coulometrico'), fill('#cou-ug', 1250), fill('#cou-masa', '0.5'), click()],
    [{ sel: RV, contiene: '0.2500 %' }, { sel: '#resultado-extra', contiene: '2500 mg/kg' }]),
  CALC('en/tools/karl-fischer-calculator', 'Negative volumetric blank (EN): error',
    [select('#modo', 'volumetrico'), fill('#vol-factor', '4.998'), fill('#vol-v', '2.35'), fill('#vol-blanco', '-0.05'), fill('#vol-masa', 1), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'The blank is not a valid number' }]),
  CALC('en/tools/karl-fischer-calculator', 'Negative coulometric blank (EN): error',
    [select('#modo', 'coulometrico'), fill('#cou-ug', 1250), fill('#cou-blanco', '-5'), fill('#cou-masa', '0.5'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'The blank is not a valid number' }]),
  CALC('en/tools/karl-fischer-calculator', 'Tartrate, 3 replicates: mean and CV (EN)',
    [select('#modo', 'factor'), select('#patron', 'tartrato'), fill('#rep-m-1', '152.3'), fill('#rep-v-1', '4.78'), fill('#rep-m-2', '148.9'), fill('#rep-v-2', '4.66'), fill('#rep-m-3', '155.0'), fill('#rep-v-3', '4.86'), click()],
    [{ sel: RV, contiene: 'F = 4.9959 mg/mL' }, { sel: '#resultado-extra', contiene: '0.145 %' }, { sel: '#resultado-etiqueta', contiene: 'mean of 3 replicates' }]),
  CALC('en/tools/karl-fischer-calculator', 'Titer with CV > 1 % (EN): warning',
    [select('#modo', 'factor'), select('#patron', 'agua'), fill('#rep-m-1', '20.0'), fill('#rep-v-1', '4.00'), fill('#rep-m-2', '20.0'), fill('#rep-v-2', '4.20'), click()],
    [{ sel: RV, contiene: 'F = 4.8810 mg/mL' }, { sel: '#resultado-extra', contiene: 'is above 1 %' }]),
  CALC('en/tools/karl-fischer-calculator', 'Liquid standard 10 mg/g (EN)',
    [select('#modo', 'factor'), select('#patron', 'estandar'), fill('#contenido', '10.0'), fill('#rep-m-1', 1500), fill('#rep-v-1', '3.05'), click()],
    [{ sel: RV, contiene: 'F = 4.9180 mg/mL' }]),
  CALC('en/tools/karl-fischer-calculator', 'Volumetric with blank (EN)',
    [select('#modo', 'volumetrico'), fill('#vol-factor', '5.012'), fill('#vol-v', '3.48'), fill('#vol-blanco', '0.06'), fill('#vol-masa', '0.2513'), click()],
    [{ sel: RV, contiene: '6.821 %' }, { sel: '#resultado-extra', contiene: '68,209 mg/kg' }, { sel: '#resultado-formula', contiene: '(3.48 − 0.06) mL' }]),
  CALC('en/tools/karl-fischer-calculator', 'Coulometric trace water: scientific notation and warning (EN)',
    [select('#modo', 'coulometrico'), fill('#cou-ug', '8.5'), fill('#cou-blanco', '1.2'), fill('#cou-masa', 2), click()],
    [{ sel: RV, contiene: '3.650 × 10⁻⁴ %' }, { sel: '#resultado-extra', contiene: 'Less than 10 µg' }]),
  CALC('en/tools/karl-fischer-calculator', 'Coulometric > 100 % (EN): warning',
    [select('#modo', 'coulometrico'), fill('#cou-ug', 5000), fill('#cou-masa', '0.001'), click()],
    [{ sel: '#resultado-extra', contiene: 'is above 100 %' }]),
  // Factor de estandarización (EN)
  CALC('en/tools/titrant-standardization-calculator', 'NaOH con KHP, una réplica (EN)',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0.1'), fill('#pureza-patron', '99.95'), fill('#rep-m-1', '0.5105'), fill('#rep-v-1', '24.85'), click()],
    [{ sel: RV, contiene: 'f = 1.0054' }, { sel: '#resultado-etiqueta', contiene: 'Correction factor for NaOH' }, { sel: '#resultado-extra', contiene: 'Replicate 1: 0.5105 g, 24.85 mL' }]),
  CALC('en/tools/titrant-standardization-calculator', 'NaOH con KHP, tres réplicas: media y CV (EN)',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0.1'), fill('#pureza-patron', '99.95'),
     fill('#rep-m-1', '0.5105'), fill('#rep-v-1', '24.85'), fill('#rep-m-2', '0.5022'), fill('#rep-v-2', '24.42'),
     fill('#rep-m-3', '0.5187'), fill('#rep-v-3', '25.27'), click()],
    [{ sel: RV, contiene: 'f = 1.0055' }, { sel: '#resultado-etiqueta', contiene: '(mean of 3 replicates)' }, { sel: '#resultado-extra', contiene: '0.0947 %' }]),
  CALC('en/tools/titrant-standardization-calculator', 'Tiosulfato con KIO₃, r = 6 (EN)',
    [select('#par', 'tio-kio3'), fill('#c-nominal', '0.1'), fill('#rep-m-1', '0.1427'), fill('#rep-v-1', '40.00'), click()],
    [{ sel: RV, contiene: 'f = 1.0003' }, { sel: '#nota-par', contiene: 'Indicator: starch' }]),
  CALC('en/tools/titrant-standardization-calculator', 'Volumen menor que el blanco: error (EN)',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0.1'), fill('#v-blanco', 5), fill('#rep-m-1', '0.5'), fill('#rep-v-1', 4), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Replicate 1: the titrant volume must be greater than the blank.' }]),
  CALC('en/tools/titrant-standardization-calculator', 'HCl con Na₂CO₃, r = 2 (EN)',
    [select('#par', 'hcl-na2co3'), fill('#c-nominal', '0.1'), fill('#pureza-patron', '99.95'), fill('#rep-m-1', '0.2120'), fill('#rep-v-1', '39.80'), click()],
    [{ sel: RV, contiene: 'f = 1.0046' }]),
  CALC('en/tools/titrant-standardization-calculator', 'HCl con bórax, r = 2 (EN)',
    [select('#par', 'hcl-borax'), fill('#c-nominal', '0.1'), fill('#rep-m-1', '0.3814'), fill('#rep-v-1', '19.95'), click()],
    [{ sel: RV, contiene: 'f = 1.0026' }]),
  CALC('en/tools/titrant-standardization-calculator', 'Tiosulfato con K₂Cr₂O₇, r = 6 (EN)',
    [select('#par', 'tio-k2cr2o7'), fill('#c-nominal', '0.1'), fill('#rep-m-1', '0.0490'), fill('#rep-v-1', '10.05'), click()],
    [{ sel: RV, contiene: 'f = 0.99441' }, { sel: '#resultado-extra', contiene: 'below 0.1 g' }]),
  CALC('en/tools/titrant-standardization-calculator', 'KMnO₄ con oxalato, r = 0.4, y blanco (EN)',
    [select('#par', 'kmno4-oxalato'), fill('#c-nominal', '0.02'), fill('#v-blanco', '0.03'), fill('#rep-m-1', '0.1675'), fill('#rep-v-1', '25.00'), click()],
    [{ sel: RV, contiene: 'f = 1.0012' }, { sel: '#resultado-extra', contiene: '0.020024 mol/L' }]),
  CALC('en/tools/titrant-standardization-calculator', 'Concentración muy chica en notación × 10ⁿ (EN)',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0.00001'), fill('#rep-m-1', '0.0001'), fill('#rep-v-1', 12), click()],
    [{ sel: '#resultado-extra', contiene: '4.0805 × 10⁻⁵ mol/L' }]),
  CALC('en/tools/titrant-standardization-calculator', 'Tres réplicas: desvío estándar (EN)',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0.1'), fill('#pureza-patron', '99.95'),
     fill('#rep-m-1', '0.5105'), fill('#rep-v-1', '24.85'), fill('#rep-m-2', '0.5022'), fill('#rep-v-2', '24.42'),
     fill('#rep-m-3', '0.5187'), fill('#rep-v-3', '25.27'), click()],
    [{ sel: '#resultado-extra', contiene: 'Standard deviation of f' }, { sel: '#resultado-extra', contiene: '9.52 × 10⁻⁴' }]),
  CALC('en/tools/titrant-standardization-calculator', 'CV alto: aviso (EN)',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0.1'), fill('#rep-m-1', '0.5105'), fill('#rep-v-1', '24.85'), fill('#rep-m-2', '0.5105'), fill('#rep-v-2', '25.30'), click()],
    [{ sel: '#resultado-extra', contiene: 'exceeds 0.2 %' }, { sel: '#resultado-extra', contiene: 'fewer than 3 replicates' }]),
  CALC('en/tools/titrant-standardization-calculator', 'Masa 1e999 (badInput): error (EN)',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0.1'), fill('#rep-m-1', '1e999'), fill('#rep-v-1', '24.85'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Replicate 1: the mass is not a valid number.' }]),
  CALC('en/tools/titrant-standardization-calculator', 'Blanco 1e999 (badInput, antes se tomaba como vacío): error (EN)',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '0.1'), fill('#v-blanco', '1e999'), fill('#rep-m-1', '0.5105'), fill('#rep-v-1', '24.85'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'The blank volume is not valid' }]),
  CALC('en/tools/titrant-standardization-calculator', 'Concentración nominal 1e999: error (EN)',
    [select('#par', 'naoh-khp'), fill('#c-nominal', '1e999'), fill('#rep-m-1', '0.5105'), fill('#rep-v-1', '24.85'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Enter the nominal titrant concentration' }]),
  // Normalidad (EN)
  CALC('en/tools/normality-calculator', 'H₂SO₄ 0.1 M → 0.2 N and equivalent weight (EN)',
    [select('#reactivo', 'h2so4'), select('#modo', 'convertir'), fill('#conc', '0.1'), select('#unidad-conc', 'M'), click()],
    [{ sel: RV, contiene: '0.20000 eq/L' }, { sel: '#resultado-extra', contiene: '49.036 g/eq' }, { sel: '#resultado-etiqueta', contiene: 'normality' }]),
  CALC('en/tools/normality-calculator', 'Na₂CO₃ 0.1 N in 250 mL (EN)',
    [select('#reactivo', 'na2co3'), select('#modo', 'preparar'), fill('#n-deseada', '0.1'), fill('#v-prep', 250), click()],
    [{ sel: RV, contiene: '1.3249 g' }, { sel: '#resultado-etiqueta', contiene: 'to weigh' }, { sel: '#resultado-formula', contiene: 'm = N × V × EW / (P/100)' }]),
  CALC('en/tools/normality-calculator', 'KMnO₄ 0.1 N in 1 L (EN)',
    [select('#reactivo', 'kmno4'), select('#modo', 'preparar'), fill('#n-deseada', '0.1'), fill('#v-prep', 1), select('#unidad-v', 'L'), click()],
    [{ sel: RV, contiene: '3.1606 g' }, { sel: '#resultado-extra', contiene: 'Equivalent weight' }]),
  CALC('en/tools/normality-calculator', 'Empty equivalence factor: error (EN)',
    [select('#reactivo', 'otro'), fill('#masa-molar', 100), fill('#conc', '0.1'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Enter the equivalence factor' }]),
  CALC('en/tools/normality-calculator', 'Non-integer f: warning and point decimal in the formula (EN)',
    [select('#reactivo', 'otro'), fill('#masa-molar', 100), fill('#feq', '2.5'), fill('#conc', 1), select('#unidad-conc', 'M'), click()],
    [{ sel: RV, contiene: '2.5000 eq/L' }, { sel: '#resultado-extra', contiene: 'usually a whole number' }, { sel: '#resultado-formula', no: '2,5' }]),
  CALC('en/tools/normality-calculator', 'KMnO₄ 0.1 N → 0.02 M (EN)',
    [select('#reactivo', 'kmno4'), fill('#conc', '0.1'), select('#unidad-conc', 'N'), click()],
    [{ sel: RV, contiene: '0.020000 mol/L' }, { sel: '#resultado-extra', contiene: '31.606 g/eq' }, { sel: '#resultado-etiqueta', contiene: 'molarity' }]),
  CALC('en/tools/normality-calculator', 'Very small mass in µg (EN)',
    [select('#reactivo', 'kmno4'), select('#modo', 'preparar'), fill('#n-deseada', '0.00001'), fill('#v-prep', 10), click()],
    [{ sel: RV, contiene: '3.1606 µg' }]),
  CALC('en/tools/normality-calculator', 'Very large mass in kg (EN)',
    [select('#reactivo', 'agno3'), select('#modo', 'preparar'), fill('#n-deseada', 5), fill('#v-prep', 1000), select('#unidad-v', 'L'), click()],
    [{ sel: RV, contiene: '849.37 kg' }]),
  CALC('en/tools/normality-calculator', 'NaOH at 98 % purity: mass and standardization warning (EN)',
    [select('#reactivo', 'naoh'), select('#modo', 'preparar'), fill('#n-deseada', '0.1'), fill('#v-prep', 500), fill('#pureza', 98), click()],
    [{ sel: RV, contiene: '2.0407 g' }, { sel: '#resultado-extra', contiene: 'NaOH is not a primary standard' }, { sel: '#resultado-extra a[href="titrant-standardization-calculator.html"]', contiene: 'titrant standardization calculator' }]),
  CALC('en/tools/normality-calculator', 'H₂SO₄: concentrated liquid warning with M = N / f (EN)',
    [select('#reactivo', 'h2so4'), select('#modo', 'preparar'), fill('#n-deseada', 1), fill('#v-prep', 1), select('#unidad-v', 'L'), click()],
    [{ sel: RV, contiene: '49.036 g' }, { sel: '#resultado-extra', contiene: '0.5000 mol/L' }, { sel: '#resultado-extra a[href="concentrated-acid-dilution-calculator.html"]', contiene: 'concentrated acid dilution calculator' }]),
  CALC('en/tools/normality-calculator', 'Ca(OH)₂ 0.1 N: solubility warning (EN)',
    [select('#reactivo', 'caoh2'), select('#modo', 'preparar'), fill('#n-deseada', '0.1'), fill('#v-prep', 1), select('#unidad-v', 'L'), click()],
    [{ sel: '#resultado-extra', contiene: 'exceeds the solubility' }]),
  CALC('en/tools/normality-calculator', 'I₂: KI warning (EN)',
    [select('#reactivo', 'iodo'), select('#modo', 'preparar'), fill('#n-deseada', '0.1'), fill('#v-prep', 1), select('#unidad-v', 'L'), click()],
    [{ sel: '#resultado-extra', contiene: 'concentrated KI solution' }]),
  CALC('en/tools/normality-calculator', 'Negative volume: error (EN)',
    [select('#modo', 'preparar'), fill('#n-deseada', '0.1'), fill('#v-prep', '-250'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Enter the volume to prepare' }]),
  CALC('en/tools/normality-calculator', 'Purity 120 %: error (EN)',
    [select('#modo', 'preparar'), fill('#n-deseada', '0.1'), fill('#v-prep', 100), fill('#pureza', 120), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }, { sel: RV, contiene: 'Purity must be' }]),
  CALC('en/tools/normality-calculator', 'Concentration 1e400: error (EN)',
    [fill('#conc', '1e400'), click()],
    [{ sel: '#resultado', clase: 'resultado--error' }]),
];

// ── Casos de tablas de referencia ────────────────────────────
const TABLAS = [
  ['tabla-pka', 'Buscar «H3PO4» (sin subíndices)', async p => { await p.fill('#buscador', 'H3PO4'); return (await p.textContent('#n-visibles')).trim() === '1'; }],
  ['tabla-pka', 'Buscar «acido acetico» (sin tildes)', async p => { await p.fill('#buscador', 'acido acetico'); return Number(await p.textContent('#n-visibles')) >= 1; }],
  ['tabla-pka', 'Buscar «amoniaco»', async p => { await p.fill('#buscador', 'amoniaco'); return (await p.textContent('#n-visibles')).trim() === '1'; }],
  ['en/tools/pka-table', 'Search «H3PO4» (EN)', async p => { await p.fill('#buscador', 'H3PO4'); return (await p.textContent('#n-visibles')).trim() === '1'; }],
  ['en/tools/pka-table', 'Search «acetic acid» (EN)', async p => { await p.fill('#buscador', 'acetic acid'); return Number(await p.textContent('#n-visibles')) >= 1; }],
  ['en/tools/pka-table', 'Search «ammonia» (EN)', async p => { await p.fill('#buscador', 'ammonia'); return (await p.textContent('#n-visibles')).trim() === '1'; }],
  ['en/tools/pka-table', 'Search «9.25» and «9,25»: decimal point (EN)', async p => {
    await p.fill('#buscador', '9.25'); const a = (await p.textContent('#n-visibles')).trim();
    await p.fill('#buscador', '9,25'); const b = (await p.textContent('#n-visibles')).trim();
    return a === '1' && b === '1'; }],
  ['tabla-indicadores', 'Buscar «fenolftaleina» (sin tilde)', async p => {
    await p.fill('#buscador', 'fenolftaleina');
    return (await p.locator('#tabla-principal tbody tr:not(.oculta)').count()) >= 1 && await p.locator('#sin-resultados').isHidden(); }],
  ['tabla-indicadores', 'Sin resultados: aviso', async p => { await p.fill('#buscador', 'zzzz'); return p.locator('#sin-resultados').isVisible(); }],
  ['tabla-indicadores', 'Azul de bromofenol: ácido fuerte–base débil', async p =>
    (await p.locator('#tabla-principal tr', { hasText: 'Azul de bromofenol' }).textContent()).includes('ácido fuerte–base débil')],
  ['en/tools/acid-base-indicator-table', 'Search «phenolphthalein» (EN)', async p => {
    await p.fill('#buscador', 'phenolphthalein');
    return (await p.locator('#tabla-principal tbody tr:not(.oculta)').count()) >= 1 && await p.locator('#sin-resultados').isHidden(); }],
  ['en/tools/acid-base-indicator-table', 'No results: notice (EN)', async p => { await p.fill('#buscador', 'zzzz'); return p.locator('#sin-resultados').isVisible(); }],
  ['en/tools/acid-base-indicator-table', 'Bromophenol blue: strong acid–weak base (EN)', async p =>
    (await p.locator('#tabla-principal tr', { hasText: 'Bromophenol blue' }).textContent()).includes('Strong acid–weak base')],
  ['tabla-solubilidad', 'Ag⁺: hidróxido y cromato insolubles', async p => {
    const celdas = await p.locator('#cuerpo-tabla tr[data-cation^="plata"] td').allTextContents();
    return celdas[3].trim() === 'I' && celdas[8].trim() === 'I'; }],
  ['tabla-solubilidad', 'CuI₂ y FeI₃ no existen', async p => {
    const cu = await p.locator('#cuerpo-tabla tr[data-cation^="cobre"] td').allTextContents();
    const fe = await p.locator('#cuerpo-tabla tr[data-cation^="hierro fe3"] td').allTextContents();
    return cu[9].trim() === '—' && fe[9].trim() === '—'; }],
  ['tabla-solubilidad', '«Resaltar» combina con el buscador', async p => {
    await p.fill('#buscador', 'plata'); await p.click('.filtro-btn[data-filtro="i"]');
    const visibles = await p.locator('#cuerpo-tabla tr:not(.fila-oculta)').count();
    const atenuadas = await p.locator('#cuerpo-tabla tr:not(.fila-oculta) .pastilla.atenuada').count();
    return visibles === 1 && atenuadas > 0; }],
  ['en/tools/solubility-table', 'Ag⁺: hydroxide and chromate insoluble (EN)', async p => {
    const celdas = await p.locator('#cuerpo-tabla tr[data-cation^="silver"] td').allTextContents();
    return celdas[3].trim() === 'I' && celdas[8].trim() === 'I'; }],
  ['en/tools/solubility-table', 'CuI₂ and FeI₃ do not exist (EN)', async p => {
    const cu = await p.locator('#cuerpo-tabla tr[data-cation^="copper"] td').allTextContents();
    const fe = await p.locator('#cuerpo-tabla tr[data-cation^="iron fe3"] td').allTextContents();
    return cu[9].trim() === '—' && fe[9].trim() === '—'; }],
  ['en/tools/solubility-table', '«Highlight» works with the search box (EN)', async p => {
    await p.fill('#buscador', 'silver'); await p.click('.filtro-btn[data-filtro="i"]');
    const visibles = await p.locator('#cuerpo-tabla tr:not(.fila-oculta)').count();
    const atenuadas = await p.locator('#cuerpo-tabla tr:not(.fila-oculta) .pastilla.atenuada').count();
    return visibles === 1 && atenuadas > 0; }],
  ['tabla-periodica', 'Buscar «oxigeno» (sin tilde)', async p => {
    await p.fill('#tp-buscar, input[type="search"]', 'oxigeno');
    return (await p.locator('.el-cel:not(.dim)').count()) === 1; }],
  ['tabla-periodica', 'Teclado: Tab + flecha derecha va de H a He', async p => {
    await p.locator('.el-cel').first().focus(); await p.keyboard.press('ArrowRight');
    return (await p.evaluate(() => document.activeElement.getAttribute('aria-label'))).startsWith('Helio'); }],
  ['en/tools/periodic-table', 'Search «oxygen» (EN)', async p => {
    await p.fill('#tp-buscar', 'oxygen');
    return (await p.locator('.el-cel:not(.dim)').count()) === 1; }],
  ['en/tools/periodic-table', 'Search «aluminum» (US spelling) (EN)', async p => {
    await p.fill('#tp-buscar', 'aluminum');
    return (await p.locator('.el-cel:not(.dim)').count()) === 1; }],
  ['en/tools/periodic-table', 'Keyboard: Tab + right arrow goes from H to He (EN)', async p => {
    await p.locator('.el-cel').first().focus(); await p.keyboard.press('ArrowRight');
    return (await p.evaluate(() => document.activeElement.getAttribute('aria-label'))).startsWith('Helium'); }],
];

// ── Datos: tabla periódica vs masas atómicas ─────────────────
function revisarMasas() {
  const require = createRequire(import.meta.url);
  const { MASAS } = require(resolve(SITE, 'herramientas/js/masas-atomicas.js'));
  const src = readFileSync(resolve(SITE, 'herramientas/js/tabla-periodica.js'), 'utf8');
  const errores = [];
  const filas = [...src.matchAll(/\[(\d+),'([A-Z][a-z]?)','[^']+','([^']+)'/g)];
  if (filas.length !== 118) errores.push(`la tabla periódica tiene ${filas.length} elementos, no 118`);
  for (const [, , sym, masaTxt] of filas) {
    const ref = MASAS[sym];
    if (ref === undefined) { errores.push(`${sym}: falta en masas-atomicas.js`); continue; }
    const m = masaTxt.replace(/[()]/g, '');
    const dec = (m.split('.')[1] || '').length;
    // La tabla muestra menos cifras: basta con que coincida al redondear (± media unidad de la última cifra)
    if (Math.abs(parseFloat(m) - ref) > 0.5 * 10 ** -dec + 1e-9) errores.push(`${sym}: tabla ${masaTxt} ≠ ${ref}`);
  }
  if (Object.keys(MASAS).length !== 118) errores.push(`masas-atomicas.js tiene ${Object.keys(MASAS).length} elementos`);
  return errores;
}

// ── Ejecución ────────────────────────────────────────────────
const resultados = [];
const ok = (nombre) => resultados.push({ ok: true, nombre });
const falla = (nombre, detalle) => resultados.push({ ok: false, nombre, detalle });

const errMasas = revisarMasas();
errMasas.length ? falla('Datos: masas de la tabla periódica', errMasas.join('; ')) : ok('Datos: masas de la tabla periódica = masas-atomicas.js');

const srv = await servidor();
const BASE = `http://127.0.0.1:${srv.address().port}`;
const chromium = loadChromium();
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const ctx = await browser.newContext({ viewport: { width: 375, height: 800 } });
// Sin analíticas ni recursos externos durante las pruebas
await ctx.route(/googletagmanager|google-analytics|googlesyndication|fundingchoices|_vercel|fonts\.(googleapis|gstatic)/, r => r.abort());
await ctx.addInitScript(() => { try { localStorage.setItem('quimcalc-consent', 'denied'); } catch (e) {} });

async function abrir(ruta) {
  const page = await ctx.newPage();
  const errores = [];
  page.on('pageerror', e => errores.push(e.message));
  await page.goto(`${BASE}/${ruta}`, { waitUntil: 'load' });
  const banner = page.locator('[data-consent=denied]');
  if (await banner.count() && await banner.first().isVisible()) await banner.first().click();
  return { page, errores };
}

// 1. Controles comunes en todas las herramientas y en todas las páginas de /en/
function htmlEn(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap(f => {
    const full = join(dir, f);
    return statSync(full).isDirectory() ? htmlEn(full) : f.endsWith('.html') ? [full.slice(SITE.length + 1).split('\\').join('/')] : [];
  });
}
const paginas = [
  ...readdirSync(resolve(SITE, 'herramientas')).filter(f => f.endsWith('.html')).map(f => `herramientas/${f}`),
  ...htmlEn(resolve(SITE, 'en')).sort(),
].filter(p => p.includes(FILTRO));

for (const ruta of paginas) {
  const { page, errores } = await abrir(ruta);
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (errores.length) falla(`${ruta}: errores de JS`, errores.join(' | '));
  else if (ancho > 0) falla(`${ruta}: scroll horizontal a 375 px`, `${ancho} px de más`);
  else ok(`${ruta}: carga sin errores ni scroll horizontal`);
  if (esEN(ruta)) {
    const restos = await restosEspanol(page);
    restos.length ? falla(`${ruta}: restos en español`, restos.join(' | ')) : ok(`${ruta}: sin restos en español`);
  }
  await page.close();
}

// 2. Casos por calculadora
for (const c of CASOS.filter(c => c.pagina.includes(FILTRO))) {
  const nombre = `${c.pagina} — ${c.nombre}`;
  const { page, errores } = await abrir(rutaDe(c.pagina));
  // Intercepta gtag para contar los eventos «calcular» sin enviar nada
  await page.evaluate(() => {
    window.__eventos = [];
    const original = window.gtag;
    window.gtag = function () {
      if (arguments[0] === 'event' && arguments[1] === 'calcular') window.__eventos.push(arguments[2]);
      if (typeof original === 'function') return original.apply(this, arguments);
    };
  });
  try {
    for (const [acc, sel, val] of c.pasos) {
      if (acc === 'fill') await page.fill(sel, val);
      else if (acc === 'select') await page.selectOption(sel, val);
      else if (acc === 'click') await page.click(sel);
      else if (acc === 'press') await page.press(sel, val);
    }
    const fallos = [];
    for (const e of c.espera) {
      const loc = page.locator(e.sel).first();
      // textContent (no innerText): no depende del text-transform del CSS
      const texto = ((await loc.textContent({ timeout: 5000 }).catch(() => '')) || '').replace(/\s+/g, ' ');
      if (e.contiene && !texto.includes(e.contiene)) fallos.push(`«${e.sel}» no contiene «${e.contiene}» (dice: «${texto.slice(0, 160)}»)`);
      if (e.no && texto.includes(e.no)) fallos.push(`«${e.sel}» contiene «${e.no}»`);
      if (e.clase && !(await loc.getAttribute('class') || '').includes(e.clase)) fallos.push(`«${e.sel}» no tiene la clase ${e.clase}`);
      if (e.aria && (await loc.getAttribute(e.aria[0])) !== e.aria[1]) fallos.push(`«${e.sel}» no tiene ${e.aria[0]}="${e.aria[1]}"`);
    }
    // Reglas generales para los resultados
    // Sin espera: varias herramientas (curva, LOD, estadística…) no tienen #resultado-valor
    // y Playwright esperaría 30 s a que aparezca.
    const leerYa = async (sel, fn) => (await page.$(sel)) ? fn(page.locator(sel).first()) : '';
    const valor = (await leerYa(RV, l => l.innerText())) || '';
    if (esEN(c.pagina)) {
      if (/\d,(?!\d{3}(?:\D|$))\d/.test(valor)) fallos.push(`resultado con coma decimal en inglés: «${valor}»`);
      const texto = ((await leerYa('#resultado', l => l.textContent())) || '').replace(/\s+/g, ' ');
      const m = texto.match(ESPANOL);
      if (m) fallos.push(`resultado con texto en español («${m[0]}»): «${texto.slice(0, 160)}»`);
    } else {
      if (/\d\.\d/.test(valor)) fallos.push(`resultado con punto decimal: «${valor}»`);
      if (/\b0,0+\b(?! ×)/.test(valor) && !/resultado--error/.test(await leerYa('#resultado', l => l.getAttribute('class')) || '')) {
        fallos.push(`resultado «0,000…»: «${valor}»`);
      }
    }
    // Medición: 0 eventos si el caso espera un error; si no, uno por cálculo
    const esError = c.espera.some(e => e.clase === 'resultado--error' || /:not\(\.visible\)/.test(e.sel) ||
      /Todavía no hay|No components added yet|No points added yet/.test(e.contiene || '') || e.contiene === '—');
    const disparos = c.pasos.filter(([acc, sel, val]) => (acc === 'click' && sel === '#btn-calcular') || (acc === 'press' && val === 'Enter')).length;
    // Herramientas que recalculan en vivo: un solo evento, 1,5 s después del último cambio
    const diferida = /curva-calibracion|calibration-curve|conversor-concentracion|concentration-converter/.test(c.pagina);
    if (diferida) await page.waitForTimeout(1700);
    const eventos = await page.evaluate(() => window.__eventos);
    const esperados = esError ? 0 : (diferida ? Math.min(disparos, 1) : disparos);
    const slug = c.pagina.startsWith('en/') ? null : c.pagina;
    if (eventos.length !== esperados) fallos.push(`eventos «calcular»: ${eventos.length}, se esperaban ${esperados}`);
    else if (eventos.length && slug && eventos.some(e => e.herramienta !== slug)) fallos.push(`slug del evento: ${JSON.stringify(eventos)}`);
    if (errores.length) fallos.push('errores de JS: ' + errores.join(' | '));
    fallos.length ? falla(nombre, fallos.join('; ')) : ok(nombre);
  } catch (err) {
    falla(nombre, err.message.split('\n')[0]);
  }
  await page.close();
}

// 2b. Medición: casos que no encajan en CASOS
async function grabarEventos(page) {
  await page.evaluate(() => {
    window.__eventos = [];
    const original = window.gtag;
    window.gtag = function () {
      if (arguments[0] === 'event' && arguments[1] === 'calcular') window.__eventos.push(arguments[2]);
      if (typeof original === 'function') return original.apply(this, arguments);
    };
  });
}
const MEDICION = [
  ['herramientas/conversor-concentracion.html', 'Medición en vivo: tipear «0,25» da un solo evento, 1,5 s después', async p => {
    await p.selectOption('#unidad-entrada', 'mol/L'); await p.fill('#masa-molar', '58,44');
    await p.locator('#valor').pressSequentially('0,25', { delay: 80 });
    await p.waitForTimeout(400);
    const antes = (await p.evaluate(() => window.__eventos)).length;   // todavía no venció la espera
    await p.waitForTimeout(1500);
    const ev = await p.evaluate(() => window.__eventos);
    return antes === 0 && ev.length === 1 && ev[0].herramienta === 'conversor-concentracion' && ev[0].idioma === 'es';
  }],
  ['herramientas/conversor-concentracion.html', 'Medición en vivo: valor inválido antes de que venza la espera, sin evento', async p => {
    await p.selectOption('#unidad-entrada', 'mol/L'); await p.fill('#masa-molar', '58,44');
    await p.fill('#valor', '0,25'); await p.fill('#valor', '-5');
    await p.waitForTimeout(1900);
    return (await p.evaluate(() => window.__eventos)).length === 0;
  }],
  ['herramientas/conversor-ppm-mgl.html', 'Recalcula al escribir y registra un solo cálculo 1,5 s después', async p => {
    await p.locator('#valor-ppm').pressSequentially('250', { delay: 60 });
    const texto = (await p.textContent('#resultado-valor')).trim();
    const visible = await p.evaluate(() => document.getElementById('resultado').classList.contains('visible'));
    const antes = (await p.evaluate(() => window.__eventos)).length;
    await p.waitForTimeout(1700);
    const ev = await p.evaluate(() => window.__eventos);
    return visible && texto === '250 mg/L' && antes === 0 && ev.length === 1 && ev[0].herramienta === 'conversor-ppm-mgl';
  }],
  ['herramientas/conversor-ppm-mgl.html', 'Al escribir un valor inválido no muestra error hasta tocar Convertir', async p => {
    await p.fill('#valor-ppm', '10'); await p.fill('#densidad-ppm', '-3');
    const oculto = await p.evaluate(() => !document.getElementById('resultado').classList.contains('visible'));
    await p.click('#btn-calcular');
    const error = await p.evaluate(() => document.getElementById('resultado').classList.contains('resultado--error'));
    return oculto && error;
  }],
  // «¿Y ahora qué necesitas?» (js/siguiente-paso.js)
  ['herramientas/conversor-ppm-mgl.html', 'Siguiente paso: aparece tras el resultado, lleva el valor y se oculta con un error', async p => {
    await p.locator('#valor-ppm').pressSequentially('250', { delay: 40 });
    const hrefs = await p.$$eval('#siguiente-paso a', as => as.map(a => a.getAttribute('href')));
    const ok1 = hrefs.length === 3 && hrefs[0] === 'calculadora-diluciones.html?c1=250&desde=conversor-ppm-mgl'
      && hrefs[1].startsWith('conversor-concentracion.html?valor=250&unidad-entrada=mg%2FL');
    await p.fill('#densidad-ppm', '-1');
    const oculto = (await p.$('#siguiente-paso')) === null;
    return ok1 && oculto;
  }],
  ['herramientas/conversor-ppm-mgl.html', 'Siguiente paso: el clic envía «siguiente_paso» a GA4', async p => {
    await p.evaluate(() => { window.__todos = []; const g = window.gtag; window.gtag = function () { window.__todos.push([...arguments]); return g.apply(this, arguments); }; });
    await p.fill('#valor-ppm', '5'); await p.click('#btn-calcular');
    await p.$eval('#siguiente-paso a', a => a.addEventListener('click', e => e.preventDefault()));
    await p.click('#siguiente-paso a');
    const ev = await p.evaluate(() => window.__todos.filter(x => x[1] === 'siguiente_paso').map(x => x[2]));
    return ev.length === 1 && ev[0].desde === 'conversor-ppm-mgl' && ev[0].hacia === 'calculadora-diluciones';
  }],
  ['herramientas/calculadora-diluciones.html?c1=250&desde=conversor-ppm-mgl', 'Siguiente paso: la calculadora de destino completa C₁ y avisa', async p => {
    const v = await p.inputValue('#c1');
    const aviso = (await p.textContent('.siguiente-paso__aviso')) || '';
    return parseFloat(v) === 250 && aviso.includes('desde el conversor ppm ↔ mg/L');
  }],
  ['herramientas/calculadora-molaridad.html', 'Siguiente paso: molaridad → solución desde sólido con todos los datos', async p => {
    await p.fill('#molaridad', '0,1'); await p.fill('#volumen', '500'); await p.fill('#peso-molecular', '40'); await p.fill('#pureza', '98'); await p.click('#btn-calcular');
    const href = await p.getAttribute('#siguiente-paso a', 'href');
    await p.goto(new URL(href, p.url()).href);
    const vals = await p.evaluate(() => ['c-deseada', 'v-final', 'masa-molar', 'pureza', 'unidad-c', 'unidad-v'].map(id => document.getElementById(id).value.replace(',', '.')));
    await p.click('#btn-calcular');
    const r = (await p.textContent('#resultado .resultado__valor') || '').replace(/\s+/g, ' ');
    return vals.join('|') === '0.1|500|40|98|mol/L|mL' && r.includes('2,0408 g');
  }],
  ['herramientas/curva-calibracion.html', 'Siguiente paso: curva → LOD/LOQ con la pendiente y el Se cargados', async p => {
    for (const [x, y] of [[0, '0,002'], [1, '0,101'], [2, '0,205'], [3, '0,298']]) { await p.fill('#input-x', String(x)); await p.fill('#input-y', y); await p.click('#btn-agregar'); }
    await p.click('#btn-calcular');
    const href = await p.getAttribute('#siguiente-paso a', 'href');
    await p.goto(new URL(href, p.url()).href);
    const metodo = await p.inputValue('#metodo');
    const num = async sel => parseFloat((await p.inputValue(sel)).replace(',', '.'));
    const m = await num('#pendiente'), se = await num('#se-regresion');
    await p.click('#btn-calcular');
    const lod = (await p.textContent('#valor-lod')) || '';
    return metodo === 'curva' && m > 0.09 && m < 0.11 && se > 0 && /\d/.test(lod);
  }],
  ['en/tools/lod-loq-calculator.html', 'Medición en inglés: mismo slug, idioma «en»', async p => {
    await p.selectOption('#metodo', 'curva'); await p.fill('#pendiente', '0.04523'); await p.fill('#se-regresion', '0.00124');
    await p.click('#btn-calcular');
    const ev = await p.evaluate(() => window.__eventos);
    return ev.length === 1 && ev[0].herramienta === 'lod-loq' && ev[0].idioma === 'en';
  }],
  ['herramientas/tabla-indicadores.html', 'Las tablas no cargan medicion.js ni envían «calcular»', async p => {
    await p.fill('#buscador', 'fenol'); await p.waitForTimeout(300);
    return (await p.evaluate(() => typeof window.trackCalculo === 'undefined' && window.__eventos.length === 0));
  }],
];
for (const [ruta, nombre, prueba] of MEDICION.filter(t => t[0].includes(FILTRO))) {
  const { page, errores } = await abrir(ruta);
  try {
    await grabarEventos(page);
    const bien = await prueba(page);
    bien && !errores.length ? ok(`${ruta} — ${nombre}`) : falla(`${ruta} — ${nombre}`, errores.join(' | ') || 'no se cumple');
  } catch (err) {
    falla(`${ruta} — ${nombre}`, err.message.split('\n')[0]);
  }
  await page.close();
}
if ('interno'.includes(FILTRO) || FILTRO === '') {
  // Tráfico interno: con la marca en localStorage, gtag queda desactivado antes de cargar
  const ctx2 = await browser.newContext();
  await ctx2.route(/googletagmanager|google-analytics|googlesyndication|fundingchoices|_vercel|fonts\.(googleapis|gstatic)/, r => r.abort());
  await ctx2.addInitScript(() => { try { localStorage.setItem('quimcalc_interno', '1'); localStorage.setItem('quimcalc-consent', 'denied'); } catch (e) {} });
  const p2 = await ctx2.newPage();
  await p2.goto(`${BASE}/herramientas/conversor-ppm-mgl.html`, { waitUntil: 'load' });
  const desactivado = await p2.evaluate(() => window['ga-disable-G-JPQ3QTH9BN'] === true);
  const p3 = await ctx.newPage();
  await p3.goto(`${BASE}/herramientas/conversor-ppm-mgl.html`, { waitUntil: 'load' });
  const normal = await p3.evaluate(() => window['ga-disable-G-JPQ3QTH9BN'] === undefined);
  desactivado && normal ? ok('Tráfico interno: quimcalc_interno = 1 desactiva GA4; sin la marca, no') : falla('Tráfico interno', `con marca: ${desactivado}; sin marca sin desactivar: ${normal}`);
  await p3.close(); await ctx2.close();

  // interno.html: el botón pone la marca, la portada queda sin GA4, y el mismo botón la quita
  const ctx4 = await browser.newContext();
  await ctx4.route(/googletagmanager|google-analytics|googlesyndication|fundingchoices|_vercel|fonts\.(googleapis|gstatic)/, r => r.abort());
  const p4 = await ctx4.newPage();
  const marca = () => p4.evaluate(() => localStorage.getItem('quimcalc_interno'));
  const gaApagado = async () => { await p4.goto(`${BASE}/`, { waitUntil: 'load' }); return p4.evaluate(() => window['ga-disable-G-JPQ3QTH9BN'] === true); };
  await p4.goto(`${BASE}/interno.html`, { waitUntil: 'load' });
  const inicial = await marca();
  const sinMedicion = await p4.evaluate(() => typeof window.gtag === 'undefined' && !document.querySelector('script[src]'));
  await p4.click('#boton');
  const puesta = await marca() === '1' && await gaApagado();
  await p4.goto(`${BASE}/interno.html`, { waitUntil: 'load' });
  await p4.click('#boton');
  const quitada = await marca() === null && !(await gaApagado());
  inicial === null && sinMedicion && puesta && quitada
    ? ok('interno.html: el botón excluye el navegador de GA4 y lo vuelve a incluir')
    : falla('interno.html', `inicial: ${inicial}; sin medición: ${sinMedicion}; puesta: ${puesta}; quitada: ${quitada}`);
  await ctx4.close();
}

// 3. Tablas de referencia
for (const [pag, nombre, prueba] of TABLAS.filter(t => t[0].includes(FILTRO))) {
  const { page, errores } = await abrir(rutaDe(pag));
  try {
    const bien = await prueba(page);
    bien && !errores.length ? ok(`${pag} — ${nombre}`) : falla(`${pag} — ${nombre}`, errores.join(' | ') || 'no se cumple');
  } catch (err) {
    falla(`${pag} — ${nombre}`, err.message.split('\n')[0]);
  }
  await page.close();
}

await browser.close();
srv.close();

// ── Informe ──────────────────────────────────────────────────
const fallidos = resultados.filter(r => !r.ok);
for (const r of resultados) console.log(`${r.ok ? '✓' : '✗'} ${r.nombre}${r.ok ? '' : '\n    → ' + r.detalle}`);
console.log(`\n${resultados.length - fallidos.length}/${resultados.length} pruebas correctas.`);
process.exit(fallidos.length ? 1 : 0);
