// Render video "Kenapa Tambakmu Perlu Panel Surya Crustea?" (Video Model 2)
// Dunia, kamera, dan kartu diambil dari storyboard yang sudah disetujui.
// Waktu tiap gerak kamera dan baris kartu mengikuti transkrip VO (audio/panel-surya-kenapa-perlu/transkrip.json).
// Pemakaian: node video.js [folder-keluaran] [--cek detik,detik,...]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..', '..', '..');
const SB = require(path.join(ROOT, 'hasil', 'storyboard', 'panel-surya-kenapa-perlu', 'sumber', 'storyboard.js'));
const { world, CAM, S, SP, card, judulHook, sun, awan, tag, alur, hp, ring, shadowText, LOGO, PANEL, PROBE, PLN, WATER_Z, W, H, LIME, TEAL } = SB;

const OUT = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : path.join(__dirname, '..');
const CEK = process.argv.includes('--cek') ? process.argv[process.argv.indexOf('--cek') + 1].split(',').map(Number) : null;
const FPS = 30, DUR = 105.0, VO_END = 100.2;

// ---------- bantu waktu ----------
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const fin = (t, a, d = 0.25) => ease(clamp((t - a) / d));
const win = (t, a, b, d = 0.3) => Math.min(fin(t, a, d), 1 - fin(t, b - d, d));
const G = (a, inner) => (a <= 0.001 ? '' : a >= 0.999 ? inner : `<g opacity="${a.toFixed(3)}">${inner}</g>`);
// kartu tumbuh: hanya baris yang sudah mulai yang ikut dihitung tingginya
const rows = (t, list) => { const r = list.filter(([at]) => t >= at).map(([at, x]) => ({ ...x, a: fin(t, at) })); return r.length ? r : list.slice(0, 1).map(([, x]) => ({ ...x, a: 0 })); };
const pulse = (t) => 1 + 0.06 * Math.sin(t * 6);

// ---------- kamera: mulai ±0,15 dtk sebelum kata pemicu ----------
const KAM = [
  [0, 'utuh', 0],
  [11.79, 'panel', 1.3],      // "Pertama"
  [20.15, 'jauh', 1.4],       // "Banyak"
  [29.85, 'ebii', 1.3],       // "Contoh"
  [43.17, 'air', 1.3],        // "Karena"
  [53.37, 'matahari', 1.3],   // "Sekarang"
  [80.05, 'utuh', 1.5],       // "Jadi"
  [88.03, 'komentar', 1.0],   // "Tapi"
  [100.3, 'utuh', 1.2],       // loop
];
const KEYS = ['fx', 'fy', 'fz', 'z', 'cy'];
function kamera(t) {
  let cur = { ...CAM[KAM[0][1]] };
  for (let i = 1; i < KAM.length; i++) {
    const [t0, nama, d] = KAM[i];
    if (t < t0) break;
    const k = ease(clamp((t - t0) / d)), to = CAM[nama], from = { ...cur };
    for (const key of KEYS) cur[key] = from[key] + (to[key] - from[key]) * k;
  }
  return cur;
}
// kamera bergerak pelan (drift) saat diam supaya dunia terasa hidup
const drift = (c, t) => ({ ...c, z: c.z * (1 + 0.012 * Math.sin(t * 0.35)) });

