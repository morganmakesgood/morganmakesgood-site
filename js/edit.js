/* Text edit mode for reviewing copy. Loads only with ?edit in the URL.
   Click any text, type the change, then "Copy my changes" and paste the list into chat. */
(() => {
  const BLOCKS = 'h1,h2,h3,h4,h5,p,li,a,button,label,blockquote,figcaption,dt,dd,td,th,.tag,.switch-l';
  const changes = new Map();   // element -> { where, was, now }
  const css = document.createElement('style');
  css.textContent = `
    [data-ed] { outline: 1px dashed rgba(82,177,232,.55); outline-offset: 2px; cursor: text; overflow-wrap: normal !important; word-wrap: normal !important; -webkit-line-break: auto !important; line-break: auto !important; }
    [data-ed]:focus { outline: 2px solid #52B1E8; }
    [data-ed].ed-changed { outline: 2px solid #F2C345; background: rgba(242,195,69,.14); }
    .ed-bar { position: fixed; right: 16px; bottom: 16px; z-index: 9999; display: flex; gap: 8px; align-items: center;
      font: 700 14px/1 system-ui, sans-serif; background: #1C1C1C; color: #fff; padding: 10px 12px; border-radius: 12px;
      box-shadow: 0 10px 30px -10px rgba(0,0,0,.6); }
    .ed-bar button { font: inherit; border: 0; border-radius: 8px; padding: 9px 12px; background: #F2C345; color: #1C1C1C; cursor: pointer; }
    .ed-bar .ed-n { min-width: 7em; }
    .ed-bar .ed-ghost { background: transparent; color: #fff; border: 1px solid rgba(255,255,255,.35); }
    *, *::before, *::after { animation-play-state: paused !important; }`;
  document.head.append(css);

  const where = el => {
    const sec = el.closest('section, header, footer, .lightbox');
    const lab = sec && (sec.getAttribute('aria-label') || (sec.querySelector('h2') || {}).textContent || sec.id || sec.className);
    return (lab || 'Page').trim().replace(/\s+/g, ' ').slice(0, 60);
  };
  const clean = s => s.replace(/\s+/g, ' ').trim();

  const arm = root => root.querySelectorAll(BLOCKS).forEach(el => {
    if (el.dataset.ed || el.closest('.ed-bar') || el.closest('[aria-hidden=true]')) return;
    if (el.querySelector(BLOCKS)) return;                 // only the innermost text blocks
    if (!clean(el.textContent)) return;
    el.dataset.ed = '1';
    el.contentEditable = 'true';
    el.spellcheck = true;
  });

  document.addEventListener('focusin', e => {
    const el = e.target.closest && e.target.closest('[data-ed]');
    if (el && !changes.has(el)) el._was = clean(el.textContent);
  });
  document.addEventListener('input', e => {
    const el = e.target.closest && e.target.closest('[data-ed]');
    if (!el) return;
    const was = changes.has(el) ? changes.get(el).was : (el._was ?? '');
    const now = clean(el.textContent);
    if (now === was) { changes.delete(el); el.classList.remove('ed-changed'); }
    else { changes.set(el, { where: where(el), was, now }); el.classList.add('ed-changed'); }
    count();
  });
  // keep links and buttons from firing while editing
  document.addEventListener('click', e => {
    if (e.target.closest('.ed-bar')) return;
    if (e.target.closest('[data-ed]')) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.closest && e.target.closest('[data-ed]')) e.preventDefault();
  }, true);

  const bar = document.createElement('div');
  bar.className = 'ed-bar';
  bar.innerHTML = '<span class="ed-n">Edit mode</span><button type="button" class="ed-copy">Copy my changes</button><button type="button" class="ed-ghost ed-exit">Exit</button>';
  document.body.append(bar);
  const n = bar.querySelector('.ed-n');
  const count = () => { n.textContent = changes.size ? `${changes.size} change${changes.size > 1 ? 's' : ''}` : 'Edit mode'; };
  bar.querySelector('.ed-exit').onclick = () => { const u = new URL(location.href); u.searchParams.delete('edit'); location.href = u; };
  bar.querySelector('.ed-copy').onclick = async () => {
    if (!changes.size) { n.textContent = 'No changes yet'; return; }
    const txt = [...changes.values()].map((c, i) =>
      `${i + 1}. [${c.where}]\nWAS: ${c.was}\nNOW: ${c.now}`).join('\n\n');
    try { await navigator.clipboard.writeText(txt); n.textContent = 'Copied!'; }
    catch { const t = document.createElement('textarea'); t.value = txt; document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); n.textContent = 'Copied!'; }
    setTimeout(count, 1800);
  };

  // arm now, and again as scripts render content (services, quotes, gallery, lightbox)
  const go = () => arm(document.body);
  go(); setTimeout(go, 800); setTimeout(go, 2500);
  new MutationObserver(() => { clearTimeout(go.t); go.t = setTimeout(go, 200); }).observe(document.body, { childList: true, subtree: true });
})();
