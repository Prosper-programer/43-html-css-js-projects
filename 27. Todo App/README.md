# Premium Focus TODO Dashboard

A high-fidelity task management application designed for optimal focus. Features real-time progress tracking, persistent storage, and a sophisticated designer-grade aesthetic. Part of the 43JS Challenge.

## Features

- **Strategic Progress Engine**: Features a refined progress dashboard that tracks your completion rate in real-time, helping you stay motivated.
- **Persistent Goal Storage**: Utilizes `localStorage` to ensure your tasks are saved locally in your browser, even after a page refresh.
- **Premium Glassmorphic UI**: Adopts a high-end dark slate theme (`#0f172a`) with semi-transparent task cards and glowing accent rails.
- **Dynamic Date Display**: Automatically greets the user with the current date to establish a fresh daily context for productivity.
- **Empty-State Intelligence**: Features a specialized "clear list" illustration and state that activates when all tasks are cleared.
- **State-of-the-Art Typography**: Powered by the 'Outfit' Google Font for sleek, modern readability.

## How it Works

1. **State Persistence**: Tasks are synchronized with the browser's `localStorage` using a centralized `commitTodos` and `fetchTodos` lifecycle pattern.
2. **Dynamic UI Rendering**: The `renderTasks` function rebuilds the task list from the persistent state, ensuring the UI and data are always perfectly aligned.
3. **Progress Calculation**: The dashboard calculates the percentage of completed tasks and animate the progress rail accordingly.
4. **CRUD Logic**: Implements full Create, Read, Update, and Delete capabilities through intuitive icon-based actions.

## Technologies Used

- **HTML5**: Semantic structure for a professional productivity dashboard.
- **CSS3**: Custom properties (Variables), backdrop filters, CSS Grid, and sophisticated radial gradients.
- **JavaScript**: Vanilla JS optimized for state management and DOM synchronization.
- **FontAwesome**: Professional productivity iconography.
- **Google Fonts**: 'Outfit' for a high-end corporate brand feel.

## How to Run

1. Open `index.html` in your web browser.
2. Add your goals using the focus input bar.
3. Track your daily progress through the integrated dashboard as you complete and manage your tasks.

---

*Part of the 43JS Projects series.*

