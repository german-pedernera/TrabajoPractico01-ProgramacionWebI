
// 8- Pide al usuario un número. Al presionar un botón, el programa debe generar y mostrar la tabla de multiplicar de ese número, del 1 al 20 (saltando de 2, es decir, mostrar 0x..2x...4x...6x...etc.)

function tablaMultiplicar() {
const numero = parseInt(document.getElementById("numeroIngresado").value);
      const resultado = document.getElementById("resultado");

      // Validar entrada de informacion - vemos si es un numero
      if (isNaN(numero)) {
        resultado.innerHTML = "Por favor ingresa un número válido para multiplicar.";
        return;
      }

      let resultadoHTML = `<h3>Tabla del ${numero} (del 0 al 20, saltando de 2):</h3>`;
      for (let i = 0; i <= 20; i += 2) {
        resultadoHTML += `<ul>${numero} x ${i} = ${numero * i} </ul>`;
      }
      resultadoHTML += "</ul>";
      resultado.innerHTML = resultadoHTML;
    }
        




