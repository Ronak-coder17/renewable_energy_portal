/* =====================================================
   darkmode.js — Dark / Light Mode Toggle
   ===================================================== */

const html    = document.documentElement;
const darkBtn = document.getElementById('darkToggle');

// Apply saved theme on page load
(function applySavedTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) html.setAttribute('data-theme', saved);
})();

// Toggle on button click
darkBtn.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  const next   = isDark ? 'light' : 'dark';

  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);

  // Let charts re-render with new colors after CSS updates
  setTimeout(() => {
    if (typeof renderMixChart    === 'function') renderMixChart();
    if (typeof renderSavingsChart === 'function') {
      // Re-calculate to rebuild the savings chart
      calculateEnergy();
    }
  }, 60);
});
