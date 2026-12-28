(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS = 'http://www.w3.org/2000/svg';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

/* ---------- content that is easy to extend ---------- */
const VIDEOS = [
  { id: 'solo-2014', src: 'media/solo-2014.mp4', t: 'Percussion solo, BTM Cultural Academy', y: '2014', d: '3 min' },
  { id: 'x9wP8Kd6DAM', t: 'Laya Sourabha at the 18th Mahotsava', y: '2026', d: '1 hr 23 min' },
  { id: 'dROvy5WyLqs', t: 'How percussion is taught: a lecture demonstration', y: '2022', d: '1 hr 21 min' },
  { id: 'datta-jayanti-2021', src: 'media/datta-jayanti-2021.mp4', t: 'Accompanying at the Datta Jayanti festival', y: '2021', d: '1 min 30 sec' },
  { id: 'FAVVDABPi5w', t: 'Laya Sourabha at Urise Utsav', y: '2023', d: '42 min' },
  { id: 'DNI_IUdw31I', t: 'Laya Sammilana, Bangalore Gayana Samaja', y: '2023', d: '1 hr 14 min' },
  { id: '17cZDu_p0CQ', t: 'Thalavadya at Arunodaya School of Music', y: '2023', d: '16 min' },
  { id: 'BD1z8ORB320', t: 'Laya Sourabha at the 16th Mahotsava', y: '2024', d: '31 min' }
];
const PHOTOS = [
  ['g-dallas', 'In concert, Dallas, 2019', 1600, 1041],
  ['g-lalbagh', 'Open-air concert at the Glass House, Lalbagh', 1186, 760],
  ['g-2017', 'Datta Jayanti concert, Bengaluru, 2017', 1600, 999],
  ['g-guruvandana', 'Honoured by young musicians at Sriranjini Music School', 1280, 811],
  ['g-surabhi', 'With the Laya Surabhi ensemble at Yavanika, Bengaluru', 1156, 722],
  ['g-2020', 'With veena and ghatam, January 2020', 1600, 936],
  ['g-namaste', 'Greeting the audience in Dallas, 2019', 1400, 982],
  ['g-lahari', 'With the Laya Lahari ensemble', 1500, 936],
  ['g-prize', 'Presenting a prize, 2018', 1400, 1015],
  ['y-2001', 'At the Percussive Arts Centre, 2001', 1100, 702],
  ['g-2015', 'Laya Sourabha at the school’s 7th Mahotsava, 2015', 1600, 967],
  ['g-violin', 'An early concert with violin', 973, 645],
  ['g-2017b', 'Vaikuntha Ekadashi concert, December 2017', 1280, 884],
  ['g-2014-book', 'Release of the Laya Sourabha textbook, 2014', 1142, 758],
  ['g-2022-ensemble', 'Laya Sourabha on stage at the Aradhana, 2022', 1400, 930]
];
const HONOURS = [ // [year, who honoured him, what for, photo]
  ['2019', 'Gokulam School of Music', 'Honoured with Gurusmruthi Kala Kendra at Ramotsava', 'h-2019'],
  ['2018', 'Smt. M. K. Jayamma and Sri B. S. R. Sastry Trust', 'Citation for pursuing music and passing on its legacy', 'h-2018b'],
  ['2018', 'Tumkur Gayana Sabha', 'Felicitated during a Laya Sourabha performance', 'h-2018c'],
  ['2018', 'Mulukanadu Mahasangha', 'Honoured with his wife at the Aradhana festival', 'h-2018a'],
  ['2016', 'Prapancha, The World of Music', 'Citation and peta', 'h-2016'],
  ['2007', 'Bharatiya Samaja Seva Trust', 'Kala Ratnakara award', 'h-2007'],
  ['2006', 'Saraswati Sangeet Vidyalaya', 'Honoured by Vidushi Shyamala G. Bhave at the platinum jubilee', 'h-2006']
];

/* ---------- header ---------- */
const bar = $('#bar'), menuBtn = $('.menu-btn');
const setMenu = o => { bar.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); menuBtn.textContent = o ? 'Close' : 'Menu'; };
menuBtn.onclick = () => setMenu(!bar.classList.contains('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
const links = $$('#nav a');
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.toggleAttribute('data-on', l.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
$$('main section').forEach(s => spy.observe(s));

/* ---------- hero: ripples leave the drumhead in the photograph ---------- */
const ripples = $('#ripples');
function ripple(strength = 1) {
  for (let i = 0; i < 3; i++) {
    const g = document.createElementNS(NS, 'g'), e = document.createElementNS(NS, 'ellipse');
    g.setAttribute('transform', 'translate(607 850) rotate(-9)');
    e.setAttribute('rx', 76); e.setAttribute('ry', 138); g.append(e); ripples.append(g);
    const a = e.animate([{ transform: 'scale(1)', opacity: 0 }, { opacity: .85 * strength, offset: .08 }, { transform: `scale(${3.4 + i * 1.6 * strength})`, opacity: 0 }],
      { duration: 1700 + i * 350, delay: i * 110, easing: 'cubic-bezier(.12,.6,.3,1)', fill: 'both' });
    a.onfinish = () => g.remove();
  }
}
/* the ring behind him: a drumhead's rim, drawn as temple ornament */
{
  const ring = (r, x = '') => `<circle r="${r}" ${x}/>`, turn = (n, f) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n})">${f}</g>`).join('');
  $('#mandala').innerHTML = `<g transform="translate(773 524)"><g class="wheel">${ring(474)}${ring(485)}${ring(498, 'stroke-dasharray="3 6"')}
    ${turn(60, '<path d="M-31 -502C-24 -530 -12 -546 0 -552C12 -546 24 -530 31 -502"/>')}${ring(562, 'stroke-dasharray="17 7"')}
    ${turn(60, '<circle cy="-576" r="4"/>')}${ring(590, 'stroke-dasharray="3 6"')}
    ${turn(60, '<path d="M-32 -596C-14 -606 -5 -630 0 -655C5 -630 14 -606 32 -596"/>')}${ring(664)}${ring(682)}${ring(725, 'stroke-dasharray="2 9"')}</g></g>`;
}
const hero = $('.hero'), opening = $$('#opening span');
if (calm) hero.classList.add('lit', 'done');
else {
  const start = () => {
    opening.forEach((s, i) => setTimeout(() => {
      opening.forEach(o => o.classList.remove('on')); s.classList.add('on');
      hero.style.setProperty('--lit', [.22, .45, .7, 1][i]); ripple(.6 + i * .13);
    }, 250 + i * 430));
    setTimeout(() => { hero.classList.add('lit', 'done'); }, 250 + 4 * 430 + 120);
  };
  const img = $('#stage img');
  Promise.race([Promise.all([img.decode().catch(() => {}), document.fonts.ready]), new Promise(r => setTimeout(r, 2500))]).then(start);
}
/* ---------- statement fills in as it is read ---------- */
const st = $('#statement');
st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
const words = $$('span', st);

/* ---------- instruments ---------- */
const ART = {
  mridangam: `<path class="a" d="M34 62C70 38 128 34 168 58L168 122C128 146 70 142 34 118Z"/><g class="l"><path d="M40 60L58 132L76 44L94 138L112 40L130 138L148 48L166 122"/><path d="M40 120L58 48L76 136L94 40L112 140L130 42L148 132L166 58"/></g><ellipse class="b" cx="34" cy="90" rx="13" ry="31"/><ellipse class="s" cx="33" cy="90" rx="8.500" ry="23"/><ellipse class="i" cx="32.500" cy="90" rx="4" ry="11"/><ellipse class="b" cx="169" cy="90" rx="13" ry="35"/>`,
  ghatam: `<path class="c" d="M76 32C76 24 124 24 124 32C124 38 121 42 118 46C152 56 172 80 172 108C172 142 142 162 100 162C58 162 28 142 28 108C28 80 48 56 82 46C79 42 76 38 76 32Z"/><path class="cd" d="M118 46C152 56 172 80 172 108C172 142 142 162 100 162C134 150 150 128 148 102C146 74 134 56 112 47Z"/><ellipse class="i" cx="100" cy="31" rx="19" ry="4"/><g class="l2"><path d="M44 78C76 88 124 88 156 78M31 104C70 118 130 118 169 104M40 134C76 146 124 146 160 134"/></g>`,
  khanjira: `<circle class="a" cx="100" cy="94" r="66"/><circle class="s" cx="100" cy="94" r="54"/><circle class="sd" cx="100" cy="94" r="54"/><path class="i" d="M88 151h24v14H88z"/><circle class="z" cx="94" cy="158" r="6"/><circle class="z" cx="106" cy="158" r="6"/>`,
  morsing: `<path class="st" d="M88 26L88 84C64 92 52 108 52 126C52 148 72 164 100 164C128 164 148 148 148 126C148 108 136 92 112 84L112 26"/><path class="tg" d="M100 158L100 26C100 14 118 12 122 22"/>`,
  pakhawaj: `<path class="c" d="M28 56C58 30 112 24 176 62L176 118C112 156 58 150 28 124Z"/><g class="l"><path d="M34 54L174 66M34 72L176 78M34 90L176 90M34 108L176 102M34 126L174 114"/></g><g class="w"><rect x="62" y="47" width="26" height="13" rx="6"/><rect x="58" y="67" width="28" height="13" rx="6"/><rect x="57" y="86" width="28" height="13" rx="6"/><rect x="58" y="105" width="28" height="13" rx="6"/><rect x="62" y="123" width="26" height="13" rx="6"/></g><ellipse class="b" cx="28" cy="90" rx="15" ry="37"/><ellipse class="s" cx="26.500" cy="90" rx="10" ry="28"/><ellipse class="dough" cx="25.500" cy="90" rx="6.500" ry="17"/><ellipse class="b" cx="177" cy="90" rx="11" ry="29"/>`,
  konnakol: `<text x="100" y="124" text-anchor="middle" lang="kn">ತಕ</text>`
};
const BANDS = [
  { k: 'mridangam', n: 'Mridangam', d: 'Jackwood, two heads, the lead voice', p: 'T.tdN.tdT.tdN.D.T.tdN.tdTdN.tdDN', m: { T: 'thom', t: 'tha', d: 'dhi', N: 'nam', D: 'dhin' }, on: 1 },
  { k: 'ghatam', n: 'Ghatam', d: 'A clay pot, struck with fingers and palm', p: 'x..xo.xxx..xo.x.x..xo.xxxoxxo.xx', m: { x: 'ghataHi', o: 'ghataLo' } },
  { k: 'khanjira', n: 'Khanjira', d: 'A small frame drum that bends its note', p: 'b...x.b.b..xx...b...x.bxb.bxx.x.', m: { b: 'khanLo', x: 'khanHi' } },
  { k: 'morsing', n: 'Morsing', d: 'An iron tongue, shaped by the mouth', p: 'm.mmm.mmm.mmm.m.m.mmm.mmmmm.mmmm', m: { m: 'morsing' } },
  { k: 'pakhawaj', n: 'Pakhawaj', d: 'The deep barrel drum of dhrupad, from the north', p: 'L..hL.h.L..hL.hhL..hL.h.L.h.LhL.', m: { L: 'pakLo', h: 'pakHi' } },
  { k: 'konnakol', n: 'Konnakol', d: 'Rhythm spoken aloud. Say it along', on: 1 }
];
const SOL = 'tha ka dhi mi tha ka jho nu tha ka dhi mi tha ka jho nu tha ka dhi mi tha ka jho nu tha dhi gi na thom . . .'.split(' ');
const players = $('#players');
players.innerHTML = BANDS.map((b, i) => `<li><button aria-pressed="${!!b.on}" data-i="${i}"><svg viewBox="0 0 200 180" aria-hidden="true">${ART[b.k]}</svg><b>${b.n}</b><span class="desc">${b.d}</span><span class="state"></span></button></li>`).join('');
const pBtns = $$('button', players), kText = $('text', pBtns[5]);
const beats = $$('#beats li');

function sequencer({ step, tick, onStop }) {
  let timer, i, next, q = [], raf;
  const loop = () => { const t = Sound.now(); while (q.length && q[0][0] <= t) q.shift()[1](); raf = requestAnimationFrame(loop); };
  return {
    on: false,
    start() { Sound.ready(); this.on = true; i = 0; next = Sound.now() + .08; q = [];
      timer = setInterval(() => { while (next < Sound.now() + .14) { const n = i, w = next; tick(n, w); q.push([w, () => this.draw(n)]); next += step(); i++; } }, 25); loop(); },
    stop() { this.on = false; clearInterval(timer); cancelAnimationFrame(raf); onStop && onStop(); }
  };
}
const pop = el => el && !calm && el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.09) rotate(-1deg)', offset: .18 }, { transform: 'scale(1)' }], { duration: 240, easing: 'ease-out' });
const setPlay = (b, on, a, z) => { b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? z : a; };

