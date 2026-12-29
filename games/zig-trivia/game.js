{
const $ = id => document.getElementById(id);
const KEY = 'zig-trivia-setup';
const LEVELS = { 1: 'Easy', 2: 'Moderate', 3: 'Expert' };
const COLORS = ['#b3401f', '#1d566a', '#6b3f94', '#2f7040', '#a62a5d', '#7a5200'];
const STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg>';
const CROWN = '<svg class="crown" viewBox="0 0 54 34" aria-label="Winner"><path fill="#ffd23d" stroke="#7a5300" stroke-width="2" stroke-linejoin="round" d="M5 31 2 8l13 9L27 2l12 15 13-9-3 23z"/></svg>';
const CATS = {
  movies: ['Movies', '#b3401f', '<path fill="#fff" d="M8 26h48v28H8z"/><path fill="#14323c" d="m7 15 47-9 2 10-47 9z"/><path fill="#fff" d="m15 13.500 8-1.500-2 11-8 1.500zm17-3.300 8-1.500-2 11-8 1.500z"/><path fill="#f8c63d" d="m27 33 14 7-14 7z"/>'],
  cartoon: ['Cartoon', '#6b3f94', '<path stroke="#fff" stroke-width="4" stroke-linecap="round" d="M32 18 22 5m10 13L44 6"/><rect x="6" y="17" width="52" height="38" rx="9" fill="#fff"/><rect x="12" y="23" width="32" height="26" rx="6" fill="#f8c63d"/><circle cx="22" cy="33" r="3" fill="#14323c"/><circle cx="34" cy="33" r="3" fill="#14323c"/><path d="M21 40q7 6 14 0" fill="none" stroke="#14323c" stroke-width="3" stroke-linecap="round"/><circle cx="51" cy="30" r="3" fill="#14323c"/><circle cx="51" cy="40" r="3" fill="#14323c"/>'],
  music: ['Music', '#a62a5d', '<path fill="#fff" d="M22 10 54 4v36h-6V18l-20 4v26h-6z"/><ellipse cx="19" cy="49" rx="10" ry="8" fill="#f8c63d"/><ellipse cx="45" cy="41" rx="10" ry="8" fill="#f8c63d"/>'],
  travel: ['Travel', '#1f6f9c', '<path fill="#fff" d="M29 6q3-5 6 0l2 17 22 14v6l-22-7-1 13 7 5v5l-11-3-11 3v-5l7-5-1-13-22 7v-6l22-14z"/><circle cx="32" cy="13" r="2.500" fill="#1f6f9c"/>'],
  geography: ['Geography', '#2f7040', '<circle cx="32" cy="29" r="22" fill="#8fd3ea"/><path fill="#fff" d="M18 15q9-6 14-2l-3 8-9 3-3 8-6-2q0-9 7-15zm18 12 12-3 5 7-5 13-8 3-1-10-5-4z"/><path d="M50 9a28 28 0 0 1-32 45M32 57v5m-11 0h22" fill="none" stroke="#f8c63d" stroke-width="4" stroke-linecap="round"/>'],
  history: ['History', '#7a5200', '<path fill="#fff" d="M8 56V18h8v6h6v-6h8v14h4V18h8v6h6v-6h8v38H38V46q0-6-6-6t-6 6v10z"/><path fill="#f8c63d" d="M20 14V3l13 4.500-10 4V14zm24 0V3l13 4.500-10 4V14z"/><path fill="#7a5200" d="M16 32h5v8h-5zm27 0h5v8h-5z"/>'],
  jokes: ['Jokes', '#c2410c', '<circle cx="32" cy="32" r="26" fill="#f8c63d"/><path d="m14 25 9 4-9 4m36-8-9 4 9 4" fill="none" stroke="#14323c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path fill="#7b2836" d="M16 38h32q-3 15-16 15T16 38z"/><path fill="#fff" d="M18 38h28l-1 4H19z"/>'],
};

/* Ziggy: blue British Shorthair, amber eyes, teal armchair, one paw over the armrest. */
const eye = x => `<circle cx="${x}" cy="141" r="19" fill="#f4a91c"/><circle cx="${x}" cy="141" r="19" fill="none" stroke="#33353c" stroke-width="4"/><ellipse cx="${x}" cy="142" rx="8" ry="12" fill="#17181c"/><circle cx="${x + 5}" cy="135" r="4.500" fill="#fff"/><circle class="lid" cx="${x}" cy="143" r="21.500" fill="#73767f"/>`;
const ZIGGY = `<svg viewBox="0 0 400 420" role="img" aria-label="Ziggy the gray cat in his armchair">
<ellipse cx="200" cy="408" rx="190" ry="11" fill="#00000026"/>
<path fill="#5b3a21" d="M50 380h22l-6 30H54zm278 0h22l-4 30h-12z"/>
<rect x="55" y="42" width="290" height="300" rx="42" fill="#2c7389"/><path fill="#3b8aa2" d="M97 42h206q42 0 42 42v6q0-34-42-34H97q-42 0-42 34v-6q0-42 42-42z"/>
<g fill="#1d566a"><circle cx="92" cy="110" r="7"/><circle cx="308" cy="110" r="7"/><circle cx="104" cy="210" r="7"/><circle cx="296" cy="210" r="7"/></g>
<rect x="26" y="62" width="48" height="200" rx="24" fill="#256578"/><rect x="326" y="62" width="48" height="200" rx="24" fill="#1d566a"/>
<rect x="45" y="330" width="310" height="60" rx="16" fill="#256578"/>
<path fill="#d3d6da" d="M66 304q134-24 268 0v52q-20 12-44 4-26 12-52 2-30 12-58 0-30 12-60 0-28 8-54-4z"/><path stroke="#bcc0c6" stroke-width="7" d="M100 302v54m38-58v58m126-58v58m38-54v52"/>
<g class="cat-all">
<path class="tail" fill="none" stroke="#5a5d66" stroke-width="31" stroke-linecap="round" d="M262 326q62 18 74-28 6-28-14-44"/>
<g class="torso"><path fill="#7a7d87" d="M200 175c62 0 92 62 92 112 0 42-32 58-92 58s-92-16-92-58c0-50 30-112 92-112z"/><path fill="#686b75" d="M240 184c36 20 52 64 52 103 0 42-32 58-92 58 52-30 70-90 40-161z"/><ellipse cx="190" cy="262" rx="42" ry="56" fill="#8d9099"/>
<ellipse cx="146" cy="336" rx="35" ry="18" fill="#82858f"/><ellipse cx="258" cy="336" rx="35" ry="18" fill="#73767f"/><path d="M132 332v10m14-10v11m98-11v11m14-11v10" stroke="#5a5d66" stroke-width="3" stroke-linecap="round"/></g>
<path fill="none" stroke="#73767f" stroke-width="38" stroke-linecap="round" d="M238 250q-2 44-14 74"/><path d="M216 324v12m13-11v12" stroke="#5a5d66" stroke-width="3" stroke-linecap="round"/>
<g class="head"><path fill="#6b6e78" d="M116 116q-10-46-2-74 3-8 11-3 30 18 54 46z"/><path fill="#a08a90" d="M127 100q-6-28-3-44 20 12 32 29z"/>
<g class="earR"><path fill="#62656f" d="M284 116q10-46 2-74-3-8-11-3-30 18-54 46z"/><path fill="#917c83" d="M273 100q6-28 3-44-20 12-32 29z"/></g>
<path fill="#7f828c" d="M200 66c60 0 98 36 100 84 2 40-34 66-100 66s-102-26-100-66c2-48 40-84 100-84z"/><path fill="#70737d" d="M262 82c24 16 37 40 38 68 2 40-34 66-100 66 62-12 86-60 62-134z"/>
<path d="M182 76v20m18-24v24m18-20v20" stroke="#686b75" stroke-width="5" stroke-linecap="round"/>
<g class="eyes">${eye(156)}${eye(244)}</g>
<path class="smile" d="M136 148q20-26 40 0m48 0q20-26 40 0" fill="none" stroke="#2b2d33" stroke-width="7" stroke-linecap="round"/>
<ellipse cx="180" cy="182" rx="26" ry="19" fill="#9295a0"/><ellipse cx="220" cy="182" rx="26" ry="19" fill="#888b96"/>
<ellipse class="open" cx="200" cy="194" rx="13" ry="14" fill="#7b2836"/>
<path fill="#2f3138" d="M187 162q13-6 26 0 0 10-13 15-13-5-13-15z"/><path class="shut" d="M200 176v8q-10 12-22 4m22-4q10 12 22 4" fill="none" stroke="#2f3138" stroke-width="4" stroke-linecap="round"/>
<path d="m150 178-62-9m62 18-60 8m160-17 62-9m-62 18 60 8" stroke="#f2f2f4" stroke-width="2.500" stroke-linecap="round"/></g>
</g>
<rect x="10" y="238" width="62" height="156" rx="30" fill="#2f7a91"/><rect x="328" y="238" width="62" height="156" rx="30" fill="#256578"/><path d="M20 268q0-22 22-22" fill="none" stroke="#5aa3b8" stroke-width="5" stroke-linecap="round"/>
<g class="armL"><path fill="none" stroke="#82858f" stroke-width="38" stroke-linecap="round" d="M146 246q-46-14-92 8"/><path d="M38 250l-4 10m16-6-3 12" stroke="#5a5d66" stroke-width="3" stroke-linecap="round"/></g>
</svg>`;
for (const id of ['homeZiggy', 'gameZiggy', 'endZiggy']) $(id).innerHTML = ZIGGY;
const mood = m => { for (const z of document.querySelectorAll('.ziggy')) { z.classList.remove('talk', 'happy', 'oops'); if (m) z.classList.add(m); } };

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const wait = ms => new Promise(r => setTimeout(r, ms));

/* Funny faces for the players, dealt out at random and never twice in one game. Drawn for this game. */
const ball = (x, y, r = 7, px = 0, py = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#22303a" stroke-width="1.500"/><circle cx="${x + px}" cy="${y + py}" r="${r * .45}" fill="#22303a"/>`;
const grin = (d, tongue = '') => `<path d="${d}" fill="#7b2836" stroke="#22303a" stroke-width="2" stroke-linejoin="round"/>${tongue}`;
const FACES = {
  Pizza: `<path fill="#f6c244" d="M8 17h48L33 61z"/><path fill="#c9782c" d="M5 9q27-9 54 0 3 9-3 11-24-7-48 0-6-2-3-11z"/><g fill="#c93a24"><circle cx="18" cy="26" r="4"/><circle cx="46" cy="25" r="4"/><circle cx="33" cy="52" r="3"/></g>${ball(26, 28, 7, 2, 2)}${ball(39, 28, 5, -1, -2)}${grin('M24 38h18q-3 10-9 10t-9-10z', '<path fill="#ff8fa0" d="M32 42h7v9q-3 4-7 0z"/>')}`,
  Broccoli: `<path fill="#9ccc65" d="M23 34h18l3 26H20z"/><g fill="#3f8f3a"><circle cx="16" cy="25" r="13"/><circle cx="32" cy="16" r="14"/><circle cx="48" cy="25" r="13"/><circle cx="32" cy="28" r="13"/></g>${ball(25, 27, 7, 2, -2)}${ball(40, 27, 7, -2, -2)}<path fill="#5b3a21" d="M32 41q-6-6-11 0-4 4-8 0 1 9 10 8 6-1 9-5 3 4 9 5 9 1 10-8-4 4-8 0-5-6-11 0z"/>`,
  Cactus: `<path fill="none" stroke="#43a047" stroke-width="9" stroke-linecap="round" d="M20 46h-9V34m33 8h9V30"/><rect x="19" y="17" width="26" height="45" rx="13" fill="#4fb355"/><path stroke="#2c7a33" stroke-width="2" stroke-linecap="round" d="M24 53v5m8-7v5m8-3v5"/><path fill="#e4472b" d="m32 0 10 19H22z"/><circle cx="32" cy="3" r="4" fill="#ffd23d"/><path stroke="#fff" stroke-width="2.500" d="m27 11 11 5"/>${ball(26, 30, 6, -2, 0)}${ball(38, 30, 6, 2, 0)}<circle cx="32" cy="43" r="5" fill="#7b2836" stroke="#22303a" stroke-width="2"/>`,
  Donut: `<circle cx="32" cy="33" r="28" fill="#d99a4e"/><path fill="#ff8fc0" d="M32 7c17 0 26 12 25 26-2 7-6 1-9 7s-7 2-10 8-8-1-12 3-8-5-13-6-5-7-6-12C6 19 15 7 32 7z"/><path stroke-width="3" stroke-linecap="round" stroke="#fff" d="m17 16 4 2m24-5-3 4M14 38l3-3"/><path stroke-width="3" stroke-linecap="round" stroke="#2c7389" d="m31 11 4 1m15 14 1 4M22 45l4 1"/><path fill="#22303a" d="M9 22h46l-3 11q-8 6-15 0l-3-6h-4l-3 6q-7 6-15 0z"/><path stroke="#fff" stroke-width="2" stroke-linecap="round" d="m17 25-2 5m27-5-2 5"/><path fill="none" stroke="#22303a" stroke-width="3" stroke-linecap="round" d="M23 41q10 8 19-2"/>`,
  Monster: `<path fill="#ffd23d" d="M15 16 9 2l14 9zm34 0 6-14-14 9z"/><path fill="#8e5bd0" d="M32 8c18 0 25 14 25 29v23l-8-5-8 6-9-6-9 6-8-6-8 5V37C7 22 14 8 32 8z"/>${ball(32, 25, 13, 3, 2)}<path fill="#7b2836" stroke="#22303a" stroke-width="2" d="M17 42h30q-3 11-15 11T17 42z"/><path fill="#fff" d="M21 43h6l-3 6zm9 0h6l-3 6zm9 0h5l-3 5z"/>`,
  Potato: `<path fill="#c99a62" d="M31 5c16-2 25 11 24 27S49 61 33 61 9 51 9 36 15 7 31 5z"/><g fill="#a5763f"><circle cx="17" cy="42" r="2"/><circle cx="46" cy="16" r="2"/><circle cx="48" cy="40" r="2.500"/></g>${ball(24, 25, 9, 4, 0)}${ball(41, 25, 9, -4, 0)}<path fill="none" stroke="#22303a" stroke-width="3" stroke-linecap="round" d="M22 41q5-5 10 0t10 0"/><path fill="#2c7389" stroke="#22303a" stroke-width="1.500" d="m32 55-13-6v12zm0 0 13-6v12z"/><circle cx="32" cy="55" r="3.500" fill="#ffd23d"/>`,
  Banana: `<path fill="#ffd93b" stroke="#c79a10" stroke-width="2" d="M42 5q17 26 2 45Q32 64 12 57q-4-4 1-7 14-2 19-15 4-12 3-28z"/><path fill="#5b3a21" d="m34 1 8-1 1 8-8 1z"/>${ball(37, 26, 6, 2, 1)}<circle cx="48" cy="27" r="7" fill="#dff3fb" stroke="#7a5300" stroke-width="2.500"/><circle cx="49" cy="28" r="3" fill="#22303a"/><path fill="none" stroke="#7a5300" stroke-width="1.500" d="M54 31q6 9 0 18"/>${grin('M33 38q8 5 15 1-3 10-9 9-5-1-6-10z')}`,
  Toast: `<path fill="#b8722d" d="M13 7h38q11 3 9 13-1 5-5 7v28q0 5-5 5H14q-5 0-5-5V27q-4-2-5-7Q2 10 13 7z"/><path fill="#f3cf94" d="M15 12h34q7 2 6 8-1 4-5 5v27q0 3-3 3H17q-3 0-3-3V25q-4-1-5-5-1-6 6-8z"/>${ball(24, 26, 7, 0, 3)}${ball(41, 26, 7, 0, -3)}<rect x="19" y="38" width="26" height="10" rx="5" fill="#fff" stroke="#22303a" stroke-width="2"/><path stroke="#8a98a0" stroke-width="2.500" d="M20 43h24"/><path stroke="#22303a" stroke-width="1" d="M26 38v10m6-10v10m6-10v10"/><path fill="#ffe36b" d="M26 8h13v6H26z"/>`,
  Egg: `<path fill="#fff" stroke="#c9d2d6" stroke-width="2" d="M30 6c12-5 14 6 21 10s12 12 6 20 0 14-10 19-13 2-20 5-18-2-20-11S2 36 5 27 9 18 16 14 22 9 30 6z"/><circle cx="32" cy="33" r="18" fill="#ffb61e"/><path fill="#fff" stroke="#22303a" stroke-width="1.500" d="M19 29h11q0 7-5.500 7T19 29zm15 0h11q0 7-5.500 7T34 29z"/><circle cx="25" cy="32" r="2.500" fill="#22303a"/><circle cx="40" cy="32" r="2.500" fill="#22303a"/><path fill="none" stroke="#22303a" stroke-width="3" stroke-linecap="round" d="M27 43q6 3 10-1"/><path fill="#8fd3ea" d="M38 43q4 7 0 9-5-2 0-9z"/>`,
  Sock: `<path fill="#2c9c8f" d="M14 3h30v28l13 14q5 10-5 15-7 3-13-3L18 38q-4-4-4-10z"/><path fill="#ffd23d" d="M14 10h30v7H14zm0 13h30v7H14z"/><path fill="#fff" d="M12 1h34v7H12z"/><g stroke="#22303a" stroke-width="1.500"><circle cx="23" cy="20" r="7" fill="#e4472b"/><circle cx="38" cy="20" r="7" fill="#7fc4ff"/></g><g fill="#22303a"><circle cx="21" cy="20" r="1.500"/><circle cx="25" cy="20" r="1.500"/><circle cx="36" cy="20" r="1.500"/><circle cx="40" cy="20" r="1.500"/></g>${grin('M30 36q12 0 22 12-9 6-15 1T30 36z', '<path fill="#ff8fa0" d="M44 45q7 3 6 13-6 2-8-3z"/>')}`,
};
const face = name => `<svg class="face" viewBox="0 0 64 64" fill="none" aria-hidden="true">${FACES[name]}</svg>`;

/* ---------- Voice and sound. "run" cancels whatever was still being read. ---------- */
let keys = false; // true while someone plays with a remote or keyboard
let muted = false, run = 0, ctx = null, playing = [];
const synth = window.speechSynthesis;
let voice = null;
const findVoice = () => {
  const all = (synth?.getVoices() || []).filter(v => /^en[-_]US/i.test(v.lang));
  voice = all.find(v => /samantha|google us|aria|jenny|ava/i.test(v.name)) || all[0] || null;
};
findVoice();
synth?.addEventListener?.('voiceschanged', findVoice);

function hush() {
  run++;
  synth?.cancel();
  playing.forEach(o => { try { o.stop(); } catch {} });
  playing = [];
  document.querySelectorAll('.reading').forEach(e => e.classList.remove('reading'));
  return run;
}
let speaking = null; // keeps the utterance alive: some browsers drop its end event otherwise
// How Ziggy sounds: [pitch, speed]. High and bouncy, but never faster than a small child can follow.
const TONE = { talk: [1.55, .92], happy: [1.8, 1], oops: [1.3, .88] };
function say(text, face = 'talk', lift = 0) {
  if (muted) return Promise.resolve();
  if (face) mood(face);
  return new Promise(done => {
    const end = () => { clearTimeout(t); if (face === 'talk') mood(''); done(); };
    const t = setTimeout(end, (synth ? 2500 : 300) + text.length * (synth ? 110 : 45));
    if (!synth) return;
    const u = speaking = new SpeechSynthesisUtterance(text);
    const [pitch, rate] = TONE[face] || TONE.talk;
    u.lang = 'en-US'; u.rate = rate; u.pitch = Math.min(2, pitch + lift);
    if (voice) u.voice = voice;
    u.onend = u.onerror = end;
    synth.speak(u);
  });
}
function audio() {
  try { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume().catch(() => {}); } catch {}
  return ctx;
}
function note(freq, at, len, type = 'triangle', vol = .28) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, at);
  if (freq === 150) o.frequency.exponentialRampToValueAtTime(45, at + .2);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .015); g.gain.exponentialRampToValueAtTime(.001, at + len);
  o.connect(g).connect(ctx.destination); o.start(at); o.stop(at + len + .02); playing.push(o);
}
function tune(name) {
  if (muted || !audio()) return Promise.resolve();
  let at = ctx.currentTime + .15; const from = at, beat = .42;
  for (const tok of TUNES[name].split(' ')) {
    const [n, b = 1] = tok.split('/'), len = beat * b;
    if (n === 'x') note(150, at, .3, 'sine', .8);
    else { const semi = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 }[n[0]] + (n[1] - 4) * 12; note(440 * 2 ** (semi / 12), at, len * .95); }
    at += len;
  }
  return wait((at - from + .3) * 1000);
}
/* Animal noises and Ziggy's own calls, made here from scratch: a buzzy tone sent through moving "mouth shapes" (vowel filters).
   hz = pitch path, mouth = two vowel paths, roll = [speed, depth] of a "prrt", air = breath noise, pure = whistle, n = how many times. */
