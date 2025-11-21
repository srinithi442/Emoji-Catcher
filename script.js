const squares = document.querySelectorAll(".square");
const timeLeft = document.querySelector("#time-left");
const score = document.querySelector("#score");

let result = 0;
let hitPosition;
let currentTime = 60;
let timerId = null;

function randomSquare() {
    squares.forEach((square) => {
        square.classList.remove("emoji");
    });

    const randomSquareIndex = Math.floor(Math.random() * squares.length);
    const randomSquare = squares[randomSquareIndex];
    randomSquare.classList.add("emoji");
    hitPosition = randomSquare.id;
}

squares.forEach((square) => {
    square.addEventListener("mousedown", () => {
        if (square.id == hitPosition) {
            result++;
            score.textContent = result;
            hitPosition = null;
        }
    });
});

function moveEmoji() {
    timerId = setInterval(randomSquare, 500);
}

moveEmoji();

function countDown() {
    currentTime--;
    timeLeft.textContent = currentTime;

    if (currentTime === 0) {
        clearInterval(countDownTimerId);
        clearInterval(timerId);
        alert(`Game Over! Your final Score Is ${result}`);
    }
}

const countDownTimerId = setInterval(countDown, 1000);
