// Configuración global para el totem

const CONFIG = {
    // Modo de reinicio
    AUTO_RESTART: false,        // true = reinicia automáticamente, false = muestra menú
    AUTO_RESTART_DELAY: 5000,   // Milisegundos antes de reiniciar
    
    // Resolución y display
    CANVAS_WIDTH: window.innerWidth,
    CANVAS_HEIGHT: window.innerHeight,
    FULLSCREEN: true,
    ORIENTATION: 'portrait',
    
    // Touch
    TOUCH_ENABLED: true,
    TOUCH_DELAY: 0,             // Sin delay para máxima respuesta
    
    // Juegos
    GAMES: [
        { id: 'breakout', name: '🔶 Breakout', emoji: '🔶' },
        { id: 'memory', name: '🧩 Memory', emoji: '🧩' },
        { id: 'flappy', name: '🐦 Flappy', emoji: '🐦' },
        { id: 'tap-target', name: '🎯 Tap Target', emoji: '🎯' },
        { id: 'tetris', name: '🎲 Tetris', emoji: '🎲' }
    ],
    
    // Breakout
    BREAKOUT: {
        PADDLE_WIDTH: 80,
        PADDLE_HEIGHT: 15,
        BALL_RADIUS: 6,
        BRICK_WIDTH: 60,
        BRICK_HEIGHT: 20,
        BRICK_ROWS: 4,
        BRICK_COLS: 5,
        INITIAL_SPEED: 4,
        MAX_SPEED: 8
    },
    
    // Memory
    MEMORY: {
        GRID_SIZE: 4,           // 4x4 = 16 cartas
        CARD_SIZE: 80,
        FLIP_DURATION: 300,
        MATCH_DURATION: 500
    },
    
    // Flappy Bird
    FLAPPY: {
        BIRD_SIZE: 30,
        BIRD_GRAVITY: 0.5,
        BIRD_JUMP: -10,
        PIPE_WIDTH: 50,
        PIPE_GAP: 120,
        PIPE_SPEED: 4,
        SPAWN_INTERVAL: 2000
    },
    
    // Tap Target
    TAP_TARGET: {
        TARGET_RADIUS: 40,
        TARGET_LIFETIME: 1000,   // Milisegundos que aparece
        SPAWN_INTERVAL: 800,
        GAME_DURATION: 30000      // 30 segundos
    },
    
    // Tetris
    TETRIS: {
        GRID_WIDTH: 10,
        GRID_HEIGHT: 20,
        BLOCK_SIZE: 30,
        INITIAL_SPEED: 500,
        SPEED_INCREASE: 0.95      // Multiplier cada línea completada
    },
    
    // Debug
    DEBUG: false,
    DEBUG_TOUCH: false,
    DEBUG_FPS: false
};

// Ajustar canvas a pantalla real
function updateCanvasSize() {
    CONFIG.CANVAS_WIDTH = window.innerWidth;
    CONFIG.CANVAS_HEIGHT = window.innerHeight;
}

window.addEventListener('resize', updateCanvasSize);
window.addEventListener('orientationchange', () => {
    setTimeout(updateCanvasSize, 100);
});
