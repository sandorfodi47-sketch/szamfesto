'use strict';
/* Kosárba vele! – hármas kirakó prototípus (1 pálya). Minden rajz saját, kódból készül. */

const COLS = 8, ROWS = 9;
// standok: kaják (a képek a kepek/kajak mappában, Sanyi ikonlapjaiból vágva), pálya, vevők
const STANDOK = {
  gyumolcs: {
    nev: 'Gyümölcsös', szin: '#d8323a',
    kaja: [['gyumolcs_alma', '#d8323a'], ['gyumolcs_korte', '#9cc43a'], ['gyumolcs_szolo', '#8a3fb0'], ['gyumolcs_banan', '#f2cf3a'], ['gyumolcs_narancs', '#f0902a']],
    mask: ['..XXXX..', '.XXXXXX.', 'XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', 'XXCXXCXX', 'XCCXXCCX', 'CCCXXCCC', '.CC..CC.'],
    lepes: 22, rendelesek: [{ allat: 'medve', t: 0, db: 18 }, { allat: 'roka', t: 4, db: 15 }, { allat: 'nyuszi', t: 2, db: 20 }]
  },
  zoldseg: {
    nev: 'Zöldséges', szin: '#4f9a3a',
    kaja: [['zoldseg_repa', '#f0802a'], ['zoldseg_paradicsom', '#d8323a'], ['zoldseg_brokkoli', '#4f9a3a'], ['zoldseg_padlizsan', '#7a3c8f'], ['zoldseg_kukorica', '#f2cf3a']],
    mask: ['XXX..XXX', 'XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', 'XXXCCXXX', 'XXCCCCXX', 'XCCCCCCX', '..CCCC..'],
    lepes: 22, rendelesek: [{ allat: 'nyuszi', t: 0, db: 18 }, { allat: 'malac', t: 4, db: 16 }, { allat: 'bagoly', t: 1, db: 16 }]
  },
  pekseg: {
    nev: 'Pékség', szin: '#c98a3e',
    kaja: [['pekseg_croissant', '#e0a040'], ['pekseg_perec', '#8a4a20'], ['pekseg_fank', '#ee7fb0'], ['pekseg_muffin', '#8a5ac0'], ['pekseg_pogacsa', '#e8c050']],
    mask: ['XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', 'CXXXXXXC', 'CCXXXXCC', 'CCXXXXCC', 'CCCXXCCC', '.CCXXCC.'],
    lepes: 23, rendelesek: [{ allat: 'medve', t: 1, db: 16 }, { allat: 'mokus', t: 0, db: 16 }, { allat: 'bagoly', t: 4, db: 16 }]
  },
  edesseg: {
    nev: 'Édességbolt', szin: '#d9579b',
    kaja: [['edesseg_fank', '#ee6fa8'], ['edesseg_csoki', '#6b3a20'], ['edesseg_zsele', '#9a40c8'], ['edesseg_cukorka', '#f2d030'], ['edesseg_fagyi', '#f0dca0']],
    mask: ['...XX...', '..XXXX..', '.XXXXXX.', 'XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', 'CXXCCXXC', 'CCXCCXCC', 'CCCCCCCC'],
    lepes: 23, rendelesek: [{ allat: 'malac', t: 0, db: 18 }, { allat: 'mokus', t: 1, db: 16 }, { allat: 'roka', t: 3, db: 16 }]
  }
};
const STAND_KULCS = (new URLSearchParams(location.search).get('stand') || 'gyumolcs');
const STAND = STANDOK[STAND_KULCS] || STANDOK.gyumolcs;
const KAJA = STAND.kaja.map(([f, szin]) => ({ f, szin }));
const KOSAR = KAJA.length;
const kep = [];
// Codex egységes grafikái (web/gui)
const GUI_FAJL = { csv: 'ikonok/csempe_vilagos', css: 'ikonok/csempe_sotet', lada1: 'ikonok/lada', lada2: 'ikonok/lada_ketszeres', kosar: 'ikonok/kosar', sodrofa: 'ikonok/sodrofa', ragyogo: 'ikonok/ragyogo' };
const gui = {};
document.documentElement.style.setProperty('--ponyva', STAND.szin);
document.title = 'Kosárba vele! – ' + STAND.nev;

const PALYA = {
  nev: STAND.nev + ', 1. pálya',
  mask: STAND.mask,
  tipusok: [0, 1, 2, 3, 4],
  lepes: STAND.lepes,
  rendelesek: STAND.rendelesek,
  csillag: [4000, 8000, 12000]
};

/* ---------- állapot ---------- */
let lyuk, lada, babu, rendel, lepes, pont, foglalt, kijelolt, tippCellak, tippIdo, segedMod, vege;
let segedDb = { bomba: 3, otlet: 3, plusz: 2 };
let haldoklo = [], reszecske = [], sugar = [];
let cs = 48, dpr = 1, sprite = [], lapok = {};
let nemitva = localStorage.getItem('ep_nemit') === '1';
const varok = [];

const $ = id => document.getElementById(id);
const cv = $('tabla'), ctx = cv.getContext('2d');
const rnd = n => Math.floor(Math.random() * n);
const kulcs = (r, c) => r * COLS + c;
const bent = (r, c) => r >= 0 && r < ROWS && c >= 0 && c < COLS && !lyuk[r][c];
const varj = ms => new Promise(f => setTimeout(f, ms));

/* ---------- hang (WebAudio, saját szintetizált hangok) ---------- */
let ac = null;
function hang(fajta, emel = 0) {
  if (nemitva) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const t = ac.currentTime;
    const hangjegy = (f, kezd, hossz, tipus = 'sine', hangero = .18) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = tipus; o.frequency.setValueAtTime(f, t + kezd);
      g.gain.setValueAtTime(0, t + kezd);
      g.gain.linearRampToValueAtTime(hangero, t + kezd + .01);
      g.gain.exponentialRampToValueAtTime(.001, t + kezd + hossz);
      o.connect(g); g.connect(ac.destination); o.start(t + kezd); o.stop(t + kezd + hossz + .02);
    };
    if (fajta === 'pukk') { const f = 520 * Math.pow(1.12, emel); hangjegy(f, 0, .12, 'triangle'); hangjegy(f * 1.5, .05, .1, 'sine', .1); }
    if (fajta === 'csere') hangjegy(330, 0, .08, 'sine', .08);
    if (fajta === 'rossz') { hangjegy(220, 0, .1, 'square', .05); hangjegy(180, .08, .12, 'square', .05); }
    if (fajta === 'lada') { hangjegy(140, 0, .15, 'triangle', .25); hangjegy(95, .04, .18, 'sine', .2); }
    if (fajta === 'kulonleges') { [660, 880, 1100].forEach((f, i) => hangjegy(f, i * .05, .15, 'triangle', .12)); }
    if (fajta === 'nyer') { [523, 659, 784, 1046].forEach((f, i) => hangjegy(f, i * .12, .3, 'triangle', .16)); }
    if (fajta === 'veszit') { [392, 330, 262].forEach((f, i) => hangjegy(f, i * .16, .3, 'sine', .14)); }
    if (fajta === 'rendeles') hangjegy(990, 0, .2, 'sine', .1);
  } catch (e) { }
}

