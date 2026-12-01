import { SITE_CONFIG } from "./config.js";

export function initAnimations() {
  const elements = document.querySelectorAll(SITE_CONFIG.selectors.animated);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.animate(
          [
            { opacity: 0, transform: `translateY(${SITE_CONFIG.animation.distance}px)` },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: SITE_CONFIG.animation.duration,
            easing: SITE_CONFIG.animation.easing,
          },
        );
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}
