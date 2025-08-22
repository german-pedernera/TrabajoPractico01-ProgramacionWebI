// 14-  Permite al usuario añadir varias notas numéricas a una lista. Un segundo botón debe calcular el promedio de todas las notas ingresadas y mostrarlo.

        let notas = [];

        // Función para agregar una nota a la lista
        function agregarNotaNumerica() {
            const inputNota = document.getElementById('nota');
            const nuevaNota = parseFloat(inputNota.value);

            if (isNaN(nuevaNota) || nuevaNota <= 0) {
                alert("Por favor, ingresa una nota válida.");
                return;
            }

            notas.push(nuevaNota);

            // Agregar la nota a la lista visualmente
            const listaNotas = document.getElementById('listaNotas');
            const nuevoElemento = document.createElement('li');
            nuevoElemento.textContent = nuevaNota;
            listaNotas.appendChild(nuevoElemento);

            // Limpiar el campo de entrada
            inputNota.value = '';
        }

        // Función para calcular el promedio
        function calcularPromedio() {
            if (notas.length === 0) {
                alert("No hay notas para calcular el promedio.");
                return;
            }

            const suma = notas.reduce((acc, curr) => acc + curr, 0);
            const promedio = suma / notas.length;

            // Mostrar el promedio en pantalla

            if (promedio<7){
            document.getElementById('promedio').innerHTML = promedio.toFixed(2);
            }else{
            document.getElementById('promedio').innerHTML = promedio.toFixed(2);
            }
        }
