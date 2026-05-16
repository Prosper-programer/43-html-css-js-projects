/**
 * Project: Premium Tip Calculator Logic
 * Description: Manages the financial computation for service gratuity.
 * Features high-precision rounding and currency formatting.
 */

// Select display and input elements from the DOM
const billInput = document.getElementById('bill');
const tipInput = document.getElementById('tip');
const totalDisplay = document.getElementById('total');
const calcBtn = document.getElementById('calculate');

/**
 * calculateTotal
 * Retrieves the raw input values, calculates the tip, and updates 
 * the total display with formatted currency.
 */
function calculateTotal() {
    // 1. Parsing input values (using parseFloat for decimal precision)
    const billValue = parseFloat(billInput.value);
    const tipPercentage = parseFloat(tipInput.value);

    // Guard clause: handle empty or invalid inputs
    if (isNaN(billValue) || isNaN(tipPercentage)) {
        totalDisplay.innerText = "$0.00";
        return;
    }

    // 2. Mathematical Formula
    // Total = Bill * (1 + (Tip / 100))
    const totalValue = billValue * (1 + tipPercentage / 100);

    // 3. Update DOM with formatted currency (fixed to 2 decimal places)
    totalDisplay.innerText = `$${totalValue.toFixed(2)}`;
}

/**
 * Event Listener: Calculate
 * Link the button to the calculation logic.
 */
calcBtn.addEventListener('click', calculateTotal);