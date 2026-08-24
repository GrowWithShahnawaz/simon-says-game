let gameSqu = [];
let userSqu = [];
let btns = ["purpule", "blue", "red", "green"];

let started = false;
let level = 0;
let highestScore = 0;


let h2 = document.querySelector("h2");

document.addEventListener("keypress", function (e) {
  if (started == false) {
    console.log("game started");
    started = true;

    levelUp();
  }
});

// GAME FLASH
function gameFlash(btn) {
  btn.classList.add("flash");

  setTimeout(function () {
    btn.classList.remove("flash");
  }, 300);
}

// LEVEL UP FUNCTION AND RANDOM COLOR GENERATE
function levelUp() {
  userSqu = [];
  level++;
  h2.innerText = `Level ${level}`;

  let randIndx = Math.floor(Math.random() * 4);
  let randColor = btns[randIndx];
  let randBtn = document.querySelector(`.${randColor}`);

  // console.log(randIndx);
  // console.log(randColor);
  // console.log(randBtn);

  gameSqu.push(randColor);
  console.log(gameSqu);
  gameFlash(randBtn);
}

// USER FLASH
function userFlash(btn) {
  btn.classList.add("userFlash");

  setTimeout(function () {
    btn.classList.remove("userFlash");
  }, 200);
}

function check(idx) {
  if (gameSqu[idx] === userSqu[idx]) {
    if (gameSqu.length == userSqu.length) {
      setTimeout(levelUp, 1000);
    //   highestScore++;
    }
  } else {
    if (level > highestScore) {
      highestScore = level;
    }

    h2.innerHTML = `Game Over ! Your Score is <b>${level}</b> <br>Press any key to start. <br> Your Highest Score is <b>${highestScore}</b>`;
    document.querySelector("body").style.backgroundColor = "red";

    setTimeout(() => {
      document.querySelector("body").style.backgroundColor = "white";
    }, 200);

    gameReset();
  }
}

function btnPress() {
  userFlash(this);

  let userColor;

  userColor = this.getAttribute("id");
  userSqu.push(userColor);

  console.log(userSqu);
  check(userSqu.length - 1);
}

// ACCESS ALL BUTTONS ADD EVENT LISTENER
let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

function gameReset() {
  console.log("Game is Over !");
  started = false;
  gameSqu = [];
  userSqu = [];
  level = 0;
}
