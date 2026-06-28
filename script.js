const flyer = document.getElementById('flyer');
const shuffle = document.getElementById('shuffle');
const printBtn = document.getElementById('print');

const palettes = [
  ['#ff2d55', '#2d5cff', '#d6ff3a'],
  ['#ff8a00', '#2d5cff', '#ff2d55'],
  ['#d6ff3a', '#ff2d55', '#0a0a0a'],
  ['#2d5cff', '#ff2d55', '#d6ff3a'],
  ['#ff2d55', '#0a0a0a', '#d6ff3a']
];

const rotations = [-4, -3, -2, -1, 1, 2, 3, 4];
const words = document.querySelectorAll('.word.ransom');

shuffle?.addEventListener('click', () => {
  const p = palettes[Math.floor(Math.random() * palettes.length)];
  words.forEach((w, i) => {
    const r = rotations[Math.floor(Math.random() * rotations.length)];
    const c = p[i % p.length];
    w.style.boxShadow = `6px 6px 0 ${c}`;
    w.style.transform = `rotate(${r}deg)`;
  });
  flyer.classList.remove('jitter');
  void flyer.offsetWidth;
  flyer.classList.add('jitter');
});

printBtn?.addEventListener('click', () => window.print());
