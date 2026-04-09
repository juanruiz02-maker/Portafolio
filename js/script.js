/* ==========================================
   PORTFOLIO INTERACTIVITY - OPTIMIZED
   ========================================== */

// 1. SMOOTH SCROLL NAVIGATION
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse?.classList.contains('show')) {
                new bootstrap.Collapse(navbarCollapse).hide();
            }
        }
    });
});

// 2. NAVBAR ACTIVE STATE ON SCROLL
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 200;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
            navLink.classList.add('active');
        }
    });
});

// 3. CONTACT FORM VALIDATION & SUBMISSION
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[type="text"]').value.trim();
        const email = this.querySelector('input[type="email"]').value.trim();
        const message = this.querySelector('textarea').value.trim();

        if (!name || !email || !message) {
            showAlert('Por favor completa todos los campos', 'warning');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showAlert('Email inválido', 'warning');
            return;
        }

        showAlert('¡Mensaje enviado correctamente!', 'success');
        this.reset();
    });
}

// 4. SHOW ALERT FUNCTION
function showAlert(message, type = 'info') {
    const alertHTML = `<div class="alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3" role="alert" style="z-index: 9999; max-width: 500px;">
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`;
    
    const container = document.createElement('div');
    container.innerHTML = alertHTML;
    document.body.appendChild(container);
    
    setTimeout(() => {
        const alert = container.querySelector('.alert');
        if (alert) new bootstrap.Alert(alert).close();
        container.remove();
    }, 5000);
}

// 5. INTERSECTION OBSERVER FOR ANIMATIONS
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;
            if (element.classList.contains('skill-card')) {
                element.style.animation = 'slideInLeft 0.8s ease-out forwards';
            } else if (element.classList.contains('project-card')) {
                element.style.animation = 'slideInRight 0.8s ease-out forwards';
            } else if (element.classList.contains('certificate-card')) {
                element.style.animation = 'slideInLeft 0.8s ease-out forwards';
            }
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card, .project-card, .certificate-card, .contact-card').forEach(el => observer.observe(el));

// 6. ANIMATIONS KEYFRAMES
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInLeft {
        from { opacity: 0; transform: translateX(-50px); }
        to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slideInRight {
        from { opacity: 0; transform: translateX(50px); }
        to { opacity: 1; transform: translateX(0); }
    }
`;
document.head.appendChild(style);

// 7. INITIALIZE ON DOM READY
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio loaded successfully');
});
