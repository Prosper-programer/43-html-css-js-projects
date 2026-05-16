/* 
    Project: Premium Form Validation Engine (Project 31)
    Logic: Orchestrates real-time state validation for registration 
    credentials, providing instant visual feedback through the Zen Slate UI.
    Part of: 43JS Challenge
*/

const form = document.getElementById('registration-form');
const username = document.getElementById('UserName');
const email = document.getElementById('Email');
const password = document.getElementById('Password');
const confirmPassword = document.getElementById('Confirm_Password');

/**
 * Utility: Triggers error state for a form group
 */
const markError = (element, message) => {
    const group = element.parentElement.parentElement;
    const errorMsg = group.querySelector('.error-msg');
    
    errorMsg.innerText = message;
    group.classList.add('error');
    group.classList.remove('success');
};

/**
 * Utility: Triggers success state for a form group
 */
const markSuccess = (element) => {
    const group = element.parentElement.parentElement;
    group.classList.add('success');
    group.classList.remove('error');
};

/**
 * Validator: Performs comprehensive input checks
 */
const validateForm = () => {
    const userVal = username.value.trim();
    const emailVal = email.value.trim();
    const passVal = password.value.trim();
    const confVal = confirmPassword.value.trim();

    // Username Validation
    if (userVal.length < 3) {
        markError(username, 'Username must be at least 3 characters.');
    } else {
        markSuccess(username);
    }

    // Email Validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailVal)) {
        markError(email, 'Please provide a valid corporate email.');
    } else {
        markSuccess(email);
    }

    // Password Validation
    if (passVal.length < 8) {
        markError(password, 'Password must be at least 8 characters.');
    } else {
        markSuccess(password);
    }

    // Confirm Password Validation
    if (confVal === '') {
        markError(confirmPassword, 'Please verify your password.');
    } else if (confVal !== passVal) {
        markError(confirmPassword, 'Passwords do not match.');
    } else {
        markSuccess(confirmPassword);
    }
};

// Event Listeners for Real-Time Validation
[username, email, password, confirmPassword].forEach(input => {
    input.addEventListener('input', () => {
        validateForm();
    });
});

// Final Submit Guard
form.addEventListener('submit', (e) => {
    e.preventDefault();
    validateForm();

    const hasErrors = document.querySelectorAll('.form-group.error').length > 0;
    if (!hasErrors) {
        // Successful state - could trigger a premium success modal or redirect
        const btn = form.querySelector('.submit-btn');
        btn.innerHTML = '<i class="fas fa-check"></i> Registration Secure';
        btn.style.background = 'var(--accent-success)';
        
        console.log('43JS: Registration Payload Securely Processed');
    }
});
