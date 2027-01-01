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
