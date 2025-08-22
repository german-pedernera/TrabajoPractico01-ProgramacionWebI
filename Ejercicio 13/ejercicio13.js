// 13-  Dado un array predefinido de nombres, permite al usuario escribir un nombre y buscar si existe en la lista. El programa debe mostrar un mensaje indicando si el nombre fue encontrado o no.

// Array o arreglo predefinido con los nombres de la lista
    const nombres = ["German", "Andres", "Claudia", "Maria Elena", "Macarena", "Matias"];

    function buscarNombre() {
      const nombreIngresado = document.getElementById("nombre").value.trim();
      const resultado = document.getElementById("resultado");
      
      //verifica si ingreso un string
      if (nombreIngresado === "") {
        resultado.innerHTML = "Por favor, escribe un nombre.";
        return;
      }

      // Comprobamos si el nombre está en el array (ignorando mayúsculas/minúsculas)
      const encontrado = nombres.some(n => n.toLowerCase() === nombreIngresado.toLowerCase());

      if (encontrado) {
        resultado.innerHTML = `El nombre "${nombreIngresado}" fue encontrado en la lista.`;
      } else {
        resultado.innerHTML = `El nombre "${nombreIngresado}" no se encuentra en la lista.`;
      }
    }



