
// 10-  Pide al usuario un número 'N'. Al hacer clic en un botón, el programa debe generar una lista con 'N' elementos (por ejemplo, "Elemento 1", "Elemento 2", etc.) en la página.


function generarLista() {
            // Obtener el valor de N (guardada en la variable num)
            let num = document.getElementById("numero").value;
            let lista = document.getElementById("lista");
            let resultado = document.getElementById("resultado");

            // Limpiar la lista antes de generar los nuevos elementos
            lista.innerHTML = "";

            // Validar si el valor de N es un número válido
            if (num < 1 || isNaN(num)) {
                resultado.innerHTML = "Por favor, ingresa un número válido mayor a 0.";
                return;
            }

            // Generar la lista de elementos
            for (let i = 1; i <= num; i++) {
                let li = document.createElement("li");
                li.innerHTML =  "Elemento: " + i;
                lista.appendChild(li);
            }
        }
    





