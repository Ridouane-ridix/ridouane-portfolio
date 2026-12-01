import { CONFIG } from './config.js';
import { getLocale, t } from './i18n.js';

// 1. EXPERTISE
const expertiseRoot = document.querySelector('[data-expertise-root]');
if (expertiseRoot) {
  const renderSkills = (list, container) => {
    if (!container) return;
    container.innerHTML = list.map(s => `
      <div class="skill-row" data-level="${s.level}">
        <span class="skill-row__name">${s.name}</span>
        <span class="skill-row__level">${s.level}</span>
      </div>
    `).join('');
  };

  renderSkills(CONFIG.skills.frontend, expertiseRoot.querySelector('[data-skills-frontend]'));
  renderSkills(CONFIG.skills.software, expertiseRoot.querySelector('[data-skills-software]'));
  renderSkills(CONFIG.skills.tools, expertiseRoot.querySelector('[data-skills-tools]'));

  const learningEl = expertiseRoot.querySelector('[data-learning]');
  if (learningEl) {
    learningEl.innerHTML = CONFIG.currentlyLearning.map(l => `<span class="learning-tag">${l}</span>`).join('');
  }
}

// 2. PROJECTS
const projectsRoot = document.querySelector('[data-projects-root]');
if (projectsRoot) {
  const grid = projectsRoot.querySelector('[data-projects-grid]');
  const filters = projectsRoot.querySelectorAll('[data-filter]');

  const renderProjects = (filter = 'all') => {
    const list = filter === 'all' ? CONFIG.projects : CONFIG.projects.filter(p => p.category.toLowerCase().includes(filter.toLowerCase()));
    grid.innerHTML = list.map(p => `
      <article class="project-tile" data-project-id="${p.id}" tabindex="0" role="button">
        <div class="project-tile__media">${p.title}</div>
        <div class="project-tile__body">
          <h3 class="project-tile__title">${p.title}</h3>
          <span class="project-tile__cat">${p.category}</span>
          <span class="project-tile__status">${t(`projects.status.${p.status}`)}</span>
        </div>
      </article>
    `).join('');
  };

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderProjects(btn.dataset.filter);
    });
  });
  renderProjects();
}

// 3. JOURNEY
const journeyRoot = document.querySelector('[data-journey-root]');
if (journeyRoot) {
  const locale = getLocale();
  journeyRoot.innerHTML = CONFIG.journey.map(item => `
    <div class="timeline__item">
      <div class="timeline__year">${item.year}</div>
      <div class="timeline__title">${item.title}</div>
      <p class="timeline__desc">${item.description[locale] ?? item.description.fr}</p>
    </div>
  `).join('');
}

// 4. VENTURES
const venturesRoot = document.querySelector('[data-ventures-root]');
if (venturesRoot) {
  const locale = getLocale();
  venturesRoot.innerHTML = CONFIG.ventures.map(v => `
    <article class="venture-card">
      <div class="venture-card__head">
        <h3 class="venture-card__name">${v.name}</h3>
      </div>
      ${v.category ? `<span class="venture-card__category">${v.category}</span>` : ''}
      <p class="venture-card__desc">${v.description[locale] ?? v.description.fr}</p>
      ${v.vision ? `<blockquote class="venture-card__vision">"${v.vision[locale] ?? v.vision.fr}"</blockquote>` : ''}
    </article>
  `).join('');
}

// 5. INSIGHTS
const insightsRoot = document.querySelector('[data-insights-root]');
if (insightsRoot) {
  insightsRoot.innerHTML = `<div class="insights-empty"><p>${t('insights.empty')}</p></div>`;
}

// 6. CONTACT FORM
const contactForm = document.querySelector('[data-contact-form]');
if (contactForm) {
  const feedback = contactForm.querySelector('[data-form-feedback]');
  const submitBtn = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (feedback) feedback.className = 'form-feedback';

    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Envoi...'; }

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        if (feedback) { feedback.textContent = t('contact.success'); feedback.classList.add('is-success'); }
        contactForm.reset();
      } else { throw new Error('Erreur'); }
    } catch (err) {
      if (feedback) { feedback.textContent = 'Une erreur est survenue.'; feedback.classList.add('is-error'); }
    } finally {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = t('contact.send'); }
    }
  });
}