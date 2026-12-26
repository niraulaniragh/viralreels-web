/* In This Town — sales page. Separate from ViralReels: nothing here is shared with ../app.js. */

const CONFIG = {
  buyUrl: '',
  mixUrl: '', // The Mix: both folders in one purchase (the same link goes in ../app.js)
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ── The demo video ─────────────────────────────────────────────────────── */
const demo = $('#demo'), sound = $('#sound'), narrator = new Audio();
function setSound(on, restart) {
  demo.muted = !on;
  if (on) { narrator.pause(); proof.pause(); tune.pause(); }
  if (on && restart) demo.currentTime = 0;
  demo.play().catch(() => {});
  sound.setAttribute('aria-pressed', on);
  $('span', sound).textContent = on ? 'Sound on' : 'Turn sound on';
}
demo.play().catch(() => {});
sound.addEventListener('click', () => setSound(demo.muted, true));
$('#watch').addEventListener('click', () => {
  setSound(true, true);
  const r = demo.getBoundingClientRect();
  if (r.top < 0 || r.bottom > innerHeight) demo.scrollIntoView({ block: 'center', behavior: 'smooth' });
});
// it doesn't keep talking when you scroll away
if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { if (!e.isIntersecting && !demo.muted) setSound(false); }, { threshold: 0.1 }).observe(demo);

const proof = $('#proofVideo');
proof.addEventListener('play', () => { if (!demo.muted) setSound(false); narrator.pause(); });

/* ── The nine towns ─────────────────────────────────────────────────────── */
const img = $('#stageImg'), rule = $('#stageRule'), cmd = $('#cmdRule'), stage = $('.stage');
$$('[data-town]').forEach((b) => b.addEventListener('click', () => {
  $$('[data-town]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
  img.src = $('img', b).src;
  img.alt = `A block character in the town: ${b.textContent.trim()}`;
  rule.textContent = cmd.textContent = b.dataset.rule;
  stage.classList.remove('hit');
  void stage.offsetWidth;
  stage.classList.add('hit');
  const r = stage.getBoundingClientRect(); // on a phone the picture may be above the screen
  if (r.bottom < innerHeight * 0.45) stage.scrollIntoView({ block: 'start', behavior: 'smooth' });
}));

/* ── The narrator ───────────────────────────────────────────────────────── */
const play = $('#playVoice'), bars = $('#bars');
const LEVELS = [0.68, 0.74, 0.17, 0.78, 0.71, 0.66, 0.83, 0.38, 0.57, 0.7, 0.26, 0.62, 0.49, 0.07, 0.52, 0.65, 0.32, 0.04, 0.85, 0.77, 0.71, 0.46, 0.14, 0.55, 0.62, 0.71, 0.68, 0.51, 0.59, 0.51, 0.56, 0.23, 0.63, 0.82, 0.81, 0.65, 0.76, 0.62, 0.57, 0.21, 0.64, 0.8, 0.85, 0.59, 0.37, 0.61, 0.79, 0.67, 0.29, 0.79, 1.0, 0.12]; // the real loudness of narrator.m4a
bars.innerHTML = LEVELS.map((v) => `<i style="height:${Math.round(12 + v * 88)}%"></i>`).join('');
const label = $('.play-t', play);
const mark = () => { const n = narrator.duration ? (narrator.currentTime / narrator.duration) * LEVELS.length : 0; $$('i', bars).forEach((b, i) => b.classList.toggle('on', i < n)); };
play.addEventListener('click', () => {
  if (!narrator.src) narrator.src = play.dataset.src;
  if (narrator.paused) { setSound(false); proof.pause(); narrator.play().catch(() => toast('The sound couldn’t be played.')); } else narrator.pause();
});
narrator.addEventListener('timeupdate', mark);
for (const e of ['play', 'pause', 'ended']) narrator.addEventListener(e, () => {
  const on = !narrator.paused && !narrator.ended;
  play.classList.toggle('on', on); play.setAttribute('aria-pressed', on);
  label.textContent = on ? 'Pause' : 'Hear the narrator';
  if (e === 'ended') { narrator.currentTime = 0; mark(); }
});

/* ── The music ──────────────────────────────────────────────────────────── */
const tune = new Audio();
const tunes = $$('[data-tune]');
const showTune = () => tunes.forEach((b) => { const on = !tune.paused && !tune.ended && tune.dataset.name === b.dataset.tune; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
tunes.forEach((b) => b.addEventListener('click', () => {
  if (!tune.paused && tune.dataset.name === b.dataset.tune) { tune.pause(); return; }
  setSound(false); proof.pause(); narrator.pause();
  tune.dataset.name = b.dataset.tune;
  tune.src = `media/music/${b.dataset.tune}.m4a?v=2`;
  tune.play().catch(() => toast('The sound couldn’t be played.'));
}));
for (const e of ['play', 'pause', 'ended']) tune.addEventListener(e, showTune);
narrator.addEventListener('play', () => tune.pause());
proof.addEventListener('play', () => tune.pause());

/* ── Buy button and header ──────────────────────────────────────────────── */
let timer;
function toast(text) {
  const t = $('#toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove('show'), 3600);
}
$$('[data-buy], [data-mix]').forEach((a) => {
  const url = a.hasAttribute('data-mix') ? CONFIG.mixUrl : CONFIG.buyUrl;
  if (url) { a.href = url; a.rel = 'noopener'; }
  else a.addEventListener('click', (e) => { e.preventDefault(); toast('Preview: the payment link isn’t connected yet.'); });
});
const nav = $('.nav');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 70);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
