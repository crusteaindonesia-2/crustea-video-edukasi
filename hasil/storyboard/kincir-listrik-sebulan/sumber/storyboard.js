// Storyboard "4 Kincir di Tambak, Listriknya Habis Berapa Sebulan?" (Video Model 2)
// Pemakaian: node storyboard.js [folder-keluaran]
// Menghasilkan frame-01.png ... frame-14.png (1080x1920) dengan satu dunia isometrik + kamera.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = process.argv[2] || path.join(__dirname, '..');
// Karakter resmi proyek (lihat karakter.md / gaya.md)
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const BA = require(path.join(ROOT, 'karakter', 'brush-aerator.js'));
const SE = require(path.join(ROOT, 'karakter', 'smart-energy.js'));
const PS = require(path.join(ROOT, 'karakter', 'panel-surya.js'));
const EB = require(path.join(ROOT, 'karakter', 'ebii-system.js'));
const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'assets', 'crustea-logo.png')).toString('base64');
const AER_IMG = BA.brushAeratorKolam({ lebar: 140 });          // gambar model kolam milik pengguna
const SE_IMG = SE.smartEnergy({ nyala: true, nilai: { v: 230, a: 2.6, kwh: 7.2 } });
const PS_IMG = PS.panelSurya({ pose: 'tiga_perempat', monitor: true });   // panel surya + monitor EBII
const PROBE_IMG = EB.probe({ pose: 'depan' });
const SE_S = 0.19, PS_S = 0.2, PR_S = 0.12;
const W = 1080, H = 1920;
const LIME = '#ACCA37', TEAL = '#05546A', SAGE = '#658D64';
const C = Math.cos(Math.PI / 6);

// ---------- proyeksi isometrik ----------
const P = (x, y, z = 0) => [(x - y) * C, (x + y) * 0.5 - z];
const pt = (p) => p[0].toFixed(1) + ',' + p[1].toFixed(1);
const poly = (ps, fill, extra = '') => `<polygon points="${ps.map((p) => pt(P(...p))).join(' ')}" fill="${fill}" ${extra}/>`;
const line = (a, b, stroke, w, extra = '') => { const p = P(...a), q = P(...b); return `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`; };
// bidang y = konstan, koordinat gambar (x, -z)
const onY = (y, inner) => `<g transform="matrix(${C},0.5,0,1,${-C * y},${y / 2})">${inner}</g>`;
// bidang x = konstan, koordinat gambar (-y, -z)
const onX = (x, inner) => `<g transform="matrix(${C},-0.5,0,1,${C * x},${x / 2})">${inner}</g>`;

function box(x0, y0, x1, y1, z0, z1, top, faceY, faceX) {
  return poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], top) +
    poly([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], faceY) +
    poly([[x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0]], faceX);
}

// ---------- isi dunia ----------
const AER = [[260, 320], [500, 320], [260, 560], [500, 560]];
const WATER_Z = -22;

function tree(x, y, s = 1) {
  const c = P(x, y, 46 * s);
  return box(x - 4, y - 4, x + 4, y + 4, 0, 30 * s, '#8a6244', '#7a5338', '#6b4730') +
    `<circle cx="${c[0]}" cy="${c[1] + 6}" r="${30 * s}" fill="#6fa35a"/>` +
    `<circle cx="${c[0] - 10 * s}" cy="${c[1] - 6 * s}" r="${22 * s}" fill="#8cc06b"/>` +
    `<circle cx="${c[0] + 12 * s}" cy="${c[1] - 2 * s}" r="${18 * s}" fill="#7db362"/>` +
    `<circle cx="${c[0] - 14 * s}" cy="${c[1] - 12 * s}" r="${8 * s}" fill="#b4dd8f" opacity=".8"/>`;
}

