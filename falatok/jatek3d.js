/* Falatokra bontva – 3D prototípus (5 pálya, kockákból épített kaják). Saját modellek kódból (three.js). */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/* ---------- pályák: kockákból épített 3D kaják ---------- */
const SZINEK = {
  R: { nev: 'piros', c: '#d8323a' }, Y: { nev: 'sárga', c: '#f2c230' }, G: { nev: 'zöld', c: '#4f9a3a' },
  B: { nev: 'kék', c: '#4aa3d8' }, P: { nev: 'rózsaszín', c: '#ee7fb0' }, O: { nev: 'narancs', c: '#ef8a2c' },
  K: { nev: 'barna', c: '#6b3a20' }, W: { nev: 'fehér', c: '#f6efe0' }, L: { nev: 'világoszöld', c: '#9ccf5a' },
  M: { nev: 'zsemle', c: '#d9a05b' }, V: { nev: 'lila', c: '#8a4fb5' }
};
// f(X, Y, z): a cella közepének helye a kaja közepétől (X jobbra, Y lefelé), z a réteg (0 = alul); szín betűje vagy null
const PALYAK = [
  { nev: 'Görögdinnye-szelet', C: 15, R: 4, H: 8, tema: 'ret', f(X, Y, z) {   // álló ék: a héján áll, felfelé keskenyedik (így semmi sem lóg a levegőben)
      const fel = 7.5 * (1 - z / 8.6) + 0.15;              // az adott réteg félszélessége
      if (Math.abs(X) > fel) return null;
      if (z === 0) return (Math.round(X + 7.5) % 2) ? 'G' : 'L';
      if (z === 1) return 'W';
      if (Math.abs(X) > fel - 0.9 && z <= 2) return 'W';
      return (z >= 3 && z % 2 === 1 && Math.abs(X) < fel - 1 && (Math.round(X + 7.5) * 3 + z + Math.round(Y + 2)) % 5 === 0) ? 'K' : 'R';
  } },
  { nev: 'Sajt szőlővel', C: 13, R: 11, H: 4, tema: 'tenger', f(X, Y, z) {
      const x = X + 6.5, y = Y + 0.5;
      const szolo = Math.hypot(X - 4.2, Y + 3.4) < (z === 0 ? 2.1 : z === 1 ? 1.6 : 0); if (szolo) return 'V';
      if (x < 0 || x > 10.5 || Math.abs(y) > 5 * (1 - x / 11) + 0.2) return null;
      if (((Math.round(x) * 5 + Math.round(Y + 5.5) * 7 + z * 3) % 13) === 0 && z > 0) return null;   // lyukak
      return x < 1.2 ? 'O' : 'Y';
  } },
  { nev: 'Hamburger', C: 11, R: 11, H: 7, tema: 'naplemente', f(X, Y, z) {
      const d = Math.hypot(X, Y);
      if (z === 0) return d < 4.8 ? 'M' : null;
      if (z === 1) return d < 5.2 ? 'K' : null;
      if (z === 2) return Math.max(Math.abs(X), Math.abs(Y)) < 4.7 ? 'Y' : null;
      if (z === 3) return d < 5.0 + 0.5 * Math.sin(Math.atan2(Y, X) * 7) ? 'L' : null;
      if (z === 4) return d < 4.6 ? 'R' : null;
      if (z === 5) return d < 4.8 ? 'M' : null;
      if (z === 6) return d < 3.6 ? (((Math.round(X + 5.5) + Math.round(Y + 5.5) * 2) % 4 === 0) ? 'W' : 'M') : null;
      return null;
  } },
  { nev: 'Sült csirkecomb', C: 13, R: 9, H: 4, tema: 'ejszaka', f(X, Y, z) {
      const zc = z + 0.5;
      const e = ((X + 1.6) / 4.8) ** 2 + (Y / 3.6) ** 2 + ((zc - 1.9) / 2.1) ** 2;
      if (e <= 1) {
        const kulso = ((X + 1.6) / 3.8) ** 2 + (Y / 2.6) ** 2 + ((zc - 1.9) / 1.2) ** 2 > 1;
        if (!kulso) return 'P';
        return (z >= 2 && (Math.round(X + 6.5) + Math.round(Y + 4.5)) % 3 === 0) ? 'K' : 'O';
      }
      if (X > 2.5 && X < 5.5 && Math.abs(Y) < 0.6 && z === 1) return 'W';                 // csont
      if (X >= 5.5 && X < 6.6 && Math.abs(Y) < 1.6 && z <= 2 && !(Math.abs(Y) < 0.6 && z === 1 && false)) return (Math.abs(Y) > 0.6 || z !== 1) ? 'W' : 'W';
      return null;
  } },
  { nev: 'Epertorta', C: 11, R: 11, H: 6, tema: 'erdo', f(X, Y, z) {
      const d = Math.hypot(X, Y);
      if (z <= 4 && d > 5.1) return null;
      if (z === 0 || z === 1 || z === 3) return 'M';
      if (z === 2) return 'W';
      if (z === 4) return 'P';
      const epr = [[-2.5, -2.5], [2.5, -2.5], [-2.5, 2.5], [2.5, 2.5]];
      for (const [ex, ey] of epr) if (Math.abs(X - ex) <= 1 && Math.abs(Y - ey) <= 1) return (X === ex - 0.5 && Y === ey - 0.5) ? 'G' : 'R';
      if (d > 4.2 && d < 5.1 && (Math.round(Math.atan2(Y, X) * 4) % 2 === 0)) return 'W';
      return null;
  } }
];
const MENTES = 'fb3d_allas';
const allas = JSON.parse(localStorage.getItem(MENTES) || '{"csillag":{},"erme":0}');
const urlPalya = parseInt(new URLSearchParams(location.search).get('palya'));
let elsoNyitott = 1; while (allas.csillag[elsoNyitott] && elsoNyitott < PALYAK.length) elsoNyitott++;
const PN = Math.min(Math.max(1, urlPalya || elsoNyitott), PALYAK.length);   // a mostani pálya száma (1-től)
const PALYA = PALYAK[PN - 1];
const C = PALYA.C, R = PALYA.R, HR = PALYA.H;
// az oszlopok: KOCKA[r][c] = rétegenként a színek (alulról), null = üres
const KOCKA = Array.from({ length: R }, (_, r) => Array.from({ length: C }, (_, c) => {
  const o = []; for (let z = 0; z < HR; z++) o.push(PALYA.f(c + 0.5 - C / 2, r + 0.5 - R / 2, z));
  while (o.length && o[o.length - 1] == null) o.pop();
  for (let z = o.length - 2; z >= 0; z--) if (o[z] == null) o[z] = o[z + 1];   // semmi se lebegjen: az üres helyet alulról kitöltjük
  return o;
}));
const MINDEN = KOCKA.flat(2).filter(Boolean);
const LH = 0.9;  // rétegmagasság
const HELY = 5, OSZLOP = 4, SEB = 9, D = 0.8, MAG = 11;

