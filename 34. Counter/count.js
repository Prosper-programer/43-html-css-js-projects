/* 
    Project: Premium Counter Engine (Project 34)
    Logic: Orchestrates a state-driven numeric sequencer with high-precision 
    visual feedback and color-coded state management.
    Part of: 43JS Challenge
*/

const valueDisplay = document.getElementById('counter-value');
const btnIncrement = document.getElementById('increment');
const btnDecrement = document.getElementById('decrement');
const btnReset = document.getElementById('reset');

// Internal state management
let count = 0;

/**
 * Updates the UI state based on the current numeric value.
 * Handles color-coding for positive, negative, and neutral states.
 */
const updateUI = () => {
    valueDisplay.innerText = count;

    // Apply state-driven styling
    if (count > 0) {
        valueDisplay.className = 'value positive';
    } else if (count < 0) {
        valueDisplay.className = 'value negative';
    } else {
        valueDisplay.className = 'value';
    }
};

// Event Listeners for high-precision interaction
btnIncrement.addEventListener('click', () => {
    count++;
    updateUI();
});

btnDecrement.addEventListener('click', () => {
    count--;
    updateUI();
});

btnReset.addEventListener('click', () => {
    count = 0;
    updateUI();
});

// Initialize the state engine
updateUI();