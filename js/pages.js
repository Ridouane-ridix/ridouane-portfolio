import { SITE_CONFIG } from "./config.js";

export function initPages() {
  const toggle = document.querySelector(SITE_CONFIG.selectors.navigationToggle);
  const menu = document.querySelector(SITE_CONFIG.selectors.navigationMenu);
  const navigationLinks = document.querySelectorAll(SITE_CONFIG.selectors.navigationLink);
  const cleanups = [];

  if (toggle && menu) {
    const setMenuOpen = (isOpen) => {
      menu.hidden = !isOpen;
      toggle.setAttribute("aria-expanded", String(isOpen));
    };

    setMenuOpen(!menu.hidden);

    const handleToggle = () => setMenuOpen(menu.hidden);
    toggle.addEventListener("click", handleToggle);
    cleanups.push(() => toggle.removeEventListener("click", handleToggle));

    navigationLinks.forEach((link) => {
      const closeMenu = () => setMenuOpen(false);
      link.addEventListener("click", closeMenu);
      cleanups.push(() => link.removeEventListener("click", closeMenu));
    });

    const handleKeydown = (event) => {
      if (event.key !== "Escape" || menu.hidden) return;
      setMenuOpen(false);
      toggle.focus();
    };
    document.addEventListener("keydown", handleKeydown);
    cleanups.push(() => document.removeEventListener("keydown", handleKeydown));
  }

  if ("IntersectionObserver" in window && navigationLinks.length > 0) {
    const sections = [...navigationLinks]
      .map((link) => {
        const href = link.getAttribute("href");
        if (!href?.startsWith("#")) return null;
        return document.getElementById(decodeURIComponent(href.slice(1)));
      })
      .filter(Boolean);

    const setActiveSection = (sectionId) => {
      navigationLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${sectionId}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    [...new Set(sections)].forEach((section) => observer.observe(section));
    cleanups.push(() => observer.disconnect());
  }

  return () => cleanups.forEach((cleanup) => cleanup());
}
