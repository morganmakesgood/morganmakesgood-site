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
  document.documentElement.dataset.case = slug;   // per-case styling hooks in case.css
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
  let curSet = 0, curSub;   // the set being built, so the lightbox arrows step through that set's pieces (curSub: which half of a pair set)
  const zoomable = (inner, p, cap, cls = '') => {
    Z.push({ p, cap, g: curSet, sub: curSub });
    return `<button type="button" class="z ${cls}" data-z="${Z.length - 1}" aria-label="See ${esc(cap)} bigger">${inner}</button>`;
  };

  /* DESIGN SETS */
  const tag = (t, r = 0) => `<span class="cs-tag" style="--r:${r}deg">${esc(t)}</span>`;
  /* LIVE PAGE: a full-length page image, its looping animations on top, and the Dashboard's line reveals */
  const livePage = (key, m, big) => {
    const L = LIVE_PAGES[`${key}-${m}`], f = (L.dir || LIVE_DIR) + `${key}-${m}`;
    const img = big
      ? `<img src="${f}.webp" alt="" decoding="async">`
      : `<img src="${f}-sm.webp" srcset="${f}-sm.webp ${m === 'd' ? 1000 : 400}w, ${f}.webp ${m === 'd' ? 2160 : 780}w" sizes="${m === 'd' ? '(min-width: 1100px) 980px, 90vw' : '240px'}" alt="" loading="lazy" decoding="async">`;
    const lines = L.layers.map(([k, x, y, w, h, ex, ey, ew, eh, mk]) =>
      `<span class="pg-ln" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;-webkit-mask-image:url('${LIVE_DIR + mk}');mask-image:url('${LIVE_DIR + mk}')" aria-hidden="true"><i class="ln-${k}" style="left:${ex}%;top:${ey}%;width:${ew}%;height:${eh}%"></i></span>`).join('');
    const reveals = L.reveals.map(({ s: [x, y, w, h], c }) => {
      const hole = c ? `;clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${c[0]}% ${c[1]}%,${c[0]}% ${c[3]}%,${c[2]}% ${c[3]}%,${c[2]}% ${c[1]}%,${c[0]}% ${c[1]}%)` : '';
      return `<span class="pg-reveal" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%${hole}" aria-hidden="true"></span>`;
    }).join('');
    const fix = L.fix ? `<span class="pg-fix" aria-hidden="true"><img class="fx-book" src="${L.dir}ty-fix-book.webp" alt=""><img class="fx-chat" src="${L.dir}ty-fix-chat.webp" alt=""></span>` : '';
    return `<span class="pg" style="--W:${L.w};aspect-ratio:${L.w}/${L.h}">${img}${lines}${reveals}</span>${fix}`;
  };
  const STAR = 'M12 0 C 12.8 8, 16 11.2, 24 12 C 16 12.8, 12.8 16, 12 24 C 11.2 16, 8 12.8, 0 12 C 8 11.2, 11.2 8, 12 0 Z';
  const web = (s, si) => {
    const panes = s.pages.map((pg, i) => {
      let desk = '', mob = '';
      if (pg.live) {
        const hasM = !!LIVE_PAGES[`${pg.live}-m`];
        Z.push({ live: pg.live, hasM, cap: hasM ? pg.name : `${pg.name} Page, Desktop`, g: curSet });   // one entry per page; the frames pick Desktop or Mobile
        desk = `<div class="z desk pz" data-z="${Z.length - 1}" data-v="d"><span class="browser"><span class="dots"><i></i><i></i><i></i></span><span class="scr" tabindex="0" aria-label="${esc(pg.name)} page, desktop. Scrolls.">${livePage(pg.live, 'd')}</span></span></div>`;
        mob = hasM ? `<div class="z mob pz" data-z="${Z.length - 1}" data-v="m"><span class="phone"><span class="scr" tabindex="0" aria-label="${esc(pg.name)} page, phone. Scrolls.">${livePage(pg.live, 'm')}</span></span></div>`
          : pg.mob ? zoomable(`<span class="phone">${media(pg.mob, pg.name + ', mobile')}</span>`, pg.mobHi || pg.mob, `${pg.name} Page, Mobile`, 'mob') : '';
      } else {
        desk = pg.desk ? zoomable(`<span class="browser"><span class="dots"><i></i><i></i><i></i></span>${media(pg.desk, pg.name + ', desktop')}</span>`, pg.deskHi || pg.desk, `${pg.name} Page, Desktop`, 'desk') : '';
        mob = pg.mob ? zoomable(`<span class="phone">${media(pg.mob, pg.name + ', mobile')}</span>`, pg.mobHi || pg.mob, `${pg.name} Page, Mobile`, 'mob') : '';
      }
      return `
      <div class="web-pane${(desk && mob) ? ' both' : ''}${pg.live ? ' live' : ''}" data-pane="${i}"${i ? ' hidden' : ''} aria-label="${esc(pg.name)}">${desk}${desk && mob ? '<span class="swipe-note" aria-hidden="true">Swipe for Desktop View</span>' : ''}${mob}</div>`;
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
  /* ad flights: real proportions, side by side. A set can name sizes to `stack` (on a phone they sit in one column beside
     the skyscrapers; on a wide screen they just flow in the row), `top` to align each row by its top edge, and `scale` */
  const ads = s => s.flights.map(f => {
    const figs = f.ads.map(a => {
      const [w, h] = a.size.split('x').map(Number);
      return `<figure class="ad-${a.size}" style="--w:${w};--h:${h}">${zoomable(media(a.src, `${f.name}, ${a.size}`), a.hi || a.src, `${f.name}, ${a.size}`)}<figcaption>${a.size}</figcaption></figure>`;
    });
    const st = (s.stack || []).map(z => f.ads.findIndex(a => a.size === z)).filter(i => i >= 0);
    if (st.length > 1) { figs[st[0]] = `<div class="fl-stack">${st.map(i => figs[i]).join('')}</div>`; st.slice(1).forEach(i => { figs[i] = ''; }); }
    return `
    <div class="flight${s.top ? ' fl-fit' : ''}"${s.scale ? ` style="--as:${s.scale}px"` : ''}><h4>${esc(f.name)}</h4><div class="flight-row${s.top ? ' fl-top' : ''}${st.length > 1 ? ' fl-stacked' : ''}">${figs.join('')}</div></div>`;
  }).join('');
  const print = s => `<div class="prints">${s.items.map(it => `<figure class="${it.wide ? 'wide' : ''}">${zoomable(media(it.src, it.cap), it.hi || it.src, it.cap)}<figcaption>${esc(it.cap)}</figcaption></figure>`).join('')}</div>`;
  /* a singlefold mailer: the cover and the opened spread; each opens the fold in the viewer at that view */
  const foldPiece = it => ({ title: it.cap, views: 3, color: c.color, media: { fold: { views: 3, seq: [0, 2, 3], zoom: true, ar: 612 / 792, panels: [396, 396, 0], inside: it.inside, outside: it.outside } } });
  const mailer = s => '<div class="mailers">' + s.items.map((it, mi) => {
    Z.push({ fold: foldPiece(it), v: 0, cap: it.cap, g: curSet });   // one viewer entry per mailer; the figure says which view to open on
    const z = Z.length - 1, fig = (src, v, part, label) => `<figure class="m-${v ? 'in' : 'cv'}"><button type="button" class="z" data-z="${z}" data-fv="${v}" aria-label="See the ${esc(it.cap)} unfold, from the ${part}"><img src="${src}" alt="${esc(it.cap)}, ${part}" loading="lazy" decoding="async"></button><figcaption>${label}</figcaption></figure>`;
    return `
    <div class="mailer${mi % 2 ? ' flip' : ''}"><div class="mailer-row"><h4 class="m-tag">${tag(it.cap, mi % 2 ? 1.6 : -3.2)}</h4>${fig(it.spread, 1, 'inside spread', 'Inside')}${fig(it.cover, 0, 'cover', 'Cover')}</div></div>`;
  }).join('') + '</div>';
  const icons = s => `<div class="icons${s.items.length > 2 ? ' grid' : ' strips'}" style="--ib:${s.bg}">${s.items.map(it =>
    zoomable(`<img src="${it.src}" alt="${esc(it.cap)} icon" loading="lazy">`, it.src, s.items.length > 2 ? `Icon: ${it.cap}` : it.cap)).join('')}</div>`;
  /* TRIO (Greenlight): the dropdown interaction on the left, the icon row and the line animation stacked on the right */
  const ddSwap = it => `<span class="dd-swap"><span class="dd-in"><img src="${it.closed}" alt="${esc(it.cap)}" loading="lazy" decoding="async"><img class="dd-open" src="${it.open}" alt="" loading="lazy" decoding="async"></span></span>`;
  const trio = s => {
    const i = s.interaction, ic = s.icons, an = s.anim;
    const z = zoomable(ddSwap(i), '', i.cap, 'trio-dd');
    Z[Z.length - 1].html = `<div class="lb-dd">${ddSwap(i)}</div>`;
    return `<div class="trio">
      <header class="cs-set-head t-int">${tag(i.label, -1.8)}</header>
      <div class="t-dd">${z}</div>
      <header class="cs-set-head t-ic">${tag(ic.label, 1.6)}</header>
      <div class="icons row t-icons" style="--ib:${ic.bg}">${ic.items.map(it => `<span class="ic"><img src="${it.src}" alt="${esc(it.cap)} icon" loading="lazy"></span>`).join('')}</div>
      <figure class="t-anim"><span class="z-no">${media(an.src, an.cap)}</span></figure>
      <div class="t-an">${tag(an.label, -1.4)}</div>
    </div>`;
  };
  /* LOGO + ICONS (Titanium): the logo on its brand blue at left; the icon sets drifting by in two rows at right, no scroll bar */
  const logoIcons = s => {
    const L = s.logo, I = s.icons;
    const row = (r, i) => `<div class="mq-row${i % 2 ? ' rev' : ''}" style="--w:${r.w};--dur:${Math.round(r.w / 60)}s"><div class="mq-track"><img src="${r.src}" alt="" loading="lazy"><img src="${r.src}" alt="" loading="lazy"></div></div>`;
    return `<div class="trio li">
      <header class="cs-set-head t-int">${tag(L.label, -1.8)}</header>
      <div class="t-dd li-logo" style="--lb:${L.bg}">${zoomable(`<img src="${L.src}" alt="${esc(L.cap)}">`, '', 'Logo Design', 'li-z')}</div>${(Z[Z.length - 1].html = `<div class="lb-logo" style="--lb:${L.bg}"><img src="${L.src}" alt="${esc(L.cap)}"></div>`, '')}
      <header class="cs-set-head t-ic">${tag(I.label, 1.6)}</header>
      <div class="li-icons" style="--ib:${I.bg}" role="img" aria-label="Titanium Yoga's custom icon set">${I.rows.map(row).join('')}</div>
    </div>`;
  };
  /* STRIP: pieces side by side at one shared height, each as wide as its shape needs; the set's tag tucked under the last one */
  const strip = s => `<div class="strip" style="grid-template-columns:${s.items.map(it => `${it.a}fr`).join(' ')}">${s.items.map(it =>
    `<figure>${zoomable(media(it.src, it.cap), it.hi || it.src, it.cap)}</figure>`).join('')}</div><div class="t-an">${tag(s.label, -1.4)}</div>`;
  /* TABLE: one fixed backdrop (a bar table), with each piece sliding in across it; the names under it double as the controls */
  const srcset = b => `${b}-900.webp 900w, ${b}-1600.webp 1600w`;
  const TB_WAVE = 'M2 6 C 10 0.00, 18 12.00, 26 6 S 42 0.00, 50 6 S 66 12.00, 74 6 S 90 0.00, 98 6', TB_FLAT = 'M2 6 C 10 6.00, 18 6.00, 26 6 S 42 6.00, 50 6 S 66 6.00, 74 6 S 90 6.00, 98 6';
  const table = s => `<div class="table" data-at="0">
      <div class="tb-stage">
        <img class="tb-bg" srcset="${srcset(s.bg)}" sizes="(max-width: 1100px) 100vw, 1100px" src="${s.bg}-1600.webp" alt="" decoding="async">
        ${s.items.map((it, i) => `<img class="tb-pc${i ? ' out-r' : ' on'}" srcset="${srcset(it.src)}" sizes="(max-width: 1100px) 100vw, 1100px" src="${it.src}-1600.webp" alt="${esc(it.cap)}"${i ? ' aria-hidden="true"' : ''} decoding="async" draggable="false">`).join('')}
        <button type="button" class="tb-arr prev" aria-label="Previous piece"><span aria-hidden="true">&larr;</span></button>
        <button type="button" class="tb-arr next" aria-label="Next piece"><span aria-hidden="true">&rarr;</span></button>
      </div>
      <div class="tb-names" role="group" aria-label="Choose a piece">${s.items.map((it, i) => `<button type="button" data-tb="${i}"${i ? '' : ' aria-current="true"'}>${esc(it.cap)}<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="${i ? TB_WAVE : TB_FLAT}"/></svg></button>`).join('')}</div>
    </div>`;
  /* CARDS: the front and back of one business card, overlapping like on the home pegboard (no pin) */
  const cards = s => `<div class="bcards">
      <figure class="bc-back">${zoomable(media(s.back, 'Business card, back'), s.backHi || s.back, 'Business Card, Back')}</figure>
      <figure class="bc-front">${zoomable(media(s.front, 'Business card, front'), s.frontHi || s.front, 'Business Card, Front')}</figure>
    </div>`;
  /* PHONE: one screen in the phone frame (a digital piece, like the menu) */
  const phone = s => `<div class="cs-phone">${zoomable(`<span class="phone">${media(s.src, s.cap)}</span>`, s.hi || s.src, s.cap, 'mob')}</div>`;
  /* PAIR: two small sets side by side on a wide screen, each with its own tag; stacked and centered on a phone */
  const pair = (s, si) => `<div class="cs-pair">${s.sets.map((t, ti) => `<div class="cs-pair-col">
      <header class="cs-set-head">${tag(t.label, (si + ti) % 2 ? 1.6 : -1.8)}</header>
      ${(curSub = ti, '')}${KIND[t.kind](t, si)}
    </div>`).join('')}</div>`;
  /* each kind of set's gallery category, for the icon in the lightbox (a set can name its own with cat) */
  const SET_CAT = { web: 'web', trio: 'web', ads: 'digital', phone: 'digital', mailer: 'print', print: 'print', cards: 'print', icons: 'brand', logoIcons: 'brand', strip: 'brand', table: 'brand' };
  const KIND = { web, ads, print, mailer, icons, trio, logoIcons, strip, table, cards, phone, pair };
  const setHTML = (s, si) => (curSet = si, curSub = undefined, `
    <section class="cs-set reveal" aria-label="${esc(s.label)}">
      ${['trio', 'logoIcons', 'strip', 'mailer', 'pair'].includes(s.kind) ? '' : `<header class="cs-set-head">${tag(s.label, si % 2 ? 1.6 : -1.8)}${s.note ? `<span class="cs-note">${esc(s.note)}</span>` : ''}</header>`}${webHint(s)}
      ${KIND[s.kind](s, si)}
    </section>`);

  /* STORY: each chapter on a card hung from a gold holo pin, like the testimonials */
  const CH = [['problem', 'The Problem', 0], ['solution', 'The Solution', 3], ['results', 'The Results', 5]];
  const chapter = ([k, h, col]) => `
    <section class="cs-ch st-c reveal" aria-labelledby="ch-${k}">
      <span class="st-pin" aria-hidden="true"></span>
      <h2 id="ch-${k}" class="cs-ch-h"><span class="dot" style="--d:${PALETTE[col].hex}"></span>${h}</h2>
      ${c[k].map(p => `<p>${md(p)}</p>`).join('')}
    </section>`;
  /* CALLOUT: a big "GOOD!" style sticker in the gold holo, with the words in ink on it. The shapes are the home page's:
     a stat gets the oval starburst, a quote the wavy oval. The shape stretches to the sticker's box. */
  const ring = (cx, cy, rx, ry, n, wob, spikes) => {
    const pts = [], N = spikes ? n * 2 : 160;
    for (let i = 0; i < N; i++) {
      const t = i / N * Math.PI * 2, k = spikes ? (i % 2 ? wob : 1) : 1 + wob * Math.sin(n * t);
      pts.push(`${(cx + Math.cos(t) * rx * k).toFixed(1)},${(cy + Math.sin(t) * ry * k).toFixed(1)}`);
    }
    return `<polygon points="${pts.join(' ')}"/>`;
  };
  const stickerMask = shape => `url(&quot;data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 124' preserveAspectRatio='none'>${shape}</svg>`)}&quot;)`;
  const callout = () => {
    if (!c.callout) return '';
    const stat = c.callout.kind === 'stat';
    const mask = stickerMask(stat ? ring(100, 62, 98, 60, 26, .84, true) : ring(100, 62, 92, 56, 14, .06));
    const inner = stat
      ? `<span class="big-n">${esc(c.callout.big)}</span><span class="call-t">${esc(c.callout.text)}</span>`
      : `<blockquote>“${esc(c.callout.text)}”</blockquote><span class="call-t">${esc(c.callout.by)}</span>`;
    return `<aside class="cs-call ${stat ? 'stat' : 'quote'} reveal"><span class="call-holo" style="-webkit-mask-image:${mask};mask-image:${mask}" aria-hidden="true"></span><div class="call-in">${inner}</div></aside>`;
  };

  const hero = `
    <section class="cs-hero band">
      <div class="cs-hero-in">
        <a class="cs-back" href="index.html#work"><span class="go-arr gold" aria-hidden="true">←</span>All Selected Work<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 6 C 10 0, 18 12, 26 6 S 42 0, 50 6 S 66 12, 74 6 S 90 0, 98 6"/></svg></a>
        <p class="script gold cs-eyebrow">A Case Study</p>
        <h1 class="cs-title">${esc(c.title)}</h1>
        <p class="cs-lede">${esc(c.lede)}</p>
        <ul class="cs-tags">${c.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>
      <div class="cs-badge${/^#f{3}(f{3})?$/i.test(c.logoBg) ? ' light' : ''}" style="--lb:${c.logoBg}${c.logoRot != null ? `;rotate:${c.logoRot}deg` : ''}">${c.logo ? `<img src="${c.logo}" alt="${esc(c.title)} logo"${c.logoFull ? ' class="full"' : ''}${c.logoSize ? ` style="inset:${(100 - c.logoSize) / 2}%;width:${c.logoSize}%;height:${c.logoSize}%;translate:${c.logoNudge || 0}% 0"` : c.logoNudge ? ` style="translate:${c.logoNudge}% 0"` : ''}>` : `<span>${esc(c.title)}</span>`}</div>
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
    <div class="cs-story band"><div class="cs-cols">${CH.map(chapter).join('')}</div>${callout()}</div>`;
  $('#main').innerHTML = hero + body + next;

  /* footer reveal, as on home: pin the page's bottom edge to the bottom of the screen so the footer slides up over it */
  const mainEl = $('#main');
  const pin = () => mainEl.style.setProperty('--stick', Math.min(0, innerHeight - mainEl.offsetHeight) + 'px');
  new ResizeObserver(pin).observe(mainEl); addEventListener('resize', pin); pin();

  /* website pages: the dots jump to a page, the arrows step (and wrap) */
  /* on a phone a page with both views is a sideways track: it starts on the phone view, and a swipe brings in the desktop */
  const phoneMQ = matchMedia('(max-width: 599px)');
  const centerMob = pane => {
    const m = pane && pane.classList.contains('both') && phoneMQ.matches && $('.mob', pane);
    if (m) pane.scrollLeft = m.offsetLeft + m.offsetWidth / 2 - pane.clientWidth / 2;
  };
  const centerAll = () => $$('.web-pane.both:not([hidden])').forEach(centerMob);
  // the note between the views names whichever view is off to the side, and sits closer to it
  $$('.web-pane.both').forEach(pane => {
    const note = $('.swipe-note', pane), m = $('.mob', pane);
    if (!note || !m) return;
    let raf = 0;
    pane.addEventListener('scroll', () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const mobAt = m.offsetLeft + m.offsetWidth / 2 - pane.clientWidth / 2, desk = pane.scrollLeft < mobAt / 2;
        pane.classList.toggle('at-desk', desk);
        note.textContent = desk ? 'Swipe for Mobile View' : 'Swipe for Desktop View';
      });
    }, { passive: true });
  });
  phoneMQ.addEventListener('change', centerAll);
  /* table slider: the current piece slides off one side while the next slides in from the other; steps on its own while on screen */
  $$('.table').forEach(tb => {
    const pcs = $$('.tb-pc', tb), names = $$('[data-tb]', tb), n = pcs.length, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let at = 0, timer = 0, seen = false, held = false;
    const place = (el, cls) => { el.classList.remove('on', 'out-l', 'out-r'); el.classList.add(cls); };
    const go = (to, dir) => {
      to = (to + n) % n; if (to === at) return;
      dir = dir || (to > at ? 1 : -1);
      const cur = pcs[at], nxt = pcs[to];
      nxt.classList.add('snap'); place(nxt, dir > 0 ? 'out-r' : 'out-l');
      void nxt.offsetWidth; nxt.classList.remove('snap');
      place(nxt, 'on'); nxt.removeAttribute('aria-hidden');
      place(cur, dir > 0 ? 'out-l' : 'out-r'); cur.setAttribute('aria-hidden', 'true');
      names.forEach((b, i) => { b.toggleAttribute('aria-current', i === to); const path = $('path', b); if (i === to) straighten(path); else path.setAttribute('d', TB_WAVE); });
      at = to; tb.dataset.at = to;
    };
    const tick = () => { clearTimeout(timer); if (!still && seen && !held) timer = setTimeout(() => { go(at + 1, 1); tick(); }, 4200); };
    $('.next', tb).addEventListener('click', () => { go(at + 1, 1); tick(); });
    $('.prev', tb).addEventListener('click', () => { go(at - 1, -1); tick(); });
    names.forEach((b, i) => b.addEventListener('click', () => { go(i); tick(); }));
    ['pointerenter', 'focusin'].forEach(e => tb.addEventListener(e, () => { held = true; clearTimeout(timer); }));
    ['pointerleave', 'focusout'].forEach(e => tb.addEventListener(e, () => { held = false; tick(); }));
    let x0 = null;
    const stage = $('.tb-stage', tb);
    stage.addEventListener('pointerdown', e => { x0 = e.clientX; });
    stage.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go(at + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); tick(); } });
    new IntersectionObserver(es => es.forEach(en => { seen = en.isIntersecting; if (seen) tick(); else clearTimeout(timer); }), { threshold: .4 }).observe(tb);
  });
  addEventListener('load', centerAll);
  requestAnimationFrame(centerAll);
  $$('.web').forEach(w => {
    const panes = $$('[data-pane]', w), dots = $$('[data-pg]', w), name = $('.web-name', w);
    let at = 0;
    const show = i => {
      at = (i + panes.length) % panes.length;
      panes.forEach((p, k) => { p.hidden = k !== at; });
      centerMob(panes[at]);
      $$('.scr', panes[at]).forEach(sc => { sc.scrollTop = 0; });   // each page opens at its top, not where the last one was left
      dots.forEach((d, k) => d.setAttribute('aria-current', k === at));
      if (name) name.textContent = panes[at].getAttribute('aria-label');
      playVisible();
    };
    w.addEventListener('click', e => {
      const d = e.target.closest('[data-pg]'), st = e.target.closest('[data-step]');
      if (d) show(+d.dataset.pg); else if (st) show(at + +st.dataset.step);
    });
  });

  /* STORY cards swing about their pins: the damped spring from the home page testimonials. They lag behind the scroll,
     swing past level when it stops, and settle back to their resting angle. */
  if (!reduced) {
    const els = $$('.st-c'), F = [1, .8, -.9];   // each card its own way and amount
    const K = 70, C = 4.2, GAIN = .0009, MAX = 2.2;   // spring stiffness, damping, deg per px/s of scroll, cap
    let ang = 0, vel = 0, lastY = scrollY, lastT = 0, sv = 0, running = false, seen = false, lastScroll = 0;
    const set = a => els.forEach((e, i) => e.style.setProperty('--sw', e.classList.contains('stuck') ? '0deg' : (a * F[i % 3]).toFixed(3) + 'deg'));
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

  /* once the callout sticker lands, the story card it overlaps most is stuck to the page and stops swinging
     (it is worked out again on resize, since the cards stack on phones) */
  const call = $('.cs-call');
  if (call) {
    const stick = () => {
      const r = call.getBoundingClientRect();
      let best = null, most = 0;
      $$('.st-c').forEach(e => {
        const b = e.getBoundingClientRect();
        const w = Math.min(r.right, b.right) - Math.max(r.left, b.left), h = Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top);
        if (w > 0 && h > 0 && w * h > most) { most = w * h; best = e; }
      });
      $$('.st-c').forEach(e => e.classList.toggle('stuck', e === best));
      if (best) best.style.setProperty('--sw', '0deg');
    };
    let landed = false;
    const land = () => { if (!landed) { landed = true; stick(); } };
    call.addEventListener('animationend', land);
    if (reduced) land();
    else new MutationObserver((m, o) => { if (call.classList.contains('in')) { o.disconnect(); setTimeout(land, 500); } }).observe(call, { attributes: true });
    addEventListener('resize', () => { if (landed) stick(); });
  }

  /* GOLD HOLO (holo.js): the same fill as the home page; it animates while the hero, a website set, the story or the lightbox is showing */
  startHolo([['hero', $('.cs-hero')], ['story', $('.cs-story')], ['lb', $('#lightbox')], ...$$('.web-nav').map((el, i) => ['web' + i, el])]);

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
  const group = () => Z.map((z, i) => i).filter(i => Z[i].g === Z[at].g && Z[i].sub === Z[at].sub);
  const liveStage = z => {
    stage.scrollTop = 0;
    stage.innerHTML = `<div class="lb-scroll lb-${view === 'd' ? 'desktop' : 'mobile'}"><div class="lb-page">${livePage(z.live, view, true)}</div></div>`;
    watchLive(stage);
  };
  const render = () => {
    const z = Z[at], g = group(), k = g.indexOf(at), set = z.sub === undefined ? c.sets[z.g] : c.sets[z.g].sets[z.sub];
    if (z.live && !z.hasM) view = 'd';
    if (z.live) liveStage(z);
    else if (z.fold) stage.innerHTML = pieceStage(z.fold, z.v);
    else if (z.html) stage.innerHTML = z.html;
    else stage.innerHTML = isVid(z.p)
      ? `<video class="lb-video" autoplay muted loop playsinline poster="${z.p}.jpg"><source src="${z.p}.webm" type="video/webm"><source src="${z.p}.mp4" type="video/mp4"></video>`
      : `<img src="${z.p}" alt="${esc(z.cap)}">`;
    const arrow = (d, label) => g.length < 2 || z.fold ? '' :   // a mailer's viewer steps through its own folds, not to the other mailer
      `<button type="button" class="lb-step ${d < 0 ? 'prev' : 'next'}" data-step="${d}" aria-label="${label}: ${esc(Z[g[(k + d + g.length) % g.length]].cap)}"><span class="go-arr" aria-hidden="true">${d < 0 ? '←' : '→'}</span></button>`;
    const tabs = !z.hasM ? '' : ['d', 'm'].map(v => `<button type="button" class="lb-tab${v === view ? ' active' : ''}" data-v="${v}" aria-current="${v === view}" style="--c: ${tabC}">${v === 'd' ? 'Desktop' : 'Mobile'}<svg class="ul" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="${waveD(v === view ? 0 : 1)}"/></svg></button>`).join('');
    const dots = z.fold ? pieceDots(z.fold, z.v) : '';
    pagesEl.innerHTML = arrow(-1, z.live ? 'Previous page' : 'Previous') + tabs + dots + arrow(1, z.live ? 'Next page' : 'Next');
    $('#lbTitle').textContent = z.cap;
    lbMetaSet($('#lbMeta'), set.cat || SET_CAT[set.kind], [c.title, set.label, g.length > 1 && !z.fold ? `${k + 1} of ${g.length}` : ''].filter(Boolean).join(' · '));
  };
  const step = d => { const g = group(); if (g.length < 2) return; at = g[(g.indexOf(at) + d + g.length) % g.length]; if (Z[at].fold) Z[at].v = 0; render(); };
  /* a folding mailer: move to another view of the fold (wrapping round), swinging the paper rather than re-rendering */
  const foldView = p => {
    const z = Z[at], n = z.fold.views;
    z.v = (p + n) % n;
    if (!pieceStageGo(stage, z.fold, z.v)) stage.innerHTML = pieceStage(z.fold, z.v);
    pieceDotsMark(pagesEl, z.v);
  };
  const setView = v => {
    if (v === view || !Z[at].hasM) return;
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
    if (Z[at].fold) Z[at].v = +(b.dataset.fv || 0);
    view = b.dataset.v || (matchMedia('(max-width: 760px)').matches ? 'm' : 'd');
    lbReturn = document.activeElement;
    render(); lb.showModal();
  });
  $('#lbClose').addEventListener('click', () => lb.close());
  pagesEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.closest('.lb-dots')) { foldView(b.dataset.p !== undefined ? +b.dataset.p : Z[at].v + +b.dataset.step); return; }
    if (b.dataset.step) step(+b.dataset.step); else setView(b.dataset.v); });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-stage')) lb.close(); });
  lb.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; if (Z[at].fold) foldView(Z[at].v + d); else step(d); });
  let sx = null, sy = null;
  stage.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
  stage.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { const d = dx < 0 ? 1 : -1; if (Z[at].fold) foldView(Z[at].v + d); else step(d); }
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
    // Web3Forms: emails each message to Morgan (the access key in the form only lets it send to that inbox)
    const btn = f.querySelector('button[type=submit]');
    btn.disabled = true; msg.textContent = 'Sending...';
    fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) })
      .then(r => r.json()).then(d => { if (!d.success) throw new Error(d.message); f.reset(); msg.textContent = 'Sent! Thanks for reaching out, I’ll get back to you shortly.'; })
      .catch(() => { msg.textContent = 'Hmm, that didn’t go through. Try again, or email me at MorganMakesGood@gmail.com.'; })
      .finally(() => { btn.disabled = false; });
  });
})();
