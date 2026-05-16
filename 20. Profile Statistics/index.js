/**
 * Project: Premium Profile Statistics Logic
 * Description: Animates numbers from zero to a target value defined in the 'data-cell' attribute.
 * Uses a recursive increment system for smooth visual progression.
 */

// Select all elements with the 'counter' class
const counterEl = document.querySelectorAll('.counter');

counterEl.forEach(element => {
    // 1. Initialize starting value
    element.innerText = "0";

    /**
     * incrementCounter
     * A recursive function that adds small steps to the current number 
     * until the target 'data-cell' value is reached.
     */
    function incrementCounter() {
        // Use the '+' unary operator to quickly convert string to number
        let currentNum = +element.innerText.replace('+', '');
        
        // Retrieve the target value from the data attribute
        const targetValue = +element.getAttribute('data-cell');
        
        // Calculate increment size (step). 
        // Dividing by 15 creates a smooth roughly 1.5s animation at 100ms intervals.
        const incrementStep = targetValue / 15;
        
        // Apply the step and round up to avoid floating point issues
        currentNum = Math.ceil(currentNum + incrementStep);
        
        // 2. State Check
        if (currentNum < targetValue) {
            // Update display and schedule the next frame
            element.innerText = `+${currentNum}`;
            setTimeout(incrementCounter, 100);
        } else {
            // Ensure we land exactly on the target value at the end
            element.innerText = `+${targetValue}`;
        }
    }

    // Start the animation for this specific element
    incrementCounter();
});