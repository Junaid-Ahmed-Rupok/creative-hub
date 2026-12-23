// Living backdrops. One scene per poem genre, all drawn on canvas by a single shared loop.
const Scenes = (() => {
  const TAU = Math.PI * 2, rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
  // bg: page colour while the genre is on. fg: colour of the moving parts.
  const LOOK = {
    bidroho: { bg: '#5b1013', lo: '#260507', fg: '255,146,70' }, prem: { bg: '#5a1a41', lo: '#270a1d', fg: '248,170,188' },
    prokriti: { bg: '#0e4543', lo: '#041e1f', fg: '176,226,214' }, bhoutik: { bg: '#1b2440', lo: '#070a17', fg: '186,200,236' },
    hashi: { bg: '#1c449b', lo: '#0c1f52', fg: '255,212,84' }, rosona: { bg: '#73300d', lo: '#301203', fg: '255,222,176' },
    jibon: { bg: '#2a3f4c', lo: '#0f1a21', fg: '170,200,214' }, adhyatmik: { bg: '#251f5c', lo: '#0b0926', fg: '255,232,176' },
    itihas: { bg: '#4a3a1e', lo: '#1c150a', fg: '238,208,146' }, byango: { bg: '#39481a', lo: '#151c07', fg: '234,240,176' },
    kahini: { bg: '#0b4560', lo: '#031b28', fg: '156,216,238' }
  };
  const many = (n, f) => Array.from({ length: Math.max(3, Math.round(n)) }, f);
  const glow = (c, x, y, r, rgb, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };

  // Each entry: make(area factor) returns particles; draw(ctx, w, h, time, dt, particles, rgb).
  const KIND = {
    bidroho: { make: k => many(90 * k, () => ({ x: rnd(), y: rnd(), v: rnd(.05, .2), s: rnd(.8, 3), p: rnd(TAU) })),
      draw(c, w, h, t, dt, P, f) {
        glow(c, w * .5, h * 1.12, Math.max(w * .6, h * .8), '255,84,30', .42 + .06 * Math.sin(t * 5) + .03 * Math.sin(t * 13));
        for (const p of P) { p.y -= p.v * dt; if (p.y < -.05) { p.y = 1.05; p.x = rnd(); }
          const x = (p.x + Math.sin(t * 1.3 + p.p) * .012) * w, y = p.y * h, a = Math.min(1, p.y * 1.5) * (.55 + .45 * Math.sin(t * 7 + p.p));
          c.fillStyle = `rgba(${f},${Math.max(.05, a)})`; c.beginPath(); c.ellipse(x, y, p.s * .8, p.s * 1.7, 0, 0, TAU); c.fill(); }
      } },
    prem: { make: k => many(34 * k, () => ({ x: rnd(), y: rnd(), v: rnd(.03, .08), s: rnd(6, 15), p: rnd(TAU), r: rnd(-1, 1) })),
      draw(c, w, h, t, dt, P, f) {
        glow(c, w * .78, h * .25, Math.max(w, h) * .5, f, .16);
        for (const p of P) { p.y += p.v * dt; if (p.y > 1.08) { p.y = -.08; p.x = rnd(); }
          c.save(); c.translate((p.x + Math.sin(t * .7 + p.p) * .035) * w, p.y * h); c.rotate(t * p.r + p.p); c.scale(1, .45 + .4 * Math.sin(t * 1.4 + p.p));
          c.fillStyle = `rgba(${f},${.35 + p.s / 34})`; c.beginPath(); c.moveTo(0, -p.s); c.bezierCurveTo(p.s, -p.s * .7, p.s * .8, p.s * .7, 0, p.s); c.bezierCurveTo(-p.s * .8, p.s * .7, -p.s, -p.s * .7, 0, -p.s); c.fill(); c.restore(); }
      } },
    prokriti: { make: k => many(130 * k, () => ({ x: rnd(-.1, 1.1), y: rnd(), v: rnd(.9, 1.7), l: rnd(12, 34), h: rnd(.84, 1) })),
      draw(c, w, h, t, dt, P, f) {
        c.lineWidth = 1.2;
        for (const p of P) { p.y += p.v * dt; p.x -= p.v * dt * .1;
          if (p.y > p.h) { const a = p.y - p.h; c.strokeStyle = `rgba(${f},${Math.max(0, .55 - a * 2.4)})`; c.beginPath(); c.ellipse(p.x * w, p.h * h, 3 + a * 70, 1 + a * 20, 0, 0, TAU); c.stroke(); if (a > .23) { p.y = rnd(-.3, 0); p.x = rnd(-.05, 1.15); } continue; }
          c.strokeStyle = `rgba(${f},${.12 + p.l / 90})`; c.beginPath(); c.moveTo(p.x * w, p.y * h); c.lineTo(p.x * w + p.l * .13, p.y * h - p.l); c.stroke(); }
      } },
    bhoutik: { make: k => [...many(7, () => ({ fog: 1, x: rnd(), y: rnd(.45, 1.05), v: rnd(.008, .03), r: rnd(.25, .5) })), ...many(9 * k, () => ({ x: rnd(.04, .96), y: rnd(.1, .92), s: rnd(5, 13), p: rnd(40), d: rnd(4, 9) }))],
      draw(c, w, h, t, dt, P, f) {
        glow(c, w * .84, h * .2, Math.min(w, h) * .55, f, .22); c.fillStyle = `rgba(${f},${(w < 700 && h > 300 ? .28 : .85)})`; c.beginPath(); c.arc(w * .84, h * .2, Math.min(w, h) * .055, 0, TAU); c.fill();
        for (const p of P) {
          if (p.fog) { p.x += p.v * dt; if (p.x > 1.5) p.x = -.5; glow(c, p.x * w, p.y * h, p.r * Math.max(w, h), f, .1); continue; }
          const q = ((t + p.p) % p.d) / p.d; if (q > .55) continue;
          const a = Math.min(1, q * 12, (.55 - q) * 12), lid = Math.abs(q - .27) < .015 ? .1 : 1, x = p.x * w, y = p.y * h;
          for (const s of [-1, 1]) { c.fillStyle = `rgba(255,214,102,${a * .95})`; c.beginPath(); c.ellipse(x + s * p.s, y, p.s * .62, p.s * .5 * lid, s * .35, 0, TAU); c.fill();
            if (lid === 1) { c.fillStyle = `rgba(10,12,24,${a})`; c.beginPath(); c.ellipse(x + s * p.s + Math.sin(t * .8 + p.p) * p.s * .2, y, p.s * .13, p.s * .4, 0, 0, TAU); c.fill(); } } }
      } },
    hashi: { make: k => many(20 * k, (_, i) => ({ ch: 'অআইঈউএওকখগঘঙচছজঝঞটঠডঢণবভমহড়'.match(/[\u0980-\u09ff]\u09bc?/g)[i % 26], x: rnd(), y: rnd(), s: rnd(22, 74), p: rnd(TAU), v: rnd(.012, .04) })),
      draw(c, w, h, t, dt, P, f) {
        c.textAlign = 'center'; c.textBaseline = 'middle';
        for (const p of P) { p.x += p.v * dt; if (p.x > 1.08) p.x = -.08; const b = Math.abs(Math.sin(t * 1.5 + p.p));
          c.save(); c.translate(p.x * w, p.y * h - b * 26); c.rotate(Math.sin(t * 1.1 + p.p) * .3); c.scale(1 + (1 - b) * .07, 1 - (1 - b) * .09); c.font = `800 ${p.s}px Anek`; c.fillStyle = `rgba(${f},${.16 + p.s / 260})`; c.fillText(p.ch, 0, 0); c.restore(); }
      } },
    rosona: { make: k => many(9 * Math.sqrt(k), (_, i) => ({ x: (i + rnd(.2, .8)) / Math.max(3, Math.round(9 * Math.sqrt(k))), p: rnd(TAU), v: rnd(.35, .8), wd: rnd(10, 26), top: rnd(.05, .45) })),
      draw(c, w, h, t, dt, P, f) {
        glow(c, w * .5, h * 1.15, Math.max(w * .55, h * .7), '255,150,60', .4); c.lineCap = 'round';
        for (const p of P) for (let j = 0; j < 3; j++) { c.lineWidth = p.wd * (1 - j * .28); const g = c.createLinearGradient(0, h, 0, p.top * h); g.addColorStop(0, `rgba(${f},0)`); g.addColorStop(.3, `rgba(${f},.085)`); g.addColorStop(1, `rgba(${f},0)`); c.strokeStyle = g; c.beginPath();
          for (let y = 1; y >= p.top; y -= .04) { const x = p.x * w + Math.sin(y * 9 + t * p.v * 2 + p.p + j * .2) * (1.1 - y) * 62; y === 1 ? c.moveTo(x, y * h) : c.lineTo(x, y * h); } c.stroke(); }
      } },
    jibon: { make: k => many(7 * k, () => ({ x: rnd(), y: rnd(), p: rnd(9), d: rnd(6, 11) })),
      draw(c, w, h, t, dt, P, f) {
        for (const p of P) { const q = ((t + p.p) % p.d) / p.d; if (q < p.q) { p.x = rnd(); p.y = rnd(); } p.q = q;
          for (let j = 0; j < 4; j++) { const r = (q - j * .09) * Math.max(w, h) * .3; if (r <= 0) continue; c.strokeStyle = `rgba(${f},${Math.max(0, (1 - q) * .55 - j * .06)})`; c.lineWidth = 1.5; c.beginPath(); c.ellipse(p.x * w, p.y * h, r, r * .42, 0, 0, TAU); c.stroke(); } }
      } },
    adhyatmik: { make: k => many(130 * k, () => ({ x: rnd(), y: rnd(), s: rnd(.5, 2.1), p: rnd(TAU), v: rnd(.6, 2.4) })),
      draw(c, w, h, t, dt, P, f) {
        const m = Math.min(w, h) * .085, mx = w * .82, my = h * .22 + Math.sin(t * .3) * 5;
        glow(c, mx, my, m * 5, f, .2); c.fillStyle = `rgba(${f},${(w < 700 && h > 300 ? .28 : .95)})`; c.beginPath(); c.arc(mx, my, m, .5, TAU - 1.1); c.arc(mx + m * .42, my - m * .22, m * .8, TAU - 1.0, .35, true); c.closePath(); c.fill();
        for (const p of P) { c.fillStyle = `rgba(${f},${.25 + .65 * Math.abs(Math.sin(t * p.v * .5 + p.p))})`; c.beginPath(); c.arc(((p.x + t * .0012) % 1) * w, p.y * h, p.s, 0, TAU); c.fill(); }
        const q = (t % 7) / .9; if (q < 1) { const x = w * (.15 + q * .4), y = h * (.12 + q * .22), g = c.createLinearGradient(x, y, x - 110, y - 48); g.addColorStop(0, `rgba(${f},${1 - q})`); g.addColorStop(1, `rgba(${f},0)`); c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 110, y - 48); c.stroke(); }
      } },
    itihas: { make: k => many(90 * k, () => ({ x: rnd(), y: rnd(), s: rnd(.6, 2.6), p: rnd(TAU), v: rnd(.004, .02) })),
      draw(c, w, h, t, dt, P, f) {
        const s = Math.sin(t * .18) * .05; c.save();
        for (const [a, b, o] of [[.5, .8, .13], [.7, .86, .1]]) { const g = c.createLinearGradient(w, 0, w * .2, h); g.addColorStop(0, `rgba(${f},${o * 2.2})`); g.addColorStop(1, `rgba(${f},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(w * (a + s + .22), 0); c.lineTo(w * (b + s + .22), 0); c.lineTo(w * (b - .45 + s), h); c.lineTo(w * (a - .62 + s), h); c.fill(); } c.restore();
        for (const p of P) { p.y -= p.v * dt; if (p.y < 0) p.y = 1; c.fillStyle = `rgba(${f},${.2 + .5 * Math.abs(Math.sin(t * .5 + p.p))})`; c.beginPath(); c.arc((p.x + Math.sin(t * .25 + p.p) * .03) * w, p.y * h, p.s, 0, TAU); c.fill(); }
      } },
    byango: { make: k => many(26 * k, () => ({ x: rnd(), y: rnd(), v: rnd(.05, .13), s: rnd(12, 30), p: rnd(TAU), r: rnd(.6, 2) })),
      draw(c, w, h, t, dt, P, f) {
        for (const p of P) { p.y += p.v * dt; if (p.y > 1.1) { p.y = -.1; p.x = rnd(); } const k = Math.cos(t * p.r + p.p);
          c.save(); c.translate((p.x + Math.sin(t * p.r * .8 + p.p) * .03) * w, p.y * h); c.rotate(Math.sin(t * .6 + p.p) * .7); c.scale(1, k); c.fillStyle = `rgba(${f},${.14 + Math.abs(k) * .26})`; c.fillRect(-p.s / 2, -p.s * .66, p.s, p.s * 1.32);
          c.fillStyle = 'rgba(20,26,6,.4)'; for (let j = 0; j < 4; j++) c.fillRect(-p.s * .36, -p.s * .45 + j * p.s * .24, p.s * (j === 3 ? .4 : .72), 1.6); c.restore(); }
      } },
    kahini: { make: () => [0, 1, 2, 3].map(i => ({ i })),
      draw(c, w, h, t, dt, P, f) {
        const wave = (i, x) => h * (.66 + i * .085) + Math.sin(x / w * (5 + i * 1.6) + t * (.5 + i * .16)) * h * .02 + Math.sin(x / w * 13 - t * .7 + i) * h * .007;
        glow(c, w * .76, h * .34, Math.min(w, h) * .6, f, .3); c.fillStyle = `rgba(255,238,200,${(w < 700 && h > 300 ? .28 : .9)})`; c.beginPath(); c.arc(w * .76, h * .34, Math.min(w, h) * .07, 0, TAU); c.fill();
        for (const { i } of P) {
          if (i === 2) { const x = ((t * .012 + .3) % 1.3 - .15) * w, y = wave(1, x) + 3, s = Math.min(w, h) * .07, tilt = Math.sin(t * .9) * .05; c.save(); c.translate(x, y); c.rotate(tilt); c.fillStyle = '#03141e'; c.beginPath(); c.moveTo(-s * 1.7, -s * .45); c.quadraticCurveTo(0, s * .75, s * 1.8, -s * .6); c.quadraticCurveTo(0, s * .02, -s * 1.7, -s * .45); c.fill(); c.beginPath(); c.arc(-s * .15, -s * .05, s * .55, Math.PI, 0); c.fill(); c.fillRect(s * .95, -s * 1.1, s * .1, s * .9); c.beginPath(); c.arc(s, -s * 1.15, s * .14, 0, TAU); c.fill(); c.restore(); }
          c.fillStyle = `rgba(${f},${.1 + i * .035})`; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w + 12; x += 12) c.lineTo(x, wave(i, x)); c.lineTo(w, h); c.fill(); }
      } }
  };

  // Names that start with "x-" are the full-screen set pieces from stages.js. They share the colours of their genre.
  const base = k => LOOK[k.replace('x-', '')], mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  const live = new Set(); let still = matchMedia('(prefers-reduced-motion: reduce)').matches, last = 0, raf = 0;
  const seen = new IntersectionObserver(es => es.forEach(e => { const s = e.target._scene; if (s) { s.on = e.isIntersecting; if (s.on) { s.size(); s.paint(0); wake(); } } }), { rootMargin: '60px' });
  class Scene {
    constructor(canvas, kind, density = 1) { this.cv = canvas; this.c = canvas.getContext('2d'); this.d = density; this.t = rnd(20); this.on = false; canvas._scene = this; canvas.setAttribute('aria-hidden', 'true'); this.kind(kind); live.add(this); seen.observe(canvas); }
    kind(k) { this.k = k; this.P = null; this.age = still ? 7 : 0; if (this.w) this.paint(0); }
    size() { const r = Math.min(devicePixelRatio || 1, 1.5), w = this.cv.clientWidth, h = this.cv.clientHeight; if (!w || (w === this.w && h === this.h)) return; this.w = w; this.h = h; this.cv.width = w * r; this.cv.height = h * r; this.c.setTransform(r, 0, 0, r, 0, 0); this.P = null; }
    paint(dt) { if (!this.w) return; const K = KIND[this.k]; this.t += dt; this.age += dt; this.P ??= K.make(Math.min(1.25, this.w * this.h / 9e5) * this.d); this.c.clearRect(0, 0, this.w, this.h); K.draw(this.c, this.w, this.h, this.t, dt, this.P, base(this.k).fg, base(this.k).lo, this.age); }
    end() { live.delete(this); seen.unobserve(this.cv); }
  }
  const tasks = new Set(); // other per-frame work, such as the radio wave
  function frame(now) {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; let busy = false; mouse.x += (mouse.tx - mouse.x) * .06; mouse.y += (mouse.ty - mouse.y) * .06;
    for (const s of live) { if (!s.cv.isConnected) { if (s.was) s.end(); continue; } s.was = true; if (s.on && !s.hold) { s.paint(dt); busy = true; } }
    for (const f of tasks) { if (f(dt) === false) tasks.delete(f); else busy = true; }
    if (busy && !still && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  addEventListener('resize', () => { for (const s of live) if (s.on) { s.size(); s.paint(0); } });
  document.addEventListener('visibilitychange', wake);
  return { LOOK, Scene, glow, mouse, add: (k, v) => { KIND[k] = v; }, get: k => KIND[k], nudge() { for (const s of live) if (s.on) s.paint(0); wake(); }, wake, task: f => { tasks.add(f); wake(); }, get still() { return still; }, set still(v) { still = v; wake(); },
    snapshot(ctx, k, w, h) { const K = KIND[k]; K.draw(ctx, w, h, 3.2, 0, K.make(1), base(k).fg, base(k).lo, 7); } };
})();