const CALLS = {
  hello: { len: .8, hz: [430, 700, 740, 640, 400], mouth: [[320, 700, 1000, 850, 420], [2300, 2100, 1600, 1200, 800]] },
  ask: { len: .5, hz: [420, 520, 640, 860], mouth: [[340, 700, 950, 800], [2200, 2000, 1700, 1500]] },
  yay: { len: .45, hz: [380, 480, 700, 940], mouth: [[400, 600, 900, 900], [1800, 2000, 2200, 2200]], roll: [27, .45] },
  sad: { len: .95, hz: [560, 600, 480, 360, 290], mouth: [[340, 800, 800, 600, 350], [2100, 1700, 1200, 900, 700]] },
  moo: { len: 1.2, hz: [130, 165, 160, 120], mouth: [[250, 380, 480, 400], [700, 850, 950, 750]] },
  woof: { n: 2, len: .2, hz: [260, 430, 180], mouth: [[500, 900, 500], [1200, 1400, 900]], air: .2 },
  oink: { n: 3, len: .24, hz: [180, 270, 200], mouth: [[500, 850, 500], [1800, 2200, 1600]], roll: [48, .45], air: .4 },
  baa: { len: .9, hz: [380, 410, 360], mouth: [[700, 850, 700], [1700, 1800, 1600]], roll: [9, .4] },
  quack: { n: 3, len: .18, hz: [300, 260, 200], mouth: [[900, 1200, 700], [2200, 2000, 1700]] },
  roar: { len: 1.2, hz: [95, 160, 135, 70], mouth: [[400, 750, 600, 300], [1100, 1300, 1000, 700]], roll: [30, .4], air: .7 },
  ribbit: { n: 2, len: .26, hz: [140, 170, 260], mouth: [[500, 700, 1000], [1500, 1700, 1900]], roll: [42, .5] },
  squeak: { n: 3, len: .1, hz: [1800, 2600, 2000], pure: 1 },
  tweet: { n: 4, len: .12, hz: [2300, 3300, 2600], pure: 1 },
  hoot: { n: 3, len: .32, hz: [360, 420, 350], pure: 1, gap: .1 },
  screech: { len: .8, hz: [1900, 1700, 1100], mouth: [[2000, 1900, 1400], [3000, 2800, 2300]], air: .3 },
  neigh: { len: 1.1, hz: [800, 1050, 900, 600, 380], mouth: [[900, 1300, 1100, 800, 500], [2300, 2500, 2200, 1700, 1400]], roll: [12, .4] },
  ooh: { n: 4, len: .16, hz: [350, 620, 400], mouth: [[380, 650, 420], [800, 1100, 850]] },
  cluck: { n: 4, len: .1, hz: [500, 720, 400], mouth: [[800, 1100, 700], [2000, 2200, 1800]], gap: .1 },
  crow: { len: 1.2, hz: [480, 720, 620, 900, 880, 480], mouth: [[700, 1000, 800, 1200, 1100, 600], [1900, 2100, 1900, 2300, 2200, 1600]] },
  hiss: { len: .9, air: 1, breath: 5500 },
  trumpet: { len: 1, hz: [340, 600, 760, 700, 480], mouth: [[800, 1200, 1400, 1200, 900], [2200, 2600, 2700, 2500, 2000]], roll: [25, .3] },
  bubbles: { n: 5, len: .09, hz: [280, 420, 800], pure: 1, gap: .06 },
  whale: { len: 1.4, hz: [190, 420, 270, 390, 220], pure: 1 },
  boing: { n: 2, len: .32, hz: [160, 520, 260, 440], pure: 1 },
  gobble: { len: .8, hz: [430, 620, 480], mouth: [[700, 1000, 700], [1700, 1900, 1500]], roll: [15, .5] },
  honk: { n: 2, len: .3, hz: [260, 310, 230], mouth: [[600, 900, 600], [1500, 1700, 1300]], roll: [35, .3] },
  click: { n: 5, len: .04, air: 1, breath: 2600, gap: .06 },
  grunt: { len: .8, hz: [110, 135, 90], mouth: [[400, 600, 350], [1000, 1200, 900]], roll: [20, .4], air: .3 },
  plop: { n: 2, len: .16, hz: [420, 150], pure: 1, gap: .16 },
  // things
  whistle: { n: 2, len: .45, hz: [520, 560, 550, 500], mouth: [[600, 700, 600], [1300, 1400, 1300]], air: .5 },
  beep: { n: 2, len: .22, hz: [415, 415], mouth: [[500, 500], [1300, 1300]] },
  vroom: { len: 1.3, hz: [70, 110, 190, 120], mouth: [[300, 500, 800, 400], [900, 1200, 1600, 900]], roll: [22, .3], air: .3 },
  siren: { n: 2, len: .7, hz: [600, 950, 600], mouth: [[800, 1100, 800], [1800, 2000, 1800]] },
  plane: { len: 1.4, hz: [110, 130, 150, 120], mouth: [[300, 500, 700, 400], [900, 1100, 1300, 900]], air: 1 },
  chopper: { n: 9, len: .09, air: 1.4, breath: 300, gap: .04 },
  rocket: { len: 1.5, hz: [50, 60, 95], mouth: [[200, 400, 900], [600, 1000, 1900]], air: 1.6 },
  horn: { len: 1.2, hz: [110, 110, 108], mouth: [[250, 300, 250], [600, 650, 600]] },
  bell: { notes: [1568, 1318, 1568, 1318], step: .22, ring: .6, wave: 'sine', vol: .18 },
  rain: { len: 1.3, air: .6, breath: 4500, roll: [17, .3] },
  waves: { len: 1.7, air: 1.2, mouth: [[300, 900, 1200, 400], [900, 2000, 2600, 1000]] },
  fire: { n: 12, len: .03, air: 1, breath: 1800, gap: .07 },
  zap: { n: 3, len: .1, hz: [900, 200, 1200], mouth: [[900, 700, 1200], [2400, 2000, 2800]], air: .4 },
  pop: { len: .06, air: 2, breath: 1200 },
  wind: { len: 1.5, air: 1.3, mouth: [[300, 900, 500, 1100, 300], [700, 1500, 900, 1700, 700]] },
  strum: { notes: [196, 247, 294, 392, 494], step: .04, ring: .8 },
  piano: { notes: [262, 330, 392, 523], step: .14, ring: .5 },
  brass: { notes: [392, 523, 659, 784], step: .16, ring: .25, wave: 'sawtooth', vol: .1 },
  drum: { notes: [150, 150, 150], step: .18, ring: .3, wave: 'sine', vol: .7 },
  fiddle: { len: 1, hz: [440, 494, 440, 587], mouth: [[900, 1000, 900, 1100], [2500, 2700, 2500, 2800]], roll: [6, .15] },
  tick: { n: 4, len: .03, air: 1, breath: 3200, gap: .3 },
  robot: { notes: [440, 660, 330, 880], step: .1, ring: .1, wave: 'square', vol: .08 },
  ghost: { len: 1.3, hz: [330, 520, 420, 300], pure: 1 },
  phone: { n: 2, len: .4, hz: [1000, 1000], pure: 1, roll: [20, .4] },
  fanfare: { notes: [523, 523, 523, 784], step: .14, ring: .25, wave: 'sawtooth', vol: .1 },
  twinkle: { notes: [1047, 1319, 1568, 2093], step: .09, ring: .5, wave: 'sine', vol: .15 },
  crunch: { n: 3, len: .07, air: 1.5, breath: 1700, gap: .12 },
  steps: { n: 4, len: .06, air: 1.6, breath: 300, gap: .2 },
  coins: { notes: [1976, 2637, 2349, 2794], step: .07, ring: .3, wave: 'sine', vol: .14 },
  tractor: { n: 8, len: .08, hz: [80, 60], mouth: [[300, 250], [900, 800]], air: .5 },
  raspberry: { len: .55, hz: [120, 95, 130, 80], mouth: [[300, 500, 400], [900, 1000, 900]], roll: [38, .5], air: .5 },
  giggle: { n: 5, len: .1, hz: [700, 900, 650], mouth: [[600, 900, 600], [1700, 1900, 1700]] },
};
// Which noise goes with which answer. The answer has to start with the animal, so "Teddy bear" or "Cowboy" stay quiet.
const NOISE = {
  moo: 'cow', woof: 'dog|puppy|puppies|beagle|poodle|dalmatian|blue heeler', oink: 'pig|warthog', baa: 'sheep', quack: 'duck',
  roar: 'lion|tiger|bear|polar bear|dinosaur|alligator|panda|mammoth', ribbit: 'frogs?', squeak: 'mouse|rat|rabbits?|squirrel',
  tweet: 'bird|birds|macaw|yellowhammer|cardinal|mockingbird|flamingo', hoot: 'owls?', screech: 'bald eagle', neigh: 'horses?|zebra', ooh: 'monkey',
  cluck: 'chicken', crow: 'rooster', hiss: 'snake', trumpet: 'elephant', bubbles: 'fish|octopus|shark|eel', whale: 'whale', boing: 'kangaroo',
  honk: 'penguins?', click: 'crab|spider', grunt: 'camel|koala|reindeer|sloth|giraffe', plop: 'snail|turtles?', hello: 'cat',
};
// The same for pictures, used when the words do not name an animal, and for the picture next to a question.
const PICTURE_NOISE = {
  whistle: '🚂 🚇', beep: '🚗 🚌 🚚 🚦', vroom: '🏎️ 🏁', siren: '🚒', plane: '✈️', chopper: '🚁', rocket: '🚀', horn: '⛵ 🚢', bell: '🔔 🚲 🛴', rain: '🌧️ ☂️ 💧',
  waves: '🌊 🏖️ 🏝️ 🏄', fire: '🔥 🌋 🕯️', zap: '⚡', pop: '🎈', wind: '🌪️ ❄️ 🏜️ 🥶 ☁️', strum: '🎸 🪕', piano: '🎹', brass: '🎺', drum: '🥁', fiddle: '🎻', tick: '🕐',
  robot: '🤖 👾', ghost: '👻', phone: '📱 📞', fanfare: '👑 🏰 🏆 🛡️', twinkle: '⭐ 🌙 ☀️ ✨ 🪐 🎆', crunch: '🍪 🥕 🍎 🍏 🌽 🥨 🌮 🍕 🍉', steps: '👟 🚶 🏃', coins: '💰 🪙 💴 💵 💶',
  tractor: '🚜', giggle: '🤣 😂 😹', moo: '🐄', oink: '🐷', baa: '🐑', quack: '🦆', roar: '🦁 🐻 🦖 🦕', squeak: '🐭 🐰 🐿️', tweet: '🐦', bubbles: '🐟 🐠 🐙', hiss: '🐍', trumpet: '🐘', hello: '🐈 😸', plop: '🐌 🐢', honk: '🐧',
};
const pictureNoise = pic => pic && Object.keys(PICTURE_NOISE).find(k => PICTURE_NOISE[k].split(' ').includes(pic));
const noiseOf = option => { const [pic, label] = split(option); return animalNoise(label) || pictureNoise(pic); };
const animalNoise = label => label === 'A turkey' ? 'gobble' : Object.keys(NOISE).find(k => new RegExp(`^(an? |the )?(${NOISE[k]})$`, 'i').test(label));

