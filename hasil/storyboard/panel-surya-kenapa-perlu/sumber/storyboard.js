// Storyboard "Kenapa Tambakmu Perlu Panel Surya Crustea?" (Video Model 2)
// Pemakaian: node storyboard.js [folder-keluaran]
// Menghasilkan frame-01.png ... frame-13.png (1080x1920) dengan satu dunia isometrik + kamera.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = process.argv[2] || path.join(__dirname, '..');
// Karakter resmi proyek (lihat karakter.md / gaya.md)
const ROOT = path.join(__dirname, '..', '..', '..', '..');
const BA = require(path.join(ROOT, 'karakter', 'brush-aerator.js'));
const AER_IMG = BA.brushAeratorKolam({ lebar: 140 });          // gambar model kolam milik pengguna
const PS = require(path.join(ROOT, 'karakter', 'panel-surya.js'));
const EB = require(path.join(ROOT, 'karakter', 'ebii-system.js'));
const LOGO = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'assets', 'crustea-logo.png')).toString('base64');
const PS_IMG = PS.panelSurya({ pose: 'tiga_perempat', monitor: true });   // panel surya + monitor EBII
const PROBE_IMG = EB.probe({ pose: 'depan' });
const PS_S = 0.24, PR_S = 0.13;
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
const WATER_Z = -22;
const PANEL = [760, 470];          // panel surya + monitor EBII di pematang kanan
const PROBE = [585, 500];          // probe EBII di kolam
const PLN = [-650, 150];
const AER = [[280, 300], [440, 580]];  // Brush Aerator di kolam (tidak disambung ke panel)

function aerator(x, y) {
  let s = '';
  const r = P(x, y, WATER_Z);
  s += `<ellipse cx="${r[0]}" cy="${r[1] - 6}" rx="84" ry="32" fill="#e9fbfb" opacity=".55"/>`;
  for (let i = 0; i < 6; i++) { const p = P(x - 40 + i * 16, y + (i % 2 ? 19 : -19), WATER_Z); s += `<ellipse cx="${p[0]}" cy="${p[1]}" rx="13" ry="5" fill="#fff" opacity=".6"/>`; }
  s += `<g transform="translate(${r[0].toFixed(1)} ${(r[1] + 10).toFixed(1)})">${AER_IMG.svg}</g>`;
  for (let i = 0; i < 6; i++) { const px = r[0] - 56 + Math.random() * 112, py = r[1] - 28 - Math.random() * 42; s += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(2 + Math.random() * 2.5).toFixed(1)}" fill="#fff" stroke="#5cbcb8" stroke-width="1" opacity=".9"/>`; }
  return s;
}           // tiang PLN di pulau kecil di kejauhan

function tree(x, y, s = 1) {
  const c = P(x, y, 46 * s);
  return box(x - 4, y - 4, x + 4, y + 4, 0, 30 * s, '#8a6244', '#7a5338', '#6b4730') +
    `<circle cx="${c[0]}" cy="${c[1] + 6}" r="${30 * s}" fill="#6fa35a"/>` +
    `<circle cx="${c[0] - 10 * s}" cy="${c[1] - 6 * s}" r="${22 * s}" fill="#8cc06b"/>` +
    `<circle cx="${c[0] + 12 * s}" cy="${c[1] - 2 * s}" r="${18 * s}" fill="#7db362"/>` +
    `<circle cx="${c[0] - 14 * s}" cy="${c[1] - 12 * s}" r="${8 * s}" fill="#b4dd8f" opacity=".8"/>`;
}

function hut() {
  let s = box(700, 90, 860, 250, 0, 120, '#efe4cf', '#f6eedf', '#e3d5bc');
  s += box(686, 76, 874, 264, 120, 134, '#2f7f93', TEAL, '#043f50');
  s += onY(250, `<rect x="722" y="-82" width="40" height="82" fill="#a0704c"/><circle cx="755" cy="-40" r="2.5" fill="#f3d27a"/>` +
    `<rect x="790" y="-90" width="44" height="38" fill="#cfe7ee" stroke="#b9cfd6"/>`);
  return s;
}

