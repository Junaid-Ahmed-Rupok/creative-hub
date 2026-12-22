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
  lead: ['কবিতা লিখি, গল্প বলি, গান গাই। কাঁটা ঘুরিয়ে একটা কবিতা ধরুন।', 'I write poems, tell stories and sing. Turn the dial to tune in to a poem.'],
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
  e.append(...kids.flat().filter(x => x != null));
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

const TICK = 14;
function radio() {
  const starts = ['আনন্দে', 'সিক্ত হাওয়ার আলো', 'সকাল বেলা', 'দোলা', 'বৃষ্টির আনন্দে'];
  const pick = starts[Math.floor(Math.random() * starts.length)];
  let at = Math.max(0, order.findIndex(p => p.title === pick));
  const tape = el('div', { class: 'tape', tabindex: 0, role: 'slider', 'aria-label': t('dial'), 'aria-valuemin': 1, 'aria-valuemax': order.length },
    keys.map(g => el('div', { class: 'band', style: `width:${poems.filter(p => p.genre === g).length * TICK}px` }, el('b', {}, L(POEM[g])))));
  const h = el('h2'), v = el('p', { class: 'v', lang: 'bn' }), go = el('a', { class: 'btn' }, t('read'));
  const show = () => {
    const p = order[at];
    h.textContent = p.title; v.textContent = lines(p).slice(0, 2).join('\n'); go.href = '#/' + p.id;
    tape.setAttribute('aria-valuenow', at + 1); tape.setAttribute('aria-valuetext', `${p.title}, ${L(POEM[p.genre])}`);
  };
  const pos = i => i * TICK + TICK / 2;
  const to = i => { at = (i + order.length) % order.length; tape.scrollLeft = pos(at); show(); };
  tape.addEventListener('scroll', () => {
    const i = Math.min(order.length - 1, Math.max(0, Math.floor(tape.scrollLeft / TICK)));
    if (i !== at) { at = i; show(); }
  }, { passive: true });
  tape.addEventListener('keydown', e => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key];
    if (d) { e.preventDefault(); to(at + d); } else if (e.key === 'Enter') location.hash = '/' + order[at].id;
  });
  let sx = null, sl;
  tape.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { sx = e.clientX; sl = tape.scrollLeft; tape.setPointerCapture(e.pointerId); tape.classList.add('drag'); } });
  tape.addEventListener('pointermove', e => { if (sx !== null) tape.scrollLeft = sl - (e.clientX - sx); });
  const up = () => { sx = null; tape.classList.remove('drag'); };
  tape.addEventListener('pointerup', up); tape.addEventListener('pointercancel', up);
  show();
  requestAnimationFrame(() => { to(at); });
  return el('section', { class: 'set' }, el('div', { class: 'wrap' },
    el('h1', { class: 'name' }, t('name')), el('p', { class: 'lead' }, t('lead')),
    el('div', { class: 'glass' }, el('div', { class: 'dial' }, tape),
      el('div', { class: 'now' }, el('div', {}, h, v),
        el('div', { class: 'knobs' }, el('button', { class: 'btn o', type: 'button', 'aria-label': t('prev'), onclick: () => to(at - 1) }, '‹'),
          el('button', { class: 'btn o', type: 'button', 'aria-label': t('next'), onclick: () => to(at + 1) }, '›'), go)))));
}

const taleRow = w => el('li', {}, el('a', { href: '#/' + w.id }, el('div', {}, el('b', { lang: 'bn' }, w.title),
  el('small', {}, L(TALE[w.genre])), el('small', {}, w.excerpt ? t('excerpt') : `${num(mins(w))} ${t('mins')}`)),
  el('p', { lang: 'bn' }, space(lines(w).slice(0, 3).join(' ')))));

function songItem(s) {
  const box = el('div', { class: 'player' });
  if (s.audio) { box.classList.add('a'); box.append(el('audio', { controls: '', preload: 'none', src: s.audio, 'aria-label': s.title })); }
  else box.append(el('button', { type: 'button', 'aria-label': `${t('play')}: ${s.title}`, onclick: () =>
    box.replaceChildren(el('iframe', { src: `https://drive.google.com/file/d/${s.drive}/preview`, allow: 'autoplay; fullscreen', allowfullscreen: '', title: s.title })) }, t('play')));
  return el('article', { class: 'song', id: s.id }, el('div', {}, el('h3', {}, s.title), el('p', {}, L(SONG[s.genre])),
    el('p', {}, s.by ? `${t('cover')}: ${s.by}` : t('own')),
    s.lyrics && el('a', { class: 'btn', href: '#/' + s.lyrics }, t('lyrics'))), box);
}

