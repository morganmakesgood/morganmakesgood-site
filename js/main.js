{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* MORGAN SPECIAL style options, for trying on the preview: add ?special=a, ?special=b or ?special=c to the address.
     Each card (and the title) gets .in as it scrolls into view, which starts that option's animation. */
  {
    const sp = document.getElementById('special'), fx = new URLSearchParams(location.search).get('special');
    if (sp && /^[abc]$/.test(fx || '')) {
      sp.dataset.fx = fx;
      const els = [sp.querySelector('.sp-title'), ...sp.querySelectorAll('.sp-list li')];
      if (reduced) els.forEach(el => el.classList.add('in'));
      else {
        const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .45 });
        els.forEach(el => io.observe(el));
      }
    }
  }
  const CAT_LABEL = Object.fromEntries(CATS.map(c => [c.id, c.label]));

  /* Toast */
  const toastEl = $('#toast');
  let toastT;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 3200); };

  /* NAV */
  const nav = $('.nav'), menuBtn = $('.menu-btn');
  menuBtn.addEventListener('click', () => { const o = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
  $$('#navlinks a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); menuBtn.focus(); } });

  /* Nav underlines: a wavy doodle on hover that straightens with a bounce on click.
     Drawn by script (amplitude 1 = wavy, 0 = straight) so it behaves the same in every browser. */
  const waveD = amp => {
    const u = y => (6 + y * amp).toFixed(2), dn = u(6), up = u(-6);
    return `M2 6 C 10 ${up}, 18 ${dn}, 26 6 S 42 ${up}, 50 6 S 66 ${dn}, 74 6 S 90 ${up}, 98 6`;
  };
  /* the same wave, with n half-waves across the 100-unit box (the nav uses 4) */
  const waveN = (n, amp = 1) => {
    const L = 96 / n, f = v => v.toFixed(2), hi = f(6 - 6 * amp), lo = f(6 + 6 * amp);
    let d = `M2 6 C ${f(2 + L / 3)} ${hi}, ${f(2 + 2 * L / 3)} ${lo}, ${f(2 + L)} 6`;
    for (let k = 1; k < n; k++) d += ` S ${f(2 + k * L + 2 * L / 3)} ${k % 2 ? hi : lo}, ${f(2 + (k + 1) * L)} 6`;
    return d;
  };
  const navLinks = $$('#navlinks a:not(.nav-home)');
  navLinks.forEach(a => a.insertAdjacentHTML('beforeend', `<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="${waveD(1)}"/></svg>`));
  const straighten = path => {
    if (reduced) { path.setAttribute('d', waveD(0)); return; }
    const t0 = performance.now(), dur = 650;
    const frame = now => {
      const t = Math.min(1, (now - t0) / dur);
      /* damped spring from 1 to 0: overshoots to the other side, then settles */
      const amp = Math.exp(-5 * t) * Math.cos(t * Math.PI * 2.5);
      path.setAttribute('d', waveD(t < 1 ? amp : 0));
      if (t < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  /* Once the visitor scrolls away from the section a nav link jumped to, its underline goes */
  let navWatch = null;
  const clearLink = a => { a.classList.remove('active'); a.querySelector('path').setAttribute('d', waveD(1)); };
  const watchSection = a => {
    navWatch?.disconnect();
    if (a.dataset.todo) { setTimeout(() => clearLink(a), 1600); return; }   // nothing to jump to yet
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    let seen = false;
    /* "in view" = the section crosses the middle band of the screen */
    navWatch = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) seen = true;
      else if (seen) { clearLink(a); navWatch.disconnect(); }
    }, { rootMargin: '-35% 0px -35% 0px' });
    navWatch.observe(target);
  };
  navLinks.forEach(a => a.addEventListener('click', () => {
    navLinks.forEach(o => { if (o !== a) { o.classList.remove('active'); o.querySelector('path').setAttribute('d', waveD(1)); } });
    a.classList.add('active');
    straighten(a.querySelector('path'));
    watchSection(a);
  }));

  /* Links that point at things not built yet */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-todo]');
    if (t) { e.preventDefault(); toast('Coming soon: ' + t.dataset.todo); }
  });

  /* Doodles draw in as their section scrolls into view */
  const drawObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('on'); drawObs.unobserve(en.target); } }), { threshold: .25 });
  $$('.hero').forEach(el => drawObs.observe(el));
  $$('.doodle path').forEach(p => p.setAttribute('pathLength', '1'));

  /* HERO word cycle, each word with its own "GOOD!" sticker */
  const cyc = $('#cycle'), good = $('#good');
  const ring = (cx, cy, rx, ry, n, wob, spikes) => {
    const pts = [];
    const N = spikes ? n * 2 : 160;
    for (let i = 0; i < N; i++) {
      const t = i / N * Math.PI * 2;
      const k = spikes ? (i % 2 ? wob : 1) : 1 + wob * Math.sin(n * t);
      pts.push(`${(cx + Math.cos(t) * rx * k).toFixed(1)},${(cy + Math.sin(t) * ry * k).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}"/>`;
  };
  const label = (x, y, size, ink) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="salo-variable, Anton, Impact, sans-serif" font-size="${size}" fill="${ink}">GOOD!</text>`;
  const STICKERS = [
    { w: 1.2, r: '-10deg', vb: '0 0 200 124', fill: 'var(--yellow)', ink: '#1C1C1C', shape: ring(100, 62, 98, 60, 26, .84, true), size: 40 },  // oval starburst
    { w: .82, r: '9deg', vb: '0 0 140 140', fill: 'var(--green)', ink: '#1C1C1C', shape: '<circle cx="70" cy="70" r="68"/>', size: 36 },       // circle
    { w: 1.15, r: '-6deg', vb: '0 0 200 124', fill: 'var(--orange)', ink: '#1C1C1C', shape: ring(100, 62, 92, 56, 14, .06), size: 40 },        // wavy oval
    { w: .86, r: '12deg', vb: '0 0 140 140', fill: 'var(--purple)', ink: '#1C1C1C', shape: ring(70, 70, 64, 64, 12, .07), size: 34 },          // wavy circle
    { w: 1.05, r: '-4deg', vb: '0 0 190 100', fill: 'var(--sky)', ink: '#1C1C1C', shape: '<rect x="2" y="2" width="186" height="96" rx="22"/>', size: 42 } // rounded tag
  ];
  // stickers 6-10 swap to a second colour for each shape
  const ALT = [
    { fill: 'var(--sky)', ink: '#1C1C1C' },     // oval starburst
    { fill: 'var(--orange)', ink: '#1C1C1C' },  // circle
    { fill: 'var(--purple)', ink: '#1C1C1C' },  // wavy oval
    { fill: 'var(--yellow)', ink: '#1C1C1C' },  // wavy circle
    { fill: 'var(--green)', ink: '#1C1C1C' }    // rounded tag
  ];
  // the first sticker sits 70% along the word; each word after that pops a sticker up somewhere
  // around the edges of the hero (headline + fun fact). After ten they all pop off and it starts over.
  const PILE = 10, heroIn = $('.hero-in'), mega = $('#hero-title');
  const field = document.createElement('div');
  field.className = 'good-field'; field.setAttribute('aria-hidden', 'true');
  heroIn.append(field);
  // the field spans the full viewport width (wider on phones), as tall as the hero block, and uses the headline's size for em
  const syncField = () => {
    field.style.fontSize = getComputedStyle(mega).fontSize;
    // phones: 120% of the screen, so some stickers get cropped by the left and right edges
    const vw = document.documentElement.clientWidth, extra = innerWidth < 700 ? vw * .1 : 0;
    field.style.left = (-heroIn.getBoundingClientRect().left - extra) + 'px';
    field.style.width = (vw + extra * 2) + 'px';
  };
  syncField(); new ResizeObserver(syncField).observe(mega);
  window.addEventListener('resize', syncField);
  const makeSticker = (i, scale, alt) => {
    const k = i % STICKERS.length, st = alt ? { ...STICKERS[k], ...ALT[k] } : STICKERS[k], [, , w, h] = st.vb.split(' ').map(Number);
    const el = document.createElement('span');
    el.className = 'stk';
    el.style.width = (st.w * scale) + 'em';
    el.style.setProperty('--r', (parseFloat(st.r) + (Math.random() - .5) * 14).toFixed(1) + 'deg');
    // the shape is filled with the gold holo: a layer masked to the shape sits under the svg, which only draws the label
    const mask = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='${st.vb}'>${st.shape}</svg>`)}")`;
    el.innerHTML = `<span class="stk-holo"></span><svg viewBox="${st.vb}" fill="none">${st.shape}${label(w / 2, h / 2 + 2, st.size, st.ink)}</svg>`;
    el.firstChild.style.webkitMaskImage = el.firstChild.style.maskImage = mask;
    return [el, st.w * scale * parseFloat(field.style.fontSize), st.w * scale * parseFloat(field.style.fontSize) * h / w];
  };
  const rel = el => { const r = el.getBoundingClientRect(), o = field.getBoundingClientRect(); return { l: r.left - o.left, t: r.top - o.top, r: r.right - o.left, b: r.bottom - o.top }; };
  // just the visible content of an element (the hello line and the dots row are full-width blocks)
  const inked = el => { const g = document.createRange(); g.selectNodeContents(el); return rel(g); };
  // a random spot on the outline of the field, fully on screen, clear of "Hello, I'm Morgan",
  // the fun fact dots and the stickers already there
  const edgeSpot = (sw, sh) => {
    const fr = field.getBoundingClientRect(), W = fr.width, H = fr.height;
    const keepOut = [$('.hello'), $('#ffDots')].filter(Boolean).map(inked);
    const taken = [...field.children].map(el => { const q = rel(el); return [(q.l + q.r) / 2, (q.t + q.b) / 2]; });
    const gap = Math.max(sw, sh) * .9, hx = sw / 2 + 8, hy = sh / 2;
    let best, bestD = -1;
    for (let t = 0; t < 40; t++) {
      const along = Math.random() * 2 * (W + H);
      let x, y;
      if (along < W) { x = along; y = 0; }
      else if (along < W + H) { x = W; y = along - W; }
      else if (along < 2 * W + H) { x = 2 * W + H - along; y = H; }
      else { x = 0; y = 2 * (W + H) - along; }
      x = Math.min(Math.max(x, hx), W - hx);
      if (keepOut.some(k => x + sw / 2 > k.l - 6 && x - sw / 2 < k.r + 6 && y + hy > k.t - 6 && y - hy < k.b + 6)) continue;
      const d = taken.length ? Math.min(...taken.map(([tx, ty]) => Math.hypot(tx - x, ty - y))) : Infinity;
      if (d > gap) return [x, y];
      if (d > bestD) { bestD = d; best = [x, y]; }
    }
    return best;
  };
  let placed = 0;
  const addSticker = i => {
    const [el, sw, sh] = makeSticker(i, placed ? .68 : .85, placed >= STICKERS.length);
    const W = field.clientWidth, H = field.clientHeight;
    let x, y;
    if (!placed) {
      // first one: 70% along the word, hanging below it, then it stays put
      const b = rel(cyc.parentElement), c = rel(cyc);
      x = c.l + (c.r - c.l) * .7;
      y = b.b;
      if (innerWidth < 700) {
        // phones: hang it from the word's baseline, which a font's line box doesn't always match
        const mark = document.createElement('span');
        mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
        cyc.append(mark); y = rel(mark).t; mark.remove();
      }
      el.style.setProperty('--ty', '-30%');
    } else {
      const spot = edgeSpot(sw, sh);
      if (!spot) return;
      [x, y] = spot;
    }
    el.style.left = (x / W * 100).toFixed(2) + '%'; el.style.top = (y / H * 100).toFixed(2) + '%';
    field.append(el);
    placed++;
  };
  let ci = 0;
  cyc.textContent = CYCLE_WORDS[0];
  // the first sticker waits for the fonts and the headline sizing, so it lands in the right spot
  (document.fonts?.ready || Promise.resolve()).then(() => setTimeout(() => { if (!placed) addSticker(0); }, 50));
  if (!reduced) {
    // the word's box eases to the next word's width, so the centred "I make" glides instead of jumping
    const wordEm = w => {
      const pr = cyc.cloneNode(); pr.removeAttribute('id');
      pr.className = 'cycle'; pr.style.cssText = 'position:absolute;visibility:hidden;width:auto;transition:none';
      pr.textContent = w; cyc.parentElement.append(pr);
      const em = pr.getBoundingClientRect().width / parseFloat(getComputedStyle(cyc).fontSize);
      pr.remove(); return em;
    };
    setInterval(() => {
      if (!cyc.style.width) { cyc.style.width = wordEm(cyc.textContent) + 'em'; cyc.offsetWidth; }
      cyc.style.width = wordEm(CYCLE_WORDS[(ci + 1) % CYCLE_WORDS.length]) + 'em';
      cyc.classList.add('out');
      const full = placed >= PILE, all = [...field.children];
      if (full) { all.reverse().forEach((el, k) => el.style.setProperty('--d', (k * .04) + 's')); heroIn.classList.add('clear'); }
      setTimeout(() => {
        if (full) { field.replaceChildren(); heroIn.classList.remove('clear'); placed = 0; }
        ci = (ci + 1) % CYCLE_WORDS.length;
        cyc.textContent = CYCLE_WORDS[ci];
        cyc.classList.remove('out');
        setTimeout(() => addSticker(ci), 220);
      }, full ? 750 : 350);
    }, 2800);
  }

  /* FUN FACTS: five facts cycling; the number shows which one, and tapping it moves on */
  const ffText = $('#ffText'), ffNum = $('#ffNum'), ffWrap = $('.ff-wrap'), ffDots = $('#ffDots');
  const FF_COLORS = ['var(--red)', 'var(--orange)', 'var(--green)', 'var(--sky)', 'var(--purple)'];
  const STAR = 'M12 0 C 12.8 8, 16 11.2, 24 12 C 16 12.8, 12.8 16, 12 24 C 11.2 16, 8 12.8, 0 12 C 8 11.2, 11.2 8, 12 0 Z';
  ffDots.innerHTML = FUN_FACTS.map((_, i) => `<button aria-label="Fun fact ${i + 1} of ${FUN_FACTS.length}" style="--c:${FF_COLORS[i % FF_COLORS.length]}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle class="ring" cx="12" cy="12" r="7"/><path class="star" d="${STAR}"/></svg></button>`).join('');
  const ffBtns = $$('button', ffDots);
  let ffI = -1, ffTimer = null, ffHold = false;
  const showFact = i => {
    if (i === ffI) return;
    ffI = i;
    ffBtns.forEach((b, k) => b.setAttribute('aria-current', k === i));
    ffText.classList.add('swap'); ffNum.classList.add('swap');
    setTimeout(() => {
      ffText.textContent = FUN_FACTS[i]; ffNum.textContent = String(i + 1).padStart(2, '0');
      ffText.classList.remove('swap'); ffNum.classList.remove('swap');
    }, ffText.textContent ? 300 : 0);
  };
  const ffRun = () => { clearInterval(ffTimer); if (!reduced) ffTimer = setInterval(() => { if (!ffHold) showFact((ffI + 1) % FUN_FACTS.length); }, 6000); };
  ffBtns.forEach((b, i) => b.addEventListener('click', () => { showFact(i); ffRun(); }));
  ffWrap.addEventListener('focusin', () => { ffHold = true; });
  ffWrap.addEventListener('focusout', () => { ffHold = false; });
  ffWrap.addEventListener('mouseenter', () => { ffHold = true; });
  ffWrap.addEventListener('mouseleave', () => { ffHold = false; });
  /* keep the card one steady height: as tall as the longest fact at the current width */
  const ffFit = () => {
    const probe = ffText.cloneNode(); probe.removeAttribute('id'); probe.removeAttribute('aria-live');
    probe.style.cssText = 'position:absolute;visibility:hidden;min-height:0;width:' + ffText.clientWidth + 'px';
    ffText.parentElement.appendChild(probe);
    let h = 0;
    FUN_FACTS.forEach(f => { probe.textContent = f; h = Math.max(h, probe.offsetHeight); });
    probe.remove();
    ffText.style.minHeight = h + 'px';
  };
  new ResizeObserver(ffFit).observe(ffWrap);
  document.fonts?.ready.then(ffFit);

  /* HERO headline: one line on wider screens, sized so the longest word (plus its sticker) fits */
  const heroH = $('#hero-title');
  /* "Hello, I'm Morgan" sits with its baseline a little below the top of the capitals in "I MAKE",
     measured from whichever font loaded, so the overlap is the same in Salo and the stand-in */
  const hello = $('.hello');
  // the script line's baseline sits 20% of its own size above the cap tops of the big line under it
  const tuck = (script, big) => {
    if (!script || !big) return;
    script.style.marginBottom = '';
    const cs = getComputedStyle(big), fs = parseFloat(cs.fontSize), ctx = document.createElement('canvas').getContext('2d');
    ctx.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    const mt = ctx.measureText('IMAKE');
    const lh = parseFloat(cs.lineHeight), fa = mt.fontBoundingBoxAscent, fd = mt.fontBoundingBoxDescent;
    const capTop = big.getBoundingClientRect().top + (lh - fa - fd) / 2 + fa - mt.actualBoundingBoxAscent;
    const mark = document.createElement('span');
    mark.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    script.prepend(mark);
    const base = mark.getBoundingClientRect().top; mark.remove();
    const target = capTop + parseFloat(getComputedStyle(script).fontSize) * -.35;
    script.style.marginBottom = (parseFloat(getComputedStyle(script).marginBottom) - (target - base)) + 'px';
  };
  // "Selected / Good work" copies the hero: same headline size, line gap and script tuck
  const featBig = $('.feat-big'), featSel = $('.feat-sel');
  const tuckHello = () => {
    tuck(hello, heroH);
    if (featBig) {
      featBig.style.fontSize = heroH.style.fontSize;
      const l2 = featBig.querySelectorAll('.line')[1], h2 = heroH.querySelectorAll('.line')[1];
      if (l2) l2.style.marginTop = h2.style.marginTop;
      tuck(featSel, featBig);
    }
  };
  const heroFit = () => {
    heroH.style.fontSize = '';
    const narrow = innerWidth < 700;   // phones: the longest word on its own line fills the container
    const W = heroH.clientWidth, cur = parseFloat(getComputedStyle(heroH).fontSize);
    const probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0';
    heroH.appendChild(probe);
    let m = 0;
    CYCLE_WORDS.forEach(w => { probe.textContent = (narrow ? '' : 'I make ') + w; m = Math.max(m, probe.offsetWidth); });
    probe.remove();
    const fs = (W / (m / cur)) * .995;
    heroH.style.fontSize = fs + 'px';
    // phones: halve the gap between the two lines, measured from the loaded font's cap height
    const second = heroH.querySelectorAll('.line')[1];
    second.style.marginTop = '';
    if (narrow) {
      const cs = getComputedStyle(heroH), ctx = document.createElement('canvas').getContext('2d');
      ctx.font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
      const cap = ctx.measureText('IMAKEWEBSITES').actualBoundingBoxAscent;
      const gap = parseFloat(cs.lineHeight) - cap;
      if (gap > 0) second.style.marginTop = (-gap / 2) + 'px';
    }
    tuckHello();
  };
  let hfW = 0;
  addEventListener("resize", () => { if (innerWidth !== hfW) { hfW = innerWidth; heroFit(); } });
  heroFit();
  document.fonts?.ready.then(heroFit);
  showFact(0); ffRun();

  /* INTRO: the mission statement rises in one line at a time when it scrolls into view */
  const mission = $('.mission');
  const missionText = mission.textContent.trim();
  // "WOW" keeps the gold holo fill: one span, moved into each rebuilt line so the gold painter keeps its reference
  const wowEl = $('.gold', mission);
  const splitMission = () => {
    const words = missionText.split(/\s+/);
    mission.innerHTML = words.map(w => `<span class="w">${esc(w)}</span>`).join(' ');
    const lines = [];
    let top = null;
    $$('.w', mission).forEach(s => { if (s.offsetTop !== top) { top = s.offsetTop; lines.push([]); } lines[lines.length - 1].push(s.textContent); });
    mission.innerHTML = lines.map((l, i) => `<span class="ln"><span class="ln-i" style="--i:${i}">${esc(l.join(' ')).replace('“WOW”', wowEl ? '<i data-wow></i>' : '“WOW”')}</span></span>`).join('');
    if (wowEl) $('[data-wow]', mission).replaceWith(wowEl);
  };
  splitMission();
  document.fonts?.ready.then(splitMission);
  let msW = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== msW) { msW = innerWidth; splitMission(); } });
  const missionObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { mission.classList.add('in'); missionObs.disconnect(); } }), { threshold: .25 });
  missionObs.observe(mission);

  /* GOLD HOLO painter, shared by the sample block and the gold text */
  // x, y, radius x, radius y (share of the box), color, opacity, blend
  const BLOBS = [
    [.26, .32, .30, .38, '#FFF0B8', 1, 'source-over'], [.70, .64, .36, .30, '#5C2C10', 1, 'source-over'],
    [.82, .30, .25, .33, '#B5612A', 1, 'source-over'], [.40, .72, .28, .22, '#E7C15A', 1, 'source-over'],
    [.56, .46, .22, .28, '#8A4520', .9, 'source-over'], [.14, .58, .20, .17, '#F6DC8C', 1, 'source-over'],
    [.62, .26, .28, .33, '#CFE39A', .7, 'source-over'], [.30, .58, .25, .30, '#7F9E54', .7, 'source-over'],
    [.78, .80, .22, .20, '#B6D07C', .7, 'source-over'], [.18, .22, .20, .25, '#9DB86A', .7, 'source-over'],
    [.44, .38, .20, .25, '#FFFBE6', .9, 'soft-light'], [.66, .56, .17, .20, '#FFF6D2', .8, 'soft-light'],
    [.30, .66, .22, .18, '#F0FAD2', .7, 'soft-light'],
    [.52, .18, .22, .28, '#5A2A0C', .5, 'multiply'], [.22, .84, .28, .22, '#6A340F', .5, 'multiply'],
    [.88, .52, .20, .26, '#5A3A10', .45, 'multiply']
  ].map((b, i) => ({ b, ax: .07 + (i * 37 % 7) / 100, ay: .05 + (i * 53 % 6) / 100, per: 18 + (i * 29 % 17), ph: i * 1.7 }));
  const hex = (c, a) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
  const paintHolo = (ctx, W, H, t) => {
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    const g = ctx.createRadialGradient(W * .3, H * .4, 0, W * .3, H * .4, W * 1.1);
    g.addColorStop(0, '#D9B34A'); g.addColorStop(.45, '#A9802A'); g.addColorStop(1, '#6E3F18');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    BLOBS.forEach(({ b: [x, y, rx, ry, col, a, mode], ax, ay, per, ph }) => {
      const k = t / per * Math.PI * 2 + ph;
      const cx = (x + ax * Math.sin(k)) * W, cy = (y + ay * Math.cos(k * .8)) * H;
      const s = 1 + .12 * Math.sin(k * 1.3);
      ctx.globalCompositeOperation = mode;
      ctx.save(); ctx.translate(cx, cy); ctx.scale(rx * W * s, ry * H * s);
      const r = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      r.addColorStop(0, hex(col, a)); r.addColorStop(1, hex(col, 0));
      ctx.fillStyle = r; ctx.fillRect(-1, -1, 2, 2); ctx.restore();
    });
    ctx.globalCompositeOperation = 'source-over';
  };

  /* GOLD HOLO FILL WITH GRAIN: the drifting blobs are painted onto a small canvas
     (one canvas pixel per CELL screen pixels), scaled up smoothly, with a noise layer on top */
  const holo = $('.holo');
  if (holo) {
    const CELL = 6;
    const cv = document.createElement('canvas');
    holo.appendChild(cv); holo.classList.add('px');
    // grain tile: random gray speckle, made once and used as a CSS background
    const gc = document.createElement('canvas'); gc.width = gc.height = 160;
    const gx = gc.getContext('2d'), gd = gx.createImageData(160, 160);
    for (let i = 0; i < gd.data.length; i += 4) { const v = Math.random() * 255 | 0; gd.data[i] = gd.data[i + 1] = gd.data[i + 2] = v; gd.data[i + 3] = 255; }
    gx.putImageData(gd, 0, 0); holo.style.setProperty('--grain', `url(${gc.toDataURL()})`);
    const ctx = cv.getContext('2d');
    let W = 0, H = 0;
    const draw = t => paintHolo(ctx, W, H, t);
    const size = () => { W = Math.max(8, Math.round(holo.clientWidth / CELL)); H = Math.max(6, Math.round(holo.clientHeight / CELL)); cv.width = W; cv.height = H; };
    size(); new ResizeObserver(() => { size(); if (reduced || !hRun) draw(hT); }).observe(holo);
    let hT = 8, hRun = false, hLast = 0;
    const tick = now => {
      if (!hRun) return;
      if (now - hLast > 33) { hT += Math.min(now - hLast, 100) / 1000; hLast = now; draw(hT); }
      requestAnimationFrame(tick);
    };
    draw(hT);
    if (!reduced) new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting && !hRun) { hRun = true; hLast = performance.now(); requestAnimationFrame(tick); }
      else if (!en.isIntersecting) hRun = false;
    })).observe(holo);
  }

  /* FEATURED WORK. A case study with a `peg` gets its pegboard (see PEGBOARDS in data.js); the rest keep a placeholder.
     Earlier look: a round logomark (f.logo on f.logoBg) sat on the seam beside the title. */
  const N = v => +v.toFixed(2);
  const pos = (o, z) => `--x:${N(o.x)};--y:${N(o.y)};--w:${N(o.w)};--h:${N(o.h)};--r:${o.r || 0}deg${z ? ';z-index:' + z : ''}`;
  const pegboard = (b, color) => {
    // videos load only once the board is on screen (preload none; the observer below plays and pauses them)
    const media = o => o.video
      ? `<video muted loop playsinline preload="none" poster="${o.video}.jpg"><source src="${o.video}.webm" type="video/webm"><source src="${o.video}.mp4" type="video/mp4"></video>`
      : `<img src="${o.src}" alt="" loading="lazy" decoding="async">`;
    const items = b.items.map(o => {
      if (o.t === 'tab') return `<span class="pg-tab" style="${pos(o)}">${media(o)}</span>`;
      if (o.t === 'phone') return `<span class="pg-phone" style="${pos(o)}">${media(o)}</span>`;
      if (o.t === 'strip') return `<span class="pg-strip" style="${pos(o)}">${media(o)}</span>`;
      if (o.t === 'icons') return `<span class="pg-icons" style="${pos(o)};background:${o.bg}">${o.icons.map(([src, h]) => `<img src="${src}" alt="" style="--ih:${h}" loading="lazy">`).join('')}</span>`;
      if (o.t === 'dropdown') return `<span class="pg-dd" style="${pos(o)}"><img src="${o.src}" alt="" loading="lazy" decoding="async"><img class="exp" src="${o.open}" alt="" loading="lazy" decoding="async"></span>`;
      if (o.t === 'mailer') return `<span class="pg-mailer" style="${pos(o)};--d:${o.delay || 0}s"><img src="${o.inside}" alt="" loading="lazy" decoding="async"><img class="cover" src="${o.cover}" alt="" loading="lazy" decoding="async"></span>`;
      if (o.t === 'polaroid') {
        // the pin it hangs from (the nearest pin holder), in the photo's own unrotated frame: it swings about that point
        const top = [o.x + o.w / 2, o.y], d = c => Math.hypot(c[0] - top[0], c[1] - top[1]);
        const [px, py] = b.holders.filter(h => h.s === 'pin').map(h => [h.x + h.w / 2, h.y + h.h / 2]).reduce((a, c) => d(c) < d(a) ? c : a, top);
        const t = -(o.r || 0) * Math.PI / 180, dx = px - o.x, dy = py - o.y;
        return `<span class="pg-pola" style="${pos(o)};--px:${N(dx * Math.cos(t) - dy * Math.sin(t))};--py:${N(dx * Math.sin(t) + dy * Math.cos(t))}"><img src="${o.src}" alt="" loading="lazy" decoding="async"></span>`;
      }
      if (o.t === 'sticker') return `<span class="pg-sticker" style="${pos(o)}"><img src="${o.src}" alt="" loading="lazy" decoding="async"></span>`;
      if (o.t === 'marquee') return `<span class="pg-marq" style="${pos(o)};background:${o.bg};--ih:${o.ih}">${o.rows.map(([src, w, top], i) =>
        `<span class="row${i % 2 ? ' rev' : ''}" style="--rw:${N(w)};--top:${top};--dur:${N(w / 17)}s"><img src="${src}" alt="" loading="lazy"><img src="${src}" alt="" loading="lazy"></span>`).join('')}</span>`;
      if (o.t === 'note') return `<span class="pg-note" style="${pos(o)}">${o.lines.map(esc).join('<br>')}</span>`;
      return `<span class="pg-ad" style="${pos(o)}"><img src="${o.src}" alt="" loading="lazy" decoding="async"></span>`;
    }).join('');
    const holders = b.holders.map(o => o.s === 'phone'
      ? `<span class="pg-h pg-phone-back" style="${pos(o)}"><i></i></span><span class="pg-h pg-phone-front" style="${pos(o)}"><i></i></span>`
      : `<span class="pg-h pg-${o.s}${o.flip ? ' flip-' + o.flip : ''}" style="${pos(o)}"><i></i></span>`).join('');
    const tags = b.tags.map(([t, x, y, r]) => `<span class="pg-tag" style="--x:${x};--y:${y};--r:${r}deg">${esc(t)}</span>`).join('');
    return `<div class="peg" style="--pc:${color}" aria-hidden="true"><div class="peg-board">${items}${holders}${tags}</div></div>`;
  };
  $('#featGrid').innerHTML = FEATURED.map(f => `
    <a class="feat" href="#work" data-todo="the ${esc(f.title)} case study page">
      <div class="pic${f.peg ? ' has-peg' : ''}">${f.peg && PEGBOARDS[f.peg] ? pegboard(PEGBOARDS[f.peg], PALETTE[f.color].hex) : `<img src="${ph(1600, 1200, f.color, f.title, 'Case study teaser image')}" alt="${esc(f.title)} (placeholder)" loading="lazy">`}</div>
      <div class="feat-text">
        <div class="feat-top"><h3>${esc(f.title)}</h3></div>
        ${f.body.map(t => `<p>${esc(t)}</p>`).join('')}
        <ul class="tags">${f.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <span class="go" style="--c:${PALETTE[f.color].hex}">See The Case <span class="nw">Study<span class="go-arr gold" aria-hidden="true">→</span></span><svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="${waveD(1)}"/></svg></span>
      </div>
    </a>`).join('');

  /* pegboards only animate while on screen: mailer covers, videos, and (on touch screens) the dropdown card,
     which opens and closes on a timer there since there is no hover */
  const touchOnly = matchMedia('(hover: none)');
  $$('.peg').forEach(el => {
    const vids = $$('video', el), dds = $$('.pg-dd', el);
    let timer = 0;
    new IntersectionObserver(es => es.forEach(en => {
      el.classList.toggle('in', en.isIntersecting);
      if (en.isIntersecting) {
        if (!reduced) vids.forEach(v => v.play().catch(() => {}));
        if (dds.length && touchOnly.matches && !timer) timer = setInterval(() => dds.forEach(d => d.classList.toggle('open')), 2600);
      } else {
        vids.forEach(v => v.pause());
        clearInterval(timer); timer = 0;
      }
    }), { rootMargin: '200px 0px' }).observe(el);
  });

  /* GOLD TEXT: the same holo, painted small and clipped to the letters of every .gold element
     (background-clip: text), with a faint grain on top. Repainted ~15 times a second while on screen. */
  const golds = $$('.gold, .gold-fill');
  if (golds.length) {
    const tile = document.createElement('canvas'); tile.width = tile.height = 160;
    const tx = tile.getContext('2d'), td = tx.createImageData(160, 160);
    for (let i = 0; i < td.data.length; i += 4) { const v = Math.random() * 255 | 0; td.data[i] = td.data[i + 1] = td.data[i + 2] = v; td.data[i + 3] = 46; }
    tx.putImageData(td, 0, 0);
    const grainURL = `url(${tile.toDataURL()})`;
    document.documentElement.style.setProperty('--gold-grain', grainURL);   // set once; only the small fill changes per frame
    const darkMQ = matchMedia('(prefers-color-scheme: dark)');
    const isDark = () => (document.documentElement.dataset.theme || (darkMQ.matches ? 'dark' : 'light')) === 'dark';
    const repaints = [];
    const repaintAll = () => repaints.forEach(f => f());
    new MutationObserver(repaintAll).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    darkMQ.addEventListener('change', repaintAll);
    golds.forEach((el, n) => {
      const cv = document.createElement('canvas'), cx = cv.getContext('2d');
      let t = 8 + n * 5, live = false, last = 0;
      const paint = () => {
        const W = Math.max(8, Math.round(el.offsetWidth / 6)), H = Math.max(4, Math.round(el.offsetHeight / 6));
        if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        paintHolo(cx, W, H, t);
        if (!isDark() && !el.classList.contains('gold-fill')) {   // on the light background, lean on the deeper golds so the thin script holds up
          cx.globalCompositeOperation = 'multiply'; cx.fillStyle = 'rgba(150, 98, 38, .62)'; cx.fillRect(0, 0, W, H);
          cx.globalCompositeOperation = 'source-over';
        }
        el.style.setProperty('--gold-fill', `url(${cv.toDataURL()})`);
      };
      const loop = now => {
        if (!live) return;
        if (now - last > 66) { t += Math.min(now - last, 150) / 1000; last = now; paint(); }
        requestAnimationFrame(loop);
      };
      paint(); repaints.push(paint);
      new ResizeObserver(() => { if (!live) paint(); }).observe(el);
      if (!reduced) new IntersectionObserver(es => es.forEach(en => {
        if (en.isIntersecting && !live) { live = true; last = performance.now(); requestAnimationFrame(loop); }
        else if (!en.isIntersecting) live = false;
      })).observe(el);
    });
  }

  /* SHARED HOLO: one small gold holo painted for the GOOD! stickers, the What I Do number circles and the nav name's hover.
     --holo-fill is the plain holo; --holo-text is deepened on light backgrounds so the thin script name holds up.
     It only animates while one of them is on screen (or the name is hovered). */
  {
    const cv = document.createElement('canvas'), cx = cv.getContext('2d'); cv.width = 40; cv.height = 26;
    const darkMQ = matchMedia('(prefers-color-scheme: dark)');
    const isDark = () => (document.documentElement.dataset.theme || (darkMQ.matches ? 'dark' : 'light')) === 'dark';
    const root = document.documentElement.style;
    let t = 3, last = 0, running = false;
    const why = new Set();
    const paint = () => {
      paintHolo(cx, cv.width, cv.height, t);
      const plain = cv.toDataURL(); root.setProperty('--holo-fill', `url(${plain})`);
      if (isDark()) { root.setProperty('--holo-text', `url(${plain})`); return; }
      cx.globalCompositeOperation = 'multiply'; cx.fillStyle = 'rgba(150, 98, 38, .62)'; cx.fillRect(0, 0, cv.width, cv.height);
      cx.globalCompositeOperation = 'source-over';
      root.setProperty('--holo-text', `url(${cv.toDataURL()})`);
    };
    const loop = now => {
      if (!why.size) { running = false; return; }
      if (now - last > 66) { t += Math.min(now - last, 150) / 1000; last = now; paint(); }
      requestAnimationFrame(loop);
    };
    const on = k => { why.add(k); if (!running && !reduced) { running = true; last = performance.now(); requestAnimationFrame(loop); } };
    const off = k => why.delete(k);
    paint();
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    darkMQ.addEventListener('change', paint);
    [['hero', $('.hero-in')], ['svc', $('#svcList')], ['work', $('#featGrid')]].forEach(([k, el]) => el && new IntersectionObserver(es => es.forEach(en => en.isIntersecting ? on(k) : off(k))).observe(el));
    $$('.logo').forEach(el => {
      el.addEventListener('pointerenter', () => on('logo')); el.addEventListener('pointerleave', () => off('logo'));
      el.addEventListener('focus', () => on('logo')); el.addEventListener('blur', () => off('logo'));
    });
  }

  /* TRUSTED BY: plain text loop, two copies for a seamless scroll; tap toggles pause on touch */
  // each "+" gets a palette colour (used by some layouts); both copies match so the loop is seamless
  const PLUS = ['red', 'orange', 'yellow', 'green', 'sky', 'purple'];
  const li = hidden => (c, i) => `<li style="--pc: var(--${PLUS[i % PLUS.length]})"${hidden ? ' aria-hidden="true"' : ''}>${esc(c)}</li>`;
  $('#clients').innerHTML = CLIENTS.map(li(false)).join('') + CLIENTS.map(li(true)).join('');
  const marquee = $('.marquee');
  marquee.addEventListener('click', () => marquee.classList.toggle('paused'));

  /* LIGHTBOX (shared by everything) */
  const lb = $('#lightbox'), stage = $('#lbStage'), pagesEl = $('#lbPages');
  let lbList = [], lbIdx = 0, lbPage = 0, lbReturn = null, lbHash = false;
  const lbRender = () => {
    const it = lbList[lbIdx];
    const n = it.views || 1;
    if (it.shots) {   // a full web page: Desktop / Mobile tabs (nav-link style), page scrolls inside the stage
      const views = lbShotOrder();
      const c = it.color === 7 ? 'var(--yellow)' : PALETTE[it.color].hex;   // black would vanish on the dark lightbox
      lbShotStage(it);
      pagesEl.innerHTML = views.map((x, i) => `<button class="lb-tab${i === lbPage ? ' active' : ''}" data-p="${i}" aria-current="${i === lbPage}" style="--c: ${c}">${x === 'mobile' ? 'Mobile' : 'Desktop'}<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="${waveD(i === lbPage ? 0 : 1)}"/></svg></button>`).join('');
      $('#lbTitle').textContent = it.title;
      $('#lbMeta').textContent = [CAT_LABEL[it.cat] || '', it.meta].filter(Boolean).join(' · ');
      if (lbHash && it.id) history.replaceState(null, '', '#' + it.id);
      return;
    }
    stage.innerHTML = pieceStage(it, lbPage);   // real video or image, or a placeholder (pieces.js)
    pagesEl.innerHTML = pieceDots(it, lbPage);
    $('#lbTitle').textContent = it.title;
    $('#lbMeta').textContent = pieceMeta(it);
    if (lbHash && it.id) history.replaceState(null, '', '#' + it.id);
  };
  const lbShotStage = it => {
    const v = lbShotOrder()[lbPage];
    const src = it.shots[v] || ph(v === 'mobile' ? 780 : 1440, v === 'mobile' ? 1690 : 900, it.color, it.title, v === 'mobile' ? 'Mobile view coming soon' : 'Desktop view');
    const a = it.shots[v] && it.anim && it.anim[v];
    const anim = a && !reduced
      ? `<video class="lb-anim" muted loop playsinline preload="none" aria-hidden="true" style="left:${a.x * 100}%;top:${a.y * 100}%;width:${a.w * 100}%${a.ar ? `;aspect-ratio:${a.ar}` : ''}"><source src="${a.src || it.anim.src}.webm" type="video/webm"><source src="${a.src || it.anim.src}.mp4" type="video/mp4"></video>`
      : '';
    // a background video fixed behind the page (as on the live site): it sits sticky inside the scroller, so it fills the frame,
    // stays put while the page scrolls over it, and stops where the page stops (never under the scrollbar)
    const bg = it.bgvid && it.shots[v] && it.bgvid[v];
    const bgEl = !bg ? '' : reduced
      ? `<img class="lb-bgvid" src="${bg}.jpg" alt="">`
      : `<video class="lb-bgvid" muted loop playsinline autoplay preload="auto" poster="${bg}.jpg" aria-hidden="true"><source src="${bg}.webm" type="video/webm"><source src="${bg}.mp4" type="video/mp4"></video>`;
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
  /* switch views; Desktop/Mobile tabs keep their buttons so the underline can straighten with a bounce */
  const lbGo = p => {
    const it = lbList[lbIdx];
    if (p === lbPage) return;
    if (!it.shots) { lbPage = p; if (!pieceStageGo(stage, it, p)) stage.innerHTML = pieceStage(it, p); pieceDotsMark(pagesEl, p); return; }
    $$('.lb-tab', pagesEl).forEach((b, i) => {
      const on = i === p, path = b.querySelector('path');
      b.classList.toggle('active', on); b.setAttribute('aria-current', on);
      if (on) straighten(path); else path.setAttribute('d', waveD(1));
    });
    lbPage = p; lbShotStage(it);
  };
  // desktop first on wide screens, mobile first on phones
  const lbShotOrder = () => matchMedia('(max-width: 760px)').matches ? ['mobile', 'desktop'] : ['desktop', 'mobile'];
  const lbOpen = (list, i, hashable = false, page = 0) => {
    lbList = list; lbIdx = i; lbPage = page; lbHash = hashable; lbReturn = document.activeElement;
    lbRender();
    if (!lb.open) lb.showModal();
  };
  const lbPageStep = d => {
    const n = lbList[lbIdx].shots ? 2 : lbList[lbIdx].views || 1;
    if (!lbList[lbIdx].shots) lbGo((lbPage + d + n) % n);    // views wrap round, like the arrows
    else if (lbPage + d >= 0 && lbPage + d < n) lbGo(lbPage + d);   // stays within this piece
  };
  $('#lbClose').addEventListener('click', () => lb.close());
  pagesEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.step) lbPageStep(+b.dataset.step); else lbGo(+b.dataset.p); });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-stage')) lb.close(); });
  lb.addEventListener('close', () => { stage.querySelector('video')?.pause(); if (lbHash) history.replaceState(null, '', location.pathname + location.search); lbReturn?.focus?.({ preventScroll: true }); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') lbPageStep(1); if (e.key === 'ArrowLeft') lbPageStep(-1); });
  let sx = null, sy = null;
  stage.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
  stage.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) lbPageStep(dx < 0 ? 1 : -1);
    else if (dy > 90) lb.close();
  });

  /* WEBSITES I'VE BUILT: screens wrapped round the inside of a cylinder (like a curved wall).
     It drifts slowly on its own, speeds up while the page scrolls past it, and can be dragged or flicked. */
  const curve = $('#curve'), ctrack = $('#ctrack'), pauseBtn = $('#curvePause');
  const sites = WEBSITES.map((s, i) => ({ ...s, id: 'site-' + (i + 1), cat: 'web', views: 3, video: false }));
  ctrack.innerHTML = sites.map((s, i) => `
    <button class="screen" data-i="${i}" aria-label="${esc(s.title)}, ${esc(s.meta)}">
      ${s.loop
        ? `<video muted loop playsinline preload="none" poster="${s.loop}.jpg" draggable="false"><source src="${s.loop}.webm" type="video/webm"><source src="${s.loop}.mp4" type="video/mp4"></video>`
        : `<img src="${ph(1280, 800, s.color, s.title, 'Screen recording goes here (6–10 s loop)')}" alt="" loading="lazy" draggable="false">`}
    </button>`).join('');
  const screens = $$('.screen', ctrack);
  const BASE = 34;   // px per second along the wall, the slow drift
  let step = 1, R = 1, D = 0, setW = 1, offset = 0, boost = 0, dragV = 0;
  let paused = reduced, hover = false, visibleNow = true, last = performance.now(), lastScrollY = scrollY;
  const measure = () => {
    const W = curve.clientWidth, w = screens[0].offsetWidth;
    step = w * 1.05;                 // panel plus a small gap, measured along the arc
    R = step / .66;                  // radius: about 38 degrees per panel
    D = R * .8;                      // pulls the wall towards the viewer so the edges swing in and grow
    setW = step * screens.length;
    curve.style.perspective = Math.max(W * 1.05, 620) + 'px';
  };
  const paint = () => {
    for (let i = 0; i < screens.length; i++) {
      let sArc = i * step - offset;
      sArc = ((sArc + setW / 2) % setW + setW) % setW - setW / 2;   // wrap round the loop
      const th = sArc / R;
      const el = screens[i];
      if (Math.abs(th) > 1.7) { el.style.visibility = 'hidden'; continue; }
      el.style.visibility = '';
      el.style.transform = `translateZ(${D}px) rotateY(${-th}rad) translateZ(${-R}px)`;
    }
  };
  const tick = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (visibleNow) {
      const drift = paused || dragging ? 0 : BASE * (hover ? .35 : 1);
      offset += (drift + boost + dragV) * dt;
      boost *= Math.pow(.04, dt);    // scroll boost fades over about a second
      dragV *= Math.pow(.02, dt);    // flick momentum fades
      paint();
    }
    requestAnimationFrame(tick);
  };
  addEventListener('scroll', () => {
    const dy = scrollY - lastScrollY; lastScrollY = scrollY;
    if (!visibleNow || paused) return;
    boost = Math.max(-1600, Math.min(1600, boost + dy * 9));
  }, { passive: true });
  // site loops play only while the wall is on screen and not paused (never with reduced motion: the still shows)
  const loops = $$('video', ctrack);
  const syncLoops = () => loops.forEach(v => {
    if (visibleNow && !paused && !reduced) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  });
  new IntersectionObserver(es => { visibleNow = es[0].isIntersecting; last = performance.now(); syncLoops(); }).observe(curve);
  new ResizeObserver(() => { measure(); paint(); }).observe(curve);
  curve.addEventListener('mouseenter', () => { hover = true; });
  curve.addEventListener('mouseleave', () => { hover = false; });
  pauseBtn.addEventListener('click', () => {
    paused = !paused; boost = 0;
    pauseBtn.textContent = paused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-pressed', paused);
    syncLoops();
  });
  if (reduced) { pauseBtn.textContent = 'Play'; pauseBtn.setAttribute('aria-pressed', true); }
  let dragging = false, dLast = 0, dT = 0, moved = 0;
  curve.addEventListener('pointerdown', e => {
    dragging = true; moved = 0; dLast = e.clientX; dT = performance.now(); dragV = 0; boost = 0;
    curve.classList.add('dragging');
  });
  addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - dLast, now = performance.now();
    offset -= dx * 1.2; moved += Math.abs(dx);
    dragV = -dx * 1.2 / Math.max(.008, (now - dT) / 1000);
    dLast = e.clientX; dT = now;
    paint();
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false; curve.classList.remove('dragging');
    dragV = Math.max(-2500, Math.min(2500, dragV));
    if (performance.now() - dT > 120 || paused || reduced) dragV = 0;
  };
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);
  curve.addEventListener('click', e => {
    const b = e.target.closest('.screen');
    if (!b || moved > 6) return;
    lbOpen(sites, +b.dataset.i);
  });
  curve.setAttribute('tabindex', '0');
  curve.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { offset += step; paint(); }
    if (e.key === 'ArrowLeft') { offset -= step; paint(); }
  });
  measure(); offset = step * 1.5; paint();
  requestAnimationFrame(tick);

  /* WHAT I DO: copy + animated doodle per service */
  const DOODLES = {
    web: `<svg class="loop wl" viewBox="0 0 200 160" aria-hidden="true">
      <g class="wl-mon">
        <g transform="translate(22 6) scale(.85)">
          <rect x="90" y="120" width="20" height="16" fill="#d1d0cf"/>
          <rect x="64" y="134" width="72" height="8" rx="4" fill="#e0dfde"/>
          <rect x="14" y="14" width="172" height="108" rx="8" fill="#e0dfde"/>
          <rect x="22" y="22" width="156" height="84" rx="3" fill="#f7f6f3"/>
          <circle cx="100" cy="114" r="2.5" fill="#a2a2a3"/>
          <path class="wl-sq wl-logo" pathLength="1" d="M28 31 C30 26 32 26 34 30 S38 34 40 30 S44 26 46 30 S50 34 52 30"/>
          <path class="wl-ink wl-nav" pathLength="1" d="M134 30 H148 M156 30 H170 M30 38 H170"/>
          <rect class="wl-hero" x="30" y="44" width="140" height="29" rx="2" fill="#F2C345"/>
          <path class="wl-ink wl-copy" pathLength="1" d="M38 53 H92 M38 62 H76"/>
          <rect class="wl-btn" x="132" y="53.5" width="28" height="11" rx="5.5" fill="#ED6933"/>
          <rect class="wl-c1" x="30" y="79" width="42" height="21" rx="2" fill="#E03B4B"/>
          <rect class="wl-c2" x="79" y="79" width="42" height="21" rx="2" fill="#57BE57"/>
          <rect class="wl-c3" x="128" y="79" width="42" height="21" rx="2" fill="#904FDC"/>
          <g class="wl-cur"><path transform="translate(146 59)" d="M0 0 L0 20 L5 15 L9 23.5 L13 21.5 L9 13.5 L15.5 13.5 Z" fill="#1C1C1C" stroke="#ededeb" stroke-width="1.6" stroke-linejoin="round"/></g>
        </g>
        <g class="wl-phone" transform="translate(-134 12)">
          <rect x="152" y="58" width="38" height="72" rx="6" fill="#e0dfde"/>
          <rect x="155" y="64" width="32" height="57" rx="2" fill="#f7f6f3"/>
          <rect x="165" y="60.4" width="12" height="1.8" rx=".9" fill="#a2a2a3"/>
          <circle cx="171" cy="125.5" r="1.8" fill="#a2a2a3"/>
          <path class="wl-sq wl-sm wl-logo" pathLength="1" d="M158 69 C159 66.5 160 66.5 161 68.5 S163 71 164 69 S166 66.5 167 68.5 S169 71 170 69"/>
          <path class="wl-ink wl-sm wl-nav" pathLength="1" d="M178 67.5 H184 M178 70.5 H184 M158 74.5 H184"/>
          <rect class="wl-hero" x="158" y="77.5" width="26" height="20" rx="1" fill="#F2C345"/>
          <path class="wl-ink wl-sm wl-copy" pathLength="1" d="M161 82 H176 M161 86 H171"/>
          <rect class="wl-btn" x="161" y="90" width="14" height="4.5" rx="2.25" fill="#ED6933"/>
          <rect class="wl-c1" x="158" y="100" width="26" height="5" rx="1" fill="#E03B4B"/>
          <rect class="wl-c2" x="158" y="107" width="26" height="5" rx="1" fill="#57BE57"/>
          <rect class="wl-c3" x="158" y="114" width="26" height="5" rx="1" fill="#904FDC"/>
        </g>
      </g>
    </svg>`,
    brand: `<svg class="loop br" viewBox="0 0 200 160" aria-hidden="true">
      <g class="br-bag">
        <g class="br-art" transform="translate(38.1 2) scale(.18) translate(-110 -123)">
          <path d="M264 233 V152 Q264 123 293 123 H408 Q437 123 437 152 V233 H409 V160 Q409 150 399 150 H302 Q292 150 292 160 V233 Z" fill="#d1d0cf"/>
          <path d="M300 123 H401 L407 150 H296 Z" fill="#ededeb"/>
          <path d="M110 233 H575 L590 258 V288 H176 L150 257 Z" fill="#a2a2a3"/>
          <path d="M575 233 L590 258 V288 H575 Z" fill="#d1d0cf"/>
          <path d="M590 258 L640 288 H590 Z" fill="#e0dfde"/>
          <path d="M110 233 L150 257 V808 L110 784 Z" fill="#ededeb"/>
          <path d="M150 257 L176 288 V838 L150 808 Z" fill="#e0dfde"/>
          <rect x="176" y="288" width="464" height="550" fill="#ededeb"/>
          <path d="M317 322 V201 Q317 172 346 172 H460 Q489 172 489 201 V322 H461 V209 Q461 199 451 199 H355 Q345 199 345 209 V322 Z" fill="#d1d0cf"/>
          <path d="M353 172 H454 L459 199 H349 Z" fill="#ededeb"/>
        </g>
        <circle cx="92" cy="58" r="16" fill="#E03B4B"/><path d="M79.5 58.0 C85.6 50.8 91.2 50.8 92.0 58.0 S98.4 65.2 104.5 58.0" fill="none" stroke="#f7f6f3" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M78 84 H106 M83 91 H101" stroke="#1C1C1C" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <g class="br-page">
        <rect x="55" y="25" width="90" height="110" fill="#f7f6f3"/>
        <path class="br-sk br-sk1" pathLength="1" d="M101 47 C86 46 75 58 76 73 C77 88 90 97 103 96 C117 95 126 83 124 69 C122 56 111 48 97 49 C88 50 81 55 79 62"/>
        <path class="br-sk br-sk2" pathLength="1" d="M79 73 C85 63 92 63 99 72 C106 81 114 81 121 70"/>
        <circle class="br-dot" cx="100" cy="72" r="23" fill="#E03B4B"/>
        <path class="br-wave" pathLength="1" d="M82 72 C88 62 95 62 100 72 S112 82 118 72"/>
        <path class="br-tx" pathLength="1" d="M76 110 H124 M84 118 H116"/>
      </g>
      <g class="br-card">
        <rect x="62" y="118" width="47" height="28" fill="#f7f6f3"/>
        <circle cx="99" cy="126.5" r="5" fill="#E03B4B"/><path d="M95.1 126.5 C97.0 124.2 98.8 124.2 99.0 126.5 S101.0 128.8 102.9 126.5" fill="none" stroke="#f7f6f3" stroke-width="1.0" stroke-linecap="round"/>
        <path d="M68.5 134 H89 M68.5 139.5 H82" stroke="#1C1C1C" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <g class="br-btn">
        <circle cx="44" cy="132" r="14" fill="#d1d0cf"/>
        <circle cx="44" cy="132" r="11" fill="#E03B4B"/><path d="M35.4 132.0 C39.6 127.0 43.5 127.0 44.0 132.0 S48.4 136.9 52.6 132.0" fill="none" stroke="#f7f6f3" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    </svg>`,
    graphics: `<svg class="loop gp" viewBox="0 0 200 160" aria-hidden="true">
      <g class="gp-ad gp-dup gp-d1" style="--fx:65px;--fy:19.5px">
        <clipPath id="gpc1"><rect x="20" y="16" width="30" height="89" rx="2"/></clipPath>
        <g clip-path="url(#gpc1)">
          <rect x="20" y="16" width="30" height="89" fill="#52B1E8"/>
          <g class="gp-cl"><g class="gp-drift" fill="#ededeb" style="--dw:-30px;animation-duration:4s"><rect x="22.4" y="31.4" width="8.4" height="2.4" rx="1.2"/><circle cx="24.68" cy="31.4" r="1.8"/><circle cx="27.5" cy="30.8" r="2.52"/><rect x="36.8" y="42.56" width="6.72" height="1.92" rx="0.96"/><circle cx="38.62" cy="42.56" r="1.44"/><circle cx="40.88" cy="42.08" r="2.02"/><rect x="52.4" y="31.4" width="8.4" height="2.4" rx="1.2"/><circle cx="54.68" cy="31.4" r="1.8"/><circle cx="57.5" cy="30.8" r="2.52"/><rect x="66.8" y="42.56" width="6.72" height="1.92" rx="0.96"/><circle cx="68.62" cy="42.56" r="1.44"/><circle cx="70.88" cy="42.08" r="2.02"/></g></g>
          <path class="gp-grass" d="M20 105 V91.65 Q25 82.75 30 91.65 Q35 82.75 40 91.65 Q45 82.75 50 91.65 V105 Z" fill="#57BE57"/>
        </g>
        <g class="gp-front">
          <path class="gp-logo" pathLength="1" d="M27.5 53.38 C28.75 51.58 30 51.58 31.25 53.38 S33.75 55.18 35 53.38 S37.5 51.58 38.75 53.38 S41.25 55.18 42.5 53.38" stroke-width="1.5"/>
          <path class="gp-text" pathLength="1" d="M25.4 58.78 H44.6 M28.4 62.08 H41.6" stroke-width="1.2"/>
        </g>
      </g>
      <g class="gp-ad gp-dup gp-d2" style="--fx:0px;--fy:54px">
        <clipPath id="gpc2"><rect x="62" y="16" width="76" height="20" rx="2"/></clipPath>
        <g clip-path="url(#gpc2)">
          <rect x="62" y="16" width="76" height="20" fill="#52B1E8"/>
          <g class="gp-cl"><g class="gp-drift" fill="#ededeb" style="--dw:-76px;animation-duration:8.44s"><rect x="68.08" y="20.4" width="5.6" height="1.6" rx="0.8"/><circle cx="69.6" cy="20.4" r="1.2"/><circle cx="71.48" cy="20" r="1.68"/><rect x="104.56" y="24.32" width="4.48" height="1.28" rx="0.64"/><circle cx="105.78" cy="24.32" r="0.96"/><circle cx="107.28" cy="24" r="1.34"/><rect x="144.08" y="20.4" width="5.6" height="1.6" rx="0.8"/><circle cx="145.6" cy="20.4" r="1.2"/><circle cx="147.48" cy="20" r="1.68"/><rect x="180.56" y="24.32" width="4.48" height="1.28" rx="0.64"/><circle cx="181.78" cy="24.32" r="0.96"/><circle cx="183.28" cy="24" r="1.34"/></g></g>
          <path class="gp-grass" d="M62 36 V32.4 Q64.11 30 66.22 32.4 Q68.33 30 70.44 32.4 Q72.56 30 74.67 32.4 Q76.78 30 78.89 32.4 Q81 30 83.11 32.4 Q85.22 30 87.33 32.4 Q89.44 30 91.56 32.4 Q93.67 30 95.78 32.4 Q97.89 30 100 32.4 Q102.11 30 104.22 32.4 Q106.33 30 108.44 32.4 Q110.56 30 112.67 32.4 Q114.78 30 116.89 32.4 Q119 30 121.11 32.4 Q123.22 30 125.33 32.4 Q127.44 30 129.56 32.4 Q131.67 30 133.78 32.4 Q135.89 30 138 32.4 V36 Z" fill="#57BE57"/>
        </g>
        <g class="gp-front">
          <path class="gp-logo" pathLength="1" d="M67 24.4 C68.25 22.3 69.5 22.3 70.75 24.4 S73.25 26.5 74.5 24.4 S77 22.3 78.25 24.4 S80.75 26.5 82 24.4" stroke-width="1.8"/>
          <path class="gp-text" pathLength="1" d="M89 22.4 H130 M89 27 H117.7" stroke-width="1.5"/>
        </g>
      </g>
      <g class="gp-ad gp-dup gp-d3" style="--fx:-65px;--fy:49px">
        <clipPath id="gpc3"><rect x="150" y="16" width="30" height="30" rx="2"/></clipPath>
        <g clip-path="url(#gpc3)">
          <rect x="150" y="16" width="30" height="30" fill="#52B1E8"/>
          <g class="gp-cl"><g class="gp-drift" fill="#ededeb" style="--dw:-30px;animation-duration:4s"><rect x="152.4" y="19.6" width="8.4" height="2.4" rx="1.2"/><circle cx="154.68" cy="19.6" r="1.8"/><circle cx="157.5" cy="19" r="2.52"/><rect x="166.8" y="23.68" width="6.72" height="1.92" rx="0.96"/><circle cx="168.62" cy="23.68" r="1.44"/><circle cx="170.88" cy="23.2" r="2.02"/><rect x="182.4" y="19.6" width="8.4" height="2.4" rx="1.2"/><circle cx="184.68" cy="19.6" r="1.8"/><circle cx="187.5" cy="19" r="2.52"/><rect x="196.8" y="23.68" width="6.72" height="1.92" rx="0.96"/><circle cx="198.62" cy="23.68" r="1.44"/><circle cx="200.88" cy="23.2" r="2.02"/></g></g>
          <path class="gp-grass" d="M150 46 V41.5 Q152.5 38.5 155 41.5 Q157.5 38.5 160 41.5 Q162.5 38.5 165 41.5 Q167.5 38.5 170 41.5 Q172.5 38.5 175 41.5 Q177.5 38.5 180 41.5 V46 Z" fill="#57BE57"/>
        </g>
        <g class="gp-front">
          <path class="gp-logo" pathLength="1" d="M157.5 28.6 C158.75 26.8 160 26.8 161.25 28.6 S163.75 30.4 165 28.6 S167.5 26.8 168.75 28.6 S171.25 30.4 172.5 28.6" stroke-width="1.5"/>
          <path class="gp-text" pathLength="1" d="M155.4 34 H174.6 M158.4 37.3 H171.6" stroke-width="1.2"/>
        </g>
      </g>
      <g class="gp-ad gp-dup gp-d4" style="--fx:-65px;--fy:-19.5px">
        <clipPath id="gpc4"><rect x="150" y="55" width="30" height="89" rx="2"/></clipPath>
        <g clip-path="url(#gpc4)">
          <rect x="150" y="55" width="30" height="89" fill="#52B1E8"/>
          <g class="gp-cl"><g class="gp-drift" fill="#ededeb" style="--dw:-30px;animation-duration:4s"><rect x="152.4" y="70.4" width="8.4" height="2.4" rx="1.2"/><circle cx="154.68" cy="70.4" r="1.8"/><circle cx="157.5" cy="69.8" r="2.52"/><rect x="166.8" y="81.56" width="6.72" height="1.92" rx="0.96"/><circle cx="168.62" cy="81.56" r="1.44"/><circle cx="170.88" cy="81.08" r="2.02"/><rect x="182.4" y="70.4" width="8.4" height="2.4" rx="1.2"/><circle cx="184.68" cy="70.4" r="1.8"/><circle cx="187.5" cy="69.8" r="2.52"/><rect x="196.8" y="81.56" width="6.72" height="1.92" rx="0.96"/><circle cx="198.62" cy="81.56" r="1.44"/><circle cx="200.88" cy="81.08" r="2.02"/></g></g>
          <path class="gp-grass" d="M150 144 V130.65 Q155 121.75 160 130.65 Q165 121.75 170 130.65 Q175 121.75 180 130.65 V144 Z" fill="#57BE57"/>
        </g>
        <g class="gp-front">
          <path class="gp-logo" pathLength="1" d="M157.5 92.38 C158.75 90.58 160 90.58 161.25 92.38 S163.75 94.18 165 92.38 S167.5 90.58 168.75 92.38 S171.25 94.18 172.5 92.38" stroke-width="1.5"/>
          <path class="gp-text" pathLength="1" d="M155.4 97.78 H174.6 M158.4 101.08 H171.6" stroke-width="1.2"/>
        </g>
      </g>
      <g class="gp-ad gp-dup gp-d5" style="--fx:0px;--fy:-54px">
        <clipPath id="gpc5"><rect x="62" y="124" width="76" height="20" rx="2"/></clipPath>
        <g clip-path="url(#gpc5)">
          <rect x="62" y="124" width="76" height="20" fill="#52B1E8"/>
          <g class="gp-cl"><g class="gp-drift" fill="#ededeb" style="--dw:-76px;animation-duration:8.44s"><rect x="68.08" y="128.4" width="5.6" height="1.6" rx="0.8"/><circle cx="69.6" cy="128.4" r="1.2"/><circle cx="71.48" cy="128" r="1.68"/><rect x="104.56" y="132.32" width="4.48" height="1.28" rx="0.64"/><circle cx="105.78" cy="132.32" r="0.96"/><circle cx="107.28" cy="132" r="1.34"/><rect x="144.08" y="128.4" width="5.6" height="1.6" rx="0.8"/><circle cx="145.6" cy="128.4" r="1.2"/><circle cx="147.48" cy="128" r="1.68"/><rect x="180.56" y="132.32" width="4.48" height="1.28" rx="0.64"/><circle cx="181.78" cy="132.32" r="0.96"/><circle cx="183.28" cy="132" r="1.34"/></g></g>
          <path class="gp-grass" d="M62 144 V140.4 Q64.11 138 66.22 140.4 Q68.33 138 70.44 140.4 Q72.56 138 74.67 140.4 Q76.78 138 78.89 140.4 Q81 138 83.11 140.4 Q85.22 138 87.33 140.4 Q89.44 138 91.56 140.4 Q93.67 138 95.78 140.4 Q97.89 138 100 140.4 Q102.11 138 104.22 140.4 Q106.33 138 108.44 140.4 Q110.56 138 112.67 140.4 Q114.78 138 116.89 140.4 Q119 138 121.11 140.4 Q123.22 138 125.33 140.4 Q127.44 138 129.56 140.4 Q131.67 138 133.78 140.4 Q135.89 138 138 140.4 V144 Z" fill="#57BE57"/>
        </g>
        <g class="gp-front">
          <path class="gp-logo" pathLength="1" d="M67 132.4 C68.25 130.3 69.5 130.3 70.75 132.4 S73.25 134.5 74.5 132.4 S77 130.3 78.25 132.4 S80.75 134.5 82 132.4" stroke-width="1.8"/>
          <path class="gp-text" pathLength="1" d="M89 130.4 H130 M89 135 H117.7" stroke-width="1.5"/>
        </g>
      </g>
      <g class="gp-ad gp-dup gp-d6" style="--fx:65px;--fy:-49px">
        <clipPath id="gpc6"><rect x="20" y="114" width="30" height="30" rx="2"/></clipPath>
        <g clip-path="url(#gpc6)">
          <rect x="20" y="114" width="30" height="30" fill="#52B1E8"/>
          <g class="gp-cl"><g class="gp-drift" fill="#ededeb" style="--dw:-30px;animation-duration:4s"><rect x="22.4" y="117.6" width="8.4" height="2.4" rx="1.2"/><circle cx="24.68" cy="117.6" r="1.8"/><circle cx="27.5" cy="117" r="2.52"/><rect x="36.8" y="121.68" width="6.72" height="1.92" rx="0.96"/><circle cx="38.62" cy="121.68" r="1.44"/><circle cx="40.88" cy="121.2" r="2.02"/><rect x="52.4" y="117.6" width="8.4" height="2.4" rx="1.2"/><circle cx="54.68" cy="117.6" r="1.8"/><circle cx="57.5" cy="117" r="2.52"/><rect x="66.8" y="121.68" width="6.72" height="1.92" rx="0.96"/><circle cx="68.62" cy="121.68" r="1.44"/><circle cx="70.88" cy="121.2" r="2.02"/></g></g>
          <path class="gp-grass" d="M20 144 V139.5 Q22.5 136.5 25 139.5 Q27.5 136.5 30 139.5 Q32.5 136.5 35 139.5 Q37.5 136.5 40 139.5 Q42.5 136.5 45 139.5 Q47.5 136.5 50 139.5 V144 Z" fill="#57BE57"/>
        </g>
        <g class="gp-front">
          <path class="gp-logo" pathLength="1" d="M27.5 126.6 C28.75 124.8 30 124.8 31.25 126.6 S33.75 128.4 35 126.6 S37.5 124.8 38.75 126.6 S41.25 128.4 42.5 126.6" stroke-width="1.5"/>
          <path class="gp-text" pathLength="1" d="M25.4 132 H44.6 M28.4 135.3 H41.6" stroke-width="1.2"/>
        </g>
      </g>
      <g class="gp-ad gp-main">
        <clipPath id="gpc0"><rect x="65" y="45" width="70" height="70" rx="2"/></clipPath>
        <g clip-path="url(#gpc0)">
          <rect x="65" y="45" width="70" height="70" fill="#52B1E8"/>
          <g class="gp-cl"><g class="gp-drift" fill="#ededeb" style="--dw:-70px;animation-duration:7.78s"><rect x="70.6" y="53.4" width="19.6" height="5.6" rx="2.8"/><circle cx="75.92" cy="53.4" r="4.2"/><circle cx="82.5" cy="52" r="5.88"/><rect x="104.2" y="62.92" width="15.68" height="4.48" rx="2.24"/><circle cx="108.46" cy="62.92" r="3.36"/><circle cx="113.72" cy="61.8" r="4.7"/><rect x="140.6" y="53.4" width="19.6" height="5.6" rx="2.8"/><circle cx="145.92" cy="53.4" r="4.2"/><circle cx="152.5" cy="52" r="5.88"/><rect x="174.2" y="62.92" width="15.68" height="4.48" rx="2.24"/><circle cx="178.46" cy="62.92" r="3.36"/><circle cx="183.72" cy="61.8" r="4.7"/></g></g>
          <path class="gp-grass" d="M65 115 V104.5 Q70.83 97.5 76.67 104.5 Q82.5 97.5 88.33 104.5 Q94.17 97.5 100 104.5 Q105.83 97.5 111.67 104.5 Q117.5 97.5 123.33 104.5 Q129.17 97.5 135 104.5 V115 Z" fill="#57BE57"/>
        </g>
        <g class="gp-front">
          <path class="gp-logo" pathLength="1" d="M82.5 74.4 C85.42 70.2 88.33 70.2 91.25 74.4 S97.08 78.6 100 74.4 S105.83 70.2 108.75 74.4 S114.58 78.6 117.5 74.4" stroke-width="3.5"/>
          <path class="gp-text" pathLength="1" d="M77.6 87 H122.4 M84.6 94.7 H115.4" stroke-width="2.8"/>
        </g>
      </g>
    </svg>`,
    print: `<svg class="loop pd" viewBox="0 0 200 160" aria-hidden="true">
      <g class="pd-all">
        <rect class="pd-pole" x="96" y="80" width="8" height="66" fill="#d1d0cf"/>
        <g class="pd-sheet">
          <rect class="pd-base" x="70" y="41" width="60" height="78" fill="#ededeb"/>
          <g class="pd-fold">
            <rect class="pd-m" x="70" y="67" width="60" height="26" fill="#ededeb"/>
            <rect class="pd-b" x="70" y="93" width="60" height="26" fill="#ededeb"/>
            <rect class="pd-t" x="70" y="41" width="60" height="26" fill="#ededeb"/>
          </g>
          <rect class="pd-h1" x="70" y="67" width="30" height="26" fill="#e0dfde"/>
          <rect class="pd-h2" x="100" y="67" width="30" height="26" fill="#e0dfde"/>
          <rect class="pd-h0" x="70" y="67" width="60" height="26" fill="#e0dfde"/>
        </g>
        <g class="pd-tw" transform="rotate(-45 56.5 23.5)"><rect class="pd-tape pd-t1" x="47.5" y="20" width="18" height="7" fill="#F2C345"/></g>
        <g class="pd-tw" transform="rotate(45 143.5 23.5)"><rect class="pd-tape pd-t2" x="134.5" y="20" width="18" height="7" fill="#57BE57"/></g>
        <g class="pd-tw" transform="rotate(45 56.5 136.5)"><rect class="pd-tape pd-t3" x="47.5" y="133" width="18" height="7" fill="#52B1E8"/></g>
        <g class="pd-tw" transform="rotate(-45 143.5 136.5)"><rect class="pd-tape pd-t4" x="134.5" y="133" width="18" height="7" fill="#ED6933"/></g>
        <g class="pd-stamp"><rect x="113" y="61.5" width="12" height="14" fill="#57BE57"/><rect x="115.5" y="64" width="7" height="9" fill="#F2C345"/></g>
        <path class="pd-cancel" pathLength="1" transform="translate(-13 -9)" d="M101 74 C103 71.5 105 71.5 107 74 S111 76.5 113 74 S117 71.5 119 74 S123 76.5 125 74 M101 79.5 C103 77 105 77 107 79.5 S111 82 113 79.5 S117 77 119 79.5 S123 82 125 79.5"/>
      </g>
    </svg>`,
    rest: `<svg class="loop rs" viewBox="0 0 200 160" aria-hidden="true">
      <g class="rs-all">
        <g class="rs-t rs-t1"><rect x="32" y="46" width="40" height="30" fill="#f7f6f3"/><rect class="rs-sw rs-sw1" x="37" y="52" width="9" height="18" fill="#E03B4B"/><path class="rs-ln rs-ln1" pathLength="1" stroke="#E9E4DA" d="M51 57 H66 M51 65 H61"/></g>
        <g class="rs-t rs-t2"><rect x="80" y="46" width="40" height="30" fill="#f7f6f3"/><rect class="rs-sw rs-sw2" x="85" y="52" width="9" height="18" fill="#ED6933"/><path class="rs-ln rs-ln2" pathLength="1" stroke="#E9E4DA" d="M99 57 H114 M99 65 H109"/></g>
        <g class="rs-t rs-t3"><rect x="128" y="46" width="40" height="30" fill="#f7f6f3"/><rect class="rs-sw rs-sw3" x="133" y="52" width="9" height="18" fill="#52B1E8"/><path class="rs-ln rs-ln3" pathLength="1" stroke="#E9E4DA" d="M147 57 H162 M147 65 H157"/></g>
        <g class="rs-t rs-t4"><rect x="32" y="84" width="40" height="30" fill="#f7f6f3"/><rect class="rs-sw rs-sw4" x="37" y="90" width="9" height="18" fill="#904FDC"/><path class="rs-ln rs-ln4" pathLength="1" stroke="#E9E4DA" d="M51 95 H66 M51 103 H61"/></g>
        <g class="rs-t rs-t5"><rect x="80" y="84" width="40" height="30" fill="#f7f6f3"/><rect class="rs-sw rs-sw5" x="85" y="90" width="9" height="18" fill="#57BE57"/><path class="rs-ln rs-ln5" pathLength="1" stroke="#E9E4DA" d="M99 95 H114 M99 103 H109"/></g>
        <g class="rs-t rs-t6"><rect x="128" y="84" width="40" height="30" fill="#f7f6f3"/><rect class="rs-sw rs-sw6" x="133" y="90" width="9" height="18" fill="#F2C345"/><path class="rs-ln rs-ln6" pathLength="1" stroke="#E9E4DA" d="M147 95 H162 M147 103 H157"/></g>
        <circle class="rs-badge" cx="166" cy="44" r="13" fill="#1C1C1C"/>
        <path class="rs-ck" pathLength="1" d="M160 44.5 L164.5 49 L172.5 39.5"/>
      </g>
    </svg>`
  };
  // each title strip hangs at its own slight angle
  const TILTS = [-2.4, 1.7, -1.3, 2.2, -1.9];
  $('#svcList').innerHTML = SERVICES.map((s, si) => `
    <article class="svc">
      <div class="svc-cell-art" style="background:${PALETTE[s.color].hex}"><div class="svc-art">${DOODLES[s.doodle]}</div></div>
      <div class="svc-body">
        <div class="svc-top"><span class="n" style="--c:${PALETTE[s.badge].hex}">${s.n}</span><h3 style="--tilt:${TILTS[si % TILTS.length]}deg">${esc(s.title)}</h3></div>
        <div class="svc-copy"><p class="svc-main">${esc(s.body)}</p>
          <div class="svc-hl"><h4 class="script">Recent Example${s.highlight.length > 1 ? 's' : ''}</h4>${s.highlight.map(h => `<p>${esc(h)}</p>`).join('')}</div></div>
      </div>
    </article>`).join('<div class="svc-gap" aria-hidden="true"></div>');
  /* WHAT I DO strips: each title is pinned at its left end (behind the number) and its free end lags as the page
     moves. A damped spring follows the scroll speed, so when scrolling stops the strip swings past level and settles. */
  {
    const strips = $$('#svcList .svc h3');
    let ang = 0, vel = 0, lastY = scrollY, lastT = performance.now(), sv = 0, running = false, seen = false;
    const K = 140, C = 7.5, GAIN = .0016, MAX = 4.5;   // spring stiffness, damping, deg per px/s of scroll, cap
    const step = now => {
      const dt = Math.min(.034, (now - lastT) / 1000); lastT = now;
      const y = scrollY, v = (y - lastY) / Math.max(dt, .001); lastY = y;
      sv += (v - sv) * Math.min(1, dt * 18);                    // smoothed scroll speed (px/s)
      const target = Math.max(-MAX, Math.min(MAX, sv * GAIN));  // scrolling down: free end trails low
      vel += ((target - ang) * K - vel * C) * dt; ang += vel * dt;
      strips.forEach(h => h.style.setProperty('--swing', ang.toFixed(3) + 'deg'));
      if (seen || Math.abs(ang) > .01 || Math.abs(vel) > .01 || Math.abs(sv) > 1) requestAnimationFrame(step);
      else { running = false; strips.forEach(h => h.style.setProperty('--swing', '0deg')); }
    };
    const wake = () => { if (!running) { running = true; lastT = performance.now(); lastY = scrollY; requestAnimationFrame(step); } };
    if (strips.length && !reduced) {
      new IntersectionObserver(es => { seen = es.some(e => e.isIntersecting) || strips.some(h => { const r = h.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }); if (seen) wake(); }).observe($('#svcList'));
      addEventListener('scroll', () => { if (seen) wake(); }, { passive: true });
    }
  }

  /* POLAROIDS on the pegboards hang from a pin: the same damped spring as the What I Do strips, so they swing a little
     about the pin while the page scrolls and settle once it stops. Neighbours swing the other way, a little less. */
  {
    const polas = $$('.pg-pola'), boards = [...new Set(polas.map(p => p.closest('.peg')))];
    let ang = 0, vel = 0, lastY = scrollY, lastT = performance.now(), sv = 0, running = false, seen = false, lastScroll = 0;
    const K = 90, C = 5, GAIN = .0011, MAX = 3;   // spring stiffness, damping, deg per px/s of scroll, cap
    const set = a => polas.forEach((p, i) => p.style.setProperty('--sw', (a * (i % 2 ? -.8 : 1)).toFixed(3) + 'deg'));
    const step = now => {
      const dt = Math.min(.034, (now - lastT) / 1000); lastT = now;
      const y = scrollY, v = (y - lastY) / Math.max(dt, .001); lastY = y;
      sv += (v - sv) * Math.min(1, dt * 18);
      const target = Math.max(-MAX, Math.min(MAX, sv * GAIN));
      vel += ((target - ang) * K - vel * C) * dt; ang += vel * dt;
      set(ang);
      if (now - lastScroll < 300 || Math.abs(ang) > .01 || Math.abs(vel) > .01 || Math.abs(sv) > 1) requestAnimationFrame(step);
      else { running = false; ang = vel = 0; set(0); }
    };
    const wake = () => { if (!running) { running = true; lastT = performance.now(); lastY = scrollY; requestAnimationFrame(step); } };
    if (polas.length && !reduced) {
      const vis = new Set();
      const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); seen = vis.size > 0; });
      boards.forEach(b => io.observe(b));
      addEventListener('scroll', () => { lastScroll = performance.now(); if (seen) wake(); }, { passive: true });
    }
  }

  /* Chrome ignores pathLength on <rect>, so drawn rects become rounded-rect paths */
  $$('.svc-art rect.dr').forEach(r => {
    const [x, y, w, h] = ['x', 'y', 'width', 'height'].map(a => +r.getAttribute(a));
    const k = Math.min(+(r.getAttribute('rx') || 0), w / 2, h / 2);
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    for (const a of r.attributes) if (!['x', 'y', 'width', 'height', 'rx'].includes(a.name)) p.setAttribute(a.name, a.value);
    p.setAttribute('d', `M${x + k} ${y} H${x + w - k} A${k} ${k} 0 0 1 ${x + w} ${y + k} V${y + h - k} A${k} ${k} 0 0 1 ${x + w - k} ${y + h} H${x + k} A${k} ${k} 0 0 1 ${x} ${y + h - k} V${y + k} A${k} ${k} 0 0 1 ${x + k} ${y} Z`);
    r.replaceWith(p);
  });
  const svcObs = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('play'); svcObs.unobserve(en.target); } }), { threshold: .45 });
  $$('.svc').forEach(el => {
    svcObs.observe(el);
    const art = $('.svc-art', el);
    const replay = () => { if (reduced || art.querySelector('.loop')) return; el.classList.remove('play'); void el.offsetWidth; el.classList.add('play'); };
    art.addEventListener('mouseenter', replay);
    art.addEventListener('click', replay);
  });

  /* "See the case study" underlines: keep the nav's wave spacing (px per half-wave), so longer links get more waves */
  const fitWaves = () => {
    const navW = navLinks.map(a => a.querySelector('.ul')?.getBoundingClientRect().width || 0).filter(w => w > 0);
    const half = navW.length ? navW.reduce((s, w) => s + w, 0) / navW.length / 4 : 21;
    $$('.feat .go .ul path').forEach(path => {
      const w = path.ownerSVGElement.getBoundingClientRect().width;
      if (w) path.setAttribute('d', waveN(Math.max(4, Math.round(w / half))));
    });
  };
  /* Footer links: the nav's underline (same wave spacing), revealed on hover, straightened with a bounce on click */
  const footLinks = $$('.foot-links a');
  footLinks.forEach(a => a.insertAdjacentHTML('beforeend', `<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path/></svg>`));
  const footN = a => Math.max(4, Math.round(a.querySelector('.ul').getBoundingClientRect().width / (navHalf() || 21)));
  const navHalf = () => { const ws = navLinks.map(a => a.querySelector('.ul')?.getBoundingClientRect().width || 0).filter(w => w > 0); return ws.length ? ws.reduce((t, w) => t + w, 0) / ws.length / 4 : 21; };
  const fitFoot = () => footLinks.forEach(a => { if (!a.classList.contains('active')) a.querySelector('path').setAttribute('d', waveN(footN(a))); });
  footLinks.forEach(a => a.addEventListener('click', () => {
    const path = a.querySelector('path'), n = footN(a);
    a.classList.add('active');
    if (reduced) path.setAttribute('d', waveN(n, 0));
    else { const t0 = performance.now(); const frame = now => { const t = Math.min(1, (now - t0) / 650); path.setAttribute('d', waveN(n, t < 1 ? Math.exp(-5 * t) * Math.cos(t * Math.PI * 2.5) : 0)); if (t < 1) requestAnimationFrame(frame); }; requestAnimationFrame(frame); }
    setTimeout(() => { a.classList.remove('active'); setTimeout(() => path.setAttribute('d', waveN(n)), 400); }, 1600);
  }));
  fitWaves(); fitFoot();
  addEventListener('resize', fitFoot);
  if (document.fonts) document.fonts.ready.then(fitFoot);
  if (document.fonts) document.fonts.ready.then(fitWaves);
  addEventListener('resize', fitWaves);

  /* TESTIMONIALS */
  /* icons from Morgan's current site, redrawn in two tones: .a is ink, .b is paper */
  const Q_ICONS = {
    cart: '<path class="b" d="M14.766 6.254a1.043 1.043 0 0 0-1.572-.11l-1.32 1.322-.788-.797a1.046 1.046 0 0 0-1.577.109L7.706 9.159h9.27z"/><path class="a" d="M18.135 14.15c-.913 0-1.697.556-2.055 1.35l-.876-.193 3.075-4.504a.5.5 0 0 0 .03-.508.48.48 0 0 0-.427-.264H6.994l-.23-.845A1.53 1.53 0 0 0 5.296 8.05H4.083a.487.487 0 0 0-.483.492c0 .271.216.492.483.492h1.212c.25 0 .472.17.539.416l2.436 8.954a.485.485 0 0 0 .465.36.48.48 0 0 0 .411-.233l1.895-3.132 4.83 1.064c.002 1.27 1.017 2.302 2.264 2.302 1.248 0 2.265-1.035 2.265-2.306s-1.016-2.306-2.265-2.306zm-9.23 2.902-.616-2.263 1.752.386zm9.23.726a1.306 1.306 0 0 1-1.277-1.1l1.175.258a.485.485 0 0 0 .575-.376.49.49 0 0 0-.37-.585l-1.178-.26c.234-.351.63-.582 1.076-.582.716 0 1.3.593 1.3 1.322s-.584 1.323-1.3 1.323"/>',
    briefcase: '<path class="a" d="M19.036 7.093H14.63v-.668c0-.935-.76-1.696-1.695-1.696h-1.869c-.934 0-1.695.761-1.695 1.696v.668H4.964a.764.764 0 0 0-.764.764v2.433s2.054 1.444 5.593 1.91v-.06c0-.745.603-1.348 1.347-1.348h1.72c.743 0 1.346.604 1.346 1.347v.06c3.536-.465 5.593-1.91 5.593-1.91V7.858a.764.764 0 0 0-.764-.764zm-8.492 0v-.668c0-.289.233-.522.522-.522h1.869c.288 0 .522.234.522.522v.668z"/><path class="b" d="M11.14 11.629h1.72a.51.51 0 0 1 .51.51v.865a.51.51 0 0 1-.51.51h-1.72a.51.51 0 0 1-.51-.51v-.865a.51.51 0 0 1 .51-.51"/><path class="a" d="m14.34 13.027-.136.017a1.34 1.34 0 0 1-1.344 1.307h-1.72a1.34 1.34 0 0 1-1.343-1.307l-.136-.017c-2.14-.284-3.769-.908-4.776-1.393v5.241c0 .66.55 1.196 1.223 1.196h11.786c.674 0 1.223-.536 1.223-1.196v-5.241c-1.007.485-2.635 1.11-4.776 1.393"/>',
    torch: '<path class="a" d="m13.347 19.937 1.053-6.136H9.6l1.046 6.106L12 21.001z"/><path class="b" d="M13.798 6.595c-.162.895-.847 1.4-1.067 1.21s.05-.68.212-1.022c.27-.57.345-1.266.332-1.879-.022-1.059-.845-2.235-1.854-2.504.648.915-.236 2.031-.81 2.844-.616.872-1.39 1.66-1.668 2.708-.158.598-.116 2.284 1.7 2.4-1.291-.803.495-3.008 1.262-3.855-.337.652-.77 2.285-.325 2.963.468.714 1.628.153 1.987-.488-.057.534-.218 1.075-.67 1.41.546-.015 1.086-.097 1.459-.515 1.045-1.174-.205-2.377-.56-3.273z"/><path class="a" d="M7.8 11.04h8.4v.623c0 .775-.609 1.403-1.36 1.403H9.16c-.751 0-1.36-.628-1.36-1.403z"/>'
  };
  $('#qTrack').innerHTML = TESTIMONIALS.map(t => `
    <figure class="q">
      <span class="q-pin" aria-hidden="true"></span>
      <img class="q-photo" src="${t.photo || ph(680, 750, t.color, t.name, 'Headshot · 680 × 750')}" alt="Headshot of ${esc(t.name)}" width="800" height="882" loading="lazy">
      <div class="q-top">
        <span class="q-icon" style="--hc:${PALETTE[t.color].hex}" aria-hidden="true"><svg viewBox="0 0 24 24">${Q_ICONS[t.icon]}</svg></span>
        <figcaption class="who">${esc(t.name)}<span>${esc(t.role)}</span></figcaption>
      </div>
      <blockquote>${t.paras.map(p => `<p>${esc(p)}</p>`).join('')}</blockquote>
    </figure>`).join('');

  /* 3 across: every card takes the height of the taller of the two shorter ones; the photo absorbs the difference
     (so the longest quote gets a shorter photo instead of making the whole row taller) */
  const qTrack = $('#qTrack'), qWide = matchMedia('(min-width: 901px)');
  const fitQuotes = () => {
    qTrack.classList.remove('fit'); qTrack.style.removeProperty('--qh');
    if (!qWide.matches) return;
    const hs = [...qTrack.children].map(q => q.offsetHeight).sort((a, b) => a - b);
    if (hs.length < 2) return;
    qTrack.style.setProperty('--qh', hs[hs.length - 2] + 'px');
    qTrack.classList.add('fit');
  };
  fitQuotes();
  if (document.fonts) document.fonts.ready.then(fitQuotes);
  addEventListener('resize', fitQuotes);

  /* TESTIMONIAL cards hang from a gold pin at the top: the same damped spring as the What I Do strips swings them a
     little about the pin while the page scrolls, and they settle back to a slightly crooked rest angle (--rest in CSS). */
  {
    const cards = $$('#qTrack .q');
    const F = [1, .8, -.9];   // each card swings its own way and amount (the first two together, so they never meet at the bottom)
    let ang = 0, vel = 0, lastY = scrollY, lastT = performance.now(), sv = 0, running = false, seen = false, lastScroll = 0;
    const K = 70, C = 4.2, GAIN = .0009, MAX = 2.2;   // spring stiffness, damping, deg per px/s of scroll, cap
    const set = a => cards.forEach((c, i) => c.style.setProperty('--sw', (a * F[i % F.length]).toFixed(3) + 'deg'));
    const step = now => {
      const dt = Math.min(.034, (now - lastT) / 1000); lastT = now;
      const y = scrollY, v = (y - lastY) / Math.max(dt, .001); lastY = y;
      sv += (v - sv) * Math.min(1, dt * 18);
      const target = Math.max(-MAX, Math.min(MAX, sv * GAIN));
      vel += ((target - ang) * K - vel * C) * dt; ang += vel * dt;
      set(ang);
      if (now - lastScroll < 300 || Math.abs(ang) > .005 || Math.abs(vel) > .005 || Math.abs(sv) > 1) requestAnimationFrame(step);
      else { running = false; ang = vel = 0; set(0); }
    };
    const wake = () => { if (!running) { running = true; lastT = performance.now(); lastY = scrollY; requestAnimationFrame(step); } };
    if (cards.length && !reduced) {
      new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; }).observe($('#qTrack'));
      addEventListener('scroll', () => { lastScroll = performance.now(); if (seen) wake(); }, { passive: true });
    }
  }

  /* RANGE GALLERY + DARK SIDE */
  const gal = $('#gallery'), grid = $('#grid'), darkToggle = $('#darkToggle');
  const st = { cat: 'all', dark: false };
  const pool = () => GALLERY.filter(g => g.tone === (st.dark ? 'neg' : 'pos'));
  const visible = () => pool().filter(g => st.cat === 'all' || g.cat === st.cat);
  /* Category filter: a custom dropdown (button + listbox) so the open list matches the site */
  const ddBtn = $('#catBtn'), ddList = $('#catList'), ddCur = $('#catCur');
  /* category badges: the icon in the category color on a page-colored circle, with the details cut out (even-odd fill) */
  const CAT_ICONS = {
    web: 'M5.6 4.6h12.8A1.6 1.6 0 0 1 20 6.2v8.6a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 14.8V6.2a1.6 1.6 0 0 1 1.6-1.6zM5.7 6.3v8.4h12.6V6.3zM10.9 16.4h2.2v2.3h-2.2zM8.9 18.7h6.2a.6.6 0 0 1 .6.6v.5H8.3v-.5a.6.6 0 0 1 .6-.6z',
    brand: 'M9.3 4h5.4v3.2H9.3zM8.9 8.2h6.2l1.6 5.2L12 20.6l-4.7-7.2zM12 11.6a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zM11.55 14.1v5h.9v-5z',
    print: 'M4.6 6.6h14.8a.9.9 0 0 1 .9.9v9a.9.9 0 0 1-.9.9H4.6a.9.9 0 0 1-.9-.9v-9a.9.9 0 0 1 .9-.9zM4.9 7.9 12 13.1l7.1-5.2v1.7L12 14.8 4.9 9.6z',
    digital: 'M9.1 4.8h5.8a1.6 1.6 0 0 1 1.6 1.6v11.2a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6V6.4a1.6 1.6 0 0 1 1.6-1.6zM8.9 6.5v9.8h6.2V6.5zM12 17.1a.65.65 0 1 0 0 1.3.65.65 0 0 0 0-1.3zM11 9.6v3.6l2.8-1.8z',
    other: 'M12 3.8a5.4 5.4 0 0 0-3.2 9.75c.5.38.85.95.85 1.6v.75h4.7v-.75c0-.65.35-1.22.85-1.6A5.4 5.4 0 0 0 12 3.8zM9.45 9a2.95 2.95 0 0 1 2.55-2.5v1.3a1.7 1.7 0 0 0-1.3 1.2zM9.65 17.1h4.7v1.1h-4.7zm.6 1.7h3.5a1.75 1.75 0 0 1-3.5 0z'
  };
  const CAT_COLOR = Object.fromEntries(CATS.filter(c => c.color != null).map(c => [c.id, PALETTE[c.color].hex]));
  const catBadge = g => st.cat === 'all' && CAT_ICONS[g.cat]
    ? catIcon(g.cat, 'cat-b') : '';
  const catIcon = (id, cls) => `<span class="${cls}" style="--hc:${CAT_COLOR[id]}" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${CAT_ICONS[id]}"/></svg></span>`;
  const availCats = () => { const p = pool(); return CATS.filter(c => c.id === 'all' || p.some(g => g.cat === c.id)).map(c => ({ ...c, n: c.id === 'all' ? p.length : p.filter(g => g.cat === c.id).length })); };
  const renderChips = () => {
    const cs = availCats();
    const cur = cs.find(c => c.id === st.cat) || cs[0];
    ddCur.innerHTML = `${CAT_ICONS[cur.id] ? catIcon(cur.id, 'cat-b dd-ic') : ''}${esc(cur.label)}<small>${cur.n}</small>`;
    ddList.innerHTML = cs.map(c => `<li role="option" id="opt-${c.id}" data-cat="${c.id}" aria-selected="${c.id === cur.id}"${CAT_COLOR[c.id] ? ` style="--hc:${CAT_COLOR[c.id]}"` : ''}>${esc(c.label)}<small>${c.n}</small></li>`).join('');
  };
  let ddActive = 0;
  const ddOpts = () => $$('[role=option]', ddList);
  const ddMark = i => { const o = ddOpts(); ddActive = (i + o.length) % o.length; o.forEach((x, k) => x.classList.toggle('act', k === ddActive)); ddList.setAttribute('aria-activedescendant', o[ddActive].id); };
  const ddOpen = () => { ddList.hidden = false; ddBtn.setAttribute('aria-expanded', 'true'); ddMark(Math.max(0, ddOpts().findIndex(o => o.dataset.cat === st.cat))); ddList.focus({ preventScroll: true }); };
  const ddClose = (refocus = true) => { if (ddList.hidden) return; ddList.hidden = true; ddBtn.setAttribute('aria-expanded', 'false'); if (refocus) ddBtn.focus({ preventScroll: true }); };
  const ddPick = cat => { st.cat = cat; renderGal(); ddClose(); };
  ddBtn.addEventListener('click', () => ddList.hidden ? ddOpen() : ddClose());
  ddBtn.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); ddOpen(); } });
  ddList.addEventListener('click', e => { const o = e.target.closest('[role=option]'); if (o) ddPick(o.dataset.cat); });
  ddList.addEventListener('mousemove', e => { const o = e.target.closest('[role=option]'); if (o) ddMark(ddOpts().indexOf(o)); });
  ddList.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); ddMark(ddActive + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); ddMark(ddActive - 1); }
    else if (e.key === 'Home') { e.preventDefault(); ddMark(0); }
    else if (e.key === 'End') { e.preventDefault(); ddMark(-1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ddPick(ddOpts()[ddActive].dataset.cat); }
    else if (e.key === 'Escape' || e.key === 'Tab') { if (e.key === 'Escape') e.preventDefault(); ddClose(e.key === 'Escape'); }
  });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('#catDD')) ddClose(false); });
  /* The gallery is a full-width window of columns that drift slowly upward (paused on hover).
     Each column holds its pieces twice, so sliding it up by half loops without a seam.
     Only the first copy of each piece is focusable; the repeats are hidden from screen readers. */
  const SHAPES = [1000, 800, 1067, 640, 1000, 900];   // placeholder heights (width 800) so the columns stagger
  const colCount = () => innerWidth >= 1280 ? 5 : innerWidth >= 960 ? 4 : innerWidth >= 600 ? 3 : 2;
  const card = (g, i, copy) => `
      <button class="card" data-i="${i}"${copy ? ' aria-hidden="true" tabindex="-1"' : ''}>
        <span class="thumb">${g.media && g.media.carousel && !reduced
          ? `<span class="g-car" style="--n:${g.views}"><img src="${g.strip}" alt="${copy ? '' : esc(g.title)}" loading="lazy"></span>`
          : g.cycle && !reduced
          ? `<span class="g-cyc" data-ph="${g.phase || 0}">${g.cycle.map((src, k) => `<img src="${src}" alt="${k || copy ? '' : esc(g.title)}" loading="lazy"${k ? '' : ' class="on"'}>`).join('')}</span>`
          : g.preview && !reduced
          ? `<video class="g-prev" muted loop playsinline preload="none" poster="${g.thumb}" style="--ar:${(g.media && g.media.ar) || 1}" aria-label="${copy ? '' : esc(g.title)}"><source src="${g.preview}.webm" type="video/webm"><source src="${g.preview}.mp4" type="video/mp4"></video>`
          : `<img src="${g.thumb || ph(800, SHAPES[GALLERY.indexOf(g) % SHAPES.length], g.color, g.title, CAT_LABEL[g.cat])}" alt="${copy ? '' : esc(g.title)}" loading="lazy">`}${g.video && !g.preview ? '<span class="play-b" aria-hidden="true">▶</span>' : ''}${catBadge(g)}
          <span class="info"><b>${esc(g.title)}</b><span class="m">${esc(CAT_LABEL[g.cat])} · ${esc(g.meta)}</span></span></span>
      </button>`;
  /* Cards with a `cycle` list crossfade through their images, one step every 2.8s.
     Cards with different phases (0-2) take turns, so neighbours never switch at the same moment. */
  let cycTick = 0;
  if (!reduced) setInterval(() => {
    if (document.hidden) return;
    const ph = String(cycTick++ % 3);
    document.querySelectorAll('.g-cyc').forEach(c => { if ((c.dataset.ph || '0') !== ph) return;
      const ims = c.children, k = [...ims].findIndex(im => im.classList.contains('on'));
      ims[k].classList.remove('on'); ims[(k + 1) % ims.length].classList.add('on'); });
  }, 2800 / 3);
  let lastCols = 0;
  const renderGrid = () => {
    const v = visible();
    lastCols = colCount();
    if (!v.length) { grid.innerHTML = `<p class="empty">Nothing in this category on the ${st.dark ? 'dark' : 'light'} side yet.</p>`; return; }
    // repeat short lists so every column has enough pieces to keep moving
    const seq = [];
    while (seq.length < Math.max(v.length, lastCols * 4)) v.forEach((g, i) => seq.push({ g, i, copy: seq.length >= v.length }));
    const cols = Array.from({ length: lastCols }, () => []);
    seq.forEach((x, k) => cols[k % lastCols].push(x));
    grid.innerHTML = cols.map(c => `<div class="g-col"><div class="g-track">${
      c.map(x => card(x.g, x.i, x.copy)).join('') + c.map(x => card(x.g, x.i, true)).join('')}</div></div>`).join('');
    sizeTracks();
    watchPreviews();
  };
  /* animated pieces play a short silent loop on their card, but only while that card is on screen
     (the columns drift, so cards come and go); off screen they pause. Reduced motion keeps the still. */
  let prevObs = null;
  const inView = new Set();
  const syncPreviews = () => $$('video.g-prev', grid).forEach(v => {
    if (gal.classList.contains('on') && inView.has(v)) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  });
  const watchPreviews = () => {
    prevObs?.disconnect(); inView.clear();
    const vids = $$('video.g-prev', grid);
    if (!vids.length) return;
    prevObs = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)); syncPreviews(); },
      { rootMargin: '150px 0px' });
    vids.forEach(v => prevObs.observe(v));
  };
  const SPEED = 22;   // px per second
  const sizeTracks = () => $$('.g-track', grid).forEach((t, n) => {
    const dur = t.scrollHeight / 2 / SPEED;
    t.style.animationDuration = dur + 's';
    t.style.animationDelay = -(dur * ((n * .37) % 1)) + 's';   // each column starts at a different point
  });
  grid.addEventListener('load', e => { if (e.target.tagName === 'IMG') { clearTimeout(grid._t); grid._t = setTimeout(sizeTracks, 120); } }, true);
  addEventListener('resize', () => { if (colCount() !== lastCols) renderGrid(); else sizeTracks(); });
  // the images are fixed behind the page: only show and animate them while the gallery's window is on screen
  new IntersectionObserver(es => es.forEach(en => { gal.classList.toggle('on', en.isIntersecting); syncPreviews(); })).observe(gal);
  const renderGal = () => { renderChips(); renderGrid(); };
  grid.addEventListener('click', e => {
    const b = e.target.closest('.card'); if (!b) return;
    // a card that cycles through several pieces opens on the one it is showing
    const cyc = b.querySelector('.g-cyc'), on = cyc ? [...cyc.children].findIndex(im => im.classList.contains('on')) : 0;
    lbOpen(visible(), +b.dataset.i, true, Math.max(0, on));
  });
  darkToggle.addEventListener('change', () => {
    st.dark = darkToggle.checked;
    gal.classList.toggle('ds', st.dark);
    if (!pool().some(g => st.cat === 'all' || g.cat === st.cat)) st.cat = 'all';
    renderGal();
  });
  $$('.see').forEach(a => a.addEventListener('click', () => {
    st.cat = a.dataset.cat;
    if (st.dark) { st.dark = false; darkToggle.checked = false; gal.classList.remove('ds'); }
    renderGal();
  }));
  renderGal();

  /* Open a piece straight from a shared link, e.g. #piece-14 */
  const fromHash = () => {
    const id = location.hash.slice(1);
    const g = GALLERY.find(x => x.id === id);
    if (!g) return;
    st.dark = g.tone === 'neg'; darkToggle.checked = st.dark; gal.classList.toggle('ds', st.dark);
    st.cat = 'all'; renderGal();
    const v = visible();
    lbOpen(v, v.indexOf(g), true);
  };
  fromHash();
  window.addEventListener('hashchange', fromHash);

  /* FOOTER: copy email, contact form */
  $('#copyEmail').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#email').textContent.trim()); toast('Email copied!'); }
    catch { toast('Couldn’t copy. The address is right there to select.'); }
  });
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, msg = $('#formMsg');
    const bad = [...f.elements].find(el => el.required && !el.value.trim() || el.type === 'email' && el.value && !/^\S+@\S+\.\S+$/.test(el.value));
    if (bad) { msg.textContent = 'Fill in your name, a real email and a message, please!'; bad.focus(); return; }
    // Netlify Forms: posted to the site root, Netlify emails each submission (set the address under Notifications)
    const btn = f.querySelector('button[type=submit]');
    btn.disabled = true; msg.textContent = 'Sending...';
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString() })
      .then(r => { if (!r.ok) throw new Error(r.status); f.reset(); msg.textContent = 'Sent! Thanks for reaching out, I’ll get back to you shortly.'; })
      .catch(() => { msg.textContent = 'Hmm, that didn’t go through. Try again, or email me at MorganMakesGood@gmail.com.'; })
      .finally(() => { btn.disabled = false; });
  });

  /* Gallery snap, done gently: CSS scroll snap was catching long free-spin scrolls, so instead this only
     settles the page onto the gallery when a scroll comes to rest just above or below its top edge. */
  const galSnap = $('#gallery');
  if (galSnap) {
    let snapT;
    addEventListener('scroll', () => {
      clearTimeout(snapT);
      snapT = setTimeout(() => {
        const off = galSnap.getBoundingClientRect().top;
        if (Math.abs(off) > 2 && Math.abs(off) < 90) scrollTo({ top: scrollY + off, behavior: reduced ? 'auto' : 'smooth' });
      }, 160);
    }, { passive: true });
  }
}
