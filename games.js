// Game Management
let currentGame = null;
let gameRunning = false;
let currentGameCode = null;
let activeSessions = {}; // Store active game sessions

function switchTab(tab) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tab + '-tab').classList.add('active');
    document.querySelector(`[onclick="switchTab('${tab}')"]`).classList.add('active');
}

function openGame(gameName) {
    currentGame = gameName;
    
    // Check if it's a multiplayer game
    if (['tic-tac-toe', 'rock-paper-scissors'].includes(gameName)) {
        document.getElementById('code-modal').classList.remove('hidden');
        return;
    }
    
    document.querySelector('.container').style.display = 'none';
    document.getElementById('game-container').classList.remove('hidden');
    
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = '';

    switch(gameName) {
        case 'flappy-bird':
            initFlappyBird();
            break;
        case 'snake':
            initSnake();
            break;
        case 'breakout':
            initBreakout();
            break;
        case '2048':
            init2048();
            break;
        case 'pong':
            initPong();
            break;
        case 'asteroid':
            initAsteroids();
            break;
        case 'color-match':
            initColorMatch();
            break;
        case 'dino-run':
            initDinoRun();
            break;
        case 'tic-tac-toe':
            initTicTacToe();
            break;
        case 'rock-paper-scissors':
            initRockPaperScissors();
            break;
        case 'math-quest':
            initMathQuest();
            break;
        case 'speed-typing':
            initSpeedTyping();
            break;
        case 'memory-master':
            initMemoryMaster();
            break;
        case 'word-builder':
            initWordBuilder();
            break;
        case 'trivia-time':
            initTrivia();
            break;
        case 'reaction-rush':
            initReactionRush();
            break;
    }
}

function goBack() {
    gameRunning = false;
    currentGame = null;
    currentGameCode = null;
    document.querySelector('.container').style.display = 'block';
    document.getElementById('game-container').classList.add('hidden');
    document.getElementById('code-modal').classList.add('hidden');
}

// CODE ENTRY SYSTEM
function generateGameCode() {
    return Math.floor(1000 + Math.random() * 9000).toString();
}

function createNewGame() {
    currentGameCode = generateGameCode();
    activeSessions[currentGameCode] = {
        game: currentGame,
        players: ['host'],
        created: Date.now()
    };
    
    document.getElementById('join-input-container').style.display = 'none';
    document.getElementById('game-code-display').style.display = 'block';
    document.getElementById('display-code').textContent = currentGameCode;
    
    // Start game after 2 seconds or when player joins
    setTimeout(() => {
        if (activeSessions[currentGameCode] && activeSessions[currentGameCode].players.length >= 1) {
            startMultiplayerGame();
        }
    }, 3000);
}

function showJoinInput() {
    document.getElementById('join-input-container').style.display = 'block';
    document.getElementById('game-code-display').style.display = 'none';
    document.getElementById('join-code-input').focus();
}

function joinWithCode() {
    const code = document.getElementById('join-code-input').value;
    
    if (code.length !== 4) {
        alert('Please enter a 4-digit code');
        return;
    }
    
    if (!activeSessions[code]) {
        alert('Invalid code! Please check and try again.');
        return;
    }
    
    currentGameCode = code;
    activeSessions[code].players.push('guest');
    startMultiplayerGame();
}

function cancelCodeModal() {
    document.getElementById('code-modal').classList.add('hidden');
    document.getElementById('join-input-container').style.display = 'none';
    document.getElementById('game-code-display').style.display = 'none';
    document.getElementById('join-code-input').value = '';
    currentGame = null;
    currentGameCode = null;
}

function startMultiplayerGame() {
    document.getElementById('code-modal').classList.add('hidden');
    document.querySelector('.container').style.display = 'none';
    document.getElementById('game-container').classList.remove('hidden');
    
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `<div style="text-align: center; font-size: 1.2em; margin: 20px 0; opacity: 0.8;">Game Code: <span style="font-weight: bold; color: #667eea; font-size: 1.5em;">${currentGameCode}</span></div>`;

    switch(currentGame) {
        case 'tic-tac-toe':
            initTicTacToe();
            break;
        case 'rock-paper-scissors':
            initRockPaperScissors();
            break;
    }
}

