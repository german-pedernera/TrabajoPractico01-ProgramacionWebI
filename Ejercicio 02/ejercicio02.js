
// 2-  Crea un campo de texto para que el usuario escriba su nombre y un botón. Al presionar el botón, el programa debe mostrar un saludo personalizado como "Hola, [nombre ingresado]"

    //concatenara hola con el string ingresado
        function saludar() {
            let nombre = document.getElementById("nombre".toLowerCase()).value;
            if (isNaN(nombre)) {
                document.getElementById("saludo").innerHTML = "Hola, " + nombre + "!";
            } else {
                document.getElementById("saludo").innerHTML = "Por favor, ingresa tu nombre.";
            }
        }