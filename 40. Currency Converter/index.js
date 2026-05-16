/**
 * Project: Currency Converter Logic
 * Description: Fetches live exchange rates and performs conversions.
 */

const convertFromEl = document.getElementById("convert-from");
const convertToEl = document.getElementById("convert-to");
const formEl = document.getElementById("form");
const amountToConvertEl = document.getElementById("amount-to-convert");
const resultDisplayEl = document.getElementById("result-display");
const swapBtn = document.getElementById("swap-currency");

// Base API URL
const API_URL = "https://api.exchangerate-api.com/v4/latest/";

// Event Listeners
formEl.addEventListener("submit", convertCurrency);
window.addEventListener("load", initializeApp);
swapBtn.addEventListener("click", swapCurrencies);

/**
 * Initializes the application by fetching available currencies and populating the dropdowns.
 */
async function initializeApp() {
    try {
        const response = await fetch(`${API_URL}USD`);
        if (!response.ok) throw new Error("Failed to fetch rates");
        
        const data = await response.json();
        const currencies = Object.keys(data.rates);

        populateDropdowns(currencies);
    } catch (error) {
        console.error("Initialization Error:", error);
        resultDisplayEl.textContent = "Error loading currencies. Try again later.";
        resultDisplayEl.style.color = "#ef4444";
    }
}

/**
 * Populates both 'From' and 'To' select dropdowns with currency codes.
 * @param {string[]} currencies - Array of currency codes (e.g., ['USD', 'EUR', ...])
 */
function populateDropdowns(currencies) {
    let optionsHtml = "";
    currencies.forEach(currency => {
        optionsHtml += `<option value="${currency}">${currency}</option>`;
    });

    convertFromEl.innerHTML = optionsHtml;
    convertToEl.innerHTML = optionsHtml;

    // Set defaults (e.g., USD to EUR)
    convertFromEl.value = "USD";
    convertToEl.value = "EUR";
}

/**
 * Handles the form submission to fetch the rate and calculate the converted amount.
 * @param {Event} e - Submit event
 */
async function convertCurrency(e) {
    if (e) e.preventDefault();
    
    const amount = parseFloat(amountToConvertEl.value);
    const fromCurrency = convertFromEl.value;
    const toCurrency = convertToEl.value;

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount greater than 0.");
        return;
    }

    resultDisplayEl.textContent = "Converting...";

    try {
        const response = await fetch(`${API_URL}${fromCurrency}`);
        if (!response.ok) throw new Error("Failed to fetch rate");

        const data = await response.json();
        const rate = data.rates[toCurrency];
        const convertedAmount = (amount * rate).toFixed(2);

        // Format numbers for better readability (e.g., 1,000.00)
        const formattedAmount = new Intl.NumberFormat('en-US').format(amount);
        const formattedResult = new Intl.NumberFormat('en-US').format(convertedAmount);

        resultDisplayEl.textContent = `${formattedAmount} ${fromCurrency} = ${formattedResult} ${toCurrency}`;
        resultDisplayEl.style.color = "var(--primary-color)";
    } catch (error) {
        console.error("Conversion Error:", error);
        resultDisplayEl.textContent = "Error converting. Please try again.";
        resultDisplayEl.style.color = "#ef4444";
    }
}

/**
 * Swaps the selected 'From' and 'To' currencies, and auto-converts if an amount exists.
 */
function swapCurrencies() {
    const temp = convertFromEl.value;
    convertFromEl.value = convertToEl.value;
    convertToEl.value = temp;

    if (amountToConvertEl.value) {
        convertCurrency();
    }
}
