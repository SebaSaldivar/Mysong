// js/canciones.js

document.addEventListener("DOMContentLoaded", function () {
  // Esta página está protegida
  requerirAutenticacion();

  // Saludo / info de usuario
  const usuario = obtenerUsuarioActual();
  const usuarioTexto = document.getElementById("usuarioTexto");
  if (usuarioTexto && usuario) {
    usuarioTexto.textContent = "Sesión: " + usuario.nombre;
  }

  // Logout
  cerrarSesion();

  // Render de cards
  const grid = document.getElementById("gridCanciones");
  if (!grid) {
    return;
  }

  for (let i = 0; i < window.CANCIONES.length; i++) {
    const c = window.CANCIONES[i];

    const card = document.createElement("article");
    card.className = "bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow transition";

    const img = document.createElement("img");
    img.src = "assets/img/" + c.portada;
    img.alt = c.titulo + " - " + c.artista;
    img.className = "w-full h-48 object-cover";

    const box = document.createElement("div");
    box.className = "p-4";

    const h3 = document.createElement("h3");
    h3.className = "font-semibold";
    h3.textContent = c.titulo;

    const artista = document.createElement("p");
    artista.className = "text-sm text-slate-600";
    artista.textContent = c.artista;

    const rese = document.createElement("p");
    rese.className = "mt-2 text-sm";
    rese.textContent = c.reseña;

    const punt = document.createElement("p");
    punt.className = "mt-2 text-sm font-medium";
    punt.textContent = "Puntaje: " + c.puntaje + "/5";

    box.appendChild(h3);
    box.appendChild(artista);
    box.appendChild(rese);
    box.appendChild(punt);

    card.appendChild(img);
    card.appendChild(box);

    grid.appendChild(card);
  }
});
