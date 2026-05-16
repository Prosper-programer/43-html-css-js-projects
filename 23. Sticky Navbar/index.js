/**
 * Project: Premium Sticky Navigation Logic
 * Description: Monitors scroll progress to toggle the navbar's appearance 
 * when the user moves from the hero section to the content area.
 */

// Select display elements from the DOM
const navbarEl = document.getElementById('navbar');
const bottomContainerEl = document.getElementById('blog');

/**
 * Event Listener: scroll
 * Monitors the vertical scroll position (scrollY) and compares it 
 * to the start of the content section.
 */
window.addEventListener('scroll', () => {
    // 1. Calculate the transition threshold
    // We subtract the navbar's own height and a small buffer (50px) 
    // to ensure the transition feels natural and early.
    const threshold = bottomContainerEl.offsetTop - navbarEl.offsetHeight - 50;

    // 2. State Check
    if (window.scrollY > threshold) {
        // Apply the 'active' class to trigger glassmorphic styles
        navbarEl.classList.add('active');
    } else {
        // Remove the class to return to the transparent initial state
        navbarEl.classList.remove('active');
    }
});