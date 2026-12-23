(async () => {
const $ = (s, r = document) => r.querySelector(s);
const main = $('#main');
let lang = 'bn';
try { lang = localStorage.getItem('lang') || 'bn'; } catch {}

// Genres, in the order they sit on the dial.
const POEM = {
  bidroho: ['বিদ্রোহ ও বিপ্লব', 'Rebellion'], prem: ['প্রেম ও বিরহ', 'Love and longing'],
  prokriti: ['প্রকৃতি ও ঋতু', 'Nature and seasons'], bhoutik: ['ভূত ও অদ্ভুত', 'Ghosts and the uncanny'],
  hashi: ['ছড়া ও হাসি', 'Rhyme and nonsense'], rosona: ['রসনা', 'Food'],
  jibon: ['জীবন ও মন', 'Life and the mind'], adhyatmik: ['ভক্তি ও ঈশ্বর', 'Faith'],
  itihas: ['ইতিহাস ও মানুষ', 'History and portraits'], byango: ['ব্যঙ্গ ও সমাজ', 'Satire and society'],
  kahini: ['কাহিনী কবিতা', 'Narrative poems']
};
const TALE = {
  bhoy: ['ভয় ও রহস্য', 'Horror and suspense'], rohosso: ['বন্ধুদের রহস্য', 'Light mystery'],
  monosto: ['মনস্তাত্ত্বিক', 'Psychological'], somaj: ['পরিবার ও সমাজ', 'Family and society'],
  'prem-golpo': ['প্রেম', 'Romance'], romyo: ['রম্য', 'Humour']
};
const SONG = {
  original: ['নিজের গান', 'Original'], hindi: ['হিন্দি কভার', 'Hindi cover'], english: ['ইংরেজি কভার', 'English cover']
};
const UI = {
  name: ['জুনাইদ আহমেদ রূপক', 'Junaid Ahmed Rupok'],
  poems: ['কবিতা', 'Poems'], stories: ['গল্প', 'Stories'], songs: ['গান', 'Songs'], about: ['পরিচিতি', 'About'],
  rights: ['সব লেখা ও গানের স্বত্ব লেখকের।', 'All original writing and music belongs to the author.'],
  lead: ['কবিতা লিখি, গল্প বলি, গান গাই।', 'I write poems, tell stories and sing.'],
  perform: ['কবিতাটি দেখুন', 'Watch this poem'], share: ['শেয়ার করুন', 'Share'], image: ['ছবি হিসেবে নামান', 'Save as image'],
  stop: ['অ্যানিমেশন থামান', 'Pause animation'], start: ['অ্যানিমেশন চালান', 'Play animation'],
  close: ['বন্ধ করুন', 'Close'], pause: ['থামান', 'Pause'], resume: ['চালান', 'Play'], again: ['আবার দেখুন', 'Watch again'],
  open: ['পড়া শুরু করুন', 'Start reading'], stationsSub: ['এগারোটি বিষয়। প্রতিটির নিজের আবহ আছে।', 'Eleven subjects, each with its own weather.'],
  dial: ['কবিতার ডায়াল', 'Poem dial'], read: ['পুরোটা পড়ুন', 'Read the poem'], prev: ['আগেরটা', 'Previous'], next: ['পরেরটা', 'Next'],
  poemsSub: ['বিষয় ধরে সাজানো।', 'Sorted by subject.'],
  storiesSub: ['ভয়, রহস্য, মন আর সংসারের গল্প। কয়েকটি রেডিওতে পড়া।', 'Horror, mystery, the mind and the household. Some were first read on radio.'],
  songsSub: ['নিজের লেখা ও সুর করা গান, সঙ্গে প্রিয় কিছু গানের কভার।', 'Songs I wrote and composed, and covers of songs I love.'],
  allStories: ['সব গল্প', 'All stories'], allSongs: ['সব গান শুনুন', 'Listen to all songs'],
  all: ['সব', 'All'], find: ['শিরোনাম বা লাইন দিয়ে খুঁজুন', 'Search by title or line'],
  none: ['এই নামে বা লাইনে কিছু মেলেনি। অন্য শব্দ দিয়ে খুঁজুন।', 'Nothing matches that. Try another word.'],
  genre: ['ধরন', 'Genre'], from: ['সংকলন', 'Collection'], copy: ['লিংক কপি করুন', 'Copy link'], copied: ['কপি হয়েছে', 'Copied'],
  mins: ['মিনিটের পড়া', 'min read'], excerpt: ['অংশবিশেষ', 'Excerpt'],
  lyrics: ['গানের কথা পড়ুন', 'Read the lyrics'], play: ['গানটি চালান', 'Play the song'],
  own: ['কথা, সুর ও কণ্ঠ: জুনাইদ আহমেদ রূপক', 'Words, music and voice: Junaid Ahmed Rupok'],
  cover: ['মূল শিল্পী', 'Originally by'], sungLink: ['গানটি শুনুন', 'Hear it sung'],
  n_violence: ['এই গল্পে সহিংসতা আছে।', 'This story contains violence.'],
  n_horror: ['এই গল্পে ভয়ের দৃশ্য আছে।', 'This story contains frightening scenes.'],
  n_selfharm: ['এই গল্পে নিজেকে আঘাত করার উল্লেখ আছে।', 'This story refers to self-harm.'],
  n_suicide: ['এই কবিতায় আত্মহত্যার উল্লেখ আছে।', 'This poem refers to suicide.'],
  fail: ['লেখাগুলো আনা যায়নি। ইন্টারনেট দেখে পাতাটি আবার খুলুন।', 'The works could not be loaded. Check your connection and reload the page.'],
  missing: ['এই লেখাটি পাওয়া যায়নি।', 'That page does not exist.'], home: ['প্রথম পাতায় ফিরুন', 'Go to the home page'],
  bio: [[
    'আমি জুনাইদ আহমেদ রূপক। বাংলায় কবিতা ও ছোটগল্প লিখি, গান লিখি, সুর করি আর গাই।',
    '২০২১ সালে রেডিও কথাবন্ধুতে প্রতি বৃহস্পতিবার রাত এগারোটায় "Suspense with RJ Rupok" অনুষ্ঠানটি করতাম। গল্পগুলো নিজেই লিখতাম, নিজেই পড়তাম। রেডিও রুয়েটেও অনুষ্ঠান করেছি।',
    'পড়াশোনা রাজশাহী প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়ে (রুয়েট), কম্পিউটার বিজ্ঞান ও প্রকৌশলে।'
  ], [
    'I am Junaid Ahmed Rupok. I write poems and short stories in Bengali, and I write, compose and sing songs.',
    'In 2021 I hosted "Suspense with RJ Rupok" on Radio Kothabondhu, every Thursday at 11 PM. I wrote the stories and read them on air. I also hosted shows at Radio RUET.',
    'I studied Computer Science and Engineering at Rajshahi University of Engineering & Technology (RUET).'
  ]],
  portfolio: ['পেশাগত পোর্টফোলিও ও যোগাযোগ', 'Professional portfolio and contact']
};
const L = a => a[lang === 'en' ? 1 : 0];
const t = k => L(UI[k]);
const num = n => lang === 'en' ? String(n) : String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

// el('p', {class:'x'}, child, 'text')
const el = (tag, at = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(at)) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v != null && e.setAttribute(k, v);
  e.append(...kids.flat().filter(x => x != null && x !== false));
  return e;
};

const get = f => fetch(`data/${f}.json`).then(r => { if (!r.ok) throw r; return r.json(); });
let poems, tales, songs;
try { [poems, tales, songs] = await Promise.all(['poems', 'stories', 'songs'].map(get)); }
catch { chrome(''); main.replaceChildren(el('p', { class: 'wrap page' }, t('fail'))); return; }

const keys = Object.keys(POEM);
const order = keys.flatMap(g => poems.filter(p => p.genre === g));
const byId = Object.fromEntries([...poems, ...tales].map(w => [w.id, w]));
const lines = w => w.text.split('\n').filter(Boolean);
const mins = w => Math.max(1, Math.round(w.text.split(/[\s।,]+/).length / 170));
const hay = w => (w.title + ' ' + w.text).normalize('NFC').toLowerCase();

function chrome(path) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('#lang').textContent = lang === 'en' ? 'বাংলা' : 'English';
  $('#lang').lang = lang === 'en' ? 'bn' : 'en';
  $('#yr').textContent = num(new Date().getFullYear());
  document.querySelectorAll('.bar nav a').forEach(a =>
    a.getAttribute('href') === '#/' + path ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}

const TICK = 14, body = document.body;
let still = Scenes.still;
try { if (localStorage.getItem('still')) still = localStorage.getItem('still') === '1'; } catch {}
const setStill = v => { still = v; Scenes.still = v; body.classList.toggle('still', v); const b = $('#motion'); b.setAttribute('aria-label', t(v ? 'start' : 'stop')); b.title = t(v ? 'start' : 'stop'); b.classList.toggle('off', v); };
const look = k => { const l = Scenes.LOOK[k] || { bg: '#3d0f1a', lo: '#1c060b', fg: '242,194,48' }; const s = document.documentElement.style; s.setProperty('--bg', l.bg); s.setProperty('--lo', l.lo); s.setProperty('--fg', `rgb(${l.fg})`); $('meta[name=theme-color]').content = l.bg; };
const scene = (k, cls = '') => el('canvas', { class: 'scene ' + cls, 'data-k': k });
const wake = root => root.querySelectorAll('canvas[data-k]').forEach(c => { c._scene || new Scenes.Scene(c, c.dataset.k, c.closest('.posters') ? 2.6 : 1); });
// Text that arrives a word at a time.
const words = (line, n = 0, step = 70) => line.split(' ').flatMap((w, i) => [el('span', { class: 'w', style: `animation-delay:${n + i * step}ms` }, w), ' ']);

const TOUR = ['আনন্দে', 'হিমির ঘরে কে?', 'দোলা', 'কাচ্চি', 'সিক্ত হাওয়ার আলো', 'বিপ্লবী নারী', 'কোল বালিশ কেন মোটা হলো?', 'গৌতম বুদ্ধ', 'কল্লোল', 'রবি ঠাকুরের মৃত্যু', 'বৃষ্টির আনন্দে', 'ভূত যেমন হয়', 'রঘুবীর দাস বৈদিক', 'কুমড়োপটাশ', 'সকাল বেলা', 'আজান', 'পলিটিশিয়ান', 'ক্ষুদিরাম'];
let switchedOn = false;
function radio() {
  const tour = TOUR.map(n => order.findIndex(p => p.title === n)).filter(i => i >= 0);
  let step = Math.floor(Math.random() * tour.length), at = tour[step], genre = '', touched = -1e9, settle, fly = 0;
  const tape = el('div', { class: 'tape', tabindex: 0, role: 'slider', 'aria-label': t('dial'), 'aria-valuemin': 1, 'aria-valuemax': order.length },
    keys.map(g => el('div', { class: 'band', style: `width:${poems.filter(p => p.genre === g).length * TICK}px` }, el('b', {}, L(POEM[g])))));
  const h = el('h2', { lang: 'bn' }), v = el('p', { class: 'v', lang: 'bn' }), tag = el('a', { class: 'tag' }), wave = el('canvas', { class: 'wave', 'aria-hidden': 'true' }), bg = scene(order[at].genre);
  const go = el('a', { class: 'btn o' }, t('read')), play = el('button', { class: 'btn', type: 'button', onclick: () => { hands(); perform(order[at]); } }, t('perform'));
  const root = el('section', { class: 'air' + (switchedOn || still ? '' : ' boot') });
  const verse = () => { v.replaceChildren(...lines(order[at]).slice(0, 2).flatMap((l, i) => [el('span', { class: 'ln' }, words(l, i * 420))])); root.classList.remove('seek'); };
  const show = () => {
    const p = order[at];
    h.textContent = p.title; go.href = '#/' + p.id; tag.href = '#/poems/' + p.genre; tag.textContent = L(POEM[p.genre]);
    tape.setAttribute('aria-valuenow', at + 1); tape.setAttribute('aria-valuetext', `${p.title}, ${L(POEM[p.genre])}`);
    if (p.genre !== genre) { genre = p.genre; look(genre); if (bg._scene) { bg.classList.add('swap'); setTimeout(() => { bg._scene.kind(genre); bg.classList.remove('swap'); }, still ? 0 : 260); } else bg.dataset.k = genre; }
    clearTimeout(settle); if (still) verse(); else { root.classList.add('seek'); settle = setTimeout(verse, 170); }
  };
  const pos = i => i * TICK + TICK / 2;
  const glide = (i, ms) => {
    cancelAnimationFrame(fly); const a = tape.scrollLeft, b = pos(i), t0 = performance.now();
    if (still || !ms) { tape.scrollLeft = b; if (i !== at) { at = i; show(); } return; }
    const run = n => { const q = Math.min(1, (n - t0) / ms), e = q < .5 ? 4 * q ** 3 : 1 - (-2 * q + 2) ** 3 / 2; tape.scrollLeft = a + (b - a) * e; if (q < 1 && tape.isConnected) fly = requestAnimationFrame(run); };
    fly = requestAnimationFrame(run);
  };
  const hands = () => { touched = performance.now(); cancelAnimationFrame(fly); };
  const to = i => { hands(); glide((i + order.length) % order.length, 260); };
  tape.addEventListener('scroll', () => { const i = Math.min(order.length - 1, Math.max(0, Math.floor(tape.scrollLeft / TICK))); if (i !== at) { at = i; show(); } }, { passive: true });
  tape.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key];
    if (d) { e.preventDefault(); to(at + d); } else if (e.key === 'Enter') location.hash = '/' + order[at].id;
  });
  for (const ev of ['wheel', 'touchstart']) tape.addEventListener(ev, hands, { passive: true });
  let sx = null, sl;
  tape.addEventListener('pointerdown', e => { hands(); if (e.pointerType === 'mouse') { sx = e.clientX; sl = tape.scrollLeft; tape.setPointerCapture(e.pointerId); tape.classList.add('drag'); } });
  tape.addEventListener('pointermove', e => { if (sx !== null) { touched = performance.now(); tape.scrollLeft = sl - (e.clientX - sx); } });
  const up = () => { sx = null; tape.classList.remove('drag'); };
  tape.addEventListener('pointerup', up); tape.addEventListener('pointercancel', up);

  // The signal: static while the needle moves, a clean wave once it is tuned in.
  let noise = 1, was = 0, tm = 0; const c = wave.getContext('2d');
  const signal = dt => {
    if (!wave.isConnected) return false;
    const r = Math.min(devicePixelRatio || 1, 2), w = wave.clientWidth, hh = wave.clientHeight; if (!w) return;
    if (wave.width !== Math.round(w * r)) { wave.width = Math.round(w * r); wave.height = Math.round(hh * r); }
    c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, w, hh); tm += dt;
    noise += (Math.min(1, Math.abs(tape.scrollLeft - was) / 9) - noise) * (tape.scrollLeft === was ? .06 : .3); was = tape.scrollLeft;
    c.strokeStyle = '#231417'; c.lineWidth = 2; c.beginPath();
    for (let x = 0; x <= w; x += 3) { const env = Math.sin(x / w * Math.PI), y = hh / 2 + env * hh * .36 * ((1 - noise) * Math.sin(x * .021 + tm * 3.2) * Math.sin(x * .0047 - tm * .9) + noise * (Math.random() * 2 - 1)); x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
  };
  show(); if (still) verse();
  requestAnimationFrame(() => {
    if (switchedOn || still) tape.scrollLeft = pos(at);
    else { const goal = at; tape.scrollLeft = pos(Math.max(0, goal > 60 ? goal - 60 : goal + 60)); setTimeout(() => glide(goal, 1900), 650); }
    switchedOn = true; was = tape.scrollLeft; noise = still ? 0 : 1; signal(0); Scenes.task(signal);
  });
  const roam = setInterval(() => {
    if (!root.isConnected) return clearInterval(roam);
    if (still || document.hidden || $('dialog[open]') || performance.now() - touched < 20000 || root.getBoundingClientRect().bottom < 200 || root.contains(document.activeElement)) return;
    step = (step + 1) % tour.length; glide(tour[step], 2200);
  }, 9500);
  root.append(bg, el('div', { class: 'wrap airin' },
    el('div', {}, el('h1', { class: 'name' }, t('name')), el('p', { class: 'lead' }, t('lead'))),
    el('div', { class: 'tuned' }, tag, h, v),
    el('div', { class: 'desk' }, el('div', { class: 'glass' }, wave, tape),
      el('div', { class: 'knobs' }, play, go, el('button', { class: 'btn o sq', type: 'button', 'aria-label': t('prev'), onclick: () => to(at - 1) }, '‹'), el('button', { class: 'btn o sq', type: 'button', 'aria-label': t('next'), onclick: () => to(at + 1) }, '›')))));
  return root;
}

