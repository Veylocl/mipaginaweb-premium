/* Scroll Reveal - IntersectionObserver minimal */
(function() {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var hasCSS = CSS.supports && CSS.supports('animation-timeline: view()');
  var hasLenis = typeof Lenis !== "undefined" || window.__LENIS;
  if (hasCSS && !hasLenis) return;
  var els = document.querySelectorAll('.reveal-on-scroll');
  if (!els.length) return;
  var io = new IntersectionObserver(function(entries, obs) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.01, rootMargin: '0px 0px -6% 0px' });
  els.forEach(function(el) { io.observe(el); });
})();
