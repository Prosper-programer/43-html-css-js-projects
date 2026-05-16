/* 
    Project: Premium 3D Rotating Gallery (Project 42)
    Logic: Orchestrates a spatial navigation engine using CSS 3D transforms. 
    Features auto-rotation, manual navigation, and state-driven perspective.
    Part of: 43JS Challenge
*/

const imageContainer = document.querySelector('.image-container');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

/**
 * Global state for the gallery rotation.
 * x: the current cumulative rotation angle in degrees.
 * timer: handle for the auto-rotation sequence.
 */
let x = 0;
let timer;

/**
 * Core rotation logic:
 * Updates the CSS transform property using the current state angle.
 * Coordinates with the auto-rotation sequence.
 */
function updateGallery() {
    imageContainer.style.transform = `perspective(1000px) rotateY(${x}deg)`;
    
    // Reset timer to ensure smooth transition after manual interaction
    clearTimeout(timer);
    timer = setTimeout(() => {
        x -= 45; // Auto-rotate clockwise (outward from perspective)
        updateGallery();
    }, 4000); // 4-second dwell time for each image
}

// Event Listeners for high-precision manual navigation
prevBtn.addEventListener('click', () => {
    x += 45;
    updateGallery();
});

nextBtn.addEventListener('click', () => {
    x -= 45;
    updateGallery();
});

// Initialize the spatial engine
updateGallery();