function cry(kind) {
  if (muted || !kind || !audio()) return Promise.resolve();
  const { notes, step, ring, wave, vol } = CALLS[kind];
  if (notes) { notes.forEach((f, i) => note(f, ctx.currentTime + .03 + i * step, ring, wave, vol)); return wait((notes.length * step + ring) * 1000); }
  const { len, hz, mouth, roll, air = 0, breath = 900, pure, n = 1, gap = .05 } = CALLS[kind], wobble = .95 + Math.random() * .1;
  for (let k = 0; k < n; k++) {
    const at = ctx.currentTime + .03 + k * (len + gap);
    const path = (param, list, m = 1) => { param.setValueAtTime(list[0] * m, at); list.slice(1).forEach((v, i) => param.linearRampToValueAtTime(v * m, at + len * (i + 1) / (list.length - 1))); };
    const start = o => { o.start(at); o.stop(at + len + .02); playing.push(o); return o; };
    const out = ctx.createGain(), top = pure ? .22 : .5;
    out.gain.setValueAtTime(0, at); out.gain.linearRampToValueAtTime(top, at + len * .2); out.gain.setValueAtTime(top, at + len * .55); out.gain.linearRampToValueAtTime(0, at + len);
    const sources = [];
    if (hz) { const o = ctx.createOscillator(); o.type = pure ? 'sine' : 'sawtooth'; path(o.frequency, hz, wobble); sources.push(start(o)); }
    if (air) {
      const b = ctx.createBuffer(1, ctx.sampleRate * len | 0, ctx.sampleRate), d = b.getChannelData(0), s = ctx.createBufferSource(), g = ctx.createGain();
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      s.buffer = b; g.gain.value = air; start(s).connect(g); sources.push(g);
    }
    if (pure) sources[0].connect(out);
    else (mouth || [[breath, breath]]).forEach((list, i) => {
      const f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = 'bandpass'; f.Q.value = mouth ? 4 : 1; path(f.frequency, list); g.gain.value = i ? .5 : 1;
      sources.forEach(s => s.connect(f)); f.connect(g).connect(out);
    });
    let last = out;
    if (roll) {
      const r = ctx.createOscillator(), depth = ctx.createGain(); last = ctx.createGain();
      last.gain.value = 1 - roll[1]; r.frequency.value = roll[0]; depth.gain.value = roll[1];
      start(r).connect(depth).connect(last.gain); out.connect(last);
    }
    last.connect(ctx.destination);
  }
  return wait((n * (len + gap)) * 1000 + 60);
}
function purr(len = 1.8) {
  if (muted || !audio()) return;
  const at = ctx.currentTime + .03, size = ctx.sampleRate * len | 0, noise = ctx.createBuffer(1, size, ctx.sampleRate), data = noise.getChannelData(0);
  // About 25 soft puffs a second, a little weaker while breathing in.
  for (let i = 0; i < size; i++) { const t = i / ctx.sampleRate; data[i] = (Math.random() * 2 - 1) * Math.max(0, Math.sin(t * 157)) ** 2 * (.75 + .25 * Math.sin(t * 5)); }
  const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = noise; f.type = 'lowpass'; f.frequency.value = 420;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.8, at + .25); g.gain.setValueAtTime(.8, at + len - .4); g.gain.linearRampToValueAtTime(0, at + len);
  src.connect(f).connect(g).connect(ctx.destination); src.start(at); playing.push(src);
}
/* What Ziggy says around the questions. The questions themselves stay plain so children can follow them. */
const TALK = {
  hello: ['I am Ziggy! Let us play, right meow!', 'That tickles my whiskers!', 'More pets, please!', 'I was napping. Okay, I am ready to play!'],
  start: ['Ears up!', 'Whiskers ready?', 'Paws ready?', 'Listen with your fluffy ears!', 'Here comes a good one!'],
  yes: ['Purrfect!', 'Pawsome!', 'Yes! High paw!', 'You are the cat\'s whiskers!', 'Yes! My tail is dancing!', 'Wow! Clever kitty!'],
  again: ['Good try! Pick another one, right meow!', 'Oops, slippery paws! Good try! Pick another one.', 'Not that one, kitty. Try again!'],
  silly: ['Ha ha! That was a silly one! Try again.', 'Hee hee! Silly kitty! Try again.', 'You are so funny! Now pick another one.'],
  joke: ['Hee hee! You got it!', 'Ha ha! That is the one!', 'Meow ha ha! Yes!'],
  told: ['Good try!', 'Oh, furballs! Good try!', 'That was a tricky one!'],
};
const jingle = notes => { if (!muted && audio()) notes.forEach((f, i) => note(f, ctx.currentTime + i * .1, .3)); };

