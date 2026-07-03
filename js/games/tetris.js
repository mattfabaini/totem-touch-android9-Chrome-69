// Tetris / Puzzle

class TetrisGame extends GameEngine {
    constructor() {
        super('tetris');
        this.grid = [];
        this.currentPiece = null;
        this.nextPiece = null;
        this.lines = 0;
        this.speed = CONFIG.TETRIS.INITIAL_SPEED;
        this.dropTimer = 0;
    }
    
    init() {
        this.initCanvas();
        this.initGame();
        this.setupTouchControls();
    }
    
    initGame() {
        const w = CONFIG.TETRIS.GRID_WIDTH;
        const h = CONFIG.TETRIS.GRID_HEIGHT;
        
        this.grid = Array(h).fill(null).map(() => Array(w).fill(0));
        this.currentPiece = this.newPiece();
        this.nextPiece = this.newPiece();
        this.score = 0;
        this.lines = 0;
        this.speed = CONFIG.TETRIS.INITIAL_SPEED;
        this.dropTimer = 0;
        this.gameOver = false;
    }
    
    newPiece() {
        const pieces = [
            { shape: [[1, 1, 1, 1]], color: '#00f0f0' },        // I
            { shape: [[1, 1], [1, 1]], color: '#f0f000' },      // O
            { shape: [[0, 1, 1], [1, 1, 0]], color: '#00f000' }, // S
            { shape: [[1, 1, 0], [0, 1, 1]], color: '#f00000' }, // Z
            { shape: [[1, 0, 0], [1, 1, 1]], color: '#0000f0' }, // L
            { shape: [[0, 0, 1], [1, 1, 1]], color: '#f0a000' }, // J
            { shape: [[0, 1, 0], [1, 1, 1]], color: '#f000f0' }  // T
        ];
        
        const piece = pieces[Math.floor(Math.random() * pieces.length)];
        return {
            x: Math.floor(CONFIG.TETRIS.GRID_WIDTH / 2) - 1,
            y: 0,
            shape: piece.shape,
            color: piece.color
        };
    }
    
    setupTouchControls() {
        const zones = {
            left: { x: 0, y: 0, w: this.canvas.width / 3, h: this.canvas.height },
            right: { x: this.canvas.width * 2 / 3, y: 0, w: this.canvas.width / 3, h: this.canvas.height }
        };
        
        InputManager.callbacks.start = [];
        InputManager.callbacks.start.push((touch) => {
            if (touch.x < zones.left.w) {
                this.moveLeft();
            } else if (touch.x > zones.right.x) {
                this.moveRight();
            } else {
                this.rotate();
            }
        });
    }
    
    moveLeft() {
        if (this.canMove(this.currentPiece.x - 1, this.currentPiece.y, this.currentPiece.shape)) {
            this.currentPiece.x--;
        }
    }
    
    moveRight() {
        if (this.canMove(this.currentPiece.x + 1, this.currentPiece.y, this.currentPiece.shape)) {
            this.currentPiece.x++;
        }
    }
    
    rotate() {
        const rotated = this.rotateShape(this.currentPiece.shape);
        if (this.canMove(this.currentPiece.x, this.currentPiece.y, rotated)) {
            this.currentPiece.shape = rotated;
        }
    }
    
    rotateShape(shape) {
        const n = shape.length;
        const rotated = Array(shape[0].length).fill(null).map(() => Array(n));
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < shape[i].length; j++) {
                rotated[j][n - 1 - i] = shape[i][j];
            }
        }
        return rotated;
    }
    
    canMove(x, y, shape) {
        for (let i = 0; i < shape.length; i++) {
            for (let j = 0; j < shape[i].length; j++) {
                if (shape[i][j]) {
                    const nx = x + j;
                    const ny = y + i;
                    if (nx < 0 || nx >= CONFIG.TETRIS.GRID_WIDTH || ny < 0 || ny >= CONFIG.TETRIS.GRID_HEIGHT) {
                        return false;
                    }
                    if (this.grid[ny] && this.grid[ny][nx]) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
    
    update(deltaTime) {
        this.dropTimer += deltaTime;
        
        if (this.dropTimer > this.speed) {
            this.dropTimer = 0;
            
            if (this.canMove(this.currentPiece.x, this.currentPiece.y + 1, this.currentPiece.shape)) {
                this.currentPiece.y++;
            } else {
                this.lockPiece();
            }
        }
    }
    
    lockPiece() {
        const piece = this.currentPiece;
        for (let i = 0; i < piece.shape.length; i++) {
            for (let j = 0; j < piece.shape[i].length; j++) {
                if (piece.shape[i][j]) {
                    const x = piece.x + j;
                    const y = piece.y + i;
                    if (y >= 0 && y < CONFIG.TETRIS.GRID_HEIGHT && x >= 0 && x < CONFIG.TETRIS.GRID_WIDTH) {
                        this.grid[y][x] = piece.color;
                    }
                }
            }
        }
        
        this.clearLines();
        this.currentPiece = this.nextPiece;
        this.nextPiece = this.newPiece();
        
        if (!this.canMove(this.currentPiece.x, this.currentPiece.y, this.currentPiece.shape)) {
            this.gameOver = true;
            this.showGameOverScreen('GAME OVER', this.score);
        }
    }
    
    clearLines() {
        let linesClear = 0;
        for (let i = this.grid.length - 1; i >= 0; i--) {
            if (this.grid[i].every(cell => cell !== 0)) {
                this.grid.splice(i, 1);
                this.grid.unshift(Array(CONFIG.TETRIS.GRID_WIDTH).fill(0));
                linesClear++;
            }
        }
        
        if (linesClear > 0) {
            this.score += linesClear * 100;
            this.lines += linesClear;
            this.speed *= CONFIG.TETRIS.SPEED_INCREASE;
        }
    }
    
    draw() {
        const blockSize = CONFIG.TETRIS.BLOCK_SIZE;
        const offsetX = (this.canvas.width - CONFIG.TETRIS.GRID_WIDTH * blockSize) / 2;
        const offsetY = (this.canvas.height - CONFIG.TETRIS.GRID_HEIGHT * blockSize) / 2;
        
        // Grid
        for (let i = 0; i < this.grid.length; i++) {
            for (let j = 0; j < this.grid[i].length; j++) {
                const x = offsetX + j * blockSize;
                const y = offsetY + i * blockSize;
                
                if (this.grid[i][j]) {
                    this.drawRect(x, y, blockSize - 2, blockSize - 2, this.grid[i][j]);
                }
                
                this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
                this.ctx.lineWidth = 1;
                this.ctx.strokeRect(x, y, blockSize, blockSize);
            }
        }
        
        // Current piece
        if (this.currentPiece) {
            for (let i = 0; i < this.currentPiece.shape.length; i++) {
                for (let j = 0; j < this.currentPiece.shape[i].length; j++) {
                    if (this.currentPiece.shape[i][j]) {
                        const x = offsetX + (this.currentPiece.x + j) * blockSize;
                        const y = offsetY + (this.currentPiece.y + i) * blockSize;
                        this.drawRect(x, y, blockSize - 2, blockSize - 2, this.currentPiece.color);
                    }
                }
            }
        }
        
        // HUD
        const hud = document.querySelector('.hud') || this.createHUD();
        hud.innerHTML = `
            <div class="hud-score">Score: ${this.score}</div>
            <div class="hud-lives">Lines: ${this.lines}</div>
        `;
    }
    
    createHUD() {
        const hud = document.createElement('div');
        hud.className = 'hud';
        document.body.appendChild(hud);
        return hud;
    }
}

GAMES.tetris = TetrisGame;
