/* THE SECRET CLUBHOUSE: paper fortune teller.
   Pick a number n and it opens n times, alternating vertical and horizontal
   with a closed frame between each (3 = vertical, closed, horizontal, closed, vertical).
   Then pick one of the four colors showing: that announces the color, fires a "fortune:pick"
   event with the palette index, and opens a random gallery piece in that color in the lightbox
   (every piece in GALLERY is in the draw, light side and dark side). */
(() => {
  /* nav: same links as the main page, with the mobile menu and wavy underlines */
  const nav = document.querySelector('.nav'), menuBtn = nav.querySelector('.menu-btn');
  menuBtn.addEventListener('click', () => { const o = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
  nav.querySelectorAll('#navlinks a:not(.nav-home)').forEach(a => a.insertAdjacentHTML('beforeend',
    '<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 6 C 10 0, 18 12, 26 6 S 42 0, 50 6 S 66 12, 74 6 S 90 0, 98 6"/></svg>'));

  const ft = document.getElementById('ft');
  if (!ft) return;
  const frames = Object.fromEntries([...ft.querySelectorAll('.ft-frame')].map(f => [f.dataset.frame, f]));
  const step = document.getElementById('ftStep');
  const msg = document.getElementById('ftMsg');
  const again = document.getElementById('ftAgain'), btns = document.getElementById('ftBtns'), caseBtn = document.getElementById('ftCase');
  const UL = '<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 6 C 10 0, 18 12, 26 6 S 42 0, 50 6 S 66 12, 74 6 S 90 0, 98 6"/></svg>';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const OPEN_MS = 340, CLOSE_MS = 200;   // how long each frame holds
  let busy = false;

  // bigger, round tap targets behind each hand-drawn color dot
  frames.vertical.removeAttribute('hidden');
  frames.horizontal.removeAttribute('hidden');
  ft.querySelectorAll('.ft-c').forEach(g => {
    const b = g.querySelector('path').getBBox();
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('class', 'ft-hit');
    c.setAttribute('cx', b.x + b.width / 2); c.setAttribute('cy', b.y + b.height / 2);
    c.setAttribute('r', Math.max(24, Math.max(b.width, b.height) / 2 + 10));
    g.prepend(c);
  });

  const show = name => {
    Object.entries(frames).forEach(([k, f]) => { f.toggleAttribute("hidden", k !== name); });
    ft.classList.remove('flip'); void ft.offsetWidth; ft.classList.add('flip');
  };
  show('closed');
  const wait = ms => new Promise(r => setTimeout(r, ms));

  const pickNumber = async n => {
    if (busy) return;
    busy = true;
    ft.classList.add('busy'); ft.classList.remove('ready');
    msg.textContent = ''; btns.hidden = true;
    step.textContent = `${n}… counting it out.`;
    const seq = [];
    for (let i = 0; i < n; i++) { if (i) seq.push('closed'); seq.push(i % 2 ? 'horizontal' : 'vertical'); }
    if (reduced) show(seq[seq.length - 1]);
    else {
      await wait(120);
      for (const [i, f] of seq.entries()) { show(f); if (i < seq.length - 1) await wait(f === 'closed' ? CLOSE_MS : OPEN_MS); }
    }
    const end = frames[seq[seq.length - 1]];
    busy = false;
    ft.classList.remove('busy'); ft.classList.add('ready');
    step.textContent = 'Now pick a color.';
    btns.hidden = true;   // the buttons wait until a color is picked
    end.querySelector('.ft-c').focus({ preventScroll: true });
  };

  /* the lightbox: the same dialog and styles as the main page, showing one piece */
  const lb = document.getElementById('lightbox'), stage = document.getElementById('lbStage'), pagesEl = document.getElementById('lbPages');
  let lbReturn = null, cur = null, page = 0;
  /* n half-waves across the 100-unit underline box (amp 1 = wavy, 0 = straight), as on the home page */
  const waveN = (n, amp = 1) => {
    const L = 96 / n, f = v => v.toFixed(2), hi = f(6 - 6 * amp), lo = f(6 + 6 * amp);
    let d = `M2 6 C ${f(2 + L / 3)} ${hi}, ${f(2 + 2 * L / 3)} ${lo}, ${f(2 + L)} 6`;
    for (let k = 1; k < n; k++) d += ` S ${f(2 + k * L + 2 * L / 3)} ${k % 2 ? hi : lo}, ${f(2 + (k + 1) * L)} 6`;
    return d;
  };
  const FLAT = 'M2 6 C 10 6, 18 6, 26 6 S 42 6, 50 6 S 66 6, 74 6 S 90 6, 98 6', WAVE = 'M2 6 C 10 0, 18 12, 26 6 S 42 0, 50 6 S 66 12, 74 6 S 90 0, 98 6';
  // a web piece: Desktop / Mobile tabs (like the gallery's), the page scrolling in the stage with its animations
  const shotTabs = () => { const c = cur.color === 7 ? 'var(--yellow)' : PALETTE[cur.color].hex; pagesEl.innerHTML = shotOrder().map((x, i) => `<button class="lb-tab${i === page ? ' active' : ''}" data-p="${i}" aria-current="${i === page}" style="--c: ${c}">${x === 'mobile' ? 'Mobile' : 'Desktop'}<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="${i === page ? FLAT : WAVE}"/></svg></button>`).join(''); };
  const goView = p => { if (cur.shots) { page = p; shotStage(stage, cur, shotOrder()[p]); shotTabs(); return; } const n = cur.views || 1; page = (p + n) % n; if (!pieceStageGo(stage, cur, page)) stage.innerHTML = pieceStage(cur, page); pieceDotsMark(pagesEl, page); };
  pagesEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; goView(b.dataset.step ? page + +b.dataset.step : +b.dataset.p); });
  lb.addEventListener('keydown', e => { if (cur && (cur.views || 1) > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) goView(page + (e.key === 'ArrowRight' ? 1 : -1)); });
  const openPiece = it => {
    lbReturn = document.activeElement; cur = it; page = 0;
    if (it.shots) { shotStage(stage, it, shotOrder()[0]); shotTabs(); }
    else { stage.innerHTML = pieceStage(it); pagesEl.innerHTML = pieceDots(it); }
    document.getElementById('lbTitle').textContent = it.title;
    lbMetaSet(document.getElementById('lbMeta'), it.cat, pieceMeta(it));
    if (!lb.open) lb.showModal();
  };
  document.getElementById('lbClose').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-stage')) lb.close(); });
  lb.addEventListener('close', () => { stage.innerHTML = ''; lbReturn?.focus?.({ preventScroll: true }); });

  let last = null;
  const pickColor = i => {
    const p = PALETTE[i];
    // a random piece in that color, not the same one twice in a row when there is a choice
    // the green and teal swatches are both "Green": either one draws from everything tagged green (or teal)
    const match = i === 3 || i === 4 ? [3, 4] : [i];
    const pool = GALLERY.concat(CASE_FORTUNES).filter(g => pieceColors(g).some(c => match.includes(c)));
    const options = pool.length > 1 ? pool.filter(g => g !== last) : pool;
    const pick = options[Math.floor(Math.random() * options.length)];
    msg.innerHTML = `<span class="sw" style="--sw:${p.hex}"></span>${p.name} it is!`;
    ft.dispatchEvent(new CustomEvent('fortune:pick', { bubbles: true, detail: { color: i, name: p.name, hex: p.hex, piece: pick && pick.id } }));
    if (!pick) return;
    last = pick;
    // a color is picked: the step line goes quiet, the fortune's name reopens the piece (nav link style), and the
    // buttons below offer another go and, for a case study piece, the case study
    step.textContent = '';
    const c = i === 7 ? 'var(--ink)' : p.hex;
    msg.insertAdjacentHTML('beforeend', `<span class="ft-fortune"><span class="ft-yf">Your fortune:</span><button class="ft-name" type="button" style="--c:${c}">${esc(pick.title)}${UL.replace(/d="[^"]*"/, `d="${FLAT}"`)}</button></span>`);
    const nm = msg.querySelector('.ft-name'), np = nm.querySelector('path'), sq = on => np.setAttribute('d', waveN(Math.max(4, Math.round(nm.querySelector('.ul').getBoundingClientRect().width / 21)), on ? 1 : 0));   // the home page's wave spacing: about 21px per half-wave, so longer names get more waves
    nm.addEventListener('click', () => openPiece(pick));
    ['pointerenter', 'focus'].forEach(t => nm.addEventListener(t, () => sq(true)));
    ['pointerleave', 'blur'].forEach(t => nm.addEventListener(t, () => sq(false)));
    btns.hidden = false; caseBtn.hidden = !pick.cs;
    if (pick.cs) caseBtn.href = 'case.html?p=' + pick.cs;
    setTimeout(() => openPiece(pick), reduced ? 0 : 650);
  };

  const reset = () => {
    show('closed');
    ft.classList.remove('ready');
    msg.textContent = ''; btns.hidden = true;
    step.textContent = 'Pick a number to start.';
    frames.closed.querySelector('.ft-n').focus({ preventScroll: true });
  };

  const act = e => {
    const n = e.target.closest('.ft-n'), c = e.target.closest('.ft-c');
    if (n) pickNumber(+n.dataset.n);
    else if (c && !busy) pickColor(+c.dataset.color);
    else return false;
    return true;
  };
  ft.addEventListener('click', act);
  ft.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && act(e)) e.preventDefault();
  });
  again.addEventListener('click', reset);
})();