/* ---------- rajzok: gyümölcsök ---------- */
function korvonal(g, w) { g.lineWidth = w; g.strokeStyle = 'rgba(60,30,20,.55)'; g.stroke(); }
function fenyfolt(g, x, y, rx, ry) { g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x, y, rx, ry, -.6, 0, 7); g.fill(); }
function level(g, x, y, s, rot) {
  g.save(); g.translate(x, y); g.rotate(rot);
  g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * .5, -s * .45, s, 0); g.quadraticCurveTo(s * .5, s * .45, 0, 0);
  g.fillStyle = '#4f9a3a'; g.fill(); korvonal(g, s * .06);
  g.beginPath(); g.moveTo(s * .1, 0); g.lineTo(s * .85, 0); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = s * .05; g.stroke();
  g.restore();
}
function rajzKosar(g, R) {
  // fonott kosár, színes gyümölcsökkel: egy fajtát töröl
  for (let i = 0; i < 5; i++) {
    g.beginPath(); g.arc(-R * .5 + i * R * .25, -R * .2 - (i % 2) * R * .12, R * .2, 0, 7);
    g.fillStyle = KAJA[i % KAJA.length].szin; g.fill(); korvonal(g, R * .04);
  }
  g.beginPath(); g.ellipse(0, -R * .25, R * .55, R * .6, 0, Math.PI, 0);
  g.strokeStyle = '#7e4f2f'; g.lineWidth = R * .12; g.stroke();
  g.beginPath(); g.moveTo(-R * .85, -R * .1); g.lineTo(R * .85, -R * .1); g.lineTo(R * .6, R * .8); g.lineTo(-R * .6, R * .8); g.closePath();
  let gr = g.createLinearGradient(0, -R * .1, 0, R * .8); gr.addColorStop(0, '#e0a868'); gr.addColorStop(1, '#a86a3a');
  g.fillStyle = gr; g.fill(); korvonal(g, R * .07);
  g.strokeStyle = 'rgba(90,50,25,.6)'; g.lineWidth = R * .05;
  for (let y = .15; y < .8; y += .22) { g.beginPath(); g.moveTo(-R * .82 + y * .3 * R, y * R); g.lineTo(R * .82 - y * .3 * R, y * R); g.stroke(); }
  for (let x = -.5; x <= .5; x += .25) { g.beginPath(); g.moveTo(x * R * 1.3, -R * .1); g.lineTo(x * R, R * .8); g.stroke(); }
}
function rajzLada(g, x, y, s, hp) {
  const p = s * .06;
  g.save(); g.translate(x + p, y + p); const w = s - 2 * p;
  g.fillStyle = '#b07a4c'; g.strokeStyle = '#6e4325'; g.lineWidth = s * .05;
  rr(g, 0, 0, w, w, s * .1); g.fill(); g.stroke();
  g.fillStyle = '#c99466';
  for (let i = 0; i < 3; i++) { rr(g, w * .14, w * (.14 + i * .25), w * .72, w * .2, s * .03); g.fill(); }
  g.strokeStyle = 'rgba(80,45,20,.5)'; g.lineWidth = s * .03;
  g.beginPath(); g.moveTo(w * .14, w * .14); g.lineTo(w * .86, w * .86); g.stroke();
  if (hp > 1) { g.fillStyle = '#6e4325'; [[.12, .12], [.88, .12], [.12, .88], [.88, .88]].forEach(([a, b]) => { g.beginPath(); g.arc(w * a, w * b, s * .04, 0, 7); g.fill(); }); }
  g.restore();
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

/* ---------- rajzok: állatok ---------- */
function rajzAllat(g, fajta, boldog) {
  // 100×100 egységben
  g.lineJoin = 'round'; g.lineCap = 'round';
  const ki = (lw = 2.5) => { g.lineWidth = lw; g.strokeStyle = '#3b2a20'; g.stroke(); };
  const kor = (x, y, r, f) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); };
  const szem = (x, y) => {
    if (boldog) { g.beginPath(); g.arc(x, y + 2, 5, Math.PI * 1.1, Math.PI * 1.9); ki(3); }
    else { kor(x, y, 4.6, '#2b1d16'); kor(x - 1.4, y - 1.6, 1.6, '#fff'); }
  };
  const pir = (x, y) => { g.beginPath(); g.ellipse(x, y, 6, 3.5, 0, 0, 7); g.fillStyle = 'rgba(240,120,120,.55)'; g.fill(); };
  if (fajta === 'medve') {
    for (const x of [24, 76]) { g.beginPath(); g.arc(x, 28, 14, 0, 7); g.fillStyle = '#8a5a3b'; g.fill(); ki(); kor(x, 28, 7, '#d9a77a'); }
    g.beginPath(); g.arc(50, 58, 36, 0, 7); g.fillStyle = '#9b6844'; g.fill(); ki();
    g.beginPath(); g.ellipse(50, 72, 17, 13, 0, 0, 7); g.fillStyle = '#e6c09a'; g.fill(); ki(2);
    g.beginPath(); g.ellipse(50, 66, 6, 4.5, 0, 0, 7); g.fillStyle = '#3b2a20'; g.fill();
    g.beginPath(); g.moveTo(50, 70); g.lineTo(50, 75); g.moveTo(43, 76); g.quadraticCurveTo(50, boldog ? 84 : 80, 57, 76); ki(2.2);
    szem(37, 52); szem(63, 52); pir(29, 66); pir(71, 66);
  } else if (fajta === 'roka') {
    for (const s of [-1, 1]) {
      g.beginPath(); g.moveTo(50 + s * 14, 30); g.lineTo(50 + s * 34, 4); g.lineTo(50 + s * 40, 40); g.closePath();
      g.fillStyle = '#e8792c'; g.fill(); ki();
      g.beginPath(); g.moveTo(50 + s * 22, 30); g.lineTo(50 + s * 33, 12); g.lineTo(50 + s * 36, 34); g.closePath(); g.fillStyle = '#3b2a20'; g.fill();
    }
    g.beginPath(); g.moveTo(50, 92); g.bezierCurveTo(14, 88, 8, 50, 20, 36); g.bezierCurveTo(32, 22, 68, 22, 80, 36); g.bezierCurveTo(92, 50, 86, 88, 50, 92);
    g.fillStyle = '#f08a38'; g.fill(); ki();
    g.beginPath(); g.moveTo(50, 92); g.bezierCurveTo(30, 90, 16, 74, 18, 60); g.quadraticCurveTo(34, 70, 50, 70); g.quadraticCurveTo(66, 70, 82, 60); g.bezierCurveTo(84, 74, 70, 90, 50, 92);
    g.fillStyle = '#fff6ea'; g.fill(); ki(2);
    g.beginPath(); g.ellipse(50, 74, 5.5, 4, 0, 0, 7); g.fillStyle = '#3b2a20'; g.fill();
    g.beginPath(); g.moveTo(44, 81); g.quadraticCurveTo(50, boldog ? 88 : 84, 56, 81); ki(2);
    szem(36, 54); szem(64, 54); pir(27, 66); pir(73, 66);
  } else if (fajta === 'nyuszi') {
    for (const s of [-1, 1]) {
      g.beginPath(); g.ellipse(50 + s * 14, 24, 9, 24, s * .15, 0, 7); g.fillStyle = '#f4f0ea'; g.fill(); ki();
      g.beginPath(); g.ellipse(50 + s * 14, 26, 4.5, 16, s * .15, 0, 7); g.fillStyle = '#f5b3bf'; g.fill();
    }
    g.beginPath(); g.ellipse(50, 64, 34, 30, 0, 0, 7); g.fillStyle = '#f4f0ea'; g.fill(); ki();
    szem(38, 60); szem(62, 60); pir(29, 72); pir(71, 72);
    g.beginPath(); g.moveTo(46, 70); g.lineTo(54, 70); g.lineTo(50, 75); g.closePath(); g.fillStyle = '#ee8a9c'; g.fill();
    g.beginPath(); g.moveTo(50, 75); g.lineTo(50, 79); g.moveTo(43, 80); g.quadraticCurveTo(50, boldog ? 87 : 83, 57, 80); ki(2);
    g.fillStyle = '#fff'; g.fillRect(47, 80, 6, 5); g.strokeStyle = '#3b2a20'; g.lineWidth = 1.2; g.strokeRect(47, 80, 6, 5);
  } else if (fajta === 'malac') {
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(50 + s * 14, 30); g.lineTo(50 + s * 34, 12); g.lineTo(50 + s * 36, 40); g.closePath(); g.fillStyle = '#f29cae'; g.fill(); ki(); }
    g.beginPath(); g.arc(50, 58, 34, 0, 7); g.fillStyle = '#f6b8c4'; g.fill(); ki();
    g.beginPath(); g.ellipse(50, 70, 14, 10, 0, 0, 7); g.fillStyle = '#ee8fa4'; g.fill(); ki(2);
    kor(45, 70, 2.6, '#8a3a4a'); kor(55, 70, 2.6, '#8a3a4a');
    szem(37, 52); szem(63, 52); pir(26, 64); pir(74, 64);
    g.beginPath(); g.moveTo(44, 83); g.quadraticCurveTo(50, boldog ? 90 : 86, 56, 83); ki(2);
  } else if (fajta === 'bagoly') {
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(50 + s * 18, 26); g.lineTo(50 + s * 30, 6); g.lineTo(50 + s * 34, 30); g.closePath(); g.fillStyle = '#8a6040'; g.fill(); ki(); }
    g.beginPath(); g.ellipse(50, 58, 36, 34, 0, 0, 7); g.fillStyle = '#9c6e48'; g.fill(); ki();
    g.beginPath(); g.ellipse(50, 74, 20, 16, 0, 0, 7); g.fillStyle = '#e8cfa6'; g.fill();
    for (const x of [36, 64]) { kor(x, 50, 13, '#fff7e8'); g.beginPath(); g.arc(x, 50, 13, 0, 7); ki(2); }
    if (boldog) { szem(36, 50); szem(64, 50); } else { kor(36, 51, 6, '#2b1d16'); kor(64, 51, 6, '#2b1d16'); kor(34, 49, 2, '#fff'); kor(62, 49, 2, '#fff'); }
    g.beginPath(); g.moveTo(45, 62); g.lineTo(55, 62); g.lineTo(50, 71); g.closePath(); g.fillStyle = '#f0a030'; g.fill(); ki(1.6);
  } else if (fajta === 'mokus') {
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(50 + s * 14, 30); g.lineTo(50 + s * 28, 4); g.lineTo(50 + s * 36, 34); g.closePath(); g.fillStyle = '#c0703a'; g.fill(); ki(); g.beginPath(); g.moveTo(50 + s * 28, 4); g.lineTo(50 + s * 24, -2); g.lineTo(50 + s * 32, 0); g.closePath(); g.fillStyle = '#7a4020'; g.fill(); }
    g.beginPath(); g.ellipse(50, 60, 35, 32, 0, 0, 7); g.fillStyle = '#cf7d42'; g.fill(); ki();
    g.beginPath(); g.ellipse(50, 74, 19, 14, 0, 0, 7); g.fillStyle = '#f6e2c4'; g.fill(); ki(2);
    g.beginPath(); g.ellipse(50, 66, 5, 3.8, 0, 0, 7); g.fillStyle = '#3b2a20'; g.fill();
    g.fillStyle = '#fff'; g.fillRect(46, 76, 8, 7); g.strokeStyle = '#3b2a20'; g.lineWidth = 1.2; g.strokeRect(46, 76, 8, 7); g.beginPath(); g.moveTo(50, 76); g.lineTo(50, 83); g.stroke();
    g.beginPath(); g.moveTo(42, 72); g.quadraticCurveTo(50, boldog ? 80 : 77, 58, 72); ki(2);
    szem(37, 54); szem(63, 54); pir(26, 66); pir(74, 66);
  }
}

