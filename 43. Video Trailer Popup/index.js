/* 
    Project: Premium Cinematic Trailer Popup (Project 43)
    Logic: Manages the modal state machine and video playback controls 
    for a high-end cinematic preview experience.
    Part of: 43JS Challenge
*/

const trailerContainer = document.querySelector('.trailer-container');
const iframe = document.querySelector('#trailer-video');
const watchBtn = document.querySelector('.watch-btn');
const closeBtn = document.querySelector('.close-btn');

// Store the original source to append autoplay later
const iframeSrc = iframe.src;

/**
 * Opens the cinematic modal:
 * 1. Adds the 'active' class to trigger CSS transitions
 * 2. Starts the video playback using autoplay
 */
function openTrailer() {
    trailerContainer.classList.add('active');
    // Start autoplay for YouTube video
    iframe.src = iframeSrc + "?autoplay=1";
}

/**
 * Closes the cinematic modal:
 * 1. Removes the 'active' class
 * 2. Pauses the video by resetting the iframe src
 */
function closeTrailer() {
    trailerContainer.classList.remove('active');
    // Resetting src stops the video
    iframe.src = iframeSrc;
}

// Event Listeners
watchBtn.addEventListener('click', openTrailer);
closeBtn.addEventListener('click', closeTrailer);

// Modal Background Close (Optional: for a premium feel)
trailerContainer.addEventListener('click', (e) => {
    if (e.target === trailerContainer) {
        closeTrailer();
    }
});