// FLAPPY BIRD
function initFlappyBird() {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Flappy Bird</h2>
            <div class="score-display">Score: <span id="flappy-score">0</span></div>
        </div>
        <canvas id="flappy-canvas" width="400" height="600"></canvas>
        <p style="text-align: center; margin-top: 20px; font-size: 1.1em;">Click or Press Space to fly!</p>
    `;

    const canvas = document.getElementById('flappy-canvas');
    const ctx = canvas.getContext('2d');
    
    let bird = { x: 50, y: 250, width: 20, height: 20, velocity: 0 };
    let gravity = 0.4;
    let score = 0;
    let pipes = [];
    let gameOverFlag = false;

    function drawBird() {
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(bird.x, bird.y, bird.width, bird.height);
    }

    function drawPipes() {
        ctx.fillStyle = '#00AA00';
        pipes.forEach(pipe => {
            ctx.fillRect(pipe.x, 0, pipe.width, pipe.top);
            ctx.fillRect(pipe.x, pipe.top + 120, pipe.width, canvas.height - pipe.top - 120);
        });
    }

    function updateGame() {
        bird.velocity += gravity;
        bird.y += bird.velocity;

        pipes.forEach((pipe, index) => {
            pipe.x -= 3;
            if (pipe.x < 0) pipes.splice(index, 1);
            if (pipe.x === 150 && !pipe.scored) {
                score++;
                pipe.scored = true;
                document.getElementById('flappy-score').textContent = score;
            }
        });

        if (pipes.length === 0 || pipes[pipes.length - 1].x < 150) {
            pipes.push({ x: canvas.width, width: 50, top: Math.random() * 200 + 50, scored: false });
        }

        pipes.forEach(pipe => {
            if (bird.x < pipe.x + pipe.width && bird.x + bird.width > pipe.x) {
                if (bird.y < pipe.top || bird.y + bird.height > pipe.top + 120) {
                    gameOverFlag = true;
                }
            }
        });

        if (bird.y < 0 || bird.y + bird.height > canvas.height) {
            gameOverFlag = true;
        }
    }

    function draw() {
        ctx.fillStyle = '#87CEEB';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        drawPipes();
        drawBird();

        if (!gameOverFlag) {
            updateGame();
            requestAnimationFrame(draw);
        } else {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';
            ctx.font = '40px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('GAME OVER!', canvas.width / 2, canvas.height / 2 - 20);
            ctx.font = '30px Arial';
            ctx.fillText('Score: ' + score, canvas.width / 2, canvas.height / 2 + 30);
        }
    }

    function flap() {
        bird.velocity = -8;
    }

    canvas.addEventListener('click', flap);
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            flap();
            e.preventDefault();
        }
    });

    draw();
}

// SNAKE
function initSnake() {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Snake</h2>
            <div class="score-display">Score: <span id="snake-score">0</span></div>
        </div>
        <canvas id="snake-canvas" width="400" height="400"></canvas>
        <p style="text-align: center; margin-top: 20px;">Use Arrow Keys to move!</p>
    `;

    const canvas = document.getElementById('snake-canvas');
    const ctx = canvas.getContext('2d');
    
    const gridSize = 20;
    let snake = [{ x: 10, y: 10 }];
    let food = { x: 15, y: 15 };
    let direction = { x: 1, y: 0 };
    let nextDirection = { x: 1, y: 0 };
    let score = 0;
    let gameOverFlag = false;

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' && direction.y === 0) nextDirection = { x: 0, y: -1 };
        if (e.key === 'ArrowDown' && direction.y === 0) nextDirection = { x: 0, y: 1 };
        if (e.key === 'ArrowLeft' && direction.x === 0) nextDirection = { x: -1, y: 0 };
        if (e.key === 'ArrowRight' && direction.x === 0) nextDirection = { x: 1, y: 0 };
    });

    function update() {
        direction = nextDirection;
        const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

        if (head.x < 0 || head.x >= canvas.width / gridSize || head.y < 0 || head.y >= canvas.height / gridSize) {
            gameOverFlag = true;
            return;
        }

        for (let i = 0; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                gameOverFlag = true;
                return;
            }
        }

        snake.unshift(head);

        if (head.x === food.x && head.y === food.y) {
            score += 10;
            document.getElementById('snake-score').textContent = score;
            food = { x: Math.floor(Math.random() * (canvas.width / gridSize)), y: Math.floor(Math.random() * (canvas.height / gridSize)) };
        } else {
            snake.pop();
        }
    }

    function draw() {
        ctx.fillStyle = '#111';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00FF00';
        snake.forEach((segment, index) => {
            ctx.fillRect(segment.x * gridSize + 1, segment.y * gridSize + 1, gridSize - 2, gridSize - 2);
        });

        ctx.fillStyle = '#FF0000';
        ctx.fillRect(food.x * gridSize + 1, food.y * gridSize + 1, gridSize - 2, gridSize - 2);

        if (!gameOverFlag) {
            setTimeout(() => {
                update();
                draw();
            }, 100);
        } else {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';
            ctx.font = '30px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('GAME OVER!', canvas.width / 2, canvas.height / 2 - 20);
            ctx.fillText('Score: ' + score, canvas.width / 2, canvas.height / 2 + 20);
        }
    }

    draw();
}

