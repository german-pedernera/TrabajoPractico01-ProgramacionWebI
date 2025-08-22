
// 6-  Pide al usuario dos números. El programa debe compararlos y decir si el primer número es mayor, menor o igual que el segundo.

function verificamosDosNumeros() {
            // Obtener el valor ingresado por el usuario
            let num1 = parseFloat(document.getElementById("num1").value);
            let num2 = parseFloat(document.getElementById("num2").value);
            let resultado = document.getElementById("resultado");

            // comparacion de numero
            if (num1 === "" || num2 ==="") {
                resultado.innerHTML = "Por favor ingrese un número.";
            } else if (isNaN(num1) || isNaN(num2)) {
                resultado.innerHTML = "Eso no es un número válido.";
            } else if (num1 === num2) {
                    resultado.innerHTML = "Los números son IGUALES.";
                } else if(num1 > num2){
                    resultado.innerHTML = "El número MAYOR es: "+ num1 ;
                }else {
                    resultado.innerHTML = "El número MENOR es: " + num1;
                }
            }



