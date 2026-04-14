
const menuToggle = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => navMenu.classList.toggle('active'));
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({ behavior: 'smooth' });
            if (navMenu) navMenu.classList.remove('active');
        }
    });
});

const contactButton = document.getElementById('contactBtn');
const aboutButton = document.getElementById('aboutBtn');

if (contactButton) {
    contactButton.addEventListener('click', () => {
        document.getElementById('contact-section').scrollIntoView({ behavior: 'smooth' });
    });
}

if (aboutButton) {
    aboutButton.addEventListener('click', () => {
        document.getElementById('about-section').scrollIntoView({ behavior: 'smooth' });
    });
}

const submitButton = document.querySelector('.submit-btn');
if (submitButton) {
    submitButton.addEventListener('click', function(e) {
        const form = document.querySelector('form');
        const successMessage = document.createElement('p');
        successMessage.textContent = '✓ Message bien reçu ! Je vous répondrai dans les plus brefs délais.';
        successMessage.style.color = '#10b981';
        successMessage.style.marginTop = '1rem';
        successMessage.style.textAlign = 'center';
        successMessage.style.padding = '0.5rem';
        successMessage.style.borderRadius = '10px';
        successMessage.style.backgroundColor = 'rgba(16, 185, 129, 0.1)';
        
        const existingMessage = form.querySelector('.form-success-message');
        if (existingMessage) existingMessage.remove();
        
        successMessage.classList.add('form-success-message');
        form.appendChild(successMessage);
        
        setTimeout(() => {
            successMessage.style.opacity = '0';
            setTimeout(() => successMessage.remove(), 500);
        }, 4000);
    });
}