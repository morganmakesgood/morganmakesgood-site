/* CASE STUDY PAGE: builds case.html?p=<slug> from CASES (js/cases.js).
   Showcase First layout: hero, then the design sets, then the story (Problem, Solution, Results) in three columns,
   the callout, and a link to the next case study. Every design opens bigger in the zoom viewer,
   with arrows to step through the whole page. The footer is the same as the home page's. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');   // **bold** in the copy
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // nav menu (same as the main page)
  const nav = $('.nav'), menuBtn = $('.menu-btn');
  menuBtn.addEventListener('click', () => { const o = nav.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });

  const q = new URLSearchParams(location.search);
  const slug = CASES[q.get('p')] ? q.get('p') : CASE_ORDER[0];
  const c = CASES[slug], hex = PALETTE[c.color].hex;
  const url = p => `case.html?p=${p}${q.get('story') ? '&story=' + q.get('story') : ''}`;   // keeps the story look being compared
  document.title = `${c.title} Case Study — Morgan Makes Good`;
  document.body.style.setProperty('--cc', hex);

  /* MEDIA: a path with no extension is a video (.webm/.mp4 + .jpg poster), anything else an image */
  const isVid = p => !/\.[a-z0-9]+$/i.test(p);
  const media = (p, alt) => isVid(p)
    ? `<video muted loop playsinline preload="none" poster="${p}.jpg" aria-label="${esc(alt)}"><source src="${p}.webm" type="video/webm"><source src="${p}.mp4" type="video/mp4"></video>`
    : `<img src="${p}" alt="${esc(alt)}" loading="lazy" decoding="async">`;

  /* ZOOM: every [data-z] opens in the viewer; Z holds what each one shows */
  const Z = [];
  let curSet = 0;   // the set being built, so the lightbox arrows step through that set's pieces
  const zoomable = (inner, p, cap, cls = '') => {
    Z.push({ p, cap, g: curSet });
    return `<button type="button" class="z ${cls}" data-z="${Z.length - 1}" aria-label="See ${esc(cap)} bigger">${inner}</button>`;
  };

  /* DESIGN SETS */
  const tag = (t, r = 0) => `<span class="cs-tag" style="--r:${r}deg">${esc(t)}</span>`;
  /* LIVE PAGE: a full-length page image, its looping animations on top, and the Dashboard's line reveals */
  const livePage = (key, m, big) => {
    const L = LIVE_PAGES[`${key}-${m}`], f = LIVE_DIR + `${key}-${m}`;
    const img = big
      ? `<img src="${f}.webp" alt="" decoding="async">`
      : `<img src="${f}-sm.webp" srcset="${f}-sm.webp ${m === 'd' ? 1000 : 400}w, ${f}.webp ${m === 'd' ? 2160 : 780}w" sizes="${m === 'd' ? '(min-width: 1100px) 980px, 90vw' : '240px'}" alt="" loading="lazy" decoding="async">`;
    const lines = L.layers.map(([k, x, y, w, h, ex, ey, ew, eh, mk]) =>
      `<span class="pg-ln" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;-webkit-mask-image:url('${LIVE_DIR + mk}');mask-image:url('${LIVE_DIR + mk}')" aria-hidden="true"><i class="ln-${k}" style="left:${ex}%;top:${ey}%;width:${ew}%;height:${eh}%"></i></span>`).join('');
    const reveals = L.reveals.map(({ s: [x, y, w, h], c }) => {
      const hole = c ? `;clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${c[0]}% ${c[1]}%,${c[0]}% ${c[3]}%,${c[2]}% ${c[3]}%,${c[2]}% ${c[1]}%,${c[0]}% ${c[1]}%)` : '';
      return `<span class="pg-reveal" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%${hole}" aria-hidden="true"></span>`;
    }).join('');
    return `<span class="pg" style="--W:${L.w};aspect-ratio:${L.w}/${L.h}">${img}${lines}${reveals}</span>`;
  };
  const STAR = 'M12 0 C 12.8 8, 16 11.2, 24 12 C 16 12.8, 12.8 16, 12 24 C 11.2 16, 8 12.8, 0 12 C 8 11.2, 11.2 8, 12 0 Z';
  const web = (s, si) => {
    const panes = s.pages.map((pg, i) => {
      let desk = '', mob = '';
      if (pg.live) {
        Z.push({ live: pg.live, cap: pg.name, g: curSet });   // one entry per page; the frames pick Desktop or Mobile
        desk = `<div class="z desk pz" data-z="${Z.length - 1}" data-v="d"><span class="browser"><span class="dots"><i></i><i></i><i></i></span><span class="scr" tabindex="0" aria-label="${esc(pg.name)} page, desktop. Scrolls.">${livePage(pg.live, 'd')}</span></span></div>`;
        mob = `<div class="z mob pz" data-z="${Z.length - 1}" data-v="m"><span class="phone"><span class="scr" tabindex="0" aria-label="${esc(pg.name)} page, phone. Scrolls.">${livePage(pg.live, 'm')}</span></span></div>`;
      } else {
        desk = pg.desk ? zoomable(`<span class="browser"><span class="dots"><i></i><i></i><i></i></span>${media(pg.desk, pg.name + ', desktop')}</span>`, pg.deskHi || pg.desk, `${pg.name} Page, Desktop`, 'desk') : '';
        mob = pg.mob ? zoomable(`<span class="phone">${media(pg.mob, pg.name + ', mobile')}</span>`, pg.mobHi || pg.mob, `${pg.name} Page, Mobile`, 'mob') : '';
      }
      return `
      <div class="web-pane${(pg.live || pg.desk && pg.mob) ? ' both' : ''}${pg.live ? ' live' : ''}" data-pane="${i}"${i ? ' hidden' : ''} aria-label="${esc(pg.name)}">${desk}${mob}</div>`;
    }).join('');
    /* page indicator below the views: arrows either side of fun-fact style dots, with the page name under them */
    const dots = s.pages.map((pg, i) => `<button type="button" data-pg="${i}" aria-label="${esc(pg.name)}, page ${i + 1} of ${s.pages.length}" aria-current="${!i}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle class="ring" cx="12" cy="12" r="7"/><path class="star" d="${STAR}"/></svg></button>`).join('');
    const nav = s.pages.length < 2 ? '' : `
      <div class="web-nav" role="group" aria-label="${esc(s.label)} pages">
        <button type="button" class="web-step prev" data-step="-1" aria-label="Previous page"><span class="go-arr" aria-hidden="true">←</span></button>
        <div class="web-ind"><div class="ff-dots web-dots">${dots}</div><p class="web-name" aria-live="polite">${esc(s.pages[0].name)}</p></div>
        <button type="button" class="web-step next" data-step="1" aria-label="Next page"><span class="go-arr" aria-hidden="true">→</span></button>
      </div>`;
    return `<div class="web" data-web="${si}">${panes}${nav}</div>`;
  };
  /* the line under a website set's label */
  const webHint = s => s.kind === 'web' ? `<p class="web-hint">${s.pages.some(p => p.live) ? 'Scroll inside each page, or click to open it full size.' : 'Click a page to open it full size.'}</p>` : '';
  const ads = s => s.flights.map(f => `
    <div class="flight"><h4>${esc(f.name)}</h4><div class="flight-row">${f.ads.map(a => {
      const [w, h] = a.size.split('x').map(Number);
      return `<figure style="--w:${w};--h:${h}">${zoomable(media(a.src, `${f.name}, ${a.size}`), a.hi || a.src, `${f.name}, ${a.size}`)}<figcaption>${a.size}</figcaption></figure>`;
    }).join('')}</div></div>`).join('');
  const print = s => `<div class="prints">${s.items.map(it => `<figure class="${it.wide ? 'wide' : ''}">${zoomable(media(it.src, it.cap), it.hi || it.src, it.cap)}<figcaption>${esc(it.cap)}</figcaption></figure>`).join('')}</div>`;
  const mailer = s => s.items.map(it => `
    <div class="mailer"><h4>${esc(it.cap)}</h4><div class="mailer-row">
      <figure>${zoomable(media(it.cover, it.cap + ', outside'), it.cover, it.cap + ', Outside')}<figcaption>Outside</figcaption></figure>
      <figure>${zoomable(media(it.inside, it.cap + ', inside'), it.inside, it.cap + ', Inside')}<figcaption>Inside</figcaption></figure>
    </div></div>`).join('');
  const icons = s => `<div class="icons${s.items.length > 2 ? ' grid' : ' strips'}" style="--ib:${s.bg}">${s.items.map(it =>
    zoomable(`<img src="${it.src}" alt="${esc(it.cap)} icon" loading="lazy">`, it.src, s.items.length > 2 ? `Icon: ${it.cap}` : it.cap)).join('')}</div>`;
  const KIND = { web, ads, print, mailer, icons };
  const setHTML = (s, si) => (curSet = si, `
    <section class="cs-set reveal" aria-label="${esc(s.label)}">
      <header class="cs-set-head">${tag(s.label, si % 2 ? 1.6 : -1.8)}${s.note ? `<span class="cs-note">${esc(s.note)}</span>` : ''}</header>${webHint(s)}
      ${KIND[s.kind](s, si)}
    </section>`);

  /* STORY: three looks to compare, picked with ?story=a|b|c (a is the default).
     a: each title on an ink strip pinned up by a gold holo number, like What I Do.
     b: cards that come in askew and straighten up, like The Morgan Special.
     c: cards hung from a gold holo pin, like the testimonials. */
  const CH = [['problem', 'The Problem', 0], ['solution', 'The Solution', 3], ['results', 'The Results', 5]];
  const STORY = ['a', 'b', 'c'].includes(q.get('story')) ? q.get('story') : 'a';
  const TILT = [-2, 1.6, -1.2];
  const chapter = ([k, h, col], i) => {
    const n = String(i + 1).padStart(2, '0'), body = c[k].map(p => `<p>${md(p)}</p>`).join('');
    if (STORY === 'a') return `
    <section class="cs-ch st-a reveal" aria-labelledby="ch-${k}">
      <div class="st-top"><span class="st-n" aria-hidden="true">${n}</span><h2 id="ch-${k}" class="st-strip" style="--tilt:${TILT[i]}deg">${h}</h2></div>
      <div class="st-body">${body}</div>
    </section>`;
    if (STORY === 'b') return `
    <section class="cs-ch st-b" aria-labelledby="ch-${k}">
      <div class="st-head"><span class="st-n" aria-hidden="true">${n}</span><h2 id="ch-${k}" class="cs-ch-h">${h}</h2></div>
      <div class="st-body">${body}</div>
    </section>`;
    return `
    <section class="cs-ch st-c reveal" aria-labelledby="ch-${k}">
      <span class="st-pin" aria-hidden="true"></span>
      <h2 id="ch-${k}" class="cs-ch-h"><span class="dot" style="--d:${PALETTE[col].hex}"></span>${h}</h2>
      ${body}
    </section>`;
  };
  const callout = () => !c.callout ? '' : c.callout.kind === 'stat'
    ? `<aside class="cs-call stat reveal"><span class="big-n">${esc(c.callout.big)}</span><span class="call-t">${esc(c.callout.text)}</span></aside>`
    : `<aside class="cs-call quote reveal"><blockquote>“${esc(c.callout.text)}”</blockquote><span class="call-t">${esc(c.callout.by)}</span></aside>`;

  const hero = `
    <section class="cs-hero band">
      <div class="cs-hero-in">
        <a class="cs-back" href="index.html#work"><span class="go-arr gold" aria-hidden="true">←</span>All Selected Work<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 6 C 10 0, 18 12, 26 6 S 42 0, 50 6 S 66 12, 74 6 S 90 0, 98 6"/></svg></a>
        <p class="script cs-eyebrow">A Case Study</p>
        <h1 class="cs-title">${esc(c.title)}</h1>
        <p class="cs-lede">${esc(c.lede)}</p>
        <ul class="cs-tags">${c.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>
      <div class="cs-badge" style="--lb:${c.logoBg}">${c.logo ? `<img src="${c.logo}" alt="${esc(c.title)} logo"${c.logoFull ? ' class="full"' : ''}>` : `<span>${esc(c.title)}</span>`}</div>
    </section>`;

  const i = CASE_ORDER.indexOf(slug), nx = CASE_ORDER[(i + 1) % CASE_ORDER.length];
  const next = `
    <section class="cs-next band">
      <a href="${url(nx)}" style="--nc:${PALETTE[CASES[nx].color].hex}">
        <span class="script">Next Case Study</span>
        <span class="cs-next-t">${esc(CASES[nx].title)} <span class="arr">→</span></span>
      </a>
    </section>`;

  const body = `<div class="cs-show band">${c.sets.map(setHTML).join('')}</div>
    <div class="cs-story band story-${STORY}"><div class="cs-cols">${CH.map(chapter).join('')}</div>${callout()}</div>`;
  $('#main').innerHTML = hero + body + next;

  /* footer reveal, as on home: pin the page's bottom edge to the bottom of the screen so the footer slides up over it */
  const mainEl = $('#main');
  const pin = () => mainEl.style.setProperty('--stick', Math.min(0, innerHeight - mainEl.offsetHeight) + 'px');
  new ResizeObserver(pin).observe(mainEl); addEventListener('resize', pin); pin();

  /* website pages: the dots jump to a page, the arrows step (and wrap) */
  $$('.web').forEach(w => {
    const panes = $$('[data-pane]', w), dots = $$('[data-pg]', w), name = $('.web-name', w);
    let at = 0;
    const show = i => {
      at = (i + panes.length) % panes.length;
      panes.forEach((p, k) => { p.hidden = k !== at; });
      dots.forEach((d, k) => d.setAttribute('aria-current', k === at));
      if (name) name.textContent = panes[at].getAttribute('aria-label');
      playVisible();
    };
    w.addEventListener('click', e => {
      const d = e.target.closest('[data-pg]'), st = e.target.closest('[data-step]');
      if (d) show(+d.dataset.pg); else if (st) show(at + +st.dataset.step);
    });
  });

  /* STORY motion */
  if (STORY === 'b') {
    const cards = $$('.st-b');
    if (reduced) cards.forEach(el => el.classList.add('in'));
    else {
      const io = new IntersectionObserver(es => es.forEach(en => {
        if (en.intersectionRatio >= .3) en.target.classList.add('in');
        else if (!en.isIntersecting) en.target.classList.remove('in');
      }), { threshold: [0, .3] });
      cards.forEach(el => io.observe(el));
    }
  }
  if ((STORY === 'a' || STORY === 'c') && !reduced) {
    /* the damped spring from the home page: things lag behind the scroll, swing past level when it stops, and settle */
    const els = STORY === 'a' ? $$('.st-strip') : $$('.st-c'), prop = STORY === 'a' ? '--swing' : '--sw';
    const F = STORY === 'a' ? [1, 1, 1] : [1, .8, -.9];
    const [K, C, GAIN, MAX] = STORY === 'a' ? [140, 7.5, .0016, 4.5] : [70, 4.2, .0009, 2.2];
    let ang = 0, vel = 0, lastY = scrollY, lastT = 0, sv = 0, running = false, seen = false, lastScroll = 0;
    const set = a => els.forEach((e, i) => e.style.setProperty(prop, (a * F[i % 3]).toFixed(3) + 'deg'));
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
    if (els.length) {
      new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; }).observe($('.cs-story'));
      addEventListener('scroll', () => { lastScroll = performance.now(); if (seen) wake(); }, { passive: true });
    }
  }

  /* videos play only while on screen */
  const vio = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting && !reduced && !en.target.closest('[hidden]')) en.target.play().catch(() => {}); else en.target.pause();
  }), { threshold: .2 });
  $$('#main video').forEach(v => vio.observe(v));
  const playVisible = () => $$('#main video').forEach(v => { vio.unobserve(v); vio.observe(v); });

  /* Dashboard line reveal: like the real site, the lines open up when a still scrolls into view and close again when it leaves */
  const rvio = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle('inview', en.isIntersecting)), { threshold: .25 });
  const watchLive = el => {
    $$('.pg-reveal', el).forEach(r => reduced ? r.classList.add('inview') : rvio.observe(r));
  };
  $$('#main .pg-reveal').forEach(r => reduced ? r.classList.add('inview') : rvio.observe(r));

  /* sections rise in as they scroll into view */
  if (reduced) $$('.reveal').forEach(el => el.classList.add('in'));
  else {
    const rio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); } }), { threshold: .12 });
    $$('.reveal').forEach(el => rio.observe(el));
  }

  /* LIGHTBOX: the same look and layout as the gallery's on the home page. Web pages get Desktop / Mobile tabs;
     the arrows (styled like "See The Case Study") step to the next page or piece in the same set. */
  const lb = $('#lightbox'), stage = $('#lbStage'), pagesEl = $('#lbPages');
  const waveD = amp => {
    const u = y => (6 + y * amp).toFixed(2), dn = u(6), up = u(-6);
    return `M2 6 C 10 ${up}, 18 ${dn}, 26 6 S 42 ${up}, 50 6 S 66 ${dn}, 74 6 S 90 ${up}, 98 6`;
  };
  const straighten = path => {   // the wavy underline settles straight with a bounce, as in the gallery
    if (reduced) { path.setAttribute('d', waveD(0)); return; }
    const t0 = performance.now();
    const frame = now => {
      const t = Math.min(1, (now - t0) / 650), amp = Math.exp(-5 * t) * Math.cos(t * Math.PI * 2.5);
      path.setAttribute('d', waveD(t < 1 ? amp : 0));
      if (t < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  const tabC = c.color === 7 ? 'var(--yellow)' : hex;   // black would vanish on the dark lightbox
  let at = 0, view = 'd', lbReturn = null;
  const group = () => Z.map((z, i) => i).filter(i => Z[i].g === Z[at].g);
  const liveStage = z => {
    stage.innerHTML = `<div class="lb-scroll lb-${view === 'd' ? 'desktop' : 'mobile'}"><div class="lb-page">${livePage(z.live, view, true)}</div></div>`;
    watchLive(stage);
  };
  const render = () => {
    const z = Z[at], g = group(), k = g.indexOf(at), set = c.sets[z.g];
    if (z.live) liveStage(z);
    else stage.innerHTML = isVid(z.p)
      ? `<video class="lb-video" autoplay muted loop playsinline poster="${z.p}.jpg"><source src="${z.p}.webm" type="video/webm"><source src="${z.p}.mp4" type="video/mp4"></video>`
      : `<img src="${z.p}" alt="${esc(z.cap)}">`;
    const arrow = (d, label) => g.length < 2 ? '' :
      `<button type="button" class="lb-step ${d < 0 ? 'prev' : 'next'}" data-step="${d}" aria-label="${label}: ${esc(Z[g[(k + d + g.length) % g.length]].cap)}"><span class="go-arr" aria-hidden="true">${d < 0 ? '←' : '→'}</span></button>`;
    const tabs = !z.live ? '' : ['d', 'm'].map(v => `<button type="button" class="lb-tab${v === view ? ' active' : ''}" data-v="${v}" aria-current="${v === view}" style="--c: ${tabC}">${v === 'd' ? 'Desktop' : 'Mobile'}<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="${waveD(v === view ? 0 : 1)}"/></svg></button>`).join('');
    pagesEl.innerHTML = arrow(-1, z.live ? 'Previous page' : 'Previous') + tabs + arrow(1, z.live ? 'Next page' : 'Next');
    $('#lbTitle').textContent = z.cap;
    $('#lbMeta').textContent = [c.title, set.label, g.length > 1 ? `${k + 1} of ${g.length}` : ''].filter(Boolean).join(' · ');
  };
  const step = d => { const g = group(); if (g.length < 2) return; at = g[(g.indexOf(at) + d + g.length) % g.length]; render(); };
  const setView = v => {
    if (v === view || !Z[at].live) return;
    view = v;
    $$('.lb-tab', pagesEl).forEach(b => {
      const on = b.dataset.v === v, path = b.querySelector('path');
      b.classList.toggle('active', on); b.setAttribute('aria-current', on);
      if (on) straighten(path); else path.setAttribute('d', waveD(1));
    });
    liveStage(Z[at]);
  };
  $('#main').addEventListener('click', e => {
    const b = e.target.closest('[data-z]'); if (!b) return;
    at = +b.dataset.z;
    view = b.dataset.v || (matchMedia('(max-width: 760px)').matches ? 'm' : 'd');
    lbReturn = document.activeElement;
    render(); lb.showModal();
  });
  $('#lbClose').addEventListener('click', () => lb.close());
  pagesEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.step) step(+b.dataset.step); else setView(b.dataset.v); });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-stage')) lb.close(); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  let sx = null, sy = null;
  stage.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
  stage.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  });
  lb.addEventListener('close', () => { $$('.pg-reveal', stage).forEach(r => rvio.unobserve(r)); stage.innerHTML = ''; lbReturn?.focus?.({ preventScroll: true }); });

  /* FOOTER: copy email, contact form (same as the home page) */
  const toastEl = $('#toast'); let toastT;
  const toast = msg => { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 3200); };
  $('#copyEmail').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#email').textContent.trim()); toast('Email copied!'); }
    catch { toast('Couldn’t copy. The address is right there to select.'); }
  });
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, msg = $('#formMsg');
    const bad = [...f.elements].find(el => el.required && !el.value.trim() || el.type === 'email' && el.value && !/^\S+@\S+\.\S+$/.test(el.value));
    if (bad) { msg.textContent = 'Fill in your name, a real email and a message, please!'; bad.focus(); return; }
    // Netlify Forms: the same "contact" form as the home page, posted to the site root
    const btn = f.querySelector('button[type=submit]');
    btn.disabled = true; msg.textContent = 'Sending...';
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(f)).toString() })
      .then(r => { if (!r.ok) throw new Error(r.status); f.reset(); msg.textContent = 'Sent! Thanks for reaching out, I’ll get back to you shortly.'; })
      .catch(() => { msg.textContent = 'Hmm, that didn’t go through. Try again, or email me at MorganMakesGood@gmail.com.'; })
      .finally(() => { btn.disabled = false; });
  });
})();
