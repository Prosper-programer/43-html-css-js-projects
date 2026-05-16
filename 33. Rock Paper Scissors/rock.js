/* 
    Project: Premium RPS Gaming Engine (Project 33)
    Logic: Orchestrates a state-driven gaming loop with persistent score tracking 
    and high-end visual feedback for interaction.
    Part of: 43JS Challenge
*/

// Configuration & Choice Mapping
const choices = {
    rock: { icon: 'fa-hand-back-fist', beats: 'scissors' },
    paper: { icon: 'fa-hand', beats: 'rock' },
    scissors: { icon: 'fa-hand-scissors', beats: 'paper' }
};

// State Elements
const playerView = document.getElementById('result1');
const computerView = document.getElementById('result2');
const gameStatus = document.getElementById('game-status');
const playerScoreEl = document.getElementById('score1');
const computerScoreEl = document.getElementById('score2');
const resetBtn = document.getElementById('reset-btn');

// Internal State
let scores = JSON.parse(localStorage.getItem('rps-43js-scores')) || { player: 0, computer: 0 };

/**
 * Initializes the scoreboard from localStorage
 */
const initBoard = () => {
    playerScoreEl.innerText = scores.player;
    computerScoreEl.innerText = scores.computer;
};

/**
 * Logic: Calculates the outcome and updates the UI
 */
const playRound = (playerChoice) => {
    const options = Object.keys(choices);
    const computerChoice = options[Math.floor(Math.random() * options.length)];

    // Update Viewport Icons
    playerView.innerHTML = `<i class="fas ${choices[playerChoice].icon}"></i>`;
    computerView.innerHTML = `<i class="fas ${choices[computerChoice].icon}"></i>`;

    // Process Outcome
    if (playerChoice === computerChoice) {
        gameStatus.innerText = "IT'S A TIE!";
        gameStatus.style.color = 'var(--text-muted)';
    } else if (choices[playerChoice].beats === computerChoice) {
        gameStatus.innerText = "YOU WON!";
        gameStatus.style.color = 'var(--accent-win)';
        scores.player++;
    } else {
        gameStatus.innerText = "YOU LOSE!";
        gameStatus.style.color = 'var(--accent-computer)';
        scores.computer++;
    }

    // Persist & Update UI
    localStorage.setItem('rps-43js-scores', JSON.stringify(scores));
    initBoard();
};

/**
 * Utility: Reset global state
 */
const resetStats = () => {
    scores = { player: 0, computer: 0 };
    localStorage.setItem('rps-43js-scores', JSON.stringify(scores));
    initBoard();
    gameStatus.innerText = "CHOOSE YOUR MOVE";
    gameStatus.style.color = 'var(--text-primary)';
    playerView.innerHTML = '<i class="fas fa-question pulse"></i>';
    computerView.innerHTML = '<i class="fas fa-question pulse"></i>';
};

// Event Listeners
document.getElementById('rock').addEventListener('click', () => playRound('rock'));
document.getElementById('paper').addEventListener('click', () => playRound('paper'));
document.getElementById('scissors').addEventListener('click', () => playRound('scissors'));
resetBtn.addEventListener('click', resetStats);

// Initialization
initBoard();