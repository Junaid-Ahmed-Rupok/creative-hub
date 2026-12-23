// Set pieces: one full-screen drama per poem genre. They run on the same loop as the backdrops in scenes.js, under the names "x-<genre>".
(() => {
  const TAU = Math.PI * 2, { sin, cos, abs, min, max, floor, PI } = Math;
  const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
  const list = (n, f) => Array.from({ length: Math.max(1, Math.round(n)) }, (_, i) => f(i));
  const ease = q => { q = min(1, max(0, q)); return 1 - (1 - q) ** 3; };
  const { glow, mouse } = Scenes;
  // The left side is kept quiet for text on wide screens. u runs 0 to 1 across the acting area.
  const at = (w, h, u) => { const l = w > h * 1.05 ? .4 : .04; return (l + (.97 - l) * u) * w; };
  const limb = (c, a, b, x, y, wd) => { c.lineWidth = wd; c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke(); };
  const dot = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  // A standing or walking person. Arms are angles from straight down.
  function person(c, x, y, h, o = {}) {
    const { col = '#000', l = .25, r = -.25, walk = null, robe = 0, len = .36, belly = 0 } = o, sh = y - h * .79, hip = y - h * .46;
    c.strokeStyle = c.fillStyle = col; c.lineCap = 'round';
    if (robe) { c.beginPath(); c.moveTo(x - h * .09, sh); c.quadraticCurveTo(x - h * .1, hip, x - h * .17, y); c.lineTo(x + h * .17, y); c.quadraticCurveTo(x + h * .1, hip, x + h * .09, sh); c.fill(); }
    else { const s = walk === null ? .05 : sin(walk) * .13; limb(c, x - h * .03, hip, x - h * s - (walk === null ? h * .02 : 0), y, h * .085); limb(c, x + h * .03, hip, x + h * s + (walk === null ? h * .02 : 0), y, h * .085); }
    limb(c, x, sh + h * .05, x, hip, h * .17); if (belly) { c.beginPath(); c.ellipse(x, hip - h * .06, h * belly, h * belly * .95, 0, 0, TAU); c.fill(); }
    const hands = [l, r].map((a, i) => { const sx = x + (i ? 1 : -1) * h * .075, hx = sx - sin(a) * h * len, hy = sh + h * .03 + cos(a) * h * len; limb(c, sx, sh + h * .03, hx, hy, h * .06); return [hx, hy]; });
    limb(c, x, sh, x, sh - h * .05, h * .06); dot(c, x, y - h * .92, h * .078); return hands;
  }
  function horse(c, x, y, s, ph, col) {
    c.strokeStyle = c.fillStyle = col; c.lineCap = 'round'; const b = y - s * .62 - abs(sin(ph)) * s * .1, lean = sin(ph) * .06;
    c.save(); c.translate(x, b); c.rotate(lean);
    c.beginPath(); c.ellipse(0, 0, s * .4, s * .17, 0, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(s * .2, -s * .1); c.quadraticCurveTo(s * .4, -s * .25, s * .47, -s * .5); c.lineTo(s * .58, -s * .5); c.quadraticCurveTo(s * .56, -s * .1, s * .36, s * .1); c.fill();
    c.beginPath(); c.moveTo(s * .46, -s * .5); c.lineTo(s * .52, -s * .62); c.lineTo(s * .57, -s * .53); c.lineTo(s * .76, -s * .34); c.lineTo(s * .7, -s * .27); c.lineTo(s * .52, -s * .36); c.fill();
    [[-.3, 0], [-.24, .7], [.26, 2.4], [.32, 3.1]].forEach(([lx, p]) => { const a = sin(ph + p) * .75, kx = lx * s + sin(a) * s * .28, ky = s * .08 + cos(a) * s * .26, f = a - max(0, cos(ph + p)) * .9; limb(c, lx * s, s * .05, kx, ky, s * .075); limb(c, kx, ky, kx + sin(f) * s * .28, ky + cos(f) * s * .28, s * .045); });
    c.lineWidth = s * .06; c.beginPath(); c.moveTo(-s * .38, -s * .06); c.quadraticCurveTo(-s * .62, -s * .16 + sin(ph) * s * .05, -s * .72, s * .1); c.stroke();
    limb(c, 0, -s * .12, s * .05, -s * .42, s * .13); dot(c, s * .07, -s * .56, s * .075); limb(c, s * .04, -s * .1, s * .1, s * .18, s * .07); limb(c, s * .05, -s * .4, s * .24, -s * .3, s * .055);
    limb(c, -s * .02, -s * .05, s * .5, -s * .98, s * .022); c.beginPath(); c.moveTo(s * .48, -s * .95); c.quadraticCurveTo(s * .25, -s * (1.02 + sin(ph) * .05), s * .08, -s * .84); c.lineTo(s * .4, -s * .8); c.fill(); c.restore();
  }

  const S = {
    // A square full of people. Fists go up on the beat under one great flag.
    bidroho: { make: k => ({ men: list(64, i => ({ u: rnd(-.05, 1.05), row: i % 3, p: rnd(-.35, .35), s: rnd(.88, 1.1), up: rnd() < .72, torch: i % 9 === 0 })).sort((a, b) => a.row - b.row), em: list(80 * k, () => ({ x: rnd(), y: rnd(), v: rnd(.06, .24), s: rnd(.8, 3), p: rnd(TAU) })) }),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const rise = 1 - ease(age / 2.2), beat = max(0, sin(t * 2.6)) ** .6;
        glow(c, at(w, h, .55), h * 1.02, max(w * .6, h), '255,92,30', .5 + .05 * sin(t * 5));
        for (let i = 0; i < 4; i++) glow(c, ((i * .31 + t * .012) % 1.3 - .15) * w, h * (.34 + .1 * sin(i * 2 + t * .1)), h * .5, '120,30,20', .16);
        const px = at(w, h, .5) - mouse.x * 14, py = h * .1 + rise * h * .5, fw = min(w * .42, h * .72), fh = fw * .56, n = 30;
        for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, wv = q => sin(q * 7 - t * 3.4) * fh * .13 * q ** .7, sh = cos(a * 7 - t * 3.4); c.fillStyle = `rgb(${196 + sh * 42 | 0},${28 + sh * 14 | 0},${26 + sh * 10 | 0})`; c.beginPath(); c.moveTo(px + a * fw, py + wv(a)); c.lineTo(px + b * fw + 1, py + wv(b)); c.lineTo(px + b * fw + 1, py + fh + wv(b) + b * fh * .06); c.lineTo(px + a * fw, py + fh + wv(a) + a * fh * .06); c.fill(); }
        c.strokeStyle = '#120203'; c.lineCap = 'round'; limb(c, px, py - h * .03, px - h * .03, h * 1.1, max(5, h * .011));
        for (const m of P.men) { const H = h * (.24 + m.row * .1) * m.s, x = m.u * w - mouse.x * (6 + m.row * 10), y = h * (1.06 + m.row * .07) + rise * h * .5 - (m.up ? beat * H * .05 : 0), col = ['#5e1210', '#33080a', '#120203'][m.row], b = max(0, sin(t * 2.6 + m.p)) ** .6;
          const hd = person(c, x, y, H, { col, l: .5, r: m.up ? -(2.35 + b * .6) : -.4 }); if (m.up) dot(c, hd[1][0], hd[1][1], H * .05);
          if (m.torch) { const [a, d] = hd[1]; c.strokeStyle = '#120203'; limb(c, a, d, a + H * .02, d - H * .2, H * .03); glow(c, a + H * .02, d - H * .28, H * .55, '255,150,50', .4 + .1 * sin(t * 9 + m.u * 20)); c.fillStyle = '#ffcf6a'; c.beginPath(); c.moveTo(a - H * .035, d - H * .2); c.quadraticCurveTo(a - H * .02 + sin(t * 8 + m.u * 9) * H * .03, d - H * .34, a + H * .03 + sin(t * 7) * H * .02, d - H * .4); c.quadraticCurveTo(a + H * .1, d - H * .27, a + H * .07, d - H * .2); c.fill(); } }
        for (const p of P.em) { p.y -= p.v * dt; if (p.y < 0) { p.y = 1; p.x = rnd(); } c.fillStyle = `rgba(${f},${min(1, p.y * 1.4) * (.5 + .5 * sin(t * 7 + p.p))})`; dot(c, (p.x + sin(t + p.p) * .012) * w, p.y * h, p.s); }
      } },

    // Two people under one moon, tied by a red thread. They come close and drift apart.
    prem: { make: k => list(46 * k, () => ({ x: rnd(), y: rnd(), v: rnd(.03, .09), s: rnd(5, 13), p: rnd(TAU), r: rnd(-1, 1) })),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const mx = at(w, h, .55) - mouse.x * 12, my = h * .42, R = min(h * .3, w * .3) * (.6 + .4 * ease(age / 2.4)), g = h * .82, q = .5 + .5 * cos(age * .36), gap = R * (.34 + q * 1.15), H = min(h * .27, w * .36);
        glow(c, mx, my, R * 2.6, f, .34); const d = c.createLinearGradient(0, my - R, 0, my + R); d.addColorStop(0, '#ffd9cf'); d.addColorStop(1, '#e2607f'); c.fillStyle = d; dot(c, mx, my, R);
        c.fillStyle = '#1c0514'; c.beginPath(); c.moveTo(0, h); c.lineTo(0, g + h * .1); c.quadraticCurveTo(mx, g - h * .08, w, g + h * .08); c.lineTo(w, h); c.fill();
        const y = g + h * .012, st = sin(age * .36) * 1, wk = abs(st) > .3 ? t * 4 : null;
        const a = person(c, mx - gap, y, H, { col: '#1c0514', l: .2, r: -1.05 + q * .35, walk: wk }), b = person(c, mx + gap, y, H * .93, { col: '#1c0514', l: 1.05 - q * .35, r: -.2, robe: 1 });
        c.fillStyle = '#1c0514'; c.beginPath(); c.ellipse(mx + gap + H * .045, y - H * .84, H * .07, H * .1, -.3, 0, TAU); c.fill(); // her hair
        c.beginPath(); c.moveTo(mx + gap + H * .07, y - H * .72); for (let i = 0; i <= 10; i++) c.lineTo(mx + gap + H * (.07 + i * .045), y - H * (.72 - i * .02) + sin(i * .8 - t * 2.6) * H * .02 * i * .5); for (let i = 10; i >= 0; i--) c.lineTo(mx + gap + H * (.06 + i * .04), y - H * (.5 - i * .012) + sin(i * .8 - t * 2.6) * H * .02 * i * .5); c.fill();
        const [x1, y1] = a[1], [x2, y2] = b[0]; c.strokeStyle = '#ff2b4a'; c.lineWidth = 2.4; c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, e = sin(u * PI); const X = x1 + (x2 - x1) * u, Y = y1 + (y2 - y1) * u + e * (H * .3 * (1 - q) + sin(u * 9 - t * 2.4) * H * .05); i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke();
        for (const p of P) { p.y += p.v * dt; p.x -= dt * .015; if (p.y > 1.05) { p.y = -.05; p.x = rnd(1.15); } c.save(); c.translate((p.x + sin(t * .7 + p.p) * .03) * w, p.y * h); c.rotate(t * p.r + p.p); c.scale(1, .4 + .5 * abs(sin(t * 1.3 + p.p))); c.fillStyle = `rgba(${f},${.4 + p.s / 28})`; c.beginPath(); c.moveTo(0, -p.s); c.bezierCurveTo(p.s, -p.s * .7, p.s * .8, p.s * .7, 0, p.s); c.bezierCurveTo(-p.s * .8, p.s * .7, -p.s, -p.s * .7, 0, -p.s); c.fill(); c.restore(); }
      } },

    // A nor'wester: palms bend, the sky splits.
    prokriti: { make: k => ({ rain: list(210 * k, () => ({ x: rnd(-.1, 1.4), y: rnd(), v: rnd(1.2, 2.1), l: rnd(16, 46) })), grass: list(170, i => ({ x: i / 170 + rnd(.006), s: rnd(.05, .13), p: rnd(TAU) })), bolt: null, n: 1.2 }),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const gust = .55 + .3 * sin(t * .9) + .15 * sin(t * 2.7); P.n -= dt;
        if (P.n < 0 || !P.bolt) { P.n = rnd(5, 8); let x = at(w, h, rnd(.25, .9)), y = 0; const pts = [[x, 0]], br = []; while (y < h * .62) { y += h * rnd(.03, .08); x += h * rnd(-.06, .055); pts.push([x, y]); if (rnd() < .3) br.push([[x, y], [x + h * rnd(-.14, .14), y + h * .1], [x + h * rnd(-.2, .2), y + h * .18]]); } P.bolt = { pts, br, a: 1 }; }
        const B = P.bolt; B.a = max(0, B.a - dt * 1.5);
        for (let i = 0; i < 6; i++) glow(c, ((i * .23 + t * .02) % 1.5 - .25) * w, h * (.06 + .08 * (i % 3)), h * .55, i % 2 ? '4,26,28' : '70,140,136', i % 2 ? .6 : .2 + B.a * .25);
        if (B.a > 0) { glow(c, B.pts[4][0], h * .1, h * .9, '214,255,246', B.a * .3); c.strokeStyle = `rgba(236,255,250,${B.a})`; c.lineJoin = 'round'; for (const [l, wd] of [[B.pts, 4], ...B.br.map(b => [b, 1.8])]) { c.lineWidth = wd; c.beginPath(); l.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); } }
        for (const [u, s, d] of [[.14, .62, 6], [.5, .84, 14], [.86, .7, 9]]) { const x = at(w, h, u) - mouse.x * d, H = h * s, tx = x - H * (.12 + gust * .24), ty = h * .98 - H * .92 + gust * H * .06, sw = s > .8 ? 1 : .8; c.fillStyle = c.strokeStyle = '#021112'; c.lineCap = 'round';
          c.beginPath(); c.moveTo(x - 13 * sw, h * 1.02); c.quadraticCurveTo(x + H * .02, h - H * .55, tx - 4, ty); c.lineTo(tx + 5, ty); c.quadraticCurveTo(x + H * .05, h - H * .5, x + 15 * sw, h * 1.02); c.fill();
          for (let i = 0; i < 9; i++) { const a = PI + (i - 4) * .36 - gust * .1, L = H * .36, bend = gust * H * .16, ex = tx + cos(a) * L * (cos(a) > 0 ? .55 : 1) - bend, ey = ty + sin(a) * L * .55 + H * .06 * abs(i - 4) * .5 + sin(t * 9 + i) * 3, cx = tx + cos(a) * L * .5 - bend * .3, cy = ty + sin(a) * L * .75 - H * .05; c.lineWidth = 3; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke();
            for (let j = 2; j < 13; j++) { const q = j / 13, X = (1 - q) ** 2 * tx + 2 * q * (1 - q) * cx + q * q * ex, Y = (1 - q) ** 2 * ty + 2 * q * (1 - q) * cy + q * q * ey; limb(c, X, Y, X - H * .035 - gust * 10, Y + H * .075 * (1 - q * .5), 2.4); } } }
        c.strokeStyle = '#021112'; for (const g of P.grass) { const x = g.x * w * 1.05, H = g.s * h * 1.25, b = (gust + sin(t * 4 + g.p) * .1) * H * .8; c.lineWidth = 3; c.beginPath(); c.moveTo(x, h + 4); c.quadraticCurveTo(x, h - H * .6, x - b, h - H); c.stroke(); }
        c.lineWidth = 1.2; for (const p of P.rain) { p.y += p.v * dt; p.x -= p.v * dt * .32; if (p.y > 1.05) { p.y = -.05; p.x = rnd(-.05, 1.45); } c.strokeStyle = `rgba(${f},${.12 + p.l / 110})`; c.beginPath(); c.moveTo(p.x * w, p.y * h); c.lineTo(p.x * w + p.l * .36 * h / w * 1.4, p.y * h - p.l); c.stroke(); }
      } },

    // The light goes, and each time it returns she is standing nearer.
    bhoutik: { make: () => ({ fog: list(8, () => ({ x: rnd(), y: rnd(.6, 1.05), v: rnd(.01, .035), r: rnd(.25, .5) })), bam: list(13, i => ({ x: i < 9 ? rnd(-.02, .36) : rnd(.93, 1.03), s: rnd(8, 20), p: rnd(TAU) })) }),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const T = (age + 1.5) % 13, k = floor(T / 2.6), into = T - k * 2.6, dark = into < .22 ? 1 - into / .22 : into > 2.42 ? (into - 2.42) / .18 : 0, on = into > .3 && (sin(t * 23) > -.93);
        glow(c, at(w, h, .2), h * .2, h * .7, f, .25); c.fillStyle = `rgba(${f},.9)`; dot(c, at(w, h, .16), h * .2, h * .05);
        const bx = at(w, h, .62) - mouse.x * 8, bw = min(h * .8, w * .8), by = h * .9, bh = h * .62, col = '#04060f';
        c.fillStyle = col; c.fillRect(bx - bw / 2, by - bh * .72, bw, bh * .9); c.beginPath(); c.moveTo(bx - bw * .56, by - bh * .7); c.lineTo(bx - bw * .12, by - bh * .98); c.lineTo(bx, by - bh * 1.12); c.lineTo(bx + bw * .1, by - bh * .98); c.lineTo(bx + bw * .56, by - bh * .7); c.fill(); c.fillRect(bx + bw * .26, by - bh * 1.08, bw * .07, bh * .3);
        for (let i = 0; i < 5; i++) { const X = bx - bw * .39 + i * bw * .165, lit = i === 3; c.fillStyle = lit && on ? `rgba(255,206,110,.95)` : '#0d1430'; if (lit && on) glow(c, X + bw * .045, by - bh * .5, h * .22, '255,190,90', .35), c.fillStyle = 'rgba(255,206,110,.95)'; c.fillRect(X, by - bh * .58, bw * .09, bh * .16); c.fillStyle = col; c.fillRect(X + bw * .042, by - bh * .58, bw * .006, bh * .16); c.fillRect(X, by - bh * .505, bw * .09, bh * .008); }
        c.fillStyle = '#0d1430'; c.fillRect(bx - bw * .06, by - bh * .3, bw * .12, bh * .32);
        for (const p of P.fog) { p.x += p.v * dt; if (p.x > 1.5) p.x = -.5; glow(c, p.x * w, p.y * h, p.r * max(w * .7, h), f, .11); }
        if (k < 4) { const H = h * [.17, .28, .46, .92][k], x = bx + [-.0, -.14, .12, -.02][k] * bw, y = by + [0, .04, .1, .42][k] * h, s = sin(t * .9) * H * .012; glow(c, x, y - H * .55, H * .8, '200,214,255', .3);
          const g = c.createLinearGradient(0, y - H, 0, y); g.addColorStop(0, '#eef2ff'); g.addColorStop(.7, 'rgba(206,218,250,.85)'); g.addColorStop(1, 'rgba(190,204,240,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - H * .1 + s, y - H * .84); c.quadraticCurveTo(x + s, y - H * 1.08, x + H * .1 + s, y - H * .84); c.quadraticCurveTo(x + H * .15, y - H * .5, x + H * .19 - s, y); c.lineTo(x - H * .19 - s, y); c.quadraticCurveTo(x - H * .15, y - H * .5, x - H * .1 + s, y - H * .84); c.fill();
          c.fillStyle = '#05060d'; c.beginPath(); c.moveTo(x - H * .062 + s, y - H * .9); c.quadraticCurveTo(x + s, y - H * 1, x + H * .062 + s, y - H * .9); c.quadraticCurveTo(x + H * .075, y - H * .66, x + H * .05, y - H * .5); c.quadraticCurveTo(x, y - H * .44, x - H * .05, y - H * .5); c.quadraticCurveTo(x - H * .075, y - H * .66, x - H * .062 + s, y - H * .9); c.fill();
          if (k > 1) { c.fillStyle = '#fff'; for (const e of [-1, 1]) { c.beginPath(); c.ellipse(x + e * H * .024 + s, y - H * .86, H * .011, H * .006, 0, 0, TAU); c.fill(); } } }
        c.strokeStyle = '#02030a'; for (const b of P.bam) { const x = b.x * w - mouse.x * 26, d = sin(t * .5 + b.p) * 16; c.lineWidth = b.s; c.beginPath(); c.moveTo(x, h * 1.02); c.quadraticCurveTo(x, h * .5, x + d + 14, -10); c.stroke(); c.lineWidth = b.s + 5; for (let i = 1; i < 6; i++) { const y = h * i / 6 + b.p * 6, X = x + (d + 14) * (1 - y / h) ** 2; c.beginPath(); c.moveTo(X, y); c.lineTo(X, y + 3); c.stroke(); } }
        if (dark > 0) { c.fillStyle = `rgba(3,4,12,${dark * .96})`; c.fillRect(0, 0, w, h); }
      } },

    // The alphabet goes for a walk.
    hashi: { make: k => ({ who: list(13, i => ({ ch: 'কখগঘচছজঝটঠডপফবভমযলশহ'[(i * 7) % 20], u: i / 13, row: i % 3, s: rnd(.85, 1.2), p: rnd(TAU), j: rnd(3, 8), hue: ['#ffd454', '#ff6f59', '#7fe0c3', '#ffffff', '#ff9ecb'][i % 5] })).sort((a, b) => a.row - b.row), bits: list(60 * k, i => ({ x: rnd(), y: rnd(), v: rnd(.04, .12), p: rnd(TAU), hue: ['#ffd454', '#ff6f59', '#7fe0c3', '#ffffff'][i % 4] })) }),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const cx = at(w, h, .55); c.save(); c.translate(cx, h * .95); c.rotate(t * .05); for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.07)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, max(w, h) * 1.3, i * PI / 8, (i + 1) * PI / 8); c.fill(); } c.restore();
        for (const b of P.bits) { b.y += b.v * dt; if (b.y > 1) { b.y = -.02; b.x = rnd(); } c.save(); c.translate((b.x + sin(t + b.p) * .02) * w, b.y * h); c.rotate(t * 2 + b.p); c.scale(1, cos(t * 3 + b.p)); c.fillStyle = b.hue; c.globalAlpha = .75; c.fillRect(-5, -3, 10, 6); c.restore(); }
        for (let r = 0; r < 3; r++) { const g = h * (.7 + r * .14); c.fillStyle = ['#17398a', '#112c72', '#0b1f56'][r]; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, g + sin(x * .006 + r * 2) * h * .018); c.lineTo(w, h); c.fill();
          for (const a of P.who) { if (a.row !== r) continue; const dir = r === 1 ? -1 : 1, S = min(h * .26, w * .34) * (.62 + r * .24) * a.s, x = (((a.u + dir * t * (.02 + r * .007)) % 1 + 1) % 1) * (w + S * 2) - S, gy = g + sin(x * .006 + r * 2) * h * .018, st = t * 7 + a.p, jq = ((t + a.p * 3) % a.j) / .8, jump = jq < 1 ? sin(jq * PI) * S * .75 : 0, bob = abs(sin(st)) * S * .05, y = gy - S * .28 - bob - jump - max(0, 1 - ease((age - a.u * .8) / 1.1)) * h;
            c.strokeStyle = a.hue; c.lineCap = 'round'; for (const e of [0, PI]) { const fx = x + sin(st + e) * S * .17 * dir + (e ? 1 : -1) * S * .05, fy = (jump ? y + S * .26 : gy) - max(0, cos(st + e)) * S * .07; limb(c, x + (e ? 1 : -1) * S * .1, y, fx, fy, S * .045); limb(c, fx, fy, fx + S * .07 * dir, fy, S * .06); }
            c.save(); c.translate(x, y); c.rotate(sin(st) * .06 + (jump ? .25 * dir * sin(jq * PI) : 0)); c.scale(1 + bob / S * .6, 1 - bob / S * .6 + (jump ? .1 : 0)); c.font = `800 ${S}px Anek`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = a.hue; c.fillText(a.ch, 0, S * .08); c.restore();
            const ey = y - S * .72; for (const e of [-1, 1]) { c.fillStyle = '#fff'; dot(c, x + e * S * .1, ey, S * .09); c.lineWidth = 2; c.strokeStyle = '#0c1f52'; c.stroke(); c.fillStyle = '#0c1f52'; dot(c, x + e * S * .1 + (mouse.x || dir * .6) * S * .035, ey + mouse.y * S * .035, S * .04); } } }
      } },

    // A great pot on the boil. The lid cannot hold.
    rosona: { make: k => ({ fire: list(26, i => ({ u: i / 26, p: rnd(TAU), s: rnd(.6, 1.15) })), sp: list(22 * k, i => ({ q: rnd(), v: rnd(.24, .42), a: rnd(-1, 1), k: i % 5, r: rnd(-4, 4), s: rnd(.7, 1.3) })), st: list(12, i => ({ x: (i - 5.5) / 5.5, p: rnd(TAU), v: rnd(.5, 1) })) }),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const x = at(w, h, .55) - mouse.x * 10, R = min(h * .3, w * .33), y = h * .66, lift = max(0, sin(t * 5.3) * .5 + sin(t * 8.1) * .5) * R * .09 + max(0, sin(t * .9) - .55) * R * .75, ti = sin(t * 5.3) * .05 + max(0, sin(t * .9) - .55) * .3;
        glow(c, x, y + R * .8, R * 3, '255,130,40', .5 + .05 * sin(t * 8));
        for (const s of P.st) { c.lineCap = 'round'; for (let j = 0; j < 2; j++) { c.lineWidth = R * (.2 - j * .08); const g = c.createLinearGradient(0, y - R * .8, 0, 0); g.addColorStop(0, `rgba(${f},.16)`); g.addColorStop(1, `rgba(${f},0)`); c.strokeStyle = g; c.beginPath(); for (let i = 0; i <= 16; i++) { const q = i / 16, X = x + s.x * R * (.7 + q * .9) + sin(q * 6 - t * s.v * 2.4 + s.p) * R * .2 * q, Y = y - R * .75 - q * (y - R * .5); i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); } }
        for (const p of P.sp) { p.q += p.v * dt; if (p.q > 1) { p.q = 0; p.a = rnd(-1, 1); } const q = p.q, X = x + p.a * R * 2 * q, Y = y - R * .8 - sin(q * PI) * h * .5 + q * q * h * .35, s = R * .075 * p.s; if (q < .03) continue; c.save(); c.translate(X, Y); c.rotate(t * p.r); c.globalAlpha = min(1, (1 - q) * 4);
          if (p.k === 0) { c.fillStyle = '#e3261c'; c.beginPath(); c.moveTo(-s * 1.6, 0); c.quadraticCurveTo(0, -s * 1.2, s * 1.8, s * .3); c.quadraticCurveTo(0, s * .5, -s * 1.6, 0); c.fill(); c.strokeStyle = '#5f8f2c'; limb(c, -s * 1.6, 0, -s * 2.1, -s * .4, s * .3); }
          else if (p.k === 1) { c.fillStyle = '#7f9a3a'; c.beginPath(); c.ellipse(0, 0, s * 1.7, s * .65, 0, 0, TAU); c.fill(); c.strokeStyle = '#4c611d'; limb(c, -s * 1.6, 0, s * 1.6, 0, 1.4); }
          else if (p.k === 2) { c.fillStyle = '#c9803a'; for (let i = 0; i < 8; i++) { c.rotate(PI / 4); c.beginPath(); c.ellipse(s * .75, 0, s * .6, s * .24, 0, 0, TAU); c.fill(); } }
          else if (p.k === 3) { c.strokeStyle = '#f3c7e0'; c.lineWidth = s * .28; for (const r of [1.2, .7]) { c.beginPath(); c.arc(0, 0, s * r, 0, TAU); c.stroke(); } }
          else { c.fillStyle = '#fff3d6'; c.beginPath(); c.ellipse(0, 0, s * .9, s * .26, 0, 0, TAU); c.fill(); } c.restore(); }
        for (const p of P.fire) { const X = x + (p.u - .5) * R * 2.1, H = R * (.35 + .25 * sin(t * 9 + p.p) * p.s) * (1.35 - abs(p.u - .5) * 1.6), b = y + R * 1.02; for (const [m, col] of [[1, 'rgba(255,110,24,.8)'], [.55, 'rgba(255,214,92,.9)']]) { c.fillStyle = col; c.beginPath(); c.moveTo(X - R * .1 * m, b); c.quadraticCurveTo(X - R * .12 * m, b - H * m * .6, X + sin(t * 7 + p.p) * R * .05, b - H * m * 1.4); c.quadraticCurveTo(X + R * .12 * m, b - H * m * .6, X + R * .1 * m, b); c.fill(); } }
        const pot = c.createLinearGradient(x - R, 0, x + R, 0); pot.addColorStop(0, '#2a1006'); pot.addColorStop(.3, '#c26a24'); pot.addColorStop(.42, '#ffcf86'); pot.addColorStop(.55, '#a4501a'); pot.addColorStop(1, '#1f0a03'); c.fillStyle = pot;
        c.beginPath(); c.moveTo(x - R * .78, y - R * .62); c.bezierCurveTo(x - R * 1.35, y - R * .1, x - R * .95, y + R * .72, x, y + R * .74); c.bezierCurveTo(x + R * .95, y + R * .72, x + R * 1.35, y - R * .1, x + R * .78, y - R * .62); c.fill(); c.beginPath(); c.ellipse(x, y - R * .64, R * .9, R * .15, 0, 0, TAU); c.fill(); c.fillStyle = '#2b0d02'; c.beginPath(); c.ellipse(x, y - R * .66, R * .76, R * .1, 0, 0, TAU); c.fill(); glow(c, x, y - R * .72, R * .8, '255,226,170', .5);
        c.save(); c.translate(x + R * ti * .8, y - R * .7 - lift); c.rotate(ti); c.fillStyle = pot; c.setTransform(c.getTransform()); const lid = c.createLinearGradient(-R, 0, R, 0); lid.addColorStop(0, '#2a1006'); lid.addColorStop(.35, '#ffd694'); lid.addColorStop(.6, '#a4501a'); lid.addColorStop(1, '#1f0a03'); c.fillStyle = lid; c.beginPath(); c.moveTo(-R * .84, 0); c.quadraticCurveTo(-R * .5, -R * .38, 0, -R * .4); c.quadraticCurveTo(R * .5, -R * .38, R * .84, 0); c.quadraticCurveTo(0, R * .16, -R * .84, 0); c.fill(); dot(c, 0, -R * .46, R * .1); c.restore();
        c.fillStyle = '#170601'; for (const s of [-1, 1]) { c.beginPath(); c.roundRect(x + s * R * .78 - R * .22, y + R * .66, R * .44, h, 6); c.fill(); } c.fillRect(0, y + R * 1.02, w, h);
      } },

    // He stands still. His reflection walks away.
    jibon: { make: () => ({ rip: list(5, i => ({ p: i * 1.7, x: rnd(-.5, .5), y: rnd(.1, .9) })), bird: list(7, () => ({ x: rnd(), y: rnd(.08, .34), v: rnd(.01, .02), p: rnd(TAU), s: rnd(5, 10) })) }),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const H = h * .6, x = at(w, h, .5) - mouse.x * 6, R = min(h * .24, w * .3), T = age % 16, go = T < 3 ? 0 : ease((T - 3) / 11) , m = h * .23, ink = '#060c10';
        glow(c, x, H - R * .35, R * 4, f, .4); const s = c.createLinearGradient(0, H - R * 1.4, 0, H); s.addColorStop(0, '#f3f8fa'); s.addColorStop(1, '#8fb0bf'); c.save(); c.beginPath(); c.rect(0, 0, w, H); c.clip(); c.fillStyle = s; dot(c, x, H - R * .4, R); c.restore();
        const g = c.createLinearGradient(0, H, 0, h); g.addColorStop(0, 'rgba(120,156,172,.55)'); g.addColorStop(1, 'rgba(10,18,24,.9)'); c.fillStyle = g; c.fillRect(0, H, w, h - H);
        for (let i = 0; i < 18; i++) { const y = H + 5 + (i / 18) ** 1.35 * h * .36, k = R * (1.02 - i * .034) * (.8 + .2 * sin(t * 1.6 + i * 1.3)); c.fillStyle = `rgba(236,246,250,${.42 - i * .02})`; c.fillRect(x - k + sin(t * 1.1 + i) * 7, y, k * 2, 2.5 + i * .25); }
        for (const r of P.rip) { const q = ((t * .16 + r.p) % 1), rr = q * w * .2; c.strokeStyle = `rgba(${f},${(1 - q) * .5})`; c.lineWidth = 1.5; c.beginPath(); c.ellipse(x + r.x * w * .5, H + r.y * (h - H), rr, rr * .2, 0, 0, TAU); c.stroke(); }
        for (const q of [0, .33, .66]) { const a = (t * .22 + q) % 1, rr = a * m * 1.5; c.strokeStyle = `rgba(255,255,255,${(1 - a) * .55})`; c.beginPath(); c.ellipse(x, H + 4, rr, rr * .16, 0, 0, TAU); c.stroke(); }
        c.save(); c.translate(x + go * w * .3, H + 3 + go * h * .03); c.scale(1, -1); c.globalAlpha = (T > 14 ? 16 - T : 2) / 2 * .8; person(c, 0, 0, m * (1 + go * .14), { col: ink, walk: go > 0 && go < 1 ? t * 3.4 : null, l: go ? sin(t * 3.4) * .5 : .15, r: go ? sin(t * 3.4) * .5 : -.15 }); c.restore();
        person(c, x, H + 3, m, { col: ink, l: .12, r: -.12 });
        c.strokeStyle = ink; for (const b of P.bird) { b.x += b.v * dt; if (b.x > 1.05) b.x = -.05; const X = b.x * w, Y = b.y * h, u = sin(t * 5 + b.p) * b.s * .7; c.lineWidth = 2; c.beginPath(); c.moveTo(X - b.s, Y - u); c.quadraticCurveTo(X - b.s * .3, Y - b.s * .2, X, Y); c.quadraticCurveTo(X + b.s * .3, Y - b.s * .2, X + b.s, Y - u); c.stroke(); }
      } },

    // The sky turns around one point while lamps are let go into it.
    adhyatmik: { make: k => ({ st: list(230 * k, () => ({ r: rnd() ** .7, a: rnd(TAU), l: rnd(.12, .55), s: rnd(.6, 2), o: rnd(.25, .95), c: rnd() < .25 })), lamp: list(20, () => ({ x: rnd(-.02, 1.02), q: rnd(), v: rnd(.022, .05), s: rnd(.4, 1.1), p: rnd(TAU) })), ppl: list(17, i => ({ x: i / 16 + rnd(-.02, .02), s: rnd(.85, 1.1), up: rnd() < .55, p: rnd(TAU) })) }),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const x = at(w, h, .56) - mouse.x * 8, y = h * .34, R = Math.hypot(w, h) * .72, grow = ease(age / 3.5);
        glow(c, x, y, h * .75, f, .3); c.lineCap = 'round'; for (const s of P.st) { c.strokeStyle = s.c ? `rgba(255,190,140,${s.o})` : `rgba(${f},${s.o})`; c.lineWidth = s.s; const a = s.a + t * .035; c.beginPath(); c.arc(x, y, 6 + s.r * R, a, a + .02 + s.l * grow); c.stroke(); }
        glow(c, x, y, h * .1, '255,250,230', .9); c.fillStyle = '#fffbe9'; dot(c, x, y, 4 + sin(t * 2) * 1);
        for (let i = 0; i < 7; i++) { const a = PI * .5 + (i - 3) * .2 + sin(t * .2 + i) * .03, g = c.createLinearGradient(x, y, x + cos(a) * h * .7, y + sin(a) * h * .7); g.addColorStop(0, `rgba(${f},.17)`); g.addColorStop(1, `rgba(${f},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(x, y); c.lineTo(x + cos(a - .05) * h, y + sin(a - .05) * h); c.lineTo(x + cos(a + .05) * h, y + sin(a + .05) * h); c.fill(); }
        c.fillStyle = '#05041a'; c.beginPath(); c.moveTo(0, h); c.lineTo(0, h * .9); c.quadraticCurveTo(w * .5, h * .85, w, h * .91); c.lineTo(w, h); c.fill();
        for (const p of P.ppl) { const H = h * .13 * p.s; person(c, p.x * w, h * .915, H, { col: '#05041a', robe: p.p > 3, l: p.up ? 2.7 + sin(t + p.p) * .1 : .3, r: p.up ? -2.7 - sin(t + p.p) * .1 : -.3 }); }
        for (const l of P.lamp) { l.q += l.v * dt; if (l.q > 1) { l.q = 0; l.x = rnd(); } const X = (l.x + sin(t * .4 + l.p) * .02) * w, Y = h * (.84 - l.q * .95), s = h * .034 * l.s * (1 - l.q * .45), a = min(1, l.q * 9); glow(c, X, Y, s * 4.5, '255,160,60', .45 * a); const g = c.createLinearGradient(0, Y - s * 1.3, 0, Y + s); g.addColorStop(0, `rgba(214,92,30,${a})`); g.addColorStop(1, `rgba(255,232,150,${a})`); c.fillStyle = g; c.beginPath(); c.moveTo(X - s * .55, Y + s); c.quadraticCurveTo(X - s * 1.1, Y - s * 1.3, X, Y - s * 1.35); c.quadraticCurveTo(X + s * 1.1, Y - s * 1.3, X + s * .55, Y + s); c.fill(); }
      } },

    // Old film: the leader counts down, then the riders come.
    itihas: { make: () => ({ rid: list(5, i => ({ u: i * .24, s: [.8, 1, .7, .92, .75][i], p: rnd(TAU), y: [.02, .05, 0, .04, .01][i] })), dust: list(60, () => ({ x: rnd(), y: rnd(.5, 1), r: rnd(.04, .12), v: rnd(.05, .15) })), scr: list(5, () => ({ x: rnd(), v: rnd(.4, 2) })) }),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const cyc = 17, T = age % cyc, jx = (sin(t * 41) + sin(t * 67)) * .8, jy = sin(t * 53) * 1.2, x = at(w, h, .52), y = h * .46, R = min(h * .33, w * .4);
        c.save(); c.translate(jx, jy); glow(c, x, y, max(w * .55, h * .8), '255,226,164', .62 + .05 * sin(t * 31)); const n = 3 - floor(T / 1.35);
        if (n > 0 && T < 4.05) { const a = T % 1.35 / 1.35; c.fillStyle = 'rgba(28,20,8,.34)'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, max(w, h), -PI / 2, -PI / 2 + a * TAU); c.fill(); c.strokeStyle = '#1c150a'; c.lineWidth = 3; for (const r of [1, .86]) { c.beginPath(); c.arc(x, y, R * r, 0, TAU); c.stroke(); } limb(c, x - w, y, x + w, y, 2); limb(c, x, 0, x, h, 2); c.fillStyle = '#1c150a'; c.font = `800 ${R * 1.25}px Anek`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('০১২৩'[n], x, y + R * .1); }
        else { const T2 = T - 4.05, a = min(1, T2 * 1.5, (cyc - T) * 1.5), g = h * .82; c.globalAlpha = a;
          c.fillStyle = 'rgba(92,70,32,.8)'; c.beginPath(); c.moveTo(-20, g); const off = T2 * 9; for (let i = 0; i <= 24; i++) { const X = i / 24 * (w + 60) - 20, u = i * 1.7; c.lineTo(X, g - h * (.13 + .06 * sin(u + off * .02) + .04 * sin(u * 2.3))); } c.lineTo(w + 20, g); c.fill();
          c.fillStyle = '#2f230f'; const fx = w * .9 - T2 * w * .02, fs = h * .2; for (const [ox, ow, oh] of [[-1.1, .5, 1.1], [-.6, 1, .75], [.4, .5, 1.3]]) { c.fillRect(fx + ox * fs, g - oh * fs - h * .02, ow * fs, oh * fs + h * .1); for (let i = 0; i < 4; i++) c.fillRect(fx + ox * fs + i * ow * fs / 3.6, g - oh * fs - h * .05, ow * fs / 7, h * .04); }
          c.fillStyle = '#1c1206'; c.fillRect(-20, g, w + 40, h);
          for (const d of P.dust) { d.x -= d.v * dt; if (d.x < -.1) { d.x = 1.1; } glow(c, d.x * w, h * (.7 + d.y * .2), d.r * h, '214,176,108', .17); }
          for (const r of P.rid) { const s = min(h * .34, w * .44) * r.s, X = -s * 1.4 + (T2 * .135 - r.u + .3) * (w + s); horse(c, X, g + h * r.y + s * .06, s, t * 10.5 + r.p, '#140d04'); glow(c, X - s * .7, g + h * r.y, s * .55, '224,190,126', .3); } c.globalAlpha = 1; }
        c.restore();
        for (const s of P.scr) { if (sin(t * s.v * 3 + s.x * 40) > .55) { c.fillStyle = 'rgba(255,244,214,.3)'; c.fillRect((s.x + sin(t * s.v) * .01) * w, 0, 1.4, h); } }
        c.fillStyle = 'rgba(20,14,5,.8)'; for (let i = 0; i < 7; i++) { const q = floor(t * 12) * 7.13 + i * 3.7; c.fillRect(abs(sin(q) * 9973 % 1) * w, abs(cos(q * 1.3) * 7919 % 1) * h, 2 + i % 3, 2 + i % 4); }
      } },

    // A puppet makes a speech. The front rows agree with everything.
    byango: { make: () => ({ heads: list(26, i => ({ u: i / 26, row: i % 2, s: rnd(.9, 1.15), p: rnd(-.25, .25), cap: i % 5 })) }),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const x = at(w, h, .55), top = h * .1, fl = h * .8, H = min(h * .5, w * .62), k = floor(t * 2.6), j = n => { const a = sin((k + n) * 12.9898) * 43758.5453, b = sin((k + 1 + n) * 12.9898) * 43758.5453, q = min(1, (t * 2.6 % 1) * 3); return (a - floor(a)) * (1 - q) + (b - floor(b)) * q; };
        const cone = c.createLinearGradient(0, 0, 0, fl); cone.addColorStop(0, `rgba(${f},.5)`); cone.addColorStop(1, `rgba(${f},.12)`); c.fillStyle = cone; c.beginPath(); c.moveTo(x - 20, -10); c.lineTo(x + 20, -10); c.lineTo(x + H * .85, fl); c.lineTo(x - H * .85, fl); c.fill(); c.fillStyle = `rgba(${f},.42)`; c.beginPath(); c.ellipse(x, fl, H * .85, H * .11, 0, 0, TAU); c.fill();
        const bob = j(1) * H * .05, px = x + (j(5) - .5) * H * .1, by = top + j(9) * h * .03, tilt = (j(3) - .5) * .5, ink = '#0c1203', al = 1.1 + j(2) * 1.7, ar = -(.9 + j(7) * 1.9);
        c.strokeStyle = c.fillStyle = '#4a2f10'; c.save(); c.translate(px, by); c.rotate(tilt); c.fillRect(-H * .34, -5, H * .68, 10); c.fillRect(-5, -H * .1, 10, H * .2); const ends = [[-H * .33, 0], [H * .33, 0], [0, 0]].map(([a, b]) => [px + a * cos(tilt), by + a * sin(tilt)]); c.restore();
        // the hand that holds it
        c.fillStyle = '#0c1203'; c.beginPath(); c.roundRect(px - H * .1, -20, H * .2, by - H * .06, 12); c.fill(); for (let i = 0; i < 4; i++) { c.beginPath(); c.roundRect(px - H * .11 + i * H * .055, by - H * .12, H * .046, H * .16, 8); c.fill(); }
        const hd = person(c, px, fl - bob, H * .72, { col: ink, l: al, r: ar, belly: .17, len: .33, walk: j(4) * 3 }); c.strokeStyle = `rgba(${f},.75)`; limb(c, ...ends[0], ...hd[0], 1.3); limb(c, ...ends[1], ...hd[1], 1.3); limb(c, ...ends[2], px, fl - bob - H * .72, 1.3);
        const hy = fl - bob - H * .72 * .92, jaw = H * .01 + j(6) * H * .03, wood = '#d3a261', cut = '#5a3512'; c.fillStyle = wood; for (const q of [hd[0], hd[1]]) dot(c, ...q, H * .028);
        c.fillRect(px - H * .035, hy + H * .03 + jaw, H * .07, H * .045); c.fillStyle = '#3a1c08'; c.fillRect(px - H * .035, hy + H * .03, H * .07, jaw); c.fillStyle = wood; c.beginPath(); c.roundRect(px - H * .075, hy - H * .075, H * .15, H * .11, H * .03); c.fill();
        c.fillStyle = '#fffbe9'; for (const e of [-1, 1]) dot(c, px + e * H * .032, hy - H * .02, H * .015); c.fillStyle = cut; for (const e of [-1, 1]) dot(c, px + e * H * .032 + (j(8) - .5) * H * .014, hy - H * .02, H * .007); c.beginPath(); c.moveTo(px, hy + H * .008); c.quadraticCurveTo(px + H * .05, hy - H * .002, px + H * .07, hy + H * .02); c.quadraticCurveTo(px + H * .03, hy + H * .034, px, hy + H * .02); c.quadraticCurveTo(px - H * .03, hy + H * .034, px - H * .07, hy + H * .02); c.quadraticCurveTo(px - H * .05, hy - H * .002, px, hy + H * .008); c.fill();
        c.fillStyle = ink; c.beginPath(); c.moveTo(px - H * .08, hy - H * .06); c.lineTo(px - H * .065, hy - H * .125); c.lineTo(px + H * .065, hy - H * .125); c.lineTo(px + H * .08, hy - H * .06); c.fill();
        c.fillStyle = '#cf1f2e'; c.beginPath(); c.moveTo(px - H * .016, hy + H * .09); c.lineTo(px + H * .016, hy + H * .09); c.lineTo(px + H * .03, hy + H * .27); c.lineTo(px, hy + H * .31); c.lineTo(px - H * .03, hy + H * .27); c.fill();
        c.fillStyle = '#26330c'; c.fillRect(x - H * .56, fl - H * .3, H * .2, H * .32); c.fillRect(x - H * .6, fl - H * .32, H * .28, H * .04); c.strokeStyle = '#26330c'; limb(c, x - H * .46, fl - H * .32, x - H * .36, fl - H * .45, 5); dot(c, x - H * .35, fl - H * .46, H * .026);
        for (const p of P.heads) { const s = h * (.052 + p.row * .02) * p.s, nod = max(0, sin(t * 5.2 + p.p)), X = p.u * w * 1.04 + (p.row ? w * .02 : 0) - mouse.x * (6 + p.row * 10), Y = h * (.9 + p.row * .08) + nod * s * .5; c.fillStyle = c.strokeStyle = p.row ? '#060a01' : '#141d05'; dot(c, X, Y, s); c.beginPath(); c.ellipse(X, Y + s * 2.4, s * 1.9, s * 1.6, 0, 0, TAU); c.fill(); if (p.cap === 1) { c.fillRect(X - s, Y - s * 1.25, s * 2, s * .7); } if (p.cap === 3) { limb(c, X - s * 1.3, Y + s * 1.3, X - s * .25, Y - s * 1.7 + nod * s, s * .5); limb(c, X + s * 1.3, Y + s * 1.3, X + s * .25, Y - s * 1.7 + nod * s, s * .5); } }
        const op = ease((age - .3) / 2.4), cw = w * (.52 - op * (w > h ? .43 : .44)); for (const s of [-1, 1]) { const n = 7; for (let i = 0; i < n; i++) { const a = i / n * cw, b = cw / n + 1, wv = sin(t * .8 + i) * 4, X = s < 0 ? a : w - a - b, g = c.createLinearGradient(X, 0, X + b, 0); g.addColorStop(0, '#3a0a0c'); g.addColorStop(.45, '#9c1f22'); g.addColorStop(1, '#2a0607'); c.fillStyle = g; c.beginPath(); c.moveTo(X, 0); c.lineTo(X + b, 0); c.lineTo(X + b + wv, h); c.lineTo(X + wv, h); c.fill(); } }
      } },

    // A boatman, a lantern, and something large underneath.
    kahini: { make: k => ({ st: list(70 * k, () => ({ x: rnd(), y: rnd(.5), s: rnd(.5, 1.7), p: rnd(TAU) })), tree: list(46, i => ({ x: i / 45, s: rnd(.02, .06) })) }),
      draw(c, w, h, t, dt, P, f, lo, age) {
        const L = h * .6, x = at(w, h, .5), R = min(h * .2, w * .22), wave = (i, X) => L + i * h * .085 + sin(X * .006 + t * (.8 + i * .2) + i * 2) * h * .016 + sin(X * .017 - t * 1.1 + i) * h * .006, mx = at(w, h, .74) - mouse.x * 5;
        for (const s of P.st) { c.fillStyle = `rgba(255,255,255,${.25 + .6 * abs(sin(t * .7 + s.p))})`; dot(c, s.x * w, s.y * h, s.s); }
        glow(c, mx, L - R * .9, R * 3.6, f, .45); c.fillStyle = '#fff0cf'; dot(c, mx, L - R * .9, R); c.fillStyle = 'rgba(214,186,140,.35)'; for (const [a, b, r] of [[-.35, -.2, .2], [.25, .3, .14], [.1, -.45, .1]]) dot(c, mx + a * R, L - R * .9 + b * R, r * R);
        c.fillStyle = '#04202e'; for (const s of P.tree) dot(c, s.x * w - mouse.x * 8, L - s.s * h * .4, s.s * h); c.fillRect(0, L - h * .012, w, h * .03);
        const g = c.createLinearGradient(0, L, 0, h); g.addColorStop(0, '#1a6d8d'); g.addColorStop(1, '#02131d'); c.fillStyle = g; c.beginPath(); c.moveTo(0, h); for (let X = 0; X <= w + 14; X += 14) c.lineTo(X, wave(0, X)); c.lineTo(w, h); c.fill();
        for (let i = 0; i < 12; i++) { const k = R * (.9 - i * .04) * (.6 + .4 * sin(t * 1.7 + i * 1.4)); c.fillStyle = `rgba(255,240,207,${.42 - i * .03})`; c.fillRect(mx - k + sin(t + i) * 9, L + 9 + i * h * .02, k * 2, 3); }
        // the long shape below
        const q = ((age + 5) % 20) / 20, S = min(w * .62, h * 1.1), fx = (1.15 - q * 1.6) * w + S * .3, fy = h * .87; c.fillStyle = 'rgba(1,10,16,.8)'; c.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, X = fx + u * S, Y = fy + sin(u * 5 - t * 2) * S * .02 * u - sin(u ** .7 * PI) * S * .085; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } const ty = fy + sin(5 - t * 2) * S * .02; c.lineTo(fx + S * 1.14, ty - S * .1); c.lineTo(fx + S * 1.08, ty); c.lineTo(fx + S * 1.14, ty + S * .09); for (let i = 30; i >= 0; i--) { const u = i / 30; c.lineTo(fx + u * S, fy + sin(u * 5 - t * 2) * S * .02 * u + sin(u ** .7 * PI) * S * .075); } c.fill(); c.beginPath(); c.moveTo(fx + S * .4, fy - S * .06); c.lineTo(fx + S * .55, fy - S * .15); c.lineTo(fx + S * .6, fy - S * .05); c.fill(); c.fillStyle = '#ffd873'; dot(c, fx + S * .1, fy - S * .018, S * .009); glow(c, fx + S * .1, fy - S * .018, S * .06, '255,216,115', .5);
        const B = min(h * .34, w * .42), bx = x - B * .1 + sin(t * .25) * w * .03 - mouse.x * 16, by = wave(1, bx) + 2, tl = (wave(1, bx + 60) - wave(1, bx - 60)) / 120, row = sin(t * 1.7), ink = '#020d14'; c.save(); c.translate(bx, by); c.rotate(tl + sin(t * .9) * .02); c.fillStyle = ink; c.beginPath(); c.moveTo(-B * .82, -B * .2); c.quadraticCurveTo(-B * .4, B * .16, 0, B * .15); c.quadraticCurveTo(B * .5, B * .15, B * .95, -B * .3); c.quadraticCurveTo(B * .4, -B * .02, 0, -B * .02); c.quadraticCurveTo(-B * .4, -B * .02, -B * .82, -B * .2); c.fill(); c.beginPath(); c.moveTo(-B * .4, 0); c.quadraticCurveTo(-B * .36, -B * .32, -B * .08, -B * .32); c.quadraticCurveTo(B * .18, -B * .32, B * .22, 0); c.fill();
        const hd = person(c, B * .52, -B * .06, B * .56, { col: ink, l: .8 + row * .35, r: -.5 + row * .3 }); c.strokeStyle = ink; limb(c, hd[0][0] - B * .02, hd[0][1] - B * .22, hd[1][0] + B * (.18 + row * .1), B * .42, B * .024);
        limb(c, -B * .64, -B * .12, -B * .64, -B * .4, B * .018); limb(c, -B * .64, -B * .4, -B * .54, -B * .4, B * .018); glow(c, -B * .54, -B * .3, B * .5, '255,190,90', .55 + .06 * sin(t * 6)); c.fillStyle = '#ffd98a'; c.beginPath(); c.roundRect(-B * .57, -B * .37, B * .06, B * .1, 3); c.fill(); c.restore();
        for (const i of [2, 3]) { c.fillStyle = `rgba(2,19,29,${i === 2 ? .55 : .8})`; c.beginPath(); c.moveTo(0, h); for (let X = 0; X <= w + 14; X += 14) c.lineTo(X, wave(i, X) + h * .03); c.lineTo(w, h); c.fill(); }
      } }
  };
  for (const k in S) Scenes.add('x-' + k, S[k]);
})();