/* ---------- segéd ikonok ---------- */
function rajzIkonok() {
  const kepek = { s_bomba: g => { // méhkas
      g.translate(44, 48);
      g.beginPath(); g.moveTo(-26, 24); g.bezierCurveTo(-30, -10, -18, -32, 0, -32); g.bezierCurveTo(18, -32, 30, -10, 26, 24); g.closePath();
      g.fillStyle = '#f2b630'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#7a4c12'; g.stroke();
      g.strokeStyle = '#b97a1a'; for (const y of [-18, -6, 6, 16]) { g.beginPath(); g.moveTo(-26, y); g.lineTo(26, y); g.stroke(); }
      g.beginPath(); g.arc(0, 10, 7, Math.PI, 0); g.lineTo(7, 16); g.lineTo(-7, 16); g.fillStyle = '#4a2d10'; g.fill();
    },
    s_otlet: g => { // izzó
      g.translate(44, 40);
      g.beginPath(); g.arc(0, 0, 22, Math.PI * .8, Math.PI * .2); g.lineTo(9, 22); g.lineTo(-9, 22); g.closePath();
      g.fillStyle = '#ffe36b'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#a07a10'; g.stroke();
      g.fillStyle = '#8b9aa0'; g.fillRect(-10, 23, 20, 12); g.strokeRect(-10, 23, 20, 12);
      g.beginPath(); g.moveTo(-6, 8); g.lineTo(-2, -4); g.lineTo(2, 4); g.lineTo(6, -6); g.strokeStyle = '#d98a10'; g.stroke();
    },
    s_plusz: g => {
      g.fillStyle = '#225c55'; g.font = 'bold 40px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('+5', 44, 46);
    } };
  for (const id in kepek) { const g = $(id).querySelector('canvas').getContext('2d'); g.clearRect(0, 0, 88, 88); g.save(); kepek[id](g); g.restore(); }
}

