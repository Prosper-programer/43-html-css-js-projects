/* 
    Project: Premium Cinematic Trailer Popup (Project 43)
    Logic: Manages the modal state machine and video playback controls 
    for a high-end cinematic preview experience.
    Part of: 43JS Challenge
*/

const trailerContainer = document.querySelector('.trailer-container');
const videoElement = document.querySelector('video');
const watchBtn = document.querySelector('.watch-btn');
const closeBtn = document.querySelector('.close-btn');

/**
 * Opens the cinematic modal:
 * 1. Adds the 'active' class to trigger CSS transitions
 * 2. Starts the video playback
 */
function openTrailer() {
    trailerContainer.classList.add('active');
    videoElement.play();
}

/**
 * Closes the cinematic modal:
 * 1. Removes the 'active' class
 * 2. Pauses and resets the video to the beginning
 */
function closeTrailer() {
    trailerContainer.classList.remove('active');
    videoElement.pause();
    videoElement.currentTime = 0;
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

