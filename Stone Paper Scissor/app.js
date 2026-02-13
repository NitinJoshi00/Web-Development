#! Hashbang comment can be used only once and only at start of code in first line


/*
0 --> rock
1 --> paper
2 --> scissors
*/

const images = Array.from(document.getElementsByClassName("game"));
const players = Array.from(document.getElementsByClassName("player"));
const infoBtn = document.querySelector(".info button");

players.forEach((e) => {
  e.style.display = "none";
});


let PointComp = 0;
let PointYou = 0;
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    players.forEach((e) => {
      e.style.display = "inline-block";
    });

    const compG = Math.floor(Math.random() * images.length);
    const choices = ["Rock", "Paper", "Scissors"];

    let resultMessage = `Your ${choices[index]} v/s ${choices[compG]}: `;

    if (index === 0 && compG === 1) {
      PointComp++;
      players[1].innerText = `Comp: ${PointComp}`;
      infoBtn.style.backgroundColor = "Red";
      infoBtn.style.color = "black";
      infoBtn.innerText = resultMessage + "You Lose!";
    } else if (index === 0 && compG === 2) {
      PointYou++;
      players[0].innerText = `You: ${PointYou}`;
      infoBtn.style.backgroundColor = "Green";
      infoBtn.style.color = "White";
      infoBtn.innerText = resultMessage + "You Win!";
    } else if (index === 1 && compG === 2) {
      PointComp++;
      players[1].innerText = `Comp: ${PointComp}`;
      infoBtn.style.backgroundColor = "Red";
      infoBtn.style.color = "black";
      infoBtn.innerText = resultMessage + "You Lose!";
    } else if (index === 1 && compG === 0) {
      PointYou++;
      players[0].innerText = `You: ${PointYou}`;
      infoBtn.style.backgroundColor = "Green";
      infoBtn.style.color = "White";
      infoBtn.innerText = resultMessage + "You Win!";
    } else if (index === 2 && compG === 0) {
      PointComp++;
      players[1].innerText = `Comp: ${PointComp}`;
      infoBtn.style.backgroundColor = "Red";
      infoBtn.style.color = "black";
      infoBtn.innerText = resultMessage + "You Lose!";
    } else if (index === 2 && compG === 1) {
      PointYou++;
      players[0].innerText = `You: ${PointYou}`;
      infoBtn.style.backgroundColor = "Green";
      infoBtn.style.color = "White";
      infoBtn.innerText = resultMessage + "You Win!";
    } else if (index === compG) {
      infoBtn.style.backgroundColor = "Grey";
      infoBtn.style.color = "White";
      infoBtn.innerText = resultMessage + "It's a Draw!";
    }
  });
});

const theme = document.querySelector(".theme");
let isDarkMode = false;

theme.addEventListener("click", () => {
  if (isDarkMode) {
    // Switch to light mode
    theme.lastElementChild.style.backgroundImage = "url('images/moon.png')";
    theme.style.backgroundColor = "black";
    theme.style.color = "white";
    theme.lastElementChild.style.filter = "invert(1)";
    document.body.style.backgroundColor = "#F6F2FF";
} else {
    // Switch to dark mode
    theme.lastElementChild.style.backgroundImage = "url('images/sun.png')";
    theme.style.backgroundColor = "white";
    theme.style.color = "black";
    theme.lastElementChild.style.filter = "invert(0)";
    document.body.style.backgroundColor = "#2D3142";
  }
  isDarkMode = !isDarkMode;
});
