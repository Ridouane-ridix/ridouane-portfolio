/* ============================================================
   RIDOUANE — LOGIQUE GLOBALE
   ============================================================ */
import { CONFIG } from './config.js';
import { initI18n, setLocale, getLocale, t } from './i18n.js';

/* ---------- INIT I18N ---------- */
initI18n();

/* ---------- YEAR (footer) ---------- */
document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

/* ---------- LANGUAGE SWITCH ---------- */
const langSwitch = document.querySelector('[data-lang-switch]');
if (langSwitch) {
  const current = langSwitch.querySelector('[data-lang-current]');
  const update = () => {
    current.textContent = getLocale().toUpperCase();
  };
  update();
  langSwitch.addEventListener('click', () => {
    const next = getLocale() === 'fr' ? 'en' : 'fr';
    setLocale(next);
    update();
  });
}

/* ---------- AVAILABILITY BADGE ---------- */
const availEl = document.querySelector('[data-availability-text]');
if (availEl) {
  if (CONFIG.availability.enabled) {
    const key = `availability.${CONFIG.availability.type}`;
    availEl.textContent = t(key);
    window.addEventListener('localechange', () => {
      availEl.textContent = t(key);
    });
  } else {
    const badge = availEl.closest('[data-availability]');
    if (badge) badge.style.display = 'none';
  }
}

/* ---------- HEADER SCROLL STATE ---------- */
const header = document.querySelector('[data-header]');
if (header) {
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- SCROLL PROGRESS ---------- */
const progressBar = document.querySelector('.scroll-progress span');
if (progressBar) {
  const updateProgress = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    progressBar.style.width = pct + '%';
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
}

/* ---------- MOBILE MENU ---------- */
const menuToggle = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });
}

/* ---------- CUSTOM CURSOR (desktop) ---------- */
const cursor = document.querySelector('.cursor');
if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot = cursor.querySelector('.cursor__dot');
  const ring = cursor.querySelector('.cursor__ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  const loop = () => {
    rx += (mx - rx) * 0.15;
    ry += (my - ry) * 0.15;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(loop);
  };
  loop();

  document.querySelectorAll('a, button, .skill-card, .skill-row, .project-card, .project-tile, .venture-card, .insight-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
  });
}

/* ---------- SKILLS PREVIEW (Home) ---------- */
const skillsContainer = document.querySelector('[data-skills-preview]');
if (skillsContainer) {
  const all = [
    ...CONFIG.skills.frontend,
    ...CONFIG.skills.software,
    ...CONFIG.skills.tools
  ];
  skillsContainer.innerHTML = all.map(s => `
    <div class="skill-card">
      <div class="skill-card__name">${s.name}</div>
      <div class="skill-card__level">${s.level}</div>
    </div>
  `).join('');
}

/* ---------- PROJECTS PREVIEW (Home) ---------- */
const projectsContainer = document.querySelector('[data-projects-preview]');
if (projectsContainer) {
  const render = () => {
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
  };
  render();
  window.addEventListener('localechange', render);
}