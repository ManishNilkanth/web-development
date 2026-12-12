let board = document.querySelector(".board");

let runSnake = 0;
let boxHeight = 30;
let boxWidth = 30;
let row = Math.floor(board.clientHeight / boxHeight);
let col = Math.floor(board.clientWidth / boxWidth);

let food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col)};
let blocks = [];
let direction = "down";
let snake = [
  {
    x: 2,
    y: 6,
  },
];

let startBtn = document.querySelector(".start-btn");
let startGame = document.querySelector(".start");
let overGame  = document.querySelector(".over");


for (let i = 0; i < row; i++) {
  for (let j = 0; j < col; j++) {
    let block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${i}-${j}`] = block;
  }
}

function render() {
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("snake");
  });
}


addEventListener("keydown", (event) => {
  console.log(event.key);
  if (event.key === "ArrowDown") {
    direction = "down";
  } else if (event.key === "ArrowUp") {
    direction = "up";
  } else if (event.key === "ArrowLeft") {
    direction = "left";
  } else if (event.key === "ArrowRight") {
    direction = "right";
  }
});

startBtn.addEventListener("click",()=>{
    
    startGame.style.display = "none";
 runSnake = setInterval(() => {

  blocks[`${food.x}-${food.y}`].classList.add("food");
  let head = snake[0];
  if (direction === "left") {
    head = {
      x: snake[0].x,
      y: snake[0].y - 1,
    };
  } else if (direction === "right") {
    head = {
      x: snake[0].x,
      y: snake[0].y + 1,
    };
  } else if (direction === "up") {
    head = {
      x: snake[0].x - 1,
      y: snake[0].y,
    };
  } else if (direction === "down") {
    head = {
      x: snake[0].x + 1,
      y: snake[0].y,
    };
  }

  if(food.x === head.x && food.y === head.y)
  {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col)};
    blocks[`${food.x}-${food.y}`].classList.add("food");

    snake.unshift(head);
  }
  gameOver(head);

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("snake");
  });

  snake.unshift(head);
  snake.pop();
  render();
}, 500);
})

function gameOver(head) {
  if (head.x < 0 || head.x >= row || (head.y < 0) | (head.y > col)) {
    clearInterval(runSnake);
    overGame.style.display = "flex";

    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("snake");
  });

  }
}

overGame.addEventListener(("click"),()=>{
    runSnake = setInterval(() => {
        gameOver.style.display = "none";
  blocks[`${food.x}-${food.y}`].classList.add("food");
  let head = snake[0];
  if (direction === "left") {
    head = {
      x: snake[0].x,
      y: snake[0].y - 1,
    };
  } else if (direction === "right") {
    head = {
      x: snake[0].x,
      y: snake[0].y + 1,
    };
  } else if (direction === "up") {
    head = {
      x: snake[0].x - 1,
      y: snake[0].y,
    };
  } else if (direction === "down") {
    head = {
      x: snake[0].x + 1,
      y: snake[0].y,
    };
  }

  if(food.x === head.x && food.y === head.y)
  {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col)};
    blocks[`${food.x}-${food.y}`].classList.add("food");

    snake.unshift(head);
  }
  gameOver(head);

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("snake");
  });

  snake.unshift(head);
  snake.pop();
  render();
}, 500);
})