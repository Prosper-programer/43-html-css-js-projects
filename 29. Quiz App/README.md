# Premium Trivia Master (Quiz App)

A high-fidelity educational application designed for precision knowledge assessments. Features an interactive state engine, glassmorphic aesthetics, and a professional results summary dashboard. Part of the 43JS Challenge.

## Features

- **Dynamic Trivia Engine**: Utilizes a centralized "Knowledge Deck" that injects questions and validates answers in real-time.
- **Performance-Based Logic**: Evaluates user success rates and generates personalized performance feedback at the end of each session.
- **Premium Glassmorphic UI**: Adopts a high-end dark slate theme (`#0f172a`) with silky-smooth screen transitions and glowing feedback states.
- **Intelligent Feedback System**: Provides instant color-coded validation (Green for Success, Red for Correction) to enhance the learning process.
- **Animated Progress Tracking**: Features a refined progress rail that dynamically updates to reflect the user's journey through the knowledge deck.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for sleek, modern educational clarity.

## How it Works

1. **State-Driven Navigation**: Uses a robust `navigateTo` pattern to manage transitions between the Start Hero, Active Quiz, and Final Results screens.
2. **Sequential Logic flow**: Implements a timed transition cycle that allows users to review the correct answer before automatically moving to the next challenge.
3. **Data-Centric Architecture**: Manages questions as an array of structured objects, making it trivial to scale the trivia deck with new content.
4. **Conditional Formatting**: Calculates success percentages (e.g., 100%, 80%, etc.) to trigger specialized behavioral feedback scripts.

## Technologies Used

- **HTML5**: Structured semantic layout for a professional assessment dashboard.
- **CSS3**: Custom properties (Variables), backdrop filters, radial gradients, and keyframe animations for UI state changes.
- **JavaScript**: Vanilla JS optimized for state management and DOM synchronization.
- **FontAwesome**: Professional branding and knowledge-themed iconography.
- **Google Fonts**: 'Outfit' for a sophisticated academic brand feel.

## How to Run

1. Open `index.html` in your web browser.
2. Click **Begin Knowledge Deck** to start the trivia session.
3. Select your answers cautiously—the system will provide instant feedback.
4. Review your final **Session Results** to measure your mastery level.

---

*Part of the 43JS Projects series.*

