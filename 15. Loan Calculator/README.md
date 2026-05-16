# Premium Loan Calculator

A high-precision financial utility for calculating monthly loan repayments with a professional fintech-inspired interface. Part of the 43JS Challenge.

## Features

- **Real-Time Calculation**: Instantly calculates the monthly payment as you adjust the loan amount, interest rate, or tenure.
- **Fintech Aesthetic**: Features a professional slate dark theme (`#0f172a`) with high-contrast inputs and results.
- **Dynamic Formatting**: Automatically formats the results with dollar signs and two-decimal precision.
- **Validation-Ready**: Input fields are configured with min/max bounds and logical step values for accurate data entry.
- **Smooth Interaction**: Utilizes the 'Outfit' Google Font and high-performance CSS transitions for a premium user experience.

## How it Works

1. **Formula**: 
   - `Monthly Interest = (Principal * (Rate / 100)) / Months`
   - `Monthly Payment = (Principal / Months) + Monthly Interest`
2. **Event Handling**: The `oninput` attribute triggers the calculation immediately upon any value change, ensuring there is no "Calculate" button delay.
3. **Responsive Design**: The interface is fully centered and adapts to mobile screen widths for on-the-go financial planning.

## Technologies Used

- **HTML5**: Structured financial form layout.
- **CSS3**: Custom properties (Variables), Flexbox, and complex box-shadows.
- **JavaScript**: Vanilla JS for real-time mathematical precision and DOM updates.
- **Google Fonts**: 'Outfit' for a sophisticated fintech feel.

## How to Run

1. Open `index.html` in your web browser.
2. Enter your desired Loan Amount, Interest Rate, and Tenure.
3. Observe the immediate update of the Estimated Monthly Payment.

---

*Part of the 43JS Projects series.*

