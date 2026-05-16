# Mouse Heart Trail Animation

An interactive and playful visual effect where heart particles trail behind the user's cursor. This project demonstrates dynamic DOM manipulation and performant CSS animations. Part of the 43JS Challenge.

## Features

- **Dynamic Particle Generation**: Creates a new heart element for every mouse movement event.
- **Randomized Physics**: Each heart particle has a randomized size (0px to 100px) and rotation, creating a more organic and natural feel.
- **High-End Aesthetics**: Features a deep slate background and multi-color (hue-rotate) heart trails that "glow" in the night-sky theme.
- **Smooth Fading & Floating**: Utilizes `cubic-bezier` timing functions for a sophisticated "float up" animation as the hearts fade away.
- **Auto-Cleanup**: Automatically removes particles from the DOM after 3 seconds to ensure memory efficiency and high performance.
- **Modern Typography**: Styled with the 'Outfit' Google Font for a clean, professional instruction header.

## How it Works

1. **Mouse Tracking**: JavaScript listens for the `mousemove` event and captures the `offsetX` and `offsetY` coordinates.
2. **Dynamic Injection**: For each movement, a `<span>` element is created, styled with the mouse coordinates, and appended to the body.
3. **CSS Animation**: The particles trigger a 3-second CSS animation immediately upon injection, which handles the upward movement, scaling, and fading.
4. **Lifecycle Management**: A `setTimeout` mirror the animation duration to remove the element from the DOM once it's no longer visible.

## Technologies Used

- **HTML5**: Semantic header and container.
- **CSS3**: Cubic-bezier animations, gradients, and filter effects (hue-rotate).
- **JavaScript**: Vanilla JS for event handling, dynamic styling, and lifecycle management.
- **Google Fonts**: 'Outfit' for a premium brand feel.

## How to Run

1. Open `index.html` in your web browser.
2. Move your mouse across the screen to create a trail of randomized hearts.
3. Watch as they float upwards, shift colors, and fade away gracefully.

---

*Part of the 43JS Projects series.*

