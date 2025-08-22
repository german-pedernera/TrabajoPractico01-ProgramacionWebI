// 11-  Crea una función que convierta grados Celsius a Fahrenheit. El usuario debe poder ingresar un valor en Celsius y ver el resultado convertido en Fahrenheit.


        function convertidor() {
            // Obtener el valor ingresado por el usuario
            let celsius = parseFloat(document.getElementById('celsius').value);

            // Validar si el valor es un número válido
            if (isNaN(celsius)) {
                document.getElementById('resultado').innerHTML = "Por favor, ingresa un número válido.";
                return;
            }

            // Convertir Celsius a Fahrenheit
            let fahrenheit = (celsius * 9/5) + 32;

            // Mostrar el resultado
            document.getElementById('resultado').innerHTML = `${celsius} celsius es igual a ${fahrenheit.toFixed(2)} Fahrenheit`;
        }
    