/* ---------- méretezés, sprite-ok ---------- */
function meretez() {
  dpr = Math.min(window.devicePixelRatio || 1, 3);
  const hely = $('tablahely');
  const w = Math.min(window.innerWidth, 480) - 12;
  const h = hely.clientHeight - 8;
  cs = Math.max(24, Math.floor(Math.min(w / COLS, h / ROWS)));
  cv.style.width = cs * COLS + 'px'; cv.style.height = cs * ROWS + 'px';
  cv.width = cs * COLS * dpr; cv.height = cs * ROWS * dpr;
  sprite = [];
  const S = Math.ceil(cs * dpr);
  for (let t = 0; t < KAJA.length; t++) {
    const o = document.createElement('canvas'); o.width = o.height = S;
    o.getContext('2d').drawImage(kep[t], 0, 0, S, S); sprite.push(o);
  }
  const o = document.createElement('canvas'); o.width = o.height = S;
  const g = o.getContext('2d'); if (gui.kosar && gui.kosar.naturalWidth) g.drawImage(gui.kosar, 0, 0, S, S); else { g.translate(S / 2, S / 2); rajzKosar(g, S * .4); } sprite.push(o); // utolsó = kosár
  // csempék és ládák előre kicsinyítve
  lapok = {};
  for (const k of ['csv', 'css', 'lada1', 'lada2']) { const q = document.createElement('canvas'); q.width = q.height = S; if (gui[k] && gui[k].naturalWidth) q.getContext('2d').drawImage(gui[k], 0, 0, S, S); lapok[k] = q; }
}

/* ---------- pálya felépítése ---------- */
function ujBabu(t, sp = null) { return { t, sp, x: 0, y: 0, s: 1, v: 0 }; }
function veletlenTipus() { return PALYA.tipusok[rnd(PALYA.tipusok.length)]; }
function indit() {
  lyuk = []; lada = []; babu = [];
  for (let r = 0; r < ROWS; r++) {
    lyuk.push([]); lada.push([]); babu.push([]);
    for (let c = 0; c < COLS; c++) {
      const ch = PALYA.mask[r][c];
      lyuk[r].push(ch === '.'); lada[r].push(ch === 'C' ? 1 : 0); babu[r].push(null);
    }
  }
  do {
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      if (lyuk[r][c] || lada[r][c]) { babu[r][c] = null; continue; }
      let t;
      do { t = veletlenTipus(); } while (
        (c >= 2 && babu[r][c - 1] && babu[r][c - 2] && babu[r][c - 1].t === t && babu[r][c - 2].t === t) ||
        (r >= 2 && babu[r - 1][c] && babu[r - 2][c] && babu[r - 1][c].t === t && babu[r - 2][c].t === t));
      const p = ujBabu(t); p.x = c; p.y = r - ROWS - 1 + (ROWS - r) * .15; babu[r][c] = p;
    }
  } while (!keresLepes());
  rendel = PALYA.rendelesek.map(o => ({ ...o, maradt: o.db }));
  lepes = PALYA.lepes; pont = 0; foglalt = false; kijelolt = null; tippCellak = null; segedMod = null; vege = false;
  segedDb = { bomba: 3, otlet: 3, plusz: 2 };
  haldoklo = []; reszecske = []; sugar = [];
  epitVevok(); frissitHud(); frissitSeged();
}

function epitVevok() {
  const hely = $('vevok'); hely.innerHTML = '';
  rendel.forEach((o, i) => {
    const d = document.createElement('div'); d.className = 'vevo';
    d.innerHTML = `<div class="buborek" id="bub${i}"><canvas width="60" height="60"></canvas><span>${o.maradt}</span></div><img class="allat" src="gui/allatok/${o.allat}_var.png" alt="">`;
    hely.appendChild(d);
    const g = d.querySelector('.buborek canvas').getContext('2d'); g.drawImage(kep[o.t], 2, 2, 56, 56);
  });
}
function frissitVevo(i) {
  const o = rendel[i], b = $('bub' + i);
  b.querySelector('span').textContent = o.maradt > 0 ? o.maradt : '✓';
  b.classList.toggle('kesz', o.maradt <= 0);
  if (o.maradt <= 0) {
    b.parentNode.querySelector('.allat').src = 'gui/allatok/' + o.allat + '_boldog.png';
  }
  b.classList.add('ugrik'); setTimeout(() => b.classList.remove('ugrik'), 150);
}
function frissitHud() {
  $('lepes').textContent = lepes;
  $('pontszam').textContent = pont.toLocaleString('hu-HU');
  const max = PALYA.csillag[2];
  $('savtolt').style.width = Math.min(100, pont / max * 100) + '%';
  const sav = $('sav');
  if (!sav.querySelector('.csill')) PALYA.csillag.forEach((p, i) => { const s = document.createElement('div'); s.className = 'csill'; s.textContent = '★'; s.style.left = Math.min(96, p / max * 100) + '%'; sav.appendChild(s); });
  sav.querySelectorAll('.csill').forEach((s, i) => s.classList.toggle('be', pont >= PALYA.csillag[i]));
}
function frissitSeged() {
  for (const [id, k] of [['s_bomba', 'bomba'], ['s_otlet', 'otlet'], ['s_plusz', 'plusz']]) {
    const b = $(id); b.querySelector('i').textContent = segedDb[k]; b.disabled = segedDb[k] <= 0;
    b.classList.toggle('aktiv', segedMod === k);
  }
}

