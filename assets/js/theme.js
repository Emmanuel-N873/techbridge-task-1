const themeButtons = Array.from(document.querySelectorAll('[data-theme-toggle]'));
const themeStorageKey = 'techbridge-theme';

function readTheme() {
  try {
    return window.localStorage.getItem(themeStorageKey)
      || window.localStorage.getItem('techbridge-challenge-theme')
      || document.body.dataset.theme
      || 'light';
  } catch {
    return document.body.dataset.theme || 'light';
  }
}

function applyTheme(theme, save = true) {
  const isDark = theme === 'dark';
  document.body.dataset.theme = isDark ? 'dark' : 'light';

  themeButtons.forEach(button => {
    const label = button.querySelector('.theme-toggle-label');
    const icon = button.querySelector('.theme-toggle-icon');
    if (label) label.textContent = isDark ? 'Light' : 'Dark';
    if (icon) icon.textContent = isDark ? '☼' : '☾';
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  });

  if (save) {
    try { window.localStorage.setItem(themeStorageKey, isDark ? 'dark' : 'light'); } catch { /* Theme still works when storage is unavailable. */ }
  }
}

applyTheme(readTheme(), false);
themeButtons.forEach(button => {
  button.addEventListener('click', () => {
    applyTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark');
  });
});
