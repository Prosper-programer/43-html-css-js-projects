# Theme Switcher (Dark Mode)

A premium theme switcher that allows users to toggle between Light and Dark modes with smooth transitions and persistent settings. Part of the 43JS Challenge.

## Features

- **Persistent Settings**: Remembers the user's theme preference using `localStorage`, so the choice is saved across page reloads.
- **Smooth CSS Transitions**: Utilizes CSS transitions and cubic-bezier timing for a high-end, fluid background and text color shift.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for a modern and clean look.
- **Theme-Aware Components**: Demonstrates how cards and content components adapt their shadows and colors based on the active theme.
- **Classic Toggle Switch**: A beautifully animated sliding switch with shadow depth and clear visual states.

## How it Works

1. **CSS Variables**: All colors and shadows are defined as variables. Switching the `dark` class on the `body` reassigns these variables instantly.
2. **Boolean Logic**: JavaScript tracks the state of a hidden checkbox and updates the character of the site accordingly.
3. **Local Storage**: The `JSON.stringify` and `JSON.parse` methods are used to store and retrieve the user's theme state from the browser memory.

## Technologies Used

- **HTML5**: Semi-semantic document structure.
- **CSS3**: Custom properties (Variables), cubic-bezier animations, and Flexbox.
- **JavaScript**: Vanilla JS for class manipulation and state persistence.
- **Google Fonts**: 'Outfit' for a premium brand feel.

## How to Run

1. Open `index.html` in your browser.
2. Click the toggle switch in the center of the page.
3. Refresh the page to see that your theme choice has been remembered!

---

*Part of the 43JS Projects series.*

