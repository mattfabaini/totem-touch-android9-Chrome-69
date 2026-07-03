// Breakout / Brick Breaker

class BreakoutGame extends GameEngine {
    constructor() {
        super('breakout');
        this.paddle = {};
        this.ball = {};
        this.bricks = [];
        this.gameOver = false;
        this.won = false;
    }
    
    init() {
        this.initCanvas();
        this.initGame();
        this.setupTouchControls();
    }
    
    initGame() {
        const cfg = CONFIG.BREAKOUT;
        
        // Paddle
        this.paddle = {
            x: this.canvas.width / 2 - cfg.PADDLE_WIDTH / 2,
            y: this.canvas.height - 40,
            width: cfg.PADDLE_WIDTH,
            height: cfg.PADDLE_HEIGHT,
            speed: 6
        };
        
        // Ball
        this.ball = {
            x: this.canvas.width / 2,
            y: this.paddle.y - 40,
            radius: cfg.BALL_RADIUS,
            vx: 3,
            vy: -5,
            speed: cfg.INITIAL_SPEED,
            maxSpeed: cfg.MAX_SPEED
        };
        
        // Bricks
        this.createBricks();
        
        this.score = 0;
        this.lives = 3;
        this.gameOver = false;
        this.won = false;
    }
    
    createBricks() {
        const cfg = CONFIG.BREAKOUT;
        this.bricks = [];
        const startX = (this.canvas.width - cfg.BRICK_COLS * cfg.BRICK_WIDTH) / 2;
        const startY = 30;
        
        for (let row = 0; row < cfg.BRICK_ROWS; row++) {
            for (let col = 0; col < cfg.BRICK_COLS; col++) {
                this.bricks.push({
                    x: startX + col * cfg.BRICK_WIDTH,
                    y: startY + row * cfg.BRICK_HEIGHT,
                    width: cfg.BRICK_WIDTH - 2,
                    height: cfg.BRICK_HEIGHT - 2,
                    color: ['#e74c3c', '#3498db', '#2ecc71', '#f39c12'][row % 4],
                    active: true
                });
            }
        }
    }
    
    setupTouchControls() {
        const handleTouch = (touch) => {
            if (touch && touch.x) {
                this.paddle.x = touch.x - this.paddle.width / 2;
                this.paddle.x = Math.max(0, Math.min(this.paddle.x, this.canvas.width - this.paddle.width));
            }
        };
        
        InputManager.callbacks.move = [];
        InputManager.callbacks.move.push(handleTouch);
    }
    
    update(deltaTime) {
        if (this.gameOver) return;
        
        // Actualizar pelota
        this.ball.x += this.ball.vx;
        this.ball.y += this.ball.vy;
        
        // Colisión con paredes
        if (this.ball.x - this.ball.radius < 0 || this.ball.x + this.ball.radius > this.canvas.width) {
            this.ball.vx *= -1;
            this.ball.x = Math.max(this.ball.radius, Math.min(this.ball.x, this.canvas.width - this.ball.radius));
        }
        
        if (this.ball.y - this.ball.radius < 0) {
            this.ball.vy *= -1;
            this.ball.y = this.ball.radius;
        }
        
        // Pelota sale por abajo
        if (this.ball.y - this.ball.radius > this.canvas.height) {
            this.lives--;
            if (this.lives <= 0) {
                this.gameOver = true;
                this.showGameOverScreen('GAME OVER');
            } else {
                this.resetBall();
            }
        }
        
        // Colisión con paddle
        this.checkPaddleCollision();
        
        // Colisión con bricks
        this.checkBrickCollision();
        
        // Verificar victoria
        if (this.bricks.every(b => !b.active)) {
            this.won = true;
            this.gameOver = true;
            this.showGameOverScreen('YOU WIN!', this.score);
        }
    }
    
    checkPaddleCollision() {
        const p = this.paddle;
        const b = this.ball;
        
        if (b.x > p.x && b.x < p.x + p.width && 
            b.y + b.radius > p.y && b.y - b.radius < p.y + p.height) {
            
            b.vy *= -1;
            b.y = p.y - b.radius;
            
            // Ángulo según donde golpea
            const hitPos = (b.x - p.x) / p.width;
            b.vx = (hitPos - 0.5) * 6;
        }
    }
    
    checkBrickCollision() {
        for (let brick of this.bricks) {
            if (!brick.active) continue;
            
            const b = this.ball;
            const bk = brick;
            
            if (b.x > bk.x && b.x < bk.x + bk.width &&
                b.y > bk.y && b.y < bk.y + bk.height) {
                
                brick.active = false;
                this.score += 10;
                
                // Invertir dirección según lado
                const overlapLeft = b.x + b.radius - bk.x;
                const overlapRight = bk.x + bk.width - b.x + b.radius;
                const overlapTop = b.y + b.radius - bk.y;
                const overlapBottom = bk.y + bk.height - b.y + b.radius;
                
                if (overlapLeft < overlapRight && overlapLeft < overlapTop && overlapLeft < overlapBottom) {
                    b.vx *= -1;
                } else if (overlapRight < overlapLeft && overlapRight < overlapTop && overlapRight < overlapBottom) {
                    b.vx *= -1;
                } else {
                    b.vy *= -1;
                }
            }
        }
    }
    
    resetBall() {
        this.ball.x = this.canvas.width / 2;
        this.ball.y = this.paddle.y - 40;
        this.ball.vx = 3;
        this.ball.vy = -5;
    }
    
    draw() {
        // Paddle
        this.drawRect(this.paddle.x, this.paddle.y, this.paddle.width, this.paddle.height, '#fff');
        
        // Ball
        this.drawCircle(this.ball.x, this.ball.y, this.ball.radius, '#fff');
        
        // Bricks
        for (let brick of this.bricks) {
            if (brick.active) {
                this.drawRect(brick.x, brick.y, brick.width, brick.height, brick.color);
            }
        }
        
        // HUD
        this.drawHUD();
    }
}

GAMES.breakout = BreakoutGame;
