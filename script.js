/* ========================================
   CV Interactivo - Diego Montesdeoca
   Interactive Features & Animations
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Loader
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        initAnimations();
    }, 1500);

    // Particles
    createParticles();

    // Navigation
    setupNavigation();

    // Typewriter
    setupTypewriter();

    // Scroll Animations
    setupScrollAnimations();

    // Skill Bars
    setupSkillBars();

    // Counter Animation
    setupCounters();

    // Back to Top
    setupBackToTop();

    // Portfolio Filters
    setupPortfolioFilters();

    // Lightbox (visor de diseños)
    setupLightbox();

    // Descargar CV (impresión / PDF)
    setupPrint();
});

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Particles
function createParticles() {
    const container = document.getElementById('particles');
    if (!container || prefersReducedMotion) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = Math.random() * 15 + 10 + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        container.appendChild(particle);
    }
}

// Navigation
function setupNavigation() {
    const nav = document.getElementById('nav');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const sections = document.querySelectorAll('.section, .hero');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Active section
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === current) {
                link.classList.add('active');
            }
        });
    });

    // Hamburger
    hamburger.addEventListener('click', () => {
        const isOpen = hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        hamburger.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    // Close mobile menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Abrir menú');
        });
    });
}

// Typewriter
function setupTypewriter() {
    const element = document.getElementById('typewriter');
    if (!element) return;

    const texts = [
        'Diseñador Gráfico y Digital',
        'Contenido para Redes Sociales',
        'Estudiante de Ingeniería en TI',
        'Bachiller con Honores'
    ];

    if (prefersReducedMotion) {
        element.textContent = texts[0];
        return;
    }

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            element.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            element.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 80;
        }

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    setTimeout(type, 1000);
}

// Scroll Animations
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.animate-item').forEach(item => {
        observer.observe(item);
    });
}

// Skill Bars
function setupSkillBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll('.skill-fill');
                fills.forEach(fill => {
                    const width = fill.getAttribute('data-width');
                    setTimeout(() => {
                        fill.style.width = width + '%';
                    }, 300);
                });
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.skill-category').forEach(category => {
        observer.observe(category);
    });
}

// Counter Animation
function setupCounters() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target'));
                    animateCounter(counter, target);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.profile-stats').forEach(stats => {
        observer.observe(stats);
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 1500;
    const stepTime = duration / 50;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// Back to Top
function setupBackToTop() {
    const button = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            button.classList.add('visible');
        } else {
            button.classList.remove('visible');
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Init Animations
function initAnimations() {
    // Trigger hero animations
    document.querySelectorAll('.hero .animate-item').forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('visible');
        }, index * 200);
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Portfolio Filters (un bloque por cliente)
function setupPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.portfolio-project');
    const filtersBar = document.querySelector('.portfolio-filters');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            const filter = btn.getAttribute('data-filter');

            projects.forEach(project => {
                const show = filter === 'all' || project.getAttribute('data-project') === filter;
                project.classList.toggle('is-hidden', !show);
                project.classList.remove('is-entering');
                if (show) {
                    // Las piezas recién mostradas deben verse aunque el observer aún no las haya marcado
                    project.querySelectorAll('.animate-item').forEach(el => el.classList.add('visible'));
                    void project.offsetWidth; // reinicia la animación de entrada
                    project.classList.add('is-entering');
                }
            });

            // Si la barra de filtros quedó fuera de vista, volver a ella
            if (filtersBar) {
                const top = filtersBar.getBoundingClientRect().top;
                if (top < 0) {
                    filtersBar.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
                }
            }
        });
    });
}

// Lightbox: ver cada diseño en tamaño completo
function setupLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    const img = document.getElementById('lightboxImg');
    const clientEl = document.getElementById('lightboxClient');
    const titleEl = document.getElementById('lightboxTitle');
    const descEl = document.getElementById('lightboxDesc');
    const formatEl = document.getElementById('lightboxFormat');
    const counterEl = document.getElementById('lightboxCounter');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    let items = [];
    let index = 0;
    let lastFocus = null;

    // Solo navega entre las piezas visibles (respeta el filtro activo)
    const visibleItems = () => Array.from(
        document.querySelectorAll('.portfolio-project:not(.is-hidden) [data-full]')
    );

    function render() {
        const trigger = items[index];
        if (!trigger) return;
        const full = trigger.getAttribute('data-full');

        img.classList.add('loading');
        img.onload = () => img.classList.remove('loading');
        img.src = full;
        img.alt = `${trigger.getAttribute('data-client')}: ${trigger.getAttribute('data-title')}`;

        clientEl.textContent = trigger.getAttribute('data-client');
        titleEl.textContent = trigger.getAttribute('data-title');
        descEl.textContent = trigger.getAttribute('data-desc');
        formatEl.textContent = trigger.getAttribute('data-format');
        counterEl.textContent = `${index + 1} / ${items.length}`;

        const single = items.length < 2;
        prevBtn.hidden = single;
        nextBtn.hidden = single;

        // Precarga de las vecinas para que la navegación sea fluida
        [index - 1, index + 1].forEach(i => {
            const n = items[(i + items.length) % items.length];
            if (n) new Image().src = n.getAttribute('data-full');
        });
    }

    function open(trigger) {
        items = visibleItems();
        index = Math.max(0, items.indexOf(trigger));
        lastFocus = trigger;
        render();
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
        // Esperar a que el visor sea visible para poder enfocarlo
        setTimeout(() => closeBtn.focus(), 60);
    }

    function close() {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
        if (lastFocus) lastFocus.focus({ preventScroll: true });
    }

    function step(delta) {
        if (items.length < 2) return;
        index = (index + delta + items.length) % items.length;
        render();
    }

    document.querySelectorAll('.portfolio-projects [data-full]').forEach(trigger => {
        trigger.addEventListener('click', () => open(trigger));
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));

    // Clic en el fondo oscuro cierra
    lightbox.addEventListener('click', e => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-figure') || e.target.classList.contains('lightbox-media')) {
            close();
        }
    });

    document.addEventListener('keydown', e => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        else if (e.key === 'ArrowLeft') step(-1);
        else if (e.key === 'ArrowRight') step(1);
        else if (e.key === 'Tab') {
            // Mantener el foco dentro del visor
            const focusables = [closeBtn, prevBtn, nextBtn].filter(b => !b.hidden);
            const i = focusables.indexOf(document.activeElement);
            e.preventDefault();
            const next = e.shiftKey ? (i - 1 + focusables.length) % focusables.length : (i + 1) % focusables.length;
            focusables[next].focus();
        }
    });

    // Deslizar con el dedo en móviles
    let touchX = null;
    let touchY = null;
    lightbox.addEventListener('touchstart', e => {
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
    }, { passive: true });
    lightbox.addEventListener('touchend', e => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        const dy = e.changedTouches[0].clientY - touchY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
        touchX = null;
        touchY = null;
    });
}

// Descargar CV: abre el diálogo de impresión (Guardar como PDF) con la versión imprimible
function setupPrint() {
    // El enlace impreso usa la dirección real donde está publicada la página
    if (location.protocol.startsWith('http')) {
        const base = (location.host + location.pathname).replace(/index\.html$/, '').replace(/\/$/, '');
        document.querySelectorAll('[data-site-url]').forEach(el => {
            const suffix = el.getAttribute('data-suffix');
            el.textContent = suffix ? `${base}/${suffix}` : base;
        });
    }

    document.querySelectorAll('[data-action="print"]').forEach(btn => {
        btn.addEventListener('click', () => window.print());
    });

    window.addEventListener('beforeprint', () => {
        document.querySelectorAll('.animate-item').forEach(el => el.classList.add('visible'));
        document.querySelectorAll('.skill-fill').forEach(fill => {
            fill.style.width = fill.getAttribute('data-width') + '%';
        });
    });
}
