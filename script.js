const WEDDING_DATE = new Date('July 11, 2026 13:00:00');

const intro = document.getElementById('intro');
const invitation = document.getElementById('invitation');
const openBtn = document.getElementById('openInvite');
const mapBtn = document.getElementById('mapBtn');

function openInvitation() {
    intro.classList.add('hidden');
    invitation.classList.remove('hidden');

    requestAnimationFrame(() => {
        invitation.classList.add('visible');
        initScrollReveal();
    });
}

openBtn.addEventListener('click', openInvitation);

function updateCountdown() {
    const now = Date.now();
    const distance = WEDDING_DATE.getTime() - now;

    const els = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds'),
    };

    if (!els.days) return;

    if (distance <= 0) {
        Object.values(els).forEach((el) => { el.textContent = '00'; });
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    els.days.textContent = String(days).padStart(2, '0');
    els.hours.textContent = String(hours).padStart(2, '0');
    els.minutes.textContent = String(minutes).padStart(2, '0');
    els.seconds.textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

function openMap() {
    const address = 'Grand Fayaz Reception Hall, No. 45, Gampola Road, Hemmathagama, Sri Lanka';
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(url, '_blank');
}

mapBtn.addEventListener('click', openMap);

function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
}
