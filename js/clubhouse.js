/* THE SECRET CLUBHOUSE: paper fortune teller.
   Pick a number n and it opens n times, alternating vertical and horizontal
   with a closed frame between each (3 = vertical, closed, horizontal, closed, vertical).
   Then pick one of the four colors showing. For now that announces the color and fires
   a "fortune:pick" event with the palette index; later it opens a random project
   in that color in the lightbox. */
(() => {
  /* nav: same links as the main page, with the mobile menu and wavy underlines */
  const nav = document.querySelector('.nav'), menuBtn = nav.querySelector('.menu-btn');
  menuBtn.addEventListener('click', () => { const o = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
  nav.querySelectorAll('#navlinks a:not(.nav-home)').forEach(a => a.insertAdjacentHTML('beforeend',
    '<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 6 C 10 0, 18 12, 26 6 S 42 0, 50 6 S 66 12, 74 6 S 90 0, 98 6"/></svg>'));

  /* page background: the gold holo fill, painted small (one canvas pixel per 8 screen pixels),
     scaled up smoothly with grain on top; it drifts slowly unless motion is turned off */
  const bgEl = document.querySelector('.club-holo');
  if (bgEl && window.paintHolo) {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cv = document.createElement('canvas'), cx = cv.getContext('2d');
    bgEl.appendChild(cv);
    const gc = document.createElement('canvas'); gc.width = gc.height = 160;
    const gx = gc.getContext('2d'), gd = gx.createImageData(160, 160);
    for (let i = 0; i < gd.data.length; i += 4) { const v = Math.random() * 255 | 0; gd.data[i] = gd.data[i + 1] = gd.data[i + 2] = v; gd.data[i + 3] = 255; }
    gx.putImageData(gd, 0, 0); bgEl.style.setProperty('--grain', `url(${gc.toDataURL()})`);
    let t = 8, last = 0;
    const size = () => { cv.width = Math.max(8, Math.round(innerWidth / 8)); cv.height = Math.max(6, Math.round(innerHeight / 8)); window.paintHolo(cx, cv.width, cv.height, t); };
    size(); addEventListener('resize', size);
    const tick = now => {
      if (!document.hidden && now - last > 40) { t += Math.min(now - last, 100) / 1000; last = now; window.paintHolo(cx, cv.width, cv.height, t); }
      requestAnimationFrame(tick);
    };
    if (!still) requestAnimationFrame(n => { last = n; tick(n); });
  }

  const ft = document.getElementById('ft');
  if (!ft) return;
  const frames = Object.fromEntries([...ft.querySelectorAll('.ft-frame')].map(f => [f.dataset.frame, f]));
  const step = document.getElementById('ftStep');
  const msg = document.getElementById('ftMsg');
  const again = document.getElementById('ftAgain');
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
    msg.textContent = ''; again.hidden = true;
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
    again.hidden = false;
    end.querySelector('.ft-c').focus({ preventScroll: true });
  };

  const pickColor = i => {
    const p = PALETTE[i];
    msg.innerHTML = `<span class="sw" style="--sw:${p.hex}"></span>${p.name} it is!`;
    msg.insertAdjacentHTML('beforeend', '<br><span class="sub" style="font:inherit;font-family:var(--body);font-size:17px">Soon this will open a surprise project in that color.</span>');
    ft.dispatchEvent(new CustomEvent('fortune:pick', { bubbles: true, detail: { color: i, name: p.name, hex: p.hex } }));
  };

  const reset = () => {
    show('closed');
    ft.classList.remove('ready');
    msg.textContent = ''; again.hidden = true;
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
