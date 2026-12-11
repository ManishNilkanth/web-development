let board = document.querySelector(".board");

let boxHeight = 30;
let boxWidth = 30;
let row = Math.floor(board.clientHeight / boxHeight);
let col = Math.floor(board.clientWidth / boxWidth);

let blocks = [];
let direction = "down";
let snake = [
  {
    x: 2,
    y: 6,
  },
];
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

runSnake = setInterval(() => {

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
  gameOver();
  
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("snake");
  });

  snake.unshift(head);
  snake.pop();
  render();
}, 1000);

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
 
function gameOver()
{
    if (snake.x < 0 || snake.x >= row || (snake.y < 0) | (snake.y > col)) 
    {
        clearInterval(runSnake);
        alert("game over");
    }
}
