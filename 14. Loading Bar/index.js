/**
 * Project: Premium Loading Bar Logic
 * Description: Recursively updates the percentage counter and the progress bar width 
 * every 100ms until it reaches 100%.
 */

// Select the DOM elements for the counter text and the progress bar front
const counterEl = document.querySelector('.counter');
const barEl = document.querySelector('.loading-bar-front');

// Initialize the progress index
let progress = 0;

/**
 * updateProgress
 * Updates the UI and schedules the next increment if not yet at 100%.
 */
function updateProgress() {
    // 1. Update the textual counter
    counterEl.innerText = progress + '%';

    // 2. Update the visual bar width
    barEl.style.width = progress + '%';

    // 3. Increment for the next frame
    progress++;

    // 4. Recursive Termination Condition
    // We continue calling the function as long as we are under 101%
    if (progress <= 100) {
        setTimeout(updateProgress, 50); // Speed set to 50ms for a smoother feel
    }
}

// Initial start of the loading process
updateProgress(); 