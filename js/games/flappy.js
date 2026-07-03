// Flappy Bird

class FlappyGame extends GameEngine {
    constructor() {
        super('flappy');
        this.bird = {};
        this.pipes = [];
        this.pipeSpawnTimer = 0;
        this.gameStarted = false;
    }
    
    init() {
        this.initCanvas();
        this.initGame();
        this.setupTouchControls();
    }
    
    initGame() {
        const cfg = CONFIG.FLAPPY;
        
        this.bird = {
            x: this.canvas.width / 4,
            y: this.canvas.height / 2,
            size: cfg.BIRD_SIZE,
            vy: 0,
            gravity: cfg.BIRD_GRAVITY,
            jumpForce: cfg.BIRD_JUMP
        };
        
        this.pipes = [];
        this.pipeSpawnTimer = 0;
        this.score = 0;
        this.lives = 1;
        this.gameOver = false;
        this.gameStarted = false;
    }
    
    setupTouchControls() {
        InputManager.callbacks.start = [];
        InputManager.callbacks.start.push((touch) => {
            this.jump();
        });
    }
    
    jump() {
        if (this.gameOver) return;
        this.gameStarted = true;
        this.bird.vy = CONFIG.FLAPPY.BIRD_JUMP;
    }
    
    update(deltaTime) {
        if (this.gameOver) return;
        
        if (!this.gameStarted) return;
        
        // Actualizar pájaro
        this.bird.vy += this.bird.gravity;
        this.bird.y += this.bird.vy;
        
        // Colisión con suelo/techo
        if (this.bird.y + this.bird.size / 2 > this.canvas.height) {
            this.die();
        }
        if (this.bird.y - this.bird.size / 2 < 0) {
            this.die();
        }
        
        // Generar tuberías
        this.pipeSpawnTimer += deltaTime;
        if (this.pipeSpawnTimer > CONFIG.FLAPPY.SPAWN_INTERVAL) {
            this.createPipe();
            this.pipeSpawnTimer = 0;
        }
        
        // Actualizar tuberías
        this.pipes = this.pipes.filter(pipe => pipe.x > -100);
        for (let pipe of this.pipes) {
            pipe.x -= CONFIG.FLAPPY.PIPE_SPEED;
            
            // Colisión
            if (this.checkPipeCollision(pipe)) {
                this.die();
            }
            
            // Puntuación
            if (pipe.scored === false && pipe.x < this.bird.x) {
                pipe.scored = true;
                this.score++;
            }
        }
    }
    
    createPipe() {
        const cfg = CONFIG.FLAPPY;
        const gap = cfg.PIPE_GAP;
        const minY = 50;
        const maxY = this.canvas.height - gap - 50;
        const gapY = minY + Math.random() * (maxY - minY);
        
        this.pipes.push({
            x: this.canvas.width,
            topHeight: gapY,
            gapStart: gapY,
            gapEnd: gapY + gap,
            width: cfg.PIPE_WIDTH,
            scored: false
        });
    }
    
    checkPipeCollision(pipe) {
        const b = this.bird;
        const bRadius = b.size / 2;
        
        if (b.x + bRadius > pipe.x && b.x - bRadius < pipe.x + pipe.width) {
            if (b.y - bRadius < pipe.gapStart || b.y + bRadius > pipe.gapEnd) {
                return true;
            }
        }
        return false;
    }
    
    die() {
        this.gameOver = true;
        this.showGameOverScreen('GAME OVER', this.score);
    }
    
    draw() {
        // Pájaro
        this.drawCircle(this.bird.x, this.bird.y, this.bird.size / 2, '#f39c12');
        
        // Tuberías
        for (let pipe of this.pipes) {
            this.drawRect(pipe.x, 0, pipe.width, pipe.gapStart, '#2ecc71');
            this.drawRect(pipe.x, pipe.gapEnd, pipe.width, this.canvas.height - pipe.gapEnd, '#2ecc71');
        }
        
        // HUD
        const hud = document.querySelector('.hud') || this.createHUD();
        hud.innerHTML = `
            <div class="hud-score">Score: ${this.score}</div>
            <div style="flex: 1; text-align: center; color: #aaa;">Tap to fly</div>
        `;
        
        if (!this.gameStarted) {
            this.drawText('TAP TO START', this.canvas.width / 2, this.canvas.height / 2, 32, '#fff');
        }
    }
    
    createHUD() {
        const hud = document.createElement('div');
        hud.className = 'hud';
        document.body.appendChild(hud);
        return hud;
    }
}

GAMES.flappy = FlappyGame;
