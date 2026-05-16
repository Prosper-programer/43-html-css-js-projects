/**
 * Project: Heart Trail Animation Logic
 * Description: Captures mouse coordinates to generate heart particles 
 * with randomized sizes and automatic cleanup.
 */

// Target the body element for event listening and element injection
const bodyEl = document.querySelector('body');

/**
 * Event Listener: mousemove
 * Fires whenever the user moves their cursor across the viewport.
 */
bodyEl.addEventListener('mousemove', (e) => {
    // 1. Capture exact mouse coordinates within the body
    const xPos = e.offsetX;
    const yPos = e.offsetY;

    // 2. Randomize particle size
    // Generates a random value between 0 and 100 for variety.
    const size = Math.random() * 100;

    // 3. Create a new heart particle (span)
    const heartEl = document.createElement('span');

    // 4. Apply calculated positions and sizes
    heartEl.style.left = xPos + 'px';
    heartEl.style.top = yPos + 'px';
    heartEl.style.width = size + 'px';
    heartEl.style.height = size + 'px';

    // 5. Inject the heart into the DOM
    bodyEl.appendChild(heartEl);

    // 6. Memory Cleanup
    // Automatically removes the heart after its CSS animation (3s) finishes.
    setTimeout(() => {
        heartEl.remove();
    }, 3000);
});