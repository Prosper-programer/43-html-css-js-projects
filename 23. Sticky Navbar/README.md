# Premium Sticky Navigation Page

A sleek, high-end landing page layout featuring a responsive "Sticky" navigation bar that reacts to the user's scroll position. Part of the 43JS Challenge.

## Features

- **Glassmorphic Navbar**: Implements a modern semi-transparent navigation bar with a backdrop blur effect that appears as you scroll.
- **Dynamic State Transitions**: The navbar intelligently changes its appearance (background color, shadow, and link colors) once the user enters the content area.
- **High-Impact Hero Section**: Features a professional dark gradient hero section with bold typography and a decorative grid background.
- **Smooth Interaction**: Utilizes CSS `scroll-behavior: smooth` and eased JavaScript transitions for a seamless user experience.
- **Responsive Navigation Content**: Centered and padded layout that adapts beautifully to different screen widths.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for clinical, modern readability.

## How it Works

1. **Scroll Event Observation**: JavaScript Monitors `window.scrollY` in real-time.
2. **Threshold Calculation**: The script calculates the transition point by finding the `offsetTop` of the content section and subtracting the navbar's height + a buffer, ensuring the change happens at the perfect moment.
3. **Class-Based Styling**: CSS handles the heavy lifting of the transition using the `.active` class, ensuring smooth animations using the `transition` property.
4. **Z-Index Layering**: The navbar is pinned to the top layer (`z-index: 1000`) to ensure it remains visible above all images and text.

## Technologies Used

- **HTML5**: Semantic landing page structure.
- **CSS3**: Custom properties (Variables), backdrop filters, CSS Grid, and multi-layered gradients.
- **JavaScript**: Vanilla JS optimized for scroll event monitoring and class manipulation.
- **Google Fonts**: 'Outfit' for a sophisticated commercial brand feel.
- **FontAwesome**: Professional branding icons.

## How to Run

1. Open `index.html` in your web browser.
2. Scroll down from the hero section to see the navigation bar transition into its professional glassmorphic state.

---

*Part of the 43JS Projects series.*