// Full-screen performance: the poem appears line by line inside its own scene.
function perform(w) {
  const G = w.genre, L2 = lines(w), l = Scenes.LOOK[G], cv = scene(G), out = el('div', { class: 'lines', lang: 'bn' }), bar = el('i');
  let i = -1, timer, left = 0, due = 0, on = true;
  const dur = s => 1500 + s.split(/[\s,;]+/).length * 330;
  const next = () => {
    i++; bar.style.transform = `scaleX(${Math.min(1, i / L2.length)})`;
    if (i >= L2.length) { on = false; out.append(el('p', { class: 'now' }, words(UI.name[0]))); mark(); btn.textContent = t('again'); return; }
    out.append(el('p', { class: 'now' }, words(L2[i], 0, 130))); mark(); due = performance.now() + dur(L2[i]); timer = setTimeout(next, dur(L2[i]));
  };
  const mark = () => { const ps = [...out.children]; ps.forEach((p, k) => p.classList.toggle('now', k === ps.length - 1)); while (out.children.length > 4) out.firstChild.remove(); };
  const flip = () => {
    if (i >= L2.length) { i = -1; out.replaceChildren(); on = true; btn.textContent = t('pause'); return next(); }
    on = !on; btn.textContent = t(on ? 'pause' : 'resume'); if (cv._scene) cv._scene.hold = !on;
    if (on) { due = performance.now() + left; timer = setTimeout(next, left); Scenes.wake(); } else { left = Math.max(300, due - performance.now()); clearTimeout(timer); }
  };
  const btn = el('button', { class: 'btn o', type: 'button', onclick: flip }, t('pause'));
  const d = el('dialog', { class: 'stage', 'aria-label': w.title, style: `--bg:${l.bg};--lo:${l.lo};--fg:rgb(${l.fg})` }, cv,
    el('div', { class: 'top' }, el('b', { lang: 'bn' }, w.title), el('button', { class: 'btn o', type: 'button', onclick: () => d.close() }, t('close'))), out,
    el('div', { class: 'foot' }, el('div', { class: 'bar2' }, bar), btn, el('a', { class: 'btn o', href: '#/' + w.id, onclick: () => d.close() }, t('read'))));
  d.addEventListener('close', () => { clearTimeout(timer); d.remove(); body.classList.remove('lock'); });
  d.addEventListener('keydown', e => { if (e.key === ' ' && e.target === d) { e.preventDefault(); flip(); } });
  body.append(d); body.classList.add('lock'); d.showModal(); btn.focus(); wake(d); setTimeout(next, still ? 0 : 700);
}

