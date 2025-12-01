// script.js - versión robusta con logs y manejo de errores.
(function () {
  'use strict';

  function realizarOperacion(num1, num2, operacion) {
    if (operacion === "suma") return num1 + num2;
    if (operacion === "resta") return num1 - num2;
    if (operacion === "multiplicacion") return num1 * num2;
    if (operacion === "division") {
      if (num2 === 0) return "Error: división por cero";
      return num1 / num2;
    }
    return "Error: operación no válida";
  }

  function mostrarResultado(texto, resultadoEl, debugEl) {
    resultadoEl.innerText = "Resultado: " + texto;
    debugEl.innerText = "";
  }

  function mostrarError(msg, debugEl) {
    debugEl.innerText = msg;
    console.warn(msg);
  }

  // Esperar al DOM para todas las referencias
  window.addEventListener('DOMContentLoaded', function () {
    try {
      console.log("DOMContentLoaded -> inicializando calculadora");
      const input1 = document.getElementById('num1');
      const input2 = document.getElementById('num2');
      const selOp = document.getElementById('operacion');
      const btnCalc = document.getElementById('btnCalcular');
      const resultadoEl = document.getElementById('resultado');
      const debugEl = document.getElementById('debug');

      if (!input1 || !input2 || !selOp || !btnCalc || !resultadoEl || !debugEl) {
        console.error("Uno o más elementos del DOM no se encontraron. Revisa los IDs.");
        return;
      }

      debugEl.innerText = "Script cargado correctamente.";

      function calcular() {
        console.log("Evento: calcular() iniciado");
        const n1 = parseFloat(input1.value);
        const n2 = parseFloat(input2.value);
        const op = selOp.value;

        console.log("Valores leídos -> n1:", n1, "n2:", n2, "op:", op);

        if (isNaN(n1) || isNaN(n2)) {
          mostrarError("Ingrese números válidos en ambos campos.", debugEl);
          return;
        }

        const res = realizarOperacion(n1, n2, op);
        mostrarResultado(res, resultadoEl, debugEl);
      }

      btnCalc.addEventListener('click', calcular);

      // tecla Enter en inputs también calcula
      [input1, input2].forEach(inp => {
        inp.addEventListener('keydown', function(e) {
          if (e.key === 'Enter') {
            e.preventDefault();
            calcular();
          }
        });
      });

      console.log("Listeners instalados correctamente");
    } catch (err) {
      console.error("Error inicializando script.js:", err);
    }
  });
})();
