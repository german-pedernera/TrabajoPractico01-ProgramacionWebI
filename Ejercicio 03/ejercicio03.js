
// 3-  Crea dos campos de texto para que el usuario ingrese dos números y un botón. Al hacer clic, el programa debe sumar los dos números y mostrar el resultado.


        function sumar() {
            //entran dos numeros decimales
            let num1 = parseFloat(document.getElementById("num1").value);
            let num2 = parseFloat(document.getElementById("num2").value);
            let resultado = num1 + num2; // se realiza la operacion arismetica
            document.getElementById(`resultado`).innerText = `El resultado es: ${resultado}` //devuelve el resultado
        }
        function restar() {
            //entran dos numeros decimales
            let num1 = parseFloat(document.getElementById("num1").value);
            let num2 = parseFloat(document.getElementById("num2").value);
            let resultado = num1 - num2; // se realiza la operacion arismetica
            document.getElementById(`resultado`).innerText = `El resultado es: ${resultado}` //devuelve el resultado
        }
        function dividir() {
            //entran dos numeros decimales
            let num1 = parseFloat(document.getElementById("num1").value);
            let num2 = parseFloat(document.getElementById("num2").value);
            let resultado = (num1 / num2).toFixed(2); // se realiza la operacion arismetica
            document.getElementById(`resultado`).innerText = `El resultado es: ${resultado}` //devuelve el resultado
        }
        function multiplicar() {
            //entran dos numeros decimales
            let num1 = parseFloat(document.getElementById("num1").value);
            let num2 = parseFloat(document.getElementById("num2").value);
            let resultado = num1 * num2; // se realiza la operacion arismetica
            document.getElementById(`resultado`).innerText = `El resultado es: ${resultado}` //devuelve el resultado
        }
        function modulo() {
            //entran dos numeros decimales
            let num1 = parseFloat(document.getElementById("num1").value);
            let num2 = parseFloat(document.getElementById("num2").value);
            let resultado = num1 % num2; // se realiza la operacion arismetica
            document.getElementById(`resultado`).innerText = `El resultado es: ${resultado}` //devuelve el resultado
        }