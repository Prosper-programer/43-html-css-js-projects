/**
 * Project: Premium Character Counter Logic
 * Description: Monitors the textarea input in real-time to update character 
 * counts and enforce limits based on the maxlength attribute.
 */

// Select display and input elements from the DOM
const textareaEl = document.getElementById('textarea');
const totalCounterEl = document.getElementById('total-counter');
const remainingCounterEl = document.getElementById('remaining-counter');

/**
 * Event Listener: input
 * 'input' is preferred over 'keyup' as it captures all forms of input, 
 * including copy-pasting and mouse interactions.
 */
textareaEl.addEventListener('input', () => {
    updateCounter();
});

/**
 * updateCounter
 * Syncs the current textarea value length with the two different counter labels.
 */
function updateCounter() {
    // 1. Get length and limit
    const currentLength = textareaEl.value.length;
    const maxLength = textareaEl.getAttribute('maxlength');

    // 2. Update Total Counter
    totalCounterEl.innerText = currentLength;

    // 3. Update Remaining Counter
    // Force a subtraction to get the remaining balance
    remainingCounterEl.innerText = maxLength - currentLength;
}

// Initial UI synchronization to handle any pre-filled browser data
updateCounter();