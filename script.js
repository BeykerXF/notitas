// --- NAVEGACIÓN ENTRE SECCIONES ---
function openSection(id) {
    const music = document.getElementById('bg-music');
    const btnIcon = document.getElementById('btn-icon');

    // Reproducir música al entrar si está pausada
    if (music && music.paused) {
        music.play().then(() => {
            btnIcon.src = "img/pause.png";
        }).catch(e => console.log("Interacción requerida"));
    }

    // LÍNEA AÑADIDA: Ocultar el título aniversario
    if (document.querySelector('header')) document.querySelector('header').style.display = 'none';

    document.getElementById('home').style.display = 'none';
    
    // Quitamos la clase active de todas las secciones
    document.querySelectorAll('.section').forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none'; // Asegura que no ocupen espacio
    });

    const targetSection = document.getElementById(id);
    targetSection.classList.add('active');
    targetSection.style.display = 'block'; // Asegura visibilidad

    // REFUERZO PARA EL WRAPPED: Reinicia animaciones de las tarjetas al entrar
    if (id === 'wrapped') {
        const cards = targetSection.querySelectorAll('.stat-card');
        cards.forEach((card, index) => {
            card.style.animation = 'none';
            card.offsetHeight; // Truco para reiniciar el flujo del navegador
            card.style.animation = `cardAppear 0.6s ease ${index * 0.1}s backwards`;
        });
    }
}

// --- CONTROL DE MÚSICA (PLAY/PAUSE CON IMAGEN) ---
function toggleMusic() {
    const music = document.getElementById('bg-music');
    const btnIcon = document.getElementById('btn-icon');
    
    if (music.paused) {
        music.play();
        btnIcon.src = "img/pause.png";
    } else {
        music.pause();
        btnIcon.src = "img/play.png";
    }
}

function goHome() {
    const active = document.querySelector('.section.active');
    
    // LÍNEA AÑADIDA: Volver a mostrar el título aniversario
    if (document.querySelector('header')) document.querySelector('header').style.display = 'block';

    if (active) {
        // --- LÍNEA AÑADIDA: Cerramos todas las curiosidades al salir ---
        document.querySelectorAll('.curiosity-item').forEach(item => item.classList.remove('active'));

        active.style.animation = 'exitSection .5s ease forwards';
        setTimeout(() => {
            active.classList.remove('active');
            active.style.animation = '';
            active.style.display = 'none';
            document.getElementById('home').style.display = 'flex';
        }, 500);
    } else {
        // Caso de seguridad por si no hay sección activa
        document.getElementById('home').style.display = 'flex';
        document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    }
    
    // Quitamos desenfoques si el reproductor estaba expandido
    document.body.classList.remove('blur-all');
}

// --- MODAL DE FOTOS ---
function openModal(src) {
    const m = document.getElementById('modal');
    document.getElementById('modalImg').src = src;
    m.classList.add('active');
}

// --- LÓGICA DE LA CARTA ---
const envelope = document.getElementById('main-envelope');
document.addEventListener('click', (e) => {
    if (e.target.closest(".heart-icon")) {
        envelope.classList.toggle('open-all');
    } 
    else if (envelope && envelope.classList.contains('open-all') && !e.target.closest(".container-letter")) {
        envelope.classList.remove('open-all');
    }
});

// --- FUNCIÓN PARA CURIOSIDADES (ACORDEÓN) ---
function toggleAnswer(element) {
    const items = document.querySelectorAll('.curiosity-item');
    
    items.forEach(item => {
        if (item === element) {
            item.classList.toggle('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// --- ACTUALIZACIÓN FINAL: REPRODUCTOR CENTRADO, OSCURO Y CON BLUR ---
const playerContainer = document.getElementById('player-container');
const playBtn = document.getElementById('play-pause-btn');

playerContainer.addEventListener('click', (e) => {
    // Si el clic NO fue en el botón de play, manejamos la expansión
    if (!playBtn.contains(e.target)) {
        const isExpanded = playerContainer.classList.toggle('expanded');
        
        if (isExpanded) {
            // Añadimos la clase blur al body para desenfocar y oscurecer el fondo
            document.body.classList.add('blur-all');
        } else {
            // Quitamos el efecto al minimizar
            document.body.classList.remove('blur-all');
        }
    }
});

// El botón de play/pause funciona de forma independiente
playBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita que el contenedor se expanda/cierre al dar play
    toggleMusic();
});

// --- GENERADOR DE CORAZONES FLOTANTES ---
function createFloatingHearts() {
    const container = document.getElementById('hearts-container');
    const heartCount = 15; // Cantidad regular

    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('img');
            heart.src = 'img/H.png';
            heart.classList.add('floating-heart');
            
            // Posición horizontal aleatoria
            heart.style.left = Math.random() * 100 + 'vw';
            
            // Tamaño aleatorio sutil para variedad (alrededor de 40px)
            const size = Math.random() * (50 - 30) + 30;
            heart.style.width = size + 'px';
            
            // Duración de la animación aleatoria
            const duration = Math.random() * (15 - 8) + 8;
            heart.style.animationDuration = duration + 's';
            
            // Retraso aleatorio para que no salgan todos a la vez
            heart.style.animationDelay = Math.random() * 10 + 's';

            container.appendChild(heart);
        }, i * 500); // Aparecen gradualmente al inicio
    }
}

// Llamar a la función al cargar la página
window.addEventListener('DOMContentLoaded', createFloatingHearts);

// --- FUNCIÓN DE REPRODUCCIÓN SEGURA ---
function playMusic() {
    const music = document.getElementById('bg-music');
    const btnIcon = document.getElementById('btn-icon');

    if (music && music.paused) {
        music.play().then(() => {
            btnIcon.src = "img/pause.png";
        }).catch(e => {
            console.log("El navegador bloqueó el auto-play. Esperando interacción...");
        });
    }
}

// AGREGAR ESTO AL FINAL: Intenta reproducir al primer clic en cualquier parte del cuerpo
document.body.addEventListener('click', () => {
    playMusic();
}, { once: true }); // 'once: true' hace que solo se ejecute la primera vez

function goHome() {
    const header = document.querySelector('header');
    
    // Mostramos el Header con un efecto suave
    if (header) {
        header.style.display = 'block';
        header.style.animation = 'none'; // Reiniciamos animación
        header.offsetHeight; // Truco de refresco
        header.style.animation = 'fadeInHeader 0.8s ease forwards';
    }

    // Cerramos curiosidades
    document.querySelectorAll('.curiosity-item').forEach(item => item.classList.remove('active'));

    // Ocultamos todas las secciones
    document.querySelectorAll('.section').forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none'; 
    });

    // Mostramos el home con su animación original
    const home = document.getElementById('home');
    if (home) {
        home.style.display = 'flex';
        home.style.animation = 'sectionIn 0.5s ease';
    }
    
    // Quitamos desenfoques
    document.body.classList.remove('blur-all');
}

function showTab(tabId) {
    // 1. Ocultamos el header (Aniversario) solo si entramos a las pestañas nuevas
    const header = document.querySelector('header');
    if (tabId === 'scanner' || tabId === 'calendario' || tabId === 'together') {
        header.style.display = 'none';
    } else {
        header.style.display = 'block'; // Se muestra en home, fotos, etc.
    }

    // 2. Ocultamos TODAS las secciones antes de mostrar la elegida
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });

    // 3. Mostramos la sección seleccionada
    const activeSection = document.getElementById(tabId);
    if (activeSection) {
        activeSection.classList.add('active');
        activeSection.style.display = 'block';
    }
}