const talaBtn = $('#talaPlay');
const tala = sequencer({
  step: () => 60 / 74 / 4,
  tick(n, w) { const s = n % 32; pBtns.forEach((b, i) => { const c = BANDS[i].p?.[s]; if (c && c !== '.' && b.getAttribute('aria-pressed') === 'true') Sound.hit(BANDS[i].m[c], w, s); }); },
  onStop() { beats.forEach(b => b.classList.remove('on')); kText.textContent = 'ತಕ'; kText.setAttribute('lang', 'kn'); setPlay(talaBtn, false, 'Start the tala', 'Stop'); }
});
tala.draw = n => {
  const s = n % 32;
  if (s % 4 === 0) beats.forEach((b, i) => b.classList.toggle('on', i === s / 4));
  pBtns.forEach((b, i) => { if (b.getAttribute('aria-pressed') !== 'true') return; const c = i === 5 ? SOL[s] : BANDS[i].p[s]; if (c !== '.') { if (i === 5) kText.textContent = c; if (i !== 3 || s % 2 === 0) pop($('svg', b)); } });
};
talaBtn.onclick = () => { if (tala.on) return tala.stop(); if (lesson.on) lesson.stop(); tala.start(); setPlay(talaBtn, true, '', 'Stop'); };
pBtns.forEach((b, i) => b.onclick = () => {
  const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
  if (on && !tala.on && BANDS[i].m) { Sound.hit(Object.values(BANDS[i].m)[0]); pop($('svg', b)); }
});

