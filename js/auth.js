const CLAVE_SESION = "usuarioActual";

// Guarda el usuario en sesión (localStorage)
function iniciarSesion(usuario) {
  localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
}

// Trae usuario actual (o null)
function obtenerUsuarioActual() {
  const dato = localStorage.getItem(CLAVE_SESION);
  if (dato === null) {
    return null;
  }
  try {
    return JSON.parse(dato);
  } catch (e) {
    return null;
  }
}

// Cierra sesión
function cerrarSesion() {
  localStorage.removeItem(CLAVE_SESION);
  // Si hay un botón con id btnLogout, lo manejamos aquí
  const btn = document.getElementById("btnLogout");
  if (btn) {
    btn.addEventListener("click", function () {
      localStorage.removeItem(CLAVE_SESION);
      window.location.href = "index.html";
    });
  }
}

// Muestra/oculta botones de login/logout en páginas públicas
function actualizarNavegacionPublica() {
  const usuario = obtenerUsuarioActual();

  const linkLogin = document.getElementById("linkLogin");
  const btnLogout = document.getElementById("btnLogout");
  const estadoUsuario = document.getElementById("estadoUsuario");

  if (usuario !== null) {
    if (linkLogin) {
      linkLogin.classList.add("hidden");
    }
    if (btnLogout) {
      btnLogout.classList.remove("hidden");
      btnLogout.addEventListener("click", function () {
        localStorage.removeItem(CLAVE_SESION);
        window.location.reload();
      });
    }
    if (estadoUsuario) {
      estadoUsuario.textContent = "Sesión: " + usuario.nombre + " (" + usuario.email + ")";
    }
  } else {
    if (linkLogin) {
      linkLogin.classList.remove("hidden");
    }
    if (btnLogout) {
      btnLogout.classList.add("hidden");
    }
    if (estadoUsuario) {
      estadoUsuario.textContent = "Sin sesión iniciada.";
    }
  }
}

// Redirige a login si no hay sesión (para páginas protegidas)
function requerirAutenticacion() {
  const usuario = obtenerUsuarioActual();
  if (usuario === null) {
    // Podrías guardar la URL actual para volver luego
    window.location.href = "login.html";
    return;
  }
}
