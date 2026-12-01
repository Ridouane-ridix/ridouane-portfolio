import { SITE_CONFIG } from "./config.js";

const translations = {
  fr: {
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.projects": "Projets",
    "nav.contact": "Contact",
    "action.contact": "Me contacter",
    "action.viewProject": "Voir le projet",
  },
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "action.contact": "Contact me",
    "action.viewProject": "View project",
  },
};

let currentLocale = SITE_CONFIG.defaultLocale;

export function getLocale() {
  return currentLocale;
}

export function translate(key, locale = currentLocale) {
  if (!SITE_CONFIG.supportedLocales.includes(locale)) {
    throw new RangeError(`Unsupported locale: ${locale}`);
  }

  return translations[locale][key] ?? key;
}

function updateTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    const attributes = element.dataset.i18nAttr.split(";");

    attributes.forEach((entry) => {
      const separator = entry.indexOf(":");
      if (separator < 1) return;

      const attribute = entry.slice(0, separator).trim();
      const key = entry.slice(separator + 1).trim();
      if (attribute && key) element.setAttribute(attribute, translate(key));
    });
  });

  document.querySelectorAll(SITE_CONFIG.selectors.languageSwitcher).forEach((element) => {
    element.value = currentLocale;
  });

  document.documentElement.lang = currentLocale;
}

export function setLocale(locale) {
  if (!SITE_CONFIG.supportedLocales.includes(locale)) {
    throw new RangeError(`Unsupported locale: ${locale}`);
  }

  currentLocale = locale;
  updateTranslations();
}

export function initI18n() {
  const documentLocale = document.documentElement.lang;
  currentLocale = SITE_CONFIG.supportedLocales.includes(documentLocale)
    ? documentLocale
    : SITE_CONFIG.defaultLocale;
  updateTranslations();

  document.querySelectorAll(SITE_CONFIG.selectors.languageSwitcher).forEach((element) => {
    element.addEventListener("change", () => setLocale(element.value));
  });

  document.querySelectorAll(SITE_CONFIG.selectors.localeButton).forEach((element) => {
    element.addEventListener("click", () => setLocale(element.dataset.locale));
  });
}
