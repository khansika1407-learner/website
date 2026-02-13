/* ============================================
   PORTFOLIO WEBSITE - JAVASCRIPT FUNCTIONALITY
   ============================================ */

// Wait for DOM to be fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeContactForm();
    initializeScrollAnimations();
});

/* ============================================
   NAVIGATION - Smooth Scrolling
   ============================================ */

function initializeNavigation() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');

    // Add click event listeners to each navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Get the target section ID from href
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            // Smooth scroll to the target section
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ============================================
   CONTACT FORM - Form Validation & Submission
   ============================================ */

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');

    // Handle form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validate form inputs
        if (!validateForm(name, email, message)) {
            return;
        }

        // Show success message
        showSuccessMessage();

        // Reset form fields
        contactForm.reset();

        // Optional: You can also send the form data to a backend service here
        // For now, we're just showing a client-side success message
    });
}

// Validate form inputs
function validateForm(name, email, message) {
    // Check if all fields are filled
    if (!name || !email || !message) {
        showErrorMessage('Please fill in all fields');
        return false;
    }

    // Validate email format using regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showErrorMessage('Please enter a valid email address');
        return false;
    }

    // Check minimum message length
    if (message.length < 10) {
        showErrorMessage('Message must be at least 10 characters long');
        return false;
    }

    return true;
}

// Show success message after form submission
function showSuccessMessage() {
    // Create a success notification
    const notification = document.createElement('div');
    notification.className = 'notification success';
    notification.textContent = '✓ Message sent successfully! Thank you for reaching out.';

    // Add notification to the page
    document.body.appendChild(notification);

    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

// Show error message
function showErrorMessage(message) {
    // Create an error notification
    const notification = document.createElement('div');
    notification.className = 'notification error';
    notification.textContent = '✗ ' + message;

    // Add notification to the page
    document.body.appendChild(notification);

    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

/* ============================================
   SCROLL ANIMATIONS - Fade-in Effects
   ============================================ */

function initializeScrollAnimations() {
    // Get all skill cards and info cards
    const animatedElements = document.querySelectorAll('.skill-card, .info-card, .contact-card, .contact-form');

    // Create an intersection observer to detect when elements come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            // When element enters the viewport, add the animation class
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                // Stop observing this element after it's animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

// Highlight active navigation link based on scroll position
window.addEventListener('scroll', function() {
    updateActiveNavLink();
});

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        // If current scroll position is within this section, mark as active
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    // Remove active class from all links and add to current section's link
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
}

/* ============================================
   NOTIFICATION STYLES (Added via JavaScript)
   ============================================ */

// Create a style tag for notification styles if not already present
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 2000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .notification.success {
        background-color: #10b981;
        color: white;
    }

    .notification.error {
        background-color: #ef4444;
        color: white;
    }

    .notification.fade-out {
        animation: slideOut 0.3s ease;
    }

    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    .fade-in {
        animation: fadeInUp 0.6s ease !important;
    }

    .nav-link.active {
        color: var(--primary-color);
        font-weight: 700;
    }

    .nav-link.active::after {
        width: 100%;
    }

    @media (max-width: 480px) {
        .notification {
            right: 10px;
            left: 10px;
            max-width: none;
        }
    }
`;

document.head.appendChild(style);

/* ============================================
   ADDITIONAL ENHANCEMENTS
   ============================================ */

// Prevent page reload on form submission (already handled in preventDefault)
// Add smooth behavior for external links
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.addEventListener('click', function(e) {
        // Optional: Add analytics tracking here
        console.log('External link clicked: ' + this.href);
    });
});

// Log that JavaScript has loaded successfully
console.log('Portfolio website loaded successfully! ✓');
