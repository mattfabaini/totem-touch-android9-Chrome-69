// Tap Target / Whack-a-Mole

class TapTargetGame extends GameEngine {
    constructor() {
        super('tap-target');
        this.targets = [];
        this.gameTime = 0;
        this.maxGameTime = CONFIG.TAP_TARGET.GAME_DURATION;
    }
    
    init() {
        this.initCanvas();
        this.initGame();
        this.setupTouchControls();
    }
    
    initGame() {
        this.targets = [];
        this.score = 0;
        this.gameTime = 0;
        this.gameOver = false;
    }
    
    setupTouchControls() {
        InputManager.callbacks.start = [];
        InputManager.callbacks.start.push((touch) => {
            for (let target of this.targets) {
                if (target.active) {
                    const dist = Math.hypot(touch.x - target.x, touch.y - target.y);
                    if (dist < CONFIG.TAP_TARGET.TARGET_RADIUS) {
                        target.active = false;
                        this.score += 10;
                        break;
                    }
                }
            }
        });
    }
    
    spawnTarget() {
        const radius = CONFIG.TAP_TARGET.TARGET_RADIUS;
        const margin = radius + 20;
        
        const x = margin + Math.random() * (this.canvas.width - margin * 2);
        const y = margin + Math.random() * (this.canvas.height - margin * 2);
        
        this.targets.push({
            x: x,
            y: y,
            radius: radius,
            active: true,
            createTime: this.gameTime,
            color: ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6'][Math.floor(Math.random() * 5)]
        });
    }
    
    update(deltaTime) {
        this.gameTime += deltaTime;
        
        if (this.gameTime > this.maxGameTime) {
            this.gameOver = true;
            this.showGameOverScreen('TIME UP!', this.score);
            return;
        }
        
        // Generar targets
        if (Math.random() < 0.05) {
            if (this.targets.filter(t => t.active).length < 5) {
                this.spawnTarget();
            }
        }
        
        // Remover targets expirados
        this.targets = this.targets.filter(target => {
            const lifespan = this.gameTime - target.createTime;
            return lifespan < CONFIG.TAP_TARGET.TARGET_LIFETIME;
        });
    }
    
    draw() {
        // Targets
        for (let target of this.targets) {
            if (target.active) {
                this.drawCircle(target.x, target.y, target.radius, target.color);
                this.ctx.strokeStyle = '#fff';
                this.ctx.lineWidth = 2;
                this.ctx.beginPath();
                this.ctx.arc(target.x, target.y, target.radius, 0, Math.PI * 2);
                this.ctx.stroke();
            }
        }
        
        // HUD
        const timeLeft = Math.max(0, Math.round((this.maxGameTime - this.gameTime) / 1000));
        const hud = document.querySelector('.hud') || this.createHUD();
        hud.innerHTML = `
            <div class="hud-score">Score: ${this.score}</div>
            <div class="hud-lives">Time: ${timeLeft}s</div>
        `;
    }
    
    createHUD() {
        const hud = document.createElement('div');
        hud.className = 'hud';
        document.body.appendChild(hud);
        return hud;
    }
}

GAMES['tap-target'] = TapTargetGame;