/* ---------- hang ---------- */
let nemitva = localStorage.getItem('fb_nemit') === '1', ac = null;
function hang(f, t = 0.08, tip = 'triangle', v = 0.12) {
  if (nemitva) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = tip; o.frequency.value = f;
    g.gain.setValueAtTime(v, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + t);
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + t);
  } catch (e) { }
}
const H = {
  fal: () => hang(520 + Math.random() * 160, 0.06, 'square', 0.05),
  indul: () => { hang(392, 0.08); setTimeout(() => hang(523, 0.1), 70); },
  hely: () => hang(300, 0.12, 'sine', 0.1),
  haza: () => { hang(660, 0.08); setTimeout(() => hang(880, 0.12), 80); },
  nyer: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => hang(f, 0.2, 'triangle', 0.14), i * 120)),
  veszt: () => [392, 330, 262].forEach((f, i) => setTimeout(() => hang(f, 0.25, 'sawtooth', 0.06), i * 150))
};
function rng(seed) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }

/* ---------- útvonal és evés (ugyanaz, mint a 2D változatban) ---------- */
let L, CP;
function utvonal() {
  const l1 = R + 2 * D, l2 = C + 2 * D; L = 2 * (l1 + l2); CP = [];
  for (let r = R - 1; r >= 0; r--) CP.push({ s: (R + D) - (r + 0.5), old: 'bal', i: r });
  for (let c = 0; c < C; c++) CP.push({ s: l1 + c + 0.5 + D, old: 'fent', i: c });
  for (let r = 0; r < R; r++) CP.push({ s: l1 + l2 + r + 0.5 + D, old: 'jobb', i: r });
  for (let c = C - 1; c >= 0; c--) CP.push({ s: 2 * l1 + l2 + (C + D - (c + 0.5)), old: 'lent', i: c });
}
function pont(s) {
  const l1 = R + 2 * D, l2 = C + 2 * D;
  if (s < l1) return { x: -D, y: R + D - s, a: -Math.PI / 2 };
  s -= l1; if (s < l2) return { x: -D + s, y: -D, a: 0 };
  s -= l2; if (s < l1) return { x: C + D, y: -D + s, a: Math.PI / 2 };
  s -= l1; if (s < l2) return { x: C + D - s, y: R + D, a: Math.PI };
  return { x: -D, y: R + D, a: Math.PI };
}
// egy vonal cellái kívülről befelé
function vonal(old, i) {
  const v = [];
  if (old === 'bal') for (let c = 0; c < C; c++) v.push([i, c]);
  else if (old === 'jobb') for (let c = C - 1; c >= 0; c--) v.push([i, c]);
  else if (old === 'fent') for (let r = 0; r < R; r++) v.push([r, i]);
  else for (let r = R - 1; r >= 0; r--) v.push([r, i]);
  return v;
}
// elérhető falat: egy oszlop legfelső kockája, ha kívülről nézve semmi nincs előtte ugyanolyan magasan
function elerheto(g, old, i) {
  let hmax = 0; const e = [];
  for (const [r, c] of vonal(old, i)) { const h = g[r][c].length; if (h > hmax) { e.push([r, c, h - 1]); hmax = h; } }
  return e;
}
function vonalEszik(g, old, i, szin, db, cb) {
  while (db > 0) {
    let volt = false;
    for (const [r, c, z] of elerheto(g, old, i)) if (g[r][c][z] === szin) {
      const o = g[r][c]; o[z] = null; while (o.length && o[o.length - 1] == null) o.pop();
      db--; if (cb) cb(r, c, z); volt = true; break;
    }
    if (!volt) break;
  }
  return db;
}
function korSzim(g, szin, db) { const db0 = db; for (const cp of CP) { db = vonalEszik(g, cp.old, cp.i, szin, db); if (!db) break; } return db0 - db; }
const masol = g => g.map(s => s.map(o => o.slice()));
// a csapatok sorrendje egy „hámozásból” jön: kívülről befelé, ahogy a kockák elérhetővé válnak.
// Így a pálya mindig kirakható, egy kis keveréssel mégis gondolkodni kell.
function csapatok(mag) {
  const r = rng(mag + PN * 31), g = masol(KOCKA), lista = [];
  let maradt = MINDEN.length, orseg = 0;
  while (maradt > 0 && orseg++ < 3000) {
    const db = {};
    for (const cp of CP) for (const [rr, cc, z] of elerheto(g, cp.old, cp.i)) { const k = g[rr][cc][z]; db[k] = (db[k] || 0) + 1; }
    const szinek = Object.keys(db).sort((a, b) => db[b] - db[a]);
    const k = r() < 0.65 ? szinek[0] : szinek[Math.floor(r() * szinek.length)];
    const ev = korSzim(g, k, 8 + Math.floor(r() * 9));
    if (ev) { lista.push({ szin: k, db: ev }); maradt -= ev; }
  }
  for (let i = 0; i < lista.length - 1; i++) if (r() < 0.35) { const j = Math.min(lista.length - 1, i + 1 + Math.floor(r() * 3)); [lista[i], lista[j]] = [lista[j], lista[i]]; }
  const s = Array.from({ length: OSZLOP }, () => []); lista.forEach((cs, i) => s[i % OSZLOP].push(cs)); return s;
}

/* ---------- 3D jelenet ---------- */
const vaszon = document.getElementById('vaszon');
const ren = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
ren.outputColorSpace = THREE.SRGBColorSpace;
vaszon.appendChild(ren.domElement);
document.getElementById('tolt').remove();
const jel = new THREE.Scene(); jel.background = new THREE.Color('#f5eadc');
const kam = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
jel.add(new THREE.HemisphereLight('#fff8ec', '#c9a77f', 1.6));
const nap = new THREE.DirectionalLight('#fff1d6', 2.2);
nap.position.set(-6, 14, 7); nap.castShadow = true; nap.shadow.mapSize.set(1024, 1024);
Object.assign(nap.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 40 }); nap.shadow.bias = -0.0015;
jel.add(nap);
const vilag = (cx, cy) => new THREE.Vector3(cx - C / 2, 0, cy - R / 2);

