const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("scoreBoard");

let score = 0;
let box = 20; // Ek block ka size
let snake = [{ x: 10 * box, y: 10 * box }]; // Snake ki shuruat
let food = {
  x: Math.floor(Math.random() * 19 + 1) * box,
  y: Math.floor(Math.random() * 19 + 1) * box,
};
let d; // Direction

// Keyboard Control
document.addEventListener("keydown", direction);

function direction(event) {
  if (event.keyCode == 37 && d != "RIGHT") d = "LEFT";
  else if (event.keyCode == 38 && d != "DOWN") d = "UP";
  else if (event.keyCode == 39 && d != "LEFT") d = "RIGHT";
  else if (event.keyCode == 40 && d != "UP") d = "DOWN";
}

// Check Collision
function collision(head, array) {
  for (let i = 0; i < array.length; i++) {
    if (head.x == array[i].x && head.y == array[i].y) return true;
  }
  return false;
}

function draw() {
  // Background
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Snake Draw
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i == 0 ? "#00ff00" : "#008000";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
    ctx.strokeStyle = "black";
    ctx.strokeRect(snake[i].x, snake[i].y, box, box);
  }

  // Food Draw
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  // Old Head Position
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  // Move Direction
  if (d == "LEFT") snakeX -= box;
  if (d == "UP") snakeY -= box;
  if (d == "RIGHT") snakeX += box;
  if (d == "DOWN") snakeY += box;

  // Eat Food Logic
  if (snakeX == food.x && snakeY == food.y) {
    score++;
    scoreElement.innerHTML = "Score: " + score;
    food = {
      x: Math.floor(Math.random() * 19 + 1) * box,
      y: Math.floor(Math.random() * 19 + 1) * box,
    };
  } else {
    snake.pop(); // Tail remove karo
  }

  let newHead = { x: snakeX, y: snakeY };

  // Game Over Rules
  if (
    snakeX < 0 ||
    snakeX >= canvas.width ||
    snakeY < 0 ||
    snakeY >= canvas.height ||
    collision(newHead, snake)
  ) {
    clearInterval(game);
    alert("Game Over! Score: " + score);
    location.reload();
  }

  snake.unshift(newHead); // Naya head add karo
}

// Game speed (100ms = normal speed)
let game = setInterval(draw, 100);
