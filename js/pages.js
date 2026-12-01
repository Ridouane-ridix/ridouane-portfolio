/* ============================================================
   RIDOUANE — LOGIQUE PAGES INTERNES
   ============================================================ */
import { CONFIG } from './config.js';
import { getLocale, t } from './i18n.js';

/* ---------- EXPERTISE RENDER ---------- */
const expertiseRoot = document.querySelector('[data-expertise-root]');
if (expertiseRoot) {
  const renderSkills = (list, container) => {
    container.innerHTML = list.map(s => `
      <div class="skill-row" data-level="${s.level}">
        <span class="skill-row__name">${s.name}</span>
        <span class="skill-row__level">${s.level}</span>
      </div>
    `).join('');
  };

  const frontendEl = expertiseRoot.querySelector('[data-skills-frontend]');
  const softwareEl = expertiseRoot.querySelector('[data-skills-software]');
  const toolsEl = expertiseRoot.querySelector('[data-skills-tools]');
  const learningEl = expertiseRoot.querySelector('[data-learning]');

  if (frontendEl) renderSkills(CONFIG.skills.frontend, frontendEl);
  if (softwareEl) renderSkills(CONFIG.skills.software, softwareEl);
  if (toolsEl) renderSkills(CONFIG.skills.tools, toolsEl);

  if (learningEl) {
    learningEl.innerHTML = CONFIG.currentlyLearning.map(l =>
      `<span class="learning-tag">${l}</span>`
    ).join('');
  }
}

