/**
 * Project: Premium Trivia Master Logic
 * Description: A sophisticated quiz engine featuring dynamic question injection, 
 * performance tracking, and state-driven UI transitions.
 */

window.addEventListener('DOMContentLoaded', () => {
    // --- Constants & Element Selection ---
    const screens = {
        default: document.getElementById('default-screen'),
        quiz: document.getElementById('question-area'),
        result: document.getElementById('result')
    };

    const ui = {
        questionText: document.getElementById('question'),
        currentQuestionNum: document.getElementById('current-question-number'),
        totalQuestionsNum: document.querySelectorAll('.question-num'),
        scoreDisplay: document.getElementById('score'),
        progressBar: document.getElementById('progress'),
        answerContainer: document.getElementById('answer-container'),
        finalScore: document.getElementById('final-result'),
        resultMessage: document.getElementById('result-message')
    };

    const controls = {
        startBtn: document.getElementById('start-quiz'),
        restartBtn: document.getElementById('restart-btn')
    };

    // --- Knowledge Deck ---
    const quizQuestions = [
        {
            question: "What is the primary function of '\\n' in most programming languages?",
            options: [
                { text: 'Create New Line', status: true },
                { text: 'Insert Tab Space', status: false },
                { text: 'Play Notification Sound', status: false },
                { text: 'Escape Character', status: false }
            ]
        },
        {
            question: "In the context of European history, what is the capital of France?",
            options: [
                { text: "London", status: false },
                { text: "Berlin", status: false },
                { text: "Paris", status: true },
                { text: "Madrid", status: false }
            ]
        },
        {
            question: "Which of these entries is strictly NOT a programming language?",
            options: [
                { text: "Java", status: false },
                { text: "Python", status: false },
                { text: "Swift", status: false },
                { text: "Banana", status: true }
            ]
        },
        {
            question: "What is the official chemical symbol for Gold in the periodic table?",
            options: [
                { text: "Go", status: false },
                { text: "Gd", status: false },
                { text: "Au", status: true },
                { text: "Ag", status: false }
            ]
        },
        {
            question: "Which celestial body is famously known as the 'Red Planet'?",
            options: [
                { text: "Venus", status: false },
                { text: "Mars", status: true },
                { text: "Jupiter", status: false },
                { text: "Saturn", status: false }
            ]
        }
    ];

    // --- State Variables ---
    let currentQuestionIndex = 0;
    let currentScore = 0;
    let isTransitioning = false;

    // --- Core Engine Logic ---

    /**
     * navigateTo
     * Toggles screen visibility based on the active state.
     */
    const navigateTo = (screenKey) => {
        Object.values(screens).forEach(s => s.classList.remove('active'));
        screens[screenKey].classList.add('active');
    };

    /**
     * startSession
     * Resets indicators and launches the first question.
     */
    const startSession = () => {
        currentScore = 0;
        currentQuestionIndex = 0;
        isTransitioning = false;
        
        // Update Static Elements
        ui.scoreDisplay.textContent = currentScore;
        ui.totalQuestionsNum.forEach(el => el.textContent = quizQuestions.length);

        navigateTo('quiz');
        renderQuestion();
    };

    /**
     * renderQuestion
     * Populates the dashboard with the current question and dynamic options.
     */
    const renderQuestion = () => {
        const currentData = quizQuestions[currentQuestionIndex];
        isTransitioning = false;

        // 1. Update Metadata
        ui.currentQuestionNum.textContent = currentQuestionIndex + 1;
        
        // 2. Update Progress Bar
        const progressPercentage = (currentQuestionIndex / quizQuestions.length) * 100;
        ui.progressBar.style.width = `${progressPercentage}%`;

        // 3. Inject Content
        ui.questionText.innerHTML = `<h2>${currentData.question}</h2>`;
        ui.answerContainer.innerHTML = '';

        currentData.options.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'answer-button';
            btn.textContent = option.text;
            btn.dataset.isCorrect = option.status;
            
            btn.addEventListener('click', processSelection);
            ui.answerContainer.appendChild(btn);
        });
    };

    /**
     * processSelection
     * Evaluates the user's choice and manages the transition delay.
     */
    const processSelection = (e) => {
        if (isTransitioning) return;
        isTransitioning = true;

        const selectedBtn = e.currentTarget;
        const isCorrect = selectedBtn.dataset.isCorrect === 'true';

        // 1. Visual Feedback
        const buttons = ui.answerContainer.querySelectorAll('.answer-button');
        buttons.forEach(btn => {
            if (btn.dataset.isCorrect === 'true') {
                btn.classList.add('correct');
            } else if (btn === selectedBtn) {
                btn.classList.add('incorrect');
            }
        });

        // 2. Score Update
        if (isCorrect) {
            currentScore++;
            ui.scoreDisplay.textContent = currentScore;
        }

        // 3. Sequential Management
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < quizQuestions.length) {
                renderQuestion();
            } else {
                displayPerformanceSummary();
            }
        }, 1200);
    };

    /**
     * displayPerformanceSummary
     * Calculates final metrics and generates feedback based on performance brackets.
     */
    const displayPerformanceSummary = () => {
        ui.finalScore.textContent = currentScore;
        
        const successRate = (currentScore / quizQuestions.length) * 100;
        let evaluation = "";

        if (successRate === 100) evaluation = "Exceptional! Mastery achieved.";
        else if (successRate >= 80) evaluation = "Distinguished performance!";
        else if (successRate >= 60) evaluation = "Solid effort. Keep refining.";
        else evaluation = "Continue training to improve accuracy.";

        ui.resultMessage.textContent = evaluation;
        navigateTo('result');
    };

    // --- Listeners ---
    if (controls.startBtn) controls.startBtn.addEventListener('click', startSession);
    if (controls.restartBtn) controls.restartBtn.addEventListener('click', startSession);
});