/* ---------- drumheads: grains gather where the skin is still ---------- */
function drumhead(cv, right) {
  const S = 720, c = cv.getContext('2d'), R = 268, bg = document.createElement('canvas'); bg.width = bg.height = S;
  const g = bg.getContext('2d'), mid = S / 2; g.translate(mid, mid);
  const disc = (r, f) => { g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = f; g.fill(); };
  disc(338, '#4a0f0c');
  for (let i = 0; i < 96; i++) { // plaited leather rim
    g.save(); g.rotate(i / 96 * Math.PI * 2); g.translate(306, 0); g.rotate(i % 2 ? .62 : -.62);
    g.beginPath(); g.ellipse(0, 0, 31, 7.4, 0, 0, 7); g.fillStyle = i % 2 ? '#d9bd92' : '#c6a673'; g.fill(); g.lineWidth = 1.6; g.strokeStyle = '#7a5128'; g.stroke(); g.restore();
  }
  for (let i = 0; i < 16; i++) { g.save(); g.rotate(i / 16 * Math.PI * 2); g.fillStyle = '#f0e2c8'; g.fillRect(286, -8, 50, 16); g.strokeStyle = '#7a5128'; g.lineWidth = 1.5; g.strokeRect(286, -8, 50, 16); g.restore(); }
  const sk = g.createRadialGradient(-70, -90, 20, 0, 0, R + 12); sk.addColorStop(0, '#f0dab4'); sk.addColorStop(.7, '#dfbf90'); sk.addColorStop(1, '#bf9560'); disc(R + 10, sk);
  g.globalAlpha = .16; for (let i = 0; i < 260; i++) { const a = Math.random() * 7, r = Math.sqrt(Math.random()) * R; g.beginPath(); g.ellipse(Math.cos(a) * r, Math.sin(a) * r, 3 + Math.random() * 16, 1 + Math.random() * 5, Math.random() * 3, 0, 7); g.fillStyle = i % 3 ? '#a4713c' : '#fff3dc'; g.fill(); } g.globalAlpha = 1;
  if (right) { g.beginPath(); g.arc(0, 0, 196, 0, 7); g.lineWidth = 3; g.strokeStyle = '#a87a45'; g.stroke();
    const k = g.createRadialGradient(-30, -40, 5, 0, 0, 116); k.addColorStop(0, '#46414a'); k.addColorStop(.8, '#1d191e'); k.addColorStop(1, '#0f0d10'); disc(114, k);
    g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 1; for (let r = 16; r < 112; r += 9) { g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); } }
  else { const k = g.createRadialGradient(-20, -30, 10, 0, 0, 126); k.addColorStop(0, '#fbf1dc'); k.addColorStop(.85, '#f0dfbd'); k.addColorStop(1, 'rgba(240,223,189,0)'); disc(126, k); }
  const N = 1500, P = Array.from({ length: N }, () => { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * (R - 6); return [Math.cos(a) * r, Math.sin(a) * r]; });
  const MODES = { tha: [0, 1.5, 0], thom: [0, 2.5, 0], dhi: [1, 1.5, .4], nam: [3, 1, 0], dhin: [2, 1.5, .7] };
  let e = 0, mode = MODES.thom, raf = 0, kick = 0;
  const f = (x, y) => { const r = Math.hypot(x, y) / R, a = Math.atan2(y, x); return Math.cos(mode[0] * a + mode[2]) * (mode[0] ? Math.sin(Math.PI * r * mode[1]) : Math.cos(Math.PI * r * mode[1])); };
  function draw() {
    c.clearRect(0, 0, S, S); c.save(); const k = 1 + Math.sin(kick) * e * .012; c.translate(mid, mid); c.scale(k, k); c.drawImage(bg, -mid, -mid);
    for (const p of P) { const dark = right && Math.hypot(p[0], p[1]) < 114; c.fillStyle = dark ? '#f3e3c4' : '#6b1a12'; c.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3); }
    c.restore();
  }
  function run() {
    kick += 1.1; e *= .965;
    for (const p of P) { const s = Math.abs(f(p[0], p[1])) * 15 * Math.min(1, e * 1.5), a = Math.random() * 6.283; let x = p[0] + Math.cos(a) * s, y = p[1] + Math.sin(a) * s; const r = Math.hypot(x, y); if (r > R - 5) { x *= (R - 8) / r; y *= (R - 8) / r; } p[0] = x; p[1] = y; }
    draw(); raf = e > .03 ? requestAnimationFrame(run) : 0;
  }
  draw();
  return s => { mode = MODES[s]; e = 1; kick = 0; if (calm) { for (let i = 0; i < 60; i++) { e = 1; for (const p of P) { const q = Math.abs(f(p[0], p[1])) * 12, a = Math.random() * 6.283, x = p[0] + Math.cos(a) * q, y = p[1] + Math.sin(a) * q; if (Math.hypot(x, y) < R - 5) { p[0] = x; p[1] = y; } } } e = 0; draw(); } else if (!raf) raf = requestAnimationFrame(run); };
}
const cvL = $('#headL'), cvR = $('#headR'), hL = drumhead(cvL, false), hR = drumhead(cvR, true);
const sBtns = Object.fromEntries($$('#strokes button').map(b => [b.dataset.s, b]));
const show = s => { (s === 'tha' || s === 'thom' ? hL : hR)(s); const b = sBtns[s]; if (b) { b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); } };
const strike = s => { Sound.hit(s); show(s); };
Object.entries(sBtns).forEach(([s, b]) => { b.onpointerdown = () => strike(s); b.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); strike(s); } }; });
const rad = (cv, e) => { const r = cv.getBoundingClientRect(); return Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / (r.width / 2); };
cvL.onpointerdown = e => { const r = rad(cvL, e); if (r < .95) strike(r < .35 ? 'tha' : 'thom'); };
cvR.onpointerdown = e => { const r = rad(cvR, e); if (r < .95) strike(r < .32 ? 'dhi' : r < .56 ? 'dhin' : 'nam'); };
let lessonSeen = false;
new IntersectionObserver(e => { lessonSeen = e[0].isIntersecting; }).observe($('.lesson'));
addEventListener('keydown', e => { if (!lessonSeen || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return; const s = { a: 'tha', s: 'dhi', d: 'thom', f: 'nam' }[e.key.toLowerCase()]; if (s) strike(s); });

const lessonBtn = $('#lessonPlay'), LES = ['tha', 'dhi', 'thom', 'nam'];
const lesson = sequencer({ step: () => .82 / +$('input[name=speed]:checked').value, tick: (n, w) => Sound.hit(LES[n % 4], w), onStop: () => setPlay(lessonBtn, false, 'Play the lesson', 'Stop') });
lesson.draw = n => show(LES[n % 4]);
lessonBtn.onclick = () => { if (lesson.on) return lesson.stop(); if (tala.on) tala.stop(); lesson.start(); setPlay(lessonBtn, true, '', 'Stop'); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { tala.on && tala.stop(); lesson.on && lesson.stop(); } });
// Sound stops once its section is well out of sight
const mute = (sec, seq) => new IntersectionObserver(e => { if (!e[0].isIntersecting && seq.on) seq.stop(); }).observe($(sec));
mute('#instruments', tala); mute('#teaching', lesson);