// BREAKOUT
function initBreakout() {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Breakout</h2>
            <div class="score-display">Score: <span id="breakout-score">0</span></div>
        </div>
        <canvas id="breakout-canvas" width="400" height="500"></canvas>
        <p style="text-align: center; margin-top: 20px;">Move mouse left/right to control paddle!</p>
    `;

    const canvas = document.getElementById('breakout-canvas');
    const ctx = canvas.getContext('2d');
    
    let paddle = { x: 175, y: 470, width: 50, height: 10 };
    let ball = { x: 200, y: 450, radius: 5, vx: 3, vy: -3 };
    let bricks = [];
    let score = 0;
    let gameOverFlag = false;

    // Create bricks
    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 8; j++) {
            bricks.push({ x: j * 50, y: i * 20, width: 50, height: 20, visible: true });
        }
    }

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        paddle.x = e.clientX - rect.left - paddle.width / 2;
        paddle.x = Math.max(0, Math.min(canvas.width - paddle.width, paddle.x));
    });

    function update() {
        ball.x += ball.vx;
        ball.y += ball.vy;

        if (ball.x - ball.radius < 0 || ball.x + ball.radius > canvas.width) ball.vx *= -1;
        if (ball.y - ball.radius < 0) ball.vy *= -1;

        if (ball.y + ball.radius > canvas.height) {
            gameOverFlag = true;
        }

        if (ball.x > paddle.x && ball.x < paddle.x + paddle.width && ball.y + ball.radius > paddle.y) {
            ball.vy *= -1;
        }

        bricks.forEach(brick => {
            if (brick.visible && ball.x > brick.x && ball.x < brick.x + brick.width && ball.y > brick.y && ball.y < brick.y + brick.height) {
                brick.visible = false;
                ball.vy *= -1;
                score += 10;
                document.getElementById('breakout-score').textContent = score;
            }
        });
    }

    function draw() {
        ctx.fillStyle = '#333';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#00FF00';
        bricks.forEach(brick => {
            if (brick.visible) {
                ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
            }
        });

        ctx.fillStyle = '#FFFF00';
        ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);

        ctx.fillStyle = '#FF00FF';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fill();

        if (!gameOverFlag) {
            update();
            requestAnimationFrame(draw);
        } else {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';
            ctx.font = '30px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('GAME OVER!', canvas.width / 2, canvas.height / 2 - 20);
            ctx.fillText('Score: ' + score, canvas.width / 2, canvas.height / 2 + 20);
        }
    }

    draw();
}

// 2048 GAME
function init2048() {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
        <div class="game-header">
            <h2>2048</h2>
            <div class="score-display">Score: <span id="score-2048">0</span></div>
            <button class="submit-btn" onclick="reset2048()">New Game</button>
        </div>
        <div id="board-2048" class="board-2048"></div>
    `;

    let board = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
    let score = 0;

    function addTile() {
        let empty = [];
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (board[i][j] === 0) empty.push({ x: i, y: j });
            }
        }
        if (empty.length > 0) {
            let pos = empty[Math.floor(Math.random() * empty.length)];
            board[pos.x][pos.y] = Math.random() < 0.9 ? 2 : 4;
        }
    }

    function render() {
        let html = '<div style="display: grid; grid-template-columns: repeat(4, 80px); gap: 10px; padding: 20px;">';
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                let value = board[i][j];
                html += `<div style="width: 80px; height: 80px; background: ${getColor(value)}; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.8em; border-radius: 5px; color: white;">${value || ''}</div>`;
            }
        }
        html += '</div>';
        document.getElementById('board-2048').innerHTML = html;
        document.getElementById('score-2048').textContent = score;
    }

    function getColor(value) {
        const colors = {
            0: '#cdc1b4', 2: '#eee4da', 4: '#ede0c8', 8: '#f2b179', 16: '#f59563',
            32: '#f67c5f', 64: '#f65e3b', 128: '#edcf72', 256: '#edcc61', 512: '#edc850',
            1024: '#edc53f', 2048: '#edc22e'
        };
        return colors[value] || '#3c3c2f';
    }

    function move(direction) {
        let moved = false;
        let newBoard = board.map(row => [...row]);

        if (direction === 'left' || direction === 'right') {
            for (let i = 0; i < 4; i++) {
                let row = direction === 'left' ? newBoard[i] : newBoard[i].reverse();
                row = compressLine(row);
                newBoard[i] = direction === 'left' ? row : row.reverse();
            }
        } else {
            for (let j = 0; j < 4; j++) {
                let col = [];
                for (let i = 0; i < 4; i++) col.push(newBoard[i][j]);
                col = direction === 'up' ? compressLine(col) : compressLine(col).reverse();
                for (let i = 0; i < 4; i++) newBoard[i][j] = direction === 'up' ? col[i] : col[3 - i];
            }
        }

        if (JSON.stringify(board) !== JSON.stringify(newBoard)) {
            board = newBoard;
            addTile();
            moved = true;
        }

        render();
        return moved;
    }

    function compressLine(line) {
        line = line.filter(val => val !== 0);
        for (let i = 0; i < line.length - 1; i++) {
            if (line[i] === line[i + 1]) {
                line[i] *= 2;
                score += line[i];
                line.splice(i + 1, 1);
            }
        }
        while (line.length < 4) line.push(0);
        return line;
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') { move('up'); e.preventDefault(); }
        if (e.key === 'ArrowDown') { move('down'); e.preventDefault(); }
        if (e.key === 'ArrowLeft') { move('left'); e.preventDefault(); }
        if (e.key === 'ArrowRight') { move('right'); e.preventDefault(); }
    });

    window.reset2048 = () => {
        board = [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]];
        score = 0;
        addTile();
        addTile();
        render();
    };

    addTile();
    addTile();
    render();
}