// Tiang PLN jauh di pulau kecil (tambak belum tersambung)
function tiangPLN(opt) {
  const [x, y] = PLN;
  let s = box(x - 90, y - 90, x + 90, y + 90, -70, -14, '#000', '#b07d56', '#99694a');
  s += box(x - 90, y - 90, x + 90, y + 90, -14, 0, '#a9d28c', '#86b96d', '#77a961');
  s += box(x - 5, y - 5, x + 5, y + 5, 0, 260, '#b9c1c4', '#9aa4a8', '#87939a');
  s += box(x - 30, y - 3, x + 30, y + 3, 242, 248, '#9aa4a8', '#87939a', '#7b878c');
  s += tree(x + 50, y + 50, 0.7);
  if (opt.kabelJauh) s += line([x, y, 245], [780, 250, 100], '#e5484d', 9, 'stroke-dasharray="26 20" opacity=".95"');
  return s;
}

function panelEbii(opt) {
  const base = P(PANEL[0], PANEL[1], 0), pr = P(PROBE[0], PROBE[1], WATER_Z + 34), muka = P(PROBE[0], PROBE[1], WATER_Z);
  let s = `<ellipse cx="${base[0]}" cy="${base[1]}" rx="34" ry="11" fill="#000" opacity=".12"/>`;
  s += `<g transform="translate(${base[0].toFixed(1)} ${base[1].toFixed(1)}) scale(${PS_S})">${PS_IMG.svg}</g>`;
  const m = [base[0] + 4, base[1] - 470 * PS_S];
  const kabel = `M${m[0].toFixed(1)} ${m[1].toFixed(1)} C${(m[0] - 30).toFixed(1)} ${(m[1] + 70).toFixed(1)} ${(pr[0] + 40).toFixed(1)} ${(pr[1] - 70).toFixed(1)} ${pr[0].toFixed(1)} ${(pr[1] - 4).toFixed(1)}`;
  s += `<path d="${kabel}" fill="none" stroke="#101719" stroke-width="3" stroke-linecap="round"/>`;
  if (opt.glow) {
    const top = [base[0] + 4, base[1] - 1000 * PS_S];
    s += `<path d="M${top[0].toFixed(1)} ${top[1].toFixed(1)} L${m[0].toFixed(1)} ${(base[1] - 640 * PS_S).toFixed(1)}" stroke="${LIME}" stroke-width="7" stroke-linecap="round" opacity=".9"/>`;
    s += `<path d="${kabel}" fill="none" stroke="${LIME}" stroke-width="6" stroke-linecap="round" opacity=".9"/>`;
  }
  s += `<g transform="translate(${pr[0].toFixed(1)} ${pr[1].toFixed(1)}) scale(${PR_S})">${PROBE_IMG.svg}</g>`;
  s += `<rect x="${(muka[0] - 18).toFixed(1)}" y="${(muka[1] - 2).toFixed(1)}" width="36" height="40" fill="#5cbcb8" opacity=".85"/>`;
  s += `<ellipse cx="${muka[0].toFixed(1)}" cy="${(muka[1] - 2).toFixed(1)}" rx="20" ry="6" fill="none" stroke="#e8fffd" stroke-width="2"/>`;
  return s;
}

function world(opt = {}) {
  let s = '';
  s += tiangPLN(opt);
  const sh = P(450, 450, -150);
  s += `<ellipse cx="${sh[0]}" cy="${sh[1] + 60}" rx="760" ry="150" fill="#8fb3b8" opacity=".25"/>`;
  s += box(0, 0, 900, 900, -140, -18, '#000', '#b07d56', '#99694a');
  s += box(0, 0, 900, 900, -18, 0, '#a9d28c', '#86b96d', '#77a961');
  s += poly([[110, 170, 0], [650, 170, 0], [650, 710, 0], [110, 710, 0]], '#d9c49a');
  s += poly([[140, 200, WATER_Z], [620, 200, WATER_Z], [620, 680, WATER_Z], [140, 680, WATER_Z]], '#5cbcb8');
  s += poly([[160, 230, WATER_Z], [600, 230, WATER_Z], [600, 660, WATER_Z], [160, 660, WATER_Z]], '#6fcac4');
  for (let i = 0; i < 9; i++) { const a = 180 + i * 48; s += line([170, a, WATER_Z], [230 + (i % 3) * 30, a, WATER_Z], '#e8fffd', 2, 'opacity=".55"'); }
  s += poly([[140, 200, 0], [140, 680, 0], [140, 680, WATER_Z], [140, 200, WATER_Z]], '#9c6b48');
  s += poly([[140, 200, 0], [620, 200, 0], [620, 200, WATER_Z], [140, 200, WATER_Z]], '#b5825c');
  s += tree(70, 90, 1.1) + tree(260, 70, 0.9);
  AER.forEach(([x, y]) => { s += aerator(x, y); });
  s += hut();
  s += panelEbii(opt);
  s += tree(60, 820, 1.2) + tree(860, 680, 1) + tree(820, 860, 1.25) + tree(330, 860, 0.85);
  return s;
}

