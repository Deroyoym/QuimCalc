/* ============================================================
   CALCULADORA DE MOLARIDAD Y MASA
   Archivo: herramientas/js/molaridad.js
   
   Este script maneja toda la lógica de la calculadora.
   El HTML lo llama con <script src="./js/molaridad.js">
   ============================================================ */

/* ── Esperamos a que el HTML esté completamente cargado ──────
   Esto evita errores de "elemento no encontrado".
   ──────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function () {

  /* Idioma de la página: la misma lógica sirve para /herramientas/ (es) y /en/tools/ (en) */
  const EN = (document.documentElement.lang || '').slice(0, 2) === 'en';
  const T = EN ? {
    campoMolaridad: 'Concentration (molarity)',
    campoVolumen: 'Final volume',
    campoPM: 'Molar mass',
    campoPureza: 'Purity (greater than 0 and up to 100 %)',
    revisa: 'Check the following fields: ',
    masa: 'mass',
    etiqueta: 'Mass of solute to weigh',
    error: 'Error'
  } : {
    campoMolaridad: 'Concentración (Molaridad)',
    campoVolumen: 'Volumen final',
    campoPM: 'Peso Molecular',
    campoPureza: 'Pureza (mayor que 0 y hasta 100 %)',
    revisa: 'Revisa los siguientes campos: ',
    masa: 'masa',
    etiqueta: 'Masa de soluto necesaria',
    error: 'Error'
  };

  /* Coma decimal para todo texto visible (en inglés, el número queda con punto) */
  function conComa(s) { return EN ? String(s) : String(s).replace(/(\d)\.(\d)/g, '$1,$2'); }

  /* ── Referencias a los elementos del HTML ────────────────
     Guardamos cada elemento en una variable para no buscarlo
     cada vez que lo necesitemos.
     ──────────────────────────────────────────────────────── */
  const inputMolaridad  = document.getElementById('molaridad');
  const inputVolumen    = document.getElementById('volumen');
  const selectUnidad    = document.getElementById('unidad-volumen');
  const inputPM         = document.getElementById('peso-molecular');
  const inputPureza     = document.getElementById('pureza');
  const botonCalcular   = document.getElementById('btn-calcular');
  const bloqueResultado = document.getElementById('resultado');
  const valorResultado  = document.getElementById('resultado-valor');
  const formulaResultado = document.getElementById('resultado-formula');
  const etiquetaResultado = document.getElementById('resultado-etiqueta');

  /* ── Función principal: se ejecuta cuando el usuario presiona "Calcular" ── */
  botonCalcular.addEventListener('click', function () {

    /* Leemos los valores de los inputs y los convertimos a número */
    const molaridad      = parseFloat(inputMolaridad.value);
    const volumen        = parseFloat(inputVolumen.value);
    const unidad         = selectUnidad.value;        // "mL" o "L"
    const pesoMolecular  = parseFloat(inputPM.value);
    const pureza         = parseFloat(inputPureza.value);

    /* ── Validación: verificamos que todos los campos tengan datos válidos ── */
    const camposInvalidos = [];

    if (isNaN(molaridad) || molaridad <= 0)
      camposInvalidos.push(T.campoMolaridad);

    if (isNaN(volumen) || volumen <= 0)
      camposInvalidos.push(T.campoVolumen);

    if (isNaN(pesoMolecular) || pesoMolecular <= 0)
      camposInvalidos.push(T.campoPM);

    if (isNaN(pureza) || pureza <= 0 || pureza > 100)
      camposInvalidos.push(T.campoPureza);

    /* Si hay campos inválidos, mostramos el error y detenemos el cálculo */
    if (camposInvalidos.length > 0) {
      mostrarError(T.revisa + camposInvalidos.join(', ') + '.');
      return; /* "return" detiene la función aquí */
    }

    /* ── Conversión de unidades ──────────────────────────────
       La fórmula siempre trabaja en Litros.
       Si el usuario eligió "mL", dividimos por 1000 para pasar a L.
       ──────────────────────────────────────────────────────── */
    const volumenLitros = (unidad === 'mL') ? volumen / 1000 : volumen;

    /* ── FÓRMULA PRINCIPAL ───────────────────────────────────
       masa (g) = (molaridad × volumen_L × pesoMolecular) / (pureza / 100)
       
       Ejemplo: NaOH 0.1 M, 500 mL, PM = 40 g/mol, pureza 98%
       masa = (0.1 × 0.5 × 40) / (98/100) = 2 / 0.98 = 2.0408 g
       ──────────────────────────────────────────────────────── */
    const masa = (molaridad * volumenLitros * pesoMolecular) / (pureza / 100);

    /* ── Mostramos el resultado ──────────────────────────────
       QCFormato.masa usa cifras significativas y pasa a mg o µg
       si la masa es chica (antes toFixed(4) mostraba «0,0000 g»).
       ──────────────────────────────────────────────────────── */
    const textoFormula =
      `${T.masa} = (${molaridad} mol/L × ${volumenLitros} L × ${pesoMolecular} g/mol) / (${pureza}% / 100)`;

    mostrarResultado(QCFormato.masa(masa), textoFormula);
    if (window.QCSiguientePaso) {
      QCSiguientePaso.mostrar([
        { titulo: 'Ver los pasos de preparación', detalle: 'Con la corrección por pureza y cómo aforar',
          herramienta: 'solucion-desde-solido',
          params: { 'c-deseada': molaridad, 'unidad-c': 'mol/L', 'v-final': volumen, 'unidad-v': unidad, 'masa-molar': pesoMolecular, pureza: pureza },
          en: { titulo: 'See the preparation steps', detalle: 'With the purity correction and how to make up to volume' } },
        { titulo: 'Diluir esta solución', detalle: 'Paso ' + conComa(QCFormato.num(molaridad, 6, true)) + ' mol/L a la calculadora C₁V₁ = C₂V₂',
          herramienta: 'calculadora-diluciones', params: { c1: molaridad },
          en: { titulo: 'Dilute this solution', detalle: 'Takes ' + QCFormato.num(molaridad, 6, true) + ' mol/L to the C₁V₁ = C₂V₂ calculator' } },
        { titulo: 'Cómo preparar una solución estándar', detalle: 'Artículo · pesada, aforo y un ejemplo resuelto',
          url: '../blog/posts/como-preparar-soluciones-estandar-correctamente.html',
          en: { titulo: 'How to prepare a standard solution', detalle: 'Article · weighing, making up to volume and a worked example' } }
      ]);
    }
  });

  /* ── Función auxiliar: muestra un resultado exitoso ──────── */
  function mostrarResultado(valor, formula) {
    valor = conComa(valor);
    formula = conComa(formula);
    if (window.QuimCalcHistorial) window.QuimCalcHistorial.registrar(valor, formula);
    /* Quitamos clase de error por si venía de antes */
    bloqueResultado.classList.remove('resultado--error');

    etiquetaResultado.textContent  = T.etiqueta;
    valorResultado.textContent     = valor;
    formulaResultado.textContent   = formula;

    /* Hacemos visible el bloque de resultado */
    bloqueResultado.classList.add('visible');

    /* Scrolleamos suavemente al resultado para que el usuario lo vea */
    bloqueResultado.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ── Función auxiliar: muestra un mensaje de error ────────── */
  function mostrarError(mensaje) {
    if (window.QCSiguientePaso) QCSiguientePaso.ocultar();
    bloqueResultado.classList.add('resultado--error');

    etiquetaResultado.textContent  = T.error;
    valorResultado.textContent     = mensaje;
    formulaResultado.textContent   = '';

    bloqueResultado.classList.add('visible');
  }

  /* ── Limpiamos el resultado cuando el usuario empieza a editar ──
     Esto evita que quede un resultado desactualizado en pantalla.
     ──────────────────────────────────────────────────────────── */
  [inputMolaridad, inputVolumen, selectUnidad, inputPM, inputPureza].forEach(function (campo) {
    campo.addEventListener('input', function () {
      bloqueResultado.classList.remove('visible');
    });
  });

}); /* Fin del DOMContentLoaded */
