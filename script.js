// Initialize Lucide Icons
lucide.createIcons();

// Add smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Interactive hover effects on the gamer card
const gamerCard = document.querySelector('.gamer-card');
if (gamerCard) {
    document.addEventListener('mousemove', (e) => {
        // Calculate mouse position relative to center of screen
        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
        
        // Add subtle 3D tilt effect based on mouse position
        gamerCard.style.transform = `translate(-50%, -50%) perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });
    
    // Reset transform on mouse leave
    document.addEventListener('mouseleave', () => {
        gamerCard.style.transform = 'translate(-50%, -50%) perspective(1000px) rotateY(0deg) rotateX(0deg)';
    });
}

// Interactive Mockup Float (follows mouse subtly)
const mockupContainer = document.querySelector('.mockup-container');
if (mockupContainer) {
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 100;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 100;
        
        mockupContainer.style.transform = `rotate(-5deg) translateY(${yAxis}px) translateX(${xAxis}px)`;
    });
}