// PONG GAME
function initPong() {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Pong</h2>
            <div class="score-display">Player: <span id="pong-p1">0</span> | AI: <span id="pong-p2">0</span></div>
        </div>
        <canvas id="pong-canvas" width="600" height="400"></canvas>
        <p style="text-align: center; margin-top: 20px;">Move mouse up/down!</p>
    `;

    const canvas = document.getElementById('pong-canvas');
    const ctx = canvas.getContext('2d');
    
    let player = { x: 10, y: 175, width: 10, height: 50, speed: 0 };
    let ai = { x: 580, y: 175, width: 10, height: 50, speed: 0 };
    let ball = { x: 300, y: 200, radius: 8, vx: 4, vy: 4 };
    let p1Score = 0, p2Score = 0;
    let gameOverFlag = false;

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        let mouseY = e.clientY - rect.top;
        if (mouseY < player.y + player.height / 2) player.speed = -5;
        else if (mouseY > player.y + player.height / 2) player.speed = 5;
        else player.speed = 0;
    });

    function update() {
        player.y += player.speed;
        player.y = Math.max(0, Math.min(canvas.height - player.height, player.y));

        // AI movement
        if (ball.x < 300) {
            if (ai.y + ai.height / 2 < ball.y) ai.y += 4;
            if (ai.y + ai.height / 2 > ball.y) ai.y -= 4;
        }
        ai.y = Math.max(0, Math.min(canvas.height - ai.height, ai.y));

        ball.x += ball.vx;
        ball.y += ball.vy;

        if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) ball.vy *= -1;

        if (ball.x - ball.radius < player.x + player.width && ball.y > player.y && ball.y < player.y + player.height) {
            ball.vx *= -1;
            ball.x = player.x + player.width + ball.radius;
        }

        if (ball.x + ball.radius > ai.x && ball.y > ai.y && ball.y < ai.y + ai.height) {
            ball.vx *= -1;
            ball.x = ai.x - ball.radius;
        }

        if (ball.x < 0) { p2Score++; document.getElementById('pong-p2').textContent = p2Score; ball = { x: 300, y: 200, radius: 8, vx: 4, vy: 4 }; }
        if (ball.x > canvas.width) { p1Score++; document.getElementById('pong-p1').textContent = p1Score; ball = { x: 300, y: 200, radius: 8, vx: -4, vy: 4 }; }
    }

    function draw() {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#FFF';
        ctx.fillRect(player.x, player.y, player.width, player.height);
        ctx.fillRect(ai.x, ai.y, ai.width, ai.height);
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fill();

        update();
        requestAnimationFrame(draw);
    }

    draw();
}

// ASTEROIDS GAME
function initAsteroids() {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Asteroids</h2>
            <div class="score-display">Score: <span id="asteroid-score">0</span></div>
        </div>
        <canvas id="asteroid-canvas" width="400" height="500"></canvas>
        <p style="text-align: center; margin-top: 20px;">Arrow Keys to move, Space to shoot!</p>
    `;

    const canvas = document.getElementById('asteroid-canvas');
    const ctx = canvas.getContext('2d');
    
    let player = { x: 200, y: 450, angle: 0, vx: 0, vy: 0 };
    let asteroids = [];
    let bullets = [];
    let score = 0;
    let gameOverFlag = false;
    let keys = {};

    document.addEventListener('keydown', (e) => { keys[e.key] = true; });
    document.addEventListener('keyup', (e) => { keys[e.key] = false; });

    function createAsteroids() {
        for (let i = 0; i < 5; i++) {
            asteroids.push({
                x: Math.random() * 400,
                y: Math.random() * 200,
                vx: (Math.random() - 0.5) * 3,
                vy: (Math.random() - 0.5) * 3,
                radius: 30
            });
        }
    }

    function update() {
        if (keys['ArrowLeft']) player.angle -= 0.1;
        if (keys['ArrowRight']) player.angle += 0.1;
        if (keys[' ']) {
            bullets.push({
                x: player.x,
                y: player.y,
                vx: Math.cos(player.angle) * 5,
                vy: Math.sin(player.angle) * 5
            });
            keys[' '] = false;
        }

        player.vx = Math.cos(player.angle) * 0.2;
        player.vy = Math.sin(player.angle) * 0.2;
        player.x += player.vx;
        player.y += player.vy;

        player.x = (player.x + 400) % 400;
        player.y = (player.y + 500) % 500;

        asteroids.forEach((ast, i) => {
            ast.x += ast.vx;
            ast.y += ast.vy;
            ast.x = (ast.x + 400) % 400;
            ast.y = (ast.y + 500) % 500;

            bullets.forEach((bullet, j) => {
                const dist = Math.hypot(ast.x - bullet.x, ast.y - bullet.y);
                if (dist < ast.radius) {
                    asteroids.splice(i, 1);
                    bullets.splice(j, 1);
                    score += 10;
                    document.getElementById('asteroid-score').textContent = score;
                }
            });

            const dist = Math.hypot(ast.x - player.x, ast.y - player.y);
            if (dist < ast.radius) {
                gameOverFlag = true;
            }
        });

        bullets.forEach((bullet, i) => {
            bullet.x += bullet.vx;
            bullet.y += bullet.vy;
            if (bullet.x < 0 || bullet.x > 400 || bullet.y < 0 || bullet.y > 500) {
                bullets.splice(i, 1);
            }
        });

        if (asteroids.length === 0) createAsteroids();
    }

    function draw() {
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = '#0FF';
        ctx.lineWidth = 2;
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.rotate(player.angle);
        ctx.beginPath();
        ctx.moveTo(10, 0);
        ctx.lineTo(-10, -8);
        ctx.lineTo(-5, 0);
        ctx.lineTo(-10, 8);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#0F0';
        asteroids.forEach(ast => {
            ctx.beginPath();
            ctx.arc(ast.x, ast.y, ast.radius, 0, Math.PI * 2);
            ctx.stroke();
        });

        ctx.fillStyle = '#FF0';
        bullets.forEach(bullet => {
            ctx.fillRect(bullet.x, bullet.y, 2, 2);
        });

        if (!gameOverFlag) {
            update();
            requestAnimationFrame(draw);
        } else {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#FFF';
            ctx.font = '30px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('GAME OVER!', canvas.width / 2, canvas.height / 2 - 20);
            ctx.fillText('Score: ' + score, canvas.width / 2, canvas.height / 2 + 20);
        }
    }

    createAsteroids();
    draw();
}

