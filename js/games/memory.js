// Memory / Matching Game

class MemoryGame extends GameEngine {
    constructor() {
        super('memory');
        this.cards = [];
        this.selectedCards = [];
        this.matchedPairs = 0;
        this.moves = 0;
        this.animating = false;
    }
    
    init() {
        this.initCanvas();
        this.initGame();
        this.setupTouchControls();
    }
    
    initGame() {
        const cfg = CONFIG.MEMORY;
        const gridSize = cfg.GRID_SIZE;
        const totalCards = gridSize * gridSize;
        
        // Crear pares
        const symbols = ['🌟', '🎮', '🎨', '🎵', '🎭', '🎪', '🎯', '🎲'];
        const pairs = [];
        
        for (let i = 0; i < totalCards / 2; i++) {
            pairs.push(symbols[i % symbols.length]);
            pairs.push(symbols[i % symbols.length]);
        }
        
        // Mezclar
        pairs.sort(() => Math.random() - 0.5);
        
        // Crear cartas
        this.cards = [];
        const cardWidth = cfg.CARD_SIZE;
        const cardHeight = cfg.CARD_SIZE;
        const offsetX = (this.canvas.width - gridSize * cardWidth) / 2;
        const offsetY = (this.canvas.height - gridSize * cardHeight) / 2;
        
        let index = 0;
        for (let row = 0; row < gridSize; row++) {
            for (let col = 0; col < gridSize; col++) {
                this.cards.push({
                    x: offsetX + col * cardWidth,
                    y: offsetY + row * cardHeight,
                    width: cardWidth,
                    height: cardHeight,
                    symbol: pairs[index],
                    flipped: false,
                    matched: false,
                    rotation: 0
                });
                index++;
            }
        }
        
        this.score = 0;
        this.moves = 0;
        this.selectedCards = [];
        this.matchedPairs = 0;
    }
    
    setupTouchControls() {
        InputManager.callbacks.start = [];
        InputManager.callbacks.start.push((touch) => {
            if (this.animating) return;
            
            for (let card of this.cards) {
                if (touch.x > card.x && touch.x < card.x + card.width &&
                    touch.y > card.y && touch.y < card.y + card.height) {
                    
                    if (!card.matched && !card.flipped) {
                        card.flipped = true;
                        this.selectedCards.push(card);
                        this.moves++;
                        
                        if (this.selectedCards.length === 2) {
                            this.checkMatch();
                        }
                    }
                    break;
                }
            }
        });
    }
    
    checkMatch() {
        this.animating = true;
        const card1 = this.selectedCards[0];
        const card2 = this.selectedCards[1];
        
        if (card1.symbol === card2.symbol) {
            // Match!
            this.score += 10;
            this.matchedPairs++;
            card1.matched = true;
            card2.matched = true;
            this.selectedCards = [];
            
            // Verificar victoria
            if (this.matchedPairs === this.cards.length / 2) {
                setTimeout(() => {
                    this.gameOver = true;
                    this.showGameOverScreen('YOU WIN!', this.score);
                }, 500);
            } else {
                this.animating = false;
            }
        } else {
            // No match
            setTimeout(() => {
                card1.flipped = false;
                card2.flipped = false;
                this.selectedCards = [];
                this.animating = false;
            }, 1000);
        }
    }
    
    update(deltaTime) {
        if (this.gameOver) return;
    }
    
    draw() {
        // Dibujar cartas
        for (let card of this.cards) {
            this.drawCard(card);
        }
        
        // HUD
        const hud = document.querySelector('.hud') || this.createHUD();
        hud.innerHTML = `
            <div class="hud-score">Matches: ${this.matchedPairs}</div>
            <div class="hud-lives">Moves: ${this.moves}</div>
        `;
    }
    
    drawCard(card) {
        const ctx = this.ctx;
        
        if (card.matched) {
            ctx.fillStyle = 'rgba(100, 200, 100, 0.3)';
        } else {
            ctx.fillStyle = card.flipped ? '#3498db' : '#2c3e50';
        }
        
        ctx.fillRect(card.x, card.y, card.width, card.height);
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.strokeRect(card.x, card.y, card.width, card.height);
        
        if (card.flipped && !card.matched) {
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 40px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(card.symbol, card.x + card.width / 2, card.y + card.height / 2);
        } else if (card.matched) {
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 40px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(card.symbol, card.x + card.width / 2, card.y + card.height / 2);
        }
    }
    
    createHUD() {
        const hud = document.createElement('div');
        hud.className = 'hud';
        document.body.appendChild(hud);
        return hud;
    }
}

GAMES.memory = MemoryGame;