function vaszonTex(w, h, f) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; f(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
// pléd
const pledW = C + 2 * D + 3, pledH = R + 2 * D + 3;
const pled = new THREE.Mesh(new THREE.PlaneGeometry(pledW + 30, pledH + 30), new THREE.MeshStandardMaterial({
  map: vaszonTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#fbf1df'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(34,92,85,.16)';
    const k = w / 32; for (let i = 0; i < 32; i += 2) { g.fillRect(i * k, 0, k, h); g.fillRect(0, i * k, w, k); }
  }), roughness: 0.95
}));
pled.material.map.wrapS = pled.material.map.wrapT = THREE.RepeatWrapping; pled.material.map.repeat.set(1.6, 1.6);
pled.rotation.x = -Math.PI / 2; pled.receiveShadow = true; jel.add(pled);
// ösvény
const osvenyMat = new THREE.MeshStandardMaterial({ color: '#e8cf9e', roughness: 1 });
function osvenyDarab(x1, z1, x2, z2) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(x2 - x1) + 0.9, 0.04, Math.abs(z2 - z1) + 0.9), osvenyMat);
  m.position.set((x1 + x2) / 2, 0.02, (z1 + z2) / 2); m.receiveShadow = true; jel.add(m);
}
{ const a = vilag(-D, -D), b = vilag(C + D, R + D); osvenyDarab(a.x, a.z, b.x, a.z); osvenyDarab(a.x, b.z, b.x, b.z); osvenyDarab(a.x, a.z, a.x, b.z); osvenyDarab(b.x, a.z, b.x, b.z); osvenyDarab(a.x, b.z, a.x, b.z + 3); }
// festmény a falatok alatt (pályánként más téma)
function festmenyRajz(tema, w, h) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), r = rng(7 + tema.length);
  const T = {
    ret: { eg: ['#f9d9a8', '#fbeed2'], nap: '#f6c25a', domb: ['#a9cf8a', '#7fb565', '#5f9a4c'], virag: true },
    tenger: { eg: ['#9fd3f0', '#e3f4fb'], nap: '#ffd86b', domb: ['#4aa3d8', '#2f86bd', '#f1d9a6'], hullam: true },
    naplemente: { eg: ['#f08a5d', '#f9c98a'], nap: '#ffe08a', domb: ['#b0607a', '#7d4466', '#4f2c4f'] },
    ejszaka: { eg: ['#1d2b53', '#3a4f86'], hold: true, domb: ['#2d4a5e', '#1f3646', '#14262f'], csillag: true },
    erdo: { eg: ['#cfeccf', '#f3f7dc'], nap: '#f6d36a', domb: ['#7fb565', '#4f8a3c', '#356b2a'], fak: true }
  }[tema];
  let gr = g.createLinearGradient(0, 0, 0, h * 0.6); gr.addColorStop(0, T.eg[0]); gr.addColorStop(1, T.eg[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (T.csillag) { g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { g.globalAlpha = 0.4 + r() * 0.6; g.beginPath(); g.arc(r() * w, r() * h * 0.55, 1 + r() * 2.5, 0, 7); g.fill(); } g.globalAlpha = 1; }
  if (T.hold) { g.fillStyle = '#f6efd0'; g.beginPath(); g.arc(w * 0.72, h * 0.2, w * 0.09, 0, 7); g.fill(); g.fillStyle = T.eg[0]; g.beginPath(); g.arc(w * 0.76, h * 0.18, w * 0.08, 0, 7); g.fill(); }
  if (T.nap) { g.globalAlpha = 0.35; g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(w * 0.74, h * 0.22, w * 0.16, 0, 7); g.fill(); g.globalAlpha = 1; g.fillStyle = T.nap; g.beginPath(); g.arc(w * 0.74, h * 0.22, w * 0.1, 0, 7); g.fill(); }
  const domb = (y, sz, a) => { g.fillStyle = sz; g.beginPath(); g.moveTo(0, h); g.lineTo(0, y); for (let i = 0; i <= 10; i++) g.quadraticCurveTo(w * (i + 0.5) / 10, y - a * Math.sin(i * 1.7 + y), w * (i + 1) / 10, y); g.lineTo(w, h); g.fill(); };
  domb(h * 0.55, T.domb[0], h * 0.05); domb(h * 0.68, T.domb[1], h * 0.04); domb(h * 0.84, T.domb[2], h * 0.03);
  if (T.hullam) { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 3; for (let i = 0; i < 14; i++) { const x = r() * w, y = h * 0.58 + r() * h * 0.2; g.beginPath(); g.arc(x, y, 8, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } }
  if (T.fak) for (let i = 0; i < 9; i++) { const x = (i + 0.5) / 9 * w + (r() - 0.5) * 20, y = h * (0.62 + r() * 0.22), s = 18 + r() * 16;
    g.fillStyle = '#7a4a2a'; g.fillRect(x - 3, y, 6, s * 0.5); g.fillStyle = ['#2f6b2a', '#3f8a35', '#4f9a3a'][i % 3];
    g.beginPath(); g.moveTo(x, y - s * 1.4); g.lineTo(x - s * 0.6, y + 2); g.lineTo(x + s * 0.6, y + 2); g.fill(); }
  for (let i = 0; i < 90; i++) { g.globalAlpha = 0.15; g.fillStyle = ['#fff', '#000', '#fff'][i % 3]; g.beginPath(); g.ellipse(r() * w, h * 0.55 + r() * h * 0.45, 10 + r() * 16, 3 + r() * 5, r() * 3, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  if (T.virag) for (let i = 0; i < 26; i++) { const fx = r() * w, fy = h * 0.66 + r() * h * 0.32, s = 5 + r() * 5; g.fillStyle = ['#ee7fb0', '#fff', '#f2c230', '#d8323a'][i % 4];
    for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(fx + Math.cos(k * 1.26) * s, fy + Math.sin(k * 1.26) * s, s * 0.7, 0, 7); g.fill(); }
    g.fillStyle = '#e2a94b'; g.beginPath(); g.arc(fx, fy, s * 0.5, 0, 7); g.fill(); }
  g.fillStyle = '#c99466'; g.beginPath(); g.ellipse(w * 0.22, h * 0.9, w * 0.14, h * 0.07, 0, Math.PI, 0); g.fill();
  g.fillStyle = '#5a3520'; g.beginPath(); g.ellipse(w * 0.22, h * 0.87, w * 0.025, h * 0.018, 0, 0, 7); g.fill();
  return cv;
}
const festmenyCv = festmenyRajz(PALYA.tema, C * 48, R * 48);
{
  const tex = new THREE.CanvasTexture(festmenyCv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const keret = new THREE.Mesh(new THREE.BoxGeometry(C + 0.3, 0.06, R + 0.3), new THREE.MeshStandardMaterial({ color: '#e2a94b', roughness: 0.5, metalness: 0.2 }));
  keret.position.y = 0.03; keret.receiveShadow = true; jel.add(keret);
  const kep = new THREE.Mesh(new THREE.PlaneGeometry(C, R), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }));
  kep.rotation.x = -Math.PI / 2; kep.position.y = 0.065; kep.receiveShadow = true; jel.add(kep);
}
// a hangyák lyuka: kerek gödör a földben, földperemmel; innen jönnek ki és ide viszik be a falatokat
{
  const b = vilag(-D, R + D + 2.6), fold = new THREE.MeshStandardMaterial({ color: '#b98252', roughness: 1, flatShading: true });
  const perem = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.32, 5, 12), fold);
  perem.rotation.x = -Math.PI / 2; perem.scale.z = 0.55; perem.position.set(b.x, 0.06, b.z); perem.castShadow = perem.receiveShadow = true; jel.add(perem);
  const melye = new THREE.Mesh(new THREE.CircleGeometry(0.62, 12), new THREE.MeshBasicMaterial({ color: '#24140a' }));
  melye.rotation.x = -Math.PI / 2; melye.position.set(b.x, 0.012, b.z); jel.add(melye);
  for (let i = 0; i < 8; i++) {  // földrögök a gödör körül
    const a = i / 8 * Math.PI * 2 + 0.3, rog = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1 + (i % 3) * 0.05, 0), fold);
    rog.position.set(b.x + Math.cos(a) * 1.55, 0.06, b.z + Math.sin(a) * 1.4); rog.castShadow = true; jel.add(rog);
  }
}
// a Blenderben készült modellek (blender/hangya.py): low-poly hangya és falat
const tolto = new GLTFLoader();
const [HG, HG2, FG] = await Promise.all(['modell/hangya.glb', 'modell/hangya_elol.glb', 'modell/falat.glb'].map(u => tolto.loadAsync(u)));
// a gyökércsomópont a Blenderben arrébb állhat (a másolat): nullára teszem
for (const g of [HG, HG2]) g.scene.children.forEach(o => o.position.set(0, 0, 0));
const vilagosabb = (hex, k) => new THREE.Color(hex).lerp(new THREE.Color('#ffffff'), k);
const falatMat = {}, falatTeto = {};
for (const k in SZINEK) {
  falatMat[k] = new THREE.MeshStandardMaterial({ color: SZINEK[k].c, roughness: 0.35, flatShading: true });
  falatTeto[k] = new THREE.MeshStandardMaterial({ color: vilagosabb(SZINEK[k].c, 0.3), roughness: 0.3, flatShading: true });
}
// a falat két része (oldal + teteje) külön geometria; középre tolva
const falatReszek = [];
FG.scene.traverse(o => { if (o.isMesh) { const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld); g.translate(0, -0.5, 0); falatReszek.push({ g, teto: o.material.name === 'FalatFeny' }); } });
const falatHalo = {}; const pozIndex = {};
{
  const db = {}; MINDEN.forEach(k => db[k] = (db[k] || 0) + 1);
  for (const k in db) falatHalo[k] = falatReszek.map(r => { const m = new THREE.InstancedMesh(r.g, r.teto ? falatTeto[k] : falatMat[k], db[k]); m.castShadow = m.receiveShadow = true; jel.add(m); return m; });
}
const ures = new THREE.Matrix4().makeScale(0, 0, 0), seged = new THREE.Object3D();
let lat = [];   // lat[r][c][z]: látszik-e még a kocka (a hangyák ezen járnak)
function felszin(x, y) {  // a látható oszlop teteje a rács (x,y) pontja alatt
  const c = Math.floor(x), r = Math.floor(y); if (r < 0 || c < 0 || r >= R || c >= C) return 0;
  const o = lat[r][c]; let z = o.length; while (z > 0 && !o[z - 1]) z--; return z * LH;
}
function falatokVissza() {
  const n = {}; lat = KOCKA.map(s => s.map(o => o.map(Boolean)));
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) KOCKA[r][c].forEach((k, z) => {
    if (!k) return; n[k] = n[k] || 0; const p = vilag(c + 0.5, r + 0.5);
    seged.position.set(p.x, z * LH + LH / 2 + 0.02, p.z); seged.scale.setScalar(0.88); seged.rotation.set(0, 0, 0); seged.updateMatrix();
    falatHalo[k].forEach(m => m.setMatrixAt(n[k], seged.matrix)); pozIndex[r + ',' + c + ',' + z] = n[k]++;
  });
  for (const k in falatHalo) falatHalo[k].forEach(m => m.instanceMatrix.needsUpdate = true);
}
function falatEl(r, c, z, k) { lat[r][c][z] = false; falatHalo[k].forEach(m => { m.setMatrixAt(pozIndex[r + ',' + c + ',' + z], ures); m.instanceMatrix.needsUpdate = true; }); }

