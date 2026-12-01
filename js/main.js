import { initAnimations } from "./animations.js";
import { initI18n } from "./i18n.js";
import { initPages } from "./pages.js";

function init() {
  initI18n();
  initAnimations();
  initPages();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
