/**
 * Project: BMI Calculator Logic
 * Description: Calculates Body Mass Index (BMI) and provides health category feedback.
 * Formula: weight (kg) / [height (m)]^2
 * Part of: 43JS Challenge
 */

// Select UI Elements
const btnEl = document.getElementById('btn');
const weightConditionEl = document.getElementById('Weight-condition');
const inputResultEl = document.getElementById('input-result');

/**
 * Event Listener: Calculate BMI on button click
 */
btnEl.addEventListener('click', () => {
    // 1. Capture and convert inputs
    const heightValue = document.getElementById('height').value / 100; // convert cm to m
    const weightValue = document.getElementById('weight').value;
    
    // 2. Perform Calculation
    const bmi = weightValue / (heightValue * heightValue);
    
    // 3. Display Result (rounded to 2 decimal places for clinical standard)
    inputResultEl.value = bmi.toFixed(2);

    // 4. Determine Condition and update UI
    // BMI Categories based on WHO standards
    if (bmi < 18.5) {
        weightConditionEl.innerText = 'Underweight';
        weightConditionEl.style.color = '#eab308'; // Yellow
    } 
    else if (bmi >= 18.5 && bmi <= 24.9) {
        weightConditionEl.innerText = 'Normal Weight';
        weightConditionEl.style.color = '#10b981'; // Emerald Green
    } 
    else if (bmi >= 25 && bmi <= 29.9) {
        weightConditionEl.innerText = 'Overweight';
        weightConditionEl.style.color = '#f97316'; // Orange
    } 
    else {
        weightConditionEl.innerText = 'Obesity';
        weightConditionEl.style.color = '#ef4444'; // Red
    }
});
