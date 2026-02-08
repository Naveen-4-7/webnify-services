/**
 * Webnify Services - Main JavaScript
 * Handles navigation, form validation, and interactive features
 */

// ===== Mobile Menu Toggle =====
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.nav-wrapper')) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
});

// ===== Header Scroll Effect =====
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== Contact Form Validation and Submission =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        // Validate name
        if (name === '') {
            showError('nameError', 'Please enter your name');
            isValid = false;
        } else if (name.length < 2) {
            showError('nameError', 'Name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            showError('emailError', 'Please enter your email address');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('emailError', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate phone
        const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
        if (phone === '') {
            showError('phoneError', 'Please enter your phone number');
            isValid = false;
        } else if (!phoneRegex.test(phone)) {
            showError('phoneError', 'Please enter a valid phone number');
            isValid = false;
        }
        
        // Validate message
        if (message === '') {
            showError('messageError', 'Please enter your message');
            isValid = false;
        } else if (message.length < 10) {
            showError('messageError', 'Message must be at least 10 characters');
            isValid = false;
        }
        
        // ===== WHATSAPP SUBMIT (NEW FEATURE) =====
        if (isValid) {

            // Receiver WhatsApp Number (same as your contact page)
            const whatsappNumber = "918870235219";

            // Build formatted message
            const whatsappMessage =
                "New Website Inquiry%0A%0A" +
                "Name: " + encodeURIComponent(name) + "%0A" +
                "Email: " + encodeURIComponent(email) + "%0A" +
                "Phone: " + encodeURIComponent(phone) + "%0A" +
                "Message: " + encodeURIComponent(message);

            // WhatsApp URL
            const whatsappURL =
                "https://wa.me/" + whatsappNumber + "?text=" + whatsappMessage;

            // Open chat
            window.open(whatsappURL, "_blank");

            // Reset form
            contactForm.reset();
        }
    });
    
    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            const errorId = this.id + 'Error';
            const errorElement = document.getElementById(errorId);
            if (errorElement && errorElement.style.display === 'block') {
                validateField(this);
            }
        });
    });
}

function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        errorElement.previousElementSibling.style.borderColor = 'var(--color-error)';
    }
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.style.display = 'none';
        error.textContent = '';
    });
    
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.style.borderColor = '';
    });
}

function validateField(field) {
    const errorId = field.id + 'Error';
    const value = field.value.trim();
    
    // Clear previous error
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.style.display = 'none';
        field.style.borderColor = '';
    }
    
    // Validate based on field type
    switch(field.id) {
        case 'name':
            if (value === '') {
                showError(errorId, 'Please enter your name');
                return false;
            } else if (value.length < 2) {
                showError(errorId, 'Name must be at least 2 characters');
                return false;
            }
            break;
            
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value === '') {
                showError(errorId, 'Please enter your email address');
                return false;
            } else if (!emailRegex.test(value)) {
                showError(errorId, 'Please enter a valid email address');
                return false;
            }
            break;
            
        case 'phone':
            const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
            if (value === '') {
                showError(errorId, 'Please enter your phone number');
                return false;
            } else if (!phoneRegex.test(value)) {
                showError(errorId, 'Please enter a valid phone number');
                return false;
            }
            break;
            
        case 'message':
            if (value === '') {
                showError(errorId, 'Please enter your message');
                return false;
            } else if (value.length < 10) {
                showError(errorId, 'Message must be at least 10 characters');
                return false;
            }
            break;
    }
    
    return true;
}

// ===== (everything below remains unchanged) =====

// Intersection Observer Animations
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.service-card, .feature-box, .pricing-card, .stat-card');
    animateElements.forEach(el => observer.observe(el));
});

// WhatsApp Float Button Animation
const whatsappFloat = document.querySelector('.whatsapp-float');
if (whatsappFloat) {
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        if (currentScroll > 300) {
            whatsappFloat.style.opacity = '1';
            whatsappFloat.style.visibility = 'visible';
        } else {
            whatsappFloat.style.opacity = '0.8';
        }
        lastScroll = currentScroll;
    });
}

// Number Counter Animation
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (element.dataset.suffix || '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (element.dataset.suffix || '');
        }
    }, 16);
}

const statObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const number = entry.target.querySelector('.stat-number');
            if (number && !number.classList.contains('animated')) {
                const target = parseInt(number.textContent);
                number.classList.add('animated');
                animateCounter(number, target);
            }
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', function() {
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => statObserver.observe(card));
});

// Initialize back to top button
// createBackToTopButton(); // Uncomment if you want this feature

// ===== Form Integration with External Services =====
// If you want to integrate with services like Formspree, add this:
// 
// contactForm.setAttribute('action', 'https://formspree.io/f/YOUR_FORM_ID');
// contactForm.setAttribute('method', 'POST');
// 
// Or integrate with your backend API:
// 
// async function submitContactForm(formData) {
//     try {
//         const response = await fetch('/api/contact', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(formData)
//         });
//         return await response.json();
//     } catch (error) {
//         console.error('Error submitting form:', error);
//         return null;
//     }
// }

// Lazy Loading Images
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => img.src = img.dataset.src);
} else {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

console.log('%cWebnify Services', 'color: #20B2AA; font-size: 24px; font-weight: bold;');