/* ---------- Setup screen ---------- */
let setup = {
  cats: Object.keys(CATS), topics: {}, count: 5, n: 2, winner: true, sound: true,
  // Six seats are always kept, so names come back when the number goes down and up again.
  players: [1, 2, 3, 4, 5, 6].map(i => ({ name: `Player ${i}`, levels: [i === 2 ? 2 : 1] })),
};
try {
  const s = JSON.parse(localStorage.getItem(KEY));
  if (s?.players?.length === 6 && s.cats) setup = { cats: s.cats.filter(c => CATS[c]), topics: s.topics || {}, count: s.count || 5, n: s.n || 2, winner: s.winner !== false, sound: s.sound !== false, players: s.players };
} catch {}
const dealt = shuffle(Object.keys(FACES)); // one face per seat
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(setup)); } catch {} };
const active = () => setup.players.slice(0, setup.n);
const toggle = (list, v) => list.includes(v) ? list.filter(x => x !== v) : [...list, v];

/* Topics: "group/name" strings per category. An empty list means everything in that category. */
let openTopic = '';
const chosen = cat => (setup.topics[cat] || []).filter(t => { const [g, n] = t.split('/'); return TOPICS[cat]?.[g]?.[n]; });
const wanted = x => { const list = chosen(x.cat); return !list.length || list.some(t => inTopic(x, ...t.split('/'))); };
function drawTopics() {
  $('topics').innerHTML = Object.keys(TOPICS).filter(c => setup.cats.includes(c)).map(c => {
    const list = chosen(c), open = openTopic === c;
    const body = !open ? '' : `<div class="topic-body" id="topics-${c}">
      <div class="chips"><button type="button" class="chip" id="all-${c}" data-all="${c}" aria-pressed="${!list.length}">Everything</button></div>
      ${Object.entries(TOPICS[c]).map(([g, names], gi) => `<h3>${g}</h3><div class="chips" role="group" aria-label="${g}">${Object.keys(names).map((n, i) =>
        `<button type="button" class="chip" id="t-${c}-${gi}-${i}" data-in="${c}" data-topic="${esc(`${g}/${n}`)}" aria-pressed="${list.includes(`${g}/${n}`)}">${esc(n)}</button>`).join('')}</div>`).join('')}</div>`;
    return `<div><button type="button" class="topic-head" id="open-${c}" data-open="${c}" aria-expanded="${open}"><b>${CATS[c][0]}:</b><span>${esc(list.length ? [...new Set(list.map(t => t.split('/')[1]))].join(', ') : 'everything')}</span></button>${body}</div>`;
  }).join('');
}

