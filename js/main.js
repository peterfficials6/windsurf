// ============================================
// PORTFOLIO FILTER FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Portfolio filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');

            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            // Filter portfolio items
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 10);
                } else {
                    item.style.display = 'none';
                    item.style.opacity = '0';
                }
            });
        });
    });

    // Set initial filter button as active
    if (filterButtons.length > 0) {
        filterButtons[0].classList.add('active');
    }
});

// ============================================
// CONTACT FORM HANDLER
// ============================================

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        // Basic validation
        if (!data.name || !data.email || !data.subject || !data.message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission (replace with actual backend API call)
        console.log('Form submitted:', data);

        // Show success message
        showFormMessage('Thank you! Your message has been sent successfully. I\'ll get back to you soon!', 'success');

        // Reset form
        this.reset();

        // Clear message after 5 seconds
        setTimeout(() => {
            const formMessage = document.getElementById('formMessage');
            if (formMessage) {
                formMessage.classList.remove('success', 'error');
                formMessage.textContent = '';
            }
        }, 5000);
    });
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.classList.add(type);
    }
}

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// ACTIVE NAVIGATION LINK HANDLER
// ============================================

function setActiveNavLink() {
    const currentLocation = location.pathname;
    const menuItems = document.querySelectorAll('.nav-menu a');

    menuItems.forEach(item => {
        item.classList.remove('active');
        
        // Get the href and normalize it
        const href = item.getAttribute('href');
        const itemPath = href.split('/').pop() || 'index.html';
        const currentPage = currentLocation.split('/').pop() || 'index.html';

        if (itemPath === currentPage || 
            (itemPath === 'index.html' && currentPage === '')) {
            item.classList.add('active');
        }
    });
}

// Set active link on page load
setActiveNavLink();

// ============================================
// SCROLL ANIMATION
// ============================================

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

// Observe elements for animation
document.querySelectorAll('.project-card, .skill-item, .education-item, .portfolio-item, .service-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Add to-top button functionality
function createToTopButton() {
    const button = document.createElement('button');
    button.id = 'toTopBtn';
    button.innerHTML = '↑';
    button.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background-color: #6366f1;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
        cursor: pointer;
        display: none;
        z-index: 999;
        transition: all 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'block';
        } else {
            button.style.display = 'none';
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    button.addEventListener('mouseover', () => {
        button.style.backgroundColor = '#4f46e5';
        button.style.transform = 'scale(1.1)';
    });

    button.addEventListener('mouseout', () => {
        button.style.backgroundColor = '#6366f1';
        button.style.transform = 'scale(1)';
    });
}

createToTopButton();

// ============================================
// LIGHTBOX FUNCTIONALITY (optional)
// ============================================

function initLightbox() {
    const images = document.querySelectorAll('.portfolio-image img');
    
    images.forEach(img => {
        img.addEventListener('click', function() {
            // Create a modal for larger image view
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.9);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 1000;
                cursor: pointer;
            `;
            
            const img_clone = this.cloneNode(true);
            img_clone.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
            `;
            
            const closeBtn = document.createElement('button');
            closeBtn.innerHTML = '×';
            closeBtn.style.cssText = `
                position: absolute;
                top: 20px;
                right: 30px;
                background: none;
                border: none;
                color: white;
                font-size: 40px;
                cursor: pointer;
            `;
            
            modal.appendChild(img_clone);
            modal.appendChild(closeBtn);
            document.body.appendChild(modal);
            
            const closeModal = () => {
                modal.remove();
            };
            
            modal.addEventListener('click', closeModal);
            closeBtn.addEventListener('click', closeModal);
        });
    });
}

initLightbox();

// ============================================
// LOCAL STORAGE FOR FORM DATA
// ============================================

if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea, select');

    // Load saved form data
    inputs.forEach(input => {
        const savedValue = localStorage.getItem(`form_${input.id}`);
        if (savedValue) {
            input.value = savedValue;
        }

        // Save form data on input
        input.addEventListener('input', function() {
            localStorage.setItem(`form_${this.id}`, this.value);
        });
    });

    // Clear local storage after successful submission
    const originalSubmit = contactForm.onsubmit;
    contactForm.addEventListener('submit', function(e) {
        if (contactForm.checkValidity()) {
            inputs.forEach(input => {
                localStorage.removeItem(`form_${input.id}`);
            });
        }
    });
}
