/* -----------------------------
   GENERACIÓN DE TARJETA
----------------------------- */
function generateCard() { 
  const card = [];
  const columns = [
    [1, 15],
    [16, 30],
    [31, 45],
    [46, 60],
    [61, 75]
  ];

  for (let i = 0; i < 5; i++) {
    const [min, max] = columns[i];
    const numbers = [];
    while (numbers.length < 5) {
      const n = Math.floor(Math.random() * (max - min + 1)) + min;
      if (!numbers.includes(n)) numbers.push(n);
    }
    card.push(numbers);
  }

  card[2][2] = "BINGO";
  return card;
}

/* -----------------------------
   MOSTRAR TARJETA EN PANTALLA
----------------------------- */
function displayCard(card) {
  const cardContainer = document.getElementById("cardBingo");
  cardContainer.innerHTML = "";

  const letters = ["B", "I", "N", "G", "O"];
  for (let i = 0; i < 5; i++) {
    const headerCell = document.createElement("div");
    headerCell.classList.add("header-cell");
    headerCell.textContent = letters[i];
    cardContainer.appendChild(headerCell);
  }

  // Celdas del bingo
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.textContent = card[col][row];

      if (row === 2 && col === 2) {
        cell.classList.add("free");
        cell.textContent = "★";
      }

      // 🔹 Evento manual de clic
      cell.addEventListener("click", () => {
        if (row === 2 && col === 2) return;

        if (!currentCall) {
          alert("Primero saca un número del bombo 🎱");
          return;
        }

        const allowed = getAllowedPositions(winningPattern);
        const isAllowed = allowed.some(([r, c]) => r === row && c === col);
        if (!isAllowed) {
          alert("❌ Esa celda no forma parte del patrón seleccionado");
          return;
        }

        const cellNumber = parseInt(cell.textContent);
        const cellLetter = ["B", "I", "N", "G", "O"][col];

        if (cellNumber === currentCall.number && cellLetter === currentCall.letter) {
          cell.classList.add("marked");
          checkWin();
        } else {
          alert(`❌ Ese número no corresponde a ${currentCall.letter}${currentCall.number}`);
        }
      });

      cardContainer.appendChild(cell);
    }
  }
}

/* -----------------------------
   MATRIZ DE CELDAS MARCADAS
----------------------------- */
function getMarkedMatrix() {
  const cells = Array.from(document.querySelectorAll(".cell"));
  const matrix = [];

  for (let r = 0; r < 5; r++) {
    const row = [];
    for (let c = 0; c < 5; c++) {
      const index = r * 5 + c;
      const cell = cells[index];
      row.push(cell && (cell.classList.contains("marked") || cell.classList.contains("free")));
    }
    matrix.push(row);
  }

  return matrix;
}

/* -----------------------------
   POSICIONES PERMITIDAS
----------------------------- */
function getAllowedPositions(pattern) {
  const allowed = [];

  switch (pattern) {
    case "linea":
      for (let c = 0; c < 5; c++)
        for (let r = 0; r < 5; r++) allowed.push([r, c]);
      break;
    case "diagonal":
    case "x":
      for (let i = 0; i < 5; i++) allowed.push([i, i], [i, 4 - i]);
      break;
    case "i":
      for (let i = 0; i < 5; i++) allowed.push([i, 2]);
      break;
    case "l":
      for (let i = 0; i < 5; i++) allowed.push([i, 0]);
      for (let j = 0; j < 5; j++) allowed.push([4, j]);
      break;
    case "j":
      for (let i = 0; i < 5; i++) allowed.push([i, 4]);
      for (let j = 0; j < 5; j++) allowed.push([4, j]);
      break;
    case "o":
      for (let i = 0; i < 5; i++) allowed.push([0, i], [4, i], [i, 0], [i, 4]);
      break;
    case "u":
      for (let i = 0; i < 5; i++) allowed.push([i, 0], [i, 4]);
      for (let j = 0; j < 5; j++) allowed.push([4, j]);
      break;
    case "full":
      for (let r = 0; r < 5; r++)
        for (let c = 0; c < 5; c++) allowed.push([r, c]);
      break;
  }

  return allowed;
}

/* -----------------------------
   TARJETA GUARDADA
----------------------------- */
let card;
const savedCard = localStorage.getItem("bingoCard");
if (savedCard) {
  card = JSON.parse(savedCard);
} else {
  card = generateCard();
  localStorage.setItem("bingoCard", JSON.stringify(card));
}
displayCard(card);

/* -----------------------------
   BALOTERA
----------------------------- */
let bombo = Array.from({ length: 75 }, (_, i) => i + 1);
let exit = [];

