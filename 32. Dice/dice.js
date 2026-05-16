/* 
    Project: Premium Dice Probability Engine (Project 32)
    Logic: Manages dice-face state using FontAwesome icons and coordinates 
    rolling animations with a timed state update.
    Part of: 43JS Challenge
*/

const btn = document.querySelector('#btn');
const diceContainer = document.querySelector('#dice-container');

// Map of dice faces to FontAwesome classes
const diceFaces = [
    'fa-dice-one',
    'fa-dice-two',
    'fa-dice-three',
    'fa-dice-four',
    'fa-dice-five',
    'fa-dice-six'
];

/**
 * Executes a rolling sequence:
 * 1. Adds animation classes
 * 2. Delays state update to match animation peak
 * 3. Updates DOM with new FontAwesome icons
 */
function rollDice() {
    // Add rolling animation
    const currentDice = diceContainer.querySelectorAll('.dice-icon');
    currentDice.forEach(dice => dice.classList.add('rolling'));

    // Disable button during roll to prevent state overlap
    btn.disabled = true;

    // Wait for the peak of the spin (600ms matching CSS)
    setTimeout(() => {
        let diceHTML = '';
        
        for (let i = 0; i < 2; i++) {
            const randomIndex = Math.floor(Math.random() * 6);
            const selectedFace = diceFaces[randomIndex];
            diceHTML += `<i class="fas ${selectedFace} dice-icon"></i>`;
        }
        
        diceContainer.innerHTML = diceHTML;
        btn.disabled = false;
    }, 600);
}

// Event Listeners
btn.addEventListener('click', rollDice);

// Initial Roll on Load (Optional: for a dynamic first impression)
// rollDice();