/* ---------- PROJECTS + FILTERS + MODAL ---------- */
const projectsRoot = document.querySelector('[data-projects-root]');
if (projectsRoot) {
  const grid = projectsRoot.querySelector('[data-projects-grid]');
  const filters = projectsRoot.querySelectorAll('[data-filter]');

  const render = (filter = 'all') => {
    const list = filter === 'all'
      ? CONFIG.projects
      : CONFIG.projects.filter(p => p.category.toLowerCase().includes(filter.toLowerCase()));

    grid.innerHTML = list.map(p => `
      <article class="project-tile" data-project-id="${p.id}" tabindex="0" role="button" aria-label="${p.title}">
        <div class="project-tile__media">${p.title}</div>
        <div class="project-tile__body">
          <h3 class="project-tile__title">${p.title}</h3>
          <span class="project-tile__cat">${p.category}</span>
          <span class="project-tile__status">${t(`projects.status.${p.status}`)}</span>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-project-id]').forEach(el => {
      el.addEventListener('click', () => openModal(el.dataset.projectId));
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(el.dataset.projectId);
        }
      });
    });
  };

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      render(btn.dataset.filter);
    });
  });

  render();

  window.addEventListener('localechange', () => {
    const active = projectsRoot.querySelector('.filter-btn.is-active');
    render(active ? active.dataset.filter : 'all');
  });

  /* ---------- MODAL ---------- */
  const modal = document.querySelector('[data-project-modal]');
  const modalInner = modal ? modal.querySelector('[data-project-modal-inner]') : null;

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  const openModal = (id) => {
    const p = CONFIG.projects.find(x => x.id === id);
    if (!p || !modal || !modalInner) return;

    modalInner.innerHTML = `
      <button class="project-modal__close" data-modal-close aria-label="Fermer">×</button>
      <h3 class="project-modal__title">${p.title}</h3>
      <span class="project-modal__cat">${p.category} · ${t(`projects.status.${p.status}`)}</span>
      <p class="project-modal__desc">${p.description[getLocale()] ?? p.description.fr}</p>
      <div class="project-modal__section">
        <h4>${t('projects.modal.tech')}</h4>
        <div class="project-modal__tech">${p.tech.map(tech => `<span>${tech}</span>`).join('')}</div>
      </div>
      ${(p.links && (p.links.github || p.links.demo)) ? `
        <div class="project-modal__links">
          ${p.links.github ? `<a href="${p.links.github}" target="_blank" rel="noopener" class="btn btn--ghost">GitHub</a>` : ''}
          ${p.links.demo ? `<a href="${p.links.demo}" target="_blank" rel="noopener" class="btn btn--primary">Démo</a>` : ''}
        </div>
      ` : ''}
    `;

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    const closeBtn = modalInner.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
  };

  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }
}

/* ---------- JOURNEY ---------- */
const journeyRoot = document.querySelector('[data-journey-root]');
if (journeyRoot) {
  const render = () => {
    const locale = getLocale();
    journeyRoot.innerHTML = CONFIG.journey.map(item => `
      <div class="timeline__item">
        <div class="timeline__year">${item.year}</div>
        <div class="timeline__title">${item.title}</div>
        <p class="timeline__desc">${item.description[locale] ?? item.description.fr}</p>
      </div>
    `).join('');
  };
  render();
  window.addEventListener('localechange', render);
}

/* ---------- VENTURES ---------- */
const venturesRoot = document.querySelector('[data-ventures-root]');
if (venturesRoot) {
  const render = () => {
    const locale = getLocale();
    venturesRoot.innerHTML = CONFIG.ventures.map(v => `
      <article class="venture-card">
        <div class="venture-card__head">
          <h3 class="venture-card__name">${v.name}</h3>
          <span class="venture-card__status">${v.status ?? ''}</span>
        </div>
        ${v.category ? `<span class="venture-card__category">${v.category}</span>` : ''}
        <p class="venture-card__desc">${v.description[locale] ?? v.description.fr}</p>
        ${v.vision ? `<blockquote class="venture-card__vision">"${v.vision[locale] ?? v.vision.fr}"</blockquote>` : ''}
      </article>
    `).join('');
  };
  render();
  window.addEventListener('localechange', render);
}
/* ---------- INSIGHTS ---------- */
const insightsRoot = document.querySelector('[data-insights-root]');
if (insightsRoot) {
  const render = () => {
    if (!CONFIG.insights || CONFIG.insights.length === 0) {
      insightsRoot.innerHTML = `<div class="insights-empty"><p>${t('insights.empty')}</p></div>`;
      return;
    }
    const locale = getLocale();
    insightsRoot.innerHTML = CONFIG.insights.map(i => `
      <article class="insight-card">
        <span class="insight-card__date">${i.date}</span>
        <h3 class="insight-card__title">${i.title[locale] ?? i.title.fr}</h3>
        <p class="insight-card__excerpt">${i.excerpt[locale] ?? i.excerpt.fr}</p>
      </article>
    `).join('');
  };
  render();
  window.addEventListener('localechange', render);
}

/* ---------- CONTACT FORM ---------- */
const contactForm = document.querySelector('[data-contact-form]');
if (contactForm) {
  const feedback = contactForm.querySelector('[data-form-feedback]');
  const submitBtn = contactForm.querySelector('button[type="submit"]');

  const validate = () => {
    let ok = true;
    contactForm.querySelectorAll('[required]').forEach(field => {
      const group = field.closest('.form-group');
      const errorEl = group ? group.querySelector('.form-error') : null;
      let msg = '';

      if (!field.value.trim()) {
        msg = t('contact.required');
      } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        msg = t('contact.invalidEmail');
      }

      if (msg) {
        ok = false;
        if (group) group.classList.add('has-error');
        if (errorEl) errorEl.textContent = msg;
      } else {
        if (group) group.classList.remove('has-error');
      }
    });
    return ok;
  };

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (feedback) feedback.className = 'form-feedback';

    // Honeypot anti-spam
    const honeypot = contactForm.querySelector('[name="website"]');
    if (honeypot && honeypot.value) return;

    if (!validate()) {
      if (feedback) {
        feedback.textContent = t('contact.fixErrors');
        feedback.classList.add('is-error');
      }
      return;
    }

    // Désactiver le bouton pendant l'envoi
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳';
    }

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        if (feedback) {
          feedback.textContent = t('contact.success');
          feedback.classList.add('is-success');
        }
        contactForm.reset();
      } else {
        throw new Error('Formspree error ' + response.status);
      }
    } catch (err) {
      if (feedback) {
        feedback.textContent = 'Une erreur est survenue. Réessaie plus tard.';
        feedback.classList.add('is-error');
      }
      console.error('Contact form error:', err);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = t('contact.send');
      }
    }
  });
}