/**
 * Project: Button Ripple Effect
 * Description: Captures mouse position relative to the button to set CSS 
 * variables for the starting point of the ripple animation.
 */

// Target the main button element
const btn = document.querySelector('.btn');

/**
 * Event Listener: Mouseover (or Mousemove)
 * Calculates the exact X and Y coordinates within the button.
 */
btn.addEventListener('mouseover', (e) => {
    // 1. Calculate relative Y
    // e.pageY: mouse position relative to the entire document
    // btn.offsetTop: distance from the top of the button to its parent
    const Y = (e.pageY - btn.offsetTop);

    // 2. Calculate relative X
    // e.pageX: mouse position relative to the entire document
    // btn.offsetLeft: distance from the left edge of the button
    const X = (e.pageX - btn.offsetLeft);

    // 3. Update CSS Variables
    // These properties are picked up by the .btn::before pseudo-element in index.css
    btn.style.setProperty("--xPos", X + "px");
    btn.style.setProperty("--yPos", Y + "px");
});