/* ---------- 3D hangya: a Blender-modell klónja, csapatszínű kendővel és falattal ---------- */
const HSKALA = 0.52;
const minta = {}, minta2 = {};
for (const k in SZINEK) for (const [forras, cel] of [[HG, minta], [HG2, minta2]]) {
  const m = forras.scene.clone(true);
  const kendo = new THREE.MeshStandardMaterial({ color: SZINEK[k].c, roughness: 0.6, flatShading: true });
  m.traverse(o => {
    if (!o.isMesh) return;
    o.castShadow = true;
    const nev = o.material.name;
    if (nev === 'Kendo') o.material = kendo;
    else if (nev === 'Falat') o.material = falatMat[k];
    else if (nev === 'FalatFeny') o.material = falatTeto[k];
    else { o.material = o.material.clone(); o.material.flatShading = true; }
  });
  cel[k] = m;
}
function ujHangya(szin, elol = false) {  // a modell +Z felé néz; elol: a kockát a teste előtt viszi (különben a feje fölött)
  const g = (elol ? minta2 : minta)[szin].clone(true);
  const n = x => { let t = null; g.traverse(o => { if (!t && o.name.startsWith(x)) t = o; }); return t; };
  const lab = ['Lab1B', 'Lab1J', 'Lab2B', 'Lab2J'].map((x, i) => ({ o: n(x), f: [0, Math.PI, Math.PI, 0][i] }));
  const kar = elol ? [n('ElolKarB'), n('ElolKarJ')] : [n('KarB'), n('KarJ')], viszi = n(elol ? 'ElolFalat' : 'VittFalat');
  if (elol) viszi.scale.setScalar(1.5); else { viszi.scale.setScalar(1.7); viszi.position.y += 0.25; }
  g.scale.setScalar(HSKALA);
  g.userData = { lab, kar, viszi, elol };
  return g;
}
function hangyaAll(a, jar, cipel) {  // járás: lábak lengése; karok fent (cipel) vagy lent
  a.userData.lab.forEach(l => l.o.rotation.y = Math.sin(jar * 15 + l.f) * 0.4);
  const le = a.userData.elol ? -0.5 : 1.9;  // üres kézzel: a karok lent lengenek
  a.userData.kar.forEach((k, i) => k.rotation.x = cipel ? 0 : le + Math.sin(jar * 15 + i * Math.PI) * 0.15);
  a.userData.viszi.visible = cipel;
}
function cimke(cs) { // szám a csapat feje fölött
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false })); s.scale.set(0.8, 0.8, 1); s.renderOrder = 10;
  s.userData.rajz = (n) => { const g = cv.getContext('2d'); g.clearRect(0, 0, 128, 128); g.fillStyle = SZINEK[cs.szin].c; g.beginPath(); g.arc(64, 64, 54, 0, 7); g.fill();
    g.lineWidth = 9; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.font = 'bold 64px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 64, 68); t.needsUpdate = true; };
  s.userData.rajz(cs.db); return s;
}

