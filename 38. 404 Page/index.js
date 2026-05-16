/**
 * Project: 404 Page Logic
 * Description: Adds a subtle mouse move parallax effect to the container.
 */

const container = document.querySelector('.container');

// Subtle 3D tilt effect on mousemove
document.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 768) return;
    const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
    
    container.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Reset tilt on mouseleave
document.addEventListener('mouseleave', () => {
    if (window.innerWidth <= 768) return;
    container.style.transform = `rotateY(0deg) rotateX(0deg)`;
    container.style.transition = 'transform 0.5s ease';
});

// Remove transition on enter to make it responsive
document.addEventListener('mouseenter', () => {
    if (window.innerWidth <= 768) return;
    container.style.transition = 'none';
});
