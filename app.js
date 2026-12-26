/* ViralReels — sales page */

const CONFIG = {
  buyUrl: '',
  mixUrl: '', // The Mix: both folders in one purchase (the same link goes in in-this-town/town.js)
};

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ── Bit, the pixel robot (same design as in the reels) ─────────────────── */
const BODY = [
  '.......YY.......', '.......KK.......', '...KKKKKKKKKK...', '..KWWWWWWWWWWK..', '..KWDDDDDDDDWK..',
  '..KWDCCDDCCDWK..', '..KWDCCDDCCDWK..', '..KWDDDDDDDDWK..', '..KWDCDDDDCDWK..', '..KWDDCCCCDDWK..',
  '..KWDDDDDDDDWK..', '..KWWWWWWWWWWK..', '...KKKKKKKKKK...', '.....KAAAAK.....', '....KAAAAAAK....',
  '...KAAWWWWAAK...', '...KAAWYYWAAK...', '...KAAWWWWAAK...', '...KAAAAAAAAK...', '....KKKKKKKK....',
  '....KGGK.KGGK...', '....KKKK.KKKK...',
];
const COL = { K: '#2b2420', W: '#f7f3ec', D: '#1d2733', C: '#62f0ff', Y: '#ffd23f', A: '#ee6a2f', G: '#d9d2c7' };
const arm = (cells, hand) => [...cells.map(([x, y]) => [x, y, 'A']), ...hand.map(([x, y]) => [x, y, 'G'])];
const L_DOWN = arm([[1, 14], [2, 14], [1, 15], [2, 15], [1, 16], [2, 16]], [[1, 17], [2, 17]]);
const R_DOWN = arm([[13, 14], [14, 14], [13, 15], [14, 15], [13, 16], [14, 16]], [[13, 17], [14, 17]]);
const R_UP_A = arm([[13, 14], [14, 14], [14, 13], [15, 13], [15, 12], [16, 12], [16, 11]], [[16, 10], [17, 10], [16, 9], [17, 9]]);
const R_UP_B = arm([[13, 14], [14, 14], [14, 13], [14, 12], [15, 12], [14, 11], [15, 11]], [[14, 10], [15, 10], [14, 9], [15, 9]]);
const L_UP = arm([[2, 14], [1, 14], [1, 13], [0, 13], [0, 12], [-1, 12], [-1, 11]], [[-2, 10], [-1, 10], [-2, 9], [-1, 9]]);
const OX = 3;
const px = (x, y, c, extra = '') => `<rect x="${x + OX}" y="${y}" width="1.04" height="1.04" fill="${COL[c]}"${extra}/>`;
const cells = (list) => list.map(([x, y, c]) => px(x, y, c)).join('');

function bitSVG(pose) {
  let body = '', glow = '', lid = '';
  BODY.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === '.') return;
    if (c === 'Y') glow += px(x, y, c);
    else body += px(x, y, c);
    if (c === 'C' && y === 5) lid += px(x, y, 'D');
  }));
  let arms;
  if (pose === 'wave') arms = cells(L_DOWN) + `<g class="wave-a">${cells(R_UP_A)}</g><g class="wave-b">${cells(R_UP_B)}</g>`;
  else if (pose === 'cheer') arms = cells(L_UP) + cells(R_UP_A);
  else arms = cells(L_DOWN) + cells(R_DOWN);
  return `<svg viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">${body}<g class="glow">${glow}</g><g class="lid">${lid}</g>${arms}</svg>`;
}
$$('[data-bit]').forEach((el) => { el.innerHTML = bitSVG(el.dataset.bit); });

/* ── The 13 styles (colours from the reels' themes) ─────────────────────── */
const THEMES = [
  ['paper', 'Paper', '#ebe4d8', '#f8f4ec', '#ee6a2f', true],
  ['studio', 'Studio', '#efe7da', '#ffffff', '#ff6a2b', true],
  ['pastel', 'Pastel', '#e6ebff', '#ffffff', '#6c4dff', true],
  ['mint', 'Mint', '#dff3ea', '#ffffff', '#00996f', true],
  ['midnight', 'Midnight', '#070b1a', '#1b1f4a', '#ffd23f'],
  ['neon', 'Neon', '#0a0014', '#2a0a4a', '#00f5d4'],
  ['sunset', 'Sunset', '#1a0a0a', '#5a1e2e', '#ffb703'],
  ['ocean', 'Ocean', '#02121f', '#0b3d5c', '#4cc9f0'],
  ['forest', 'Forest', '#04120a', '#123d24', '#b5e48c'],
  ['fire', 'Fire', '#120400', '#4a1400', '#ff7b00'],
  ['horror', 'Horror', '#050505', '#2a0505', '#ff2e2e'],
  ['luxe', 'Luxe', '#0b0906', '#2b2113', '#d9b45a'],
  ['noir', 'Noir 3D', '#05070a', '#10151c', '#4fd6ff'],
];
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const themesEl = $('#themes');
if (themesEl) {
  themesEl.innerHTML = THEMES.map(([, label, bg1, bg2, accent, light]) => {
    const text = light ? '#1f1b17' : '#ffffff';
    const onAccent = lum(accent) > 0.4 ? '#1f1b17' : '#ffffff';
    const bg = light ? `linear-gradient(180deg, ${bg1}, ${bg2} 55%)` : `radial-gradient(120% 90% at 50% 20%, ${bg2}, ${bg1})`;
    return `<div class="theme" style="background:${bg};color:${text}">
      <div><div class="t-aa">Aa <i style="background:${accent};color:${onAccent}">Bb</i></div>
      <div class="t-bar" style="background:${text}"></div><div class="t-bar s" style="background:${text}"></div></div>
      <span class="t-name">${label}</span></div>`;
  }).join('');
}

