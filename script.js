const intro = document.getElementById('intro');
const about = document.getElementById('about');
const wipe = document.getElementById('wipe');


let targetX = window.innerWidth / 2;
let targetY = window.innerHeight / 2;
let currentX = targetX;
let currentY = targetY;

window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
});

function follow() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    intro.style.setProperty('--mx', currentX + 'px');
    intro.style.setProperty('--my', currentY + 'px');
    requestAnimationFrame(follow);
}
follow();

let entered = false;

intro.addEventListener('click', (e) => {
    if (entered) return;
    entered = true;
    wipe.style.setProperty('--x', e.clientX + 'px');
    wipe.style.setProperty('--y', e.clientY + 'px');
    wipe.classList.add('go');
    setTimeout(() => {
        about.classList.add('show');
        intro.classList.add('hide');
    }, 800);
});

const menuButton = document.getElementById('menu-button');
const sidebar = document.getElementById('sidebar');
const layout = document.querySelector('.layout');

menuButton.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    layout.classList.toggle('shifted');
});