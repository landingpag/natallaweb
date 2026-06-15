/**
 * Natalla Construcción — Main Script
 * Animaciones, interactividad y optimización de performance
 */

// ========== Mobile Menu Toggle ==========
const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.querySelector('.nav__menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Cerrar menú al hacer click en un link
    navMenu.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ========== Scroll Animations (Intersection Observer) ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos con clase fadeInUp
document.querySelectorAll('.stat, .capacity__card, .testimonial__card, .timeline__item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 600ms ease-out, transform 600ms ease-out';
    observer.observe(el);
});

// ========== Smooth Scroll Offset para Fixed Header ==========
const header = document.querySelector('.header');
const headerHeight = header ? header.offsetHeight : 0;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#hero') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - headerHeight;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ========== Form Submission with Formspree ==========
const form = document.getElementById('contact-form');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        try {
            const formData = new FormData(form);

            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                showFormMessage('✓ Propuesta enviada. Te contactaremos en 48 horas.', 'success');
                form.reset();

                // Scroll to top
                setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 500);
            } else {
                showFormMessage('Hubo un error. Intenta nuevamente.', 'error');
            }
        } catch (error) {
            showFormMessage('Error de conexión. Verifica tu internet.', 'error');
            console.error('Form error:', error);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

// ========== Form Message Display ==========
function showFormMessage(message, type) {
    // Remover mensaje anterior si existe
    const existingMsg = document.querySelector('.form-message');
    if (existingMsg) existingMsg.remove();

    const msgEl = document.createElement('div');
    msgEl.className = `form-message form-message--${type}`;
    msgEl.textContent = message;
    msgEl.style.cssText = `
        padding: 16px;
        margin: 16px 0;
        border-radius: 4px;
        text-align: center;
        font-weight: 600;
        animation: fadeInUp 300ms ease-out;
        ${type === 'success'
            ? 'background: #e8f5e9; color: #2e7d32;'
            : 'background: #ffebee; color: #c62828;'}
    `;

    form.insertBefore(msgEl, form.firstChild);

    // Auto-remove mensaje de éxito después de 5 segundos
    if (type === 'success') {
        setTimeout(() => msgEl.remove(), 5000);
    }
}

// ========== Parallax Sutil en Hero ==========
const hero = document.querySelector('.hero');

if (hero && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            const heroOverlay = hero.querySelector('.hero__overlay');
            if (heroOverlay) {
                heroOverlay.style.transform = `translateY(${scrollY * 0.5}px)`;
            }
        }
    }, { passive: true });
}

// ========== Active Nav Link Highlight ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - headerHeight - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
            link.style.color = 'var(--color-primary)';
        } else {
            link.style.color = 'var(--color-dark)';
        }
    });
}, { passive: true });

// ========== Respeta Reduced Motion ==========
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
}

// ========== Performance: Lazy Load Images ==========
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========== Form Input Focus Style ==========
document.querySelectorAll('.form__input').forEach(input => {
    input.addEventListener('focus', function() {
        this.style.boxShadow = '0 0 0 3px rgba(255, 176, 0, 0.1)';
    });

    input.addEventListener('blur', function() {
        this.style.boxShadow = 'none';
    });
});

// ========== Prevent Layout Shift on Scroll ==========
document.addEventListener('DOMContentLoaded', () => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
        document.documentElement.style.scrollbarGutter = 'stable';
    }
});

// ========== Keyboard Navigation ==========
document.addEventListener('keydown', (e) => {
    // ESC para cerrar menú móvil
    if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }
});

console.log('✓ Natalla Construcción — Sitio Premium Cargado');
