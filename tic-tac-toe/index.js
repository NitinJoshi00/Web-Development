const btnMain = Array.from(document.getElementsByClassName("box"));
const Rbtn = document.querySelector("#reset-btn");
const winMsg = document.querySelector("#msg");
let chanceX = false;
let ifwin = false;

const winCases = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWin() {
  winCases.forEach((cases) => {
    if (
      btnMain[cases[0]].innerText !== "" &&
      btnMain[cases[0]].innerText === btnMain[cases[1]].innerText &&
      btnMain[cases[1]].innerText === btnMain[cases[2]].innerText
    ) {
      winMsg.innerText = `Winner is ${btnMain[cases[0]].innerText}`;
      ifwin = true;
    }
  });
}

index = 0;
btnMain.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (chanceX === true) {
      btn.innerText = "X";
      chanceX = false;
      btn.disabled = true;
    } else {
      btn.innerText = "O";
      chanceX = true;
      btn.disabled = true;
    }

    index++;
    if (index === 9) {
      winMsg.innerText = "Game Draw!";
    }
    
    checkWin();

    if (ifwin === true) {
      btnMain.forEach((btn) => {
        btn.disabled = true;
      });
    }

  });
});

Rbtn.addEventListener("click", () => {
  location.reload();
});
