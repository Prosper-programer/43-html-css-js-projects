# Premium Profile Statistics

A high-end, interactive stats dashboard featuring smooth counting animations and a professional portfolio aesthetic. Part of the 43JS Challenge.

## Features

- **Dynamic Incrementing Counters**: Animates numbers from zero to their target values using a recursive mathematical step system.
- **Glassmorphic Dashboard UI**: Features a sophisticated dark slate theme (`#0f172a`) with blurred, semi-transparent stat cards.
- **Glowing Iconography**: Integrated FontAwesome icons with neon cyan drop-shadows for a state-of-the-art tech feel.
- **Interactive Hover Effects**: Subtle 3D-lift animations on hover to enhance the user experience.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for clinical, modern readability.
- **Fully Responsive**: Adapts its layout for mobile (stacking) and desktop (row) screens seamlessly.

## How it Works

1. **Data-Attr Driven**: The target values are stored in `data-cell` HTML attributes, allowing the counting logic to be generic and reusable.
2. **Recursive Animation**: JavaScript uses `setTimeout` and `Math.ceil` to increment the values in 15 localized steps, creating a consistent ~1.5s animation duration regardless of the total number.
3. **Clean String Handling**: Uses unary operators and regex replacements to manage the transition between raw numbers and formatted strings (e.g., adding the "+" prefix).

## Technologies Used

- **HTML5**: Semantic container and data-attribute structure.
- **CSS3**: Custom properties (Variables), radial gradients, glassmorphism, and Backdrop Filter.
- **JavaScript**: Vanilla JS for recursive animation logic and DOM synchronization.
- **Google Fonts**: 'Outfit' for a sophisticated dashboard feel.
- **FontAwesome**: Professional vector icons for industry categories.

## How to Run

1. Open `index.html` in your web browser.
2. Watch as the statistics automatically count up to their target values with a smooth, professional animation.

---

*Part of the 43JS Projects series.*

