# Premium Mouse Event Tracker

A high-performance, real-time coordinate tracking utility with a sleek "Developer Console" aesthetic. Part of the 43JS Challenge.

## Features

- **Real-Time Tracking**: Captures and displays mouse `clientX` and `clientY` coordinates instantly as you move across the viewport.
- **High-Performance Architecture**: Uses targeted DOM updates (`innerText`) instead of total layout rebuilds to ensure buttery-smooth performance.
- **"Dev Console" Aesthetic**: Features a deep slate theme (`#020617`) with glassmorphic cards and shimmering neon cyan accents.
- **High-End Typography**: Styled with the 'Outfit' Google Font for clear, professional character presentation.
- **Fully Responsive**: Adapts its grid-based layout for mobile and desktop screens seamlessly.
- **Aesthetic Background**: Includes a subtle CSS-only grid system and radial gradients to enhance the "tech" feel.

## How it Works

1. **Coordinate Capture**: JavaScript listens for the `mousemove` event on the global `window` object.
2. **Selective Updates**: Instead of regenerating HTML, the logic specifically targets the text containers for the X and Y values, reducing the workload on the browser's rendering engine.
3. **Glassmorphism**: CSS utilizes `backdrop-filter: blur(10px)` and semi-transparent backgrounds to create layered depth.

## Technologies Used

- **HTML5**: Semantic container structure.
- **CSS3**: Custom properties (Variables), radial gradients, grid backgrounds, and glassmorphism.
- **JavaScript**: Vanilla JS optimized for high-frequency event handling.
- **Google Fonts**: 'Outfit' for a sophisticated tech look.

## How to Run

1. Open `index.html` in your web browser.
2. Move your mouse across the screen.
3. Observe the coordinates tracking your movements with 1:1 precision.

---

*Part of the 43JS Projects series.*