// COLOR MATCH
function initColorMatch() {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Color Match</h2>
            <div class="score-display">Score: <span id="color-score">0</span></div>
            <div class="timer">Time: <span id="color-time">30</span>s</div>
        </div>
        <div id="color-match-game" style="text-align: center; margin: 30px 0;"></div>
    `;

    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];
    let score = 0;
    let timeLeft = 30;
    let gameOverFlag = false;

    function generateGame() {
        let html = '<div style="margin-bottom: 30px; font-size: 2em; font-weight: bold;">';
        const textColor = colors[Math.floor(Math.random() * colors.length)];
        const displayColor = colors[Math.floor(Math.random() * colors.length)];
        
        html += `<span style="color: ${displayColor};">${colorName(textColor)}</span></div>`;
        html += '<div style="display: grid; grid-template-columns: repeat(3, 80px); gap: 10px; justify-content: center;">';
        
        const options = [...colors].sort(() => Math.random() - 0.5);
        options.forEach(color => {
            html += `<button onclick="selectColor('${color}', '${textColor}')" style="width: 80px; height: 80px; background: ${color}; border: 2px solid #ccc; border-radius: 8px; cursor: pointer; font-weight: bold;"></button>`;
        });
        html += '</div>';
        document.getElementById('color-match-game').innerHTML = html;
    }

    window.selectColor = (selected, correct) => {
        if (selected === correct) {
            score += 10;
            document.getElementById('color-score').textContent = score;
            generateGame();
        }
    };

    function colorName(color) {
        const names = { '#FF6B6B': 'RED', '#4ECDC4': 'TEAL', '#45B7D1': 'BLUE', '#FFA07A': 'SALMON', '#98D8C8': 'MINT', '#F7DC6F': 'YELLOW' };
        return names[color];
    }

    const timer = setInterval(() => {
        timeLeft--;
        document.getElementById('color-time').textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            document.getElementById('color-match-game').innerHTML = `<div style="font-size: 2em; font-weight: bold; margin: 50px 0;">GAME OVER! Final Score: ${score}</div>`;
        }
    }, 1000);

    generateGame();
}

// DINO RUN
function initDinoRun() {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Dino Run</h2>
            <div class="score-display">Score: <span id="dino-score">0</span></div>
        </div>
        <canvas id="dino-canvas" width="600" height="300"></canvas>
        <p style="text-align: center; margin-top: 20px;">Press Space or Click to jump!</p>
    `;

    const canvas = document.getElementById('dino-canvas');
    const ctx = canvas.getContext('2d');
    
    let dino = { x: 50, y: 220, width: 30, height: 30, vy: 0, jumping: false };
    let obstacles = [];
    let score = 0;
    let gameOverFlag = false;
    let gravity = 0.6;
    let speed = 5;

    document.addEventListener('keydown', (e) => {
        if ((e.code === 'Space' || e.key === ' ') && !dino.jumping) {
            dino.vy = -15;
            dino.jumping = true;
        }
    });

    canvas.addEventListener('click', () => {
        if (!dino.jumping) {
            dino.vy = -15;
            dino.jumping = true;
        }
    });

    function update() {
        dino.vy += gravity;
        dino.y += dino.vy;

        if (dino.y + dino.height >= 250) {
            dino.y = 220;
            dino.vy = 0;
            dino.jumping = false;
        }

        if (obstacles.length === 0 || obstacles[obstacles.length - 1].x < 400) {
            obstacles.push({ x: canvas.width, width: 20, height: 30, y: 250 });
        }

        obstacles.forEach((obs, i) => {
            obs.x -= speed;
            if (obs.x < -20) obstacles.splice(i, 1);

            if (dino.x < obs.x + obs.width && dino.x + dino.width > obs.x && dino.y < obs.y + obs.height && dino.y + dino.height > obs.y) {
                gameOverFlag = true;
            }
        });

        obstacles.forEach(obs => {
            if (obs.x + obs.width < dino.x && !obs.scored) {
                score += 10;
                obs.scored = true;
                document.getElementById('dino-score').textContent = score;
                if (score % 100 === 0) speed += 1;
            }
        });
    }

    function draw() {
        ctx.fillStyle = '#87CEEB';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#90EE90';
        ctx.fillRect(0, 250, canvas.width, 50);

        // Draw dino
        ctx.fillStyle = '#00AA00';
        ctx.fillRect(dino.x, dino.y, dino.width, dino.height);
        ctx.fillRect(dino.x + 25, dino.y - 10, 8, 10);

        // Draw obstacles
        ctx.fillStyle = '#8B4513';
        obstacles.forEach(obs => {
            ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        });

        if (!gameOverFlag) {
            update();
            requestAnimationFrame(draw);
        } else {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';
            ctx.font = '30px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('GAME OVER!', canvas.width / 2, canvas.height / 2 - 20);
            ctx.fillText('Score: ' + score, canvas.width / 2, canvas.height / 2 + 20);
        }
    }

    draw();
}

// EDUCATIONAL GAMES

