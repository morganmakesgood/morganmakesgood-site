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

/* a piece's palette colors (a real piece can list several; the fortune teller finds it under each) */
const pieceColors = g => g.colors || [g.color];

/* the lightbox stage for one view of a gallery piece: its real video or image, or a placeholder */
const pieceStage = (it, page = 0) => {
  const n = it.views || 1, m = it.media;
  if (m && m.video) {
    const auto = matchMedia('(prefers-reduced-motion: reduce)').matches ? '' : ' autoplay';
    return `<video class="lb-video" style="--ar:${m.ar || 1}"${auto} muted loop playsinline controls preload="auto" poster="${m.video}.jpg" aria-label="${esc(it.title)}"><source src="${m.video}.webm" type="video/webm"><source src="${m.video}.mp4" type="video/mp4"></video>`;
  }
  if (m && m.images) return `<img src="${m.images[page]}" alt="${esc(it.title)}${n > 1 ? ', view ' + (page + 1) : ''}" decoding="async">`;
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
