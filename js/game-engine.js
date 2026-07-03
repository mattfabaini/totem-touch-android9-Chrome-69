// Motor base para todos los juegos

class GameEngine {
    constructor(gameId) {
        this.gameId = gameId;
        this.canvas = null;
        this.ctx = null;
        this.running = false;
        this.score = 0;
        this.lives = 3;
        this.startTime = 0;
        this.frameCount = 0;
        this.lastFrameTime = 0;
        this.fps = 0;
    }
    
    // Inicializar canvas
    initCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.width = CONFIG.CANVAS_WIDTH;
        this.canvas.height = CONFIG.CANVAS_HEIGHT;
        this.ctx = this.canvas.getContext('2d');
        
        const app = document.getElementById('app');
        app.innerHTML = '';
        
        const container = document.createElement('div');
        container.className = 'game-container fullscreen';
        container.appendChild(this.canvas);
        app.appendChild(container);
        
        return this.ctx;
    }
    
    // Loop principal
    start() {
        this.running = true;
        this.startTime = Date.now();
        this.lastFrameTime = this.startTime;
        this.gameLoop();
    }
    
    stop() {
        this.running = false;
    }
    
    gameLoop = () => {
        if (!this.running) return;
        
        // Calcular FPS
        const now = Date.now();
        const deltaTime = now - this.lastFrameTime;
        this.lastFrameTime = now;
        this.frameCount++;
        
        if (this.frameCount % 30 === 0) {
            this.fps = Math.round(1000 / deltaTime);
        }
        
        // Limpiar canvas
        this.ctx.fillStyle = '#0f0f1e';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Actualizar y dibujar
        this.update(deltaTime);
        this.draw();
        
        // Debug
        if (CONFIG.DEBUG_FPS) {
            this.ctx.fillStyle = '#0f0';
            this.ctx.font = '14px monospace';
            this.ctx.fillText(`FPS: ${this.fps}`, 10, 30);
        }
        
        requestAnimationFrame(this.gameLoop);
    }
    
    // Métodos a sobrescribir
    update(deltaTime) {}
    draw() {}
    
    // Herramientas de dibujo
    drawRect(x, y, w, h, color = '#fff') {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, w, h);
    }
    
    drawCircle(x, y, radius, color = '#fff') {
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();
    }
    
    drawText(text, x, y, size = 20, color = '#fff') {
        this.ctx.fillStyle = color;
        this.ctx.font = `bold ${size}px Arial`;
        this.ctx.textAlign = 'center';
        this.ctx.fillText(text, x, y);
    }
    
    drawHUD() {
        const hud = document.querySelector('.hud');
        if (!hud) {
            const hudDiv = document.createElement('div');
            hudDiv.className = 'hud';
            document.body.appendChild(hudDiv);
        }
        
        document.querySelector('.hud').innerHTML = `
            <div class="hud-score">Score: ${this.score}</div>
            <div class="hud-lives">Lives: ${this.lives}</div>
        `;
    }
    
    showGameOverScreen(title = 'GAME OVER', finalScore = this.score) {
        this.stop();
        
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.innerHTML = `
            <div class="overlay-content">
                <div class="overlay-title">${title}</div>
                <div class="overlay-score">Score: ${finalScore}</div>
                <div class="overlay-buttons">
                    <button class="overlay-button play-again">Play Again</button>
                    <button class="overlay-button menu">Menu</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        overlay.querySelector('.play-again').addEventListener('click', () => {
            overlay.remove();
            GameEngine.play(this.gameId);
        });
        
        overlay.querySelector('.menu').addEventListener('click', () => {
            overlay.remove();
            GameEngine.showMenu();
        });
    }
    
    // Métodos estáticos
    static play(gameId) {
        InputManager.clear();
        
        const game = GAMES[gameId];
        if (!game) {
            console.error(`Juego no encontrado: ${gameId}`);
            return;
        }
        
        const instance = new game();
        instance.init();
        instance.start();
        window.currentGame = instance;
    }
    
    static showMenu() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="menu-container">
                <div class="menu-title">🎮 TOTEM GAMES</div>
                <div class="menu-grid">
                    ${CONFIG.GAMES.map(game => `
                        <button class="menu-button ${game.id}" data-game="${game.id}">
                            ${game.name}
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        
        document.querySelectorAll('.menu-button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                GameEngine.play(e.target.dataset.game);
            });
        });
    }
}

const GAMES = {};
