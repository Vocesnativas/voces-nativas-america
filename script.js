// VOCES NATIVAS DE AMÉRICA · Interacciones principales

const header = document.querySelector("header");
const menuToggle = document.getElementById("menuToggle");
const menuPrincipal = document.getElementById("menuPrincipal");
const btnArriba = document.getElementById("btnArriba");

// Menú adaptable para celulares
if (menuToggle && menuPrincipal) {
  menuToggle.addEventListener("click", () => {
    const abierto = menuPrincipal.classList.toggle("abierto");
    menuToggle.setAttribute("aria-expanded", String(abierto));
    menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    menuToggle.textContent = abierto ? "✕" : "☰";
  });

  menuPrincipal.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      menuPrincipal.classList.remove("abierto");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      menuToggle.textContent = "☰";
    });
  });
}

// Apariencia de la cabecera y botón para volver arriba
function actualizarDesplazamiento() {
  const desplazado = window.scrollY > 45;
  if (header) {
    header.style.background = desplazado ? "#062f24" : "rgba(6,39,30,.96)";
    header.style.boxShadow = desplazado ? "0 5px 22px rgba(0,0,0,.2)" : "none";
  }
  if (btnArriba) {
    btnArriba.style.display = window.scrollY > 450 ? "block" : "none";
  }
}
window.addEventListener("scroll", actualizarDesplazamiento, { passive: true });
actualizarDesplazamiento();

if (btnArriba) {
  btnArriba.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Animación discreta de las tarjetas, con alternativa para navegadores compatibles
const tarjetas = document.querySelectorAll(".card");
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas, observer) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });

  tarjetas.forEach((tarjeta) => observador.observe(tarjeta));
} else {
  tarjetas.forEach((tarjeta) => tarjeta.classList.add("visible"));
}

// El buscador se activa cuando su módulo esté presente en la página.
const campoBusqueda = document.getElementById("buscarLengua");
const botonBuscar = document.getElementById("btnBuscar");
if (campoBusqueda && botonBuscar) {
  const buscarLengua = () => {
    const termino = campoBusqueda.value.trim().toLocaleLowerCase("es");
    const destinos = ["wayuunaiki", "quechua", "aimara", "náhuatl", "nahuatl", "guaraní", "guarani"];
    if (destinos.includes(termino)) {
      document.getElementById("lenguas")?.scrollIntoView({ behavior: "smooth" });
    } else if (termino) {
      alert("Todavía estamos ampliando el catálogo. Pronto encontrarás más lenguas.");
    }
  };
  botonBuscar.addEventListener("click", buscarLengua);
  campoBusqueda.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") buscarLengua();
  });
}
