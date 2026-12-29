const cells = Array.from(document.querySelectorAll(".cell"));
const statusText = document.querySelector("#status");
const restartButton = document.querySelector("#restart");
const confettiContainer = document.querySelector("#confetti");
const confettiColors = ["#2563eb", "#dc2626", "#facc15", "#ffffff", "#7c3aed"];

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

function findWinner() {
  return winningLines.find(([a, b, c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  );
}

function showConfetti() {
  confettiContainer.replaceChildren();

  for (let index = 0; index < 60; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    piece.style.setProperty("--fall-delay", `${Math.random() * 0.8}s`);
    piece.style.setProperty("--fall-duration", `${2.5 + Math.random() * 2}s`);
    piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    confettiContainer.append(piece);
  }
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer === "X" ? "mark-x" : "mark-o");
  cell.setAttribute("aria-label", `Square ${index + 1}: ${currentPlayer}`);

  const winningLine = findWinner();
  if (winningLine) {
    gameOver = true;
    statusText.textContent = `Player ${currentPlayer} Wins!`;
    statusText.classList.add("won");
    showConfetti();
    winningLine.forEach((position) => cells[position].classList.add("winner"));
    cells.forEach((button) => { button.disabled = true; });
    return;
  }

  if (board.every(Boolean)) {
    gameOver = true;
    statusText.textContent = "It's a draw!";
    cells.forEach((button) => { button.disabled = true; });
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function restartGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  confettiContainer.replaceChildren();
  statusText.classList.remove("won");

  cells.forEach((cell, index) => {
    cell.textContent = "";
    cell.classList.remove("mark-x", "mark-o", "winner");
    cell.disabled = false;
    cell.setAttribute("aria-label", `Square ${index + 1}`);
  });

  statusText.textContent = "Player X's turn";
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
restartButton.addEventListener("click", restartGame);
