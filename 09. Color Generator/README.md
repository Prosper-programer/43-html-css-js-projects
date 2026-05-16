# Random Color Generator

A vibrant and interactive color palette generator that allows users to create 30 random hex colors instantly and copy them to their clipboard with a single click. Part of the 43JS Challenge.

## Features

- **Instant Grid Generation**: Creates 30 distinct color cards on every load.
- **Click-to-Copy**: Integrated with the modern Clipboard API for a seamless "Click to Copy" user experience.
- **Visual Feedback**: The card text changes to "COPIED!" temporarily to confirm the action.
- **Premium Responsive Grid**: A modern, fluid grid that adapts perfectly to desktop, tablet, and mobile screens.
- **High-End Typography**: Styled with the 'Outfit' Google Font for a clean, professional aesthetic.

## How it Works

1. **Generation**: A loop creates 30 `div` elements and injects them into a CSS Grid container.
2. **Hex Logic**: The `randomColor()` function picks 6 random characters from the hexadecimal string `0123456789abcdef`.
3. **Clipboard API**: Uses `navigator.clipboard.writeText()` to save the hex code directly to the user's computer.

## Technologies Used

- **HTML5**: Semi-semantic structure.
- **CSS3**: Modern Grid layout, transitions, and responsive design.
- **JavaScript**: Vanilla JS for DOM manipulation and clipboard handling.
- **Google Fonts**: 'Outfit' for a sophisticated feel.

## How to Run

1. Open `index.html` in your browser.
2. Click on any color card to copy its Hex code.
3. Refresh the page to generate an entirely new set of 30 colors.

---

*Part of the 43JS Projects series.*

