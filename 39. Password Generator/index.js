/**
 * Project: Password Generator Logic
 * Description: Handles random password generation, validation, and clipboard copying.
 */

// DOM Elements
const passLengthEl = document.getElementById("length");
const passLengthDisplayEl = document.getElementById("length-value");
const passwordDisplay = document.getElementById("password");
const copyBtnEl = document.getElementById("copy-btn");
const copyIconEl = document.querySelector(".fa-copy");
const checkIconEl = document.querySelector(".fa-check");
const upperEl = document.getElementById("upper");
const lowerEl = document.getElementById("lower");
const numberEl = document.getElementById("number");
const symbolEl = document.getElementById("symbol");
const genPassBtn = document.getElementById("generatebtn");
const strengthLevel = document.querySelector(".strength-level");
const progressBar = document.querySelector(".bar");

// Character Sets
const CHAR_SETS = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    number: "0123456789",
    symbol: "!@#$%^&*()-_=+[]{}|;:,.<>?/"
};

// Event Listeners
genPassBtn.addEventListener("click", handleGeneratePassword);

passLengthEl.addEventListener("input", () => {
    passLengthDisplayEl.textContent = passLengthEl.value;
});

copyBtnEl.addEventListener("click", copyToClipboard);

/**
 * Handles the click event for password generation.
 * @param {Event} e - Click event
 */
function handleGeneratePassword(e) {
    if (e) e.preventDefault();
    
    const length = parseInt(passLengthEl.value);
    const hasUpper = upperEl.checked;
    const hasLower = lowerEl.checked;
    const hasNumber = numberEl.checked;
    const hasSymbol = symbolEl.checked;

    if (!hasUpper && !hasLower && !hasNumber && !hasSymbol) {
        alert("Please select at least one character type!");
        return;
    }

    const newPassword = createPassword(length, hasUpper, hasLower, hasNumber, hasSymbol);
    passwordDisplay.textContent = newPassword;
    updateStrengthMeter(newPassword);
}

/**
 * Generates a random password based on selected criteria.
 * @param {number} length - Desired password length
 * @param {boolean} isUpper - Include uppercase letters
 * @param {boolean} isLower - Include lowercase letters
 * @param {boolean} isNumber - Include numbers
 * @param {boolean} isSymbol - Include symbols
 * @returns {string} The generated password
 */
function createPassword(length, isUpper, isLower, isNumber, isSymbol) {
    let allowedChars = "";
    let result = "";

    if (isUpper) allowedChars += CHAR_SETS.upper;
    if (isLower) allowedChars += CHAR_SETS.lower;
    if (isNumber) allowedChars += CHAR_SETS.number;
    if (isSymbol) allowedChars += CHAR_SETS.symbol;

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        result += allowedChars[randomIndex];
    }

    return result;
}

/**
 * Copies the generated password to the system clipboard.
 */
function copyToClipboard() {
    const passwordText = passwordDisplay.textContent;
    
    if (!passwordText || passwordText === "Click Generate") {
        alert("Please generate a password first.");
        return;
    }
    
    navigator.clipboard.writeText(passwordText)
        .then(() => showCopySuccess())
        .catch((error) => console.error("Clipboard write failed:", error));
}

/**
 * Toggles the copy icon to a checkmark temporarily to indicate success.
 */
function showCopySuccess() {
    copyIconEl.style.display = "none";
    checkIconEl.style.display = "inline-block";
    
    setTimeout(() => {
        copyIconEl.style.display = "inline-block";
        checkIconEl.style.display = "none";
    }, 1500);
}

/**
 * Evaluates and updates the visual strength meter based on the generated password.
 * @param {string} password - The generated password
 */
function updateStrengthMeter(password) {
    const length = password.length;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[!@#$%^&*()-_=+[\]{}|;:,.<>?/]/.test(password);

    let score = 0;

    score += Math.min(length * 2, 40);
    if (hasUpper) score += 15;
    if (hasLower) score += 15;
    if (hasNumber) score += 15;
    if (hasSymbol) score += 15;

    if (length < 8) {
        score = Math.min(score, 30);
    }

    const safeScore = Math.max(5, Math.min(100, score));
    progressBar.style.width = safeScore + "%";

    let labelText = "";
    let barColor = "";

    if (score < 40) {
        barColor = "#ef4444"; // Red (Weak)
        labelText = "Weak";
    } else if (score < 75) {
        barColor = "#f59e0b"; // Yellow (Medium)
        labelText = "Medium";
    } else {
        barColor = "#10b981"; // Green (Strong)
        labelText = "Strong";
    }

    progressBar.style.backgroundColor = barColor;
    strengthLevel.textContent = labelText;
    strengthLevel.style.color = barColor;
}

// Initialize with a default password
handleGeneratePassword();
