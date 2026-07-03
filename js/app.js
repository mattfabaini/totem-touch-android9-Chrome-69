// Aplicación principal

document.addEventListener('DOMContentLoaded', () => {
    // Full screen
    document.documentElement.requestFullscreen?.();
    
    // Wake lock para que no duerma
    if ('wakeLock' in navigator) {
        navigator.wakeLock.request('screen').catch(err => console.log('Wake lock error:', err));
    }
    
    // Prevenir zoom
    document.addEventListener('gesturestart', e => e.preventDefault());
    document.addEventListener('touchmove', e => {
        if (e.touches.length > 1) e.preventDefault();
    });
    
    // Mostrar menú principal
    if (CONFIG.AUTO_RESTART) {
        // Iniciar primer juego automáticamente
        GameEngine.play(CONFIG.GAMES[0].id);
    } else {
        GameEngine.showMenu();
    }
});

// Manejo de errores global
window.addEventListener('error', (e) => {
    console.error('Error:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled rejection:', e.reason);
});
