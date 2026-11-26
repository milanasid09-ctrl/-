// Сообщаем MAX, что приложение готово к показу
window.WebApp?.ready();

const square = document.getElementById('square');
const phaseText = document.getElementById('phase-text');
const startBtn = document.getElementById('start-btn');
const statusEl = document.getElementById('status');

let isRunning = false;
let cycleInterval = null;

// Фазы дыхания: [название, длительность в мс, css-класс]
const phases = [
    { text: 'Вдох', duration: 4000, cls: 'inhale' },
    { text: 'Задержка', duration: 4000, cls: '' },
    { text: 'Выдох', duration: 4000, cls: 'exhale' },
    { text: 'Задержка', duration: 4000, cls: '' }
];

let currentPhase = 0;

function runPhase() {
    if (!isRunning) return;

    const phase = phases[currentPhase];
    phaseText.textContent = phase.text;
    square.className = 'square ' + phase.cls;

    currentPhase = (currentPhase + 1) % phases.length;

    setTimeout(() => {
        if (isRunning) runPhase();
    }, phase.duration);
}

function startExercise() {
    if (isRunning) {
        // Остановка
        isRunning = false;
        clearTimeout(cycleInterval);
        square.className = 'square';
        phaseText.textContent = 'Нажмите «Старт»';
        startBtn.textContent = 'Старт';
        statusEl.textContent = '';
    } else {
        // Запуск
        isRunning = true;
        currentPhase = 0;
        startBtn.textContent = 'Остановить';
        statusEl.textContent = 'Дышите вместе с квадратом...';
        runPhase();
    }
}

startBtn.addEventListener('click', startExercise);

// Получаем данные пользователя из MAX (если доступны)
if (window.WebApp?.initDataUnsafe?.user) {
    const user = window.WebApp.initDataUnsafe.user;
    console.log('Пользователь MAX:', user.first_name);
}