// MATH QUEST
function initMathQuest() {
    const gameContent = document.getElementById('game-content');
    let score = 0;
    let streak = 0;
    let difficulty = 1;

    function generateProblem() {
        const operations = ['+', '-', '*'];
        const op = operations[Math.floor(Math.random() * operations.length)];
        const a = Math.floor(Math.random() * (10 * difficulty)) + 1;
        const b = Math.floor(Math.random() * (10 * difficulty)) + 1;
        
        let answer;
        let problem;
        if (op === '+') { answer = a + b; problem = `${a} + ${b}`; }
        else if (op === '-') { answer = a - b; problem = `${a} - ${b}`; }
        else { answer = a * b; problem = `${a} × ${b}`; }

        return { problem, answer };
    }

    let current = generateProblem();
    let options = [current.answer, current.answer + Math.floor(Math.random() * 20) - 10, current.answer + Math.floor(Math.random() * 20) - 10, current.answer + Math.floor(Math.random() * 20) - 10].sort(() => Math.random() - 0.5);

    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Math Quest</h2>
            <div class="score-display">Score: ${score}</div>
            <div class="streak" id="streak">Streak: ${streak}</div>
        </div>
        <div class="math-container">
            <div class="problem" id="problem">${current.problem} = ?</div>
            <div class="math-options" id="options"></div>
        </div>
    `;

    function renderOptions() {
        let html = '';
        options.forEach(opt => {
            html += `<button class="option-btn" onclick="selectMathAnswer(${opt}, ${current.answer})">${opt}</button>`;
        });
        document.getElementById('options').innerHTML = html;
    }

    window.selectMathAnswer = (selected, correct) => {
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach(btn => btn.disabled = true);

        const clickedBtn = event.target;
        if (selected === correct) {
            clickedBtn.classList.add('correct');
            score += 10;
            streak++;
            if (streak % 5 === 0) difficulty++;
        } else {
            clickedBtn.classList.add('incorrect');
            streak = 0;
        }

        setTimeout(() => {
            current = generateProblem();
            options = [current.answer, current.answer + Math.floor(Math.random() * 20) - 10, current.answer + Math.floor(Math.random() * 20) - 10, current.answer + Math.floor(Math.random() * 20) - 10].sort(() => Math.random() - 0.5);
            
            gameContent.innerHTML = `
                <div class="game-header">
                    <h2>Math Quest</h2>
                    <div class="score-display">Score: ${score}</div>
                    <div class="streak" id="streak">Streak: ${streak}</div>
                </div>
                <div class="math-container">
                    <div class="problem" id="problem">${current.problem} = ?</div>
                    <div class="math-options" id="options"></div>
                </div>
            `;
            renderOptions();
        }, 1000);
    };

    renderOptions();
}

// SPEED TYPING
function initSpeedTyping() {
    const gameContent = document.getElementById('game-content');
    const words = ['javascript', 'programming', 'computer', 'keyboard', 'developer', 'website', 'function', 'variable', 'database', 'algorithm'];
    let wordIndex = 0;
    let currentWord = words[0];
    let typed = '';
    let score = 0;
    let timeLeft = 60;
    let gameOverFlag = false;

    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Speed Typing</h2>
            <div class="score-display">Words: <span id="typing-score">0</span></div>
            <div class="timer">Time: <span id="typing-time">60</span>s</div>
        </div>
        <div class="typing-container">
            <div class="typing-text" id="typing-text"></div>
            <input type="text" id="typing-input" placeholder="Start typing..." autofocus>
        </div>
    `;

    function renderWord() {
        let html = '';
        for (let i = 0; i < currentWord.length; i++) {
            if (i < typed.length) {
                if (typed[i] === currentWord[i]) {
                    html += `<span class="correct">${currentWord[i]}</span>`;
                } else {
                    html += `<span class="incorrect">${currentWord[i]}</span>`;
                }
            } else {
                html += currentWord[i];
            }
        }
        document.getElementById('typing-text').innerHTML = html;
    }

    document.getElementById('typing-input').addEventListener('input', (e) => {
        typed = e.target.value.toLowerCase();
        
        if (typed === currentWord) {
            score++;
            document.getElementById('typing-score').textContent = score;
            wordIndex = (wordIndex + 1) % words.length;
            currentWord = words[wordIndex];
            typed = '';
            e.target.value = '';
        }
        
        renderWord();
    });

    const timer = setInterval(() => {
        timeLeft--;
        document.getElementById('typing-time').textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            document.getElementById('typing-input').disabled = true;
            gameContent.innerHTML += `<div style="text-align: center; font-size: 1.5em; font-weight: bold; margin-top: 30px;">Game Over! You typed ${score} words correctly!</div>`;
        }
    }, 1000);

    renderWord();
}

