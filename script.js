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
    intro.classList.add('clicked');
    wipe.style.setProperty('--y', e.clientY + 'px');
    wipe.classList.add('go');
    setTimeout(() => {
        about.classList.add('show');
        intro.classList.add('hide');
    }, 800);
});

// Fade-in on scroll
const revealTargets = document.querySelectorAll('.eyebrow, .block h2, .block p, .cert, .big-link, .contact-row, .project-video');revealTargets.forEach((el) => el.classList.add('reveal'));
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealTargets.forEach((el) => observer.observe(el));

// Clickable version timeline
const versionButtons = document.querySelectorAll('.versions button');
versionButtons.forEach((button) => {
    button.addEventListener('click', () => {
        versionButtons.forEach((b) => b.setAttribute('aria-pressed', b === button));
        document.getElementById('version-name').textContent = 'Version ' + button.textContent;
        document.getElementById('version-text').textContent = button.dataset.info;
    });
});

// Overlapping letters on section titles, like the intro
document.querySelectorAll('.block h2').forEach((heading) => {
    const text = heading.textContent;
    heading.setAttribute('aria-label', text);
    heading.textContent = '';
    for (const letter of text) {
        if (letter === ' ') {
            heading.append(' ');
            continue;
        }
        const span = document.createElement('span');
        span.textContent = letter;
        span.setAttribute('aria-hidden', 'true');
        heading.append(span);
    }
});