/* ---------- egyezések ---------- */
function tipusAt(r, c) { const p = bent(r, c) && babu[r][c]; return p && p.t >= 0 ? p.t : -9; }
function keresEgyezes() {
  const futasok = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS;) {
    const t = tipusAt(r, c); let e = c + 1;
    while (t >= 0 && tipusAt(r, e) === t) e++;
    if (t >= 0 && e - c >= 3) { const cells = []; for (let k = c; k < e; k++) cells.push([r, k]); futasok.push({ cells, vizsz: true }); }
    c = e;
  }
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS;) {
    const t = tipusAt(r, c); let e = r + 1;
    while (t >= 0 && tipusAt(e, c) === t) e++;
    if (t >= 0 && e - r >= 3) { const cells = []; for (let k = r; k < e; k++) cells.push([k, c]); futasok.push({ cells, vizsz: false }); }
    r = e;
  }
  // összefüggő futások csoportba (L, T alak)
  const csop = [];
  const hova = new Map();
  for (const f of futasok) {
    let cel = null;
    for (const [r, c] of f.cells) if (hova.has(kulcs(r, c))) { cel = hova.get(kulcs(r, c)); break; }
    if (!cel) { cel = { futasok: [], cellak: new Map(), t: tipusAt(f.cells[0][0], f.cells[0][1]) }; csop.push(cel); }
    cel.futasok.push(f);
    for (const [r, c] of f.cells) { cel.cellak.set(kulcs(r, c), [r, c]); hova.set(kulcs(r, c), cel); }
  }
  return csop;
}
function egyezesItt(r, c) {
  const t = tipusAt(r, c); if (t < 0) return false;
  let h = 1; for (let k = c - 1; tipusAt(r, k) === t; k--) h++; for (let k = c + 1; tipusAt(r, k) === t; k++) h++;
  if (h >= 3) return true;
  let v = 1; for (let k = r - 1; tipusAt(k, c) === t; k--) v++; for (let k = r + 1; tipusAt(k, c) === t; k++) v++;
  return v >= 3;
}
function cserelheto(r, c) { return bent(r, c) && !lada[r][c] && babu[r][c]; }
function keresLepes() {
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (!cserelheto(r, c)) continue;
    for (const [dr, dc] of [[0, 1], [1, 0]]) {
      const r2 = r + dr, c2 = c + dc; if (!cserelheto(r2, c2)) continue;
      const a = babu[r][c], b = babu[r2][c2];
      if (a.sp === 'k' || b.sp === 'k' || (a.sp && b.sp)) return [[r, c], [r2, c2]];
      babu[r][c] = b; babu[r2][c2] = a;
      const jo = egyezesItt(r, c) || egyezesItt(r2, c2);
      babu[r][c] = a; babu[r2][c2] = b;
      if (jo) return [[r, c], [r2, c2]];
    }
  }
  return null;
}

/* ---------- törlés, különleges hatások ---------- */
let kombo = 1;
function hatasCellak(r, c, p) {
  const out = [];
  if (p.sp === 'h') { for (let k = 0; k < COLS; k++) out.push([r, k]); sugar.push({ r, c, irany: 'h', ido: 0 }); }
  if (p.sp === 'v') { for (let k = 0; k < ROWS; k++) out.push([k, c]); sugar.push({ r, c, irany: 'v', ido: 0 }); }
  if (p.sp === 'b') { for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) out.push([r + dr, c + dc]); robbanas(r, c, 1.6); }
  if (p.sp === 'k') { // eltalált kosár: a leggyakoribb fajtát viszi
    const db = {}; let best = -1;
    for (let rr = 0; rr < ROWS; rr++) for (let cc = 0; cc < COLS; cc++) { const q = bent(rr, cc) && babu[rr][cc]; if (q && q.t >= 0) { db[q.t] = (db[q.t] || 0) + 1; if (best < 0 || db[q.t] > db[best]) best = q.t; } }
    for (let rr = 0; rr < ROWS; rr++) for (let cc = 0; cc < COLS; cc++) { const q = bent(rr, cc) && babu[rr][cc]; if (q && q.t === best) out.push([rr, cc]); }
  }
  return out;
}
function robbanas(r, c, erosseg) { for (let i = 0; i < 14; i++) { const a = Math.random() * 7, v = (1 + Math.random() * 3) * erosseg; reszecske.push({ x: c + .5, y: r + .5, vx: Math.cos(a) * v, vy: Math.sin(a) * v, el: .6, szin: '#ffd65a', m: .12 }); } }

async function torol(kezdo, opts = {}) {
  const sor = kezdo.slice(), kesz = new Set(), ladak = new Set();
  const egyezes = opts.egyezes || [];
  while (sor.length) {
    const [r, c] = sor.pop(); if (!bent(r, c)) continue;
    const k = kulcs(r, c); if (kesz.has(k)) continue; kesz.add(k);
    if (lada[r][c]) { ladak.add(k); continue; }
    const p = babu[r][c]; if (!p) continue;
    if (p.sp && !p.uj) { hang('kulonleges'); sor.push(...hatasCellak(r, c, p)); }
  }
  for (const [r, c] of egyezes) for (const [dr, dc] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) if (bent(r + dr, c + dc) && lada[r + dr][c + dc]) ladak.add(kulcs(r + dr, c + dc));
  let repul = 0;
  for (const k of kesz) {
    const r = Math.floor(k / COLS), c = k % COLS, p = babu[r][c];
    if (!p || lada[r][c]) continue;
    if (p.uj) { delete p.uj; continue; }
    babu[r][c] = null; haldoklo.push(p);
    pont += (p.sp ? 120 : 60) * kombo;
    if (p.t >= 0) {
      for (let i = 0; i < 5; i++) { const a = Math.random() * 7, v = 1 + Math.random() * 2.5; reszecske.push({ x: c + .5, y: r + .5, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, el: .5, szin: KAJA[p.t].szin, m: .09 }); }
      const oi = rendel.findIndex(o => o.t === p.t && o.maradt > 0);
      if (oi >= 0) { rendel[oi].maradt--; repit(r, c, p.t, oi, repul++ * 40); }
    }
  }
  for (const k of ladak) {
    const r = Math.floor(k / COLS), c = k % COLS;
    if (lada[r][c] > 0) {
      lada[r][c]--; pont += 100;
      for (let i = 0; i < 8; i++) { const a = Math.random() * 7, v = 1 + Math.random() * 2; reszecske.push({ x: c + .5, y: r + .5, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, el: .7, szin: '#b07a4c', m: .11, negyzet: true }); }
    }
  }
  if (ladak.size) hang('lada');
  hang('pukk', kombo - 1);
  frissitHud();
  await rendez();
}
function repit(r, c, t, oi, kesl) {
  const b = $('bub' + oi), cel = b.getBoundingClientRect(), tr = cv.getBoundingClientRect();
  const img = document.createElement('img'); img.className = 'repulo'; img.src = kep[t].src;
  const x0 = tr.left + (c + .5) * cs - 17, y0 = tr.top + (r + .5) * cs - 17;
  img.style.left = x0 + 'px'; img.style.top = y0 + 'px';
  document.body.appendChild(img);
  setTimeout(() => {
    img.style.transform = `translate(${cel.left + 4 - x0}px,${cel.top + 2 - y0}px) scale(.8)`;
    setTimeout(() => { img.remove(); frissitVevo(oi); if (rendel[oi].maradt <= 0) hang('rendeles'); }, 560);
  }, 20 + kesl);
}

