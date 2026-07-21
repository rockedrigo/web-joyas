// ==========================================
// SCRIPTS - MAVS JEWELRY
// Landing Page Interactiva con Validación
// ==========================================

// Validación de Email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validación de Teléfono (formato básico)
function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]{8,}$/;
    return re.test(phone);
}

// Remover clase de validación
function removeValidation(input) {
    input.classList.remove('is-valid', 'is-invalid');
    const errorDiv = input.nextElementSibling;
    if (errorDiv && errorDiv.classList.contains('form-error')) {
        errorDiv.style.display = 'none';
    }
}

// Validación en tiempo real
document.addEventListener('DOMContentLoaded', function() {
    // Validación de campos del formulario de contacto
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const formInputs = contactForm.querySelectorAll('input[required], textarea[required], select[required]');

        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                removeValidation(this);
            });
        });

        // Validación del formulario completo
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            let isValid = true;

            formInputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });

            if (isValid) {
                submitForm(this);
            }
        });
    }

    // Newsletter form (simple)
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');

            if (validateEmail(emailInput.value)) {
                const button = this.querySelector('button');
                const originalText = button.textContent;
                button.textContent = '✓ ¡Suscrito!';
                button.disabled = true;

                setTimeout(() => {
                    emailInput.value = '';
                    button.textContent = originalText;
                    button.disabled = false;
                }, 2000);
            } else {
                alert('Por favor ingresa un correo válido');
            }
        });
    });
});

// Validación de campo individual
function validateField(input) {
    const value = input.value.trim();
    const fieldName = input.name;
    let isValid = true;
    let errorMessage = '';

    // Validación de campos requeridos
    if (!value) {
        isValid = false;
        errorMessage = 'Este campo es obligatorio';
    } else {
        // Validación específica por tipo
        switch(fieldName) {
            case 'email':
                if (!validateEmail(value)) {
                    isValid = false;
                    errorMessage = 'Por favor ingresa un correo válido';
                }
                break;
            case 'phone':
                if (!validatePhone(value)) {
                    isValid = false;
                    errorMessage = 'Por favor ingresa un teléfono válido';
                }
                break;
            case 'subject':
                if (value.length < 3) {
                    isValid = false;
                    errorMessage = 'El asunto debe tener al menos 3 caracteres';
                }
                break;
            case 'message':
                if (value.length < 10) {
                    isValid = false;
                    errorMessage = 'El mensaje debe tener al menos 10 caracteres';
                }
                break;
        }
    }

    // Mostrar o ocultar validación
    if (isValid) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
        const errorDiv = input.nextElementSibling;
        if (errorDiv && errorDiv.classList.contains('form-error')) {
            errorDiv.style.display = 'none';
        }
    } else {
        input.classList.remove('is-valid');
        input.classList.add('is-invalid');
        let errorDiv = input.nextElementSibling;

        if (!errorDiv || !errorDiv.classList.contains('form-error')) {
            errorDiv = document.createElement('div');
            errorDiv.classList.add('form-error');
            input.parentNode.insertBefore(errorDiv, input.nextSibling);
        }
        errorDiv.textContent = errorMessage;
        errorDiv.style.display = 'block';
    }

    return isValid;
}

// Enviar formulario
function submitForm(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    // Cambiar texto del botón
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;

    // Simular envío (en una aplicación real, aquí se haría una petición AJAX)
    setTimeout(() => {
        // Mostrar mensaje de éxito
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success alert-dismissible fade show';
        alertDiv.innerHTML = `
            <i class="fas fa-check-circle me-2"></i>
            <strong>¡Mensaje enviado!</strong> Nos pondremos en contacto pronto.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        form.insertBefore(alertDiv, form.firstChild);

        // Limpiar formulario
        form.reset();

        // Restaurar botón
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;

        // Remover validación visual
        form.querySelectorAll('input, textarea, select').forEach(input => {
            removeValidation(input);
        });

        // Remover alerta después de 5 segundos
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }, 1000);
}

// Smooth scroll para anclas
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const element = document.querySelector(href);
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto de scroll en navbar
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.6)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.4)';
    }
});

// Animación de entrada de elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar cards de productos
document.querySelectorAll('.product-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observar cards de valores
document.querySelectorAll('.value-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});
