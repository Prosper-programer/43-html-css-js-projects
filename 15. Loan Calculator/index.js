/**
 * Project: Premium Loan Calculator Logic
 * Description: Calculates the monthly mortgage/loan payment based on principal, 
 * interest rate, and tenure.
 */

/**
 * calculateLoan
 * Triggered on every input change to provide real-time financial data.
 */
function calculateLoan() {
    // 1. Fetch values from DOM
    const loanAmount = document.getElementById('loan-amount').value;
    const interestRate = document.getElementById('intrest-Rate').value;
    const monthsToPay = document.getElementById('Months-To-Pay').value;

    // 2. Calculation Logic
    // Total Interest = (Principal * (Rate / 100)) / Months
    const monthlyInterest = (loanAmount * (interestRate * 0.01)) / monthsToPay;

    // Monthly Payment = (Principal / Months) + Monthly Interest
    const monthlyPayment = (loanAmount / monthsToPay + monthlyInterest).toFixed(2);

    // 3. UI Update
    // Format the number with a dollar sign using template literals
    document.getElementById('payment').innerHTML = `$${monthlyPayment}`;
}

// Initial calculation to set starting values
calculateLoan();