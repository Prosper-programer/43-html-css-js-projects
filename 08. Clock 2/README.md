# Modern Titanium Clock

A high-tech analog clock featuring a sleek metallic "Titanium" aesthetic. This version utilizes clever CSS variable logic for dynamic marker positioning. Part of the 43JS Challenge.

## Features

- **Titanium Bezel Design**: A modern metallic look using linear gradients and inset shadows.
- **Dynamic CSS Positioning**: Uses `--i` CSS variables to position number markers around the clock face with minimal HTML.
- **High-Precision Logic**: Syncs with system time to update hour, minute, and second rotations.
- **Modern Color Palette**: Features Titanium Silver, Cyber Blue, and Clean White accents.
- **Responsive & Premium**: Optimized with the 'Outfit' Google Font and adaptive scaling.

## How it Works

1. **Circular Layout**: The numbers are positioned using `transform: rotate(calc(30deg * var(--i)))`. To keep the numbers upright, the inner `<b>` tag is rotated back by the same amount.
2. **Mathematical Movement**: 
   - Hour hand moves based on `(hours % 12)`.
   - Minute and Second hands move based on a 60-unit scale.
3. **Smooth Rendering**: The script runs once on load and then every 1000ms.

## Technologies Used

- **HTML5**: Semantic structure.
- **CSS3**: Advanced transforms, CSS variables, and metallic gradients.
- **JavaScript**: Vanilla JS for real-time calculation and DOM updates.
- **Google Fonts**: 'Outfit' for a state-of-the-art feel.

## How to Run

1. Open `index.html` in your browser.
2. Watch as the blue hour hand and metallic second hand track time with precision.

---

*Part of the 43JS Projects series.*

