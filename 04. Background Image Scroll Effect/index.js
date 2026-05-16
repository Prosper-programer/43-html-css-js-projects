/**
 * Project: Background Image Scroll Interaction
 * Description: Calculates page scroll offsets to dynamically update the zoom and opacity 
 * of a fixed background image, creating an immersive parallax-lite effect.
 * Part of: 43JS Challenge
 */

// Target the background image element
const bgImageEl = document.getElementById('bg-image');

/**
 * Listens for the scroll event on the window and triggers the update function.
 */
window.addEventListener('scroll', () => {
    updateImage();
});

/**
 * updateImage
 * Calculates the scroll percentage and applies it to CSS properties.
 */
function updateImage() {
    // pageYOffset represents the number of pixels the document is currently scrolled vertically.
    const scrollPos = window.pageYOffset;

    // 1. Calculate Opacity
    // As we scroll down (800px range), the opacity goes from 1 to 0.
    bgImageEl.style.opacity = 1 - (scrollPos / 800);

    // 2. Calculate Background Size (Zoom)
    // Starting at 160% zoom, we decrease the size as we scroll down to focus on content.
    // The division by 12 controls the speed/sensitivity of the zoom.
    bgImageEl.style.backgroundSize = 160 - (scrollPos / 12) + "%";
}