/* ---------- gravitáció és utántöltés ---------- */
function gravitacio() {
  for (let c = 0; c < COLS; c++) {
    let r = 0; let nyitott = true; // a legfelső szakasz felülről töltődik
    while (r < ROWS) {
      if (lyuk[r][c] || lada[r][c]) { if (lada[r][c]) nyitott = false; r++; continue; }
      const a = r; while (r < ROWS && !lyuk[r][c] && !lada[r][c]) r++;
      const b = r - 1;
      const elemek = []; for (let k = b; k >= a; k--) if (babu[k][c]) elemek.push(babu[k][c]);
      let w = b;
      for (const p of elemek) { babu[w][c] = p; w--; }
      let uj = 0;
      while (w >= a) {
        if (nyitott) { const p = ujBabu(veletlenTipus()); p.x = c; p.y = a - 1 - uj; uj++; babu[w][c] = p; }
        else babu[w][c] = null;
        w--;
      }
      nyitott = false;
    }
  }
}

/* ---------- lépés feldolgozása ---------- */
async function kaszkad(cserelt) {
  kombo = 1;
  while (true) {
    const csop = keresEgyezes();
    if (!csop.length) break;
    const torlendo = [], egyezes = [];
    for (const g of csop) {
      const cellak = [...g.cellak.values()];
      torlendo.push(...cellak); egyezes.push(...cellak);
      const hosszu = Math.max(...g.futasok.map(f => f.cells.length));
      const vanV = g.futasok.some(f => f.vizsz), vanF = g.futasok.some(f => !f.vizsz);
      let sp = null;
      if (hosszu >= 5) sp = 'k'; else if (vanV && vanF) sp = 'b'; else if (hosszu === 4) sp = g.futasok[0].vizsz ? 'v' : 'h';
      if (!sp) continue;
      let hely = (cserelt || []).find(([r, c]) => g.cellak.has(kulcs(r, c)));
      if (!hely) {
        if (sp === 'b') { const db = new Map(); for (const f of g.futasok) for (const [r, c] of f.cells) db.set(kulcs(r, c), (db.get(kulcs(r, c)) || 0) + 1); for (const [k, n] of db) if (n > 1) hely = g.cellak.get(k); }
        if (!hely) { const f = g.futasok.reduce((a, b) => a.cells.length >= b.cells.length ? a : b); hely = f.cells[Math.floor(f.cells.length / 2)]; }
      }
      const [r, c] = hely;
      // a régi bábu törlődik (számít a rendelésbe), helyére jön a különleges
      const regi = babu[r][c];
      const uj = ujBabu(sp === 'k' ? -1 : g.t, sp); uj.x = c; uj.y = r; uj.uj = true; uj.s = .2;
      if (regi) {
        if (regi.sp) torlendo.push(...hatasCellak(r, c, regi));
        babu[r][c] = null; haldoklo.push(regi); pont += 60 * kombo;
        if (regi.t >= 0) { const oi = rendel.findIndex(o => o.t === regi.t && o.maradt > 0); if (oi >= 0) { rendel[oi].maradt--; repit(r, c, regi.t, oi, 0); } }
      }
      babu[r][c] = uj; hang('kulonleges');
    }
    await torol(torlendo, { egyezes });
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (babu[r][c]) delete babu[r][c].uj;
    await varj(60);
    gravitacio(); await rendez();
    kombo++; cserelt = null;
  }
  if (!keresLepes()) await kever();
}
async function kever() {
  mutatTipp('Nincs több lépés – megkeverem!');
  let probak = 0;
  do {
    const lista = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (babu[r][c] && !babu[r][c].sp) lista.push(babu[r][c]);
    for (const p of lista) p.t = veletlenTipus();
    probak++;
  } while ((keresEgyezes().length || !keresLepes()) && probak < 200);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (babu[r][c]) babu[r][c].s = .3;
  await varj(400);
}
async function csere(a, b) {
  if (foglalt || vege) return;
  foglalt = true; kijelolt = null; tippCellak = null; tippIdo = performance.now();
  const [r1, c1] = a, [r2, c2] = b;
  const pa = babu[r1][c1], pb = babu[r2][c2];
  babu[r1][c1] = pb; babu[r2][c2] = pa; hang('csere');
  await rendez();
  if (pa.sp === 'k' || pb.sp === 'k') {
    lepes--; frissitHud();
    let cellak = [[r1, c1], [r2, c2]];
    if (pa.sp === 'k' && pb.sp === 'k') { for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) cellak.push([r, c]); }
    else {
      const masik = pa.sp === 'k' ? pb : pa, kos = pa.sp === 'k' ? pa : pb;
      kos.uj = true; // ne a saját hatása fusson
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const q = bent(r, c) && babu[r][c]; if (q && q.t === masik.t) cellak.push([r, c]); }
      await torol(cellak); delete kos.uj;
      const [kr, kc] = pa.sp === 'k' ? [r2, c2] : [r1, c1];
      if (babu[kr][kc] === kos) { babu[kr][kc] = null; haldoklo.push(kos); }
      cellak = [];
    }
    if (cellak.length) await torol(cellak);
    gravitacio(); await rendez();
    await kaszkad(null);
  } else if (pa.sp && pb.sp) {
    lepes--; frissitHud();
    await torol([[r1, c1], [r2, c2]]);
    gravitacio(); await rendez();
    await kaszkad(null);
  } else if (keresEgyezes().length) {
    lepes--; frissitHud();
    await kaszkad([a, b]);
  } else {
    hang('rossz');
    babu[r1][c1] = pa; babu[r2][c2] = pb;
    await rendez();
  }
  foglalt = false;
  ellenoriz();
}
function ellenoriz() {
  if (vege) return;
  if (rendel.every(o => o.maradt <= 0)) {
    vege = true;
    setTimeout(async () => {
      // megmaradt lépések jutalompontja
      const maradek = lepes;
      for (let i = 0; i < maradek; i++) { lepes--; pont += 300; frissitHud(); hang('pukk', i % 8); await varj(90); }
      hang('nyer'); ablakVege(true);
    }, 700);
  } else if (lepes <= 0) {
    vege = true; setTimeout(() => { hang('veszit'); ablakVege(false); }, 700);
  }
}

