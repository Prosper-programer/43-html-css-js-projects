# Premium Tip Calculator

A precision fintech utility designed for real-time gratitude and bill splitting calculations. Part of the 43JS Challenge.

## Features

- **High-Precision Calculations**: Computes the total bill including tip with financial accuracy down to two decimal places.
- **Fintech Dashboard UI**: Features a sophisticated dark slate theme (`#0f172a`) with glassmorphic cards and professional input styling.
- **Clean Input Feedback**: Utilizes focused labels and unit indicators ($ and %) to ensure a clear user experience.
- **Responsive Layout**: Adopts a vertical mobile-first layout that scales beautifully for high-resolution desktop screens.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for sleek, modern financial presentation.

## How it Works

1. **Input State Capture**: JavaScript uses `parseFloat` to extract raw numeric values from the bill and tip percentage inputs.
2. **Formulaic Computation**: Implements the standard `Total = Bill * (1 + (Tip / 100))` formula for reliable outcomes.
3. **Resilient Guard Clauses**: Handles empty or invalid inputs by defaulting the display to `$0.00`, ensuring the UI never breaks.
4. **Currency Formatting**: Uses `toFixed(2)` to maintain a professional currency look regardless of the numeric input.

## Technologies Used

- **HTML5**: Structured semantic billing layout.
- **CSS3**: Custom properties (Variables), radial gradients, glassmorphism, and responsive Flexbox.
- **JavaScript**: Vanilla JS optimized for financial precision and DOM synchronization.
- **Google Fonts**: 'Outfit' for a sophisticated fintech brand feel.

## How to Run

1. Open `index.html` in your web browser.
2. Enter your bill amount and the desired tip percentage.
3. Click **Calculate Total** to see your final transaction balance highlighted in the results footer.

---

*Part of the 43JS Projects series.*