/* ---------- videos ---------- */
const screen = $('#screen'), prog = $('#programme');
prog.innerHTML = VIDEOS.map((v, i) => `<li><button data-i="${i}"><img src="assets/v-${v.id}.webp" alt="" loading="lazy" width="160" height="90"><span><b>${v.t}</b><span>${v.y}, ${v.d}</span></span></button></li>`).join('');
function cue(i, play) {
  const v = VIDEOS[i];
  $$('button', prog).forEach((b, j) => b.toggleAttribute('aria-current', j === i));
  if (tala.on) tala.stop(); if (lesson.on) lesson.stop();
  screen.innerHTML = play
    ? v.src ? `<video src="${v.src}" controls autoplay playsinline aria-label="${v.t}"></video>` : `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0" title="${v.t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
    : `<button class="poster"><img src="assets/v-${v.id}.webp" alt=""><span class="poster-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>Play: ${v.t}</span></button>`;
  const p = $('.poster', screen); if (p) p.onclick = () => cue(i, true);
}
$$('button', prog).forEach((b, i) => b.onclick = () => { cue(i, true); if (innerWidth < 900) screen.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); });
cue(0, false);

$('#heroSolo').onclick = e => { e.preventDefault(); cue(0, true); screen.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); };

/* ---------- honours: the list drives the photograph ---------- */
const hPics = $('#honPics'), hList = $('#honList');
hPics.innerHTML = HONOURS.map(h => `<img src="assets/${h[3]}.webp" alt="${h[1]}, ${h[0]}" loading="lazy">`).join('');
hList.innerHTML = HONOURS.map(h => `<li><button><span class="hy">${h[0]}</span><span><b>${h[1]}</b><span>${h[2]}</span></span></button></li>`).join('');
const hBtns = $$('button', hList), hImgs = $$('img', hPics);
const honour = i => { hBtns.forEach((b, j) => b.toggleAttribute('aria-current', j === i)); hImgs.forEach((m, j) => { m.classList.toggle('on', j === i); m.setAttribute('aria-hidden', j !== i); }); };
hBtns.forEach((b, i) => { b.onclick = b.onfocus = () => honour(i); b.onpointerenter = e => { if (e.pointerType === 'mouse') honour(i); }; });
honour(0);

