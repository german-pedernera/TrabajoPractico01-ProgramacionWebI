
// 5-  Pide al usuario que ingrese un número. El programa debe determinar si el número es par o impar y mostrar el resultado en pantalla.


function verificadorDeNumero() {
            // Obtener el valor ingresado por el usuario
            let numero = document.getElementById("num").value;
            let resultado = document.getElementById("resultado");

            // controlador del numero si es par o impar
            if (numero === "") {
                resultado.innerHTML = "Por favor ingrese un número.";
            } else if (isNaN(numero)) {
                resultado.innerHTML = "Eso no es un número válido.";
            } else {
                if (numero % 2 === 0) {
                    resultado.innerHTML = "El número " + numero + " es PAR.";
                } else {
                    resultado.innerHTML = "El número " + numero + " es IMPAR.";
                }
            }
        }