/* ── Hero: language (Spanish/English), A/B openings and sound ───────────────────────────────────────── */
const hero = $('#heroVideo');
const soundBtn = $('#soundBtn');
const notifSub = $('.notif-sub');
const REELS = { // one reel per language, each with its two openings
  es: { file: 'punto-ciego', label: 'Example reel in Spanish: the blind spot in your eye', a: '«Tienes un agujero en la vista»', b: '«Tu cerebro te esconde algo»' },
  en: { file: 'blind-spot', label: 'Example reel in English: the blind spot in your eye', a: '“There’s a hole in your vision”', b: '“Your brain is hiding something”' },
};
if (hero) {
  hero.play().catch(() => {});
  const pick = { lang: 'en', ab: 'a' };
  ['lang', 'ab'].forEach((kind) => $$(`[data-${kind}]`).forEach((b) => b.addEventListener('click', () => {
    pick[kind] = b.dataset[kind];
    $$(`[data-${kind}]`).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    const reel = REELS[pick.lang];
    hero.poster = `media/${reel.file}-${pick.ab}.jpg`;
    hero.src = `media/${reel.file}-${pick.ab}.mp4?v=2`; // raise ?v= (here and in index.html) when a video changes
    hero.setAttribute('aria-label', reel.label);
    hero.play().catch(() => {});
    if (notifSub) { notifSub.textContent = reel[pick.ab]; notifSub.lang = pick.lang; }
  })));
  soundBtn.addEventListener('click', () => {
    const on = hero.muted;
    hero.muted = !on;
    if (on) { hero.currentTime = 0; hero.play().catch(() => {}); }
    soundBtn.setAttribute('aria-pressed', on);
    soundBtn.textContent = on ? '🔊 Sound on' : '🔇 Turn sound on';
  });
}

/* ── Hero: the terminal builds a reel, then it arrives on the phone ─────── */
const typed = $('.typed');
const steps = $$('.steps li');
const notif = $('.notif');
async function demo() {
  const text = typed.dataset.text;
  if (reduce) {
    typed.textContent = text;
    steps.forEach((s) => s.classList.add('done'));
    notif.classList.add('show');
    return;
  }
  for (;;) {
    typed.textContent = '';
    steps.forEach((s) => s.classList.remove('doing', 'done'));
    notif.classList.remove('show');
    await wait(700);
    for (const ch of text) { typed.textContent += ch; await wait(38); }
    await wait(350);
    for (const s of steps) {
      if (s.classList.contains('sent')) { s.classList.add('done'); break; }
      s.classList.add('doing');
      await wait(560);
      s.classList.replace('doing', 'done');
    }
    await wait(300);
    notif.classList.add('show');
    await wait(5200);
  }
}
if (typed) demo();

/* ── Gallery: tap a reel to watch it with sound ─────────────────────────── */
const player = $('#player');
const pVideo = $('video', player);
$$('.reel-card').forEach((card) => card.addEventListener('click', () => {
  if (hero && !hero.muted) hero.pause();
  pVideo.src = card.dataset.video;
  pVideo.muted = false;
  player.showModal();
  pVideo.play().catch(() => {});
}));
$('.close', player).addEventListener('click', () => player.close());
player.addEventListener('click', (e) => { if (e.target === player) player.close(); });
player.addEventListener('close', () => { pVideo.pause(); pVideo.removeAttribute('src'); pVideo.load(); });

/* ── Buy buttons ────────────────────────────────────────────────────────── */
const toastEl = $('#toast');
let toastT;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('show'), 3600);
}
$$('[data-buy], [data-mix]').forEach((a) => {
  const url = a.hasAttribute('data-mix') ? CONFIG.mixUrl : CONFIG.buyUrl;
  if (url) {
    a.href = url;
    a.rel = 'noopener';
  } else {
    a.addEventListener('click', (e) => { e.preventDefault(); toast('Preview: the payment link isn’t connected yet.'); });
  }
});

/* ── Small things: sticky nav shadow, reveal on scroll ──────────────────── */
const nav = $('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

$$('.grid3, .how, .files').forEach((g) => [...g.children].forEach((c, i) => { c.style.transitionDelay = `${(i % 3) * 70}ms`; }));
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));
} else {
  $$('.reveal').forEach((el) => el.classList.add('in'));
}
