/* Light / dark switch. Loaded in <head> so a saved choice applies before the page paints.
   Without a saved choice the site follows the device setting. */
(() => {
  // away title: when the tab is in the background its name changes, and switches back on return
  let here = document.title;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { here = document.title; document.title = 'Come Back for MO!'; }
    else document.title = here;
  });
  const root = document.documentElement, KEY = 'mmg-theme';
  // a page can lock its theme (the secret clubhouse is always dark): no toggle, and the saved choice is left alone
  if (root.dataset.lockTheme) { root.dataset.theme = root.dataset.lockTheme; return; }
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  const sys = matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (sys.matches ? 'dark' : 'light');

  const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><g class="rays"><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></g></svg>';
  const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6z"/></svg>';

  const mount = () => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    const paint = () => {
      const dark = current() === 'dark';
      btn.innerHTML = dark ? SUN : MOON;          // shows what you'll switch to
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.title = btn.getAttribute('aria-label');
    };
    btn.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem(KEY, next); } catch (e) {}
      paint();
    });
    sys.addEventListener('change', paint);
    paint();
    document.body.append(btn);
  };
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
