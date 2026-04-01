const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const menu = document.getElementById("menu");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// PLAYER
let player = {
    x: 120,
    y: canvas.height - 150,
    size: 40,
    velocityY: 0,
    gravity: 0.8,
    jumpForce: -15,
    grounded: false,
    color: "#00ffff",
    coyoteTime: 0
};

// GAME STATE
let obstacles = [];
let speed = 6;
let score = 0;
let gameOver = false;

// START
function startGame() {
    menu.style.display = "none";
    canvas.style.display = "block";
    loop();
}

// INPUT
document.addEventListener("click", () => {
    if (!gameOver) jump();
    else restart();
});

document.addEventListener("keydown", (e) => {
    if (e.code === "Space") jump();
});

// JUMP MEJORADO
function jump() {
    if (player.grounded || player.coyoteTime > 0) {
        player.velocityY = player.jumpForce;
        player.grounded = false;
        player.coyoteTime = 0;
    }
}

// SPAWN
setInterval(() => {
    obstacles.push({
        x: canvas.width,
        y: canvas.height - 140,
        width: 40,
        height: 40
    });
}, 800);

// UPDATE
function update() {

    if (gameOver) return;

    score++;
    speed += 0.002;

    // GRAVEDAD MEJORADA
    player.velocityY += player.gravity;

    if (player.velocityY > 0) {
        player.velocityY += 0.3;
    }

    player.y += player.velocityY;

    // SUELO + COYOTE TIME
    if (player.y > canvas.height - 140) {
        player.y = canvas.height - 140;
        player.velocityY = 0;
        player.grounded = true;
        player.coyoteTime = 6;
    } else {
        player.coyoteTime--;
    }

    // OBSTÁCULOS
    obstacles.forEach((obs, i) => {
        obs.x -= speed;

        if (
            player.x < obs.x + obs.width &&
            player.x + player.size > obs.x &&
            player.y < obs.y + obs.height &&
            player.y + player.size > obs.y
        ) {
            gameOver = true;
        }

        if (obs.x < -50) obstacles.splice(i, 1);
    });
}

// DRAW
function draw() {

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // MUÑEQUITO
    ctx.fillStyle = player.color;

    // cuerpo
    ctx.fillRect(player.x + 10, player.y + 10, 20, 25);

    // cabeza
    ctx.beginPath();
    ctx.arc(player.x + 20, player.y, 10, 0, Math.PI * 2);
    ctx.fill();

    // ojo
    ctx.fillStyle = "black";
    ctx.fillRect(player.x + 18, player.y - 2, 3, 3);

    // SUELO
    ctx.fillStyle = "gray";
    ctx.fillRect(0, canvas.height - 100, canvas.width, 100);

    // OBSTÁCULOS
    ctx.fillStyle = "red";
    obstacles.forEach(obs => {
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
    });

    // SCORE
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 20, 40);

    if (gameOver) {
        ctx.font = "40px Arial";
        ctx.fillText("GAME OVER", canvas.width/2 - 120, canvas.height/2);
    }
}

// LOOP
function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

// RESET
function restart() {
    obstacles = [];
    score = 0;
    speed = 6;
    gameOver = false;

    player.y = canvas.height - 150;
    player.velocityY = 0;
}