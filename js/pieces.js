/* Video sources: Safari (and every iPhone browser) gets the MP4 first. Its WebM (VP9) decoding is software-only and slow,
   and with the website wall's ten loops playing at once Safari left the screens blank. Everyone else gets the smaller WebM first. */
const SAFARI_ENGINE = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ||
  (/Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Edg|Android|Firefox|OPR/.test(navigator.userAgent));
const vsrc = b => SAFARI_ENGINE ? `<source src="${b}.mp4" type="video/mp4"><source src="${b}.webm" type="video/webm">`
  : `<source src="${b}.webm" type="video/webm"><source src="${b}.mp4" type="video/mp4">`;
/* Shared by the main page and the Secret Clubhouse: escaping, placeholder art, and how a gallery piece
   shows in the lightbox. Loaded after data.js. */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Placeholder image: an SVG data URI in the piece's palette color, labelled with what goes there.
   Swap every ph(...) call for a real <img src> (or <video>) as assets get made. */
const DARK_BG = [0, 4, 6, 7];
const ph = (w, h, color, title, sub = '') => {
  const c = PALETTE[color % 8].hex;
  const ink = DARK_BG.includes(color % 8) ? '#FAF7F2' : '#1C1C1C';
  const fs = Math.round(Math.min(Math.min(w, h) / 11, (w * .84) / (Math.max(title.length, 8) * .62)));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="${c}"/>` +
    `<path d="M${w * .08} ${h * .78} C ${w * .3} ${h * .62}, ${w * .45} ${h * .92}, ${w * .65} ${h * .74} S ${w * .88} ${h * .7}, ${w * .93} ${h * .8}" fill="none" stroke="${ink}" stroke-opacity=".35" stroke-width="${fs / 5}" stroke-linecap="round"/>` +
    `<path d="M${w * .82} ${h * .1} l${fs * .3} ${fs * .9} l${fs * .9} ${fs * .3} l-${fs * .9} ${fs * .3} l-${fs * .3} ${fs * .9} l-${fs * .3} -${fs * .9} l-${fs * .9} -${fs * .3} l${fs * .9} -${fs * .3} z" fill="${ink}" fill-opacity=".3"/>` +
    `<text x="${w * .08}" y="${h * .2}" font-family="Impact, Anton, sans-serif" font-size="${fs}" fill="${ink}">${esc(title.toUpperCase())}</text>` +
    `<text x="${w * .08}" y="${h * .2 + fs * .9}" font-family="sans-serif" font-size="${fs * .42}" fill="${ink}" fill-opacity=".8">${esc(sub)}</text>` +
    `<text x="${w * .08}" y="${h * .93}" font-family="sans-serif" font-weight="700" font-size="${fs * .36}" fill="${ink}" fill-opacity=".7">PLACEHOLDER · ${w} × ${h}</text></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
};

/* move to another view without re-rendering, where the piece can (a carousel slides); false when it can't */
const pieceStageGo = (stage, it, page) => {
  const book = it.media && it.media.book && stage.querySelector('.lb-book');
  if (book) return bookTurn(book, it, page);
  const pf = it.media && it.media.pf && stage.querySelector('.lb-pf');
  if (pf) { pf._pf = pf._pf || it.media.pf; return pfGo(pf, page); }
  const roll = it.media && it.media.roll && stage.querySelector('.lb-roll');
  if (roll) return rollGo(roll, page);
  const fold = it.media && it.media.fold && stage.querySelector('.lb-fold');
  if (fold) return page < it.media.fold.views && foldGo(fold, page);
  const img = it.media && it.media.carousel && stage.querySelector('.lb-car img');
  if (!img) return false;
  img.style.setProperty('--p', page);
  return true;
};

/* a booklet: the cover sits alone on the right, the back cover alone on the left, and every view between is a
   two-page spread. Each half of the book is its own layer, so turning a page lifts the right-hand page (or the
   left, going back) off the spine and lays it over, showing the next spread's page on its back. */
