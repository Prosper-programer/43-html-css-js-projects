# Premium Real-Time Character Counter

A minimalist, high-end writing utility that tracks character limits and provides instant visual feedback. Part of the 43JS Challenge.

## Features

- **Real-Time Synchronization**: Monitors input instantly, providing live updates as the user types, pastes, or edits text.
- **"Focus Editor" Aesthetic**: Features a sophisticated dark slate theme (`#0f172a`) designed to keep the user focused on their writing.
- **Glassmorphic Writer Card**: Implements professional depth with blurred backgrounds and high-end borders.
- **Dual Tracking**: Simultaneously monitors the total character count and the remaining characters left based on the `maxlength` limit.
- **Interactive Focus States**: Shifting border-glow animations and background transitions when the editor is active.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for sleek, modern character presentation.

## How it Works

1. **Input Event Handling**: Uses the modern `input` event listener, which is superior to `keyup` as it captures all forms of modification (like right-click pasting).
2. **Dynamic Limit Calculation**: Retrieves the `maxlength` attribute directly from the HTML, making the counter logic completely portable and easy to adjust.
3. **Optimized Layout**: Uses Flexbox and Grid to ensure the editor and status indicators remain perfectly centered and responsive across all devices.

## Technologies Used

- **HTML5**: Structured semantic editor layout.
- **CSS3**: Custom properties (Variables), radial gradients, glassmorphism, and custom scrollbars.
- **JavaScript**: Vanilla JS optimized for real-time input event handling.
- **Google Fonts**: 'Outfit' for a sophisticated writer tool feel.

## How to Run

1. Open `index.html` in your web browser.
2. Start typing in the central text area.
3. Observe the immediate updates in the "Total Characters" and "Remaining" badges.

---

*Part of the 43JS Projects series.*