// ---------- lapisan per waktu ----------
function lapisan(t, c) {
  let s = '';
  // 1. Hook
  s += G(win(t, 0, 4.45, 0.35), judulHook());
  // 2. Keberatan
  const tg = [[4.58, 'Mahal?', 210], [6.18, 'Ribet?', 210], [6.84, 'Kalau mendung?', 300]];
  tg.forEach(([at, txt, w], i) => {
    const a = Math.min(fin(t, at, 0.2), 1 - fin(t, 8.55, 0.3)), sc = 0.7 + 0.3 * ease(clamp((t - at) / 0.25));
    const x = 200 + i * 290, y = 620 + (i % 2) * 100;
    if (a > 0) s += `<g opacity="${a.toFixed(3)}" transform="translate(${x} ${y - 12}) scale(${sc.toFixed(3)}) translate(${-x} ${-(y - 12)})">${tag(x, y, txt, '#1F2A2E', LIME, w)}</g>`;
  });
  // 3. Janji: kalkulator
  const aj = win(t, 8.8, 11.85, 0.3);
  if (aj > 0) {
    let k = `<rect x="350" y="400" width="380" height="470" rx="28" fill="#1F2A2E" opacity=".94"/><rect x="380" y="430" width="320" height="90" rx="10" fill="#0f1619"/><text x="680" y="495" font-family="Poppins" font-weight="700" font-size="54" text-anchor="end" fill="${LIME}">kWh ?</text>`;
    const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '=', '+'];
    const tekan = Math.floor((t - 9.1) / 0.28);
    keys.forEach((kk, i) => { const x = 380 + (i % 4) * 82, y = 540 + Math.floor(i / 4) * 80; const op = i % 4 === 3 || kk === '='; const on = tekan >= 0 && (tekan * 7) % 16 === i; k += `<rect x="${x}" y="${y}" width="72" height="68" rx="10" fill="${on ? '#fff' : op ? LIME : '#3a484d'}"/><text x="${x + 36}" y="${y + 46}" font-family="Poppins" font-weight="600" font-size="30" text-anchor="middle" fill="${op || on ? '#1F2A2E' : '#fff'}">${kk}</text>`; });
    k += G(fin(t, 9.44), shadowText(540, 970, 60, 'Kita bahas *satu-satu*'));
    s += `<g opacity="${aj.toFixed(3)}" transform="translate(0 ${((1 - fin(t, 8.8, 0.35)) * 40).toFixed(1)})">${k}</g>`;
  }
  // 4. Luruskan
  s += G(win(t, 11.94, 20.2), card(rows(t, [[12.0, { t: 'judul', s: 'Panel surya di tambak' }], [14.48, { t: 'mono', s: 'bukan cuma soal hemat' }], [16.6, { t: 'garis' }], [18.08, { t: 'besar', s: 'Alat tetap nyala', size: 70 }]])) +
    G(fin(t, 18.08), ring(SP(c, 20, -1060), 95 * pulse(t))));
  // 5. Alasan 1: dekat alat
  {
    const a = win(t, 20.3, 29.9), A = S(c, PLN[0], PLN[1], 245), B = S(c, 780, 250, 100);
    const kp = ease(clamp((t - 22.64) / 1.2)), E = [A[0] + (B[0] - A[0]) * kp, A[1] + (B[1] - A[1]) * kp];
    let k = card(rows(t, [[20.4, { t: 'judul', s: 'Tarik kabel dari tiang PLN' }], [23.12, { t: 'baris', l: 'Jarak', v: 'ratusan meter' }], [24.02, { t: 'baris', l: 'Biaya & tenaga', v: 'mahal, ribet' }], [26.02, { t: 'garis' }], [28.86, { t: 'besar', s: 'Panel: dekat alat', size: 62 }]]));
    if (t > 22.64) k += `<line x1="${A[0].toFixed(1)}" y1="${A[1].toFixed(1)}" x2="${E[0].toFixed(1)}" y2="${E[1].toFixed(1)}" stroke="#e5484d" stroke-width="${(9 * c.z).toFixed(1)}" stroke-dasharray="${(26 * c.z).toFixed(1)} ${(20 * c.z).toFixed(1)}" stroke-linecap="round" opacity=".95"/>`;
    k += G(fin(t, 23.12), tag((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 30, 'ratusan meter', '#e5484d', '#fff', 270));
    k += G(fin(t, 28.86), ring(SP(c, 20, -700), 70 * pulse(t)));
    s += G(a, k);
  }
  // 6. Alasan 2: EBII 24 jam
  {
    const a = win(t, 30.0, 43.2);
    let k = card(rows(t, [[30.05, { t: 'judul', s: 'Sensor EBII · *24 jam*' }], [32.48, { t: 'baris', l: 'Memantau', v: 'suhu · pH · DO · salinitas' }], [38.04, { t: 'garis' }], [40.1, { t: 'mono', s: 'tetap kerja walau PLN padam' }], [38.3, { t: 'spasi', h: 150 }]]));
    const al = alur(525).split('<rect x=');      // [kosong, panel, baterai, ebii]
    [38.38, 39.26, 40.1].forEach((at, i) => { k += G(fin(t, at), '<rect x=' + al[i + 1]); });
    k += G(fin(t, 30.86), ring(S(c, PROBE[0], PROBE[1], WATER_Z + 50), 52 * pulse(t)));
    s += G(a, k);
  }
  // 7. Alasan 3: malam
  {
    const a = win(t, 43.32, 53.45);
    const isi = `<text x="150" y="1132" font-family="Poppins" font-weight="700" font-size="22" fill="${TEAL}">Crustea · EBII</text>` +
      `<rect x="134" y="1150" width="222" height="120" rx="12" fill="#fde8e8"/><text x="150" y="1186" font-family="Poppins" font-weight="700" font-size="22" fill="#c0392b">⚠ DO turun</text><text x="150" y="1222" font-family="Poppins" font-size="19" fill="#33414a">Kolam 1 · 3,6 mg/L</text><text x="150" y="1252" font-family="IBM Plex Mono" font-size="15" fill="#7a868a">02.14 · baru saja</text>`;
    let k = card(rows(t, [[43.4, { t: 'judul', s: 'Bahaya sering datang *malam*' }], [46.08, { t: 'baris', l: 'Batas DO ikan (SOP)', v: '4 mg/L' }], [46.92, { t: 'garis' }], [47.08, { t: 'besar', s: 'DO < 4', u: ' mg/L' }], [50.48, { t: 'mono', s: 'EBII langsung kirim peringatan ke HP' }]]));
    const ph = fin(t, 50.48, 0.45), getar = t > 50.9 && t < 51.6 ? Math.sin(t * 90) * 4 : 0;
    if (ph > 0) k += `<g opacity="${ph.toFixed(3)}" transform="translate(${getar.toFixed(1)} ${((1 - ph) * 320).toFixed(1)})">${hp(120, 1080, isi)}</g>`;
    k += G(fin(t, 46.08), ring(S(c, PROBE[0], PROBE[1], WATER_Z + 50), 52 * pulse(t)));
    s += G(a, k);
  }
  // 8. Alasan 4: hitung hemat
  s += G(win(t, 53.52, 74.4, 0.5), sun(890, 900 - 20 * fin(t, 53.5, 1.5)));
  s += G(win(t, 53.52, 74.1), card(rows(t, [[53.6, { t: 'judul', s: 'Hitung hemat · 1 panel' }], [55.48, { t: 'baris', l: 'Panel', v: '550 Wp' }], [57.44, { t: 'baris', l: 'Matahari efektif', v: '4,5 jam' }], [60.0, { t: 'baris', l: 'Efisiensi', v: '80%' }], [62.02, { t: 'garis' }], [63.2, { t: 'besar', s: '≈ 2', u: ' kWh/hari' }], [69.82, { t: 'baris', l: '× 30 hari × Rp1.445', v: '≈ Rp87 rb/bulan' }], [70.4, { t: 'mono', s: 'angka contoh – menunggu spesifikasi panel' }]])));
  // 9. Mendung
  {
    const a = win(t, 74.12, 80.2), gx = (t - 74) * 14;
    let k = G(a, awan(860 - gx, 880, 1.1, '#eef2f4') + awan(300 + gx * 0.6, 960, 0.8, '#e3e9ec'));
    k += G(a, card(rows(t, [[74.2, { t: 'judul', s: 'Kalau mendung?' }], [75.24, { t: 'bar', v: 1, l: 'cerah' }], [77.04, { t: 'bar', v: 0.4, l: 'mendung: tetap ada, lebih kecil' }], [78.24, { t: 'garis' }], [78.24, { t: 'besar', s: 'Baterai', u: ' jadi cadangan', size: 70 }]])));
    s += k;
  }
  // 10. Rekap
  s += G(win(t, 80.2, 88.15), card([{ t: 'judul', s: 'Kenapa panel surya Crustea', a: fin(t, 80.25) }, { t: 'grid', items: [['Alasan 1', 'Dekat alat', 'tanpa tarik kabel', fin(t, 81.2)], ['Alasan 2', '24 jam', 'EBII tetap nyala', fin(t, 82.24)], ['Alasan 3', 'Ke HP', 'peringatan DO', fin(t, 84.34)], ['Alasan 4', 'Matahari', 'listrik tanpa tagihan', fin(t, 85.86)]] }]));
  // 11–12. Umpan komentar + CTA
  {
    const a = win(t, 88.18, 100.35), full = '2 kolam, 1 EBII, 4 kincir…', n = Math.floor(clamp((t - 91.7) / 3.2) * full.length), ketik = full.slice(0, n);
    const s1 = ketik.slice(0, 16), s2 = ketik.slice(16).trim();
    const list = [[88.2, { t: 'judul2', s: 'Tambakmu butuh' }], [88.64, { t: 'judul2', s: '*panel berapa*?' }], [90.48, { t: 'mono', s: 'Tulis alatmu di komentar ↓' }], [90.94, { t: 'komentar', s1, s2 }]];
    if (t >= 96.0) list.push([96.14, { t: 'ikon' }]);
    s += G(a, card(rows(t, list)));
  }
  // 13. Loop
  s += G(fin(t, 100.4, 0.6), judulHook());
  return s;
}

