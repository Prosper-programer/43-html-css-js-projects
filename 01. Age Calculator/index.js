/**
 * Project: Age Calculator Logic
 * Description: Handles the date calculation and UI updates with animations.
 */

const btnEl = document.getElementById("btn");
const birthdayEl = document.getElementById("birthday");
const resultEl = document.getElementById('result');
const resultContainer = document.getElementById('result-container');

/**
 * Main function triggered by the 'Calculate' button.
 * Validates input and updates the DOM with the result.
 */
function calculateAge() {
    const birthdayValue = birthdayEl.value;
    if (birthdayValue === '') {
        alert('Please enter your birthday');
        return;
    }

    const { years, months, days } = getAge(birthdayValue);
    
    // Premium display with spans for color highlighting
    if (years === 0 && months === 0 && days === 0) {
        resultEl.innerHTML = "You were born <span>Today</span>!";
    } else {
        let resultText = "You are ";
        if (years > 0) resultText += `<span>${years}</span> ${years === 1 ? 'year' : 'years'} `;
        if (months > 0) resultText += `<span>${months}</span> ${months === 1 ? 'month' : 'months'} `;
        if (days > 0) resultText += `<span>${days}</span> ${days === 1 ? 'day' : 'days'} `;
        resultText += "old";
        resultEl.innerHTML = resultText;
    }

    // Trigger animation
    resultContainer.classList.remove('show');
    // Force reflow
    void resultContainer.offsetWidth;
    resultContainer.classList.add('show');
}

/**
 * Calculates the difference between today's date and the birth date.
 * @param {string} birthdayValue - The date string from the input.
 * @returns {object} An object containing years, months, and days.
 */
function getAge(birthdayValue) {
    const today = new Date();
    const birthDate = new Date(birthdayValue);
    
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust months and years
    if (days < 0) {
        months--;
        // Get days in the previous month
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    return { years, months, days };
}

btnEl.addEventListener('click', calculateAge);