// Brush Aerator = gambar model kolam milik pengguna (karakter/brush-aerator.js -> brushAeratorKolam), tidak diubah.
// Ditaruh tegak menghadap kamera (billboard) di permukaan air; hanya ditambah riak dan percikan di sekitarnya.
const AER_TINGGI_MOTOR = 66;   // jarak motor di atas titik pijak gambar (px dunia), untuk cincin/panah
function aerator(x, y, glow = false) {
  let s = '';
  const r = P(x, y, WATER_Z);
  s += `<ellipse cx="${r[0]}" cy="${r[1] - 6}" rx="84" ry="32" fill="#e9fbfb" opacity=".55"/>`;
  if (glow) s += `<ellipse cx="${r[0]}" cy="${r[1] - 6}" rx="92" ry="36" fill="none" stroke="${LIME}" stroke-width="6"/>`;
  for (let i = 0; i < 6; i++) {
    const p = P(x - 40 + i * 16, y + (i % 2 ? 19 : -19), WATER_Z);
    s += `<ellipse cx="${p[0]}" cy="${p[1]}" rx="13" ry="5" fill="#fff" opacity=".6"/>`;
  }
  s += `<g transform="translate(${r[0].toFixed(1)} ${(r[1] + 10).toFixed(1)})">${AER_IMG.svg}</g>`;
  for (let i = 0; i < 6; i++) {
    const px = r[0] - 56 + Math.random() * 112, py = r[1] - 28 - Math.random() * 42;
    s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(2 + Math.random() * 2.5).toFixed(1)}" fill="#fff" stroke="#5cbcb8" stroke-width="1" opacity=".9"/>`;
  }
  return s;
}

// Panel surya (karakter/panel-surya.js) dengan monitor EBII di tiangnya, berdiri di pematang,
// dan probe EBII (karakter/ebii-system.js) tercelup di kolam.
function ebiiPanel() {
  const base = P(70, 520, 0), pr = P(185, 430, WATER_Z + 30), muka = P(185, 430, WATER_Z);
  let s = `<ellipse cx="${base[0]}" cy="${base[1]}" rx="30" ry="10" fill="#000" opacity=".12"/>`;
  s += `<g transform="translate(${base[0].toFixed(1)} ${base[1].toFixed(1)}) scale(${PS_S})">${PS_IMG.svg}</g>`;
  // kabel monitor -> probe
  const m = [base[0] + 6, base[1] - 470 * PS_S];
  s += `<path d="M${m[0].toFixed(1)} ${m[1].toFixed(1)} C${(m[0] + 30).toFixed(1)} ${(m[1] + 60).toFixed(1)} ${(pr[0] - 30).toFixed(1)} ${(pr[1] - 60).toFixed(1)} ${pr[0].toFixed(1)} ${(pr[1] - 4).toFixed(1)}" fill="none" stroke="#101719" stroke-width="3" stroke-linecap="round"/>`;
  s += `<g transform="translate(${pr[0].toFixed(1)} ${pr[1].toFixed(1)}) scale(${PR_S})">${PROBE_IMG.svg}</g>`;
  // bagian probe di bawah air tertutup air
  s += `<rect x="${(muka[0] - 18).toFixed(1)}" y="${(muka[1] - 2).toFixed(1)}" width="36" height="40" fill="#5cbcb8" opacity=".85"/>`;
  s += `<ellipse cx="${muka[0].toFixed(1)}" cy="${(muka[1] - 2).toFixed(1)}" rx="20" ry="6" fill="none" stroke="#e8fffd" stroke-width="2"/>`;
  return s;
}

function hut(opt) {
  let s = box(700, 90, 860, 250, 0, 120, '#efe4cf', '#f6eedf', '#e3d5bc');
  s += box(686, 76, 874, 264, 120, 134, '#2f7f93', TEAL, '#043f50');
  // muka depan (y = 250): pintu, kalender, jam
  s += onY(250,
    `<rect x="712" y="-82" width="40" height="82" fill="#a0704c"/><circle cx="745" cy="-40" r="2.5" fill="#f3d27a"/>` +
    `<rect x="768" y="-90" width="44" height="52" fill="#fff" stroke="${opt.cal ? LIME : '#cfc3ad'}" stroke-width="${opt.cal ? 4 : 1.5}"/>` +
    `<rect x="768" y="-90" width="44" height="11" fill="#d9534f"/>` +
    `<text x="790" y="-49" font-family="Poppins" font-weight="700" font-size="22" text-anchor="middle" fill="#33414a">30</text>` +
    `<circle cx="838" cy="-94" r="14" fill="#fff" stroke="${opt.clock ? LIME : '#33414a'}" stroke-width="${opt.clock ? 4 : 2}"/>` +
    `<line x1="838" y1="-94" x2="838" y2="-104" stroke="#33414a" stroke-width="2"/><line x1="838" y1="-94" x2="845" y2="-94" stroke="#33414a" stroke-width="2"/>`);
  // muka kanan (x = 860): meteran PLN
  s += onX(860,
    `<rect x="-205" y="-104" width="50" height="58" rx="4" fill="#f7f7f2" stroke="${opt.meter ? LIME : '#9aa5a9'}" stroke-width="${opt.meter ? 4 : 1.5}"/>` +
    `<rect x="-200" y="-96" width="40" height="15" fill="#1d2b30"/>` +
    `<text x="-180" y="-84.5" font-family="IBM Plex Mono" font-size="10" text-anchor="middle" fill="${LIME}">0216.0</text>` +
    `<text x="-180" y="-66" font-family="IBM Plex Mono" font-size="8" text-anchor="middle" fill="#33414a">kWh</text>` +
    `<rect x="-120" y="-88" width="26" height="40" fill="#cfe7ee" stroke="#b9cfd6"/>`);
  return s;
}

