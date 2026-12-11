
"use strict";

/* =========================
   1. DOM ELEMENTS
========================= */

const board = document.querySelector(".board");

const scoreElement = document.querySelector("#score");
const highScoreElement = document.querySelector("#high-score");
const timeElement = document.querySelector("#time");

const overlay = document.querySelector("#overlay");
const startScreen = document.querySelector("#start-screen");
const gameOverScreen = document.querySelector("#game-over-screen");

const startButton = document.querySelector("#start-btn");
const restartButton = document.querySelector("#restart-btn");

const finalScoreElement = document.querySelector("#final-score");
const finalTimeElement = document.querySelector("#final-time");


/* =========================
   2. GAME CONFIGURATION
========================= */

const CONFIG = {
    rows: 20,
    columns: 20,
    speed: 140,
    pointsPerFood: 10,
    storageKey: "snakeGameHighScore"
};


/* =========================
   3. GAME STATE
========================= */

let snake = [];
let food = null;

let direction = "right";
let nextDirection = "right";

let score = 0;
let highScore = loadHighScore();

let elapsedSeconds = 0;
let startTime = 0;

let gameInterval = null;
let timerInterval = null;

let isRunning = false;

let cells = [];


/* =========================
   4. INITIALIZE BOARD
========================= */

function createBoard() {

    board.innerHTML = "";

    cells = [];

    for (let row = 0; row < CONFIG.rows; row++) {

        const currentRow = [];

        for (let col = 0; col < CONFIG.columns; col++) {

            const cell = document.createElement("div");

            cell.classList.add("block");

            board.appendChild(cell);

            currentRow.push(cell);
        }

        cells.push(currentRow);
    }
}


/* =========================
   5. LOCAL STORAGE
========================= */

function loadHighScore() {

    try {

        const savedScore = Number(
            localStorage.getItem(CONFIG.storageKey)
        );

        return Number.isFinite(savedScore) && savedScore >= 0
            ? savedScore
            : 0;

    } catch (error) {

        console.warn("Could not read high score:", error);

        return 0;
    }
}


function saveHighScore() {

    try {

        localStorage.setItem(
            CONFIG.storageKey,
            String(highScore)
        );

    } catch (error) {

        console.warn("Could not save high score:", error);
    }
}


/* =========================
   6. GAME RESET
========================= */

function resetGame() {

    clearInterval(gameInterval);
    clearInterval(timerInterval);

    gameInterval = null;
    timerInterval = null;

    score = 0;
    elapsedSeconds = 0;

    direction = "right";
    nextDirection = "right";

    const centerRow = Math.floor(CONFIG.rows / 2);
    const centerCol = Math.floor(CONFIG.columns / 2);

    snake = [
        { x: centerRow, y: centerCol },
        { x: centerRow, y: centerCol - 1 },
        { x: centerRow, y: centerCol - 2 }
    ];

    food = null;

    isRunning = false;

    updateScore();
    updateTimer();
    updateHighScore();

    createBoard();

    generateFood();
    render();
}


/* =========================
   7. FOOD GENERATION
========================= */

function generateFood() {

    const emptyCells = [];

    for (let row = 0; row < CONFIG.rows; row++) {

        for (let col = 0; col < CONFIG.columns; col++) {

            const isOccupied = snake.some(
                segment => segment.x === row && segment.y === col
            );

            if (!isOccupied) {

                emptyCells.push({
                    x: row,
                    y: col
                });
            }
        }
    }

    if (emptyCells.length === 0) {

        winGame();
        return;
    }

    const randomIndex = Math.floor(
        Math.random() * emptyCells.length
    );

    food = emptyCells[randomIndex];
}


/* =========================
   8. RENDER GAME
========================= */

function render() {

    // Clear previous rendering.

    for (let row = 0; row < CONFIG.rows; row++) {

        for (let col = 0; col < CONFIG.columns; col++) {

            cells[row][col].classList.remove("snake", "food");
        }
    }

    // Render snake.

    snake.forEach((segment, index) => {

        const cell = cells[segment.x][segment.y];

        cell.classList.add("snake");

        // Make the head visually distinguishable.
        if (index === 0) {
            cell.classList.add("snake-head");
        }
    });

    // Render food.

    if (food) {

        cells[food.x][food.y].classList.add("food");
    }
}


/* =========================
   9. SNAKE MOVEMENT
========================= */

