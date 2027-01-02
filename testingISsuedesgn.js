     const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();     const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();     const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((gitpart, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();     const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();     const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();     const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();
const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const box = 20;
const count = canvas.width / box;

let snake, food, direction, nextDirection;
let score = 0;
let gameLoop = null;
let running = false;

function startGame() {
  clearInterval(gameLoop);
  snake = [{x: 10, y: 10}];
  direction = "RIGHT";
  nextDirection = "RIGHT";
  score = 0;
  running = true;
  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "Good luck!";
  placeFood();
  draw();
  gameLoop = setInterval(update, 120);
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * count),
      y: Math.floor(Math.random() * count)
    };
  } while (snake.some(part => part.x === food.x && part.y === food.y));
}

function changeDirection(newDirection) {
  const opposite = {
    UP: "DOWN", DOWN: "UP",
    LEFT: "RIGHT", RIGHT: "LEFT"
  };
  if (newDirection !== opposite[direction]) {
    nextDirection = newDirection;
  }
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: "UP",
    ArrowDown: "DOWN",
    ArrowLeft: "LEFT",
    ArrowRight: "RIGHT"
  };
  if (keys[e.key]) {
    e.preventDefault();
    changeDirection(keys[e.key]);
  }
});

function update() {
  if (!running) return;

  direction = nextDirection;
  const head = {...snake[0]};

  if (direction === "UP") head.y--;
  if (direction === "DOWN") head.y++;
  if (direction === "LEFT") head.x--;
  if (direction === "RIGHT") head.x++;

  const eating = head.x === food.x && head.y === food.y;
  const body = eating ? snake : snake.slice(0, -1);

  if (
    head.x < 0 || head.x >= count ||
    head.y < 0 || head.y >= count ||
    body.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (eating) {
    score += 10;
    document.getElementById("score").textContent = score;
    placeFood();

    if (score % 50 === 0) {
      clearInterval(gameLoop);
      gameLoop = setInterval(update, Math.max(55, 120 - score / 10));
    }
  } else {
    snake.pop();
  }
  draw();
}

function draw() {
  ctx.fillStyle = "#172536";
  ctx.fillRect(0, 0, 400, 400);

  // Food
  ctx.fillStyle = "#fb5252";
  ctx.beginPath();
  ctx.arc(food.x * box + 10, food.y * box + 10, 9, 0, Math.PI * 2);
  ctx.fill();

  // Snake
  snake.forEach((gitpart, index) => {
    ctx.fillStyle = index === 0 ? "#4ade80" : "#22c55e";
    ctx.fillRect(part.x * box + 1, part.y * box + 1, 18, 18);
  });
}

function endGame() {
  running = false;
  clearInterval(gameLoop);
  document.getElementById("message").textContent =
    "Game Over! Final Score: " + score;
  draw();
}

draw();