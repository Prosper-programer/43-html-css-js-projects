# Luxury Analog Clock

A high-precision analog clock featuring a premium dark luxury aesthetic inspired by iconic mechanical timepieces. Part of the 43JS Challenge.

## Features

- **Real-Time Accuracy**: Syncs perfectly with the system time using the JavaScript `Date` object.
- **Premium Mechanical Look**: A deep slate background, gold second hand, and a "luxury crown" aesthetic.
- **Dynamic Rotation**: Uses mathematical conversions to translate hours, minutes, and seconds into 360-degree rotations.
- **Responsive Mastery**: Fully centered and adaptive design for various screen sizes.
- **State-of-the-Art Typography**: Utilizes the 'Outfit' font for a modern and clean display.

## How it Works

1. **Degrees Calculation**: 
   - Hours: `(hours % 12) / 12 * 360`
   - Minutes: `minutes / 60 * 360`
   - Seconds: `seconds / 60 * 360`
2. **CSS Transforms**: The calculated degrees are applied to the `rotate()` property of each hand.
3. **Smooth Update**: `setInterval` ensures the clock updates every 1000ms.

## Technologies Used

- **HTML5**: Structured mechanical layout.
- **CSS3**: Custom properties, absolute positioning, and transform-origin logic.
- **JavaScript**: Vanilla JS for real-time mathematical animations.
- **Google Fonts**: 'Outfit' for premium brand feel.
- **FontAwesome**: For the luxury brand crown icon.

## How to Run

1. Open `index.html` in your web browser.
2. Observe the smooth movement of the silver minute hand and the gold second hand.

---

*Part of the 43JS Projects series.*

