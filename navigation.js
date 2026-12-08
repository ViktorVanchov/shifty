(() => {
  'use strict';

  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  const targets = [...new Set(links.map(link => document.querySelector(link.hash)))].filter(Boolean);
  let queued = false;

  function updateNavigation() {
    // Only mark a destination current while its content is on screen.
    const position = window.innerHeight * 0.35;
    const visible = targets.filter(target => {
      const bounds = target.getBoundingClientRect();
      return bounds.top <= position && bounds.bottom > position;
    });
    // Comparable cards may occupy the same row; keep the selected anchor active.
    const current = visible.find(target => `#${target.id}` === window.location.hash) || visible[0];
    links.forEach(link => {
      if (current && link.hash === `#${current.id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    queued = false;
  }

  function scheduleUpdate() {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(updateNavigation);
    }
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(document.body);
  updateNavigation();
})();
