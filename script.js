// ---------- 1. Variables (the game's "memory") ----------

// Grab the HTML elements we need
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

// The board: 9 empty spots. Index 0 = top-left, index 8 = bottom-right.
let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X"; // X always starts
let gameActive = true;   // false when someone wins or it's a draw

// All 8 ways to win (rows, columns, diagonals), as board indexes
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// ---------- 2. Functions ----------

// Runs when a player clicks a cell
function handleMove(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index); // read data-index from the HTML

  // Ignore the click if the cell is taken or the game is over
  if (board[index] !== "" || !gameActive) {
    return;
  }

  // Save the move and show it on screen
  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase()); // adds "x" or "o" class for color
  cell.disabled = true;                            // can't click it again

  // Check the result of this move
  const winningCombo = checkWin();

  if (winningCombo) {
    // Someone won: highlight the 3 cells and show a message
    for (let i = 0; i < winningCombo.length; i++) {
      cells[winningCombo[i]].classList.add("winner");
    }
    statusText.textContent = "🎉 Player " + currentPlayer + " wins!";
    gameActive = false;
  } else if (checkDraw()) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
  } else {
    switchPlayer();
  }
}

// Looks for a winning combination. Returns it, or null if none.
function checkWin() {
  for (let i = 0; i < winningCombinations.length; i++) {
    const combo = winningCombinations[i];
    const a = board[combo[0]];
    const b = board[combo[1]];
    const c = board[combo[2]];

    // All three must be the same AND not empty
    if (a !== "" && a === b && b === c) {
      return combo;
    }
  }
  return null;
}

// Draw = no empty cells left (we only call this when there's no winner)
function checkDraw() {
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      return false; // found an empty cell, so the game goes on
    }
  }
  return true;
}

// Change from X to O, or from O to X
function switchPlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
  statusText.textContent = "Player " + currentPlayer + "'s turn";
}

// Reset everything for a new game
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";

  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = "";
    cells[i].disabled = false;
    cells[i].classList.remove("x", "o", "winner");
  }
}

// ---------- 3. Event listeners ----------

// Listen for a click on each of the 9 cells
for (let i = 0; i < cells.length; i++) {
  cells[i].addEventListener("click", handleMove);
}

restartButton.addEventListener("click", restartGame);