// ---------- kamera ----------
const CAM = {
  utuh: { fx: 400, fy: 420, fz: 0, z: 0.6, cy: 1100 },
  panel: { fx: 760, fy: 470, fz: 140, z: 1.45, cy: 1170 },
  jauh: { fx: 323, fy: 277, fz: 0, z: 0.6, cy: 1260 },
  ebii: { fx: 690, fy: 490, fz: 60, z: 1.7, cy: 1190 },
  air: { fx: 600, fy: 500, fz: 20, z: 1.6, cy: 1230 },
  matahari: { fx: 760, fy: 470, fz: 150, z: 1.15, cy: 1220 },
  komentar: { fx: 400, fy: 420, fz: 0, z: 0.68, cy: 1240 },
};
const S = (cam, x, y, z = 0) => { const p = P(x, y, z), f = P(cam.fx, cam.fy, cam.fz); return [540 + (p[0] - f[0]) * cam.z, cam.cy + (p[1] - f[1]) * cam.z]; };
const camT = (cam) => { const f = P(cam.fx, cam.fy, cam.fz); return `translate(540 ${cam.cy}) scale(${cam.z}) translate(${-f[0]} ${-f[1]})`; };
// titik di layar untuk bagian panel (koordinat modul panel-surya, y ke atas negatif)
const SP = (cam, mx, my) => { const b = S(cam, PANEL[0], PANEL[1], 0); return [b[0] + mx * PS_S * cam.z, b[1] + my * PS_S * cam.z]; };

// ---------- teks & kartu ----------
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fmt = (t) => esc(t).split('*').map((p, i) => (i % 2 ? `<tspan fill="${LIME}">${p}</tspan>` : p)).join('');

function card(rows, x = 100, y = 300, w = 840) {
  const pad = 30; let cy = y + pad, s = '';
  for (const r of rows) {
    const s0 = s.length;
    if (r.t === 'judul') { s += `<text x="${x + pad}" y="${cy + 30}" font-family="Poppins" font-weight="600" font-size="32" fill="#fff">${fmt(r.s)}</text>`; cy += 50; }
    else if (r.t === 'judul2') { s += `<text x="${x + pad}" y="${cy + 42}" font-family="Poppins" font-weight="700" font-size="44" fill="#fff">${fmt(r.s)}</text>`; cy += 60; }
    else if (r.t === 'baris') {
      s += `<text x="${x + pad}" y="${cy + 30}" font-family="Poppins" font-size="31" fill="#e6ecee"><tspan fill="${LIME}">▪</tspan> ${fmt(r.l)}</text>`;
      s += `<text x="${x + w - pad}" y="${cy + 30}" font-family="Poppins" font-weight="700" font-size="31" text-anchor="end" fill="${LIME}">${esc(r.v)}</text>`; cy += 48;
    }
    else if (r.t === 'besar') {
      s += `<text x="${x + pad}" y="${cy + 78}" font-family="Poppins" font-weight="700" font-size="${r.size || 84}" fill="${LIME}">${esc(r.s)}<tspan font-size="34" font-weight="600" fill="#fff">${esc(r.u || '')}</tspan></text>`; cy += 100;
    }
    else if (r.t === 'spasi') { cy += r.h; }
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
        if (it[3] !== undefined) s += `<g opacity="${Math.max(0, it[3]).toFixed(3)}">`;
        const gx = x + pad + (i % 2) * (gw + 20), gy = cy + Math.floor(i / 2) * (gh + 18);
        s += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="12" fill="#151d20" stroke="${LIME}" stroke-width="1.5" opacity=".95"/>`;
        s += `<text x="${gx + 20}" y="${gy + 36}" font-family="IBM Plex Mono" font-size="21" fill="#9fb3b8">${esc(it[0])}</text>`;
        s += `<text x="${gx + 20}" y="${gy + 92}" font-family="Poppins" font-weight="700" font-size="50" fill="${LIME}">${esc(it[1])}</text>`;
        s += `<text x="${gx + 20}" y="${gy + 120}" font-family="IBM Plex Mono" font-size="19" fill="#9fb3b8">${esc(it[2] || '')}</text>`;
        if (it[3] !== undefined) s += '</g>';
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
    if (r.a !== undefined && r.a < 1) s = s.slice(0, s0) + `<g opacity="${Math.max(0, r.a).toFixed(3)}" transform="translate(0 ${((1 - r.a) * 12).toFixed(1)})">` + s.slice(s0) + '</g>';
  }
  const h = cy - y + pad - 8;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#1F2A2E" opacity=".88"/>` + s;
}

const ring = (p, r = 46) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke="${LIME}" stroke-width="5" opacity=".95"/><circle cx="${p[0]}" cy="${p[1]}" r="${r + 14}" fill="none" stroke="${LIME}" stroke-width="2" opacity=".45"/>`;
const shadowText = (x, y, size, t, anchor = 'middle') => `<text x="${x}" y="${y}" font-family="Poppins" font-weight="700" font-size="${size}" text-anchor="${anchor}" fill="#fff" stroke="#0b1a1f" stroke-opacity=".35" stroke-width="6" paint-order="stroke">${fmt(t)}</text>`;


function judulHook() {
  return `<defs><radialGradient id="vig" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#0b1a1f" stop-opacity=".72"/><stop offset=".65" stop-color="#0b1a1f" stop-opacity=".45"/><stop offset="1" stop-color="#0b1a1f" stop-opacity="0"/></radialGradient></defs>` +
    `<ellipse cx="540" cy="830" rx="560" ry="320" fill="url(#vig)"/>` +
    shadowText(540, 710, 72, 'Tambakmu belum ada') + shadowText(540, 800, 72, 'akses *listrik PLN*?') + shadowText(540, 930, 84, 'Perlu *panel surya*?');
}

