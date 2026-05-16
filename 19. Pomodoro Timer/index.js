/**
 * Project: Premium Pomodoro Timer Logic
 * Description: Manages the focus session lifecycle including start, pause, 
 * and reset functionality with real-time UI updates.
 */

// Select display and control elements from the DOM
const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

// Session State Constants
const FOCUS_TIME = 1500; // 25 minutes in seconds

// Runtime Variables
let interval;
let timeLeft = FOCUS_TIME; 

/**
 * updateTimer
 * Formats the raw seconds into a MM:SS string and updates the display.
 */
function updateTimer() {
    // 1. Calculate minutes and seconds
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    // 2. Formatting
    // padStart(2, "0") ensures 2-digit consistency (e.g., "05" instead of "5")
    const formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    
    // 3. Update DOM
    timerEl.innerText = formattedTime;
}

/**
 * startTimer
 * Initiates the countdown interval and manages the timer lifecycle.
 */
function startTimer() {
    // Prevent multiple intervals from running simultaneously
    if (interval) return;

    interval = setInterval(() => {
        timeLeft--;
        updateTimer();

        // Check if session has ended
        if (timeLeft === 0) {
            clearInterval(interval);
            interval = null;
            alert('Progress is made! Your focus session is complete.');
            timeLeft = FOCUS_TIME;
            updateTimer();
        }
    }, 1000);
}

/**
 * stopTimer
 * Pauses the current session by clearing the interval.
 */
function stopTimer() {
    clearInterval(interval);
    interval = null;
}

/**
 * resetTimer
 * Resets the session to the default focus time.
 */
function resetTimer() {
    clearInterval(interval);
    interval = null;
    timeLeft = FOCUS_TIME;
    updateTimer();
}

/**
 * Event Listeners
 * Link the buttons to their respective control functions.
 */
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

// Initial UI Synchronization
updateTimer();