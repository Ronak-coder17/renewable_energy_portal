/* =====================================================
   navbar.js — Active Links on Scroll + Burger Menu
   ===================================================== */

const burger   = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

/* ---- Burger toggle ---- */
burger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a link is clicked (mobile UX)
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ---- Active nav link on scroll ---- */
window.addEventListener('scroll', () => {
  let currentId = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentId = section.id;
    }
  });

  navItems.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href') === '#' + currentId
    );
  });
}, { passive: true });