const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="86" fill="#ffe08a" opacity=".35"/><circle cx="${x}" cy="${y}" r="52" fill="#ffd24d"/>`;
const awan = (x, y, s = 1, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="0" cy="0" rx="90" ry="40"/><ellipse cx="-60" cy="12" rx="60" ry="30"/><ellipse cx="62" cy="10" rx="66" ry="32"/><ellipse cx="10" cy="-30" rx="56" ry="40"/></g>`;
const tag = (x, y, t, fill = '#1F2A2E', col = LIME, w = 250) => `<rect x="${x - w / 2}" y="${y - 44}" width="${w}" height="64" rx="32" fill="${fill}" opacity=".9"/><text x="${x}" y="${y}" font-family="Poppins" font-weight="600" font-size="30" text-anchor="middle" fill="${col}">${t}</text>`;

// alur energi: panel -> baterai -> EBII (ikon sederhana di kartu)
function alur(y) {
  const items = [['Panel', '☀'], ['Baterai', '▮'], ['EBII', '◉']];
  let s = '';
  items.forEach((it, i) => {
    const x = 170 + i * 280;
    s += `<rect x="${x - 95}" y="${y}" width="190" height="96" rx="14" fill="#151d20" stroke="${LIME}" stroke-width="2"/>`;
    s += `<text x="${x}" y="${y + 44}" font-family="Poppins" font-size="34" text-anchor="middle" fill="${LIME}">${it[1]}</text>`;
    s += `<text x="${x}" y="${y + 82}" font-family="Poppins" font-weight="600" font-size="24" text-anchor="middle" fill="#fff">${it[0]}</text>`;
    if (i < 2) s += `<path d="M${x + 105} ${y + 48} h50 m-14 -12 l14 12 l-14 12" stroke="${LIME}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  return s;
}

function hp(x, y, isi) {
  return `<rect x="${x}" y="${y}" width="260" height="470" rx="34" fill="#1d2b30"/><rect x="${x + 14}" y="${y + 30}" width="232" height="410" rx="18" fill="#f6faf9"/>` + isi;
}

const FR = [
  { n: 1, w: '0–4', b: 'Hook', cam: 'utuh', o: {}, f: () => judulHook() },
  { n: 2, w: '4–7', b: 'Keberatan', cam: 'utuh', o: {}, f: () => ['Mahal?', 'Ribet?', 'Kalau mendung?'].map((t, i) => tag(200 + i * 290, 620 + (i % 2) * 100, t, '#1F2A2E', LIME, i === 2 ? 300 : 210)).join('') },
  { n: 3, w: '7–9', b: 'Janji', cam: 'utuh', o: {}, f: () => {
      let s = `<rect x="350" y="400" width="380" height="470" rx="28" fill="#1F2A2E" opacity=".94"/><rect x="380" y="430" width="320" height="90" rx="10" fill="#0f1619"/><text x="680" y="495" font-family="Poppins" font-weight="700" font-size="54" text-anchor="end" fill="${LIME}">kWh ?</text>`;
      const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', '=', '+'];
      keys.forEach((k, i) => { const x = 380 + (i % 4) * 82, y = 540 + Math.floor(i / 4) * 80; const op = i % 4 === 3 || k === '='; s += `<rect x="${x}" y="${y}" width="72" height="68" rx="10" fill="${op ? LIME : '#3a484d'}"/><text x="${x + 36}" y="${y + 46}" font-family="Poppins" font-weight="600" font-size="30" text-anchor="middle" fill="${op ? '#1F2A2E' : '#fff'}">${k}</text>`; });
      return s + shadowText(540, 970, 60, 'Kita bahas *satu-satu*'); } },
  { n: 4, w: '9–16', b: 'Luruskan', cam: 'panel', o: {}, f: (c) => card([{ t: 'judul', s: 'Panel surya di tambak' }, { t: 'mono', s: 'bukan cuma soal hemat' }, { t: 'garis' }, { t: 'besar', s: 'Alat tetap nyala', size: 70 }]) + ring(SP(c, 20, -1060), 95) },
  { n: 5, w: '16–26', b: 'Alasan 1 · dekat alat', cam: 'jauh', o: { kabelJauh: true }, f: (c) => {
      const a = S(c, PLN[0], PLN[1], 245), b = S(c, 780, 250, 100), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      return card([{ t: 'judul', s: 'Tarik kabel dari tiang PLN' }, { t: 'baris', l: 'Jarak', v: 'ratusan meter' }, { t: 'baris', l: 'Biaya & tenaga', v: 'mahal, ribet' }, { t: 'garis' }, { t: 'besar', s: 'Panel: dekat alat', size: 62 }]) +
        tag(m[0], m[1] - 30, 'ratusan meter', '#e5484d', '#fff', 270) + ring(SP(c, 20, -700), 70); } },
  { n: 6, w: '26–40', b: 'Alasan 2 · EBII 24 jam', cam: 'ebii', o: { glow: true }, f: (c) => card([{ t: 'judul', s: 'Sensor EBII · *24 jam*' }, { t: 'baris', l: 'Memantau', v: 'suhu · pH · DO · salinitas' }, { t: 'garis' }, { t: 'mono', s: 'tetap kerja walau PLN padam' }, { t: 'spasi', h: 150 }]) + alur(525) + ring(S(c, PROBE[0], PROBE[1], WATER_Z + 50), 52) },
  { n: 7, w: '40–50', b: 'Alasan 3 · malam hari', cam: 'air', o: { malam: true }, f: (c) => {
      const isi = `<text x="150" y="1132" font-family="Poppins" font-weight="700" font-size="22" fill="${TEAL}">Crustea · EBII</text>` +
        `<rect x="134" y="1150" width="222" height="120" rx="12" fill="#fde8e8"/><text x="150" y="1186" font-family="Poppins" font-weight="700" font-size="22" fill="#c0392b">⚠ DO turun</text><text x="150" y="1222" font-family="Poppins" font-size="19" fill="#33414a">Kolam 1 · 3,6 mg/L</text><text x="150" y="1252" font-family="IBM Plex Mono" font-size="15" fill="#7a868a">02.14 · baru saja</text>`;
      return card([{ t: 'judul', s: 'Bahaya sering datang *malam*' }, { t: 'baris', l: 'Batas DO ikan (SOP)', v: '4 mg/L' }, { t: 'garis' }, { t: 'besar', s: 'DO < 4', u: ' mg/L' }, { t: 'mono', s: 'EBII langsung kirim peringatan ke HP' }]) +
        hp(120, 1080, isi) + ring(S(c, PROBE[0], PROBE[1], WATER_Z + 50), 52); } },
  { n: 8, w: '50–64', b: 'Alasan 4 · hitung hemat', cam: 'matahari', o: { glow: true }, f: (c) => sun(890, 900) + card([{ t: 'judul', s: 'Hitung hemat · 1 panel' }, { t: 'baris', l: 'Panel', v: '550 Wp' }, { t: 'baris', l: 'Matahari efektif', v: '4,5 jam' }, { t: 'baris', l: 'Efisiensi', v: '80%' }, { t: 'garis' }, { t: 'besar', s: '≈ 2', u: ' kWh/hari' }, { t: 'baris', l: '× 30 hari × Rp1.445', v: '≈ Rp87 rb/bulan' }, { t: 'mono', s: 'angka contoh – menunggu spesifikasi panel' }]) },
  { n: 9, w: '64–72', b: 'Mendung', cam: 'matahari', o: { mendung: true }, f: () => awan(860, 880, 1.1, '#eef2f4') + awan(300, 960, 0.8, '#e3e9ec') + card([{ t: 'judul', s: 'Kalau mendung?' }, { t: 'bar', v: 1, l: 'cerah' }, { t: 'bar', v: 0.4, l: 'mendung: tetap ada, lebih kecil' }, { t: 'garis' }, { t: 'besar', s: 'Baterai', u: ' jadi cadangan', size: 70 }]) },
  { n: 10, w: '72–80', b: 'Rekap', cam: 'utuh', o: {}, f: () => card([{ t: 'judul', s: 'Kenapa panel surya Crustea' }, { t: 'grid', items: [['Alasan 1', 'Dekat alat', 'tanpa tarik kabel'], ['Alasan 2', '24 jam', 'EBII tetap nyala'], ['Alasan 3', 'Ke HP', 'peringatan DO'], ['Alasan 4', 'Matahari', 'listrik tanpa tagihan']] }]) },
  { n: 11, w: '80–87', b: 'Umpan komentar', cam: 'komentar', o: {}, f: () => card([{ t: 'judul2', s: 'Tambakmu butuh' }, { t: 'judul2', s: '*panel berapa*?' }, { t: 'mono', s: 'Tulis alatmu di komentar ↓' }, { t: 'komentar', s1: '2 kolam, 1 EBII,', s2: '4 kincir…' }]) },
  { n: 12, w: '87–92', b: 'CTA', cam: 'komentar', o: {}, f: () => card([{ t: 'judul2', s: 'Tambakmu butuh' }, { t: 'judul2', s: '*panel berapa*?' }, { t: 'mono', s: 'Tulis alatmu di komentar ↓' }, { t: 'komentar', s1: '2 kolam, 1 EBII,', s2: '4 kincir…' }, { t: 'ikon' }]) },
  { n: 13, w: '92–100', b: 'Loop', cam: 'utuh', o: {}, f: () => judulHook() },
];

function frameSVG(fr) {
  const cam = CAM[fr.cam], o = fr.o;
  const langit = o.malam ? ['#0d1f2e', '#183447', '#22404f'] : o.mendung ? ['#c9d5da', '#e1e8ea', '#eef2f1'] : ['#bfe3ee', '#e4f3f1', '#f4f8f2'];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${langit[0]}"/><stop offset=".6" stop-color="${langit[1]}"/><stop offset="1" stop-color="${langit[2]}"/></linearGradient></defs>` +
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
  if (o.malam) { s += `<circle cx="880" cy="860" r="44" fill="#f4f1d0"/><circle cx="900" cy="848" r="40" fill="${langit[1]}"/>`; for (let i = 0; i < 26; i++) s += `<circle cx="${(Math.random() * W).toFixed(0)}" cy="${(160 + Math.random() * 900).toFixed(0)}" r="${(1 + Math.random() * 2).toFixed(1)}" fill="#fff" opacity=".7"/>`; }
  s += `<g transform="${camT(cam)}">${world(o)}</g>`;
  if (o.malam) {
    s += `<rect width="${W}" height="${H}" fill="#0b1a2e" opacity=".5"/>`;
    const mn = SP(cam, 4, -560); s += `<circle cx="${mn[0]}" cy="${mn[1]}" r="60" fill="#BDEBF2" opacity=".35"/>`;
  }
  if (o.mendung) s += `<rect width="${W}" height="${H}" fill="#5c6b72" opacity=".18"/>`;
  const lbl = o.malam ? '#c9d6db' : '#3d5058';
  s += `<text x="60" y="256" font-family="IBM Plex Mono" font-weight="600" font-size="24" fill="${lbl}" letter-spacing="2">TAMBAK · PANEL SURYA</text>` +
    `<image href="${LOGO}" x="750" y="224" width="190" height="${(190 * 329 / 1111).toFixed(1)}"/>` +
    fr.f(cam) + `</svg>`;
  return s;
}

if (require.main === module) (async () => {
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

module.exports = { world, CAM, S, SP, camT, card, judulHook, sun, awan, tag, alur, hp, ring, shadowText, fmt, esc, LOGO, PANEL, PROBE, PLN, WATER_Z, W, H, LIME, TEAL, SAGE, FR };
