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
document.querySelectorAll('[data-key]').forEach(btn => btn.addEventListener('click', () => {
  const m = MESSAGES[btn.dataset.key];
  note.querySelector('h2').textContent = m.title;
  note.querySelector('p').textContent = m.text;
  note.showModal();
}));
note.addEventListener('click', e => { if (e.target === note) note.close(); });
