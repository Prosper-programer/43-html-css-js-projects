# Button Ripple Effect

An interactive button experience that tracks mouse coordinates to generate a dynamic, localized ripple animation. Part of the 43JS Challenge.

## Features

- **Coordinate-Aware Interaction**: The ripple originates exactly where your mouse enters the button.
- **Glassmorphic Design**: A premium, frosted-glass button style with a deep background gradient.
- **Smooth Animations**: High-performance CSS transitions for the ripple expansion and button scaling.
- **Vibrant Glow**: Reactive border and shadow effects that respond to user hover.
- **Responsive & Premium**: Optimized typography (Outfit) and layout for all screen sizes.

## How it Works

1. **JavaScript**: Detects the mouse position relative to the button's edges using `pageX/pageY` and `offsetLeft/offsetTop`.
2. **CSS Variables**: The coordinates are passed to CSS as custom properties (`--xPos`, `--yPos`).
3. **Pseudo-elements**: The `::before` element uses these variables to position itself and expands on hover.

## Technologies Used

- **HTML5**: Semi-semantic structure.
- **CSS3**: Custom properties (Variables), backdrop filters, and transitions.
- **JavaScript**: Vanilla JS for event handling and dynamic style injection.

## How to Run

1. Open `index.html` in your browser.
2. Hover over the button to see the ripple expand from your entry point.

---

*Part of the 43JS Projects series.*

