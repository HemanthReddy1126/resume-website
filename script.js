// Persistent theme preference, accessible navigation and optional profile picture.
const root = document.documentElement;
const theme = document.querySelector('#theme');
function readTheme() { try { return localStorage.getItem('portfolio-theme'); } catch { return null; } }
function setTheme(value) {
  root.dataset.theme = value;
  theme.textContent = value === 'dark' ? '☀' : '☾';
  theme.setAttribute('aria-label', value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}
setTheme(readTheme() === 'light' ? 'light' : 'dark');
theme.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('portfolio-theme', next); } catch {}
});
const menu = document.querySelector('#menu');
const links = document.querySelector('#nav-links');
function closeMenu() { links.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
links.addEventListener('click', closeMenu);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
document.querySelectorAll('.print-btn').forEach(button => button.addEventListener('click', () => window.print()));
document.querySelectorAll('[data-profile]').forEach(container => {
  const image = new Image();
  image.alt = 'Hemanth V Nyamagouda';
  image.onload = () => { container.replaceChildren(image); };
  image.src = 'images/profile.jpg';
});
const role = document.querySelector('#role');
if (role && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const roles = ['CSE Student', 'Web Development Learner', 'Aspiring Software Developer'];
  let i = 0;
  setInterval(() => { i = (i + 1) % roles.length; role.textContent = roles[i]; }, 2800);
}
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