/* ---------- gallery ---------- */
const strip = $('#strip'), lb = $('#lightbox');
strip.innerHTML = PHOTOS.map(([f, t, w, h], i) => `<li><button data-i="${i}" aria-label="Enlarge: ${t}"><span class="frame"><img src="assets/${f}.webp" width="${w}" height="${h}" loading="lazy" draggable="false" alt="${t}"></span></button><p>${t}</p></li>`).join('');
let cur = 0;
const openP = i => { cur = (i + PHOTOS.length) % PHOTOS.length; const p = PHOTOS[cur], im = $('img', lb); im.src = `assets/${p[0]}.webp`; im.alt = p[1]; $('p', lb).textContent = p[1]; if (!lb.open) lb.showModal(); };
let drag = null, moved = 0;
strip.addEventListener('pointerdown', e => { moved = 0; if (e.pointerType === 'mouse') drag = { x: e.clientX, s: strip.scrollLeft }; });
addEventListener('pointermove', e => { if (!drag) return; moved = Math.abs(e.clientX - drag.x); if (moved > 4) { strip.classList.add('dragging'); strip.scrollLeft = drag.s - (e.clientX - drag.x); } });
addEventListener('pointerup', () => { drag = null; strip.classList.remove('dragging'); });
$$('button', strip).forEach((b, i) => b.onclick = () => { if (moved < 6) openP(i); });
$('.lb-close').onclick = () => lb.close();
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') openP(cur + 1); if (e.key === 'ArrowLeft') openP(cur - 1); });
const slide = d => strip.scrollBy({ left: d * Math.min(innerWidth * .7, 800), behavior: calm ? 'auto' : 'smooth' });
$('#gPrev').onclick = () => slide(-1); $('#gNext').onclick = () => slide(1);
const gImgs = $$('img', strip);
const drift = () => { if (calm) return; for (const im of gImgs) { const r = im.parentElement.getBoundingClientRect(); if (r.right > -200 && r.left < innerWidth + 200) im.style.transform = `translateX(${((r.left + r.width / 2) / innerWidth - .5) * -7}%) scale(1.16)`; } };
strip.addEventListener('scroll', drift, { passive: true });