// One choice for the voice, the tunes, and every noise. The switch here and the speaker button in the game are the same thing.
function drawSound() {
  muted = !setup.sound;
  $('sound').setAttribute('aria-checked', setup.sound);
  $('soundNote').textContent = setup.sound ? 'Ziggy reads aloud, with music and funny noises.' : 'A quiet game. A grown-up reads the questions.';
  $('mute').setAttribute('aria-pressed', muted); $('mute').setAttribute('aria-label', muted ? 'Turn sound on' : 'Turn sound off');
}
function drawSetup() {
  drawSound();
  drawTopics();
  const ready = setup.cats.length && active().every(p => p.levels.length);
  $('mixNote').textContent = ready && plan().some(t => t.extra) ? 'There are not enough questions on your topics for this many turns, so Ziggy will mix in others from the same categories and levels.' : '';
  $('cats').innerHTML = Object.entries(CATS).map(([k, [name, color, art]]) =>
    `<button type="button" class="cat" id="cat-${k}" data-cat="${k}" style="--c:${color}" aria-pressed="${setup.cats.includes(k)}"><svg viewBox="0 0 64 64" fill="none" aria-hidden="true">${art}</svg>${name}</button>`).join('');
  $('players').innerHTML = active().map((p, i) =>
    `<div class="player" style="--p:${COLORS[i]}">${face(dealt[i])}<input id="name-${i}" data-name="${i}" maxlength="14" autocomplete="off" aria-label="Name of player ${i + 1}" value="${esc(p.name)}">
    <div class="chips" role="group" aria-label="Levels for player ${i + 1}">${Object.entries(LEVELS).map(([l, n]) => `<button type="button" class="chip" id="lv-${i}-${l}" data-player="${i}" data-level="${l}" aria-pressed="${p.levels.includes(+l)}">${n}</button>`).join('')}</div></div>`).join('');
  $('howMany').innerHTML = [1, 2, 3, 4, 5, 6].map(n => `<button type="button" class="chip" id="n-${n}" data-n="${n}" aria-pressed="${setup.n === n}">${n}</button>`).join('');
  $('winner').setAttribute('aria-checked', setup.winner);
  $('winnerNote').textContent = setup.winner ? 'Stars are counted, and the most stars wins.' : 'No stars and no winner. Everybody celebrates.';
  $('counts').innerHTML = [5, 10, 15].map(n => `<button type="button" class="chip" id="count-${n}" data-count="${n}" aria-pressed="${setup.count === n}">${n}</button>`).join('');
}
$('setup').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset, id = b.id;
  if (d.open) openTopic = openTopic === d.open ? '' : d.open;
  else if (d.all) setup.topics[d.all] = [];
  else if (d.topic) setup.topics[d.in] = toggle(chosen(d.in), d.topic);
  else if (d.cat) { setup.cats = toggle(setup.cats, d.cat); if (setup.cats.includes(d.cat)) { hush(); say(CATS[d.cat][0]); } }
  else if (d.level) { const p = setup.players[d.player]; p.levels = toggle(p.levels, +d.level); }
  else if (d.n) setup.n = +d.n;
  else if (b === $('winner')) setup.winner = !setup.winner;
  else if (b === $('sound')) { setup.sound = !setup.sound; hush(); mood(''); }
  else if (d.count) setup.count = +d.count;
  else return;
  $('warn').textContent = ''; save(); drawSetup(); $(id)?.focus({ preventScroll: true });
});
$('setup').addEventListener('input', e => { const i = e.target.dataset.name; if (i) { setup.players[i].name = e.target.value; save(); } });
$('setup').addEventListener('submit', e => { e.preventDefault(); begin(); });
$('homeZiggy').addEventListener('click', async () => {
  const me = hush();
  audio(); mood('happy'); await cry('hello'); if (me !== run) return;
  await say(pick(TALK.hello), 'happy'); if (me !== run) return;
  purr();
  await wait(900); if (me === run) mood('');
});