// A 1080 x 1350 picture of the opening lines, for posting.
async function picture(w) {
  const poem = w.id[0] === 'k', k = poem ? w.genre : 'bhoutik', l = Scenes.LOOK[k], W = 1080, H = 1350, cv = el('canvas', { width: W, height: H }), c = cv.getContext('2d');
  await Promise.all([document.fonts.load('800 80px Anek', w.title), document.fonts.load('50px Tiro', w.text.slice(0, 200))]);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, l.bg); g.addColorStop(1, l.lo); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .8; Scenes.snapshot(c, k, W, H); c.restore(); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  const wrap = (s, max) => { const o = []; let r = ''; for (const x of s.split(' ')) { const n = r ? r + ' ' + x : x; if (c.measureText(n).width > max && r) { o.push(r); r = x; } else r = n; } return o.concat(r); };
  c.fillStyle = `rgb(${l.fg})`; c.font = '800 96px Anek'; let y = 210; for (const s of wrap(w.title, 900)) { c.fillText(s, 90, y); y += 118; }
  c.fillStyle = '#fff'; c.font = '52px Tiro'; y += 50; const src = poem ? lines(w).slice(0, 8) : [space(lines(w)[0])];
  out: for (const s of src) for (const r of wrap(s, 900)) { if (y > H - 230) break out; c.fillText(r, 90, y); y += 92; }
  c.fillStyle = `rgb(${l.fg})`; c.font = '700 44px Anek'; c.fillText(UI.name[0], 90, H - 118); c.fillStyle = 'rgba(255,255,255,.8)'; c.font = '400 30px Anek'; c.fillText('junaid-ahmed-rupok.github.io/creative-hub', 90, H - 70);
  const blob = await new Promise(r => cv.toBlob(r, 'image/png')), a = el('a', { href: URL.createObjectURL(blob), download: `rupok-${w.id}.png` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const shareBtn = w => { const b = el('button', { class: 'btn o', type: 'button', onclick: async () => {
  const data = { title: w.title, text: `${w.title}, ${UI.name[0]}`, url: location.href.split('#')[0] + '#/' + w.id };
  if (navigator.share) { try { await navigator.share(data); } catch {} return; }
  try { await navigator.clipboard.writeText(data.url); b.textContent = t('copied'); setTimeout(() => b.textContent = t('share'), 2000); } catch { prompt(t('share'), data.url); } } }, t('share')); return b; };

const head = (k, ...kids) => el('header', { class: 'head' }, k && scene(k), el('div', { class: 'wrap' }, kids));
const cover = w => { const d = el('div', { class: 'cover' }); d.innerHTML = Covers.art(w.title); return d; };
const book = w => el('li', {}, el('a', { href: '#/' + w.id, class: 'book' }, cover(w), el('b', { lang: 'bn' }, w.title),
  el('small', {}, `${L(TALE[w.genre])}, ${w.excerpt ? t('excerpt') : num(mins(w)) + ' ' + t('mins')}`)));

const TAPE = { s001: ['#7d1420', '#f2c230'], s002: ['#0e4543', '#f0a08c'], s003: ['#251f5c', '#8fd3ea'], s004: ['#231417', '#d9713a'] };
function songItem(s) {
  const deck = el('div', { class: 'deck' }), art = el('div', { class: 'tapeart' }); art.innerHTML = Covers.tape(TAPE[s.id] || TAPE.s001);
  art.append(el('b', {}, s.title));
  let act;
  if (s.audio) {
    const au = el('audio', { controls: '', preload: 'none', src: s.audio, 'aria-label': s.title });
    for (const [e, on] of [['play', 1], ['pause', 0], ['ended', 0]]) au.addEventListener(e, () => deck.classList.toggle('on', !!on));
    deck.append(art); act = au;
  } else {
    act = el('button', { class: 'btn', type: 'button', 'aria-label': `${t('play')}: ${s.title}`, onclick: () => {
      deck.replaceChildren(el('iframe', { src: `https://drive.google.com/file/d/${s.drive}/preview`, allow: 'autoplay; fullscreen', allowfullscreen: '', title: s.title })); deck.classList.add('film'); act.remove(); } }, t('play'));
    deck.append(art);
  }
  return el('article', { class: 'song' }, deck, el('div', {}, el('h3', {}, s.title), el('p', {}, L(SONG[s.genre])),
    el('p', {}, s.by ? `${t('cover')}: ${s.by}` : t('own')), el('div', { class: 'acts' }, act, s.lyrics && el('a', { class: 'btn o', href: '#/' + s.lyrics }, t('lyrics')))));
}

const views = {
  '': () => [radio(),
    el('section', { class: 'sec wrap' }, el('h2', {}, t('poems')), el('p', { class: 'sub' }, t('stationsSub')),
      el('ul', { class: 'posters' }, keys.map(g => { const l = Scenes.LOOK[g]; return el('li', {}, el('a', { href: '#/poems/' + g, style: `--bg:${l.bg};--lo:${l.lo};--fg:rgb(${l.fg})` }, scene(g), el('b', {}, L(POEM[g])), el('span', {}, `${num(poems.filter(p => p.genre === g).length)} ${lang === 'en' ? 'poems' : 'টি কবিতা'}`))); }))),
    el('section', { class: 'sec wrap' }, el('h2', {}, t('stories')), el('p', { class: 'sub' }, t('storiesSub')),
      el('ul', { class: 'shelf' }, ['অনিমেষের পুকুর', 'মুখোশ', 'বাসন্তী', 'নন্দিনী'].map(n => tales.find(w => w.title === n)).filter(Boolean).map(book)), el('p', { class: 'more' }, el('a', { class: 'btn', href: '#/stories' }, t('allStories')))),
    el('section', { class: 'sec wrap' }, el('h2', {}, t('songs')), el('p', { class: 'sub' }, t('songsSub')), songItem(songs[0]), el('p', { class: 'more' }, el('a', { class: 'btn', href: '#/songs' }, t('allSongs'))))],

  poems: g => {
    let genre = POEM[g] ? g : '', q = '';
    const list = el('ul', { class: 'rows' }), none = el('p', { hidden: '', role: 'status' }, t('none')), chips = el('div', { class: 'tools' }), title = el('h1'), sky = scene(genre || 'hashi');
    const paint = () => { look(genre || 'hashi'); title.textContent = genre ? L(POEM[genre]) : t('poems'); if (sky._scene) sky._scene.kind(genre || 'hashi'); };
    const draw = () => {
      const f = q.normalize('NFC').toLowerCase().trim(), hit = p => !f || hay(p).includes(f);
      chips.replaceChildren(...['', ...keys].map(k => el('button', { class: 'chip', type: 'button', 'aria-pressed': String(k === genre), onclick: () => { genre = k; history.replaceState(null, '', '#/poems' + (k && '/' + k)); paint(); draw(); chips.children[['', ...keys].indexOf(k)].focus(); } },
        `${k ? L(POEM[k]) : t('all')} ${num(poems.filter(p => (!k || p.genre === k) && hit(p)).length)}`)));
      const r = (genre ? poems.filter(p => p.genre === genre) : order).filter(hit);
      list.replaceChildren(...r.map(p => el('li', { style: `--c:${Scenes.LOOK[p.genre].bg}` }, el('a', { href: '#/' + p.id, lang: 'bn' }, el('b', {}, p.title), el('span', {}, (f && lines(p).find(l => l.normalize('NFC').toLowerCase().includes(f))) || lines(p)[0])))));
      list.hidden = !r.length; none.hidden = !!r.length;
    };
    paint(); draw();
    return [el('header', { class: 'head' }, sky, el('div', { class: 'wrap' }, title, el('input', { class: 'find', type: 'search', placeholder: t('find'), 'aria-label': t('find'), oninput: e => { q = e.target.value; draw(); } }))), el('div', { class: 'wrap page' }, chips, list, none)];
  },

  stories: () => { look('bhoutik'); return [head('bhoutik', el('h1', {}, t('stories')), el('p', { class: 'sub' }, t('storiesSub'))),
    el('div', { class: 'wrap page' }, el('ul', { class: 'shelf' }, Object.keys(TALE).flatMap(g => tales.filter(w => w.genre === g)).map(book)))]; },
  songs: () => { look('prem'); return [head('prem', el('h1', {}, t('songs')), el('p', { class: 'sub' }, t('songsSub'))), el('div', { class: 'wrap page' }, songs.map(songItem))]; },
  about: () => { look('adhyatmik'); const c = el('div', { class: 'clock' });
    c.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#f2c230"/>${[...Array(12)].map((_, i) => `<path d="M97 12h6v${i % 3 ? 10 : 20}h-6z" fill="#231417" transform="rotate(${i * 30} 100 100)"/>`).join('')}<path d="M95 52h10v54H95z" fill="#231417" transform="rotate(-30 100 100)"/><path d="M97 26h6v80h-6z" fill="#231417"/><path class="sec-hand" d="M98.5 22h3v96h-3z" fill="#cf1f2e"/><circle cx="100" cy="100" r="8" fill="#cf1f2e"/></svg>`;
    return [head('adhyatmik', el('h1', {}, t('about')), el('p', { class: 'sub' }, t('lead'))), el('div', { class: 'wrap page about' }, el('div', {}, t('bio').map(p => el('p', {}, p)), el('p', {}, el('a', { class: 'btn', href: 'https://junaid-ahmed-rupok.github.io/My-World/' }, t('portfolio')))), c)]; }
};

// Prose is stored exactly as written; a space after punctuation is added only on screen so long lines can wrap.
function space(s) { return s.replace(/([।,;?!])(?=[\u0980-\u09ff])/g, '$1 '); }

function reader(w) {
  const poem = w.id[0] === 'k', set = poem ? order : Object.keys(TALE).flatMap(g => tales.filter(x => x.genre === g)), i = set.indexOf(w), song = songs.find(s => s.lyrics === w.id);
  const text = poem ? w.text.split('\n').map(l => l ? el('p', {}, l) : el('div', { class: 'gap' })) : lines(w).map(l => el('p', {}, space(l)));
  const near = (x, k) => x ? el('a', { href: '#/' + x.id, style: `--c:${poem ? Scenes.LOOK[x.genre].bg : Covers.color(x.title)}` }, el('span', {}, t(k)), el('b', { lang: 'bn' }, x.title)) : el('span');
  const meta = el('p', { class: 'sub' }, el('a', { href: poem ? '#/poems/' + w.genre : '#/stories' }, L((poem ? POEM : TALE)[w.genre])), w.in && [', ', el('span', { lang: 'bn' }, w.in.join(', '))], poem ? null : `, ${w.excerpt ? t('excerpt') : num(mins(w)) + ' ' + t('mins')}`);
  const acts = el('div', { class: 'acts' }, poem ? el('button', { class: 'btn', type: 'button', onclick: () => perform(w) }, t('perform')) : el('button', { class: 'btn', type: 'button', onclick: () => $('.sheet').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }) }, t('open')),
    song && el('a', { class: 'btn', href: '#/songs' }, t('sungLink')), shareBtn(w), el('button', { class: 'btn o', type: 'button', onclick: () => picture(w) }, t('image')));
  if (poem) look(w.genre); else { const c = Covers.color(w.title); look('bhoutik'); document.documentElement.style.setProperty('--bg', '#1b2440'); }
  const top = poem ? head(w.genre, el('h1', { lang: 'bn' }, words(w.title, 0, 110)), meta, acts)
    : el('header', { class: 'head tale-head' }, scene('bhoutik'), el('div', { class: 'wrap' }, cover(w), el('div', {}, el('h1', { lang: 'bn' }, words(w.title, 0, 110)), meta, acts)));
  return [!poem && el('div', { class: 'progress', 'aria-hidden': 'true' }), top,
    el('article', { class: 'sheet ' + (poem ? 'poem' : 'tale'), lang: 'bn' }, w.note && el('div', { class: 'note', lang }, t('n_' + w.note)), text, el('p', { class: 'sign' }, UI.name[0])),
    el('nav', { class: 'turn wrap', 'aria-label': `${t('prev')}, ${t('next')}` }, near(set[i - 1], 'prev'), near(set[i + 1], 'next'))].filter(Boolean);
}

