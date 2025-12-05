// 1. Inicializar iconos de Lucide al cargar el documento
document.addEventListener('DOMContentLoaded', () => {
    // Verifica si la librería lucide está cargada antes de intentar crear los iconos
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    } else {
        console.warn('La librería Lucide no se ha cargado correctamente.');
    }
});

// 2. Lógica del Menú Móvil
const menuBtn = document.getElementById('mobile-menu-btn');
const sidebar = document.getElementById('sidebar');
let isMenuOpen = false;

// Solo agregamos los eventos si los elementos existen en el HTML
if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            // Mostrar menú: quitamos la clase que lo oculta
            sidebar.classList.remove('-translate-x-full');
            // Opcional: Añade una clase de fondo si quieres un efecto visual extra
            // sidebar.classList.add('bg-slate-900'); 
        } else {
            // Ocultar menú: agregamos la clase que lo mueve fuera de la pantalla
            sidebar.classList.add('-translate-x-full');
            // sidebar.classList.remove('bg-slate-900');
        }
    });

    // Cerrar el menú automáticamente al hacer clic en un enlace (solo en vista móvil)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 768) { // 768px es el breakpoint 'md' de Tailwind
                sidebar.classList.add('-translate-x-full');
                isMenuOpen = false;
            }
        });
    });
}

// 3. Lógica del Carrusel (Slider)
// Usamos "window.moveCarousel" para hacerlo global y asegurar que el HTML 
// pueda encontrar la función desde los atributos 'onclick' sin problemas de alcance.
window.moveCarousel = function (carouselId, direction) {
    // Buscamos el contenedor específico de imágenes por su ID
    const track = document.getElementById(carouselId);

    // Verificación de seguridad
    if (!track) {
        console.error("Error: No encuentro el carrusel con ID:", carouselId);
        return;
    }

    const slides = track.children; // Las etiquetas <img> dentro del div
    const totalSlides = slides.length;

    // Leemos el índice actual guardado en el atributo personalizado 'data-index'
    // Si no existe, asumimos que estamos en la posición 0
    let currentIndex = parseInt(track.getAttribute('data-index')) || 0;

    // Calculamos la nueva posición sumando la dirección (-1 o 1)
    let newIndex = currentIndex + direction;

    // Lógica de bucle infinito:
    // Si intentamos pasar de la última foto, volvemos a la primera (0)
    if (newIndex >= totalSlides) {
        newIndex = 0;
    }
    // Si intentamos ir antes de la primera foto, vamos a la última
    else if (newIndex < 0) {
        newIndex = totalSlides - 1;
    }

    // Movemos el carrusel usando CSS transform
    // Multiplicamos el índice por 100% para desplazar el ancho completo de una imagen
    track.style.transform = `translateX(-${newIndex * 100}%)`;

    // Guardamos el nuevo índice en el HTML para la próxima vez que se haga clic
    track.setAttribute('data-index', newIndex);
}
// =====================
// MODAL DE IMÁGENES
// =====================

// Lista de imágenes del proyecto (DEBE COINCIDIR CON EL ORDEN DEL CARRUSEL)
const modalImages = [
    [
        "./fotosP1/front1.jpeg",
        "./fotosP1/front2.jpeg",
        "./fotosP1/front3.jpeg",
        "./fotosP1/frontVS.jpeg",
        "./fotosP1/back.jpeg",
        "./fotosP1/baseDeDatos.jpeg"
    ],
    [
        "./fotosP2/tabla.jpeg",
        "./fotosP2/formulario.jpeg",
        "./fotosP2/vscode.jpeg",
        "./fotosP2/bd.jpeg"
    ],
    [
        "./fotosP3/BACK.jpeg",
        "./fotosP3/FRONT.jpeg",
        "./fotosP3/PANTALLA.jpeg",
        "./fotosP3/BD.jpeg"
    ]

];

let currentModalIndex = 0;
let currentModalImgIndex = 0;

// ABRIR MODAL
function openModal(modalNum, index) {
    currentModalIndex = modalNum;
    currentModalImgIndex = index;
    document.getElementById("modal-image").src = modalImages[modalNum][index];
    document.getElementById("modal").classList.remove("hidden");
    document.getElementById("modal").classList.add("flex");
}

// CERRAR MODAL
function closeModal() {
    document.getElementById("modal").classList.add("hidden");
    document.getElementById("modal").classList.remove("flex");
}

// CAMBIAR FOTO DEL MODAL
function changeModalImage(direction) {
    currentModalImgIndex = (currentModalImgIndex + direction + modalImages[currentModalIndex].length) % modalImages[currentModalIndex].length;
    document.getElementById("modal-image").src = modalImages[currentModalIndex][currentModalImgIndex];
}