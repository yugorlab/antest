const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Параллакс: мышь и касание, без гироскопа
function move(e) {
  if (calm) return;
  root.style.setProperty('--px', (e.clientX / innerWidth - .5) * 2);
  root.style.setProperty('--py', (e.clientY / innerHeight - .5) * 2);
}
function reset() {
  root.style.setProperty('--px', 0);
  root.style.setProperty('--py', 0);
}
addEventListener('pointermove', move);
addEventListener('pointerdown', move);
addEventListener('pointerup', e => { if (e.pointerType === 'touch') reset(); });
addEventListener('pointercancel', reset);

// Послания
const note = document.getElementById('note');
let busy = false;
function sparkle(el) {
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 7; i++) {
    const s = document.createElement('span');
    s.className = 'spark';
    s.textContent = '✦';
    s.style.left = r.left + r.width / 2 + 'px';
    s.style.top = r.top + r.height / 2 + 'px';
    s.style.setProperty('--x', Math.cos(i * .9) * 60 + 'px');
    s.style.setProperty('--y', Math.sin(i * .9) * 60 + 'px');
    document.body.append(s);
    setTimeout(() => s.remove(), 800);
  }
}
document.querySelectorAll('[data-key]').forEach(btn => btn.addEventListener('click', () => {
  if (busy) return;
  busy = true;
  btn.classList.add('react');
  if (!calm) sparkle(btn);
  setTimeout(() => {
    const m = MESSAGES[btn.dataset.key];
    note.querySelector('h2').textContent = m.title;
    note.querySelector('p').textContent = m.text;
    note.showModal();
    btn.classList.remove('react');
    busy = false;
  }, calm ? 0 : 650);
}));
note.addEventListener('click', e => { if (e.target === note) note.close(); });

// Вступление начинается, когда все картинки загрузились
addEventListener('load', () => document.body.classList.add('ready'));

// Светлячки: число можно менять
for (let i = 0; i < 14; i++) {
  const bug = document.createElement('span');
  bug.className = 'bug';
  bug.style.left = 16 + Math.random() * 68 + '%';
  bug.style.top = 28 + Math.random() * 60 + '%';
  bug.style.animationDuration = 5 + Math.random() * 5 + 's, ' + (2 + Math.random() * 3) + 's';
  bug.style.animationDelay = -Math.random() * 6 + 's, ' + (5 + Math.random() * 3) + 's';
  document.querySelector('.bob').append(bug);
}

// Трава колышется от нажатия, без посланий
document.querySelectorAll('.grass').forEach(g => {
  g.addEventListener('click', () => g.classList.add('react'));
  g.addEventListener('animationend', e => { if (e.animationName === 'rustle') g.classList.remove('react'); });
});