/* ---------- timeline laced like the drum's straps ---------- */
const lace = $('#lace'), svg = $('#laceSvg'), items = $$('li', lace), [pBg, pFg] = $$('path', svg);
let laceLen = 0, laceYs = [], laceH = 1;
function layLace() {
  const w = lace.clientWidth; laceH = lace.clientHeight; const wide = w > 760, half = wide ? 62 : 15, cx = wide ? w / 2 : 17;
  laceYs = items.map(li => li.offsetTop + 22);
  const pts = [[cx, 0], ...laceYs.map((y, i) => [cx + (i % 2 ? half : -half), y]), [cx, laceH]];
  const d = 'M' + pts.map(p => p.join(' ')).join('L');
  svg.setAttribute('viewBox', `0 0 ${w} ${laceH}`); svg.style.height = laceH + 'px';
  pBg.setAttribute('d', d); pFg.setAttribute('d', d); laceLen = pFg.getTotalLength(); pFg.style.strokeDasharray = laceLen;
}
layLace(); addEventListener('resize', () => { layLace(); frame(true); }); document.fonts.ready.then(() => { layLace(); frame(true); });

/* ---------- one scroll loop, eased ---------- */
const stage = $('#stage'), covers = $('#covers'), rings = $$('#potFig .pot-rings path'), lImg = $('.learn-img'), hand = $('#hand'), road = $('#road');
rings.forEach(r => { r.style.strokeDasharray = r.getTotalLength(); });
let y = scrollY, run = false;
const prgs = (el, a, b) => { const r = el.getBoundingClientRect(); return clamp((innerHeight * a - r.top) / (r.height + innerHeight * (a - b))); };
function frame(once) {
  y += (scrollY - y) * (calm ? 1 : .14);
  bar.classList.toggle('solid', scrollY > 24);
  if (!calm) {
    if (y < innerHeight * 1.2) { stage.style.setProperty('--py', y * .16 + 'px'); hero.style.setProperty('--fade', clamp(1.25 - y / (innerHeight * .8))); hero.style.setProperty('--turn', y * .02 + 'deg'); }
    const p = prgs(st, .82, .5) * (words.length + 4); words.forEach((w, i) => { w.style.opacity = .16 + .84 * clamp(p - i); });
    covers.style.setProperty('--fan', prgs(covers, .95, .5));
    const rp = prgs($('#potFig'), .85, .55); rings.forEach((r, i) => { r.style.strokeDashoffset = r.getTotalLength() * (1 - clamp(rp * 4 - i)); });
    lImg.style.setProperty('--rise', (1 - prgs(lImg, 1, .7)) * 60 + 'px');
    hand.style.setProperty('--ink', prgs(hand, .85, .7));
    road.style.setProperty('--pan', prgs(road, 1, 0));
    drift();
  }
  const lp = clamp((innerHeight * .66 - lace.getBoundingClientRect().top) / laceH) * (calm ? 0 : 1) + (calm ? 1 : 0);
  // follow by height, so the strap reaches each year as the eye does
  let len = 0, hy = lp * laceH;
  if (laceLen) { let lo = 0, hi = laceLen; for (let k = 0; k < 14; k++) { const m = (lo + hi) / 2; pFg.getPointAtLength(m).y < hy ? lo = m : hi = m; } len = lo; }
  pFg.style.strokeDashoffset = laceLen - len;
  items.forEach((li, i) => li.classList.toggle('on', hy >= laceYs[i] - 2));
  if (once === true) return;
  if (Math.abs(scrollY - y) > .3) requestAnimationFrame(frame); else run = false;
}
addEventListener('scroll', () => { if (!run) { run = true; requestAnimationFrame(frame); } }, { passive: true });
frame(true);
})();