function pole(opt) {
  let s = box(755, 425, 765, 435, 0, 280, '#b9c1c4', '#9aa4a8', '#87939a');
  s += box(735, 427, 785, 433, 262, 268, '#9aa4a8', '#87939a', '#7b878c');
  s += line([740, 430, 268], [740, 430, 278], '#5d6b70', 3) + line([780, 430, 268], [780, 430, 278], '#5d6b70', 3);
  // kabel ke gubuk
  s += line([760, 430, 270], [860, 200, 110], '#33414a', 1.6, 'opacity=".7"');
  // kotak Smart Energy (karakter/smart-energy.js), terpasang di tiang
  const b = P(770, 440, 100);
  if (opt.se) s += `<rect x="${(b[0] - SE_IMG.w * SE_S / 2 - 10).toFixed(1)}" y="${(b[1] - SE_IMG.h * SE_S - 10).toFixed(1)}" width="${(SE_IMG.w * SE_S + 20).toFixed(1)}" height="${(SE_IMG.h * SE_S + 20).toFixed(1)}" rx="10" fill="none" stroke="${LIME}" stroke-width="4"/>`;
  s += `<g transform="translate(${b[0].toFixed(1)} ${b[1].toFixed(1)}) scale(${SE_S})">${SE_IMG.svg}</g>`;
  return s;
}

function cables(glow) {
  const col = glow ? LIME : '#33414a', w = glow ? 3.2 : 2, ex = glow ? 'opacity=".95"' : 'opacity=".75"';
  let s = line([765, 440, 100], [765, 440, 2], col, w, ex) + line([765, 440, 2], [648, 440, 2], col, w, ex);
  for (const [x, y] of AER) s += line([648, 440, 2], [x + 30, y, WATER_Z + 20], col, w, ex);
  return s;
}

function world(opt = {}) {
  let s = '';
  const sh = P(450, 450, -150);
  s += `<ellipse cx="${sh[0]}" cy="${sh[1] + 60}" rx="760" ry="150" fill="#8fb3b8" opacity=".25"/>`;
  // balok tanah melayang
  s += box(0, 0, 900, 900, -140, -18, '#000', '#b07d56', '#99694a');
  s += poly([[0, 900, -70], [900, 900, -70], [900, 900, -140], [0, 900, -140]], '#8a5a3c');
  s += poly([[900, 0, -70], [900, 900, -70], [900, 900, -140], [900, 0, -140]], '#7a4f35');
  s += box(0, 0, 900, 900, -18, 0, '#a9d28c', '#86b96d', '#77a961');
  // jalan pematang + lubang kolam
  s += poly([[110, 170, 0], [650, 170, 0], [650, 710, 0], [110, 710, 0]], '#d9c49a');
  s += poly([[140, 200, WATER_Z], [620, 200, WATER_Z], [620, 680, WATER_Z], [140, 680, WATER_Z]], '#5cbcb8');
  s += poly([[160, 230, WATER_Z], [600, 230, WATER_Z], [600, 660, WATER_Z], [160, 660, WATER_Z]], '#6fcac4');
  for (let i = 0; i < 9; i++) {
    const a = 180 + i * 48;
    s += line([170, a, WATER_Z], [230 + (i % 3) * 30, a, WATER_Z], '#e8fffd', 2, 'opacity=".55"');
  }
  s += poly([[140, 200, 0], [140, 680, 0], [140, 680, WATER_Z], [140, 200, WATER_Z]], '#9c6b48');
  s += poly([[140, 200, 0], [620, 200, 0], [620, 200, WATER_Z], [140, 200, WATER_Z]], '#b5825c');
  // objek, urut dari belakang ke depan
  s += tree(70, 90, 1.1) + tree(260, 70, 0.9);
  s += cables(opt.cable);
  s += ebiiPanel();
  AER.forEach(([x, y], i) => { s += aerator(x, y, opt.aerGlow === i || opt.aerGlow === 'all'); });
  s += hut(opt);
  s += pole(opt);
  s += tree(60, 820, 1.2) + tree(860, 620, 1) + tree(820, 840, 1.25) + tree(330, 860, 0.85);
  return s;
}

