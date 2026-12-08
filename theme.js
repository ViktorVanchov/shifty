(() => {
  'use strict';
  const storageKey = 'shifty-theme';
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let choice = 'system';
  try {
    const saved = localStorage.getItem(storageKey);
    if (['system', 'light', 'dark'].includes(saved)) choice = saved;
  } catch { /* System preference works when storage is blocked. */ }

  function applyTheme() {
    const theme = choice === 'system' ? (preference.matches ? 'dark' : 'light') : choice;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#17121F' : '#FAF9F6';
  }
  applyTheme();
  preference.addEventListener('change', applyTheme);
  document.addEventListener('DOMContentLoaded', () => {
    const control = document.querySelector('.theme-control');
    const select = document.querySelector('#theme-choice');
    control.hidden = false;
    select.value = choice;
    select.addEventListener('change', () => {
      choice = select.value;
      applyTheme();
      try { localStorage.setItem(storageKey, choice); } catch { /* Selection still works for this visit. */ }
    });
    window.addEventListener('storage', event => {
      if (event.key !== storageKey && event.key !== null) return;
      choice = ['light', 'dark'].includes(event.newValue) ? event.newValue : 'system';
      select.value = choice;
      applyTheme();
    });
  });
})();
