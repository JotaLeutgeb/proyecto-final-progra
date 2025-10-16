// ===============================
//  Lógica de Login Mejorada
// ===============================

// Si el usuario ya está logueado, redirige automáticamente
if (localStorage.getItem("usuario") || sessionStorage.getItem("usuario")) {
  location.href = "../index.html";
}

const botonEntrar = document.querySelector("#btnEntrar");
const mensajeError = document.querySelector("#mensaje_error");
const mensajeExito = document.querySelector("#mensaje_exito");
const checkboxRemember = document.querySelector("[name=remember]");

// Base de usuarios de ejemplo (para entorno educativo)
const validUsers = [
  { email: "test@correo.com", password: "1234" },
  { email: "admin@correo.com", password: "admin" }
];

botonEntrar.addEventListener("click", () => {
  // Ocultar mensajes previos
  mensajeError.className = "mensaje_error_oculto";
  mensajeExito.className = "mensaje_exito_oculto";

  // Obtener valores del formulario
  const username = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value.trim();

  // Validar campos vacíos
  if (!username || !password) {
    mensajeError.textContent = "Por favor completá todos los campos.";
    mensajeError.className = "mensaje_error_visible";
    return;
  }

  // Validar formato de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(username)) {
    mensajeError.textContent = "El correo electrónico no es válido.";
    mensajeError.className = "mensaje_error_visible";
    return;
  }

  // Buscar usuario en la "base de datos"
  const userFound = validUsers.find(
    u => u.email === username && u.password === password
  );

  if (userFound) {
    // Deshabilitar botón temporalmente
    botonEntrar.disabled = true;

    // Guardar sesión (según el checkbox "Recordarme")
    if (checkboxRemember.checked) {
      localStorage.setItem("usuario", username);
    } else {
      sessionStorage.setItem("usuario", username);
    }

    // Mostrar mensaje de éxito
    mensajeExito.textContent = "Usuario logueado correctamente!";
    mensajeExito.className = "mensaje_exito_visible";

    // Redirigir después de 2 segundos
    setTimeout(() => {
      location.href = "../index.html";
    }, 2000);

  } else {
    mensajeError.textContent = "El usuario y/o la contraseña son incorrectos.";
    mensajeError.className = "mensaje_error_visible";
  }
});
