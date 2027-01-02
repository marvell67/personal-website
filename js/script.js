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
  help: 'Commands: about, skills, projects, contact, theme, clear',
  about: 'Marvell Julio Chai, Computer Science student at BINUS University.',
  skills: 'C, Python, HTML, CSS, JavaScript',
  projects: 'MancingYo: a fishing catch log, built in the BNCC TPM program.',
  hobbies: 'Exploring new tech, plus the occasional video game.',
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


// Scroll reveal
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('shown'); reveal.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('section:not(.hero) > *').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 2) * 0.12 + 's';
    reveal.observe(el);
  });
}
