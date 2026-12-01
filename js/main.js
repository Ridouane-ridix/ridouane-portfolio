import { CONFIG } from './config.js';
import { initI18n, setLocale, getLocale, t } from './i18n.js';

// 1. Initialisation langue
initI18n();

// 2. Année footer
document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// 3. Switch langue
const langSwitch = document.querySelector('[data-lang-switch]');
if (langSwitch) {
  const current = langSwitch.querySelector('[data-lang-current]');
  current.textContent = getLocale().toUpperCase();
  langSwitch.addEventListener('click', () => {
    setLocale(getLocale() === 'fr' ? 'en' : 'fr');
    current.textContent = getLocale().toUpperCase();
  });
}

// 4. Badge disponibilité (sécurisé)
const availEl = document.querySelector('[data-availability-text]');
if (availEl) {
  if (CONFIG.availability && CONFIG.availability.enabled) {
    availEl.textContent = t(`availability.${CONFIG.availability.type}`);
  } else {
    availEl.closest('[data-availability]').style.display = 'none';
  }
}

// 5. Header + Progress bar
const header = document.querySelector('[data-header]');
const progressBar = document.querySelector('.scroll-progress span');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('is-scrolled', window.scrollY > 20);
  if (progressBar) {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    progressBar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }
}, { passive: true });

// 6. Menu mobile
const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
}

// 7. Curseur
const cursor = document.querySelector('.cursor');
if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot = cursor.querySelector('.cursor__dot');
  const ring = cursor.querySelector('.cursor__ring');
  let mx = 0, my = 0, rx = 0, ry = 0;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.opacity = '1';
    dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
  });
  (function loop() {
    rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
}

// 8. Affichage Compétences (Home)
const skillsContainer = document.querySelector('[data-skills-preview]');
if (skillsContainer) {
  const allSkills = [...CONFIG.skills.frontend, ...CONFIG.skills.software, ...CONFIG.skills.tools];
  skillsContainer.innerHTML = allSkills.map(s => `
    <div class="skill-card">
      <div class="skill-card__name">${s.name}</div>
      <div class="skill-card__level">${s.level}</div>
    </div>
  `).join('');
}

// 9. Affichage Projets (Home)
const projectsContainer = document.querySelector('[data-projects-preview]');
if (projectsContainer) {
  projectsContainer.innerHTML = CONFIG.projects.slice(0, 4).map(p => `
    <article class="project-card">
      <div class="project-card__media">${p.title}</div>
      <div class="project-card__body">
        <h3 class="project-card__title">${p.title}</h3>
        <span class="project-card__cat">${p.category}</span>
        <span class="project-card__status">${t(`projects.status.${p.status}`)}</span>
      </div>
    </article>
  `).join('');
}