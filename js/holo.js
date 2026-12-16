/* GOLD HOLO painter: drifting blurred blobs over a gold base. Shared by the main page (gold text, fills)
   and the clubhouse page background. */
{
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
  window.paintHolo = paintHolo;
}
