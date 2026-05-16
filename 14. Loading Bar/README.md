# Premium Loading Bar

A high-performance digital progress bar featuring real-time percentage tracking and a vibrant neon-gradient aesthetic. Part of the 43JS Challenge.

## Features

- **Real-Time Dynamic Updates**: Smoothly increments the counter and bar width at 50ms intervals for a fluid loading experience.
- **Neon-Gradient Aesthetic**: Features a premium cyan-to-blue gradient (`#38bdf8` to `#818cf8`) with a soft glow effect.
- **Glassmorphic Progress Track**: The background bar utilizes a semi-transparent, frosted-glass design with subtle borders for depth.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for a clean and professional dashboard look.
- **Pulsing Animation**: Added a shimmering "shine" effect over the loading bar to signify active processing.
- **Responsive Layout**: Adapts perfectly to different screen widths and mobile devices.

## How it Works

1. **Recursive Logic**: JavaScript utilizes a recursive `updateProgress()` function with `setTimeout` to handle timing without blocking the main thread.
2. **CSS Variables**: All colors and theme properties are managed via CSS variables for easy maintenance.
3. **Fluent Transitions**: The `transition: width 0.1s ease-out` property ensures that the progress bar doesn't "snap" but instead flows smoothly between percentage points.

## Technologies Used

- **HTML5**: Semantic document structure.
- **CSS3**: Custom properties (Variables), keyframe animations, and Flexbox layouts.
- **JavaScript**: Vanilla JS for recursive logic and DOM synchronization.
- **Google Fonts**: 'Outfit' for a sophisticated brand feel.

## How to Run

1. Open `index.html` in your web browser.
2. Observe the smooth, neon-themed progress bar as it tracks from 0% to 100%.

---

*Part of the 43JS Projects series.*

