/**
 * Project: Auto Writer Logic
 * Description: Creates a typewriter effect by cycling through a list of careers.
 * Part of: 43JS Challenge
 */

const containerEl = document.querySelector('.container');

// List of careers to cycle through (Fixed spelling)
const careers = ["YouTuber", "Web Developer", "Instructor", "Programmer"];

let careerIndex = 0;
let characterIndex = 0;

// Initialize the animation
updateText();

/**
 * Updates the text content dynamically by adding one character at a time.
 */
function updateText() {
    characterIndex++;

    // Wrap the dynamic part in a span for specific styling (like the cursor)
    containerEl.innerHTML = `
        <h1>I am a <span>${careers[careerIndex].slice(0, characterIndex)}</span></h1>
    `;

    // If the full word is typed, move to the next career
    if (characterIndex === careers[careerIndex].length) {
        careerIndex++;
        characterIndex = 0;
    }

    // Reset loop if at the end of the careers array
    if (careerIndex === careers.length) {
        careerIndex = 0;
    }

    // Call the function again after a delay (typing speed)
    setTimeout(updateText, 250);
}