// MEMORY MASTER
function initMemoryMaster() {
    const gameContent = document.getElementById('game-content');
    const symbols = ['🌟', '🎈', '🎨', '🎭', '🎪', '🎯', '🎲', '🎳'];
    const cards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    let flipped = [];
    let matched = 0;
    let moves = 0;

    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Memory Master</h2>
            <div class="score-display">Matched: <span id="memory-matched">0</span>/8</div>
            <div class="streak">Moves: <span id="memory-moves">0</span></div>
        </div>
        <div class="memory-grid" id="memory-grid"></div>
    `;

    function renderCards() {
        let html = '';
        cards.forEach((card, index) => {
            const isFlipped = flipped.some(f => f.index === index) || matched >= 8;
            html += `<div class="memory-card ${isFlipped ? 'flipped' : ''}" onclick="flipCard(${index})">${isFlipped ? card : '?'}</div>`;
        });
        document.getElementById('memory-grid').innerHTML = html;
    }

    window.flipCard = (index) => {
        if (flipped.length < 2 && !flipped.some(f => f.index === index)) {
            flipped.push({ index, symbol: cards[index] });
            renderCards();

            if (flipped.length === 2) {
                moves++;
                document.getElementById('memory-moves').textContent = moves;

                if (flipped[0].symbol === flipped[1].symbol) {
                    matched++;
                    document.getElementById('memory-matched').textContent = matched;
                    flipped = [];
                    if (matched === 8) {
                        gameContent.innerHTML += `<div style="text-align: center; font-size: 1.5em; font-weight: bold; margin-top: 30px; color: #51cf66;">You Won! Moves: ${moves}</div>`;
                    }
                } else {
                    setTimeout(() => {
                        flipped = [];
                        renderCards();
                    }, 1000);
                }
            }
        }
    };

    renderCards();
}

// WORD BUILDER
function initWordBuilder() {
    const gameContent = document.getElementById('game-content');
    const wordList = ['HELLO', 'WORLD', 'PYTHON', 'JAVASCRIPT', 'CODING', 'GAMES', 'COMPUTER', 'KEYBOARD', 'MONITOR', 'PROGRAMMING'];
    let currentWordIndex = 0;
    let score = 0;

    function getScrambledWord(word) {
        return word.split('').sort(() => Math.random() - 0.5).join('');
    }

    function renderWord() {
        const word = wordList[currentWordIndex];
        const scrambled = getScrambledWord(word);
        
        gameContent.innerHTML = `
            <div class="game-header">
                <h2>Word Builder</h2>
                <div class="score-display">Score: ${score}</div>
            </div>
            <div class="word-container">
                <div class="scrambled-word">${scrambled}</div>
                <input type="text" id="word-input" placeholder="Type the word..." autofocus>
                <div>
                    <button class="submit-btn" onclick="submitWord('${word}')">Submit</button>
                    <button class="submit-btn" onclick="skipWord()" style="background: #999; margin-left: 10px;">Skip</button>
                </div>
            </div>
        `;

        document.getElementById('word-input').focus();
    }

    window.submitWord = (correct) => {
        const input = document.getElementById('word-input').value.toUpperCase();
        if (input === correct) {
            score += 10;
            currentWordIndex = (currentWordIndex + 1) % wordList.length;
            renderWord();
        } else {
            alert('Wrong! The word was: ' + correct);
            currentWordIndex = (currentWordIndex + 1) % wordList.length;
            renderWord();
        }
    };

    window.skipWord = () => {
        currentWordIndex = (currentWordIndex + 1) % wordList.length;
        renderWord();
    };

    renderWord();
}

// TRIVIA TIME
function initTrivia() {
    const gameContent = document.getElementById('game-content');
    const questions = [
        { q: 'What is the capital of France?', a: 'Paris', options: ['Paris', 'London', 'Berlin', 'Rome'] },
        { q: 'Which planet is closest to the Sun?', a: 'Mercury', options: ['Mercury', 'Venus', 'Earth', 'Mars'] },
        { q: 'What is the largest ocean?', a: 'Pacific', options: ['Atlantic', 'Indian', 'Pacific', 'Arctic'] },
        { q: 'Who wrote Hamlet?', a: 'Shakespeare', options: ['Shakespeare', 'Marlowe', 'Jonson', 'Wilde'] },
        { q: 'What is the chemical symbol for Gold?', a: 'Au', options: ['Go', 'Au', 'Gd', 'Ag'] }
    ];

    let qIndex = 0;
    let score = 0;

    function renderQuestion() {
        const q = questions[qIndex];
        let html = `
            <div class="game-header">
                <h2>Trivia Time</h2>
                <div class="score-display">Score: ${score}/${questions.length}</div>
            </div>
            <div class="trivia-question">${q.q}</div>
            <div class="trivia-options">
        `;

        q.options.sort(() => Math.random() - 0.5).forEach(opt => {
            html += `<button class="trivia-btn" onclick="selectTrivia('${opt}', '${q.a}')">${opt}</button>`;
        });

        html += '</div>';
        gameContent.innerHTML = html;
    }

    window.selectTrivia = (selected, correct) => {
        const buttons = document.querySelectorAll('.trivia-btn');
        buttons.forEach(btn => btn.disabled = true);

        const clickedBtn = event.target;
        if (selected === correct) {
            clickedBtn.classList.add('correct');
            score++;
        } else {
            clickedBtn.classList.add('incorrect');
        }

        setTimeout(() => {
            qIndex++;
            if (qIndex < questions.length) {
                renderQuestion();
            } else {
                gameContent.innerHTML = `<div style="text-align: center; font-size: 1.5em; font-weight: bold; margin: 50px 0;">Quiz Complete! Final Score: ${score}/${questions.length}</div>`;
            }
        }, 1500);
    };

    renderQuestion();
}

// REACTION RUSH
function initReactionRush() {
    const gameContent = document.getElementById('game-content');
    gameContent.innerHTML = `
        <div class="game-header">
            <h2>Reaction Rush</h2>
            <div class="score-display">Clicks: <span id="reaction-clicks">0</span></div>
            <div class="timer">Time: <span id="reaction-time">10</span>s</div>
        </div>
        <div style="text-align: center; margin-top: 50px;">
            <div class="reaction-box wait" id="reaction-box">Wait...</div>
        </div>
    `;

    let clicks = 0;
    let timeLeft = 10;
    let gameStarted = false;
    const box = document.getElementById('reaction-box');

    const timer = setInterval(() => {
        timeLeft--;
        document.getElementById('reaction-time').textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            box.textContent = 'Game Over!';
            box.className = 'reaction-box';
            box.onclick = null;
        }
    }, 1000);

    setTimeout(() => {
        box.textContent = 'Click!';
        box.className = 'reaction-box ready';
        gameStarted = true;
        box.onclick = () => {
            if (gameStarted) {
                clicks++;
                document.getElementById('reaction-clicks').textContent = clicks;
            }
        };
    }, Math.random() * 3000 + 1000);
}

// TIC-TAC-TOE MULTIPLAYER
function initTicTacToe() {
    const gameContent = document.getElementById('game-content');
    let board = ['', '', '', '', '', '', '', '', ''];
    let currentPlayer = 'X';
    let gameOverFlag = false;
    let xWins = 0;
    let oWins = 0;

    function checkWinner() {
        const wins = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        
        for (let combo of wins) {
            if (board[combo[0]] && board[combo[0]] === board[combo[1]] && board[combo[0]] === board[combo[2]]) {
                return board[combo[0]];
            }
        }
        return board.every(cell => cell) ? 'draw' : null;
    }

    function renderBoard() {
        let html = `
            <div class="game-header">
                <h2>Tic-Tac-Toe</h2>
                <div class="score-display">X Wins: ${xWins} | O Wins: ${oWins}</div>
                <div class="streak">Current: <span style="color: ${currentPlayer === 'X' ? '#FF6B6B' : '#4ECDC4'}; font-weight: bold; font-size: 1.3em;">${currentPlayer}</span></div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(3, 100px); gap: 5px; margin: 30px auto; width: fit-content; background: #333; padding: 5px; border-radius: 10px;">
        `;

        board.forEach((cell, index) => {
            const bgColor = cell === 'X' ? '#FF6B6B' : cell === 'O' ? '#4ECDC4' : '#fff';
            const textColor = cell ? 'white' : '#333';
            html += `<button onclick="playTicTacToe(${index})" style="width: 100px; height: 100px; background: ${bgColor}; border: none; font-size: 2.5em; font-weight: bold; color: ${textColor}; cursor: pointer; border-radius: 5px; transition: all 0.2s; font-weight: bold;">${cell}</button>`;
        });

        html += '</div>';

        const winner = checkWinner();
        if (winner) {
            gameOverFlag = true;
            if (winner === 'draw') {
                html += `<div style="text-align: center; font-size: 1.5em; font-weight: bold; margin-top: 30px; color: #FFD700;">It's a Draw!</div>`;
                html += `<button class="submit-btn" onclick="location.reload()" style="margin-top: 20px;">Play Again</button>`;
            } else {
                if (winner === 'X') xWins++;
                else oWins++;
                html += `<div style="text-align: center; font-size: 1.5em; font-weight: bold; margin-top: 30px; color: ${winner === 'X' ? '#FF6B6B' : '#4ECDC4'};">Player ${winner} Wins! 🎉</div>`;
                html += `<button class="submit-btn" onclick="location.reload()" style="margin-top: 20px;">Play Again</button>`;
            }
        }

        gameContent.innerHTML = html;
    }

    window.playTicTacToe = (index) => {
        if (!board[index] && !gameOverFlag) {
            board[index] = currentPlayer;
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            renderBoard();
        }
    };

    renderBoard();
}

