const dino = document.getElementById("dino");
const game = document.querySelector(".game");
const scoreElement = document.getElementById("score");
const highScoreElement = document.getElementById("high-score");
const gameOverScreen = document.getElementById("game-over");
const finalScoreElement = document.getElementById("final-score");
const restartButton = document.getElementById("restart-button");
let score = 0;
let highScore = localStorage.getItem('highScore') || 0;
let isJumping = false;
let isGameOver = false;
let isPaused = false;

highScoreElement.textContent = highScore;

function jump() {
    if (!isJumping) {
        isJumping = true;
        dino.classList.add("jump");
        setTimeout(function() {
            dino.classList.remove("jump");
            isJumping = false;
        }, 600);
    }
}

function createObstacle() {
    let obstacle = document.createElement("div");
    obstacle.classList.add("cactus");
    game.appendChild(obstacle);
    let obstacleLeft = 600;

    let obstacleInterval = setInterval(() => {
        if (!isPaused) {
            if (obstacleLeft < -20) {
                clearInterval(obstacleInterval);
                game.removeChild(obstacle);
                if (!isGameOver) {
                    score++;
                    scoreElement.textContent = score;
                }
            } else {
                obstacleLeft -= 5;
                obstacle.style.left = obstacleLeft + "px";
            }

            let dinoBottom = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
            if (obstacleLeft > 0 && obstacleLeft < 70 && dinoBottom <= 40 && !isGameOver) {
                clearInterval(obstacleInterval);
                gameOver();
            }
        }
    }, 20);

    if (!isGameOver) {
        setTimeout(createObstacle, Math.random() * 2000 + 1000);
    }
}

function gameOver() {
    isGameOver = true;
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('highScore', highScore);
        highScoreElement.textContent = highScore;
    }
    finalScoreElement.textContent = score;
    gameOverScreen.classList.remove("hidden");
}

restartButton.addEventListener("click", () => {
    window.location.reload();
});

document.addEventListener("keydown", function(event) {
    if (event.code === 'Space') {
        jump();
    } else if (event.code === 'KeyP') {
        togglePause();
    }
});

function togglePause() {
    isPaused = !isPaused;
}

createObstacle();
