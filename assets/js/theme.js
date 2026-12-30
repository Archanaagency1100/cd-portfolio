// Apply a saved preference, defaulting to dark, before the browser paints.
(() => {
  const key = 'cd-portfolio-theme';
  const root = document.documentElement;
  const tint = document.querySelector('meta[name="theme-color"]');
  let button;
  function apply(mode) {
    const light = mode === 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    tint.content = light ? '#faf9f7' : '#111214';
    if (button) {
      button.setAttribute('aria-pressed', String(light));
      button.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    }
  }
  function restore() {
    try { apply(localStorage.getItem(key) || 'dark'); }
    catch { apply(root.dataset.theme || 'dark'); }
  }
  restore();
  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('.theme-toggle');
    apply(root.dataset.theme);
    button.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark');
      try { localStorage.setItem(key, root.dataset.theme); }
      catch { /* The toggle still works when storage is blocked. */ }
    });
  });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
  window.addEventListener('storage', e => { if (e.key === key || e.key === null) restore(); });
})();
