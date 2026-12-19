
const player = document.getElementById("player");
const objects = document.getElementById("objects");

let lane = 1;
let score = 0;
let coins = 0;
let running = false;
let speed = 5;
let spawnTimer;
let gameLoop;
let jumping = false;
let sliding = false;

function updatePlayer() {
    player.style.left = [55, 155, 255][lane] + "px";
}

function moveLeft() {
    if (running && lane > 0) {
        lane--;
        updatePlayer();
    }
}

function moveRight() {
    if (running && lane < 2) {
        lane++;
        updatePlayer();
    }
}

function jump() {
    if (!running || jumping || sliding) return;

    jumping = true;
    player.style.transform = "translateY(-110px)";

    setTimeout(() => {
        player.style.transform = "";
        jumping = false;
    }, 650);
}

function slide() {
    if (!running || jumping || sliding) return;

    sliding = true;
    player.style.transform = "scaleY(0.5)";

    setTimeout(() => {
        player.style.transform = "";
        sliding = false;
    }, 650);
}

function createObject() {
    if (!running) return;

    const obj = document.createElement("div");
    const isCoin = Math.random() > 0.55;

    obj.className = "object";
    obj.textContent = isCoin ? "🪙" : "🚧";

    const objectLane = Math.floor(Math.random() * 3);
    obj.dataset.lane = objectLane;
    obj.dataset.type = isCoin ? "coin" : "obstacle";
    obj.style.left = [55, 155, 255][objectLane] + "px";
    obj.style.top = "-50px";

    objects.appendChild(obj);
}

function startGame() {
    score = 0;
    coins = 0;
    lane = 1;
    speed = 5;
    running = true;
    jumping = false;
    sliding = false;

    clearInterval(spawnTimer);
    clearInterval(gameLoop);

    objects.innerHTML = "";
    updatePlayer();

    document.getElementById("score").textContent = score;
    document.getElementById("coins").textContent = coins;
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("gameOver").classList.add("hidden");

    spawnTimer = setInterval(createObject, 1100);

    gameLoop = setInterval(updateGame, 30);
}

function updateGame() {
    if (!running) return;

    score++;
    document.getElementById("score").textContent = score;

    document.querySelectorAll(".object").forEach(obj => {
        let top = parseFloat(obj.style.top);
        top += speed;
        obj.style.top = top + "px";

        const sameLane = Number(obj.dataset.lane) === lane;

        if (top > 480 && top < 550 && sameLane) {

            if (obj.dataset.type === "coin") {
                coins++;
                document.getElementById("coins").textContent = coins;
                obj.remove();
            } else if (!jumping && !sliding) {
                endGame();
            }
        }

        if (top > 620) {
            obj.remove();
        }
    });

    if (score % 500 === 0) {
        speed += 0.3;
    }
}

function endGame() {
    running = false;

    clearInterval(spawnTimer);
    clearInterval(gameLoop);

    document.getElementById("finalScore").textContent = score;
    document.getElementById("gameOver").classList.remove("hidden");
}

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") moveLeft();
    if (e.key === "ArrowRight") moveRight();
    if (e.key === "ArrowUp" || e.key === " ") jump();
    if (e.key === "ArrowDown") slide();
});