const bookHalves = (it, page) => {
  const m = it.media, u = m.images[page], last = m.images.length - 1;
  const half = side => `url(${u}) ${side === 'L' ? '0' : '100%'} 0 / 200% 100% no-repeat`;
  const whole = `url(${u}) 0 0 / 100% 100% no-repeat`;
  if (page === 0) return { L: 'none', R: whole };
  if (page === last) return { L: whole, R: 'none' };
  return { L: half('L'), R: half('R') };
};
// fetch the views around the open one (and each one a turn lands on), so a long booklet never loads all at once
const bookPreload = (it, page) => {
  const m = it.media, n = m.images.length; m.loaded = m.loaded || new Set();
  for (let d = -1; d <= 2; d++) { const k = (page + d + n) % n; if (!m.loaded.has(k)) { m.loaded.add(k); new Image().src = m.images[k]; } }
};
const bookPaint = (book, it, page) => {
  const h = bookHalves(it, page);
  book.querySelector('.bk-l').style.background = h.L;
  book.querySelector('.bk-r').style.background = h.R;
  book.dataset.p = page;
};
const bookTurn = (book, it, page) => {
  const from = +book.dataset.p, n = it.media.images.length;
  if (from === page) return true;
  bookPreload(it, page);
  book.querySelectorAll('.bk-leaf').forEach(l => l.remove());
  book.getAnimations().forEach(a => a.cancel());
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { bookPaint(book, it, page); return true; }
  // wrapping round between the back cover and the front cover isn't a page turn: the book fades over instead
  const fwd = page > from;
  const a = bookHalves(it, from), b = bookHalves(it, page);
  // (any turn whose leaf would be a blank side, which only happens between the two covers, fades the same way)
  if ((from === n - 1 && page === 0) || (from === 0 && page === n - 1) || (fwd ? a.R : a.L) === 'none' || (fwd ? b.L : b.R) === 'none') {
    book.dataset.p = page;
    book.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-in' }).onfinish = () => {
      if (+book.dataset.p !== page) return;
      bookPaint(book, it, page);
      book.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
    };
    return true;
  }
  // the pages underneath: the side the leaf lands on keeps the old page until it is covered
  book.querySelector('.bk-l').style.background = fwd ? a.L : b.L;
  book.querySelector('.bk-r').style.background = fwd ? b.R : a.R;
  const leaf = document.createElement('div');
  leaf.className = 'bk-leaf ' + (fwd ? 'fwd' : 'back');
  leaf.innerHTML = '<div class="bk-face front"></div><div class="bk-face rear"></div>';
  leaf.querySelector('.front').style.background = fwd ? a.R : a.L;
  leaf.querySelector('.rear').style.background = fwd ? b.L : b.R;
  book.appendChild(leaf);
  book.dataset.p = page;
  // the Web Animations API (not a CSS keyframe class) so Safari runs the turn as reliably as Chrome
  const turn = leaf.animate([{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${fwd ? -180 : 180}deg)` }],
    { duration: 900, easing: 'cubic-bezier(.45, .05, .25, 1)', fill: 'forwards' });
  turn.onfinish = () => { if (+book.dataset.p === page) bookPaint(book, it, page); leaf.remove(); };
  return true;
};

/* a folded piece (a singlefold or three-panel mailer or invitation): the inside spread is panels in a row, stacked
   top to bottom when the folds run across the sheet, side by side when they run down it (axis 'y'). The middle panel
   stays put; the first flap (the cover on its back) and the last flap (the inner flap) swing over it on their folds. A
   singlefold has no last flap (its size is 0). A die cut is transparency in the page images, so whatever lies beneath
   shows through. States: 0 closed on the cover, 1 cover opened, 2 opened flat, 3 folded back up and turned over to
   show the back panel; a piece's views run through all four, or through the ones its `seq` lists. A tall piece can
   `scroll`: it's sized so the closed panel fills the lightbox, and opened it runs taller than the lightbox and scrolls. */
const FOLD_STATES = [{ c: 1, a: 1 }, { c: 0, a: 1 }, { c: 0, a: 0 }, { c: 1, a: 1, back: 1 }];
const FOLD_SWING = 760, FOLD_GAP = 420;
const foldSeq = fold => fold.dataset.seq ? fold.dataset.seq.split(',').map(Number) : [0, 1, 2, 3];
const foldState = (fold, page) => FOLD_STATES[foldSeq(fold)[page]];
const foldTf = (fold, flap, shut) => {
  const y = fold.dataset.axis === 'y', r = y ? 'rotateY' : 'rotateX';
  // each flap swings toward the viewer: the cover over from the top (or left), the inner flap from the bottom (or right)
  const deg = flap === 'c' ? (y ? 180 : -180) : (y ? -180 : 180);
  return shut ? `translateZ(${flap === 'c' ? 2 : 1}px) ${r}(${deg}deg)` : `translateZ(0) ${r}(0deg)`;
};
// a scrolling piece: glide its scroller to the top (open) or to the folded panel (closed), and allow scrolling only open
const foldScroller = fold => fold.parentElement.classList.contains('fd-scroll') ? fold.parentElement : null;
const foldScrollTo = (fold, open, ms) => {
  const sc = foldScroller(fold);
  if (!sc) return 0;
  const to = open ? 0 : sc.scrollHeight - sc.clientHeight, from = sc.scrollTop;
  sc.classList.toggle('is-open', open);
  if (!ms || Math.abs(to - from) < 2) { sc.scrollTop = to; return 0; }
  const t0 = performance.now(), ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const step = now => { const t = Math.min(1, (now - t0) / ms); sc.scrollTop = from + (to - from) * ease(t); if (t < 1) fold._raf = requestAnimationFrame(step); };
  cancelAnimationFrame(fold._raf); fold._raf = requestAnimationFrame(step);
  return ms;
};
// the back panel turned upright; a quarter turn also shrinks it if it would no longer fit the lightbox
const foldRot = (fold, rot) => {
  if (!(rot % 180)) return `rotate(${rot}deg)`;
  const bk = fold.querySelector('.fd-back'), stage = fold.closest('.lb-stage') || fold.parentElement;
  // on a zooming piece the camera already scales everything up, so fit within the lightbox after its zoom (and let it grow)
  const cam = /scale\(([\d.]+)\)/.exec(fold.style.transform), kc = cam ? +cam[1] : 1;
  const w = bk.offsetWidth * kc, h = bk.offsetHeight * kc, fit = Math.min(stage.clientWidth / h, stage.clientHeight / w);
  const s = fold.dataset.zoom ? fit * .94 : Math.min(1, fit);
  return `rotate(${rot}deg) scale(${s.toFixed(4)})`;
};
// a zooming piece (one too long to show well at one size): the view closes in on whatever part of the sheet shows,
// so the folded piece fills the lightbox and the opened spread shrinks to fit
const foldCam = (fold, st) => {
  if (!fold.dataset.zoom) return '';
  const [p1, p2, p3] = fold.dataset.panels.split(',').map(Number), T = p1 + p2 + p3, y = fold.dataset.axis === 'y';
  const [a, b] = st.c ? [p1, p1 + p2] : st.a ? [0, p1 + p2] : [0, T];
  const stage = fold.parentElement, W = fold.offsetWidth, H = fold.offsetHeight;
  if (!W || !H) return '';
  const len = (y ? W : H) * (b - a) / T, k = Math.min(stage.clientWidth / (y ? len : W), stage.clientHeight / (y ? H : len));
  const d = ((y ? W : H) / 2 - (y ? W : H) * (a + b) / 2 / T).toFixed(1);
  return `scale(${k.toFixed(4)}) ${y ? 'translateX' : 'translateY'}(${d}px)`;
};
const foldZoom = (fold, st, ms, delay = 0) => {
  if (!fold.dataset.zoom) return;
  const was = getComputedStyle(fold).transform, now = foldCam(fold, st);
  fold.style.transform = now;
  if (ms && was && was !== 'none') fold.animate([{ transform: was }, { transform: now }], { duration: ms, delay, easing: 'cubic-bezier(.45, .05, .25, 1)', fill: 'backwards' });
};
addEventListener('resize', () => document.querySelectorAll('.lb-fold[data-zoom]').forEach(f => { f.style.transform = foldCam(f, foldState(f, +f.dataset.p)); }));
const foldPaint = (fold, page) => {
  const st = foldState(fold, page);
  fold.classList.toggle('is-back', !!st.back);
  fold.querySelector('.fd-c').style.transform = foldTf(fold, 'c', st.c);
  fold.querySelector('.fd-a').style.transform = foldTf(fold, 'a', st.a);
  const bk = fold.querySelector('.fd-back');
  bk.style.transform = st.back && bk.dataset.rot ? foldRot(fold, bk.dataset.rot) : '';
  foldScrollTo(fold, !st.c, 0);
  foldZoom(fold, st, 0);
};
// swing whichever flaps differ between two states (opening: cover first; closing: inner flap first); returns how long it takes.
// A scrolling piece glides along with an opening cover, and glides back to the folded panel before anything closes.
const foldSwing = (fold, a, b) => {
  const closing = b.c > a.c || b.a > a.a;
  let delay = closing ? foldScrollTo(fold, false, 420) : 0;
  if (!closing && a.c && !b.c) foldScrollTo(fold, true, FOLD_SWING);
  const start = delay;
  (closing ? ['a', 'c'] : ['c', 'a']).forEach(f => {
    if (a[f] === b[f]) return;
    const el = fold.querySelector('.fd-' + f), was = foldTf(fold, f, a[f]), now = foldTf(fold, f, b[f]);
    el.style.transform = now;
    el.animate([{ transform: was }, { transform: now }], { duration: FOLD_SWING, delay, easing: 'cubic-bezier(.45, .05, .25, 1)', fill: 'backwards' });
    delay += FOLD_GAP;
  });
  const total = delay > start ? delay - FOLD_GAP + FOLD_SWING : start;
  if (total > start) foldZoom(fold, b, total - start, start);
  return total;
};
// turn the folded piece over on the fold axis: tip away, swap sides, tip back (then turn the back panel upright if it reads sideways)
const foldFlip = (fold, page, then) => {
  const sheet = fold.querySelector('.fd-sheet'), r = fold.dataset.axis === 'y' ? 'rotateY' : 'rotateX';
  const bk = fold.querySelector('.fd-back'), rot = bk.dataset.rot, toBack = !!foldState(fold, page).back;
  const flipOver = () => sheet.animate([{ transform: `${r}(0deg)` }, { transform: `${r}(90deg)` }], { duration: 280, easing: 'ease-in' }).onfinish = () => {
    if (+fold.dataset.p !== page) return;
    fold.classList.toggle('is-back', toBack);
    sheet.animate([{ transform: `${r}(-90deg)` }, { transform: `${r}(0deg)` }], { duration: 340, easing: 'ease-out' }).onfinish = () => {
      if (+fold.dataset.p !== page) return;
      if (toBack && rot) {
        const tf = foldRot(fold, rot);
        bk.style.transform = tf;
        bk.animate([{ transform: 'rotate(0deg) scale(1)' }, { transform: tf.includes('scale') ? tf : tf + ' scale(1)' }], { duration: 520, easing: 'cubic-bezier(.45, .05, .25, 1)' });
      } else if (then) then();
    };
  };
  // leaving the back: turn the panel back to the fold's way first
  if (!toBack && rot) {
    const tf = foldRot(fold, rot);
    bk.style.transform = '';
    bk.animate([{ transform: tf.includes('scale') ? tf : tf + ' scale(1)' }, { transform: 'rotate(0deg) scale(1)' }], { duration: 420, easing: 'ease-in-out' }).onfinish = () => { if (+fold.dataset.p === page) flipOver(); };
  } else flipOver();
};
const foldGo = (fold, page) => {
  const from = +fold.dataset.p;
  if (from === page) return true;
  fold.getAnimations({ subtree: true }).forEach(x => x.cancel());
  clearTimeout(fold._t); cancelAnimationFrame(fold._raf);
  fold.dataset.p = page;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { foldPaint(fold, page); return true; }
  const a = foldState(fold, from), b = foldState(fold, page);
  if (b.back && !a.back) {          // fold it back up, then turn it over
    const t = foldSwing(fold, a, FOLD_STATES[0]);
    fold._t = setTimeout(() => { if (+fold.dataset.p === page) foldFlip(fold, page); }, t);
  } else if (a.back && !b.back) {   // turn it back to the cover, then open it as far as asked
    foldFlip(fold, page, () => foldSwing(fold, FOLD_STATES[0], b));
  } else foldSwing(fold, a, b);
  return true;
};
const foldStage = (it, page) => {
  const f = it.media.fold, st = FOLD_STATES[(f.seq || [0, 1, 2, 3])[page]], y = f.axis === 'y';
  // panel sizes in the inside's order (the inner flap is a touch smaller so it tucks in); the outside runs the other way
  const [p1, p2, p3] = f.panels, T = p1 + p2 + p3, pc = v => (v / T * 100).toFixed(4) + '%';
  const place = (at, len) => y ? `left:${pc(at)};width:${pc(len)};top:0;bottom:0` : `top:${pc(at)};height:${pc(len)};left:0;right:0`;
  const bg = (u, at, len) => {
    if (len <= 0) return 'background:none';
    // the outside's panels are seen one at a time, so each samples a hair inside its edges and no neighbouring panel
    // peeks along a fold; the inside's panels sit side by side when open, so they map exactly and line up across the folds
    if (u === f.outside) { at += 3; len -= 6; }
    const pos = (at / (T - len) * 100).toFixed(4) + '%', size = (T / len * 100).toFixed(4) + '%';
    return `background:url(${u}) ${y ? pos + ' 0 / ' + size + ' 100%' : '0 ' + pos + ' / 100% ' + size} no-repeat`;
  };
  const fold = { dataset: { axis: f.axis || 'x' } };
  // a scrolling piece is sized by its middle panel (which the folded piece covers), so closed it fills the lightbox's height
  const size = f.scroll ? `;--pw:min(100cqw, 100cqh * ${(y ? f.ar : f.ar * T / p2).toFixed(5)})` : '';
  const html = `<div class="lb-fold${y ? ' fd-y' : ''}${st.back ? ' is-back' : ''}" data-p="${page}" data-axis="${f.axis || 'x'}" data-panels="${f.panels}"${f.zoom ? ' data-zoom="1"' : ''}${f.seq ? ` data-seq="${f.seq}"` : ''} style="--ar:${f.ar}${size}" role="img" aria-label="${esc(it.title)}, folding piece"><div class="fd-sheet" style="transform-origin:${y ? pc(p1 + p2 / 2) + ' 50%' : '50% ' + pc(p1 + p2 / 2)}">` +
    `<div class="fd-base" style="${place(p1, p2)};${bg(f.inside, p1, p2)}"></div>` +
    `<div class="fd-flap fd-a" style="${place(p1 + p2, p3)};transform:${foldTf(fold, 'a', st.a)}"><div class="fd-face front" style="${bg(f.inside, p1 + p2, p3)}"></div><div class="fd-face rear" style="${bg(f.outside, 0, p3)}"></div></div>` +
    `<div class="fd-flap fd-c" style="${place(0, p1)};transform:${foldTf(fold, 'c', st.c)}"><div class="fd-face front" style="${bg(f.inside, 0, p1)}"></div><div class="fd-face rear" style="${bg(f.outside, p3 + p2, p1)}"></div></div>` +
    `<div class="fd-back"${f.backRotate ? ` data-rot="${f.backRotate}"` : ''} style="${place(p1, p2)};${bg(f.outside, p3, p2)}${st.back && f.backRotate ? `;transform:rotate(${f.backRotate}deg)` : ''}"></div></div></div>`;
  // a back panel shown straight away turned a quarter: size it once it's on the page
  if (st.back && f.backRotate % 180) requestAnimationFrame(() => document.querySelectorAll('.lb-fold.is-back .fd-back[data-rot]').forEach(bk => { bk.style.transform = foldRot(bk.closest('.lb-fold'), bk.dataset.rot); }));
  if (f.zoom) requestAnimationFrame(() => document.querySelectorAll('.lb-fold[data-zoom]').forEach(fd => { fd.style.transform = foldCam(fd, foldState(fd, +fd.dataset.p)); }));
  if (!f.scroll) return html;
  // once it's on the page, start the scroller on the folded panel (or the top, opened)
  requestAnimationFrame(() => document.querySelectorAll('.fd-scroll:not([data-ready])').forEach(sc => {
    sc.dataset.ready = 1;
    const fd = sc.querySelector('.lb-fold'); foldScrollTo(fd, !foldState(fd, +fd.dataset.p).c, 0);
  }));
  return `<div class="fd-scroll">${html}</div>`;
};

/* a barrel (roll) fold: the panels run down the sheet; the cover folds down over the second (mail) panel, and the
   rest roll up under it, each folded onto the one before. Views: closed, then one more panel unrolled per view
   until it's all open, then turned over to the mail panel. The view zooms to whatever part of the sheet shows. */
const ROLL_SWING = 760, ROLL_GAP = 520, ROLL_EASE = 'cubic-bezier(.45, .05, .25, 1)';
const rollPanels = roll => roll.dataset.panels.split(',').map(Number);
// is panel i open at this view? (the second panel never moves; the last view is the back, all folded)
const rollOpen = (n, i, page) => page > 0 && page < n && (i === 0 || page >= i);
const rollTf = (n, i, open) => open ? 'translateZ(0) rotateX(0deg)'
  : i === 0 ? `translateZ(${n + 1}px) rotateX(-180deg)` : `translateZ(${n - i}px) rotateX(180deg)`;
// the part of the sheet that shows: [from, to] in the panels' units
const rollSpan = (roll, page) => {
  const ps = rollPanels(roll), n = ps.length, at = i => ps.slice(0, i).reduce((a, b) => a + b, 0);
  if (page === 0 || page >= n) return [at(1), at(2)];
  return [0, at(Math.max(2, page + 1))];
};
const rollCam = (roll, page) => {
  const ps = rollPanels(roll), T = ps.reduce((a, b) => a + b, 0), stage = roll.parentElement;
  const W = roll.offsetWidth, H = roll.offsetHeight;
  if (!W || !H) return 'translate(-50%, -50%)';
  const [a, b] = rollSpan(roll, page), len = H * (b - a) / T;
  const k = Math.min(1, stage.clientWidth * .94 / W, stage.clientHeight * .94 / len);
  return `translate(-50%, -50%) scale(${k.toFixed(4)}) translateY(${(H / 2 - H * (a + b) / 2 / T).toFixed(1)}px)`;
};
addEventListener('resize', () => document.querySelectorAll('.lb-roll').forEach(r => { r.style.transform = rollCam(r, +r.dataset.p); }));
const rollPaint = roll => {
  const n = rollPanels(roll).length, page = +roll.dataset.p;
  roll.classList.toggle('is-back', page >= n);
  roll.querySelectorAll('.rl-flap').forEach(el => { el.style.transform = rollTf(n, +el.dataset.i, rollOpen(n, +el.dataset.i, page)); });
  roll.style.transform = rollCam(roll, page);
};
// swing the panels that differ between two views, one after another (opening outward from the cover, closing inward
// from the last panel), the camera easing along; returns how long it takes
const rollSwing = (roll, from, to) => {
  const n = rollPanels(roll).length, flaps = [...roll.querySelectorAll('.rl-flap')].sort((x, y) => x.dataset.i - y.dataset.i);
  const moving = flaps.filter(el => rollOpen(n, +el.dataset.i, from) !== rollOpen(n, +el.dataset.i, to));
  if (rollOpen(n, 0, from) && !rollOpen(n, 0, to)) moving.reverse();
  else if (!rollOpen(n, 0, from) && rollOpen(n, 0, to)) { /* opening from the cover: already in order */ }
  else if (to < from) moving.reverse();
  let delay = 0;
  moving.forEach(el => {
    const i = +el.dataset.i, was = rollTf(n, i, rollOpen(n, i, from)), now = rollTf(n, i, rollOpen(n, i, to));
    el.style.transform = now;
    el.animate([{ transform: was }, { transform: now }], { duration: ROLL_SWING, delay, easing: ROLL_EASE, fill: 'backwards' });
    delay += ROLL_GAP;
  });
  const total = moving.length ? delay - ROLL_GAP + ROLL_SWING : 0;
  const was = getComputedStyle(roll).transform, cam = rollCam(roll, to);
  roll.style.transform = cam;
  if (total && was && was !== 'none') roll.animate([{ transform: was }, { transform: cam }], { duration: total, easing: ROLL_EASE });
  return total;
};
// turn the folded piece over: tip away, swap sides, tip back
const rollFlip = (roll, page, then) => {
  const sheet = roll.querySelector('.rl-sheet'), toBack = page >= rollPanels(roll).length;
  sheet.animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(90deg)' }], { duration: 280, easing: 'ease-in' }).onfinish = () => {
    if (+roll.dataset.p !== page) return;
    roll.classList.toggle('is-back', toBack);
    sheet.animate([{ transform: 'rotateX(-90deg)' }, { transform: 'rotateX(0deg)' }], { duration: 340, easing: 'ease-out' }).onfinish = () => {
      if (+roll.dataset.p === page && then) then();
    };
  };
};
const rollGo = (roll, page) => {
  const from = +roll.dataset.p, n = rollPanels(roll).length;
  if (from === page) return true;
  roll.getAnimations({ subtree: true }).forEach(x => x.cancel());
  clearTimeout(roll._t);
  roll.dataset.p = page;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { rollPaint(roll); return true; }
  if (page >= n && from < n) {             // roll it all back up, then turn it over
    const t = rollSwing(roll, from, 0);
    roll._t = setTimeout(() => { if (+roll.dataset.p === page) rollFlip(roll, page); }, t);
  } else if (from >= n && page < n) {      // turn it back to the cover, then unroll it as far as asked
    rollFlip(roll, page, () => rollSwing(roll, 0, page));
  } else rollSwing(roll, from, page);
  return true;
};
const rollStage = (it, page) => {
  const f = it.media.roll, ps = f.panels, n = ps.length, T = ps.reduce((a, b) => a + b, 0);
  const at = i => ps.slice(0, i).reduce((a, b) => a + b, 0);
  // a slice of the inside or outside page; the outside runs the other way up and samples a hair inside its edges,
  // so no neighbouring panel peeks along a fold
  const bg = (u, from, len) => {
    if (u === f.outside) { from += 2; len -= 4; }
    return `background:url(${u}) 0 ${(from / (T - len) * 100).toFixed(4)}% / 100% ${(T / len * 100).toFixed(4)}% no-repeat`;
  };
  const faces = i => `<div class="rl-face front" style="${bg(f.inside, at(i), ps[i])}"></div><div class="rl-face rear" style="${bg(f.outside, T - at(i) - ps[i], ps[i])}"></div>`;
  const pc = v => (v / T * 100).toFixed(4) + '%';
  // the inner panels nest, each hanging from the bottom of the one before
  let inner = '';
  for (let i = n - 1; i >= 2; i--) {
    const top = i === 2 ? `top:${pc(at(2))};height:${pc(ps[2])}` : `top:100%;height:${(ps[i] / ps[i - 1] * 100).toFixed(4)}%`;
    inner = `<div class="rl-flap rl-in" data-i="${i}" style="${top};transform:${rollTf(n, i, rollOpen(n, i, page))}">${faces(i)}${inner}</div>`;
  }
  const html = `<div class="lb-roll${page >= n ? ' is-back' : ''}" data-p="${page}" data-panels="${ps}" style="--ar:${f.ar};--pa:${(f.ar * T / ps[1]).toFixed(5)}" role="img" aria-label="${esc(it.title)}, folding piece">` +
    `<div class="rl-sheet" style="transform-origin:50% ${pc(at(1) + ps[1] / 2)}">` +
    `<div class="rl-base" style="top:${pc(at(1))};height:${pc(ps[1])};${bg(f.inside, at(1), ps[1])}"></div>` + inner +
    `<div class="rl-flap rl-cover" data-i="0" style="top:0;height:${pc(ps[0])};transform:${rollTf(n, 0, rollOpen(n, 0, page))}">${faces(0)}</div>` +
    `<div class="rl-back" style="top:${pc(at(1))};height:${pc(ps[1])};${bg(f.outside, T - at(2), ps[1])}"></div></div></div>`;
  requestAnimationFrame(() => document.querySelectorAll('.lb-roll').forEach(r => { r.style.transform = rollCam(r, +r.dataset.p); }));
  return html;
};

/* a piece of panels side by side (folds running down the sheet) that folds up in steps: each flap is a run of panels
   hinged on one edge to the panel or flap beside it, and may carry flaps of its own (a double parallel fold folds
   panels onto panels). `flaps` are listed in the order they open; each view lists which are shut and the stretch
   of the sheet that shows, which the camera zooms to. The last view turns it over to the mail panel. */
const PF_SWING = 760, PF_GAP = 520, PF_EASE = 'cubic-bezier(.45, .05, .25, 1)';
const pfConf = el => el._pf;
const pfTf = (fl, shut) => shut ? `translateZ(${fl.z}px) rotateY(${fl.deg || (fl.hinge === 'right' ? 180 : -180)}deg)` : 'translateZ(0) rotateY(0deg)';
const pfCam = (el, page = +el.dataset.p) => {
  const f = pfConf(el), T = f.size, stage = el.parentElement, W = el.offsetWidth, H = el.offsetHeight;
  if (!W || !H) return 'translate(-50%, -50%)';
  const back = page >= f.views.length, [a, b] = back ? f.views[0].span : f.views[page].span;
  const len = W * (b - a) / T;
  // the back panel turns a quarter, so it fits the lightbox on its side
  const k = back && f.backRotate % 180 ? Math.min(stage.clientWidth * .9 / H, stage.clientHeight * .9 / len)
    : Math.min(1, stage.clientWidth * .94 / len, stage.clientHeight * .94 / H);
  return `translate(-50%, -50%) scale(${k.toFixed(4)}) translateX(${(W / 2 - W * (a + b) / 2 / T).toFixed(1)}px)`;
};
addEventListener('resize', () => document.querySelectorAll('.lb-pf').forEach(el => { if (el._pf) el.style.transform = pfCam(el); }));
const pfShut = (f, page, id) => page >= f.views.length || f.views[page].shut.includes(id);
// a view can trim the sheet to a stretch of it at rest (the folded piece's edge, where a panel beneath peeks out)
const pfClip = el => {
  const f = pfConf(el), v = f.views[+el.dataset.p], c = v && v.clip;
  el.style.clipPath = c ? `inset(0 ${((f.size - c[1]) / f.size * 100).toFixed(3)}% 0 ${(c[0] / f.size * 100).toFixed(3)}%)` : '';
};
const pfPaint = el => {
  const f = pfConf(el), page = +el.dataset.p, back = page >= f.views.length;
  el.classList.toggle('is-back', back);
  f.flaps.forEach(fl => { el.querySelector(`[data-f="${fl.id}"]`).style.transform = pfTf(fl, pfShut(f, page, fl.id)); });
  el.querySelector('.pf-back').style.transform = back && f.backRotate ? `rotate(${f.backRotate}deg)` : '';
  el.style.transform = pfCam(el); pfClip(el);
};
const pfSwing = (el, from, to) => {
  const f = pfConf(el);
  let moving = f.flaps.filter(fl => pfShut(f, from, fl.id) !== pfShut(f, to, fl.id));
  if (moving.length && !pfShut(f, from, moving[0].id)) moving = moving.reverse();   // closing: last opened folds first
  // a flap that moves `with` another (a panel that has to stay put while the one it hangs from swings) shares its timing
  let delay = 0; const at = {}, ids = moving.map(fl => fl.id);
  moving.forEach(fl => { if (!(fl.with && ids.includes(fl.with))) { at[fl.id] = delay; delay += PF_GAP; } });
  moving.forEach(fl => {
    const node = el.querySelector(`[data-f="${fl.id}"]`), was = pfTf(fl, pfShut(f, from, fl.id)), now = pfTf(fl, pfShut(f, to, fl.id));
    const d = at[fl.with && ids.includes(fl.with) ? fl.with : fl.id];
    node.style.transform = now;
    node.animate([{ transform: was }, { transform: now }], { duration: PF_SWING, delay: d, easing: PF_EASE, fill: 'backwards' });
  });
  const total = moving.length ? delay - PF_GAP + PF_SWING : 0;
  const was = getComputedStyle(el).transform; el.dataset.p = to;
  const cam = pfCam(el); el.style.transform = cam;
  if (total && was && was !== 'none') el.animate([{ transform: was }, { transform: cam }], { duration: total, easing: PF_EASE });
  return total;
};
// turn the folded piece over on the fold axis, then turn the mail panel upright (and back, coming the other way)
const pfFlip = (el, page, then) => {
  const f = pfConf(el), sheet = el.querySelector('.pf-sheet'), bk = el.querySelector('.pf-back'), toBack = page >= f.views.length;
  const rot = f.backRotate ? `rotate(${f.backRotate}deg)` : '';
  const over = () => sheet.animate([{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(90deg)' }], { duration: 280, easing: 'ease-in' }).onfinish = () => {
    if (+el.dataset.p !== page) return;
    el.classList.toggle('is-back', toBack);
    sheet.animate([{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0deg)' }], { duration: 340, easing: 'ease-out' }).onfinish = () => {
      if (+el.dataset.p !== page) return;
      if (toBack && rot) {
        const was = getComputedStyle(el).transform, cam = pfCam(el);
        bk.style.transform = rot; el.style.transform = cam;
        bk.animate([{ transform: 'rotate(0deg)' }, { transform: rot }], { duration: 520, easing: PF_EASE });
        el.animate([{ transform: was }, { transform: cam }], { duration: 520, easing: PF_EASE });
      } else if (then) then();
    };
  };
  if (!toBack && rot) {
    bk.style.transform = '';
    const was = getComputedStyle(el).transform, cam = pfCam(el, 0); el.style.transform = cam;
    el.animate([{ transform: was }, { transform: cam }], { duration: 420, easing: 'ease-in-out' });
    bk.animate([{ transform: rot }, { transform: 'rotate(0deg)' }], { duration: 420, easing: 'ease-in-out' }).onfinish = () => { if (+el.dataset.p === page) over(); };
  } else over();
};
const pfGo = (el, page) => {
  const f = pfConf(el), from = +el.dataset.p, n = f.views.length;
  if (from === page) return true;
  el.getAnimations({ subtree: true }).forEach(x => x.cancel());
  clearTimeout(el._t); clearTimeout(el._ct); el.style.clipPath = '';
  // trim again once it has settled (if the view asks)
  if (page < n && f.views[page].clip) { const wait = () => { el._ct = setTimeout(() => { if (+el.dataset.p !== page) return; if (el.getAnimations({ subtree: true }).some(a => a.playState === 'running')) wait(); else pfClip(el); }, 200); }; wait(); }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.dataset.p = page; pfPaint(el); return true; }
  if (page >= n && from < n) {            // fold it all back up, then turn it over
    const t = pfSwing(el, from, 0);
    el.dataset.p = page;
    el._t = setTimeout(() => { if (+el.dataset.p === page) pfFlip(el, page); }, t);
  } else if (from >= n && page < n) {     // turn it back to the cover, then open it as far as asked
    el.dataset.p = page;
    pfFlip(el, page, () => pfSwing(el, 0, page));
  } else pfSwing(el, from, page);
  return true;
};
const pfStage = (it, page) => {
  const f = it.media.pf, T = f.size, ps = f.panels, at = i => ps.slice(0, i).reduce((a, b) => a + b, 0);
  const pc = v => (v / T * 100).toFixed(4) + '%';
  // a slice of the inside or outside (which runs the other way); the outside samples a hair inside its edges
  const bg = (u, from, len) => {
    if (u === f.outside) { from += 2; len -= 4; }
    return `background:url(${u}) ${(from / (T - len) * 100).toFixed(4)}% 0 / ${(T / len * 100).toFixed(4)}% 100% no-repeat`;
  };
  const span = fl => [at(Math.min(...fl.panels)), at(Math.max(...fl.panels) + 1)];
  const flap = fl => {
    const [a, b] = span(fl), par = fl.parent && f.flaps.find(x => x.id === fl.parent), [pa, pb] = par ? span(par) : [0, T];
    const kids = f.flaps.filter(x => x.parent === fl.id).map(flap).join('');
    const shade = fl.hinge === 'right' ? 'pf-r' : 'pf-l';
    return `<div class="pf-flap ${shade}" data-f="${fl.id}" style="left:${((a - pa) / (pb - pa) * 100).toFixed(4)}%;width:${((b - a) / (pb - pa) * 100).toFixed(4)}%;transform:${pfTf(fl, pfShut(f, page, fl.id))}">` +
      `<div class="pf-face front" style="${bg(f.inside, a, b - a)}"></div><div class="pf-face rear" style="${bg(f.outside, T - b, b - a)}"></div>${kids}</div>`;
  };
  const b0 = at(f.base), b1 = at(f.base + 1), back = page >= f.views.length;
  const html = `<div class="lb-pf${back ? ' is-back' : ''}" data-p="${page}" data-id="${it.id}" style="--ar:${f.ar};--tk:${(T / (b1 - b0)).toFixed(5)};--bar:${((b1 - b0) / T * f.ar).toFixed(5)}" role="img" aria-label="${esc(it.title)}, folding piece">` +
    `<div class="pf-sheet" style="transform-origin:${pc((b0 + b1) / 2)} 50%">` +
    `<div class="pf-base" style="left:${pc(b0)};width:${pc(b1 - b0)};${bg(f.inside, b0, b1 - b0)}"></div>` +
    f.flaps.filter(fl => !fl.parent).map(flap).join('') +
    `<div class="pf-back" style="left:${pc(b0)};width:${pc(b1 - b0)};${bg(f.outside, T - b1 + (f.backInset || 0), b1 - b0 - 2 * (f.backInset || 0))}${back && f.backRotate ? `;transform:rotate(${f.backRotate}deg)` : ''}"></div></div></div>`;
  requestAnimationFrame(() => document.querySelectorAll('.lb-pf').forEach(el => { if (!el._pf) el._pf = f; el.style.transform = pfCam(el); pfClip(el); }));
  return html;
};

/* a web piece's lightbox: its full home page (desktop or mobile) scrolling inside the stage, with the hero animation,
   background video and animated layers on top, as on the live site. Used by the gallery and the clubhouse. */
const shotOrder = () => matchMedia('(max-width: 760px)').matches ? ['mobile', 'desktop'] : ['desktop', 'mobile'];
const shotStage = (stage, it, v) => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const src = it.shots[v] || ph(v === 'mobile' ? 780 : 1440, v === 'mobile' ? 1690 : 900, it.color, it.title, v === 'mobile' ? 'Mobile view coming soon' : 'Desktop view');
  const a = it.shots[v] && it.anim && it.anim[v];
  const anim = a && !reduced
    ? `<video class="lb-anim" muted loop playsinline preload="none" aria-hidden="true" style="left:${a.x * 100}%;top:${a.y * 100}%;width:${a.w * 100}%${a.ar ? `;aspect-ratio:${a.ar}` : ''}">${vsrc(a.src || it.anim.src)}</video>`
    : '';
  // a background video fixed behind the page (as on the live site): it sits sticky inside the scroller, so it fills the frame,
  // stays put while the page scrolls over it, and stops where the page stops (never under the scrollbar)
  const bg = it.bgvid && it.shots[v] && it.bgvid[v];
  const bgEl = !bg ? '' : reduced
    ? `<img class="lb-bgvid" src="${bg}.jpg" alt="">`
    : `<video class="lb-bgvid" muted loop playsinline autoplay preload="auto" poster="${bg}.jpg" aria-hidden="true">${vsrc(bg)}</video>`;
  // animated layers over the page (cut-out pieces in % of the page): 'pump' loops, 'still' just sits on top,
  // and the 'seq' ones (fade / wipe / drop) play in order once their section scrolls into view
  const lays = it.shots[v] && it.layers && it.layers[v] || [];
  // a 'tile' layer is a seamless pattern (tw x th, in % of the page) that drifts down one tile per dur seconds;
  // a 'clip' box [x, y, w, h] keeps a layer inside it while it moves (it masks like the original's overflow:hidden)
  const pc = v => +v.toFixed(4);
  const layEl = lays.map(l => {
    if (l.tile) return `<div class="lb-tile" style="left:${l.x}%;top:${l.y}%;width:${l.w}%;height:${l.h}%"><i style="background-image:url(${l.tile});background-size:${pc(l.tw / l.w * 100)}% ${pc(l.th / (l.h + l.th) * 100)}%;top:-${pc(l.th / l.h * 100)}%;height:${pc((1 + l.th / l.h) * 100)}%;--ty:${pc(l.th / (l.h + l.th) * 100)}%;animation-duration:${l.dur}s"></i></div>`;
    const [x, y, w] = l.clip ? [(l.x - l.clip[0]) / l.clip[2] * 100, (l.y - l.clip[1]) / l.clip[3] * 100, l.w / l.clip[2] * 100].map(pc) : [l.x, l.y, l.w];
    const img = `<img class="lb-layer fx-${l.fx}" src="${l.src}" alt="" style="left:${x}%;top:${y}%;width:${w}%${l.seq != null ? `;--d:${l.d != null ? l.d : Math.floor(l.seq / 3) * 1.5 + [0, .55, .8][l.seq % 3]}s` : l.d != null ? `;--d:${l.d}s` : ''}${l.t != null ? `;--t:${l.t}s` : ''}"${l.seq != null ? ` data-seq="${l.g || 'a'}"` : ''} decoding="async">`;
    return l.clip ? `<div class="lb-clip" style="left:${l.clip[0]}%;top:${l.clip[1]}%;width:${l.clip[2]}%;height:${l.clip[3]}%">${img}</div>` : img;
  }).join('');
  stage.innerHTML = `<div class="lb-scroll lb-${v}${bg ? ' lb-fixbg' : ''}">${bgEl}<div class="lb-page${lays.length ? ' lb-layered' : ''}"><img src="${src}" alt="${esc(it.title)}, ${v} home page" decoding="async">${anim}${layEl}</div></div>`;
  // each group of 'seq' layers (data-seq names the group) plays once its first layer scrolls into view
  const seqs = [...stage.querySelectorAll('.lb-layer[data-seq]')];
  if (seqs.length) {
    const groups = {};
    seqs.forEach(el => (groups[el.dataset.seq] = groups[el.dataset.seq] || []).push(el));
    const go = g => groups[g].forEach(el => el.classList.add('go'));
    if (reduced) Object.keys(groups).forEach(go);
    else {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { go(e.target.dataset.seq); io.unobserve(e.target); } }),
        { root: stage.querySelector('.lb-scroll'), threshold: .6 });
      const watch = () => Object.values(groups).forEach(g => io.observe(g[0]));
      const pimg = stage.querySelector('.lb-page > img');   // wait for the page so each section sits at its real spot
      if (pimg.complete) watch(); else pimg.addEventListener('load', watch, { once: true });
    }
  }
  // the animation only downloads and plays once it scrolls near the view
  const vid = stage.querySelector('.lb-anim');
  if (vid) {
    const watch = () => new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { vid.preload = 'auto'; vid.play().catch(() => {}); } else vid.pause();
    }), { root: stage.querySelector('.lb-scroll'), rootMargin: '300px 0px' }).observe(vid);
    const img = stage.querySelector('.lb-page img');   // wait for the page image so the video sits at its real spot
    if (img.complete) watch(); else img.addEventListener('load', watch, { once: true });
  }
};

/* category icons (24-unit paths, details cut out with even-odd fill), used on the gallery cards and in every lightbox */
const CAT_ICONS = {
  web: 'M5.6 4.6h12.8A1.6 1.6 0 0 1 20 6.2v8.6a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 14.8V6.2a1.6 1.6 0 0 1 1.6-1.6zM5.7 6.3v8.4h12.6V6.3zM10.9 16.4h2.2v2.3h-2.2zM8.9 18.7h6.2a.6.6 0 0 1 .6.6v.5H8.3v-.5a.6.6 0 0 1 .6-.6z',
  brand: 'M9.3 4h5.4v3.2H9.3zM8.9 8.2h6.2l1.6 5.2L12 20.6l-4.7-7.2zM12 11.6a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zM11.55 14.1v5h.9v-5z',
  print: 'M4.6 6.6h14.8a.9.9 0 0 1 .9.9v9a.9.9 0 0 1-.9.9H4.6a.9.9 0 0 1-.9-.9v-9a.9.9 0 0 1 .9-.9zM4.9 7.9 12 13.1l7.1-5.2v1.7L12 14.8 4.9 9.6z',
  digital: 'M9.1 4.8h5.8a1.6 1.6 0 0 1 1.6 1.6v11.2a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6V6.4a1.6 1.6 0 0 1 1.6-1.6zM8.9 6.5v9.8h6.2V6.5zM12 17.1a.65.65 0 1 0 0 1.3.65.65 0 0 0 0-1.3zM11 9.6v3.6l2.8-1.8z',
  other: 'M12 3.8a5.4 5.4 0 0 0-3.2 9.75c.5.38.85.95.85 1.6v.75h4.7v-.75c0-.65.35-1.22.85-1.6A5.4 5.4 0 0 0 12 3.8zM9.45 9a2.95 2.95 0 0 1 2.55-2.5v1.3a1.7 1.7 0 0 0-1.3 1.2zM9.65 17.1h4.7v1.1h-4.7zm.6 1.7h3.5a1.75 1.75 0 0 1-3.5 0z'
};
/* the lightbox's description line: the category's icon (plain, on a circle in the category's color), then the text */
const lbMetaSet = (el, cat, text) => {
  const c = CATS.find(x => x.id === cat);
  const ic = c && CAT_ICONS[cat] ? `<span class="lb-cat" style="--hc:${PALETTE[c.color].hex}" title="${esc(c.label)}" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${CAT_ICONS[cat]}"/></svg></span>` : '';
  el.innerHTML = ic + `<span>${esc(text)}</span>`;
};

/* a piece's palette colors (a real piece can list several; the fortune teller finds it under each) */
const pieceColors = g => g.colors || [g.color];

/* the lightbox stage for one view of a gallery piece: its real video or image, or a placeholder */
const pieceStage = (it, page = 0) => {
  const n = it.views || 1, m = it.media;
  const vid = m && (m.videos ? m.videos[page] : m.video);
  if (vid) {
    const auto = matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : ' autoplay';
    return `<video class="lb-video" style="--ar:${(m.ars && m.ars[page]) || m.ar || 1}${m.ws ? `;max-width:min(100%,${m.ws[page] * 2}px)` : ''}"${m.sound ? '' : auto + ' muted'}${m.once ? '' : ' loop'} playsinline controls preload="auto" poster="${vid}.jpg" aria-label="${esc(it.title)}${n > 1 ? ', view ' + (page + 1) : ''}">${vsrc(vid)}</video>`;
  }
  // an email: the animated header stacked on the static body, scrolling as one piece at its real width
  if (m && m.email) {
    const auto = matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : ' autoplay';
    return `<div class="lb-scroll lb-email"><video${auto} muted loop playsinline preload="auto" poster="${m.email.header}.jpg" aria-label="${esc(it.title)}, animated header">${vsrc(m.email.header)}</video><img src="${m.email.body}" alt="${esc(it.title)}, email body" decoding="async"></div>`;
  }
  // a carousel ad: one wide strip of square cards that slides over one card per view
  if (m && m.carousel) return `<div class="lb-car" style="--n:${n}"><img src="${m.carousel}" style="--p:${page}" alt="${esc(it.title)}, all ${n} cards" decoding="async"></div>`;
  if (m && m.book) {
    bookPreload(it, page);
    const h = bookHalves(it, page);
    return `<div class="lb-book" data-p="${page}" style="--ar:${m.ar}" role="img" aria-label="${esc(it.title)}, booklet"><div class="bk-l" style="background:${h.L}"></div><div class="bk-r" style="background:${h.R}"></div></div>`;
  }
  if (m && m.roll) return rollStage(it, page);
  if (m && m.pf) return pfStage(it, page);
  if (m && m.fold && page < m.fold.views) return foldStage(it, page);
  // a full-length web page that scrolls inside the stage (case study sites in the fortune teller; a gallery site's desktop shot)
  if ((m && m.pages) || it.shots) return `<div class="lb-scroll lb-page"><img src="${m && m.pages ? m.pages[page] : it.shots.desktop}" alt="${esc(it.title)}${n > 1 ? ', page ' + (page + 1) : ''}" decoding="async"></div>`;
  if (m && m.images) return `<img src="${m.images[page - (m.fold ? m.fold.views : 0)]}" alt="${esc(it.title)}${n > 1 ? ', view ' + (page + 1) : ''}" decoding="async">`;
  const vertical = ['print', 'other'].includes(it.cat) && !/deck|website|site/i.test(it.title);
  const [w, h] = it.video ? [1600, 1000] : vertical ? [1600, 2000] : [2400, 1500];
  const sub = it.video ? '▶ Video loop goes here (MP4, muted)' : n > 1 ? `View ${page + 1} of ${n}` : 'Full view';
  return `<img src="${ph(w, h, it.color, it.title, sub)}" alt="${esc(it.title)}, ${n > 1 ? 'view ' + (page + 1) : 'full view'} (placeholder)">`;
};

/* the line under the title: category, tags, the dark side, and Morgan's role. Morgan designs and animates every
   gallery piece, so the role shows only on a piece that sets one (shared work, say). */
const pieceMeta = it => {
  const cat = (CATS.find(c => c.id === it.cat) || {}).label;
  const role = it.role ? 'My Role: ' + it.role : '';
  return [cat, it.meta, it.tone === 'neg' ? 'Negative' : '', role].filter(Boolean).join(' · ');
};

/* a piece with several views: star dots like the fun facts (the showing one turns into a star in the piece's
   colour), with arrows either side that step through the views and wrap round. Clicks are handled by the page
   (data-p = go to that view, data-step = one back or forward); pieceDotsMark moves the star without a re-render
   so it can spin in. */
const STAR_D = 'M12 0 C 12.8 8, 16 11.2, 24 12 C 16 12.8, 12.8 16, 12 24 C 11.2 16, 8 12.8, 0 12 C 8 11.2, 11.2 8, 12 0 Z';
const pieceDots = (it, page = 0) => {
  const n = it.views || 1;
  if (n < 2) return '';
  const c = it.color === 7 ? 'var(--yellow)' : PALETTE[it.color].hex;   // black would vanish on the dark lightbox
  const dots = Array.from({ length: n }, (_, i) => `<button class="lb-dot" data-p="${i}" aria-current="${i === page}" aria-label="View ${i + 1} of ${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle class="ring" cx="12" cy="12" r="7"/><path class="star" d="${STAR_D}"/></svg></button>`).join('');
  return `<div class="lb-dots" style="--c:${c}"><button class="lb-arrow prev" data-step="-1" aria-label="Previous view"><i></i></button>${dots}<button class="lb-arrow next" data-step="1" aria-label="Next view"><i></i></button></div>`;
};
const pieceDotsMark = (el, page) => el.querySelectorAll('.lb-dot').forEach((b, i) => b.setAttribute('aria-current', i === page));
