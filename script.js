// Espera a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Obtener referencias
    const botonToggle = document.getElementById('toggle-info');
    const seccionQuienesSomos = document.getElementById('quienes-somos');

    // 2. Comprobar existencia
    if (botonToggle && seccionQuienesSomos) {
        
        // 3. Añadir el Event Listener
        botonToggle.addEventListener('click', (event) => {
            // Prevenir la navegación del enlace
            event.preventDefault();

            // 4. Alternar las clases 'oculto' y 'visible'
            if (seccionQuienesSomos.classList.contains('visible')) {
                // Si está visible, la ocultamos
                seccionQuienesSomos.classList.remove('visible');
                seccionQuienesSomos.classList.add('oculto');
                botonToggle.textContent = "¿Quiénes Somos?";
            } else {
                // Si está oculta, la mostramos
                // Primero la hacemos 'block' inmediatamente, luego animamos la opacidad y transformación
                seccionQuienesSomos.style.display = 'block';
                // Usamos un pequeño retraso para que la animación CSS funcione correctamente
                setTimeout(() => {
                    seccionQuienesSomos.classList.remove('oculto');
                    seccionQuienesSomos.classList.add('visible');
                    botonToggle.textContent = "Ocultar Información";
                }, 10); // 10ms es suficiente para que el navegador registre el cambio de 'display'
            }
        });
    } else {
        console.error("No se encontraron los elementos con ID 'toggle-info' o 'quienes-somos'.");
    }

    // Smooth scrolling para los enlaces de navegación
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Efecto de aparición gradual para las imágenes
    const images = document.querySelectorAll('.imagen-servicio, .stage-plot-imagen, .mesa-mezcla-imagen');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transform = 'translateY(20px)';
        img.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        imageObserver.observe(img);
    });

    console.log('Speaker Solutions - Sitio web cargado correctamente');
});