/**
 * Project: Modern Titanium Clock Logic
 * Description: Calculates the rotation degrees for hour, minute, and second hands 
 * and updates the DOM in real-time.
 */

// Select the clock hand elements from the DOM
const hourEl = document.querySelector('.hour');
const minuteEl = document.querySelector('.minute'); 
const secondEl = document.querySelector('.second');

/**
 * updateTime
 * Fetches the current time and calculates the rotation for each hand.
 * The calculation is based on the 360-degree circle (standard 12h format).
 */
function updateTime() {
    const currentDate = new Date();

    // 1. Get current time components
    const hour = currentDate.getHours();
    const minute = currentDate.getMinutes();
    const second = currentDate.getSeconds();

    // 2. Calculate Rotation Degrees
    // Hours: (hour / 12) * 360. We use modulo 12 to ensure 12h scale.
    const hourDeg = ((hour % 12) / 12) * 360;
    hourEl.style.transform = `rotate(${hourDeg}deg)`;

    // Minutes: (minute / 60) * 360
    const minuteDeg = (minute / 60) * 360;
    minuteEl.style.transform = `rotate(${minuteDeg}deg)`;

    // Seconds: (second / 60) * 360
    const secondDeg = (second / 60) * 360;
    secondEl.style.transform = `rotate(${secondDeg}deg)`;
}

/**
 * Initialization
 * Run the update function once immediately to avoid the 1-second delay,
 * then set an interval to run every second.
 */
updateTime();
setInterval(updateTime, 1000);