/* ---------- Game ---------- */
let game = null;
const show = id => { for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id; scrollTo(0, 0); };

// Rotate through categories and each player's levels so that every choice gets used.
function plan() {
  const used = new Set(), turns = [];
  const lanes = active().map(p => ({ cats: shuffle(setup.cats), levels: shuffle(p.levels) }));
  for (let r = 0; r < setup.count; r++) lanes.forEach((lane, player) => {
    const level = lane.levels[r % lane.levels.length], cat = lane.cats[r % lane.cats.length];
    const from = (ok) => QUESTIONS.map((_, i) => i).filter(i => ok(QUESTIONS[i]));
    const mine = x => setup.cats.includes(x.cat) && setup.players[player].levels.includes(x.level);
    const fresh = l => l.filter(i => !used.has(i));
    const hit = x => mine(x) && wanted(x);
    // The chosen topics come first, always inside this player's levels. When they run out, the rest of the category helps.
    const pool = [fresh(from(x => hit(x) && x.cat === cat && x.level === level)), fresh(from(x => hit(x) && x.cat === cat)), fresh(from(hit)),
      fresh(from(x => mine(x) && x.cat === cat)), fresh(from(mine)), from(mine)].find(l => l.length);
    const id = pick(pool); used.add(id);
    const options = [...QUESTIONS[id].options], funny = funnyFor(QUESTIONS[id]);
    let silly = 0; // which wrong answer was swapped for a funny one; 0 means none, since 0 is the right answer
    if (funny && Math.random() < .5) {
      silly = 1 + Math.random() * (options.length - 1) | 0;
      const f = pick(funny); options[silly] = options[0].includes('|') ? f : split(f)[1];
    }
    turns.push({ player, id, options, silly, extra: !wanted(QUESTIONS[id]), order: shuffle(QUESTIONS[id].options.map((_, i) => i)) });
  });
  return turns;
}
function begin() {
  const noLevel = active().findIndex(p => !p.levels.length);
  const warn = !setup.cats.length ? 'Pick at least one thing to play.' : noLevel >= 0 ? `Pick a level for ${setup.players[noLevel].name.trim() || `Player ${noLevel + 1}`}.` : '';
  $('warn').textContent = warn;
  if (warn) { hush(); say(warn); return; }
  audio();
  const players = active().map((p, i) => ({ name: p.name.trim() || `Player ${i + 1}`, stars: 0, face: dealt[i] }));
  game = { players, winner: setup.winner, turns: plan(), at: 0, wrong: [], done: false };
  show('game'); drawTurn(); read(true);
}
const picture = pic => {
  if (!pic) return '';
  if (pic.startsWith('flag:')) return `<span class="pic"><img src="flags/${pic.slice(5)}.svg" alt=""></span>`;
  const many = [...pic.replace(/[\uFE0F\u20E3]|\u200D./gu, '')].length > 1;
  return `<span class="pic${many ? ' multi' : ''}" aria-hidden="true">${pic}</span>`;
};
const split = o => o.includes('|') ? o.split('|') : ['', o];
const turn = () => game.turns[game.at];
const current = () => ({ ...QUESTIONS[turn().id], options: turn().options || QUESTIONS[turn().id].options });

