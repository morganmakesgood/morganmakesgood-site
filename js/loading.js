/* LOADING PLACEHOLDER: on a slow connection, any picture, page frame or video that hasn't arrived yet holds its spot
   with the gold holo fill and a blinking "Transmorgifying..." in the display type. The placeholder is one overlay per
   frame (a gallery thumb, a browser or phone screen, a zoomable piece, the lightbox), taken off as soon as everything
   in that frame has loaded. Anything already loaded (from the cache, say) never shows it. Shared by every page. */
(() => {
  const FRAMES = '.lb-stage, .tb-stage, .scr, .thumb, .dd-swap, .z, .screen, .pg-tab, .pg-phone, .pg-ad, .pg-pola, .pg-mailer, .pg-dd, .pg-sticker, figure';
  const TAG = 'Transmorgifying<i>.</i><i>.</i><i>.</i>';
  const pending = new WeakMap();   // frame -> how many of its media are still loading

  const done = el => el.tagName === 'IMG' ? el.complete && el.naturalWidth > 0
    : el.readyState >= 2;   // a video with its first frame

  const settle = frame => {
    const n = (pending.get(frame) || 1) - 1;
    pending.set(frame, n);
    if (n > 0) return;
    const ov = frame.querySelector(':scope > .ld-ov');
    frame.classList.remove('ld');
    if (frame.dataset.ldMin) { frame.style.minHeight = ''; delete frame.dataset.ldMin; }
    if (!ov) { frame.classList.remove('ld-iso'); return; }
    ov.classList.add('out');
    setTimeout(() => { ov.remove(); frame.classList.remove('ld-iso'); }, 400);   // stays in its own stack until the fade ends
  };

  const watch = el => {
    if (el.dataset.ldSeen) return;
    el.dataset.ldSeen = 1;
    if (el.closest('.ld-ov, .cs-badge, .logo')) return;
    // a video waiting on a poster counts as loaded once its poster is in
    if (el.tagName === 'VIDEO' && el.poster) {   // phones may never fetch a frame before play (low power), so the poster decides
      const probe = new Image(); probe.src = el.poster;
      if (probe.complete && probe.naturalWidth) return;
      return hold(el, cb => { probe.onload = probe.onerror = cb; });
    }
    if (done(el)) return;
    hold(el, cb => {
      const ev = el.tagName === 'IMG' ? ['load', 'error'] : ['loadeddata', 'error'];
      ev.forEach(e => el.addEventListener(e, cb, { once: true }));
    });
  };

  const hold = (el, wire) => {
    const frame = el.closest(FRAMES);
    if (!frame) return;
    pending.set(frame, (pending.get(frame) || 0) + 1);
    if (!frame.querySelector(':scope > .ld-ov')) {
      frame.classList.add('ld', 'ld-iso');
      if (getComputedStyle(frame).position === 'static') frame.style.position = 'relative';   // so the overlay covers it; never moves a placed piece
      if (frame.offsetHeight < 20 && !frame.matches('.lb-stage')) { frame.style.minHeight = '140px'; frame.dataset.ldMin = 1; }   // a picture with no size yet
      frame.insertAdjacentHTML('beforeend', `<span class="ld-ov" aria-hidden="true"><span class="ld-tx">${TAG}</span></span>`);
    }
    let once = false;
    wire(() => { if (!once) { once = true; settle(frame); } });
  };

  const scan = root => root.querySelectorAll && root.querySelectorAll('img, video').forEach(watch);
  scan(document);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.matches('img, video')) watch(n); else scan(n);
  }))).observe(document.body, { childList: true, subtree: true });
})();
