# Premium Pomodoro Timer

A minimalist, distraction-free productivity tool designed to help you stay in the "Zen" focus zone. Part of the 43JS Challenge.

## Features

- **Precision Session Tracking**: Provides a standard 25-minute Pomodoro countdown with 1:1 synchronization.
- **"Zen Slate" Aesthetic**: Features a high-end dark theme (`#0f172a`) with glassmorphic focus cards and soft glowing accents.
- **Iconic Controls**: Integrated FontAwesome icons for a professional, dashboard-inspired interaction experience.
- **Collision Prevention**: JavaScript logic ensures multiple intervals cannot overlap, maintaining timer accuracy.
- **Automatic Reset Lifecycle**: Notifies you when a session is complete and automatically prepares for the next.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for modern, bold time characters.

## How it Works

1. **State Management**: The app tracks `timeLeft` in raw seconds and converts it to a formatted `MM:SS` string for the UI.
2. **Interval Control**: JavaScript handles the session lifecycle using standard `setInterval` and `clearInterval` methods.
3. **Recursive Updates**: The `updateTimer()` function ensures the DOM remains perfectly in sync with the internal state every second.
4. **Responsive Flexbox**: The controls and timer display are centered and scaled for both desktop and mobile use.

## Technologies Used

- **HTML5**: Structured semantic layout.
- **CSS3**: Custom properties (Variables), radial gradients, and glassmorphism.
- **JavaScript**: Vanilla JS for focus state management and interval logic.
- **Google Fonts**: 'Outfit' for a sophisticated focus feel.
- **FontAwesome**: Professional vector icons for the control set.

## How to Run

1. Open `index.html` in your web browser.
2. Click **Start** to begin your deep focus session.
3. Use **Pause** and **Reset** to manage your time as needed.

---

*Part of the 43JS Projects series.*

