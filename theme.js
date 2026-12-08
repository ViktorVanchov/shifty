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
    const trigger = document.querySelector('#theme-trigger');
    const menu = document.querySelector('#theme-menu');
    const current = document.querySelector('#theme-current');
    const options = [...menu.querySelectorAll('[data-theme-value]')];

    function updateControl() {
      options.forEach(option => option.setAttribute('aria-checked', String(option.dataset.themeValue === choice)));
      const selected = options.find(option => option.dataset.themeValue === choice);
      current.textContent = selected.querySelector('[data-i18n]').textContent;
      trigger.title = `${document.querySelector('#theme-label').textContent}: ${current.textContent}`;
    }
    function closeMenu(returnFocus = false) {
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (returnFocus) trigger.focus();
    }
    function openMenu(index = options.findIndex(option => option.dataset.themeValue === choice)) {
      menu.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      options[index].focus();
    }
    control.hidden = false;
    updateControl();
    trigger.addEventListener('click', () => menu.hidden ? openMenu() : closeMenu());
    trigger.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        openMenu(event.key === 'ArrowDown' ? 0 : options.length - 1);
      }
    });
    options.forEach(option => option.addEventListener('click', () => {
      choice = option.dataset.themeValue;
      applyTheme();
      updateControl();
      closeMenu(true);
      try { localStorage.setItem(storageKey, choice); } catch { /* Selection still works for this visit. */ }
    }));
    menu.addEventListener('keydown', event => {
      const index = options.indexOf(document.activeElement);
      const next = { ArrowDown: (index + 1) % options.length, ArrowUp: (index + options.length - 1) % options.length, Home: 0, End: options.length - 1 }[event.key];
      if (next !== undefined) {
        event.preventDefault();
        options[next].focus();
      } else if (event.key === 'Tab') {
        // Continue the normal tab order from the trigger, without trapping focus.
        closeMenu(true);
      }
    });
    control.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) {
        event.preventDefault();
        closeMenu(true);
      }
    });
    document.addEventListener('pointerdown', event => {
      if (!control.contains(event.target)) closeMenu();
    });
    control.addEventListener('focusout', event => {
      if (!control.contains(event.relatedTarget)) closeMenu();
    });
    document.addEventListener('shifty:languagechange', updateControl);
    window.addEventListener('storage', event => {
      if (event.key !== storageKey && event.key !== null) return;
      choice = ['light', 'dark'].includes(event.newValue) ? event.newValue : 'system';
      updateControl();
      applyTheme();
    });
  });
})();
