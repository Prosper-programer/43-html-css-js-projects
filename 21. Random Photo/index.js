/**
 * Project: Premium Random Photo Gallery Logic
 * Description: Dynamically generates and appends high-quality random images 
 * from the Lorem Picsum API.
 */

// Select display and control elements from the DOM
const imageContainerEl = document.getElementById('image-container');
const loadMoreBtn = document.getElementById('load-more-btn');

// Initial load: Add 6 images to populate the gallery
addNewImages(6);

/**
 * Event Listener: Load More
 * Triggers the addition of 4 new random images on every click.
 */
loadMoreBtn.addEventListener('click', () => {
    addNewImages(4);
});

/**
 * addNewImages
 * Creates and appends a specific number of unique img elements to the gallery.
 * @param {number} count - The number of images to generate.
 */
function addNewImages(count) {
    for (let i = 0; i < count; i++) {
        const newImgEl = document.createElement('img');
        
        // Use Lorem Picsum with a random seed to ensure uniqueness
        // We also append a timestamp or random number to prevent browser caching
        const randomID = Math.floor(Math.random() * 2000);
        newImgEl.src = `https://picsum.photos/300/300?random=${randomID}`;
        newImgEl.alt = "Random photography inspiration";
        
        // Append to the container
        imageContainerEl.appendChild(newImgEl);
    }
}