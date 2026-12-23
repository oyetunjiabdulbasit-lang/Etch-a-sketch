const gridContainer = document.querySelector("#grid-container");
const resizeButton = document.querySelector("#resize-button");
const clearButton = document.querySelector("#clear-button");
const gridInfo = document.querySelector("#grid-info");

const DEFAULT_SIZE = 16;
let currentSize = DEFAULT_SIZE;

function randomRgbColor() {
  const red = Math.floor(Math.random() * 256);
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);

  return `rgb(${red}, ${green}, ${blue})`;
}

function createGrid(size) {
  currentSize = size;
  gridContainer.replaceChildren();

  const squareSize = 100 / size;
  gridContainer.style.setProperty("--square-size", `${squareSize}%`);

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < size * size; i += 1) {
    const square = document.createElement("div");
    square.classList.add("grid-square");
    square.setAttribute("aria-hidden", "true");

    // A square changes to a new random colour only when clicked.
    square.addEventListener("click", () => {
      square.style.backgroundColor = randomRgbColor();
    });

    fragment.appendChild(square);
  }

  gridContainer.appendChild(fragment);
  gridInfo.textContent = `${size} × ${size} squares (${size * size} total)`;
}

resizeButton.addEventListener("click", () => {
  const answer = prompt("How many squares per side would you like? (1–100)");

  if (answer === null) return;

  const size = Number(answer.trim());

  if (!Number.isInteger(size) || size < 1 || size > 100) {
    alert("Please enter a whole number between 1 and 100.");
    return;
  }

  createGrid(size);
});

clearButton.addEventListener("click", () => {
  createGrid(currentSize);
});

createGrid(DEFAULT_SIZE);
