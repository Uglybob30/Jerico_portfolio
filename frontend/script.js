document.addEventListener('DOMContentLoaded', () => {
    /* ==============================================
       Mobile Navigation Toggle
       ============================================== */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Simple animation for hamburger icon could be added here
        const hamburger = document.querySelector('.hamburger');
        hamburger.classList.toggle('is-active');
    });

    // Close menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    /* ==============================================
       Scroll Effects for Navbar
       ============================================== */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    /* ==============================================
       Intersection Observer for Animations
       ============================================== */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'show' class which triggers the CSS transition
                entry.target.classList.add('show');
                // Optional: Stop observing once revealed to keep it showing
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select all elements with the 'hidden' class
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach(el => observer.observe(el));

    /* ==============================================
       Contact Form Submission
       ============================================== */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Basic validation
            if (!name || !email || !message) {
                formStatus.textContent = 'Please fill out all fields.';
                formStatus.style.color = '#ff6b6b';
                return;
            }

            // Real submission to Render Backend
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Replace this with your actual Render backend URL after deployment
            // e.g., 'https://your-portfolio-backend.onrender.com/api/contact'
            const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
                ? 'http://localhost:5000/api/contact'
                : 'https://your-render-backend-url.onrender.com/api/contact';

            fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, message }),
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    formStatus.textContent = `Thank you, ${name}! Your message has been sent successfully.`;
                    formStatus.style.color = 'var(--accent-1)';
                    contactForm.reset();
                } else {
                    formStatus.textContent = data.message || 'Something went wrong. Please try again.';
                    formStatus.style.color = '#ff6b6b';
                }
            })
            .catch(error => {
                console.error('Error:', error);
                formStatus.textContent = 'Connection error. Please try again later.';
                formStatus.style.color = '#ff6b6b';
            })
            .finally(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Clear message after 5 seconds
                setTimeout(() => {
                    formStatus.textContent = '';
                }, 5000);
            });
        });
    }
});
