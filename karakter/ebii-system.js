/*
 * EBII System — 2D flat character (probe + monitor), built from the sheet in
 * assets/ebii-system-sheet-warna.webp and assets/ebii-system-turnaround-depan.webp.
 *
 * Usage (browser or Node):
 *   ebiiSystem({ pose: 'depan', kabel: 'pisah', sinyal: true, latar: true })
 *     -> complete SVG string, 1774x887 frame (same as the sheet)
 *   probe({ pose })   -> { svg, w, h, gland }          (probe only, local coordinates)
 *   monitor({ pose }) -> { svg, w, h, ports, colokan } (monitor only, local coordinates)
 *
 * Poses  : 'depan' | 'tiga_perempat' | 'samping' | 'belakang'
 * Cables : 'pisah' (like the sheet) | 'sambung' (probe cable goes into a monitor port)
 */
(function (root) {
  const WARNA = {
    kabel: '#101719',            // Main cable + outline
    konektorKabel: '#263E43',    // Joint
    baut: '#DCE3E2',             // Body screws
    logoAksen: '#658D64',        // Logo leaf
    logoUtama: '#ACCA37',        // Crustea symbol
    badanUtama: '#05546A',       // Sensor tube
    panelSensor: '#F2F3EE',      // Sensor grill
    lubangSensor: '#263D42',     // Perforations
    tutupAtas: '#05546A',        // Sensor cover (same as body, per owner's decision)
    highlightBadan: '#087487',   // Light reflection
    bautBawah: '#DCE3E2',        // Bottom screws
    antena: '#F4F5F2',           // Communication antenna
    casingUtama: '#E8EEF0',      // Monitor body
    pengunci: '#AAB9BD',         // Casing clips/hinges
    bingkaiLayar: '#073F4B',     // Screen frame
    layar: '#BDEBF2',            // Screen background
    grafikUtama: '#19A9BE',      // Main graph/data wave
    grafikSekunder: '#83D5DF',   // Secondary graph
    panelBawah: '#E8EEF0',       // Base & port housing
    portKonektor: '#263E43',     // Bottom connector
  };
  const POSE = ['depan', 'tiga_perempat', 'samping', 'belakang'];
  const W = WARNA, OL = `stroke="${W.kabel}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;

  // ---------- small helpers ----------
  const r = (x, y, w, h, rx, fill, extra = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${OL} ${extra}/>`;
  const baut = (x, y, rr = 11, fill = W.baut) =>
    `<circle cx="${x}" cy="${y}" r="${rr}" fill="${fill}" ${OL} stroke-width="4"/>` +
    `<circle cx="${x}" cy="${y}" r="${rr * 0.35}" fill="${W.kabel}"/>`;
  const kabelPath = (d, lebar = 22) =>
    `<path d="${d}" fill="none" stroke="${W.kabel}" stroke-width="${lebar + 8}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="#3A4447" stroke-width="${lebar - 4}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="#6E7B7E" stroke-width="3" stroke-linecap="round" transform="translate(-3 -3)" opacity=".7"/>`;

  // Crustea logo (lime box + white swirl + leaf); s = box side length
  // Official Crustea logo mark (assets/crustea-logo-ikon.png, 225 x 329: leaf on top, lime box below).
  // s = width of the lime box; the box sits at (x, y)..(x+s, y+s), the leaf rises above it.
  let LOGO_SRC = 'assets/crustea-logo-ikon.png';
  if (typeof module !== 'undefined' && module.exports) {
    try {
      const fs = require('fs'), path = require('path');
      LOGO_SRC = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '..', 'assets', 'crustea-logo-ikon.png')).toString('base64');
    } catch (e) { /* keep the relative path */ }
  }
  function logo(x, y, s) {
    const h = s * 329 / 225;
    return `<image href="${LOGO_SRC}" x="${x}" y="${y + s - h}" width="${s}" height="${h}"/>`;
  }

  function grill(x, y, w, h) {
    const id = 'g' + Math.round(x * 7 + y * 13 + w);
    let dots = '';
    for (let row = 0, yy = y + 14; yy < y + h - 6; yy += 14, row++)
      for (let xx = x + 12 + (row % 2) * 7; xx < x + w - 6; xx += 14)
        dots += `<circle cx="${xx}" cy="${yy}" r="4.2" fill="${W.lubangSensor}"/>`;
    return `<clipPath id="${id}"><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="${(w - 16) / 2}"/></clipPath>` +
      r(x, y, w, h, w / 2, W.panelSensor) + `<g clip-path="url(#${id})">${dots}</g>`;
  }

  // ================================================================ PROBE
  // Local frame: tube 192x552, top of cover at y=0. Gland pokes out above (y<0).
  const PW = 192, PH = 552;
  function probe({ pose = 'depan' } = {}) {
    let s = '';
    // gland
    s += r(37, -26, 118, 36, 10, W.baut);
    s += r(62, -40, 70, 32, 8, W.konektorKabel);
    s += `<path d="M80 -36 V-12 M97 -36 V-12 M114 -36 V-12" stroke="#4d6468" stroke-width="3"/>`;
    // tube body + cover
    s += `<path d="M0 44 a44 44 0 0 1 44 -44 H148 a44 44 0 0 1 44 44 V82 H0 Z" fill="${W.tutupAtas}" ${OL}/>`;
    s += `<path d="M0 82 H192 V508 a44 44 0 0 1 -44 44 H44 a44 44 0 0 1 -44 -44 Z" fill="${W.badanUtama}" ${OL}/>`;
    // light reflection (light from the top left)
    s += `<rect x="16" y="102" width="14" height="390" rx="7" fill="${W.highlightBadan}"/>`;
    s += `<rect x="16" y="22" width="12" height="40" rx="6" fill="${W.highlightBadan}" opacity=".8"/>`;

    if (pose === 'depan' || pose === 'tiga_perempat') {
      const sq = pose === 'tiga_perempat' ? 0.84 : 1, dx = pose === 'tiga_perempat' ? -14 : 0;
      const cx = 96 + dx;
      const f = (x) => cx + (x - 96) * sq;          // squeeze features toward the turned center
      s += baut(f(42), 60) + baut(f(150), 60) + baut(f(42), 506, 11, W.bautBawah) + baut(f(150), 506, 11, W.bautBawah);
      s += `<g transform="translate(${f(52)} 157) scale(${sq} 1)">${logo(0, 0, 92)}</g>`;
      s += `<g transform="translate(${f(59)} 292) scale(${sq} 1)">${grill(0, 0, 80, 172)}</g>`;
      if (pose === 'tiga_perempat')                 // turned edge: dark strip on the right
        s += `<path d="M168 92 V500" stroke="${W.kabel}" stroke-width="10" stroke-linecap="round" opacity=".25"/>`;
    } else if (pose === 'samping') {
      s += `<rect x="176" y="292" width="16" height="172" rx="8" fill="${W.panelSensor}" ${OL} stroke-width="4"/>`;
      s += `<ellipse cx="180" cy="60" rx="5" ry="10" fill="${W.baut}" ${OL} stroke-width="3"/>`;
      s += `<ellipse cx="180" cy="506" rx="5" ry="10" fill="${W.bautBawah}" ${OL} stroke-width="3"/>`;
    } else if (pose === 'belakang') {
      s += baut(42, 60) + baut(150, 60) + baut(42, 506, 11, W.bautBawah) + baut(150, 506, 11, W.bautBawah);
      s += `<path d="M150 120 V470" stroke="${W.kabel}" stroke-width="8" stroke-linecap="round" opacity=".2"/>`;
    }
    return { svg: s, w: PW, h: PH, gland: { x: 97, y: -40 } };
  }

  // Coiled probe cable (like the sheet), local probe coordinates, coil on the left
  const kabelGulung = () =>
    kabelPath('M97 -40 C97 -115 60 -138 0 -133 C-72 -127 -92 -84 -90 40 C-88 200 -96 330 -100 420 C-104 460 -60 476 40 470') +
    kabelPath('M40 452 C-110 446 -236 452 -238 478 C-240 506 -120 514 40 508') +
    kabelPath('M40 482 C-130 478 -250 490 -244 514 C-238 540 -110 542 40 532');

  // ================================================================ MONITOR
  // Local frame: lid 565x378 at (0,0), bottom panel to y=500, ports to y=548, antenna to y=-154.
  const MW = 565;
  const PORT_X = [95, 172, 248, 325, 450];

  function pengunci(x, y, cermin) {
    const k = cermin ? -1 : 1;
    return `<g transform="translate(${x} ${y}) scale(${k} 1)">
      ${r(-26, 0, 30, 104, 8, W.casingUtama)}
      ${r(-60, 12, 40, 80, 10, W.pengunci)}
      <path d="M-52 34 H-28 M-52 70 H-28" stroke="${W.kabel}" stroke-width="4" stroke-linecap="round"/>
      <rect x="-54" y="18" width="8" height="66" rx="4" fill="#fff" opacity=".55"/></g>`;
  }
  const antena = (x) => `<path d="M${x} 0 V-135 a19 19 0 0 1 38 0 V0 Z" fill="${W.antena}" ${OL}/>` +
    `<rect x="${x + 8}" y="-128" width="7" height="110" rx="3.5" fill="#fff"/>`;
  const port = (x) => r(x - 24, 500, 48, 26, 6, W.portKonektor) + r(x - 18, 522, 36, 26, 6, W.portKonektor) +
    `<path d="M${x - 10} 508 V520 M${x + 8} 508 V520" stroke="#4d6468" stroke-width="3"/>`;
  const kilau = (w, h) => `<g opacity=".55" stroke="#fff" stroke-width="10" stroke-linecap="round">
    <path d="M${w * 0.55} 22 L${w * 0.32} ${h - 20}"/><path d="M${w * 0.68} 22 L${w * 0.45} ${h - 20}" stroke-width="5"/>
    <path d="M${w * 0.9} 30 L${w * 0.74} ${h * 0.6}" stroke-width="6"/></g>`;

  function layarIsi() {
    let s = r(52, 76, 458, 262, 22, W.bingkaiLayar);
    s += `<rect x="66" y="90" width="430" height="234" rx="12" fill="${W.layar}"/>`;
    s += logo(87, 112, 46);
    // 6 parameters measured by EBII (pH, salinity, temperature, DO, conductivity, TDS)
    ['pH', 'Sal', 'Temp', 'DO', 'EC', 'TDS'].forEach((t, i) => { const x = 85 + i * 69.6;
      s += `<rect x="${x.toFixed(1)}" y="168" width="62.6" height="78" rx="10" fill="#fff"/>` +
        `<text x="${(x + 31.3).toFixed(1)}" y="214" text-anchor="middle" font-size="21" font-weight="700" font-family="Poppins, Arial, sans-serif" fill="${W.bingkaiLayar}">${t}</text>`; });
    s += `<rect x="85" y="256" width="411" height="60" rx="10" fill="#d6f2f7"/>`;
    s += `<path d="M85 300 q34 -28 68 0 t68 0 t68 0 t68 0 t68 0 t68 0" fill="none" stroke="${W.grafikSekunder}" stroke-width="5" stroke-linecap="round"/>`;
    s += `<path d="M85 290 q51 -26 102 0 t102 0 t102 0 t102 0" fill="none" stroke="${W.grafikUtama}" stroke-width="6" stroke-linecap="round"/>`;
    return s;
  }

  function monitorDepan() {
    let s = antena(468);
    s += r(0, 378, 560, 122, 16, W.panelBawah);
    s += baut(28, 420, 10) + baut(536, 420, 10);
    PORT_X.forEach((x) => s += port(x));
    s += r(0, 0, 565, 378, 34, W.casingUtama);
    s += `<rect x="12" y="12" width="541" height="354" rx="26" fill="#F7FAFB" stroke="${W.kabel}" stroke-width="3"/>`;
    s += layarIsi() + kilau(565, 378);
    s += pengunci(0, 46) + pengunci(0, 258) + pengunci(565, 46, true) + pengunci(565, 258, true);
    return s;
  }

  // Side view: front of the device faces left. Depth 150 (lid 64 + body 86).
  function monitorSamping({ denganAntena = true } = {}) {
    let s = denganAntena ? antena(96) : '';
    s += r(0, 378, 150, 122, 14, W.panelBawah);
    s += port(75);
    s += r(56, 8, 94, 370, 18, W.casingUtama);                     // rear body
    s += r(0, 0, 64, 378, 22, '#F7FAFB');                           // clear lid
    s += `<path d="M14 20 V358" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;
    [46, 258].forEach((y) => s += r(36, y + 12, 52, 80, 10, W.pengunci) +
      `<path d="M46 ${y + 34} H78 M46 ${y + 70} H78" stroke="${W.kabel}" stroke-width="4" stroke-linecap="round"/>`);
    return s;
  }

  function monitorBelakang() {
    let s = antena(565 - 506);
    s += r(5, 378, 560, 122, 16, W.panelBawah);
    s += baut(37, 420, 10) + baut(537, 420, 10);
    PORT_X.forEach((x) => s += port(565 - x));
    s += r(0, 0, 565, 378, 34, W.casingUtama);
    // wall-mounting bracket
    [92, 266].forEach((y) => {
      s += r(-30, y, 625, 34, 10, W.pengunci);
      [-12, 577].forEach((x) => s += `<circle cx="${x}" cy="${y + 17}" r="7" fill="#fff" ${OL} stroke-width="3"/>`);
    });
    s += `<rect x="215" y="150" width="135" height="80" rx="10" fill="${W.panelSensor}" ${OL} stroke-width="4"/>`;
    s += `<path d="M235 175 H330 M235 195 H310 M235 212 H290" stroke="${W.pengunci}" stroke-width="5" stroke-linecap="round"/>`;
    s += pengunci(0, 46) + pengunci(0, 258) + pengunci(565, 46, true) + pengunci(565, 258, true);
    return s;
  }

  // 3/4 view: front face squeezed 0.86, right side face drawn oblique (shifted up, back to the right)
  const TQ = { sq: 0.86, sx: 0.55, sk: -0.18 };
  function monitorTigaPerempat() {
    const fw = MW * TQ.sq;
    let s = antena(468 * TQ.sq + 24);
    s = `<g transform="translate(0 -8)">${s}</g>`;
    s += `<g transform="translate(${fw} 0) matrix(${TQ.sx} ${TQ.sk} 0 1 0 0)">${monitorSamping({ denganAntena: false })}` +
      `<rect x="0" y="0" width="150" height="548" fill="#5d7a80" opacity=".12" style="mix-blend-mode:multiply"/></g>`;
    const depan = monitorDepan().replace(antena(468), '')
      .replace(pengunci(565, 46, true), '').replace(pengunci(565, 258, true), '');
    s += `<g transform="scale(${TQ.sq} 1)">${depan}</g>`;
    return s;
  }

  function monitor({ pose = 'depan' } = {}) {
    if (pose === 'samping')
      return { svg: monitorSamping(), w: 150, h: 548, ports: [{ x: 75, y: 548 }], colokan: { x: 75, y: 548 } };
    if (pose === 'belakang')
      return { svg: monitorBelakang(), w: MW, h: 548, ports: PORT_X.map((x) => ({ x: 565 - x, y: 548 })), colokan: { x: 565 - 172, y: 548 } };
    if (pose === 'tiga_perempat')
      return { svg: monitorTigaPerempat(), w: MW * TQ.sq + 83, h: 548, ports: PORT_X.map((x) => ({ x: x * TQ.sq, y: 548 })), colokan: { x: 172 * TQ.sq, y: 548 } };
    return { svg: monitorDepan(), w: MW, h: 548, ports: PORT_X.map((x) => ({ x, y: 548 })), colokan: { x: 172, y: 548 } };
  }

  // Monitor power cable (loop on the left, like the sheet), local monitor coordinates
  const kabelDayaMonitor = (px) =>
    kabelPath(`M${px} 548 C${px} 596 ${px - 50} 600 ${px - 140} 600 C${px - 240} 600 ${px - 250} 440 ${px - 160} 420 L${px - 90} 420`, 20);

  // ================================================================ BACKGROUND
  const latarHijau = () => `<g fill="#E6F2D6" opacity=".85">
    <path d="M150 760 C80 600 210 380 420 420 C520 300 760 330 800 470 C900 420 980 520 940 760 Z"/>
    <path d="M760 760 C700 520 860 380 1040 420 C1120 230 1460 210 1510 380 C1660 380 1700 600 1600 760 Z"/></g>
    <g fill="#DDEFCB"><ellipse cx="520" cy="805" rx="200" ry="22"/><ellipse cx="1080" cy="800" rx="340" ry="22"/><ellipse cx="300" cy="745" rx="140" ry="18"/></g>`;
  const sinyalGaris = (x, y, cermin) => `<g transform="translate(${x} ${y}) scale(${cermin ? -1 : 1} 1)" stroke="${W.logoUtama}" stroke-width="14" stroke-linecap="round">
    <path d="M0 0 L60 36"/><path d="M78 -40 L96 14"/><path d="M-6 82 L44 82"/></g>`;

  // ================================================================ FULL COMPOSITION
  const TATA = {
    depan:         { probe: [468, 248], monitor: [860, 212], cermin: false },
    tiga_perempat: { probe: [500, 248], monitor: [880, 212], cermin: false },
    samping:       { probe: [560, 248], monitor: [1050, 212], cermin: false },
    belakang:      { probe: [1114, 248], monitor: [349, 212], cermin: true },
  };

  function ebiiSystem({ pose = 'depan', kabel = 'pisah', sinyal = true, latar = true } = {}) {
    if (!POSE.includes(pose)) throw new Error(`Unknown pose "${pose}". Choose: ${POSE.join(', ')}`);
    const t = TATA[pose], p = probe({ pose }), m = monitor({ pose });
    const [px, py] = t.probe, [mx, my] = t.monitor;
    let s = latar ? latarHijau() : '';
    if (sinyal) s += sinyalGaris(t.cermin ? 1560 : 220, 214, t.cermin) + sinyalGaris(t.cermin ? 220 : 1480, 120, !t.cermin);

    // monitor power cable (behind)
    const dayaX = pose === 'samping' ? 75 : (t.cermin ? 565 - 95 : 95 * (pose === 'tiga_perempat' ? TQ.sq : 1));
    s += `<g transform="translate(${mx} ${my})">${t.cermin
      ? `<g transform="translate(${565} 0) scale(-1 1)">${kabelDayaMonitor(95)}</g>` : kabelDayaMonitor(dayaX)}</g>`;

    // probe cable
    if (kabel === 'sambung') {
      const g = { x: px + p.gland.x, y: py + p.gland.y };
      const c = { x: mx + m.colokan.x, y: my + m.colokan.y }, dir = c.x > g.x ? 1 : -1, tanah = 850;
      const ox = g.x - dir * 120;
      s += kabelPath(`M${g.x} ${g.y} C${g.x} ${g.y - 110} ${ox} ${g.y - 110} ${ox} ${g.y + 40} L${ox} ${tanah - 60} Q${ox} ${tanah} ${ox + dir * 60} ${tanah} L${c.x - dir * 60} ${tanah} Q${c.x} ${tanah} ${c.x} ${c.y}`);
    } else {
      s += `<g transform="translate(${px} ${py})">${t.cermin ? `<g transform="translate(${PW} 0) scale(-1 1)">${kabelGulung()}</g>` : kabelGulung()}</g>`;
    }
    s += `<g transform="translate(${mx} ${my})">${m.svg}</g>`;
    s += `<g transform="translate(${px} ${py})">${p.svg}</g>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1774 887" width="1774" height="887"><rect width="1774" height="887" fill="#fff"/>${s}</svg>`;
  }

  const api = { WARNA, POSE, ebiiSystem, probe, monitor };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.EBII = api;
})(typeof window !== 'undefined' ? window : globalThis);
