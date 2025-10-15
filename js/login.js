document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formLogin");
  const inputEmail = document.getElementById("email");
  const inputPass = document.getElementById("password");
  const mensajeError = document.getElementById("mensajeError");

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();

    const email = inputEmail.value.trim().toLowerCase();
    const pass = inputPass.value;

    if (email === "" || pass === "") {
      mensajeError.textContent = "Completá email y contraseña.";
      return;
    }

    // Buscar persona
    let usuarioEncontrado = null;
    for (let i = 0; i < window.PERSONAS.length; i++) {
      const p = window.PERSONAS[i];
      if (p.email.toLowerCase() === email && p.password === pass) {
        usuarioEncontrado = p;
      }
    }

    if (usuarioEncontrado === null) {
      mensajeError.textContent = "Credenciales inválidas.";
      return;
    }

    iniciarSesion({
      id: usuarioEncontrado.id,
      nombre: usuarioEncontrado.nombre,
      email: usuarioEncontrado.email
    });

    // Redirige a canciones (o a inicio)
    window.location.href = "canciones.html";
  });
});
