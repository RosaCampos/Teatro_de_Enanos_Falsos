const popup = document.getElementById('popupAd');
let mostrarDeNuevo;

const anuncios = [
  { imagen: "imagenes/anuncio07.jpg" },
  { imagen: "imagenes/anuncios004.jpg" },
  { imagen: "imagenes/anuncios01.jpg" }
];

function mostrarPublicidad() {
  const anuncio = anuncios[Math.floor(Math.random() * anuncios.length)];
  popup.querySelector("img").src = anuncio.imagen;
  popup.style.display = 'block';
}

function cerrarPublicidad() {
  popup.style.display = 'none';
  mostrarDeNuevo = setTimeout(() => {
    mostrarPublicidad();
  }, 30000); // vuelve a aparecer en 30 segundos
}

window.addEventListener('load', () => {
  setTimeout(() => {
    mostrarPublicidad();
  }, 5000); // aparece 5 segundos después de cargar la página
});