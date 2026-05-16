/**
 * Project: Premium New Year Countdown Logic
 * Description: Calculates the time remaining until the next January 1st.
 * Features automated year detection to ensure the counter never expires.
 */

// Select display elements from the DOM
const dayEl = document.getElementById('day');
const hourEl = document.getElementById('hour');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const yearDisplayEl = document.getElementById('year-display');

/**
 * Target Date Setup
 * We automatically calculate the next year so the project stays relevant.
 */
const nextYear = new Date().getFullYear() + 1;
const newYearDate = new Date(`Jan 1, ${nextYear} 00:00:00`).getTime();

// Update the UI to show which year we are counting down to
if (yearDisplayEl) yearDisplayEl.innerText = nextYear;

/**
 * updateCounter
 * Calculates the difference between now and the target date,
 * then breaks it down into days, hours, minutes, and seconds.
 */
function updateCounter() {
    const currentTime = new Date().getTime();
    const differenceInTime = newYearDate - currentTime;

    // Time unit constants in milliseconds
    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    // 1. Calculate each time unit
    // Use Math.floor to get whole numbers
    let d = Math.floor(differenceInTime / day);
    let h = Math.floor((differenceInTime % day) / hour);
    let m = Math.floor((differenceInTime % hour) / minute);
    let s = Math.floor((differenceInTime % minute) / second);

    // 2. Formatting
    // padStart(2, "0") ensures 2-digit consistency (e.g., "05" instead of "5")
    dayEl.innerText = d.toString().padStart(2, "0");
    hourEl.innerText = h.toString().padStart(2, "0");
    minutesEl.innerText = m.toString().padStart(2, "0");
    secondsEl.innerText = s.toString().padStart(2, "0");

    // 3. Recursive Schedule
    // Update every second
    setTimeout(updateCounter, 1000);
}

// Initial call to start the engine
updateCounter();