/* =====================================================
   animations.js — Scroll Reveal + Animated Counters
   ===================================================== */

/* =====================================================
   SCROLL REVEAL
   Uses IntersectionObserver to add .visible class
   when elements enter the viewport.
   ===================================================== */
const revealElements = document.querySelectorAll('.reveal, .reveal-l, .reveal-r');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');

      // If this element contains counter elements, animate them
      entry.target.querySelectorAll('[data-count]').forEach(animateCounter);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

/* =====================================================
   ANIMATED COUNTERS
   data-count  = target number
   data-suffix = text appended after number (e.g. "GW", "%")
   ===================================================== */

/**
 * Animate a single counter element from 0 to its data-count value.
 * Uses ease-out cubic easing for a natural feel.
 * @param {HTMLElement} el
 */
function animateCounter(el) {
  // Prevent re-animating
  if (el.dataset.animated) return;
  el.dataset.animated = '1';

  const target   = parseInt(el.dataset.count, 10);
  const suffix   = el.dataset.suffix || '';
  const duration = 1800; // ms
  const startTime = performance.now();

  function step(now) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + suffix;

    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/* Trigger hero stats counters on load (they're above the fold) */
window.addEventListener('load', () => {
  document.querySelectorAll('.hero-stat [data-count]').forEach(animateCounter);
});

/* Trigger counters strip separately (it uses .reveal but let's be safe) */
document.querySelectorAll('#counters [data-count]').forEach(el => {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) animateCounter(el);
    });
  }, { threshold: 0.3 });
  obs.observe(el);
});