// ---------- kamera ----------
const CAM = {
  utuh: { fx: 450, fy: 450, fz: 0, z: 0.62, cy: 1100 },
  meteran: { fx: 860, fy: 175, fz: 75, z: 1.7, cy: 1130 },
  kincir1: { fx: 285, fy: 320, fz: -8, z: 1.8, cy: 1140 },
  jam: { fx: 815, fy: 250, fz: 80, z: 1.6, cy: 1150 },
  kalender: { fx: 790, fy: 250, fz: 62, z: 2.0, cy: 1160 },
  kolam: { fx: 390, fy: 440, fz: -10, z: 0.95, cy: 1150 },
  tiang: { fx: 776, fy: 433, fz: 140, z: 1.9, cy: 1150 },
  komentar: { fx: 450, fy: 450, fz: 0, z: 0.7, cy: 1230 },
};
const S = (cam, x, y, z = 0) => { const p = P(x, y, z), f = P(cam.fx, cam.fy, cam.fz); return [540 + (p[0] - f[0]) * cam.z, cam.cy + (p[1] - f[1]) * cam.z]; };
const camT = (cam) => { const f = P(cam.fx, cam.fy, cam.fz); return `translate(540 ${cam.cy}) scale(${cam.z}) translate(${-f[0]} ${-f[1]})`; };

// ---------- teks & kartu ----------
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fmt = (t) => esc(t).split('*').map((p, i) => (i % 2 ? `<tspan fill="${LIME}">${p}</tspan>` : p)).join('');

