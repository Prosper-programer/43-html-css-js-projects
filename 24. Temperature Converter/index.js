/**
 * Project: Premium Temperature Converter Logic
 * Description: Handles real-time conversion between thermal units using 
 * established scientific formulas.
 */

// Select display and input elements from the DOM
const celsiusEl = document.getElementById('celsius');
const fahrenheitEl = document.getElementById('fahrenheit');
const kelvinEl = document.getElementById('kelvin');

/**
 * computeTemp
 * Triggered on every 'input' event. Identifies the source unit and 
 * calculates the corresponding values for the other two.
 * 
 * @param {Event} event - The input event from the HTML.
 */
function computeTemp(event) {
    // Convert the target value string to a floating point number
    const val = parseFloat(event.target.value);
    const source = event.target.id;

    // Guard clause: if input is empty, clear other fields
    if (isNaN(val)) {
        if (source !== 'celsius') celsiusEl.value = '';
        if (source !== 'fahrenheit') fahrenheitEl.value = '';
        if (source !== 'kelvin') kelvinEl.value = '';
        return;
    }

    // Mathematical Constants
    const KELVIN_CONSTANT = 273.15;

    /**
     * Conversion Formula Logic
     * Celsius is used as the base bridge for calculations.
     */
    switch (source) {
        case 'celsius':
            fahrenheitEl.value = (val * 1.8 + 32).toFixed(2);
            kelvinEl.value = (val + KELVIN_CONSTANT).toFixed(2);
            break;

        case 'fahrenheit':
            const cFromF = (val - 32) / 1.8;
            celsiusEl.value = cFromF.toFixed(2);
            kelvinEl.value = (cFromF + KELVIN_CONSTANT).toFixed(2);
            break;

        case 'kelvin':
            const cFromK = val - KELVIN_CONSTANT;
            celsiusEl.value = cFromK.toFixed(2);
            fahrenheitEl.value = (cFromK * 1.8 + 32).toFixed(2);
            break;

        default:
            console.error('Unknown conversion source');
            break;
    }
}