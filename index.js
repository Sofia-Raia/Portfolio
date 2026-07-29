// =====================================
// 1. INICIALIZACIÓN Y OBSERVADOR DE SECCIONES (ACTIVE NAV LINK)
// =====================================
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar iconos de Lucide (por si queda alguno en el HTML)
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -50% 0px', // Modificado para que sea más permisivo
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    const href = link.getAttribute('href').replace('#', '');
                    if (href === id) {
                        // Aplica estilos de item activo
                        link.classList.add('bg-primary/10', 'text-primary');
                        link.classList.remove('text-slate-400');
                    } else {
                        // Remueve estilos de item activo
                        link.classList.remove('bg-primary/10', 'text-primary');
                        link.classList.add('text-slate-400');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));

    // REGLA EXTRA: Detectar si llegamos al final de la página (para la sección de Contacto)
    window.addEventListener('scroll', () => {
        // Comprueba si el scroll actual + el alto de la ventana es casi igual al alto total del documento
        if (Math.ceil(window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 10) {
            
            // Apaga todos los links
            navLinks.forEach(link => {
                link.classList.remove('bg-primary/10', 'text-primary');
                link.classList.add('text-slate-400');
            });
            
            // Enciende forzadamente el link de contacto
            const contactLink = document.querySelector('a[href="#contacto"]');
            if (contactLink) {
                contactLink.classList.remove('text-slate-400');
                contactLink.classList.add('bg-primary/10', 'text-primary');
            }
        }
    });
});

// =====================================
// 2. LÓGICA DEL MENÚ MÓVIL
// =====================================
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
        } else {
            // Ocultar menú: agregamos la clase que lo mueve fuera de la pantalla
            sidebar.classList.add('-translate-x-full');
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

// =====================================
// 3. LÓGICA DEL CARRUSEL (SLIDER)
// =====================================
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
    let currentIndex = parseInt(track.getAttribute('data-index')) || 0;

    // Calculamos la nueva posición sumando la dirección (-1 o 1)
    let newIndex = currentIndex + direction;

    // Lógica de bucle infinito:
    if (newIndex >= totalSlides) {
        newIndex = 0;
    } else if (newIndex < 0) {
        newIndex = totalSlides - 1;
    }

    // Movemos el carrusel usando CSS transform
    track.style.transform = `translateX(-${newIndex * 100}%)`;

    // Guardamos el nuevo índice en el HTML
    track.setAttribute('data-index', newIndex);
}

// =====================
// 4. MODAL DE IMÁGENES
// =====================

// Lista de imágenes por proyecto (DEBE COINCIDIR CON EL ORDEN Y NÚMERO EN EL HTML)
const modalImages = [
    // Proyecto 0: Agenda (openModal(0, x))
    [
        "./fotosP1/front1.jpeg",
        "./fotosP1/front2.jpeg",
        "./fotosP1/front3.jpeg",
        "./fotosP1/frontVS.jpeg",
        "./fotosP1/back.jpeg",
        "./fotosP1/baseDeDatos.jpeg"
    ],
    // Proyecto 1: Gestión de Empleados (openModal(1, x))
    [
        "./fotosP2/tabla.jpeg",
        "./fotosP2/formulario.jpeg",
        "./fotosP2/vscode.jpeg",
        "./fotosP2/bd.jpeg"
    ],
    // Proyecto 2: Tienda Online (openModal(2, x))
    [
        "./fotosP3/BACK.jpeg",
        "./fotosP3/FRONT.jpeg",
        "./fotosP3/PANTALLA.jpeg",
        "./fotosP3/BD.jpeg"
    ],
    // Proyecto 3: Food Store (openModal(3, x))
    [
        "./fotosP4/img1.jpeg",
        "./fotosP4/img2.jpeg",
        "./fotosP4/img3.jpeg",
        "./fotosP4/img4.jpeg",
        "./fotosP4/img5.jpeg",
        "./fotosP4/imgCompraExitosa.jpeg"
    ],
    // Proyecto 4: Cursos y Venta (openModal(4, x))
    [
        "./fotosP5/foto1.jpeg",
        "./fotosP5/foto2.jpeg",
        "./fotosP5/foto3.jpeg",
        "./fotosP5/foto4.jpeg"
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