/* ---------- állapot ---------- */
let racs, sorok, helyek, uton, varo, hordok, vege, ido, maxFoglalt, osszes = MINDEN.length;
const maradek = () => racs.reduce((a, s) => a + s.reduce((b, o) => b + o.filter(Boolean).length, 0), 0);
function frissitSav() { document.getElementById('savtolt').style.width = (100 * (1 - maradek() / osszes)) + '%'; }
function takarit(cs) { if (cs.g) { cs.g.forEach(a => jel.remove(a)); jel.remove(cs.cimke); cs.g = null; } }
function uj(mag = MAG) {
  utvonal();
  if (uton) uton.forEach(takarit); if (hordok) hordok.forEach(h => h.g && jel.remove(h.g));
  racs = masol(KOCKA); sorok = csapatok(mag); helyek = Array(HELY).fill(null);
  uton = []; varo = []; hordok = []; vege = false; ido = 0; maxFoglalt = 0; gyozelem = null;
  falatokVissza(); frissitSav(); fedoBe(false); hudRajz();
}
function kuld(cs, honnan) {
  if (vege) return;
  if (honnan.tip === 'sor') sorok[honnan.i].shift(); else helyek[honnan.i] = null;
  cs.s = -2.6; cs.cpi = 0; cs.all = 'var'; cs.jar = 0; cs.evett = 0;
  varo.push(cs); H.indul(); hudRajz();
}
const lephet = () => !uton.some(t => t.all === 'ut' && t.s < -1.0);
function eszik(cs, cp) {
  const q = pont(cp.s);
  cs.db = vonalEszik(racs, cp.old, cp.i, cs.szin, cs.db, (r, c, z) => {
    cs.evett++;
    // egy hangya kiválik a csapatból: felmászik a falatért, felveszi, és hazaviszi a lyukba
    const varak = hordok.filter(h => h.s0 === cp.s && h.fazis === 0).length * 0.18;
    hordok.push({ szin: cs.szin, r, c, z, s0: cp.s, q, x: q.x, y: q.y, a: 0, fazis: 0, var: varak, jar: Math.random(), elol: Math.random() < 0.5,
      tav: Math.hypot(c + 0.5 - q.x, r + 0.5 - q.y) || 1 });
    H.fal();
  });
  if (cs.cimke) cs.cimke.userData.rajz(cs.db);
}
function csapat3d(cs) {
  const n = Math.min(5, cs.db); cs.g = [];
  for (let i = 0; i < n; i++) { const a = ujHangya(cs.szin); jel.add(a); cs.g.push(a); }
  cs.cimke = cimke(cs); jel.add(cs.cimke);
}
function frissit(dt) {
  if (vege) return;
  ido += dt;
  if (varo.length && lephet()) { const cs = varo.shift(); cs.all = 'ut'; uton.push(cs); csapat3d(cs); }
  for (const cs of uton) {
    cs.jar += dt;
    if (cs.all === 'ut') {
      cs.s += SEB * dt;
      while (cs.cpi < CP.length && CP[cs.cpi].s <= cs.s) { eszik(cs, CP[cs.cpi]); cs.cpi++; frissitSav(); }
      if (cs.db === 0) { cs.all = 'haza'; cs.t = 0; H.haza(); }
      else if (cs.s >= L) {
        const i = helyek.indexOf(null);
        if (i < 0) { cs.s = L; vesztes('Betelt mind az 5 várakozóhely, és egy csapat nem fért be.'); return; }
        helyek[i] = cs; cs.all = 'helyre'; cs.t = 0; H.hely(); hudRajz(); maxFoglalt = Math.max(maxFoglalt, helyek.filter(Boolean).length);
      }
    } else { cs.t += dt * 2.5; }
  }
  uton = uton.filter(cs => { if ((cs.all === 'haza' || cs.all === 'helyre') && cs.t >= 1) { takarit(cs); return false; } return true; });
  for (const h of hordok) hordoLep(h, dt);
  hordok = hordok.filter(h => { if (h.fazis === 4) { if (h.g) jel.remove(h.g); return false; } return true; });
  if (!maradek() && !hordok.length && !vege) { vege = true; setTimeout(nyertes, 600); return; }
  if (!uton.length && !varo.length) {
    const kh = [...helyek.filter(Boolean), ...sorok.map(o => o[0]).filter(Boolean)];
    const telt = helyek.every(Boolean) || sorok.every(o => !o.length);
    if (kh.length && telt && !kh.some(cs => korSzim(masol(racs), cs.szin, cs.db) > 0)) vesztes('Elakadtál: egyik csapat sem ér el a saját színéből falatot.');
  }
}
const HSEB = 6;  // a hordó hangya sebessége (cella/mp)
function felé(h, cx, cy, dt) {  // h lépjen (cx,cy) felé; true, ha odaért
  const dx = cx - h.x, dy = cy - h.y, d = Math.hypot(dx, dy), l = HSEB * dt;
  if (d <= l) { h.x = cx; h.y = cy; return true; }
  h.x += dx / d * l; h.y += dy / d * l; h.a = Math.atan2(dy, dx); return false;
}
const MASZ = 3;  // mászási sebesség (egység/mp)
function lepFal(h, cx, cy, dt, celMag = 0) {  // a felszínen megy; a falon fel-le mászik, nem lebeg. true, ha odaért (és celMag magasan van)
  const dx = cx - h.x, dy = cy - h.y, d = Math.hypot(dx, dy), fe = felszin(h.x, h.y);
  h.maszik = 0;
  if (d < 1e-4) {                                       // a célnál: fel/le a kívánt magasságra
    const kell = Math.max(fe, celMag);
    if (Math.abs(h.yy - kell) <= 0.02) { h.yy = kell; return true; }
    h.yy = h.yy < kell ? Math.min(kell, h.yy + MASZ * dt) : Math.max(kell, h.yy - MASZ * 1.4 * dt); h.maszik = 1; return false;
  }
  const l = Math.min(d, HSEB * dt), nx = h.x + dx / d * l, ny = h.y + dy / d * l, fn = felszin(nx, ny);
  h.a = Math.atan2(dy, dx);
  if (fn > h.yy + 0.02) { h.yy = Math.min(fn, h.yy + MASZ * dt); h.maszik = 1; return false; }   // fal előtte: felmászik rajta
  const al = Math.max(fe, fn);
  if (h.yy > al + 0.02) { h.yy = Math.max(al, h.yy - MASZ * 1.4 * dt); h.maszik = 1; return false; }  // perem után: lemászik
  h.x = nx; h.y = ny; return false;
}
function hordoLep(h, dt) {
  if (h.var > 0) { h.var -= dt; return; }
  h.jar += dt;
  if (h.fazis === 0) {                       // oda a falathoz
    if (h.yy === undefined) { h.yy = 0; const vx = h.q.x - h.c - 0.5, vy = h.q.y - h.r - 0.5, vd = Math.hypot(vx, vy) || 1; h.ex = h.c + 0.5 + vx / vd * 0.62; h.ey = h.r + 0.5 + vy / vd * 0.62; }
    if (lepFal(h, h.ex, h.ey, dt, h.z * LH)) { h.fazis = 1; h.a = Math.atan2(h.r + 0.5 - h.y, h.c + 0.5 - h.x); falatEl(h.r, h.c, h.z, h.szin); H.fal(); }   // a kocka mellé mászik, és leveszi
  } else if (h.fazis === 1) {                // vissza az ösvényre
    if (lepFal(h, h.q.x, h.q.y, dt)) { h.yy = 0; h.maszik = 0; h.fazis = 2; h.s = h.s0; h.ir = h.s0 < L / 2 ? -1 : 1; }
  } else if (h.fazis === 2) {                // az ösvényen a rövidebb úton a bejárathoz
    const e = pont(h.s); h.s += h.ir * SEB * dt;
    if (h.s <= 0 || h.s >= L) { h.s = 0; h.fazis = 3; }
    const u = pont(Math.max(0, Math.min(L, h.s))); h.a = Math.atan2(u.y - e.y, u.x - e.x) || h.a; h.x = u.x; h.y = u.y;
  } else if (h.fazis === 3) {                // be a bolyba
    h.s -= SEB * dt; h.x = -D; h.y = R + D - h.s; h.a = Math.PI / 2;
    if (h.s < -2.6) h.fazis = 4;
  }
}
function pozicio(s) { // s<0: a bolyból jön fel
  if (s < 0) { const p = vilag(-D, R + D - s); return { p, a: -Math.PI / 2 }; }
  const q = pont(Math.min(s, L)); return { p: vilag(q.x, q.y), a: q.a };
}
function rajz3d() {
  for (const cs of uton) {
    if (!cs.g) continue;
    cs.g.forEach((a, i) => {
      let { p, a: ir } = pozicio(Math.min(cs.s, L) - i * 1.1);
      let sk = 1;
      if (cs.all === 'helyre' || cs.all === 'haza') { const q = pozicio(-(cs.t * 3) - i * 0.62); if (cs.all === 'helyre') { p = vilag(-D, R + D + cs.t * 3 + i * 0.62); ir = Math.PI / 2; } sk = 1 - cs.t * 0.6; if (cs.all === 'haza') p.y = cs.t * 0.8; }
      a.position.copy(p); a.position.y += Math.abs(Math.sin(cs.jar * 14 + i)) * 0.05;
      a.rotation.y = Math.PI / 2 - ir; a.scale.setScalar(sk * HSKALA);
      hangyaAll(a, cs.jar + i * 0.3, false);
      if (i === 0) { cs.cimke.position.set(p.x, 1.6 + p.y, p.z); cs.cimke.material.opacity = cs.all === 'haza' ? 1 - cs.t : 1; }
    });
  }
  for (const h of hordok) {
    if (h.var > 0) continue;
    if (!h.g) { h.g = ujHangya(h.szin, h.elol); jel.add(h.g); }
    const p = vilag(h.x, h.y); h.g.position.copy(p); h.g.position.y += (h.yy || 0) + (h.maszik ? 0 : Math.abs(Math.sin(h.jar * 14)) * 0.04);
    h.g.rotation.order = 'YXZ'; h.g.rotation.y = Math.PI / 2 - h.a; h.g.rotation.x = h.maszik ? -Math.PI / 2 : 0;   // falon: hasa a fal felé
    hangyaAll(h.g, h.jar, h.fazis >= 1);
    if (h.fazis === 3) h.g.scale.setScalar(HSKALA * Math.max(0.2, 1 + h.s / 3));
  }
}