function card(rows, x = 100, y = 300, w = 840) {
  const pad = 30; let cy = y + pad, s = '';
  for (const r of rows) {
    if (r.t === 'judul') { s += `<text x="${x + pad}" y="${cy + 30}" font-family="Poppins" font-weight="600" font-size="32" fill="#fff">${fmt(r.s)}</text>`; cy += 50; }
    else if (r.t === 'judul2') { s += `<text x="${x + pad}" y="${cy + 42}" font-family="Poppins" font-weight="700" font-size="44" fill="#fff">${fmt(r.s)}</text>`; cy += 60; }
    else if (r.t === 'baris') {
      s += `<text x="${x + pad}" y="${cy + 30}" font-family="Poppins" font-size="31" fill="#e6ecee"><tspan fill="${LIME}">▪</tspan> ${fmt(r.l)}</text>`;
      s += `<text x="${x + w - pad}" y="${cy + 30}" font-family="Poppins" font-weight="700" font-size="31" text-anchor="end" fill="${LIME}">${esc(r.v)}</text>`; cy += 48;
    }
    else if (r.t === 'besar') {
      s += `<text x="${x + pad}" y="${cy + 78}" font-family="Poppins" font-weight="700" font-size="${r.size || 84}" fill="${LIME}">${esc(r.s)}<tspan font-size="34" font-weight="600" fill="#fff">${esc(r.u || '')}</tspan></text>`; cy += 100;
    }
    else if (r.t === 'mono') { s += `<text x="${x + pad}" y="${cy + 26}" font-family="IBM Plex Mono" font-size="23" fill="#9fb3b8">${esc(r.s)}</text>`; cy += 38; }
    else if (r.t === 'garis') { s += `<line x1="${x + pad}" y1="${cy + 10}" x2="${x + w - pad}" y2="${cy + 10}" stroke="${LIME}" stroke-width="2" opacity=".7"/>`; cy += 22; }
    else if (r.t === 'bar') {
      const bw = w - 2 * pad;
      s += `<rect x="${x + pad}" y="${cy + 8}" width="${bw}" height="16" rx="8" fill="#3a484d"/><rect x="${x + pad}" y="${cy + 8}" width="${bw * r.v}" height="16" rx="8" fill="${LIME}"/>`;
      for (let i = 1; i < 24; i++) s += `<line x1="${x + pad + bw * i / 24}" y1="${cy + 8}" x2="${x + pad + bw * i / 24}" y2="${cy + 24}" stroke="#1F2A2E" stroke-width="1.5" opacity=".6"/>`;
      s += `<text x="${x + pad}" y="${cy + 54}" font-family="IBM Plex Mono" font-size="22" fill="#9fb3b8">${esc(r.l)}</text>`; cy += 66;
    }
    else if (r.t === 'grid') {
      const gw = (w - 2 * pad - 20) / 2, gh = 132;
      r.items.forEach((it, i) => {
        const gx = x + pad + (i % 2) * (gw + 20), gy = cy + Math.floor(i / 2) * (gh + 18);
        s += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="12" fill="#151d20" stroke="${LIME}" stroke-width="1.5" opacity=".95"/>`;
        s += `<text x="${gx + 20}" y="${gy + 36}" font-family="IBM Plex Mono" font-size="21" fill="#9fb3b8">${esc(it[0])}</text>`;
        s += `<text x="${gx + 20}" y="${gy + 92}" font-family="Poppins" font-weight="700" font-size="50" fill="${LIME}">${esc(it[1])}</text>`;
        s += `<text x="${gx + 20}" y="${gy + 120}" font-family="IBM Plex Mono" font-size="19" fill="#9fb3b8">${esc(it[2] || '')}</text>`;
      });
      cy += 2 * gh + 18 + 14;
    }
    else if (r.t === 'komentar') {
      const bh = 150;
      s += `<rect x="${x + pad}" y="${cy + 6}" width="${w - 2 * pad}" height="${bh}" rx="16" fill="#fbfbf6"/>`;
      s += `<circle cx="${x + pad + 34}" cy="${cy + 42}" r="14" fill="${SAGE}"/>`;
      s += `<text x="${x + pad + 58}" y="${cy + 49}" font-family="Poppins" font-weight="600" font-size="21" fill="#33414a">kamu · <tspan font-weight="400" fill="#7a868a">baru saja</tspan></text>`;
      s += `<text x="${x + pad + 24}" y="${cy + 94}" font-family="Poppins" font-size="27" fill="#1d2b30">${esc(r.s1)}</text>`;
      s += `<text x="${x + pad + 24}" y="${cy + 130}" font-family="Poppins" font-size="27" fill="#1d2b30">${esc(r.s2)}<tspan fill="${TEAL}">|</tspan></text>`;
      cy += bh + 20;
    }
    else if (r.t === 'ikon') {
      const items = [['Simpan', 'M-12,-16 h24 v32 l-12,-9 l-12,9 z', '#F5C542'], ['Like', 'M0,14 C-26,-4 -18,-24 0,-12 C18,-24 26,-4 0,14 z', '#e5484d'], ['Kirim', 'M-16,0 L18,-16 L8,16 L2,4 z', '#4cc3e0']];
      items.forEach((it, i) => {
        const ix = x + 140 + i * 280;
        s += `<g transform="translate(${ix} ${cy + 34}) scale(1.4)"><path d="${it[1]}" fill="${it[2]}"/></g>`;
        s += `<text x="${ix}" y="${cy + 98}" font-family="Poppins" font-weight="600" font-size="24" text-anchor="middle" fill="#fff">${it[0]}</text>`;
      });
      cy += 116;
    }
  }
  const h = cy - y + pad - 8;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#1F2A2E" opacity=".88"/>` + s;
}

const ring = (p, r = 46) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke="${LIME}" stroke-width="5" opacity=".95"/><circle cx="${p[0]}" cy="${p[1]}" r="${r + 14}" fill="none" stroke="${LIME}" stroke-width="2" opacity=".45"/>`;
const shadowText = (x, y, size, t, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Poppins" font-weight="700" font-size="${size}" text-anchor="${anchor}" fill="#fff" stroke="#0b1a1f" stroke-opacity=".35" stroke-width="6" paint-order="stroke">${fmt(t)}</text>`;

function judulHook() {
  return `<defs><radialGradient id="vig" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#0b1a1f" stop-opacity=".72"/><stop offset=".65" stop-color="#0b1a1f" stop-opacity=".45"/><stop offset="1" stop-color="#0b1a1f" stop-opacity="0"/></radialGradient></defs>` +
    `<ellipse cx="540" cy="880" rx="560" ry="300" fill="url(#vig)"/>` +
    shadowText(540, 805, 76, '*4 Kincir* di Tambak,') + shadowText(540, 895, 76, 'Listriknya Habis') + shadowText(540, 985, 76, 'Berapa Sebulan?');
}

// ---------- frame ----------
const FR = [
  { n: 1, w: '0–4', b: 'Hook', cam: 'utuh', o: {}, f: () => judulHook() },
  { n: 2, w: '4–7', b: 'Bingung', cam: 'utuh', o: {}, f: (c) => {
      const tags = ['Ratusan ribu?', 'Sejuta?', 'Atau lebih?']; let s = '';
      AER.forEach(([x, y], i) => { const p = S(c, x + 10, y, 70); s += `<circle cx="${p[0]}" cy="${p[1]}" r="30" fill="#F5C542" stroke="#fff" stroke-width="3"/><text x="${p[0]}" y="${p[1] + 13}" font-family="Poppins" font-weight="700" font-size="38" text-anchor="middle" fill="#3b2f00">?</text>`; });
      tags.forEach((t, i) => { const x = 170 + i * 300, y = 640 + (i % 2) * 90; s += `<rect x="${x - 125}" y="${y - 44}" width="250" height="64" rx="32" fill="#1F2A2E" opacity=".88"/><text x="${x}" y="${y}" font-family="Poppins" font-weight="600" font-size="30" text-anchor="middle" fill="${LIME}">${t}</text>`; });
      return s; } },
  { n: 3, w: '7–9', b: 'Janji', cam: 'utuh', o: {}, f: () => {
      let s = `<rect x="350" y="420" width="380" height="470" rx="28" fill="#1F2A2E" opacity=".94"/><rect x="380" y="450" width="320" height="90" rx="10" fill="#0f1619"/><text x="680" y="515" font-family="Poppins" font-weight="700" font-size="54" text-anchor="end" fill="${LIME}">Rp ?</text>`;
      const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '=', '+'];
      keys.forEach((k, i) => { const x = 380 + (i % 4) * 82, y = 560 + Math.floor(i / 4) * 80; const op = i % 4 === 3 || k === '='; s += `<rect x="${x}" y="${y}" width="72" height="68" rx="10" fill="${op ? LIME : '#3a484d'}"/><text x="${x + 36}" y="${y + 46}" font-family="Poppins" font-weight="600" font-size="30" text-anchor="middle" fill="${op ? '#1F2A2E' : '#fff'}">${k}</text>`; });
      return s + shadowText(540, 990, 64, 'Kita hitung *bareng*'); } },
  { n: 4, w: '9–17', b: 'Luruskan', cam: 'meteran', o: { meter: true }, f: (c) => card([{ t: 'judul', s: 'Yang dibayar ke PLN bukan watt' }, { t: 'besar', s: 'kWh = W × jam', size: 76 }, { t: 'mono', s: 'watt = daya · jam = lama nyala' }]) + ring(S(c, 860, 180, 75), 60) },
  { n: 5, w: '17–27', b: 'Langkah 1 · daya', cam: 'kincir1', o: { aerGlow: 0 }, f: (c) => { const m = S(c, 260, 320, WATER_Z); m[1] += (10 - AER_TINGGI_MOTOR) * c.z; return card([{ t: 'judul', s: 'Daya 1 Brush Aerator' }, { t: 'baris', l: 'Di SOP', v: '550–610 W' }, { t: 'garis' }, { t: 'besar', s: '≈ 0,6', u: ' kW' }, { t: 'mono', s: 'dibulatkan 600 W, biar gampang' }]) + `<line x1="540" y1="682" x2="${m[0]}" y2="${m[1] - 40}" stroke="${LIME}" stroke-width="3" stroke-dasharray="8 8"/>` + ring(m, 58); } },
  { n: 6, w: '27–40', b: 'Langkah 2 · jam nyala', cam: 'jam', o: { clock: true }, f: (c) => `<circle cx="880" cy="840" r="70" fill="#ffe08a" opacity=".35"/><circle cx="880" cy="840" r="42" fill="#ffd24d"/>` + card([{ t: 'judul', s: 'Pemakaian sehari' }, { t: 'baris', l: 'Daya', v: '0,6 kW' }, { t: 'baris', l: 'Nyala', v: '12 jam' }, { t: 'bar', v: 0.5, l: '12 dari 24 jam · asumsi, cek di tambakmu' }, { t: 'garis' }, { t: 'besar', s: '= 7,2', u: ' kWh/hari' }]) + ring(S(c, 838, 250, 94), 46) },
  { n: 7, w: '40–50', b: 'Langkah 3 · sebulan', cam: 'kalender', o: { cal: true }, f: (c) => card([{ t: 'judul', s: 'Pemakaian sebulan · 1 kincir' }, { t: 'baris', l: 'Sehari', v: '7,2 kWh' }, { t: 'baris', l: 'Jumlah hari', v: '× 30' }, { t: 'garis' }, { t: 'besar', s: '= 216', u: ' kWh/bulan' }]) + ring(S(c, 790, 250, 64), 70) },
  { n: 8, w: '50–62', b: 'Langkah 4 · rupiah', cam: 'meteran', o: { meter: true }, f: (c) => card([{ t: 'judul', s: 'Biaya sebulan · 1 kincir' }, { t: 'baris', l: 'Energi', v: '216 kWh' }, { t: 'baris', l: 'Tarif', v: 'Rp1.445/kWh' }, { t: 'mono', s: 'tarif perkiraan – perlu dicek' }, { t: 'garis' }, { t: 'besar', s: '≈ Rp312', u: ' rb' }]) + ring(S(c, 860, 180, 75), 60) },
  { n: 9, w: '62–70', b: 'Langkah 5 · 4 kincir', cam: 'kolam', o: { aerGlow: 'all' }, f: (c) => { let s = card([{ t: 'judul', s: '4 kincir' }, { t: 'baris', l: 'Energi', v: '4 × 216 = 864 kWh' }, { t: 'garis' }, { t: 'besar', s: '≈ Rp1,25', u: ' jt/bulan' }]); AER.forEach(([x, y], i) => { const p = S(c, x + 10, y, 60); s += `<circle cx="${p[0]}" cy="${p[1]}" r="26" fill="${LIME}" stroke="#fff" stroke-width="3"/><text x="${p[0]}" y="${p[1] + 11}" font-family="Poppins" font-weight="700" font-size="30" text-anchor="middle" fill="#1F2A2E">${i + 1}</text>`; }); return s; } },
  { n: 10, w: '70–78', b: 'Rekap', cam: 'utuh', o: {}, f: () => card([{ t: 'judul', s: 'Rekap · 1 kincir' }, { t: 'grid', items: [['Daya', '0,6 kW', '550–610 W (SOP)'], ['Nyala', '12 jam', 'per hari · asumsi'], ['Energi', '216 kWh', 'per bulan'], ['Biaya', 'Rp312 rb', 'per bulan']] }, { t: 'judul', s: '4 kincir ≈ *Rp1,25 jt*/bulan' }]) },
  { n: 11, w: '78–86', b: 'Smart Energy', cam: 'tiang', o: { se: true, cable: true }, f: (c) => {
      const ph = `<rect x="120" y="1060" width="250" height="440" rx="34" fill="#1d2b30"/><rect x="134" y="1090" width="222" height="380" rx="18" fill="#f6faf9"/>` +
        `<text x="150" y="1132" font-family="Poppins" font-weight="700" font-size="22" fill="${TEAL}">Smart Energy</text>` +
        `<text x="150" y="1184" font-family="Poppins" font-size="20" fill="#33414a">Kincir 1</text><rect x="276" y="1164" width="64" height="30" rx="15" fill="${LIME}"/><circle cx="324" cy="1179" r="12" fill="#fff"/><text x="246" y="1186" font-family="Poppins" font-weight="700" font-size="16" text-anchor="end" fill="${SAGE}">ON</text>` +
        `<text x="150" y="1236" font-family="Poppins" font-size="20" fill="#33414a">Kincir 2</text><rect x="276" y="1216" width="64" height="30" rx="15" fill="#c9d3d6"/><circle cx="292" cy="1231" r="12" fill="#fff"/><text x="246" y="1238" font-family="Poppins" font-weight="700" font-size="16" text-anchor="end" fill="#8a979b">OFF</text>` +
        `<rect x="150" y="1270" width="190" height="80" rx="12" fill="#e7f1ef"/><text x="164" y="1300" font-family="IBM Plex Mono" font-size="16" fill="#5d6b70">Jadwal</text><text x="164" y="1334" font-family="Poppins" font-weight="700" font-size="22" fill="${TEAL}">18.00–06.00</text>` +
        `<rect x="150" y="1366" width="190" height="80" rx="12" fill="#e7f1ef"/><text x="164" y="1396" font-family="IBM Plex Mono" font-size="16" fill="#5d6b70">Hari ini</text><text x="164" y="1430" font-family="Poppins" font-weight="700" font-size="22" fill="${TEAL}">7,2 kWh</text>`;
      return card([{ t: 'judul', s: 'Smart Energy · contoh tampilan' }, { t: 'baris', l: 'Tegangan', v: '230 V' }, { t: 'baris', l: 'Arus', v: '2,6 A' }, { t: 'baris', l: 'Energi hari ini', v: '7,2 kWh' }, { t: 'mono', s: 'angka asli tiap kincir, langsung di aplikasi' }]) + ph; } },
  { n: 12, w: '86–93', b: 'Umpan komentar', cam: 'komentar', o: {}, f: () => card([{ t: 'judul2', s: 'Mau tambakmu' }, { t: 'judul2', s: '*aku hitungkan* juga?' }, { t: 'mono', s: 'Tulis di komentar ↓' }, { t: 'komentar', s1: '6 kincir, nyala 16 jam.', s2: 'Sebulan berapa?' }]) },
  { n: 13, w: '93–97', b: 'CTA', cam: 'komentar', o: {}, f: () => card([{ t: 'judul2', s: 'Mau tambakmu' }, { t: 'judul2', s: '*aku hitungkan* juga?' }, { t: 'mono', s: 'Tulis di komentar ↓' }, { t: 'komentar', s1: '6 kincir, nyala 16 jam.', s2: 'Sebulan berapa?' }, { t: 'ikon' }]) },
  { n: 14, w: '97–100', b: 'Loop', cam: 'utuh', o: {}, f: () => judulHook() },
];

function frameSVG(fr) {
  const cam = CAM[fr.cam];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ee"/><stop offset=".6" stop-color="#e4f3f1"/><stop offset="1" stop-color="#f4f8f2"/></linearGradient></defs>` +
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>` +
    `<g transform="${camT(cam)}">${world(fr.o)}</g>` +
    `<text x="60" y="256" font-family="IBM Plex Mono" font-weight="600" font-size="24" fill="#3d5058" letter-spacing="2">TAMBAK · 4 KINCIR</text>` +
    `<image href="${LOGO}" x="750" y="224" width="190" height="${(190 * 329 / 1111).toFixed(1)}"/>` +
    fr.f(cam) + `</svg>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=IBM+Plex+Mono:wght@400;600&display=block" rel="stylesheet"><style>body{margin:0}</style></head><body><div id="v"></div></body></html>`);
  await page.evaluate(async () => { await Promise.all(['400 30px Poppins', '600 30px Poppins', '700 30px Poppins', '400 20px "IBM Plex Mono"', '600 20px "IBM Plex Mono"'].map((f) => document.fonts.load(f))); });
  let seed = 7; Math.random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const fr of FR) {
    await page.evaluate((s) => { document.getElementById('v').innerHTML = s; }, frameSVG(fr));
    await page.screenshot({ path: path.join(OUT, `frame-${String(fr.n).padStart(2, '0')}.png`), clip: { x: 0, y: 0, width: W, height: H } });
  }
  fs.writeFileSync(path.join(OUT, 'frames.json'), JSON.stringify(FR.map(({ n, w, b, cam }) => ({ n, w, b, cam })), null, 1));
  await browser.close();
  console.log('ok', FR.length, 'frame');
})();
