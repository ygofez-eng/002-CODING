// --- 1. CLASES ---
class Personaje {
    constructor(nombre, hp, ataque) {
        this.nombre = nombre;
        this.maxHp = hp;
        this.hp = hp;
        this.ataque = ataque;
    }

    recibirDaño(cantidad) {
        this.hp -= cantidad;
        if (this.hp < 0) this.hp = 0;
    }

    curar(cantidad) {
        this.hp += cantidad;
        if (this.hp > this.maxHp) this.hp = this.maxHp;
    }
}

// --- 2. INICIALIZACIÓN Y SELECCIÓN DE DOM ---
const sfxAtaque = new Audio('..\\001 ASSETS\\Magic_Missiles.wav');
const sfxDañado = new Audio('assets/daño.mp3'); // Opcional: para cuando Crow recibe el golpe

// Ajuste de volumen (0.0 a 1.0)
sfxAtaque.volume = 0.5;
const elPlayerHp = document.getElementById('player-hp');
const elEnemyHp = document.getElementById('enemy-hp');
const elLog = document.getElementById('battle-log');

const jugador = new Personaje("Eric", 100, 20);
const enemigo = new Personaje("Crow", 100, 15);

// --- 3. FUNCIONES DE LÓGICA ---

function actualizarUI() {
    if (elPlayerHp) elPlayerHp.innerText = jugador.hp;
    if (elEnemyHp) elEnemyHp.innerText = enemigo.hp;
}

function ataqueJugador() {
    const elPlayer = document.getElementById('player');
    const elEnemy = document.getElementById('enemy');
// --- REPRODUCIR SONIDO ---
    // Reseteamos el sonido al inicio por si pulsas muy rápido
    sfxAtaque.currentTime = 0; 
    sfxAtaque.play();

    // 1. Iniciar animación de ataque
    elPlayer.classList.add('player-attacking');
    // 1. Iniciar animación de ataque
    elPlayer.classList.add('player-attacking');

    // 2. Cálculo de daño
    let daño = Math.floor(Math.random() * jugador.ataque) + 5;
    enemigo.recibirDaño(daño);
    
    // 3. Pequeño delay para que el golpe "conecte" visualmente
    setTimeout(() => {
        // Quitar pose de ataque
        elPlayer.classList.remove('player-attacking');
        
        // Animación de recibir golpe en el enemigo
        elEnemy.classList.add('enemy-hit');
        setTimeout(() => elEnemy.classList.remove('enemy-hit'), 200);

        // Actualizar textos y vida
        elLog.innerText = `¡Eric lanza un tajo y quita ${daño} HP a Crow!`;
        actualizarUI();

        if (enemigo.hp <= 0) {
            elLog.innerText = "Crow ha caído. Eric es el vencedor.";
            finalizarJuego();
        } else {
            prepararTurnoEnemigo();
        }
    }, 400); // 400ms es un tiempo estándar para un ataque rápido
}

function curarJugador() {
    let curacion = 20;
    jugador.curar(curacion);
    elLog.innerText = `Eric usa una poción y recupera ${curacion} HP.`;
    actualizarUI();

    prepararTurnoEnemigo();
}

function prepararTurnoEnemigo() {
    toggleBotones(true);
    setTimeout(turnoEnemigo, 1200); // Pequeña pausa para que el jugador lea
}

function turnoEnemigo() {
    let daño = Math.floor(Math.random() * enemigo.ataque) + 5;
    jugador.recibirDaño(daño);
    elLog.innerText = `Crow contraataca y te quita ${daño} HP!`;
    actualizarUI();

    if (jugador.hp <= 0) {
        elLog.innerText = "Has sido derrotado... Game Over.";
        finalizarJuego();
    } else {
        toggleBotones(false);
    }
}

function toggleBotones(desactivar) {
    const botones = document.querySelectorAll('#controls button');
    botones.forEach(btn => btn.disabled = desactivar);
}

function finalizarJuego() {
    toggleBotones(true); // Desactivar botones para siempre
}

// Iniciar la UI al cargar
actualizarUI();