function drawScores() {
  $('scores').innerHTML = game.players.map((p, i) => `<div class="score${i === turn().player ? ' on' : ''}" style="--p:${COLORS[i]}">${face(p.face)}<b>${esc(p.name)}</b>${game.winner ? STAR + p.stars : ''}</div>`).join('');
  $('progress').firstElementChild.style.width = `${(game.at + (game.done ? 1 : 0)) / game.turns.length * 100}%`;
}
function drawTurn() {
  const t = turn(), c = current();
  drawScores();
  $('tag').innerHTML = `${face(game.players[t.player].face)}<span>${game.players.length > 1 ? `<b>${esc(game.players[t.player].name)}</b><br>` : ''}${CATS[c.cat][0]}, ${LEVELS[c.level]}</span>`;
  $('question').textContent = c.text; $('art').textContent = artOf(c);
  $('fact').textContent = game.done ? c.fact : '';
  $('next').hidden = !game.done;
  $('next').textContent = game.at + 1 < game.turns.length ? 'Next' : 'Finish';
  $('options').style.setProperty('--n', c.options.length);
  $('options').classList.toggle('answered', game.done); $('game').classList.toggle('done', game.done);
  $('options').innerHTML = t.order.map(i => {
    const [pic, label] = split(c.options[i]);
    const cls = game.done && i === 0 ? ' right' : game.wrong.includes(i) || game.done ? ' wrong' : '';
    return `<button class="opt${cls}${label.length > 15 ? ' long' : ''}" data-i="${i}"${cls ? ' disabled' : ''}>${picture(pic)}<span>${label}</span></button>`;
  }).join('');
  if (keys && !game.done) document.querySelector('.opt:not(:disabled)').focus({ preventScroll: true });
}
async function read(fresh) {
  const me = hush(), c = current(), on = () => me === run;
  if (fresh) {
    if (!keys) $('question').focus({ preventScroll: true });
    scrollTo(0, 0);
    await cry('ask'); if (!on()) return;
    if (game.players.length > 1) await say(`${game.players[turn().player].name}, your turn!`, 'talk', .15);
    if (!on()) return;
    if (game.at % 2 === 0) await say(pick(TALK.start), 'talk', .25);
    if (!on()) return;
  }
  await say(c.text); if (!on()) return;
  await cry(pictureNoise(artOf(c))); if (!on()) return;
  if (c.sound) { await tune(c.sound); if (!on()) return; }
  if (muted) return;
  let n = 0;
  for (const b of [...document.querySelectorAll('.opt:not(:disabled)')]) {
    await wait(180); if (!on()) return;
    b.classList.add('reading');
    await say(split(c.options[b.dataset.i])[1], 'talk', n++ % 2 ? .2 : 0); // up and down, like a little song
    if (!on()) return;
    if (!/^Listen|who says/.test(c.text)) await cry(+b.dataset.i && +b.dataset.i === turn().silly ? 'raspberry' : noiseOf(c.options[b.dataset.i])); // here a noise would get in the way
    b.classList.remove('reading');
    if (!on()) return;
  }
}
$('options').addEventListener('click', async e => {
  const b = e.target.closest('.opt'); if (!b || b.disabled || game.done) return;
  const me = hush(), i = +b.dataset.i, c = current(), answer = split(c.options[0])[1];
  if (i === 0) {
    const stars = Math.max(1, 3 - game.wrong.length);
    game.players[turn().player].stars += stars; game.done = true;
    drawTurn(); scrollTo(0, 0); mood('happy'); jingle([523, 659, 784, 1047]); confetti(8); $('next').focus({ preventScroll: true });
    await wait(500); if (me !== run) return;
    await cry('yay'); if (me !== run) return;
    await cry(c.cat === 'jokes' ? 'giggle' : noiseOf(c.options[0])); if (me !== run) return;
    await say(pick(c.cat === 'jokes' ? TALK.joke : TALK.yes), 'happy'); if (me !== run) return;
    await say(c.fact); if (me !== run) return;
    mood('happy'); purr(1.4);
    await wait(muted ? 1500 : 200); if (me === run) mood('');
    return;
  }
  game.wrong.push(i);
  const left = c.options.length - game.wrong.length;
  if (left > 1 && game.wrong.length < 2) {
    drawTurn(); mood('oops'); jingle([330, 262]);
    await wait(350); if (me !== run) return;
    await cry('sad'); if (me !== run) return;
    await say(pick(i === turn().silly ? TALK.silly : TALK.again), i === turn().silly ? 'happy' : 'oops');
  } else {
    game.done = true; drawTurn(); scrollTo(0, 0); mood('oops'); $('next').focus({ preventScroll: true });
    await wait(350); if (me !== run) return;
    await cry('sad'); if (me !== run) return;
    await say(`${pick(TALK.told)} The answer is ${answer}.`, 'oops'); if (me !== run) return;
    await say(c.fact);
  }
  await wait(muted ? 1200 : 200); if (me === run) mood('');
});
$('next').addEventListener('click', () => {
  hush(); mood('');
  if (game.at + 1 >= game.turns.length) return finish();
  game.at++; game.wrong = []; game.done = false; drawTurn(); read(true);
});
$('again').addEventListener('click', () => { audio(); mood(''); if (game.done) { hush(); say(current().fact); } else read(false); });

