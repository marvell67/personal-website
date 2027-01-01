const $ = (s) => document.querySelector(s);
const root = document.documentElement, menu = $('#menu'), burger = $('#burger');
$('#theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});
const setMenu = (open) => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', () => setMenu(false));
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) menu.querySelectorAll('a').forEach((a) => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section[id]').forEach((s) => io.observe(s));
$('#year').textContent = new Date().getFullYear();

// Terminal
const out = $('#out'), cmd = $('#cmd');
const replies = {
  help: 'Commands: about, skills, projects, hobbies, contact, theme, clear',
  about: 'Marvell Julio Chai, Computer Science student at BINUS University.',
  skills: 'C, Python, HTML, CSS, JavaScript',
  projects: 'MancingYo: a fishing catch log, built in the BNCC TPM program.',
  hobbies: 'Playing video games and exploring new tech.',
  contact: 'marvell6708@gmail.com | github.com/marvell67',
};
const print = (text, cls = '') => {
  const p = document.createElement('p');
  p.textContent = text; p.className = cls; out.append(p); out.scrollTop = out.scrollHeight;
};
const run = (raw) => {
  const c = raw.trim().toLowerCase();
  if (!c) return;
  if (c === 'clear') { out.textContent = ''; return; }
  print('$ ' + c, 'me');
  if (c === 'theme') { $('#theme').click(); print('Theme switched.'); return; }
  print(Object.hasOwn(replies, c) ? replies[c] : 'Command not found. Try "help".');
};
$('#cli').addEventListener('submit', (e) => { e.preventDefault(); run(cmd.value); cmd.value = ''; });
document.querySelectorAll('.chips button').forEach((b) => b.addEventListener('click', () => run(b.textContent)));

// Copy email
$('#copy').addEventListener('click', async (e) => {
  const button = e.currentTarget;
  try { await navigator.clipboard.writeText('marvell6708@gmail.com'); button.textContent = 'Email copied'; }
  catch (err) { button.textContent = 'Copy failed'; }
  setTimeout(() => (button.textContent = 'Copy email'), 2000);
});

// Scroll progress
addEventListener('scroll', () => {
  const max = root.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

// Catch the bug
const bug = $('#bug'), startBtn = $('#start'), field = $('#field');
let score = 0, best = 0, timer;
try { best = Number(localStorage.getItem('best')) || 0; } catch (e) {}
$('#best').textContent = best;
const moveBug = () => {
  bug.style.left = Math.random() * (field.clientWidth - 48) + 'px';
  bug.style.top = Math.random() * (field.clientHeight - 48) + 'px';
};
const endGame = () => {
  clearInterval(timer);
  bug.hidden = true; startBtn.hidden = false; startBtn.textContent = 'Play again';
  if (score > best) {
    best = score; $('#best').textContent = best;
    try { localStorage.setItem('best', best); } catch (e) {}
  }
};
startBtn.addEventListener('click', () => {
  let time = 20; score = 0;
  $('#score').textContent = score; $('#time').textContent = time;
  startBtn.hidden = true; bug.hidden = false; moveBug();
  timer = setInterval(() => { $('#time').textContent = --time; if (time <= 0) endGame(); }, 1000);
});
bug.addEventListener('click', () => { $('#score').textContent = ++score; moveBug(); });
