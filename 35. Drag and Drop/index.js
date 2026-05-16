/**
 * Project: Kanban Board Logic
 * Description: Handles the drag and drop events for cards and lists.
 */

const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

// Add event listeners to all cards
cards.forEach(card => {
    card.addEventListener("dragstart", dragStart);
    card.addEventListener("dragend", dragEnd);
});

// Add event listeners to all lists
lists.forEach(list => {
    list.addEventListener("dragover", dragOver);
    list.addEventListener("dragenter", dragEnter);
    list.addEventListener("dragleave", dragLeave);
    list.addEventListener("drop", dragDrop);
});

/**
 * Triggered when a drag action starts on a card.
 * @param {Event} e - The drag event
 */
function dragStart(e) {
    // Set the data payload to the ID of the dragged element
    e.dataTransfer.setData("text/plain", this.id);
    setTimeout(() => this.style.opacity = "0.5", 0);
}

/**
 * Triggered when a drag action ends.
 */
function dragEnd() {
    this.style.opacity = "1";
}

/**
 * Triggered when a dragged element is over a valid drop target.
 * @param {Event} e - The drag event
 */
function dragOver(e) {
    // Prevent default to allow drop
    e.preventDefault();
}

/**
 * Triggered when a dragged element enters a drop target.
 * @param {Event} e - The drag event
 */
function dragEnter(e) {
    e.preventDefault();
    this.classList.add("over");
}

/**
 * Triggered when a dragged element leaves a drop target.
 */
function dragLeave() {
    this.classList.remove("over");
}

/**
 * Triggered when a dragged element is dropped onto a valid drop target.
 * @param {Event} e - The drag event
 */
function dragDrop(e) {
    const id = e.dataTransfer.getData("text/plain");
    const card = document.getElementById(id);
    
    // Append the card to the new list and clean up classes
    this.appendChild(card);
    this.classList.remove("over");
}
