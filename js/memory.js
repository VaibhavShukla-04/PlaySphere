const symbols = ["🍎", "🍌", "🍇", "🍒", "🥝", "🍉", "🍍", "🥭"];
const board = document.getElementById("board");

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const movesText = document.getElementById("moves");
let firstCard = null;
let locked = false;
let moves = 0;
let matches = 0;
const message = document.getElementById("message");
let timer;

function createBoard() {
  clearTimeout(timer);
  firstCard = null;
  locked = false;
  moves = 0;
  matches = 0;
  message.textContent = "";
  movesText.textContent = moves;
  board.innerHTML = "";

  shuffle([...symbols, ...symbols]).forEach((symbol) => {
    const card = document.createElement("button");
    card.className = "memory-card";
    card.addEventListener("click", () => flipCard(card, symbol));
    card.dataset.symbol = symbol;
    board.appendChild(card);
  });
}

function flipCard(card, symbol) {
  if (locked || card.textContent !== "") return;
  card.textContent = symbol;

  if (!firstCard) {
    firstCard = card;
    return;
  }

  moves++;
  movesText.textContent = moves;

  if (firstCard.dataset.symbol === symbol) {
    firstCard = null;
    matches++;
    if (matches === symbols.length) {
      message.textContent = `You won in ${moves} moves! 🎉`;
    }
    return;
  }

  locked = true;
  timer = setTimeout(() => {
    firstCard.textContent = "";
    card.textContent = "";
    firstCard = null;
    locked = false;
  }, 800);
}
document.getElementById("restart").addEventListener("click", createBoard);
createBoard();