/* ---------- HUD (2D kártyák) ---------- */
function hangya2d(g, X, Y, s, szin) {
  g.save(); g.translate(X, Y); g.scale(s, s);
  g.strokeStyle = '#4a2c18'; g.lineWidth = 0.07; g.lineCap = 'round';
  for (const o of [-1, 1]) for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(0, 0.05 + k * 0.12); g.lineTo(o * 0.42, 0.05 + k * 0.2); g.stroke(); }
  g.fillStyle = '#8a5530'; g.beginPath(); g.ellipse(0, 0.38, 0.22, 0.28, 0, 0, 7); g.fill();
  g.fillStyle = '#9a6338'; g.beginPath(); g.ellipse(0, 0.04, 0.14, 0.15, 0, 0, 7); g.fill();
  g.fillStyle = '#a56c3e'; g.beginPath(); g.arc(0, -0.27, 0.23, 0, 7); g.fill();
  g.fillStyle = SZINEK[szin].c;
  g.beginPath(); g.moveTo(-0.26, -0.13); g.quadraticCurveTo(0, -0.02, 0.26, -0.13); g.lineTo(0, 0.26); g.closePath(); g.fill();
  g.beginPath(); g.arc(0, -0.27, 0.235, Math.PI * 1.05, Math.PI * 1.95); g.lineTo(0.2, -0.36); g.quadraticCurveTo(0, -0.42, -0.2, -0.36); g.closePath(); g.fill();
  g.fillStyle = '#fff'; for (const o of [-1, 1]) { g.beginPath(); g.arc(o * 0.09, -0.3, 0.075, 0, 7); g.fill(); }
  g.fillStyle = '#222'; for (const o of [-1, 1]) { g.beginPath(); g.arc(o * 0.09, -0.29, 0.04, 0, 7); g.fill(); }
  g.strokeStyle = '#4a2c18'; g.lineWidth = 0.05;
  for (const o of [-1, 1]) { g.beginPath(); g.moveTo(o * 0.08, -0.47); g.quadraticCurveTo(o * 0.15, -0.68, o * 0.27, -0.7); g.stroke(); }
  g.restore();
}
function kartya(cs, osztaly, katt) {
  const b = document.createElement('button'); b.className = 'kartya ' + osztaly; b.style.borderColor = SZINEK[cs.szin].c;
  const cv = document.createElement('canvas'); cv.width = cv.height = 112; hangya2d(cv.getContext('2d'), 56, 60, 86, cs.szin); b.appendChild(cv);
  const i = document.createElement('i'); i.textContent = cs.db; i.style.background = SZINEK[cs.szin].c; b.appendChild(i);
  b.onpointerdown = e => { e.preventDefault(); katt(); }; return b;
}
function hudRajz() {
  const hk = document.getElementById('helyek'); hk.innerHTML = '';
  helyek.forEach((cs, i) => { const d = document.createElement('div'); d.className = 'hely'; if (cs && cs.all !== 'helyre') d.appendChild(kartya(cs, '', () => kuld(cs, { tip: 'hely', i }))); hk.appendChild(d); });
  const bk = document.getElementById('boly'); bk.innerHTML = '';
  sorok.forEach((o, i) => {
    const d = document.createElement('div'); d.className = 'oszlop';
    if (o[0]) d.appendChild(kartya(o[0], 'nagy', () => kuld(o[0], { tip: 'sor', i }))); else { const l = document.createElement('div'); l.className = 'lyuk'; d.appendChild(l); }
    const k = document.createElement('div'); k.className = 'kicsik';
    o.slice(1, 3).forEach(cs => { const e = document.createElement('div'); e.className = 'kicsi'; e.style.background = SZINEK[cs.szin].c; e.textContent = cs.db; k.appendChild(e); });
    d.appendChild(k);
    if (o.length > 3) { const t = document.createElement('div'); t.className = 'tobb'; t.textContent = '+' + (o.length - 3); d.appendChild(t); }
    bk.appendChild(d);
  });
}
// a helyre érkező csapat kártyája akkor jelenik meg, amikor beért
setInterval(() => { if (helyek && helyek.some(cs => cs && cs.all === 'helyre' && cs.t >= 1)) { helyek.forEach(cs => { if (cs && cs.all === 'helyre' && cs.t >= 1) cs.all = 'all'; }); hudRajz(); } }, 100);

