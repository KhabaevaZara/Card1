const snowContainer = document.querySelector('.snow');
const SNOWFLAKES_COUNT = 120;

for (let i = 0; i < SNOWFLAKES_COUNT; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';

    const size = Math.random() * 20 + 10;
    const left = Math.random() * 100;
    const duration = Math.random() * 8 + 6;
    const delay = Math.random() * 10;
    const drift = (Math.random() * 60 - 30);

    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${left}%`;
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${delay}s`;
    flake.style.setProperty('--drift', `${drift}px`);

    snowContainer.appendChild(flake);
}