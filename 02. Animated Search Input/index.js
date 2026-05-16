/**
 * Project: Animated Search Input Logic
 * Description: Toggles the 'active' class to expand/collapse the search bar.
 */

// Select DOM elements
const searchBarEl = document.querySelector('.search-container');
const magnifierEl = document.querySelector('.magnifier');

// Add click event listener to the magnifier icon
magnifierEl.addEventListener('click', () => {
    // Toggle the 'active' class on the container
    // When active, the container collapses to just the icon
    searchBarEl.classList.toggle('active');
});