// ROCK PAPER SCISSORS MULTIPLAYER
function initRockPaperScissors() {
    const gameContent = document.getElementById('game-content');
    let p1Score = 0;
    let p2Score = 0;
    let roundsPlayed = 0;
    let maxRounds = 5;
    let p1Choice = null;
    let p2Choice = null;
    let roundResult = null;

    function playRound(p1, p2) {
        p1Choice = p1;
        p2Choice = p2;
        roundsPlayed++;

        if (p1 === p2) {
            roundResult = "It's a Draw!";
        } else if (
            (p1 === 'rock' && p2 === 'scissors') ||
            (p1 === 'scissors' && p2 === 'paper') ||
            (p1 === 'paper' && p2 === 'rock')
        ) {
            roundResult = 'Player 1 Wins This Round!';
            p1Score++;
        } else {
            roundResult = 'Player 2 Wins This Round!';
            p2Score++;
        }

        renderRound();
    }

    function renderRound() {
        let html = `
            <div class="game-header">
                <h2>Rock Paper Scissors</h2>
                <div class="score-display">Player 1: ${p1Score} | Player 2: ${p2Score}</div>
                <div class="streak">Round ${roundsPlayed} of ${maxRounds}</div>
            </div>
            <div style="text-align: center; margin: 30px 0;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 30px;">
                    <div>
                        <div style="font-size: 1.5em; font-weight: bold; color: #FF6B6B; margin-bottom: 15px;">Player 1</div>
                        <div style="font-size: 3em; margin-bottom: 20px;">
                            ${p1Choice === 'rock' ? '🪨' : p1Choice === 'paper' ? '📄' : p1Choice === 'scissors' ? '✂️' : '❓'}
                        </div>
                    </div>
                    <div>
                        <div style="font-size: 1.5em; font-weight: bold; color: #4ECDC4; margin-bottom: 15px;">Player 2</div>
                        <div style="font-size: 3em; margin-bottom: 20px;">
                            ${p2Choice === 'rock' ? '🪨' : p2Choice === 'paper' ? '📄' : p2Choice === 'scissors' ? '✂️' : '❓'}
                        </div>
                    </div>
                </div>
        `;

        if (roundResult) {
            html += `
                <div style="font-size: 1.5em; font-weight: bold; margin: 20px 0; color: #FFD700;">${roundResult}</div>
            `;

            if (roundsPlayed < maxRounds) {
                html += `
                    <div style="margin: 30px 0;">
                        <button class="submit-btn" onclick="location.reload()" style="background: #667eea;">Next Round</button>
                    </div>
                `;
            } else {
                const winner = p1Score > p2Score ? 'Player 1' : p2Score > p1Score ? 'Player 2' : 'It\'s a Tie';
                const color = p1Score > p2Score ? '#FF6B6B' : p2Score > p1Score ? '#4ECDC4' : '#FFD700';
                html += `
                    <div style="font-size: 1.8em; font-weight: bold; margin: 30px 0; color: ${color};">
                        ${winner} Wins the Game! 🏆
                    </div>
                    <button class="submit-btn" onclick="location.reload()" style="background: #51cf66;">Play Again</button>
                `;
            }
        }

        html += `
            </div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 40px; max-width: 400px; margin-left: auto; margin-right: auto;">
                <button class="submit-btn" onclick="playRockPaperScissors('rock', '${p2Choice || Math.random() > 0.5 ? 'paper' : 'scissors'}')" style="background: #667eea; font-size: 2em;">🪨</button>
                <button class="submit-btn" onclick="playRockPaperScissors('paper', '${p2Choice || Math.random() > 0.5 ? 'scissors' : 'rock'}')" style="background: #667eea; font-size: 2em;">📄</button>
                <button class="submit-btn" onclick="playRockPaperScissors('scissors', '${p2Choice || Math.random() > 0.5 ? 'rock' : 'paper'}')" style="background: #667eea; font-size: 2em;">✂️</button>
            </div>
            <p style="text-align: center; margin-top: 20px; font-size: 0.9em; opacity: 0.7;">Player 1 picks above, Player 2 responds!</p>
        `;

        gameContent.innerHTML = html;
    }

    window.playRockPaperScissors = (p1, p2) => {
        if (roundsPlayed < maxRounds) {
            // For P1 choice, wait for P2 to pick
            if (p1Choice === null) {
                p1Choice = p1;
                // P2 makes random choice
                const choices = ['rock', 'paper', 'scissors'];
                p2Choice = choices[Math.floor(Math.random() * 3)];
                playRound(p1, p2Choice);
            }
        }
    };

    renderRound();
}

