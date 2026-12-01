/* ============================================================
   RIDOUANE — ANIMATIONS (GSAP + ScrollTrigger)
   ============================================================ */
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReduced && window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- HERO INTRO ---------- */
  const heroTitleLines = document.querySelectorAll('[data-anim-hero-title] .hero__line');
  const heroMeta = document.querySelector('.hero__meta');
  const heroBottom = document.querySelector('.hero__bottom');
  const heroPortrait = document.querySelector('[data-anim-portrait]');

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (heroMeta) {
    tl.from(heroMeta, { y: 20, opacity: 0, duration: 0.6 }, 0);
  }

  if (heroTitleLines.length) {
    tl.from(heroTitleLines, {
      yPercent: 110,
      opacity: 0,
      duration: 1,
      stagger: 0.12,
      ease: 'expo.out'
    }, 0.2);
  }

  if (heroBottom) {
    tl.from(heroBottom, { y: 30, opacity: 0, duration: 0.8 }, 0.6);
  }

  if (heroPortrait) {
    gsap.set(heroPortrait, { opacity: 1 });
    tl.from(heroPortrait, { scale: 0.92, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0.3);
  }

  /* ---------- REVEALS ---------- */
  document.querySelectorAll('[data-anim-reveal]').forEach(el => {
    gsap.set(el, { opacity: 1, y: 0 });
    gsap.from(el, {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true }
    });
  });

  /* ---------- PARALLAX PORTRAIT ---------- */
  if (heroPortrait) {
    gsap.to(heroPortrait, {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  }
} else {
  /* No animation — ensure content visible */
  document.querySelectorAll('[data-anim-reveal], [data-anim-portrait]').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
}