/* ---------- animáció ---------- */
function rendez() { return new Promise(f => varok.push(f)); }
function nyugszik() {
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const p = babu[r][c]; if (p && (p.x !== c || p.y !== r || p.s < 1)) return false; }
  return haldoklo.length === 0;
}
let elozo = performance.now();
function kocka(most) {
  const dt = Math.min(.05, (most - elozo) / 1000); elozo = most;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const p = babu[r][c]; if (!p) continue;
    if (p.x !== c) { const d = c - p.x, l = 9 * dt; p.x = Math.abs(d) <= l ? c : p.x + Math.sign(d) * l; }
    if (p.y !== r) {
      const d = r - p.y;
      if (d > 0) { p.v = Math.min(p.v + 60 * dt, 18); const l = Math.max(p.v, 4) * dt; if (d <= l) { p.y = r; p.v = 0; } else p.y += l; }
      else { const l = 9 * dt; p.y = Math.abs(d) <= l ? r : p.y - l; }
    }
    if (p.s < 1) p.s = Math.min(1, p.s + 4 * dt);
  }
  for (const p of haldoklo) p.s -= 5 * dt;
  haldoklo = haldoklo.filter(p => p.s > 0);
  for (const q of reszecske) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 6 * dt; q.el -= dt; }
  reszecske = reszecske.filter(q => q.el > 0);
  for (const s of sugar) s.ido += dt;
  sugar = sugar.filter(s => s.ido < .35);
  if (varok.length && nyugszik()) varok.splice(0).forEach(f => f());
  if (!foglalt && !vege && !tippCellak && most - tippIdo > 7000) { const l = keresLepes(); if (l) tippCellak = l; }
  rajzol(most);
}
function hurok(most) { kocka(most); requestAnimationFrame(hurok); }
function rajzol(most) {
  const g = ctx; g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, cv.width, cv.height);
  // háttér-csempék
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (lyuk[r][c]) continue;
    const lap = lapok[(r + c) % 2 ? 'csv' : 'css'];
    if (lap && gui.csv && gui.csv.naturalWidth) g.drawImage(lap, c * cs, r * cs, cs, cs);
    else { g.fillStyle = (r + c) % 2 ? '#b9d98f' : '#a9cf7e'; rr(g, c * cs + 1, r * cs + 1, cs - 2, cs - 2, cs * .14); g.fill(); }
  }
  // kijelölés, tipp
  if (kijelolt) { g.strokeStyle = '#fff'; g.lineWidth = 3; rr(g, kijelolt[1] * cs + 3, kijelolt[0] * cs + 3, cs - 6, cs - 6, cs * .14); g.stroke(); }
  const pulz = tippCellak ? .5 + .5 * Math.sin(most / 160) : 0;
  // bábuk
  const S = cs * .92;
  const rajzBabu = (p, cx, cy, sk) => {
    const meret = S * sk; if (!(meret > 0)) return;
    if (p.sp === 'b' && gui.ragyogo) { // ragyogó csillag a kaja mögött, lüktet
      const m2 = meret * (1.08 + .06 * Math.sin(most / 140));
      g.save(); g.translate(cx, cy); g.rotate(most / 2400); g.drawImage(gui.ragyogo, -m2 / 2, -m2 / 2, m2, m2); g.restore();
    }
    const kicsi = p.sp === 'b' ? .72 : 1;
    g.drawImage(sprite[p.t >= 0 ? p.t : KOSAR], cx - meret * kicsi / 2, cy - meret * kicsi / 2, meret * kicsi, meret * kicsi);
    if ((p.sp === 'h' || p.sp === 'v') && gui.sodrofa) { // sodrófa a kaja előtt: vízszintes vagy függőleges
      g.save(); g.translate(cx, cy); g.rotate(Math.PI / 4 + (p.sp === 'v' ? Math.PI / 2 : 0));
      const m2 = meret * 1.05; g.drawImage(gui.sodrofa, -m2 / 2, -m2 / 2, m2, m2); g.restore();
    }
  };
  for (let c = 0; c < COLS; c++) {
    let teto = 0; while (teto < ROWS && lyuk[teto][c]) teto++;
    g.save(); g.beginPath(); g.rect(c * cs - cs, teto * cs, cs * 3, ROWS * cs); g.clip();
    for (let r = 0; r < ROWS; r++) {
      const p = babu[r][c]; if (!p) continue;
      let sk = p.s;
      if (tippCellak && tippCellak.some(([a, b]) => a === r && b === c)) sk *= 1 + .1 * pulz;
      rajzBabu(p, (p.x + .5) * cs, (p.y + .5) * cs, sk);
    }
    g.restore();
  }
  for (const p of haldoklo) { g.globalAlpha = Math.max(0, p.s); rajzBabu(p, (p.x + .5) * cs, (p.y + .5) * cs, 1 + (1 - p.s) * .4); g.globalAlpha = 1; }
  // ládák
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (lada[r][c]) { const l = lapok[lada[r][c] > 1 ? 'lada2' : 'lada1']; if (gui.lada1 && gui.lada1.naturalWidth) g.drawImage(l, c * cs + cs * .02, r * cs + cs * .02, cs * .96, cs * .96); else rajzLada(g, c * cs, r * cs, cs, lada[r][c]); }
  // csíkos sugarak
  for (const s of sugar) {
    g.fillStyle = `rgba(255,250,210,${.8 * (1 - s.ido / .35)})`;
    if (s.irany === 'h') g.fillRect(0, (s.r + .3) * cs, COLS * cs, cs * .4); else g.fillRect((s.c + .3) * cs, 0, cs * .4, ROWS * cs);
  }
  for (const q of reszecske) {
    g.globalAlpha = Math.max(0, Math.min(1, q.el * 2)); g.fillStyle = q.szin;
    if (q.negyzet) g.fillRect(q.x * cs - q.m * cs / 2, q.y * cs - q.m * cs / 2, q.m * cs, q.m * cs * .6);
    else { g.beginPath(); g.arc(q.x * cs, q.y * cs, q.m * cs * .5, 0, 7); g.fill(); }
  }
  g.globalAlpha = 1;
}