const views = {
  '': () => [radio(),
    el('section', { class: 'sec wrap' }, el('h2', {}, t('poems')), el('p', { class: 'sub' }, t('poemsSub')),
      el('ul', { class: 'gen' }, keys.map(g => { const w = poems.filter(p => p.genre === g);
        return el('li', {}, el('a', { href: '#/poems/' + g }, el('b', {}, L(POEM[g])), el('span', { lang: 'bn' }, w.slice(0, 3).map(p => p.title).join(', ')), el('i', {}, num(w.length)))); }))),
    el('section', { class: 'sec wrap' }, el('h2', {}, t('songs')), el('p', { class: 'sub' }, t('songsSub')), songItem(songs[0]), el('a', { class: 'btn o', href: '#/songs' }, t('allSongs'))),
    el('section', { class: 'sec wrap' }, el('h2', {}, t('stories')), el('p', { class: 'sub' }, t('storiesSub')),
      el('ul', { class: 'tales' }, ['অনিমেষের পুকুর', 'নন্দিনী', 'রজ্জু', 'প্লে স্টেশন'].map(n => tales.find(w => w.title === n)).filter(Boolean).map(taleRow)), el('p', { style: 'margin-top:1.5rem' }, el('a', { class: 'btn o', href: '#/stories' }, t('allStories'))))],

  poems: g => {
    let genre = POEM[g] ? g : '', q = '';
    const list = el('ul', { class: 'rows' }), none = el('p', { hidden: '', role: 'status' }, t('none'));
    const chips = el('div', { class: 'tools' });
    const draw = () => {
      const f = q.normalize('NFC').toLowerCase().trim();
      const hit = p => !f || hay(p).includes(f);
      chips.replaceChildren(...['', ...keys].map(k => el('button', { class: 'chip', type: 'button', 'aria-pressed': String(k === genre), onclick: () => { genre = k; history.replaceState(null, '', '#/poems' + (k && '/' + k)); draw(); } },
        `${k ? L(POEM[k]) : t('all')} ${num(poems.filter(p => (!k || p.genre === k) && hit(p)).length)}`)));
      const r = (genre ? poems.filter(p => p.genre === genre) : order).filter(hit);
      list.replaceChildren(...r.map(p => el('li', {}, el('a', { href: '#/' + p.id, lang: 'bn' }, el('b', {}, p.title), el('span', {}, (f && lines(p).find(l => l.normalize('NFC').toLowerCase().includes(f))) || lines(p)[0])))));
      list.hidden = !r.length; none.hidden = !!r.length;
    };
    draw();
    return el('div', { class: 'wrap page' }, el('h1', {}, t('poems')),
      el('input', { class: 'find', type: 'search', placeholder: t('find'), 'aria-label': t('find'), oninput: e => { q = e.target.value; draw(); } }), chips, list, none);
  },

  stories: () => el('div', { class: 'wrap page' }, el('h1', {}, t('stories')), el('p', { class: 'sub' }, t('storiesSub')),
    el('ul', { class: 'tales' }, Object.keys(TALE).flatMap(g => tales.filter(w => w.genre === g)).map(taleRow))),
  songs: () => el('div', { class: 'wrap page' }, el('h1', {}, t('songs')), el('p', { class: 'sub' }, t('songsSub')), songs.map(songItem)),
  about: () => el('div', { class: 'wrap page about' }, el('h1', {}, t('about')), t('bio').map(p => el('p', {}, p)),
    el('p', {}, el('a', { class: 'btn', href: 'https://junaid-ahmed-rupok.github.io/My-World/' }, t('portfolio'))))
};

// Prose is stored exactly as written; a space after punctuation is added only on screen so long lines can wrap.
function space(s) { return s.replace(/([।,;?!])(?=[\u0980-\u09ff])/g, '$1 '); }

function reader(w) {
  const poem = w.id[0] === 'k', G = poem ? POEM : TALE;
  const set = poem ? order : Object.keys(TALE).flatMap(g => tales.filter(x => x.genre === g)), i = set.indexOf(w);
  const body = poem
    ? w.text.split('\n').map(l => l ? el('p', {}, l) : el('div', { class: 'gap' }))
    : w.text.split('\n').filter(Boolean).map(l => el('p', {}, space(l)));
  const song = songs.find(s => s.lyrics === w.id);
  const copy = el('button', { class: 'btn o', type: 'button', onclick: async () => {
    try { await navigator.clipboard.writeText(location.href); copy.textContent = t('copied'); } catch { prompt(t('copy'), location.href); } } }, t('copy'));
  const near = (x, k) => x && el('div', {}, `${t(k)}: `, el('a', { href: '#/' + x.id, lang: 'bn' }, x.title));
  return el('div', { class: 'wrap read' },
    el('article', { class: poem ? 'poem' : 'tale', lang: 'bn' }, el('h1', {}, w.title),
      w.note && el('div', { class: 'note', lang }, t('n_' + w.note)), body, el('p', { class: 'sign' }, UI.name[0])),
    el('aside', { class: 'side' }, el('dl', {}, el('dt', {}, t('genre')), el('dd', {}, el('a', { href: poem ? '#/poems/' + w.genre : '#/stories' }, L(G[w.genre]))),
      w.in && [el('dt', {}, t('from')), el('dd', { lang: 'bn' }, w.in.join(', '))]),
      song && el('a', { class: 'btn', href: '#/songs' }, t('sungLink')), copy,
      el('div', { class: 'step' }, near(set[i - 1], 'prev'), near(set[i + 1], 'next'))));
}

let first = true;
function route() {
  const [a = '', b] = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
  if (a === 'main') return;
  const w = byId[a];
  chrome(w ? (a[0] === 'k' ? 'poems' : 'stories') : a);
  main.replaceChildren(...[w ? reader(w) : views[a] ? views[a](b) : el('div', { class: 'wrap page' }, el('h1', {}, t('missing')), el('a', { class: 'btn', href: '#/' }, t('home')))].flat());
  document.title = (w ? w.title + ' | ' : a && views[a] ? t(a) + ' | ' : '') + t('name');
  scrollTo(0, 0);
  if (!first) main.focus({ preventScroll: true });
  first = false;
}
$('#lang').addEventListener('click', () => { lang = lang === 'en' ? 'bn' : 'en'; try { localStorage.setItem('lang', lang); } catch {} route(); $('#lang').focus(); });
$('.skip').addEventListener('click', e => { e.preventDefault(); main.focus(); });
addEventListener('hashchange', route);
route();
})();