function finish(quiet) {
  game.over = true; show('end');
  const max = game.turns.length / game.players.length * 3;
  const best = Math.max(...game.players.map(p => p.stars)), top = game.players.filter(p => p.stars === best);
  const contest = game.winner && game.players.length > 1;
  const names = list => list.length < 2 ? list[0] : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`;
  const title = !contest ? 'Great game!' : top.length > 1 ? 'It is a tie!' : `${top[0].name} wins!`;
  $('endTitle').textContent = title;
  $('results').innerHTML = game.players.map((p, i) => {
    const won = contest && p.stars === best;
    return `<div class="result${won ? ' won' : ''}" style="--p:${COLORS[i]}">${won ? CROWN : ''}${face(p.face)}${esc(p.name)}${game.winner ? `<strong>${STAR}${p.stars}</strong>of ${max} stars` : `<strong>${STAR}</strong>Well played!`}</div>`;
  }).join('');
  mood('happy');
  if (quiet) return;
  $(keys ? 'replay' : 'endTitle').focus({ preventScroll: true });
  confetti(28); jingle([523, 659, 784, 1047, 784, 1047]);
  const me = run;
  wait(700).then(() => me === run && cry('hello')).then(() => { if (me === run) return say(!contest ? `Great game! Well played, ${names(game.players.map(p => p.name))}!` : top.length > 1 ? `It is a tie! ${names(top.map(p => p.name))} win together. Great game, everyone!` : `${title} Great game, everyone!`, 'happy'); }).then(() => { if (me === run) purr(2.5); });
}
function home() { hush(); game = null; mood(''); drawSetup(); show('home'); }
$('replay').addEventListener('click', () => { hush(); mood(''); begin(); });
$('change').addEventListener('click', home);
$('quit').addEventListener('click', () => { hush(); mood(''); $('sure').showModal(); });
$('stay').addEventListener('click', () => $('sure').close());
$('leave').addEventListener('click', () => { $('sure').close(); home(); });
$('mute').addEventListener('click', () => { setup.sound = !setup.sound; save(); hush(); mood(''); drawSound(); });
/* TV remote and keyboard: arrows move, OK/Enter selects, Back asks to stop, 1 to 4 answer directly. */
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], 37: [-1, 0], 39: [1, 0], 38: [0, -1], 40: [0, 1] };
const BACK = [461, 10009]; // the Back button on LG and Samsung remotes
function move([dx, dy]) {
  const root = document.querySelector('dialog[open]') || document.querySelector('.screen:not([hidden])');
  const all = [...root.querySelectorAll('button:not(:disabled),input')].filter(e => e.offsetParent || e.getClientRects().length);
  const now = document.activeElement;
  let to = null;
  if (!all.includes(now)) to = root.querySelector('#next:not([hidden]),.opt:not(:disabled),.cat,.go') || all[0];
  else {
    const mid = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r]; };
    const [x, y, me] = mid(now);
    let best = Infinity;
    for (const e of all) {
      if (e === now) continue;
      const [ex, ey, r] = mid(e);
      const ahead = dx ? (ex - x) * dx : (ey - y) * dy;
      // Going sideways stays in the same row. Going up or down may drift, but prefers what is straight ahead.
      const gap = dx ? Math.max(0, r.top - me.bottom, me.top - r.bottom) : Math.max(0, r.left - me.right, me.left - r.right);
      if (ahead < 5 || (dx && r.bottom <= me.top + 4) || (dx && r.top >= me.bottom - 4)) continue;
      const cost = ahead + gap * 2 + (dx ? 0 : Math.abs(ex - x) * .2);
      if (cost < best) { best = cost; to = e; }
    }
  }
  if (to) { to.focus({ preventScroll: true }); to.scrollIntoView({ block: 'nearest' }); }
}
const keyMode = on => { keys = on; document.body.classList.toggle('keys', on); };
addEventListener('pointerdown', () => keyMode(false), true);
addEventListener('keydown', e => {
  const dir = ARROWS[e.key] || ARROWS[e.keyCode], typing = e.target.tagName === 'INPUT';
  if (dir) {
    if (typing && dir[0]) return; // left and right move inside a name
    e.preventDefault(); keyMode(true); move(dir);
  } else if (BACK.includes(e.keyCode) || e.key === 'GoBack' || e.key === 'BrowserBack') {
    if ($('sure').open) { e.preventDefault(); $('sure').close(); }
    else if (!$('game').hidden) { e.preventDefault(); $('quit').click(); }
    else if (!$('end').hidden) { e.preventDefault(); home(); }
  } else if (!$('game').hidden && !$('sure').open && /^[1-4]$/.test(e.key)) $('options').children[e.key - 1]?.click();
});
addEventListener('pagehide', hush);

/* Add to my phone. Android Chrome can show its own install prompt. iPhone only allows it from the Share
   menu, so there the button shows the steps. Hidden on computers, inside other pages, and once installed. */
let installer = null;
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const phone = apple || /Android/.test(navigator.userAgent) && !/TV|AFT/.test(navigator.userAgent);
const installed = navigator.standalone || matchMedia('(display-mode:standalone)').matches;
$('install').hidden = !phone || installed || self !== top;
addEventListener('beforeinstallprompt', e => { if (phone) { e.preventDefault(); installer = e; } });
addEventListener('appinstalled', () => { $('install').hidden = true; });
$('install').addEventListener('click', () => {
  if (installer) { installer.prompt(); installer = null; return; }
  $('steps').innerHTML = (apple
    ? ['Tap the Share button (a square with an arrow pointing up).', 'Scroll down and tap Add to Home Screen.', 'Tap Add.']
    : ['Open the browser menu (three dots).', 'Tap Add to Home screen or Install app.', 'Tap Install or Add.']).map(s => `<li>${s}</li>`).join('');
  $('how').showModal();
});
$('gotIt').addEventListener('click', () => $('how').close());

function confetti(n) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div');
    d.className = 'confetti'; d.innerHTML = STAR;
    d.style.cssText = `left:${Math.random() * 96}%;animation-duration:${2 + Math.random() * 2}s;animation-delay:${Math.random() * .6}s`;
    d.addEventListener('animationend', () => d.remove());
    document.body.append(d);
  }
}

/* When a new version of the page loads, carry on from the same question. */
function boot(old) {
  if (old?.setup) setup = old.setup;
  drawSetup();
  if (old?.game) { game = old.game; if (game.over) finish(true); else { show('game'); drawTurn(); } }
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ setup, game }));
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
