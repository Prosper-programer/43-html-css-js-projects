# Premium Digital Clock

A sleek, modern digital clock featuring a glassmorphic interface and a refined layout. Part of the 43JS Challenge.

## Features

- **Real-Time Synchronization**: Updates every 1000ms using the JavaScript `Date` object for perfect precision.
- **Glassmorphic Design**: Utilizes `backdrop-filter: blur(10px)` and semi-transparent backgrounds for a state-of-the-art aesthetic.
- **Automatic 12-Hour Conversion**: Intelligently converts 24-hour system time to a standard 12-hour format with a dedicated AM/PM indicator.
- **Neon Accents**: Features subtle text shadows and a blue neon theme for high readability and style.
- **Responsive Layout**: Adapts seamlessly to mobile and desktop screens using CSS Grid and media queries.
- **High-End Typography**: Styled with the 'Outfit' Google Font for a modern, digital-first feel.

## How it Works

1. **Digital Conversion**: 
   - Hours: `hours % 12` ensures we stay in the 12-hour scale.
   - Formatting: `.padStart(2, "0")` ensures that "9:05" displays as "09:05:00".
2. **Smooth Updates**: The `setTimeout` recursion ensures the clock stays alive without taxing system resources.
3. **Visual Depth**: CSS radial gradients and box shadows work together to create a multi-layered appearance.

## Technologies Used

- **HTML5**: Semantic document structure.
- **CSS3**: Custom properties (Variables), Backdrop filters, and Flexbox/Grid layouts.
- **JavaScript**: Vanilla JS for time calculation and DOM injection.
- **Google Fonts**: 'Outfit' for a sophisticated tech aesthetic.

## How to Run

1. Open `index.html` in your web browser.
2. Watch as the neon-themed cards track time with digital precision.

---

*Part of the 43JS Projects series.*

