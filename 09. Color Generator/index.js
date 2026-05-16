/**
 * Project: Random Color Grid Generator Logic
 * Description: Generates a grid of random hex colors and provides clipboard copy functionality.
 * Part of: 43JS Challenge
 */

// Target the main container where cards will be injected
const containerEl = document.querySelector('.container');

/**
 * Initialization: Generate 30 initial color containers
 */
for (let index = 0; index < 30; index++) {
    const colorContainer = document.createElement('div');
    colorContainer.classList.add('color-container');
    containerEl.appendChild(colorContainer);
}

// Select all the newly created containers
const colorContainerEls = document.querySelectorAll('.color-container');

/**
 * generateColors
 * Assigns a random color to each container and sets up the click-to-copy event.
 */
function generateColors() {
    colorContainerEls.forEach((el) => {
        const newColorCode = randomColor();
        const hexCode = "#" + newColorCode;
        
        // Apply background and text
        el.style.backgroundColor = hexCode;
        el.innerText = hexCode;

        // Add Click-to-Copy functionality
        el.addEventListener('click', () => {
            copyToClipboard(hexCode);
            showCopyFeedback(el);
        });
    });
}

/**
 * randomColor
 * Generates a random 6-character hex code.
 */
function randomColor() {
    const chars = "0123456789abcdef";
    const colorCodeLength = 6;
    let color = "";
    for (let i = 0; i < colorCodeLength; i++) {
        const randomNum = Math.floor(Math.random() * chars.length);
        color += chars.substring(randomNum, randomNum + 1);
    }
    return color;
}

/**
 * copyToClipboard
 * Copies the hex code to the user's clipboard using the modern Clipboard API.
 */
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log(`Copied ${text} to clipboard!`);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

/**
 * showCopyFeedback
 * Briefly changes the text to "Copied!" for user feedback.
 */
function showCopyFeedback(el) {
    const originalText = el.innerText;
    el.innerText = "COPIED!";
    setTimeout(() => {
        el.innerText = originalText;
    }, 1000);
}

// Initial Call
generateColors();
