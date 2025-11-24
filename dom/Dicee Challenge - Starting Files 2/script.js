var head = document.querySelector("h1");
var dice1 = document.querySelector(".img1");
var dice2 = document.querySelector(".img2");

function rollDice() {
  var r1 = Math.floor(Math.random() * 6) + 1;
  var r2 = Math.floor(Math.random() * 6) + 1;

  dice1.setAttribute("src", `./images/dice${r1}.png`);
  dice2.setAttribute("src", `./images/dice${r2}.png`);

  dice1.classList.add("roll");
  dice2.classList.add("roll");

  const audio = new Audio("./roll.mp3");
  audio.play();

  setTimeout(() => {
    dice1.classList.remove("roll");
    dice2.classList.remove("roll");
  }, 500);

  setTimeout(() => {
    if (r1 > r2) {
      head.innerText = "Player 1 Wins ❤️";
    } else if (r1 < r2) {
      head.innerText = "Player 2 Wins ❤️";
    } else {
      head.innerText = "Draw ❕";
    }
  }, 600);
}

document.addEventListener("keydown", (e) => {
  if (e.key === " ") {
    rollDice();
  }
});

head.addEventListener("click", () => {
  rollDice();
});
