/**
 * Project: Premium Mouse Event Tracker Logic
 * Description: Captures real-time mouse coordinates and updates the UI specifically 
 * for the X and Y positions without expensive DOM rebuilds.
 */

// Target the specific coordinate display elements
const posXEl = document.getElementById('pos-x');
const posYEl = document.getElementById('pos-y');

/**
 * Event Listener: mousemove
 * Listens on the global window object to track mouse movement across the entire screen.
 */
window.addEventListener('mousemove', (event) => {
    // clientX and clientY provide the horizontal and vertical coordinates 
    // of the mouse pointer within the viewport.
    
    // We update only the text content for maximum performance.
    posXEl.innerText = event.clientX;
    posYEl.innerText = event.clientY;
});