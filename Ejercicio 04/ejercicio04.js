
// 4- Pide al usuario su edad a través de un campo de texto. Al presionar un botón, el programa debe determinar si es mayor de edad (18 años o más) y mostrar un mensaje apropiado.


        function edad() {
            let años = parseInt(document.getElementById("num").value);

            if (años >= 18) {
                document.getElementById("resultado").innerText = "Ud. tiene " + años + " es MAYOR de edad";
            } else  if (años > 0 && años < 18){
                document.getElementById("resultado").innerText = "Ud. tiene " + años + " es MENOR de edad";
            } else if(años === 0 && años < 0){
                document.getElementById("resultado").innerText = "Todavia no nacio en este mundo.";
            } else {
                document.getElementById("resultado").innerText = "Por favor, ingresa tu edad.";
            }
        }