function getNextHead() {

    const head = snake[0];

    const movement = {
        up: { x: -1, y: 0 },
        down: { x: 1, y: 0 },
        left: { x: 0, y: -1 },
        right: { x: 0, y: 1 }
    };

    const move = movement[nextDirection];

    return {
        x: head.x + move.x,
        y: head.y + move.y
    };
}


function isWallCollision(head) {

    return (
        head.x < 0 ||
        head.x >= CONFIG.rows ||
        head.y < 0 ||
        head.y >= CONFIG.columns
    );
}


function isSelfCollision(head, willEat) {

    // When not eating, the tail moves away during this tick.
    const body = willEat
        ? snake
        : snake.slice(0, -1);

    return body.some(
        segment =>
            segment.x === head.x &&
            segment.y === head.y
    );
}


/* =========================
   10. MAIN GAME LOGIC
========================= */

function updateGame() {

    if (!isRunning) return;

    direction = nextDirection;

    const newHead = getNextHead();

    const willEat =
        newHead.x === food.x &&
        newHead.y === food.y;

    // Check collisions.

    if (
        isWallCollision(newHead) ||
        isSelfCollision(newHead, willEat)
    ) {

        endGame();
        return;
    }

    // Add new head.

    snake.unshift(newHead);

    if (willEat) {

        score += CONFIG.pointsPerFood;

        updateScore();

        updateHighScore();

        generateFood();

        // The snake keeps its old tail and grows.
        if (!isRunning) {
            return;
        }

    } else {

        // Remove tail to maintain snake length.
        snake.pop();
    }

    render();
}


/* =========================
   11. SCORE MANAGEMENT
========================= */

function updateScore() {

    scoreElement.textContent = score;
}


function updateHighScore() {

    if (score > highScore) {

        highScore = score;

        saveHighScore();
    }

    highScoreElement.textContent = highScore;
}


/* =========================
   12. TIMER MANAGEMENT
========================= */

function formatTime(seconds) {

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = seconds % 60;

    return (
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0")
    );
}


function updateTimer() {

    const currentTime = isRunning
        ? Math.floor((Date.now() - startTime) / 1000)
        : elapsedSeconds;

    elapsedSeconds = currentTime;

    timeElement.textContent = formatTime(elapsedSeconds);
}


function startTimer() {

    startTime = Date.now();

    timerInterval = setInterval(updateTimer, 250);
}


/* =========================
   13. START GAME
========================= */

function startGame() {

    if (isRunning) return;

    isRunning = true;

    overlay.hidden = true;

    startTimer();

    gameInterval = setInterval(
        updateGame,
        CONFIG.speed
    );
}


/* =========================
   14. GAME OVER
========================= */

function endGame() {

    if (!isRunning) return;

    isRunning = false;

    clearInterval(gameInterval);
    clearInterval(timerInterval);

    gameInterval = null;
    timerInterval = null;

    updateTimer();

    finalScoreElement.textContent = score;
    finalTimeElement.textContent = formatTime(elapsedSeconds);

    updateHighScore();

    overlay.hidden = false;

    startScreen.hidden = true;
    gameOverScreen.hidden = false;
}


function winGame() {

    endGame();

    gameOverScreen.querySelector("h2").textContent =
        "You Win!";
}


/* =========================
   15. KEYBOARD CONTROLS
========================= */

const oppositeDirections = {
    up: "down",
    down: "up",
    left: "right",
    right: "left"
};


document.addEventListener("keydown", (event) => {

    const keyMap = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right"
    };

    const newDirection = keyMap[event.key];

    if (!newDirection || !isRunning) return;

    event.preventDefault();

    // Prevent the snake from reversing direction.
    if (
        newDirection === oppositeDirections[direction]
    ) {
        return;
    }

    nextDirection = newDirection;
});


/* =========================
   16. BUTTON EVENTS
========================= */

startButton.addEventListener("click", () => {

    resetGame();

    startScreen.hidden = false;
    gameOverScreen.hidden = true;

    startGame();
});


restartButton.addEventListener("click", () => {

    resetGame();

    startScreen.hidden = true;
    gameOverScreen.hidden = true;

    startGame();
});


/* =========================
   17. APPLICATION START
========================= */

function initializeGame() {

    createBoard();

    resetGame();

    overlay.hidden = false;

    startScreen.hidden = false;
    gameOverScreen.hidden = true;
}

initializeGame();
