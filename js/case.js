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
  const url = p => `case.html?p=${p}`;
  document.title = `${c.title} Case Study — Morgan Makes Good`;
  document.body.style.setProperty('--cc', hex);

  /* MEDIA: a path with no extension is a video (.webm/.mp4 + .jpg poster), anything else an image */
  const isVid = p => !/\.[a-z0-9]+$/i.test(p);
  const media = (p, alt) => isVid(p)
    ? `<video muted loop playsinline preload="none" poster="${p}.jpg" aria-label="${esc(alt)}"><source src="${p}.webm" type="video/webm"><source src="${p}.mp4" type="video/mp4"></video>`
    : `<img src="${p}" alt="${esc(alt)}" loading="lazy" decoding="async">`;

  /* ZOOM: every [data-z] opens in the viewer; Z holds what each one shows */
  const Z = [];
  const zoomable = (inner, p, cap, cls = '') => {
    Z.push({ p, cap });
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
    const loops = L.loops.map(([x, y, w, h, v]) =>
      `<video class="pg-loop" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" muted loop playsinline preload="none" aria-hidden="true"><source src="${LIVE_DIR + v}.mp4" type="video/mp4"></video>`).join('');
    const reveals = L.reveals.map(({ s: [x, y, w, h], c }) => {
      const hole = c ? `;clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${c[0]}% ${c[1]}%,${c[0]}% ${c[3]}%,${c[2]}% ${c[3]}%,${c[2]}% ${c[1]}%,${c[0]}% ${c[1]}%)` : '';
      return `<span class="pg-reveal" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%${hole}" aria-hidden="true"></span>`;
    }).join('');
    return `<span class="pg" style="--W:${L.w};aspect-ratio:${L.w}/${L.h}">${img}${loops}${reveals}</span>`;
  };
  const web = (s, si) => {
    const tabs = s.pages.map((pg, i) => `<button type="button" role="tab" aria-selected="${!i}" data-pg="${i}">${esc(pg.name)}</button>`).join('');
    const panes = s.pages.map((pg, i) => {
      let desk = '', mob = '';
      if (pg.live) {
        Z.push({ live: pg.live, m: 'd', cap: `${pg.name} Page, Desktop` });
        desk = `<div class="z desk pz" data-z="${Z.length - 1}"><span class="browser"><span class="dots"><i></i><i></i><i></i></span><span class="scr" tabindex="0" aria-label="${esc(pg.name)} page, desktop. Scrolls.">${livePage(pg.live, 'd')}</span></span><button type="button" class="pz-open">Open Full Page</button></div>`;
        Z.push({ live: pg.live, m: 'm', cap: `${pg.name} Page, Phone` });
        mob = `<div class="z mob pz" data-z="${Z.length - 1}"><span class="phone"><span class="scr" tabindex="0" aria-label="${esc(pg.name)} page, phone. Scrolls.">${livePage(pg.live, 'm')}</span></span><button type="button" class="pz-open">Open Full Page</button></div>`;
      } else {
        desk = pg.desk ? zoomable(`<span class="browser"><span class="dots"><i></i><i></i><i></i></span>${media(pg.desk, pg.name + ', desktop')}</span>`, pg.deskHi || pg.desk, `${pg.name} Page, Desktop`, 'desk') : '';
        mob = pg.mob ? zoomable(`<span class="phone">${media(pg.mob, pg.name + ', mobile')}</span>`, pg.mobHi || pg.mob, `${pg.name} Page, Mobile`, 'mob') : '';
      }
      return `
      <div class="web-pane${(pg.live || pg.desk && pg.mob) ? ' both' : ''}${pg.live ? ' live' : ''}" role="tabpanel" data-pane="${i}"${i ? ' hidden' : ''}>${desk}${mob}</div>`;
    }).join('');
    const hint = s.pages.some(p => p.live) ? `<p class="web-hint">Scroll inside each page, or open it full size.</p>` : '';
    return `<div class="web" data-web="${si}"><div class="web-tabs" role="tablist" aria-label="${esc(s.label)} pages">${tabs}</div>${panes}${hint}</div>`;
  };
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
  const setHTML = (s, si) => `
    <section class="cs-set reveal" aria-label="${esc(s.label)}">
      <header class="cs-set-head">${tag(s.label, si % 2 ? 1.6 : -1.8)}${s.note ? `<span class="cs-note">${esc(s.note)}</span>` : ''}</header>
      ${KIND[s.kind](s, si)}
    </section>`;

  /* STORY */
  const CH = [['problem', 'The Problem', 0], ['solution', 'The Solution', 3], ['results', 'The Results', 5]];
  const chapter = ([k, h, col], extra = '') => `
    <section class="cs-ch reveal" aria-labelledby="ch-${k}">
      <h2 id="ch-${k}" class="cs-ch-h"><span class="dot" style="--d:${PALETTE[col].hex}"></span>${h}</h2>
      ${c[k].map(p => `<p>${md(p)}</p>`).join('')}${extra}
    </section>`;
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
    <div class="cs-story band"><div class="cs-cols">${CH.map(ch => chapter(ch)).join('')}</div>${callout()}</div>`;
  $('#main').innerHTML = hero + body + next;

  /* website tabs */
  $$('.web').forEach(w => w.addEventListener('click', e => {
    const b = e.target.closest('[data-pg]'); if (!b) return;
    $$('[data-pg]', w).forEach(t => t.setAttribute('aria-selected', t === b));
    $$('[data-pane]', w).forEach(p => { p.hidden = p.dataset.pane !== b.dataset.pg; });
    playVisible();
  }));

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
    $$('.pg-loop', el).forEach(v => vio.observe(v));
  };
  $$('#main .pg-reveal').forEach(r => reduced ? r.classList.add('inview') : rvio.observe(r));

  /* sections rise in as they scroll into view */
  if (reduced) $$('.reveal').forEach(el => el.classList.add('in'));
  else {
    const rio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); } }), { threshold: .12 });
    $$('.reveal').forEach(el => rio.observe(el));
  }

  /* ZOOM VIEWER */
  const dlg = $('#zoom'), stage = $('#zoomStage'), cap = $('#zoomCap');
  let at = 0;
  const show = n => {
    at = (n + Z.length) % Z.length;
    const z = Z[at];
    stage.classList.toggle('scroll', !!z.live);
    if (z.live) {
      stage.innerHTML = `<div class="zpage ${z.m}">${livePage(z.live, z.m, true)}</div>`;
      stage.scrollTop = 0; watchLive(stage);
    } else stage.innerHTML = isVid(z.p)
      ? `<video autoplay muted loop playsinline poster="${z.p}.jpg"><source src="${z.p}.webm" type="video/webm"><source src="${z.p}.mp4" type="video/mp4"></video>`
      : `<img src="${z.p}" alt="${esc(z.cap)}">`;
    cap.textContent = `${z.cap}  ·  ${at + 1} of ${Z.length}`;
  };
  $('#main').addEventListener('click', e => {
    const b = e.target.closest('[data-z]'); if (!b) return;
    show(+b.dataset.z); dlg.showModal();
  });
  $('#zoomX').addEventListener('click', () => dlg.close());
  $('#zoomPrev').addEventListener('click', () => show(at - 1));
  $('#zoomNext').addEventListener('click', () => show(at + 1));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  dlg.addEventListener('close', () => { $$('.pg-loop', stage).forEach(v => vio.unobserve(v)); $$('.pg-reveal', stage).forEach(r => rvio.unobserve(r)); stage.innerHTML = ''; });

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
