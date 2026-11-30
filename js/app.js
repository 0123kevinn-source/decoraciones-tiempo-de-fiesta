// MENÚ ADAPTABLE PARA CELULARES
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
        const abierto = menu.classList.toggle("abierto");
        menuToggle.setAttribute("aria-expanded", String(abierto));
        menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    menu.querySelectorAll("a").forEach(enlace => {
        enlace.addEventListener("click", () => {
            menu.classList.remove("abierto");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
        });
    });

    document.addEventListener("click", evento => {
        if (!menu.contains(evento.target) && !menuToggle.contains(evento.target)) {
            menu.classList.remove("abierto");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menú");
        }
    });
}

// AÑO AUTOMÁTICO
const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();

// GALERÍA PROFESIONAL
(() => {
    const imagenes = [...document.querySelectorAll(".galeria-item img")];
    if (!imagenes.length) return;

    let indiceActual = 0;
    let inicioX = 0;

    const visor = document.createElement("div");
    visor.className = "lightbox";
    visor.innerHTML = `
        <button class="lightbox-cerrar" aria-label="Cerrar imagen">&times;</button>
        <button class="lightbox-anterior" aria-label="Fotografía anterior">&#10094;</button>
        <img class="lightbox-imagen" src="" alt="">
        <button class="lightbox-siguiente" aria-label="Fotografía siguiente">&#10095;</button>
        <p class="lightbox-descripcion"></p>
        <span class="lightbox-contador"></span>
    `;

    visor.setAttribute("role", "dialog");
    visor.setAttribute("aria-modal", "true");
    visor.setAttribute("aria-label", "Galería de fotografías");
    visor.hidden = true;
    document.body.appendChild(visor);

    const imagenAmpliada = visor.querySelector(".lightbox-imagen");
    const descripcion = visor.querySelector(".lightbox-descripcion");
    const contador = visor.querySelector(".lightbox-contador");
    const cerrar = visor.querySelector(".lightbox-cerrar");
    const anterior = visor.querySelector(".lightbox-anterior");
    const siguiente = visor.querySelector(".lightbox-siguiente");

    function mostrarImagen(indice) {
        indiceActual = (indice + imagenes.length) % imagenes.length;
        const imagen = imagenes[indiceActual];

        imagenAmpliada.src = imagen.src;
        imagenAmpliada.alt = imagen.alt;
        descripcion.textContent = imagen.alt || "Decoraciones Tiempo de Fiesta";
        contador.textContent = `${indiceActual + 1} / ${imagenes.length}`;
    }

    function abrirImagen(indice) {
        mostrarImagen(indice);
        visor.hidden = false;
        document.body.classList.add("lightbox-activo");
        cerrar.focus();
    }

    function cerrarImagen() {
        visor.hidden = true;
        document.body.classList.remove("lightbox-activo");
        imagenAmpliada.src = "";
    }

    function irAnterior() {
        mostrarImagen(indiceActual - 1);
    }

    function irSiguiente() {
        mostrarImagen(indiceActual + 1);
    }

    imagenes.forEach((imagen, indice) => {
        imagen.style.cursor = "zoom-in";
        imagen.addEventListener("click", () => abrirImagen(indice));
    });

    cerrar.addEventListener("click", cerrarImagen);
    anterior.addEventListener("click", irAnterior);
    siguiente.addEventListener("click", irSiguiente);

    visor.addEventListener("click", evento => {
        if (evento.target === visor) cerrarImagen();
    });

    document.addEventListener("keydown", evento => {
        if (visor.hidden) return;

        if (evento.key === "Escape") cerrarImagen();
        if (evento.key === "ArrowLeft") irAnterior();
        if (evento.key === "ArrowRight") irSiguiente();
    });

    // DESLIZAR EN PANTALLAS TÁCTILES
    visor.addEventListener("touchstart", evento => {
        inicioX = evento.changedTouches[0].screenX;
    }, { passive: true });

    visor.addEventListener("touchend", evento => {
        const diferencia = evento.changedTouches[0].screenX - inicioX;

        if (Math.abs(diferencia) < 50) return;

        if (diferencia > 0) {
            irAnterior();
        } else {
            irSiguiente();
        }
    }, { passive: true });
})();

// ANIMACIONES AL ENTRAR EN PANTALLA
(() => {
    const tarjetas = document.querySelectorAll(".servicio-card");
    if (!tarjetas.length) return;

    if (!("IntersectionObserver" in window)) {
        tarjetas.forEach(tarjeta => tarjeta.classList.add("visible"));
        return;
    }

    document.documentElement.classList.add("animaciones-listas");

    tarjetas.forEach((tarjeta, indice) => {
        tarjeta.style.transitionDelay = `${indice * 120}ms`;
    });

    const observador = new IntersectionObserver((entradas, observer) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observer.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.15
    });

    tarjetas.forEach(tarjeta => observador.observe(tarjeta));
})();

// NAVEGACIÓN SUAVE SIN MOSTRAR NUMERALES EN LA URL
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
    enlace.addEventListener("click", evento => {
        const destino = document.querySelector(enlace.getAttribute("href"));
        if (!destino) return;

        evento.preventDefault();

        destino.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        // Limpia el numeral de la dirección del navegador
        history.replaceState(null, "", window.location.pathname + window.location.search);
    });
});
