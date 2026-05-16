/**
 * Project: Premium Mini Calendar Logic
 * Description: Dynamically fetches the current system date and formats it 
 * into the 'Calendar Leaf' UI.
 */

// Select display elements from the DOM
const monthEl = document.getElementById('month-name');
const dayNameEl = document.getElementById('day-name');
const dayNumberEl = document.getElementById('day-number');
const yearEl = document.getElementById('year');

/**
 * Update logic
 * We fetch the current date and use the Intl.DateTimeFormat (via toLocaleString) 
 * for localized and readable strings.
 */
const date = new Date();

// 1. Month Name (e.g., "JANUARY")
monthEl.innerText = date.toLocaleString("en", { month: "long" }).toUpperCase();

// 2. Weekday Name (e.g., "Monday")
dayNameEl.innerText = date.toLocaleString("en", { weekday: 'long' });

// 3. Day Number (e.g., "14")
dayNumberEl.innerText = date.getDate();

// 4. Full Year (e.g., "2026")
yearEl.innerText = date.getFullYear();