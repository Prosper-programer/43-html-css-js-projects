/**
 * Project: Premium Double Landing Page Logic
 * Description: Manages the split-screen hover interaction by toggling 
 * active classes on the main container.
 */

// Target the left and right split panels
const splitLeftEl = document.querySelector('.left');
const splitRightEl = document.querySelector('.right');

// Target the main container that holds both panels
const containerEl = document.querySelector('.container');

/**
 * Event Listeners: Left Panel
 * Expands the left panel when hovered and shrinks it when the mouse leaves.
 */
splitLeftEl.addEventListener('mouseenter', () => {
    containerEl.classList.add('active-left');
});

splitLeftEl.addEventListener('mouseleave', () => {
    containerEl.classList.remove('active-left');
});

/**
 * Event Listeners: Right Panel
 * Expands the right panel when hovered and shrinks it when the mouse leaves.
 */
splitRightEl.addEventListener('mouseenter', () => {
    containerEl.classList.add('active-right');
});

splitRightEl.addEventListener('mouseleave', () => {
    containerEl.classList.remove('active-right');
});