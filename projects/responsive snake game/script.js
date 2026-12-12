
"use strict";


/* =================================
   1. DOM ELEMENTS
================================= */

const board = document.querySelector(".board");

const scoreElement = document.querySelector("#score");
const highScoreElement = document.querySelector("#high-score");
const timeElement = document.querySelector("#time");

const overlay = document.querySelector("#overlay");

const startScreen = document.querySelector("#start-screen");
const gameOverScreen = document.querySelector("#game-over-screen");

const startButton = document.querySelector("#start-btn");
const restartButton = document.querySelector("#restart-btn");

const speedSelector = document.querySelector("#speed");

const finalScoreElement = document.querySelector("#final-score");
const finalTimeElement = document.querySelector("#final-time");
const gameOverTitle = document.querySelector("#game-over-title");


/* =================================
   2. GAME CONFIGURATION
================================= */

const CONFIG = {

    rows: 20,
    columns: 20,

    pointsPerFood: 10,

    storageKey: "snakeGameHighScore",

    speeds: {
        easy: 500,
        medium: 30000,
        hard: 150
    }

};


/* =================================
   3. GAME STATE
================================= */

let snake = [];
let food = null;

let direction = "right";
let nextDirection = "right";

let score = 0;
let highScore = loadHighScore();

let elapsedSeconds = 0;
let startTime = 0;

let currentSpeed = CONFIG.speeds.medium;

let gameInterval = null;
let timerInterval = null;

let isRunning = false;

let cells = [];


/* =================================
   4. CREATE GAME BOARD
================================= */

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


/* =================================
   5. LOCAL STORAGE
================================= */

function loadHighScore() {

    try {

        const savedScore = Number(
            localStorage.getItem(CONFIG.storageKey)
        );

        return Number.isFinite(savedScore) && savedScore >= 0
            ? savedScore
            : 0;

    } catch (error) {

        console.warn("Unable to load high score:", error);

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

        console.warn("Unable to save high score:", error);
    }

}


/* =================================
   6. SCORE MANAGEMENT
================================= */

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


/* =================================
   7. TIMER MANAGEMENT
================================= */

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

    if (isRunning) {

        elapsedSeconds = Math.floor(
            (Date.now() - startTime) / 1000
        );

    }

    timeElement.textContent = formatTime(elapsedSeconds);

}


function startTimer() {

    startTime = Date.now();

    timerInterval = setInterval(updateTimer, 250);

}


/* =================================
   8. RESET GAME
================================= */

function resetGame() {

    clearInterval(gameInterval);
    clearInterval(timerInterval);

    gameInterval = null;
    timerInterval = null;

    score = 0;

    elapsedSeconds = 0;

    direction = "right";
    nextDirection = "right";

    currentSpeed = CONFIG.speeds[speedSelector.value];

    const centerRow = Math.floor(CONFIG.rows / 2);
    const centerCol = Math.floor(CONFIG.columns / 2);

    snake = [

        { x: centerRow, y: centerCol },

        { x: centerRow, y: centerCol - 1 },

        { x: centerRow, y: centerCol - 2 }

    ];

    food = null;

    isRunning = false;

    createBoard();

    updateScore();
    updateHighScore();
    updateTimer();

    generateFood();

    render();

}


/* =================================
   9. FOOD GENERATION
================================= */

function generateFood() {

    const emptyCells = [];

    for (let row = 0; row < CONFIG.rows; row++) {

        for (let col = 0; col < CONFIG.columns; col++) {

            const isOccupied = snake.some(segment => {

                return segment.x === row && segment.y === col;

            });

            if (!isOccupied) {

                emptyCells.push({
                    x: row,
                    y: col
                });

            }

        }

    }

    // Board is completely filled.

    if (emptyCells.length === 0) {

        food = null;

        winGame();

        return;
    }

    const randomIndex = Math.floor(
        Math.random() * emptyCells.length
    );

    food = emptyCells[randomIndex];

}


/* =================================
   10. RENDER GAME
================================= */

