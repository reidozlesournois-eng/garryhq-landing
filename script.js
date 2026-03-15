// Garry Landing – Interactive Scripts
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'var(--bg-primary)';
                navLinks.style.padding = '2rem';
                navLinks.style.borderTop = '1px solid var(--border-color)';
                navLinks.style.gap = '1.5rem';
                navLinks.style.zIndex = '1000';
            }
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.style.display = 'none';
            }
        });
    });
    
    // Terminal typing effect (optional)
    const terminalCode = document.querySelector('.terminal-body code');
    if (terminalCode) {
        const originalText = terminalCode.textContent;
        terminalCode.textContent = '';
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                terminalCode.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 10);
            }
        }
        // Start typing after a short delay
        setTimeout(typeWriter, 1000);
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add subtle parallax to hero background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.backgroundPosition = `30% ${20 + scrolled * 0.05}%`;
        }
    });
    
    // Animate stack cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.stack-card, .capability-item, .project-card').forEach(el => {
        observer.observe(el);
    });
});