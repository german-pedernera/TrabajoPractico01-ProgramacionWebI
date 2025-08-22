
// 7-  Crea dos campos de texto: "Contraseña" y "Confirmar Contraseña". Al presionar un botón, el programa debe verificar si ambas contraseñas son iguales y si tienen una longitud mínima de 8 caracteres. Deberá mostrar un mensaje de éxito o error.

function verificamosUsuario() {
            // Tomamos valor ingresado por el usuario en HTML y guardamos en una variable
            let contraseña = document.getElementById("contraseña").value;
            let contraseñaConfirmacion = document.getElementById("confirmacionContraseña").value;
            let resultado = document.getElementById("resultado");

            // comparacion de string
            if (contraseña != contraseñaConfirmacion ) {
                resultado.innerHTML = "Las contraseñas no coinciden.";
                resultado.style.color = "red"
            }else {
                resultado.innerHTML = "Contraseñas verificada con EXITOS !!.";
                resultado.style.color = "green"
            }
        }




