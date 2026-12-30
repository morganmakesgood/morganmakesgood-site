/* GOLD HOLO: the one gold fill used everywhere on the site, shared by the home page (main.js) and the case study pages (case.js).
   startHolo(watch) paints it into
     --gold-fill on each .gold / .gold-fill element (clipped to text by the CSS), and
     --holo-fill / --holo-text on the page, for everything else gold (pins, number circles, stickers, arrows),
   plus --gold-grain, the faint grain laid over all of it. */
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
const holoHex = (c, a) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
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
    r.addColorStop(0, holoHex(col, a)); r.addColorStop(1, holoHex(col, 0));
    ctx.fillStyle = r; ctx.fillRect(-1, -1, 2, 2); ctx.restore();
  });
  ctx.globalCompositeOperation = 'source-over';
};

/* The drift (CSS, 250%) sweeps over the whole painted image, and the holo's edges run pale (top left) and very brown
   (bottom right). So the fill is built only from the middle of the holo, the part with the full mix of golds, greens and
   browns: that middle is mirrored into four quarters (seamless where they meet) to fill the canvas. */
const midHolo = (ctx, W, H, t) => {
  const tmp = midHolo.c || (midHolo.c = document.createElement('canvas'));
  tmp.width = W * 2; tmp.height = H * 2; paintHolo(tmp.getContext('2d'), W * 2, H * 2, t);
  const sx = W * .5, sy = H * .4, sw = W, sh = H * 1.2, hw = W / 2, hh = H / 2;
  ctx.clearRect(0, 0, W, H);
  [[1, 1, 0, 0], [-1, 1, W, 0], [1, -1, 0, H], [-1, -1, W, H]].forEach(([fx, fy, ox, oy]) => {
    ctx.save(); ctx.translate(ox, oy); ctx.scale(fx, fy); ctx.drawImage(tmp, sx, sy, sw, sh, 0, 0, hw, hh); ctx.restore();
  });
};

function startHolo(watch) {
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  /* The holo is painted ONCE per element and the CSS drifts it slowly (holo-drift in style.css: the fill is drawn
     250% of the box and its position glides around). It used to be repainted ~15 times a second as a new data-URL image,
     which Safari, every iPhone browser and Firefox showed as a strobe of old and half-loaded frames. */
  /* GOLD TEXT: the same holo, painted small and clipped to the letters of every .gold element
     (background-clip: text), with a faint grain on top. */
  const golds = $$('.gold, .gold-fill');
  if (golds.length) {
    const tile = document.createElement('canvas'); tile.width = tile.height = 160;
    const tx = tile.getContext('2d'), td = tx.createImageData(160, 160);
    for (let i = 0; i < td.data.length; i += 4) { const v = Math.random() * 255 | 0; td.data[i] = td.data[i + 1] = td.data[i + 2] = v; td.data[i + 3] = 46; }
    tx.putImageData(td, 0, 0);
    const grainURL = `url(${tile.toDataURL()})`;
    document.documentElement.style.setProperty('--gold-grain', grainURL);
    const darkMQ = matchMedia('(prefers-color-scheme: dark)');
    const isDark = () => (document.documentElement.dataset.theme || (darkMQ.matches ? 'dark' : 'light')) === 'dark';
    const repaints = [];
    const repaintAll = () => repaints.forEach(f => f());
    new MutationObserver(repaintAll).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    darkMQ.addEventListener('change', repaintAll);
    golds.forEach((el, n) => {
      const cv = document.createElement('canvas'), cx = cv.getContext('2d');
      const t = 8 + n * 5;
      const paint = () => {
        const W = Math.max(16, Math.round(el.offsetWidth / 3)), H = Math.max(8, Math.round(el.offsetHeight / 3));   // shown at 250%, so a bit finer than before
        if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        midHolo(cx, W, H, t);
        if (!isDark() && !el.classList.contains('gold-fill')) {   // on the light background, lean on the deeper golds so the thin script holds up
          cx.globalCompositeOperation = 'multiply'; cx.fillStyle = 'rgba(150, 98, 38, .62)'; cx.fillRect(0, 0, W, H);
          cx.globalCompositeOperation = 'source-over';
        }
        el.style.setProperty('--gold-fill', `url(${cv.toDataURL()})`);
      };
      paint(); repaints.push(paint);
      new ResizeObserver(paint).observe(el);
    });
  }

  /* SHARED HOLO: one small gold holo painted for the GOOD! stickers, the What I Do number circles and the nav name's hover.
     --holo-fill is the plain holo; --holo-text is deepened on light backgrounds so the thin script name holds up.
     Painted once; the CSS drifts it. */
  {
    const cv = document.createElement('canvas'), cx = cv.getContext('2d'); cv.width = 80; cv.height = 52;
    const darkMQ = matchMedia('(prefers-color-scheme: dark)');
    const isDark = () => (document.documentElement.dataset.theme || (darkMQ.matches ? 'dark' : 'light')) === 'dark';
    const root = document.documentElement.style;
    const t = 3;
    const paint = () => {
      midHolo(cx, cv.width, cv.height, t);
      const plain = cv.toDataURL(); root.setProperty('--holo-fill', `url(${plain})`);
      if (isDark()) { root.setProperty('--holo-text', `url(${plain})`); return; }
      cx.globalCompositeOperation = 'multiply'; cx.fillStyle = 'rgba(150, 98, 38, .62)'; cx.fillRect(0, 0, cv.width, cv.height);
      cx.globalCompositeOperation = 'source-over';
      root.setProperty('--holo-text', `url(${cv.toDataURL()})`);
    };
    paint();
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    darkMQ.addEventListener('change', paint);
  }

}
