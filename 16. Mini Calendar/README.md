# Premium Mini Calendar

A sleek, dynamic date widget that replicates the iconic "Calendar Leaf" aesthetic. Part of the 43JS Challenge.

## Features

- **Classic Leaf Design**: Features a bold, crimson header for the month and a clean white core for the day and year.
- **Dynamic Data Synchronization**: Automatically fetches and formats the current system date on page load.
- **High-End 3D Shadows**: Implements deep, multi-layered box shadows to create a sophisticated "floating" dashboard widget effect.
- **Smooth Interaction**: Includes a subtle hover-lift animation for a premium tactile feel.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for modern, highly-readable characters.
- **Responsive Layout**: Perfectly centered using CSS Grid, adapting effortlessly to different viewport sizes.

## How it Works

1. **Intl APIs**: JavaScript utilizes the `date.toLocaleString()` method with specific options (`month: "long"`, `weekday: "long"`) to retrieve human-readable date strings without external libraries.
2. **DOM Injection**: Date components are extracted from the JavaScript `Date` object and injected into the semantic HTML structure.
3. **CSS Card System**: The UI is built using an `overflow: hidden` container with a separated header and body, ensuring a clean and professional look.

## Technologies Used

- **HTML5**: Semantic document structure.
- **CSS3**: Custom properties (Variables), complex box-shadows, and Flexbox/Grid layouts.
- **JavaScript**: Vanilla JS for date fetching and DOM synchronization.
- **Google Fonts**: 'Outfit' for a sophisticated brand feel.

## How to Run

1. Open `index.html` in your web browser.
2. The widget will automatically display today's Month, Weekday, Date, and Year.

---

*Part of the 43JS Projects series.*

