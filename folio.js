import { initButterflyCursor } from './cursor.mjs?v=butterfly-2';
initButterflyCursor();
import { initMotion } from './motion.mjs?v=scroll-5';
const pageMotion = initMotion();
const root = document.documentElement;
const themeToggle = document.querySelector('#themeToggle');
let storedTheme;
try { storedTheme = localStorage.getItem('portfolio-theme'); } catch { /* Theme works without storage. */ }
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let theme = storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : (systemTheme.matches ? 'dark' : 'light');
function applyTheme() {
  root.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#090b10' : '#f5f5f7';
}
applyTheme();
themeToggle.hidden = false;
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  storedTheme = theme;
  applyTheme();
  try { localStorage.setItem('portfolio-theme', theme); } catch { /* Keep the choice for this page session. */ }
});
systemTheme.addEventListener('change', () => {
  if (storedTheme !== 'dark' && storedTheme !== 'light') {
    theme = systemTheme.matches ? 'dark' : 'light';
    applyTheme();
  }
});
const nav = document.querySelector('.nav-shell');
const menuToggle = document.querySelector('#menuToggle');
const navContent = document.querySelector('#navContent');
menuToggle.hidden = false;
nav.classList.add('enhanced');
function closeMenu() {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = 'Menu';
}
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? 'Close' : 'Menu';
});
navContent.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuToggle.focus(); }
});
document.addEventListener('click', event => { if (!nav.contains(event.target)) closeMenu(); });
matchMedia('(max-width: 760px)').addEventListener('change', closeMenu);
const copyButton = document.querySelector('#copyEmail');
if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('manasydv123@gmail.com');
      document.querySelector('#copyStatus').textContent = 'Email address copied.';
    } catch {
      document.querySelector('#copyStatus').textContent = 'Couldn’t copy. Select the email address or use the email link.';
    }
  });
}
document.querySelector('#year').textContent = new Date().getFullYear();

const accentSelect = document.querySelector('#accentSelect');
let accent = 'blue';
try { accent = localStorage.getItem('portfolio-accent') || 'blue'; } catch { /* Use the default accent. */ }
if (!['blue', 'violet', 'teal'].includes(accent)) accent = 'blue';
root.dataset.accent = accent;
accentSelect.value = accent;
accentSelect.parentElement.hidden = false;
accentSelect.addEventListener('change', () => {
  root.dataset.accent = accentSelect.value;
  try { localStorage.setItem('portfolio-accent', accentSelect.value); } catch { /* This page still updates. */ }
});
// Local module loading keeps the portfolio usable if WebGL or module loading fails.
import('./scene.mjs').then(module => {
  module.initScene();
  if (document.querySelector('#sceneStage').dataset.ready === 'true') {
    document.querySelectorAll('[data-show-project]').forEach(button => { button.hidden = false; });
  }
}).catch(error => {
  console.warn('3D scene could not initialize:', error);
});

import('./avatar.mjs?v=avatar-load-1').then(module => pageMotion.connectAvatar(module.initAvatar())).catch(error => {
  document.querySelector('#avatarCanvas').hidden = true;
  document.querySelector('#avatarFallback').hidden = false;
  console.warn('Avatar could not initialize:', error);
});

document.querySelectorAll('[data-show-project]').forEach(button => {
  button.addEventListener('click', () => {
    const selector = document.querySelector(`[data-project="${button.dataset.showProject}"]`);
    if (selector && !document.querySelector('#projectSelector').hidden) {
      selector.click();
      document.querySelector('#appShowcase').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    } else {
      document.querySelector('#appShowcase').scrollIntoView();
    }
  });
});

const sectionLinks = [...navContent.querySelectorAll('a[href^="#"]')];
const sectionObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    sectionLinks.forEach(link => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
}, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
sectionLinks.forEach(link => { const section = document.querySelector(link.hash); if (section) sectionObserver.observe(section); });
