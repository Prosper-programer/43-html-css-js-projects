/**
 * Project: Premium Digital Clock Logic
 * Description: Updates the clock display every second with the current system time.
 * Handles the conversion to 12-hour format and AM/PM logic.
 */

// Select display elements from the DOM
const hoursEl = document.getElementById('hour');
const minuteEl = document.getElementById('minute');
const secondsEl = document.getElementById('second');
const ampmEl = document.getElementById('ampm');

/**
 * updateClock
 * Fetches current time and updates the UI.
 */
function updateClock() {
    const now = new Date();
    
    // 1. Fetch time units
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    // 2. Determine AM or PM
    // If hours >= 12, it's PM, otherwise it's AM.
    const ampm = h >= 12 ? "PM" : "AM";

    // 3. Convert to 12-hour Format
    // We use modulo 12. If the result is 0 (midnight), we set it to 12.
    h = h % 12;
    h = h ? h : 12; // the hour '0' should be '12'

    // 4. Formatting
    // padStart(2, "0") ensures we always have two digits (e.g. "09" instead of "9")
    hoursEl.innerText = h.toString().padStart(2, "0");
    minuteEl.innerText = m.toString().padStart(2, "0");
    secondsEl.innerText = s.toString().padStart(2, "0");
    ampmEl.innerText = ampm;

    // 5. Schedule next update
    // We use setTimeout to call the function again after 1000ms
    setTimeout(updateClock, 1000);
}

// Initial call to start the clock immediately
updateClock();