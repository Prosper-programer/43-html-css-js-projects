# Premium Temperature Converter

A precision scientific utility designed for real-time thermal unit conversion with a professional dashboard aesthetic. Part of the 43JS Challenge.

## Features

- **Triple-Unit Synchronization**: Simultaneously converts values between Celsius, Fahrenheit, and Kelvin as you type.
- **Scientific Dashboard UI**: Features a sophisticated dark slate theme (`#0f172a`) with high-contrast input cards.
- **Real-Time Computation**: Replaces standard `change` events with the high-performance `input` event for instantaneous results.
- **Precision Mathematics**: Implements industry-standard conversion formulas rounded to two decimal places for professional accuracy.
- **Interactive Focus States**: Glassmorphic input cards that glow and transition when focused to enhance the user experience.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for clinical, modern readability.

## How it Works

1. **Bridge Logic**: The converter uses Celsius as a mathematical "bridge" when converting between Fahrenheit and Kelvin to ensure calculation consistency.
2. **Scientific Constants**: Utilizes the accurate Kelvin offset of `273.15` for laboratory-grade precision.
3. **Optimized Event Handling**: A single `computeTemp` function handles all three inputs by dynamically identifying the source element using its `id`.
4. **Resiliency**: Includes guard clauses to handle empty inputs or non-numeric characters gracefully.

## Technologies Used

- **HTML5**: Structured semantic layout for scientific inputs.
- **CSS3**: Custom properties (Variables), radial gradients, glassmorphism, and responsive Flexbox.
- **JavaScript**: Vanilla JS optimized for mathematical precision and real-time DOM updates.
- **Google Fonts**: 'Outfit' for a sophisticated scientific brand feel.

## How to Run

1. Open `index.html` in your web browser.
2. Enter a value into any of the three unit fields.
3. Watch as the other two units update instantly with precise, calculated results.

---

*Part of the 43JS Projects series.*

