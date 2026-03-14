// Game Variables
let secretNumber;
let attempts = 0;
let guesses = [];
let gameOver = false;
let maxRange = 100;
let currentDifficulty = 'medium';

// DOM Elements
const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const messageDiv = document.getElementById('message');
const hintDiv = document.getElementById('hint');
const attemptsDiv = document.getElementById('attempts');
const rangeDiv = document.getElementById('range');
const guessesList = document.getElementById('guessesList');
const gameOverSection = document.getElementById('gameOverSection');
const gameOverMessage = document.getElementById('gameOverMessage');
const playAgainBtn = document.getElementById('playAgainBtn');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');

// Initialize Game
function initializeGame() {
    secretNumber = generateRandomNumber();
    attempts = 0;
    guesses = [];
    gameOver = false;
    messageDiv.textContent = '';
    messageDiv.className = 'message';
    hintDiv.textContent = '';
    guessesList.innerHTML = '';
    gameOverSection.classList.add('hidden');
    guessInput.value = '';
    guessInput.disabled = false;
    guessBtn.disabled = false;
    attemptsDiv.textContent = '0';
    updateRangeDisplay();
    guessInput.focus();
}

// Generate Random Number based on difficulty
function generateRandomNumber() {
    const min = 1;
    let max = maxRange;

    if (currentDifficulty === 'easy') {
        max = 50;
    } else if (currentDifficulty === 'medium') {
        max = 100;
    } else if (currentDifficulty === 'hard') {
        max = 500;
    }

    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Update Range Display
function updateRangeDisplay() {
    const min = 1;
    let max = maxRange;

    if (currentDifficulty === 'easy') {
        max = 50;
    } else if (currentDifficulty === 'medium') {
        max = 100;
    } else if (currentDifficulty === 'hard') {
        max = 500;
    }

    rangeDiv.textContent = `1 - ${max}`;
}

// Handle Guess
function handleGuess() {
    if (gameOver) {
        return;
    }

    const guess = parseInt(guessInput.value);

    // Validation
    if (!guessInput.value.trim()) {
        showMessage('Please enter a number! 🙏', 'message');
        return;
    }

    if (isNaN(guess)) {
        showMessage('Please enter a valid number! 🤔', 'message');
        guessInput.value = '';
        return;
    }

    let min = 1;
    let max = currentDifficulty === 'easy' ? 50 : currentDifficulty === 'hard' ? 500 : 100;

    if (guess < min || guess > max) {
        showMessage(`Please enter a number between ${min} and ${max}! 📝`, 'message');
        guessInput.value = '';
        return;
    }

    if (guesses.includes(guess)) {
        showMessage('You already guessed that number! 🔄', 'message');
        guessInput.value = '';
        return;
    }

    // Add guess to list
    guesses.push(guess);
    attempts++;
    attemptsDiv.textContent = attempts;
    addGuessToList(guess);

    // Check the guess
    if (guess === secretNumber) {
        winGame();
    } else if (guess > secretNumber) {
        showMessage('Too High! 📈', 'too-high');
        hintDiv.textContent = `Try a number lower than ${guess}`;
    } else {
        showMessage('Too Low! 📉', 'too-low');
        hintDiv.textContent = `Try a number higher than ${guess}`;
    }

    guessInput.value = '';
    guessInput.focus();
}

// Add Guess to List
function addGuessToList(guess) {
    const guessItem = document.createElement('div');
    guessItem.className = 'guess-item';

    if (guess > secretNumber) {
        guessItem.classList.add('too-high');
        guessItem.textContent = `${guess} ↑`;
    } else if (guess < secretNumber) {
        guessItem.classList.add('too-low');
        guessItem.textContent = `${guess} ↓`;
    } else {
        guessItem.textContent = `${guess} ✓`;
    }

    guessesList.appendChild(guessItem);
}

// Win Game
function winGame() {
    gameOver = true;
    messageDiv.textContent = '🎉 Congratulations! You Found It! 🎉';
    messageDiv.className = 'message correct';
    hintDiv.textContent = `You found the number ${secretNumber} in ${attempts} attempt${attempts !== 1 ? 's' : ''}!`;

    // Show game over section
    gameOverSection.classList.remove('hidden');
    gameOverMessage.innerHTML = `
        <div style="margin-bottom: 15px;">
            🌟 You've mastered this challenge! 🌟
        </div>
        <div>
            The secret number was: <strong>${secretNumber}</strong>
        </div>
        <div style="margin-top: 10px;">
            You took ${attempts} attempt${attempts !== 1 ? 's' : ''} to win!
        </div>
    `;

    guessInput.disabled = true;
    guessBtn.disabled = true;
    disableDifficultyButtons();
}

// Show Message
function showMessage(text, className = 'message') {
    messageDiv.textContent = text;
    messageDiv.className = className;
}

// Difficulty Selection
difficultyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        difficultyBtns.forEach((b) => b.classList.remove('active'));

        // Add active class to clicked button
        btn.classList.add('active');

        // Update difficulty
        currentDifficulty = btn.dataset.difficulty;
        maxRange = currentDifficulty === 'easy' ? 50 : currentDifficulty === 'hard' ? 500 : 100;

        // Reinitialize game
        initializeGame();
    });
});

// Disable Difficulty Buttons
function disableDifficultyButtons() {
    difficultyBtns.forEach((btn) => {
        btn.disabled = true;
    });
}

// Enable Difficulty Buttons
function enableDifficultyButtons() {
    difficultyBtns.forEach((btn) => {
        btn.disabled = false;
    });
}

// Play Again
playAgainBtn.addEventListener('click', () => {
    enableDifficultyButtons();
    initializeGame();
});

// Event Listeners
guessBtn.addEventListener('click', handleGuess);

guessInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        handleGuess();
    }
});

// Start the game
initializeGame();

// Add some fun keyboard shortcuts
document.addEventListener('keydown', (event) => {
    if (event.key === 'r' || event.key === 'R') {
        if (gameOver) {
            enableDifficultyButtons();
            initializeGame();
        }
    }
});
