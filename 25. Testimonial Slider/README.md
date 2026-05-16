# Premium Testimonial Slider

An executive-level social proof component featuring auto-cycling testimonials, professional photography, and high-end glassmorphic aesthetics. Part of the 43JS Challenge.

## Features

- **Automated Carousel**: Intelligently cycles through a curated list of testimonials with perfectly timed transitions.
- **Executive Spotlight UI**: Features a sophisticated dark slate theme (`#0f172a`) with glassmorphic cards and glowing profile borders.
- **High-End Typography**: Powered by the 'Outfit' Google Font for clinical, authoritative readability.
- **Dynamic Content Injection**: JavaScript dynamically updates the user's name, role, photo, and quote from a structured data array.
- **Professional Iconography**: Integrated stylized quotation marks to establish an immediate "Customer Voice" context.
- **Responsive Design**: The spotlight card and imagery scale gracefully for mobile and desktop screens.

## How it Works

1. **Structured Data Management**: Testimonials are stored as objects within a primary `testimonials` array, allowing for easy updates and scalability.
2. **Recursive Logic Lifecycle**: The `updateTestimonial` function uses a combination of index tracking and `setTimeout` to create an infinite loop.
3. **DOM Synchronization**: Uses destructured variables to update multiple landing spots in the UI (img, name, role, quote) simultaneously in a single function call.
4. **State-Based Transitions**: The CSS handles the visual depth through absolute positioning and backdrop filters, keeping the HTML clean and semantic.

## Technologies Used

- **HTML5**: Semantic structure for social proof components.
- **CSS3**: Custom properties (Variables), radial gradients, glassmorphism, and Backdrop Filter.
- **JavaScript**: Vanilla JS optimized for structured data management and recursive timing.
- **Google Fonts**: 'Outfit' for a sophisticated corporate branding feel.
- **Unsplash API**: High-quality professional profile photography.

## How to Run

1. Open `index.html` in your web browser.
2. Observe as the testimonials automatically cycle every 4 seconds, presenting different professional endorsements from the community.

---

*Part of the 43JS Projects series.*

