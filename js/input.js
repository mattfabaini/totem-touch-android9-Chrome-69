// Manejo de eventos touch para el totem

const InputManager = {
    touches: {},
    callbacks: {
        start: [],
        move: [],
        end: []
    },
    
    init() {
        document.addEventListener('touchstart', this.onTouchStart.bind(this), { passive: false });
        document.addEventListener('touchmove', this.onTouchMove.bind(this), { passive: false });
        document.addEventListener('touchend', this.onTouchEnd.bind(this), { passive: false });
        document.addEventListener('touchcancel', this.onTouchEnd.bind(this), { passive: false });
        
        // Para debug en desktop
        document.addEventListener('mousedown', this.onMouseDown.bind(this));
        document.addEventListener('mousemove', this.onMouseMove.bind(this));
        document.addEventListener('mouseup', this.onMouseUp.bind(this));
    },
    
    onTouchStart(e) {
        e.preventDefault();
        for (let touch of e.touches) {
            this.touches[touch.identifier] = {
                x: touch.clientX,
                y: touch.clientY,
                startX: touch.clientX,
                startY: touch.clientY,
                timestamp: Date.now()
            };
        }
        this.fireCallback('start', e.touches[0]);
        if (CONFIG.DEBUG_TOUCH) console.log('Touch start:', e.touches[0].clientX, e.touches[0].clientY);
    },
    
    onTouchMove(e) {
        e.preventDefault();
        if (e.touches.length > 0) {
            const touch = e.touches[0];
            if (this.touches[touch.identifier]) {
                this.touches[touch.identifier].x = touch.clientX;
                this.touches[touch.identifier].y = touch.clientY;
            }
            this.fireCallback('move', touch);
        }
    },
    
    onTouchEnd(e) {
        e.preventDefault();
        for (let touch of e.changedTouches) {
            delete this.touches[touch.identifier];
        }
        this.fireCallback('end', e.changedTouches[0]);
    },
    
    // Emulación con mouse para desktop
    onMouseDown(e) {
        if (e.target.tagName === 'CANVAS' || e.target.id === 'app') {
            this.touches[0] = {
                x: e.clientX,
                y: e.clientY,
                startX: e.clientX,
                startY: e.clientY,
                timestamp: Date.now()
            };
            this.fireCallback('start', { clientX: e.clientX, clientY: e.clientY });
        }
    },
    
    onMouseMove(e) {
        if (this.touches[0]) {
            this.touches[0].x = e.clientX;
            this.touches[0].y = e.clientY;
            this.fireCallback('move', { clientX: e.clientX, clientY: e.clientY });
        }
    },
    
    onMouseUp(e) {
        delete this.touches[0];
        this.fireCallback('end', { clientX: e.clientX, clientY: e.clientY });
    },
    
    // API para juegos
    onTouchStart(callback) {
        this.callbacks.start.push(callback);
    },
    
    onTouchMove(callback) {
        this.callbacks.move.push(callback);
    },
    
    onTouchEnd(callback) {
        this.callbacks.end.push(callback);
    },
    
    fireCallback(event, touch) {
        this.callbacks[event].forEach(cb => {
            try {
                cb({ x: touch.clientX, y: touch.clientY });
            } catch (e) {
                console.error('Error en callback touch:', e);
            }
        });
    },
    
    getFirstTouch() {
        const keys = Object.keys(this.touches);
        if (keys.length === 0) return null;
        return this.touches[keys[0]];
    },
    
    getTouches() {
        return Object.values(this.touches);
    },
    
    clear() {
        this.touches = {};
        this.callbacks = { start: [], move: [], end: [] };
    }
};

// Inicializar
InputManager.init();