let first = true;
function render() {
  const [a = '', b] = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
  const w = byId[a];
  chrome(w ? (a[0] === 'k' ? 'poems' : 'stories') : a); setStill(still);
  $('dialog.stage')?.close();
  let v = w ? reader(w) : views[a] ? views[a](b) : (look(), [head('bhoutik', el('h1', {}, t('missing')), el('a', { class: 'btn', href: '#/' }, t('home')))]);
  main.replaceChildren(...[v].flat()); wake(main);
  document.title = (w ? w.title + ' | ' : a && views[a] ? t(a) + ' | ' : '') + t('name');
  scrollTo(0, 0);
  if (!first) main.focus({ preventScroll: true });
  first = false;
}
const route = () => { if (!first && !still && document.startViewTransition) { const v = document.startViewTransition(render); v.ready.catch(() => {}); v.finished.catch(() => {}); } else render(); };
$('#lang').addEventListener('click', () => { lang = lang === 'en' ? 'bn' : 'en'; try { localStorage.setItem('lang', lang); } catch {} render(); $('#lang').focus(); });
$('#motion').addEventListener('click', () => { setStill(!still); try { localStorage.setItem('still', still ? '1' : '0'); } catch {} });
$('.skip').addEventListener('click', e => { e.preventDefault(); main.focus(); });
addEventListener('hashchange', route);
route();
})();
