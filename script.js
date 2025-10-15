// BITTWOK Technologies - About Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe elements that should animate on scroll
    document.querySelectorAll('.mission-card, .vision-card, .team-member, .ethics-card, .value-card').forEach(el => {
        observer.observe(el);
    });

    // Add staggered animations to hero section elements
    const heroElements = document.querySelectorAll('.headline, .subtext, .hero-ctas');
    heroElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add hover effects for interactive elements
    const hoverElements = document.querySelectorAll('.team-member, .mission-card, .vision-card, .ethics-card, .value-card');
    
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = this.style.transform.replace('translateY(-', 'translateY(-') || 'translateY(-10px)';
            this.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.05)';
        });
    });

    // Initialize particle motion for hero section
    initParticleMotion();
    
    // Initialize map pulse animation
    initMapPulse();
});

function initParticleMotion() {
    // Additional particle effects could be added here
    console.log('Particle motion initialized');
}

function initMapPulse() {
    // Map pulse animation is handled in CSS
    // This function can be expanded for more complex animations
    console.log('Map pulse animation initialized');
}

// Utility function to check if an element is in viewport
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}