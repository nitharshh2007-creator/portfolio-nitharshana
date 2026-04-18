// IntersectionObserver for fade-in and fade-in-up
function observeFadeIn() {
  const fadeEls = document.querySelectorAll('.fade-in, .fade-in-up, .stat-card, .skill-card, .project-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.18
  });
  fadeEls.forEach(el => observer.observe(el));
}

// Slide up animation for hero heading
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.slide-up').forEach(el => {
    el.style.opacity = 1;
    el.style.transform = 'none';
  });
  observeFadeIn();
});

// Remove custom wheel handler for scroll snap (let browser handle trackpad/touch)

// Navbar shadow on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 12) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});