function render() {

    // Clear old snake and food classes.

    for (let row = 0; row < CONFIG.rows; row++) {

        for (let col = 0; col < CONFIG.columns; col++) {

            cells[row][col].classList.remove(
                "snake",
                "snake-head",
                "food"
            );

        }

    }

    // Render snake.

    snake.forEach((segment, index) => {

        const cell = cells[segment.x][segment.y];

        cell.classList.add("snake");

        if (index === 0) {

            cell.classList.add("snake-head");

        }

    });

    // Render food.

    if (food) {

        cells[food.x][food.y].classList.add("food");

    }

}


/* =================================
   11. MOVEMENT LOGIC
================================= */

function getNextHead() {

    const head = snake[0];

    const movements = {

        up: { x: -1, y: 0 },

        down: { x: 1, y: 0 },

        left: { x: 0, y: -1 },

        right: { x: 0, y: 1 }

    };

    const movement = movements[nextDirection];

    return {

        x: head.x + movement.x,

        y: head.y + movement.y

    };

}


/* =================================
   12. COLLISION DETECTION
================================= */

function isWallCollision(head) {

    return (

        head.x < 0 ||

        head.x >= CONFIG.rows ||

        head.y < 0 ||

        head.y >= CONFIG.columns

    );

}


function isSelfCollision(head, willEat) {

    // If the snake is not eating, its tail will move.
    // Therefore, we exclude the tail from collision checks.

    const body = willEat
        ? snake
        : snake.slice(0, -1);

    return body.some(segment => {

        return (
            segment.x === head.x &&
            segment.y === head.y
        );

    });

}


/* =================================
   13. MAIN GAME LOOP
================================= */

function updateGame() {

    if (!isRunning) return;

    direction = nextDirection;

    const newHead = getNextHead();

    const willEat = (

        newHead.x === food.x &&

        newHead.y === food.y

    );

    // Check collisions before moving.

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

        // The snake keeps its tail and grows.

        if (!isRunning) return;

    } else {

        // Remove tail for normal movement.

        snake.pop();

    }

    render();

}


/* =================================
   14. START GAME
================================= */

function startGame() {

    if (isRunning) return;

    isRunning = true;

    overlay.hidden = true;

    startTimer();

    gameInterval = setInterval(

        updateGame,

        currentSpeed

    );

}


/* =================================
   15. END GAME
================================= */

function endGame(message = "Game Over!") {

    if (!isRunning) return;

    // Calculate final time.

    elapsedSeconds = Math.floor(
        (Date.now() - startTime) / 1000
    );

    isRunning = false;

    clearInterval(gameInterval);
    clearInterval(timerInterval);

    gameInterval = null;
    timerInterval = null;

    updateTimer();

    finalScoreElement.textContent = score;

    finalTimeElement.textContent = formatTime(elapsedSeconds);

    updateHighScore();

    gameOverTitle.textContent = message;

    overlay.hidden = false;

    startScreen.hidden = true;

    gameOverScreen.hidden = false;

}


function winGame() {

    endGame("You Win!");

}


/* =================================
   16. KEYBOARD CONTROLS
================================= */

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

    // Prevent reversing direction.

    if (
        newDirection === oppositeDirections[nextDirection]
    ) {

        return;

    }

    nextDirection = newDirection;

});


/* =================================
   17. SPEED CONTROLLER
================================= */

function changeSpeed() {

    currentSpeed = CONFIG.speeds[speedSelector.value];

    // Update running game immediately.

    if (isRunning) {

        clearInterval(gameInterval);

        gameInterval = setInterval(

            updateGame,

            currentSpeed

        );

    }

}


speedSelector.addEventListener("change", changeSpeed);


/* =================================
   18. BUTTON EVENTS
================================= */

startButton.addEventListener("click", () => {

    resetGame();

    startScreen.hidden = true;

    gameOverScreen.hidden = true;

    startGame();

});


restartButton.addEventListener("click", () => {

    resetGame();

    startScreen.hidden = true;

    gameOverScreen.hidden = true;

    startGame();

});


/* =================================
   19. INITIALIZE APPLICATION
================================= */

function initializeGame() {

    createBoard();

    resetGame();

    highScoreElement.textContent = highScore;

    overlay.hidden = false;

    startScreen.hidden = false;

    gameOverScreen.hidden = true;

}


initializeGame();