// suasana: n = malam, m = mendung
const malam = (t) => win(t, 43.2, 54.0, 1.0);
const mendung = (t) => win(t, 74.0, 80.6, 1.0);
const mix = (a, b, k) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const DAY = ['#bfe3ee', '#e4f3f1', '#f4f8f2'], NIGHT = ['#0d1f2e', '#183447', '#22404f'], CLOUD = ['#c9d5da', '#e1e8ea', '#eef2f1'];

// ---------- dunia statis (dibuat sekali) ----------
function seed() { let sd = 7; Math.random = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); }
seed(); const W0 = world({});
seed(); const WG = world({ glow: true });
let bintang = ''; seed(); for (let i = 0; i < 26; i++) bintang += `<circle cx="${(Math.random() * W).toFixed(0)}" cy="${(160 + Math.random() * 900).toFixed(0)}" r="${(1 + Math.random() * 2).toFixed(1)}" fill="#fff" opacity=".7"/>`;

const PAGE = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop id="s0" offset="0"/><stop id="s1" offset=".6"/><stop id="s2" offset="1"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<g id="bintang" opacity="0">${bintang}<circle cx="880" cy="860" r="44" fill="#f4f1d0"/><circle id="sabit" cx="900" cy="848" r="40" fill="#183447"/></g>
<g id="kam"><g id="w0">${W0}</g><g id="wg" style="display:none">${WG}</g></g>
<rect id="gelap" width="${W}" height="${H}" fill="#0b1a2e" opacity="0"/>
<circle id="layar" r="60" fill="#BDEBF2" opacity="0"/>
<rect id="abu" width="${W}" height="${H}" fill="#5c6b72" opacity="0"/>
<text id="label" x="60" y="256" font-family="IBM Plex Mono" font-weight="600" font-size="24" fill="#3d5058" letter-spacing="2">TAMBAK · PANEL SURYA</text>
<image href="${LOGO}" x="750" y="224" width="190" height="${(190 * 329 / 1111).toFixed(1)}"/>
<g id="ov"></g></svg>`;

function keadaan(t) {
  const c = drift(kamera(t), t), f = SB.camT(c), n = malam(t), m = mendung(t);
  const sky = DAY.map((d, i) => mix(mix(d, CLOUD[i], m), NIGHT[i], n));
  const glow = (t >= 38.38 && t < 43.3) || (t >= 53.52 && t < 74.1);
  const mn = SP(c, 4, -560);
  return { f, sky, n, m, glow, mn, label: mix('#3d5058', '#c9d6db', n), ov: lapisan(t, c) };
}

// ---------- jadwal SFX untuk audio ----------
function jadwalSfx() {
  const pop = [4.58, 6.18, 6.84, 9.44, 12.0, 14.48, 16.6, 20.4, 23.12, 24.02, 26.02, 30.05, 32.48, 38.38, 39.26, 40.1, 43.4, 46.08, 50.48, 53.6, 55.48, 57.44, 60.0, 74.2, 75.24, 77.04, 80.25, 81.2, 82.24, 84.34, 85.86, 88.2, 88.64, 90.48, 96.14, 97.02, 97.64];
  const ding = [18.08, 28.86, 47.08, 63.2, 69.82, 78.24];
  const whoosh = KAM.slice(1).map((k) => k[0]);
  const tick = []; for (let x = 9.1; x < 11.7; x += 0.28) tick.push(+x.toFixed(2));
  for (let x = 91.7; x < 94.9; x += 0.13) tick.push(+x.toFixed(2));
  const buzz = [50.9];
  return { pop, ding, whoosh, tick, buzz };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'sfx.json'), JSON.stringify(jadwalSfx()));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=IBM+Plex+Mono:wght@400;600&display=block" rel="stylesheet"><style>body{margin:0;overflow:hidden}</style></head><body>${PAGE}</body></html>`);
  await page.evaluate(async () => { await Promise.all(['400 30px Poppins', '600 30px Poppins', '700 30px Poppins', '400 20px "IBM Plex Mono"', '600 20px "IBM Plex Mono"'].map((f) => document.fonts.load(f))); });
  const terap = (k) => page.evaluate((k) => {
    const $ = (id) => document.getElementById(id);
    $('kam').setAttribute('transform', k.f);
    ['s0', 's1', 's2'].forEach((id, i) => $(id).setAttribute('stop-color', k.sky[i]));
    $('sabit').setAttribute('fill', k.sky[1]);
    $('bintang').setAttribute('opacity', k.n);
    $('gelap').setAttribute('opacity', 0.5 * k.n);
    $('layar').setAttribute('cx', k.mn[0]); $('layar').setAttribute('cy', k.mn[1]); $('layar').setAttribute('opacity', 0.35 * k.n);
    $('abu').setAttribute('opacity', 0.18 * k.m);
    $('label').setAttribute('fill', k.label);
    $('w0').style.display = k.glow ? 'none' : ''; $('wg').style.display = k.glow ? '' : 'none';
    $('ov').innerHTML = k.ov;
  }, k);

  if (CEK) {
    for (const t of CEK) { await terap(keadaan(t)); await page.screenshot({ path: path.join(OUT, `cek-${t.toFixed(1)}.png`) }); }
    await browser.close(); console.log('cek', CEK.length); return;
  }
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', path.join(OUT, 'video-tanpa-suara.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = Math.round(DUR * FPS);
  for (let i = 0; i < N; i++) {
    await terap(keadaan(i / FPS));
    const buf = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 300 === 0) console.log('frame', i, '/', N);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await browser.close();
  console.log('ok', N, 'frame');
})();