function takeNumber() {
  if (bombo.length === 0) {
    alert("No hay más números");
    return null;
  }

  const index = Math.floor(Math.random() * bombo.length);
  const number = bombo.splice(index, 1)[0];
  exit.push(number);

  let letter = "";
  if (number >= 1 && number <= 15) letter = "B";
  else if (number >= 16 && number <= 30) letter = "I";
  else if (number >= 31 && number <= 45) letter = "N";
  else if (number >= 46 && number <= 60) letter = "G";
  else if (number >= 61 && number <= 75) letter = "O";

  const numbersEl = document.getElementById("numbers");
  if (numbersEl) numbersEl.textContent = `${letter}${number}`;
  showBingoBall(letter, number);

  return { letter, number };
}

/* -----------------------------
   VERIFICAR GANADOR
----------------------------- */
function checkWin() {
  const marked = getMarkedMatrix();
  let win = false;

  switch (winningPattern) {
    case "linea": win = checkLine(marked); break;
    case "diagonal": win = checkDiagonal(marked); break;
    case "x": win = checkX(marked); break;
    case "l": win = checkL(marked); break;
    case "i": win = checkI(marked); break;
    case "j": win = checkJ(marked); break;
    case "o": win = checkO(marked); break;
    case "u": win = checkU(marked); break;
    case "full": win = checkFull(marked); break;
  }

  if (win) showBingoAnimation();
}

/* -----------------------------
   FORMAS DE GANAR
----------------------------- */
let winningPattern = "linea";
let patternLocked = false;
const winSelect = document.getElementById("winType");

winSelect.addEventListener("change", (e) => {
  if (patternLocked) {
    alert("❌ No puedes cambiar la forma hasta que termine el juego.");
    e.target.value = winningPattern;
    return;
  }

  winningPattern = e.target.value.toLowerCase();
  patternLocked = true;
  alert(`🎯 Modo seleccionado: ${e.target.selectedOptions[0].text}`);
});

function checkLine(marked) {
  for (let c = 0; c < 5; c++) {
    let fullCol = true;
    for (let r = 0; r < 5; r++) {
      if (!marked[r][c]) fullCol = false;
    }
    if (fullCol) return true;
  }
  return false;
}

function checkDiagonal(m) { return [0,1,2,3,4].every(i=>m[i][i]) || [0,1,2,3,4].every(i=>m[i][4-i]); }
function checkX(m) { return [0,1,2,3,4].every(i=>m[i][i]) && [0,1,2,3,4].every(i=>m[i][4-i]); }
function checkI(m){return m.every(row=>row[2]);}
function checkL(m){return m.every(row=>row[0])&&m[4].every(v=>v);}
function checkJ(m){return m.every(row=>row[4])&&m[4].every(v=>v);}
function checkO(m){return m[0].every(v=>v)&&m[4].every(v=>v)&&m.every(r=>r[0])&&m.every(r=>r[4]);}
function checkU(m){return m.every(r=>r[0])&&m.every(r=>r[4])&&m[4].every(v=>v);}
function checkFull(m){for(let r=0;r<5;r++)for(let c=0;c<5;c++)if(!(r===2&&c===2)&&!m[r][c])return false;return true;}

/* -----------------------------
   ANIMACIÓN DE "BINGO!"
----------------------------- */
function showBingoAnimation() {
  const anim = document.getElementById("bingoAnimation");
  anim.classList.remove("hidden");
  anim.classList.add("show");

  setTimeout(() => {
    anim.classList.remove("show");
    anim.classList.add("hidden");

    setTimeout(() => {
      const seguir = confirm("🎉 ¡BINGO! ¿Quieres seguir jugando?");
      if (seguir) {
        //  Reiniciar la tarjeta
        localStorage.removeItem("bingoCard");
        patternLocked = false;
        winningPattern = "linea";

        //  Generar nueva tarjeta
        const newCard = generateCard();
        displayCard(newCard);

        //  Reiniciar el bombo y variables del juego
        bombo = Array.from({ length: 75 }, (_, i) => i + 1);
        exit = [];
        currentCall = null;
        document.getElementById("numbers").textContent = "--";

        alert(" Nuevo juego iniciado. ¡Suerte!");
      }
    }, 300);
  }, 2000);
}


/* -----------------------------
   BOTONES
----------------------------- */
let currentCall = null;

document.getElementById("generateCard").addEventListener("click", () => {
  const newCard = generateCard();
  displayCard(newCard);
  currentCall = null;
  document.getElementById("numbers").textContent = "--";
});

document.getElementById("drawNumber").addEventListener("click", () => {
  const call = takeNumber();
  if (call) currentCall = call;
});

/* -----------------------------
   ANIMACIÓN DE BOLA
----------------------------- */
function showBingoBall(letter, number) {
  const ball = document.getElementById("bingoBall");
  const text = `${letter}${number}`;
  ball.textContent = text;
  ball.classList.add("show");

  setTimeout(() => ball.classList.remove("show"), 2000);
}