/* ---------- bevitel ---------- */
let le = null;
function cellaEsemenybol(e) { const b = cv.getBoundingClientRect(); return [Math.floor((e.clientY - b.top) / cs), Math.floor((e.clientX - b.left) / cs)]; }
cv.addEventListener('pointerdown', e => {
  e.preventDefault();
  if (foglalt || vege) return;
  const [r, c] = cellaEsemenybol(e);
  if (segedMod === 'bomba') { if (bent(r, c)) hasznalBomba(r, c); return; }
  if (!cserelheto(r, c)) return;
  le = { r, c, x: e.clientX, y: e.clientY, mozdult: false };
  try { cv.setPointerCapture(e.pointerId); } catch (_) { }
});
cv.addEventListener('pointermove', e => {
  if (!le || le.mozdult || foglalt) return;
  const dx = e.clientX - le.x, dy = e.clientY - le.y;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < cs * .35) return;
  le.mozdult = true;
  const [dr, dc] = Math.abs(dx) > Math.abs(dy) ? [0, Math.sign(dx)] : [Math.sign(dy), 0];
  if (cserelheto(le.r + dr, le.c + dc)) csere([le.r, le.c], [le.r + dr, le.c + dc]);
});
cv.addEventListener('pointerup', () => {
  if (!le) return;
  if (!le.mozdult) {
    const { r, c } = le;
    if (kijelolt && Math.abs(kijelolt[0] - r) + Math.abs(kijelolt[1] - c) === 1) csere(kijelolt, [r, c]);
    else kijelolt = (kijelolt && kijelolt[0] === r && kijelolt[1] === c) ? null : [r, c];
  }
  le = null;
});

/* ---------- segédek ---------- */
async function hasznalBomba(r, c) {
  segedMod = null; segedDb.bomba--; frissitSeged();
  foglalt = true; robbanas(r, c, 1.8); hang('lada');
  const cellak = []; for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) cellak.push([r + dr, c + dc]);
  await torol(cellak);
  gravitacio(); await rendez(); await kaszkad(null);
  foglalt = false; ellenoriz();
}
$('s_bomba').onclick = () => { if (foglalt || vege || segedDb.bomba <= 0) return; segedMod = segedMod === 'bomba' ? null : 'bomba'; frissitSeged(); if (segedMod) mutatTipp('Koppints oda, ahol a méhkas szétszórja a gyümölcsöket!'); };
$('s_otlet').onclick = () => { if (foglalt || vege || segedDb.otlet <= 0) return; const l = keresLepes(); if (l) { tippCellak = l; segedDb.otlet--; frissitSeged(); } };
$('s_plusz').onclick = () => { if (vege || segedDb.plusz <= 0) return; segedDb.plusz--; lepes += 5; frissitHud(); frissitSeged(); hang('rendeles'); };
let tippTimer;
function mutatTipp(sz) { const t = $('tipp'); t.textContent = sz; t.style.display = 'block'; clearTimeout(tippTimer); tippTimer = setTimeout(() => t.style.display = 'none', 2200); }

/* ---------- ablakok ---------- */
function ablak(html) { $('ablak').innerHTML = html; $('fedo').classList.add('lat'); }
function zarAblak() { $('fedo').classList.remove('lat'); }
function ablakStart() {
  ablak(`<h2>Kosárba vele! – ${PALYA.nev}</h2>
    <p>A pultnál sorban állnak a vevők, mindenki mást kér.</p>
    <p>Cserélj fel két szomszédos kaját, hogy 3 vagy több egyforma kerüljön egy sorba, és teljesítsd a rendeléseket <b>${PALYA.lepes} lépésből</b>!</p>
    <p style="font-size:13px;color:var(--muted)">4 egy sorban: csíkos kaja · L vagy T alak: ragyogó kaja · 5 egy sorban: kosár</p>
    <button class="gomb masod" id="vissza2">Vissza</button><button class="gomb" id="kezd">Kezdés</button>`);
  $('vissza2').onclick = () => location.href = 'menu_proto.html';
  $('kezd').onclick = () => { zarAblak(); hang('csere'); tippIdo = performance.now(); };
}
function ablakVege(nyert) {
  const cs3 = PALYA.csillag.filter(p => pont >= p).length;
  const csillagok = nyert ? Math.max(1, cs3) : 0;
  ablak(`<h2>${nyert ? 'Minden vevő elégedett!' : 'Elfogytak a lépések'}</h2>
    <div class="nagycs">${[0, 1, 2].map(i => `<span class="${i < csillagok ? 'be' : ''}">★</span>`).join('')}</div>
    <p>Pontszám: <b>${pont.toLocaleString('hu-HU')}</b></p>
    ${nyert ? '' : '<p>Próbáld újra, biztosan sikerül!</p>'}
    <button class="gomb masod" id="vissza3">Standok</button><button class="gomb" id="ujra">Újra</button>`);
  $('vissza3').onclick = () => location.href = 'menu_proto.html';
  $('ujra').onclick = () => { zarAblak(); indit(); };
}

/* ---------- vissza a standválasztóhoz ---------- */
$('vissza').onclick = () => {
  const indult = !vege && lepes < PALYA.lepes;
  if (!indult) { location.href = 'menu_proto.html'; return; }
  ablak(`<h2>Kilépsz a pályáról?</h2><p>Ha most kilépsz, ez a játék elvész.</p>
    <button class="gomb masod" id="marad">Maradok</button><button class="gomb" id="kilep">Kilépek</button>`);
  $('marad').onclick = zarAblak;
  $('kilep').onclick = () => location.href = 'menu_proto.html';
};

/* ---------- indítás ---------- */
$('nemit').textContent = nemitva ? '🔇' : '🔊';
$('nemit').onclick = () => { nemitva = !nemitva; localStorage.setItem('ep_nemit', nemitva ? '1' : '0'); $('nemit').textContent = nemitva ? '🔇' : '🔊'; };
window.addEventListener('resize', () => meretez());
Promise.all([...KAJA.map((k, i) => new Promise(f => { const im = new Image(); im.onload = im.onerror = f; im.src = 'kepek/kajak/' + k.f + '.png'; kep[i] = im; })),
  ...Object.entries(GUI_FAJL).map(([k, f]) => new Promise(ok => { const im = new Image(); im.onload = ok; im.onerror = () => { delete gui[k]; ok(); }; im.src = 'gui/' + f + '.png'; gui[k] = im; }))])
  .then(() => {
    meretez(); indit(); ablakStart();
    tippIdo = performance.now();
    requestAnimationFrame(hurok);
  });
window.__ep = { get babu() { return babu; }, get rendel() { return rendel; }, csere, keresLepes, get lepes() { return lepes; }, get foglalt() { return foglalt; }, get pont() { return pont; }, get vege() { return vege; }, tick(n) { for (let i = 0; i < n; i++) kocka(elozo + 16); } };
