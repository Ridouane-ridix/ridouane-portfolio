export const SITE_CONFIG = Object.freeze({
  defaultLocale: "fr",
  supportedLocales: ["fr", "en"],
  selectors: Object.freeze({
    languageSwitcher: "[data-language-switcher]",
    localeButton: "[data-locale]",
    animated: "[data-animate]",
    navigationToggle: "[data-nav-toggle]",
    navigationMenu: "[data-nav-menu]",
    navigationLink: "[data-nav-link]",
  }),
  animation: Object.freeze({
    duration: 600,
    distance: 16,
    easing: "ease-out",
  }),
});
