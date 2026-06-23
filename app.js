/*
=========================================
        TIC TAC TOE GAME
        Created by Dhananjay Yadav
        B.Tech CSE Student
=========================================
*/

console.log("🎮 Tic Tac Toe Game - Developed by Dhananjay Yadav");

let turnText = document.querySelector("#turn");
let boxes = document.querySelectorAll(".box");
let message = document.querySelector("#message");

let newBtn = document.querySelector("#new-btn");
let resetBtn = document.querySelector("#reset-btn");

let xScoreText = document.querySelector("#x-score");
let oScoreText = document.querySelector("#o-score");

let clickSound = document.querySelector("#clickSound");

let playerX = document.querySelector("#playerX");
let playerO = document.querySelector("#playerO");

let themeBtn = document.querySelector("#theme-btn");
let aiBtn = document.querySelector("#ai-btn");
let aboutBtn = document.querySelector("#about-btn");

let turnO = true;
let count = 0;

let xScore = 0;
let oScore = 0;

let aiMode = false;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

// Box Click Event
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (box.innerText !== "") return;

        // Click Sound
        clickSound.currentTime = 0;
        clickSound.play();

        if (turnO) {

            box.innerText = "O";
            box.classList.add("o");

            turnText.innerText =
                `${playerX.value || "Player X"} Turn`;

        } else {

            box.innerText = "X";
            box.classList.add("x");

            turnText.innerText =
                `${playerO.value || "Player O"} Turn`;
        }

        turnO = !turnO;

        box.disabled = true;

        count++;

        let winnerFound = checkWinner();

        if (aiMode && !turnO && !winnerFound) {

            setTimeout(computerMove, 500);

        }

        if (!winnerFound && count === 9) {

            message.innerText = "Match Draw!";

        }

    });

});

// Disable Boxes
function disableBoxes() {

    boxes.forEach((box) => {

        box.disabled = true;

    });

}

// Enable Boxes
function enableBoxes() {

    boxes.forEach((box) => {

        box.disabled = false;

        box.innerText = "";

        box.classList.remove("win");
        box.classList.remove("x");
        box.classList.remove("o");

    });

    count = 0;

    turnO = true;

    message.innerText = "";

    turnText.innerText = "Player O Turn";

}
// Winner Check
function checkWinner() {

    for (let pattern of winPatterns) {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {

            // Winner Message
            if (pos1 === "X") {

                xScore++;
                xScoreText.innerText = xScore;

                message.innerText =
                    `🏆 ${playerX.value || "Player X"} Wins!`;

            } else {

                oScore++;
                oScoreText.innerText = oScore;

                message.innerText =
                    `🏆 ${playerO.value || "Player O"} Wins!`;

            }

            // Highlight Winning Boxes
            boxes[pattern[0]].classList.add("win");
            boxes[pattern[1]].classList.add("win");
            boxes[pattern[2]].classList.add("win");

            // Winner Sound
            clickSound.currentTime = 0;
            clickSound.play();

            // Confetti
            confetti({
                particleCount: 200,
                spread: 100,
                origin: { y: 0.6 }
            });

            disableBoxes();

            return true;
        }
    }

    return false;
}

// AI Move
function computerMove() {

    let emptyBoxes = [];

    boxes.forEach((box, index) => {

        if (box.innerText === "") {

            emptyBoxes.push(index);

        }

    });

    if (emptyBoxes.length === 0) return;

    let randomIndex =
        emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];

    boxes[randomIndex].click();

}

// Dark Mode
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});

// AI Mode Button
aiBtn.addEventListener("click", () => {

    aiMode = !aiMode;

    if (aiMode) {

        aiBtn.innerText = "🤖 AI Mode ON";

    } else {

        aiBtn.innerText = "🤖 AI Mode OFF";

    }

});

// About Developer Button
aboutBtn.addEventListener("click", () => {

    alert(
`🎮 Tic Tac Toe Game

👨‍💻 Created by Dhananjay Yadav
🎓 B.Tech CSE Student

❤️ Thank you for playing!`
    );

});

// New Game
newBtn.addEventListener("click", () => {

    enableBoxes();

});

// Reset Game
resetBtn.addEventListener("click", () => {

    xScore = 0;
    oScore = 0;

    xScoreText.innerText = 0;
    oScoreText.innerText = 0;

    enableBoxes();

});

console.log("❤️ Thank you for checking out my project!");
console.log("👨‍💻 Created by Dhananjay Yadav");