# Totem Touch Games - Android 9 / Chrome 69

Juegos interactivos para totem touch screen portrait (rotado 90 grados).

## Juegos incluidos

1. 🔶 **Breakout / Brick Breaker** - Rompe bloques con una pelota
2. 🧩 **Memory / Matching Game** - Encuentra pares de cartas
3. 🐦 **Flappy Bird** - Evita los tubos cayendo
4. 🎯 **Tap Target / Whack-a-Mole** - Toca los objetivos que aparecen
5. 🎲 **Puzzle tipo Tetris** - Encaja las piezas

## Características

✅ Optimizado para touch screen single-touch
✅ Pantalla portrait (rotada 90°)
✅ Android 9 + Chrome 69 compatible
✅ PWA ready (funciona offline)
✅ Auto-reinicio o menú seleccionable
✅ Full-screen mode
✅ Sin delays de input

## Instalación

1. Copia los archivos al totem
2. Abre `index.html` en Chrome
3. O agrega como PWA: Menú > Instalar en pantalla de inicio

## Configuración

Edita `js/config.js` para:
- Cambiar tiempo de auto-reinicio
- Ajustar dificultad de juegos
- Modificar colores y temas
- Habilitar/deshabilitar menú

## Estructura

```
├── index.html          # Punto de entrada
├── manifest.json       # PWA manifest
├── css/
│   └── style.css       # Estilos para portrait + touch
├── js/
│   ├── config.js       # Configuración global
│   ├── input.js        # Manejo de eventos touch
│   ├── game-engine.js  # Motor base para juegos
│   └── games/
│       ├── breakout.js
│       ├── memory.js
│       ├── flappy.js
│       ├── tap-target.js
│       └── tetris.js
└── assets/
    ├── images/
    └── sounds/
```

## Desarrollo

Cada juego es independiente y puede iniciarse desde el menú principal o automáticamente.

```javascript
// Iniciar un juego
GameEngine.play('breakout');
```
