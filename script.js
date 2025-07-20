const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// --- Game Variables ---
let x, y, dx, dy;
let paddleX;
let rightPressed = false;
let leftPressed = false;
let score = 0;
let lives = 3;
let level = 1;
let totalBricks = 0;

// --- Ball Configuration ---
const ballRadius = 10;
let initialDx = 2;
let initialDy = -2;
const MAX_SPEED_X = 4; // Maximum horizontal speed

// --- Paddle Configuration ---
const paddleHeight = 10;
let paddleWidth = 75;
const PADDLE_DEFAULT_WIDTH = 75;

// --- Brick Configuration ---
let brickRowCount = 3;
let brickColumnCount = 5;
const brickWidth = 75;
const brickHeight = 20;
const brickPadding = 10;
const brickOffsetTop = 30;
const brickOffsetLeft = 30;
const bricks = [];

// --- Item Configuration ---
const items = [];
const ITEM_TYPE_PADDLE_WIDE = 'paddle_wide';
const itemRadius = 8;
const itemSpeed = 2;
const PADDLE_WIDE_WIDTH = 110;


// --- Event Listeners ---
document.addEventListener('keydown', keyDownHandler, false);
document.addEventListener('keyup', keyUpHandler, false);
document.addEventListener('mousemove', mouseMoveHandler, false);

function keyDownHandler(e) {
    if (e.key == 'Right' || e.key == 'ArrowRight') rightPressed = true;
    else if (e.key == 'Left' || e.key == 'ArrowLeft') leftPressed = true;
}

function keyUpHandler(e) {
    if (e.key == 'Right' || e.key == 'ArrowRight') rightPressed = false;
    else if (e.key == 'Left' || e.key == 'ArrowLeft') leftPressed = false;
}

function mouseMoveHandler(e) {
    const relativeX = e.clientX - canvas.offsetLeft;
    if (relativeX > paddleWidth / 2 && relativeX < canvas.width - paddleWidth / 2) {
        paddleX = relativeX - paddleWidth / 2;
    }
}

// --- Game Setup ---
function setupLevel() {
    totalBricks = 0;
    items.length = 0; // Clear items

    // Set difficulty based on level
    if (level === 1) {
        brickRowCount = 3;
        brickColumnCount = 5;
        initialDx = 2;
        initialDy = -2;
    } else if (level === 2) {
        brickRowCount = 4;
        brickColumnCount = 6;
        initialDx = 2.5;
        initialDy = -2.5;
    } else if (level === 3) {
        brickRowCount = 5;
        brickColumnCount = 7;
        initialDx = 3;
        initialDy = -3;
    }

    for (let c = 0; c < brickColumnCount; c++) {
        bricks[c] = [];
        for (let r = 0; r < brickRowCount; r++) {
            let status = 1;
            if (level === 3 && (r === 0 || r === 1)) {
                 status = 2;
            }
            bricks[c][r] = { x: 0, y: 0, status: status };
            if(status > 0) totalBricks++;
        }
    }
    resetBallAndPaddle(true); // Full reset for new level
}


function resetBallAndPaddle(newLevel = false) {
    x = canvas.width / 2;
    y = canvas.height - 30;
    dx = initialDx;
    dy = initialDy;
    // Reset paddle size only on game over, not between levels
    if (newLevel) {
        paddleWidth = PADDLE_DEFAULT_WIDTH;
    }
    paddleX = (canvas.width - paddleWidth) / 2;
}

// --- Collision Detection ---
function collisionDetection() {
    // Brick collision
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            const b = bricks[c][r];
            if (b.status > 0) {
                if (x > b.x && x < b.x + brickWidth && y > b.y && y < b.y + brickHeight) {
                    dy = -dy;
                    b.status--;
                    if (b.status === 0) {
                        score++;
                        totalBricks--;
                        if (Math.random() < 0.3) { // 30% chance
                            items.push({ x: b.x + brickWidth / 2, y: b.y, type: ITEM_TYPE_PADDLE_WIDE });
                        }
                    }
                    if (totalBricks === 0) {
                        level++;
                        if (level > 3) {
                            alert('YOU WIN, CONGRATULATIONS!');
                            document.location.reload();
                        } else {
                            alert('LEVEL ' + (level) + '!');
                            setupLevel();
                        }
                    }
                }
            }
        }
    }

    // Item collision
    for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i];
        if (item.y > canvas.height - paddleHeight - itemRadius &&
            item.x > paddleX && item.x < paddleX + paddleWidth) {
            activatePowerUp(item.type);
            items.splice(i, 1);
        }
    }
}

// --- Power-ups ---
function activatePowerUp(type) {
    if (type === ITEM_TYPE_PADDLE_WIDE) {
        paddleWidth = PADDLE_WIDE_WIDTH;
    }
}

// --- Drawing Functions ---
function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#000'; // Black ball
    ctx.fill();
    ctx.closePath();
}

function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddleX, canvas.height - paddleHeight, paddleWidth, paddleHeight);
    ctx.fillStyle = '#d5000d'; // Urawa Red
    ctx.fill();
    ctx.closePath();
}

function drawBricks() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            if (bricks[c][r].status > 0) {
                const brickX = (c * (brickWidth + brickPadding)) + brickOffsetLeft;
                const brickY = (r * (brickHeight + brickPadding)) + brickOffsetTop;
                bricks[c][r].x = brickX;
                bricks[c][r].y = brickY;
                ctx.beginPath();
                ctx.rect(brickX, brickY, brickWidth, brickHeight);
                if (bricks[c][r].status === 2) {
                    ctx.fillStyle = '#333';
                } else {
                    ctx.fillStyle = '#d5000d';
                }
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}

function drawItems() {
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        item.y += itemSpeed;
        ctx.beginPath();
        ctx.arc(item.x, item.y, itemRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
        ctx.closePath();
        ctx.font = 'bold 10px Arial';
        ctx.fillStyle = '#000';
        ctx.fillText('W', item.x - 4, item.y + 4);
    }
}

function drawUI() {
    ctx.font = '16px Arial';
    ctx.fillStyle = '#000';
    ctx.fillText('Score: ' + score, 8, 20);
    ctx.fillText('Lives: ' + lives, canvas.width - 65, 20);
    ctx.fillText('Level: ' + level, canvas.width / 2 - 30, 20);
}

// --- Main Game Loop ---
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBricks();
    drawBall();
    drawPaddle();
    drawItems();
    drawUI();
    collisionDetection();

    // Wall collision
    if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) {
        dx = -dx;
    }

    // Top wall collision
    if (y + dy < ballRadius) {
        dy = -dy;
    } else if (y + dy > canvas.height - ballRadius) {
        // Paddle collision
        if (x > paddleX && x < paddleX + paddleWidth) {
            // Calculate hit position on paddle (-1 to 1)
            let collidePoint = (x - (paddleX + paddleWidth / 2)) / (paddleWidth / 2);
            // Adjust angle based on hit position
            dx = collidePoint * MAX_SPEED_X;
            dy = -dy;
        } else {
            lives--;
            if (!lives) {
                alert('GAME OVER');
                document.location.reload();
            } else {
                resetBallAndPaddle(false); // Reset ball and paddle position, but not size
            }
        }
    }

    // Paddle movement
    if (rightPressed && paddleX < canvas.width - paddleWidth) {
        paddleX += 7;
    } else if (leftPressed && paddleX > 0) {
        paddleX -= 7;
    }

    x += dx;
    y += dy;

    requestAnimationFrame(draw);
}

// --- Start Game ---
setupLevel();
draw();