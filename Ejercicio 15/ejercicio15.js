// 15- El programa debe generar un número aleatorio entre 1 y 100. El usuario debe intentar adivinarlo. Con cada intento, el programa le dará una pista, diciendo si el número es más alto, más bajo, o si ha acertado.


// Generar un número aleatorio entre 1 y 100
    const numeroSecreto = Math.floor(Math.random() * 100) + 1;
    let contador = 0;

    // Función para verificar el intento del usuario
    function chequearNumero() {
        const numeroIngresado = parseInt(document.getElementById("numero").value);
        const mensaje = document.getElementById("mensaje");
        const resultado = document.getElementById("resultado");
        
        if (isNaN(numeroIngresado) || numeroIngresado < 1 || numeroIngresado > 100) {
            mensaje.textContent = "Por favor, ingresa un número entre 1 y 100.";
            return;
        }

        contador++;
        
        if (numeroIngresado < numeroSecreto) {
            mensaje.textContent = "El número es más alto. ¡Intenta de nuevo!";
        } else if (numeroIngresado > numeroSecreto) {
            mensaje.textContent = "El número es más bajo. ¡Intenta de nuevo!";
        } else {
            mensaje.textContent = "¡Felicidades! Adivinaste el número.";
            resultado.textContent = `¡Lo lograste en ${contador} intentos!`;
        }
    }























