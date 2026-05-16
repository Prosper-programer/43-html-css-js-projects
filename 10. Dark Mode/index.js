/**
 * Project: Premium Theme Switcher Logic
 * Description: Handles the toggle state and persists the user's theme choice 
 * in the browser's localStorage.
 */

// Select the checkbox input and the body element
const inputEl = document.querySelector('.input');
const bodyEl = document.querySelector('body');

/**
 * Initialization
 * Check for a saved theme preference on page load.
 */
// If the stored value 'mode' exists, parse it and set the checkbox state.
inputEl.checked = JSON.parse(localStorage.getItem('mode'));

// Apply the initial theme based on the stored state immediately
updateBody();

/**
 * updateBody
 * Toggles the 'dark' class on the body. The color transitions are handled via CSS.
 */
function updateBody() {
    if (inputEl.checked) {
        bodyEl.classList.add('dark');
    } else {
        bodyEl.classList.remove('dark');
    }
}

/**
 * Event Listener
 * Trigger the update whenever the checkbox state changes.
 */
inputEl.addEventListener('input', () => {
    updateBody();
    updateLocalStorage();
});

/**
 * updateLocalStorage
 * Saves the current checkbox state as a JSON string for persistence.
 */
function updateLocalStorage() {
    localStorage.setItem('mode', JSON.stringify(inputEl.checked));
}