const hourHand = document.querySelector('[data-hour-hand]');
const minuteHand = document.querySelector('[data-minute-hand]');
const secondHand = document.querySelector('[data-second-hand]');
const themeToggle = document.getElementById('theme-toggle');

function setClock() {
    const now = new Date();
    const ms = now.getMilliseconds();
    const seconds = now.getSeconds() + ms / 1000;
    const secondsRatio = seconds / 60;
    const minutes = now.getMinutes() + seconds / 60;
    const minutesRatio = minutes / 60;
    const hours = (now.getHours() % 12) + minutes / 60;
    const hoursRatio = hours / 12;

    setRotation(secondHand, secondsRatio);
    setRotation(minuteHand, minutesRatio);
    setRotation(hourHand, hoursRatio);
}

function setRotation(element, rotationRatio) {
    const degrees = rotationRatio * 360;
    element.style.setProperty('--rotation', degrees + 'deg');
}

// Smooth animation loop using requestAnimationFrame so second hand is continuous
function loop() {
    setClock();
    requestAnimationFrame(loop);
}

// Theme toggle: persist choice to localStorage
function initTheme() {
    try {
        const saved = localStorage.getItem('clock-theme');
        if (saved) {
            document.body.classList.toggle('dark', saved === 'dark');
        } else {
            // follow system preference if available
            const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.body.classList.toggle('dark', prefersDark);
        }
    } catch (e) {
        // ignore storage errors
    }
    updateToggleIcon();
}

function updateToggleIcon(){
    if (!themeToggle) return;
    themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark');
        try { localStorage.setItem('clock-theme', isDark ? 'dark' : 'light'); } catch (e) {}
        updateToggleIcon();
    });
}

initTheme();
loop();