function morzsiRajz() {
  const g = document.getElementById('morzsi').getContext('2d');
  g.fillStyle = '#fbf1df'; g.beginPath(); g.arc(44, 44, 42, 0, 7); g.fill(); g.strokeStyle = '#225c55'; g.lineWidth = 3; g.stroke();
  g.save(); g.translate(44, 52); g.scale(46, 46);
  g.fillStyle = '#9a6338'; g.beginPath(); g.ellipse(0, 0.42, 0.34, 0.3, 0, 0, 7); g.fill();
  g.fillStyle = '#fbf1df'; g.strokeStyle = '#e3d2b6'; g.lineWidth = 0.03; g.beginPath(); g.moveTo(-0.2, 0.18); g.lineTo(0.2, 0.18); g.lineTo(0.26, 0.62); g.lineTo(-0.26, 0.62); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#a56c3e'; g.beginPath(); g.arc(0, -0.05, 0.36, 0, 7); g.fill();
  g.fillStyle = '#fff'; for (const o of [-1, 1]) { g.beginPath(); g.ellipse(o * 0.14, -0.1, 0.1, 0.12, 0, 0, 7); g.fill(); }
  g.fillStyle = '#222'; for (const o of [-1, 1]) { g.beginPath(); g.arc(o * 0.13, -0.08, 0.055, 0, 7); g.fill(); }
  g.fillStyle = '#e88a8a'; for (const o of [-1, 1]) { g.beginPath(); g.arc(o * 0.25, 0.06, 0.05, 0, 7); g.fill(); }
  g.strokeStyle = '#4a2c18'; g.lineWidth = 0.05; g.beginPath(); g.arc(0, 0.06, 0.1, 0.2, Math.PI - 0.2); g.stroke();
  g.beginPath(); g.moveTo(-0.12, -0.36); g.quadraticCurveTo(-0.2, -0.6, -0.36, -0.66); g.stroke(); g.beginPath(); g.moveTo(0.12, -0.36); g.lineTo(0.28, -0.6); g.stroke();
  g.fillStyle = '#d9a45e'; g.beginPath(); g.ellipse(0.32, -0.7, 0.09, 0.13, 0.6, 0, 7); g.fill();
  g.fillStyle = '#e2a94b'; g.beginPath(); g.arc(-0.37, -0.67, 0.05, 0, 7); g.fill();
  g.restore();
}

/* ---------- ablakok ---------- */
const fedo = document.getElementById('fedo'), ablak = document.getElementById('ablak');
function fedoBe(be, html) { fedo.classList.toggle('lat', be); if (html) ablak.innerHTML = html; }
function mentes() { localStorage.setItem(MENTES, JSON.stringify(allas)); document.getElementById('erme').textContent = allas.erme; }
function konfetti() {
  const d = document.createElement('div'); d.className = 'konfetti';
  for (let i = 0; i < 46; i++) { const e = document.createElement('i'); e.style.left = Math.random() * 100 + '%'; e.style.background = Object.values(SZINEK)[i % 11].c;
    e.style.animationDelay = (Math.random() * 0.8) + 's'; e.style.animationDuration = (1.6 + Math.random() * 1.2) + 's'; d.appendChild(e); }
  document.body.appendChild(d); setTimeout(() => d.remove(), 3600);
}
let gyozelem = null;
function nyertes() {
  H.nyer(); konfetti();
  const cs = maxFoglalt <= 2 ? 3 : maxFoglalt <= 4 ? 2 : 1, kap = 10 + cs * 10;
  allas.csillag[PN] = Math.max(allas.csillag[PN] || 0, cs); allas.erme += kap; mentes();
  gyozelem = { cs, kap }; gyozelemAblak();
}
function gyozelemAblak() {
  const { cs, kap } = gyozelem;
  const kov = PN < PALYAK.length;
  fedoBe(true, `<h2>Elfogyott a(z) ${PALYA.nev}!</h2><div class="csillagok">${'<b>★</b>'.repeat(cs)}${'<s>★</s>'.repeat(3 - cs)}</div>
    <p>A hangyák falatonként mindent elhordtak, előbukkant a festmény.</p><div id="kepHely"></div>
    <p class="nyeremeny"><span class="ermejel"></span> +${kap} érme</p>
    ${kov ? '<button class="gomb" id="gKov">Következő pálya</button>' : '<p>Ez volt az utolsó pálya, minden festmény a tiéd!</p>'}
    <button class="gomb masod" id="gPalyak">Pályák és album</button>`);
  const k = document.createElement('canvas'); const w = 220; k.width = festmenyCv.width; k.height = festmenyCv.height; k.style.width = w + 'px'; k.style.height = (w * R / C) + 'px';
  k.getContext('2d').drawImage(festmenyCv, 0, 0); document.getElementById('kepHely').appendChild(k);
  if (kov) document.getElementById('gKov').onclick = () => location.search = '?palya=' + (PN + 1);
  document.getElementById('gPalyak').onclick = palyak;
}
function palyak() {  // pályaválasztó, egyben album: a kirakott pályák festménye látszik
  let html = '<h2>Pályák és album</h2><div class="palyalista">';
  PALYAK.forEach((p, i) => {
    const n = i + 1, cs = allas.csillag[n] || 0, nyitott = n === 1 || allas.csillag[n - 1];
    html += `<button class="palyakartya${nyitott ? '' : ' zart'}" data-n="${n}" ${nyitott ? '' : 'disabled'}>
      <span class="kepkeret" id="pk${n}">${cs ? '' : (nyitott ? '?' : '🔒')}</span><b>${n}. ${p.nev}</b><span class="kiscs">${'★'.repeat(cs)}${'☆'.repeat(3 - cs)}</span></button>`;
  });
  fedoBe(true, html + '</div><button class="gomb masod" id="gVissza">Vissza</button>');
  PALYAK.forEach((p, i) => { if (allas.csillag[i + 1]) { const k = festmenyRajz(p.tema, p.C * 24, p.R * 24); k.style.width = '100%'; k.style.height = '100%'; document.getElementById('pk' + (i + 1)).appendChild(k); } });
  ablak.querySelectorAll('.palyakartya:not(.zart)').forEach(b => b.onclick = () => location.search = '?palya=' + b.dataset.n);
  document.getElementById('gVissza').onclick = () => { if (gyozelem && vege) gyozelemAblak(); else fedoBe(false); };
}
function vesztes(miert) {
  vege = true; H.veszt();
  setTimeout(() => { fedoBe(true, `<h2>Jaj, Morzsi!</h2><p>${miert}</p><p>Tipp: azt a színt küldd, amelyik kívül és legfelül van, és figyeld, ki ér el falatot.</p><button class="gomb" id="gUj">Újra</button><button class="gomb masod" id="gPalyak">Pályák és album</button>`); document.getElementById('gUj').onclick = () => uj(); document.getElementById('gPalyak').onclick = palyak; }, 500);
}
function bemutato() {
  fedoBe(true, `<h2>Falatokra bontva</h2><p>Morzsi és a hangyák pikniken vannak!</p><p>Koppints egy hangyacsapatra lent. Körbemasírozik a kaja körül, és a hangyák elhordják a saját színű kockákat, amik kívül és legfelül vannak.</p><p>Ha marad szabad hangya, beáll egy várakozóhelyre. Csak 5 hely van, ezért jó sorrendben küldd őket!</p><button class="gomb" id="gUj">Kezdjük!</button>`);
  document.getElementById('gUj').onclick = () => { fedoBe(false); hang(1, 0.01, 'sine', 0.0001); };
}
const nemitGomb = document.getElementById('nemit');
const nemitFrissit = () => nemitGomb.textContent = nemitva ? '🔇' : '🔊';
nemitGomb.onclick = () => { nemitva = !nemitva; localStorage.setItem('fb_nemit', nemitva ? '1' : '0'); nemitFrissit(); };
document.getElementById('ujra').onclick = () => uj();
document.getElementById('menu').onclick = palyak;
document.querySelector('#cim b').textContent = `${PN}. ${PALYA.nev}`;
mentes();

