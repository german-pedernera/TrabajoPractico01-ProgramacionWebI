// 12-  Crea una función que verifique si un texto parece un email válido (debe contener al menos un '@' y un '.'). El usuario ingresará un email y el programa le dirá si el formato es correcto o no.


function verificacionDeEmail() {
      let email = document.getElementById("email").value;
      let resultado = document.getElementById("resultado");

      // Verificar si el email contiene al menos un "@" y un "."
      if (email.includes('@') && email.includes('.')) {
        resultado.innerHTML = `El correo electrónico <B>${email}</B> es válido.`;
        resultado.style.color = "green";
      } else {
        resultado.innerHTML = "El correo electrónico no es válido.";
        resultado.style.color = "red";
      }
    }