/* ---------- kamera, hurok ---------- */
function meret() {
  const w = vaszon.clientWidth, h = vaszon.clientHeight; ren.setSize(w, h, false); kam.aspect = w / h;
  const fel = Math.max(C + 2 * D + 2.6, R + 2 * D + 4) / 2, mely = (R + 2 * D + 4.5) / 2 + HR * LH * 0.35;           // a látandó terület fele
  const v = THREE.MathUtils.degToRad(kam.fov / 2), dol = THREE.MathUtils.degToRad(58 - Math.min(22, Math.max(0, (HR * LH - R * 0.5) * 4)));  // magas, keskeny falatnál laposabb nézet
  const tav = Math.max(fel / (Math.tan(v) * kam.aspect), mely * Math.sin(dol) / Math.tan(v) + mely * Math.cos(dol) * 0.3) * 1.04;
  kam.position.set(0, Math.sin(dol) * tav + HR * LH * 0.3, Math.cos(dol) * tav + 1.2); kam.lookAt(0, HR * LH * 0.3, 1.2); kam.updateProjectionMatrix();
}
let elozo = 0;
let megallt = false;  // csak teszthez (képernyőkép)
function hurok(t) { const dt = Math.min(0.05, (t - elozo) / 1000 || 0); elozo = t; if (!megallt) frissit(dt); rajz3d(); ren.render(jel, kam); requestAnimationFrame(hurok); }
addEventListener('resize', meret);
nemitFrissit(); morzsiRajz(); uj(); meret(); bemutato(); requestAnimationFrame(hurok);

/* ---------- teszteléshez ---------- */
window.F = {
  allapot: () => ({ maradek: maradek(), vege, helyek: helyek.map(h => h && h.szin + h.db), uton: uton.length + varo.length }),
  sim(mp) { for (let i = 0; i < mp * 60; i++) frissit(1 / 60); rajz3d(); ren.render(jel, kam); },
  uj, nemit() { nemitva = true; }, fedoKi() { fedoBe(false); }, megall() { megallt = true; },
  okos() {  // egy jó lépés (teszthez): aki mindent meg tud enni, különben aki a legtöbbet
    const jl = [];
    helyek.forEach((cs, i) => cs && cs.all !== 'helyre' && jl.push({ cs, h: { tip: 'hely', i } })); sorok.forEach((o, i) => o[0] && jl.push({ cs: o[0], h: { tip: 'sor', i } }));
    jl.forEach(j => j.ev = korSzim(masol(racs), j.cs.szin, j.cs.db));
    jl.sort((a, b) => ((b.ev > 0 && b.ev >= b.cs.db) - (a.ev > 0 && a.ev >= a.cs.db)) || (b.ev - a.ev));
    if (jl[0]) kuld(jl[0].cs, jl[0].h);
  },
  kuldSor(i) { if (sorok[i][0]) kuld(sorok[i][0], { tip: 'sor', i }); },
  kuldSzin(k) { const i = sorok.findIndex(o => o[0] && o[0].szin === k); if (i >= 0) kuld(sorok[i][0], { tip: 'sor', i }); },
  auto(mag) {
    nemitva = true; uj(mag); let lepes = 0;
    while (!vege && lepes < 600) {
      lepes++; const jl = [];
      helyek.forEach((cs, i) => cs && jl.push({ cs, h: { tip: 'hely', i } })); sorok.forEach((o, i) => o[0] && jl.push({ cs: o[0], h: { tip: 'sor', i } }));
      if (!jl.length) break;
      jl.forEach(j => j.ev = korSzim(masol(racs), j.cs.szin, j.cs.db));  // mohó: a legtöbbet evő
      jl.sort((a, b) => ((b.ev > 0 && b.ev >= b.cs.db) - (a.ev > 0 && a.ev >= a.cs.db)) || (b.ev - a.ev));  // előbb aki mindent meg tud enni
      let v = jl[0];
      if (v.ev === 0) { v = jl.find(j => j.h.tip === 'sor'); if (!v || !helyek.includes(null)) break; }  // senki nem tud enni: a sorból ásunk tovább
      kuld(v.cs, v.h);
      for (let i = 0; i < 1500 && (uton.length || varo.length) && !vege; i++) frissit(1 / 60);
    }
    for (let i = 0; i < 6000 && hordok.length && !vege; i++) frissit(1 / 60);
    for (let i = 0; i < 60; i++) frissit(1 / 60);
    return { palya: PN, kocka: osszes, nyert: !maradek() && vege, lepes, maradek: maradek(), maxFoglalt, vege, hordo: hordok.length, h0: hordok.slice(0, 2).map(h => [h.fazis, +h.x.toFixed(2), +h.y.toFixed(2), +(h.yy||0).toFixed(2), h.ex && +h.ex.toFixed(2), h.ey && +h.ey.toFixed(2), h.r, h.c, h.z, h.var]) };
  }
};
