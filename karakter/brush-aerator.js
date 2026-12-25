/*
 * Brush Aerator — 2D flat prop, drawn from the SOP 2026 description (no official sheet yet):
 * electric motor turning a galvanized brush/paddle wheel, 2 HDPE floats, splashes water into the air.
 * Same outline as EBII (#101719, 6 px).
 *
 * Usage (browser or Node):
 *   brushAerator({ pose: 'samping', sudut: 0, percik: true, nyala: true })
 *     -> { svg, w, h }   local coordinates: waterline at y = 0, centre at x = 0 (floats sit half in the water)
 *   brushAeratorSVG({ pose, sudut, percik, nyala, skala }) -> complete SVG string (for previews)
 *
 * brushAeratorKolam({ lebar }) -> the owner's pond-model image (preferred in videos since Episode 2)
 * Poses : 'samping' (side: the brush wheel is a circle that spins) | 'depan' (front: floats left & right, brush in the middle)
 * sudut : rotation of the brush in radians (animate it to make the wheel spin)
 * percik: true = water splashes around the brush (only when nyala)
 * nyala : true = motor running
 */
(function (root) {
  const WARNA = {
    garis: '#101719',
    pelampung: '#E8EEF0', pelampungGelap: '#AAB9BD',   // HDPE floats
    rangka: '#AAB9BD',                                  // galvanized frame
    brush: '#C9D2D4', bulu: '#8E9CA0',                  // galvanized brush + bristles
    motor: '#37474F', motorTerang: '#56676E',           // electric motor
    lampu: '#7BD389',                                   // small running light on the motor
    percik: '#83D5DF', air: '#BDEBF2',
  };
  const POSE = ['samping', 'depan'];
  const W = WARNA, OL = `stroke="${W.garis}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  const r = (x, y, w, h, rx, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${OL} ${extra}/>`;

  function motor(x, y, nyala) {      // motor body with cooling fins, centre-bottom at (x, y)
    let s = r(x - 90, y - 110, 180, 110, 26, W.motor);
    for (let i = 0; i < 5; i++) s += `<path d="M${x - 62 + i * 31} ${y - 96} V${y - 14}" stroke="${W.motorTerang}" stroke-width="8" stroke-linecap="round"/>`;
    s += r(x + 82, y - 82, 36, 54, 10, W.motorTerang);                       // end cap
    s += `<circle cx="${x - 66}" cy="${y - 124}" r="9" fill="${nyala ? W.lampu : '#5d6b70'}" ${OL} stroke-width="4"/>`;
    s += `<path d="M${x + 118} ${y - 55} C${x + 170} ${y - 55} ${x + 190} ${y - 120} ${x + 240} ${y - 140}" fill="none" stroke="${W.garis}" stroke-width="12" stroke-linecap="round"/>`;   // power cable
    return s;
  }
  function percikan(cx, cy, rad, sudut, banyak = 14) {
    let s = '';
    for (let i = 0; i < banyak; i++) {
      const a = -Math.PI * (0.15 + 0.7 * ((i * 0.618 + sudut * 0.08) % 1));
      const d = rad + 30 + ((i * 37 + Math.floor(sudut * 3) * 11) % 70);
      const x = cx + Math.cos(a) * d * 1.15, y = cy + Math.sin(a) * d * 0.9;
      s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q13 -16 0 -40 q-13 24 0 40 Z" fill="${W.percik}" stroke="${W.garis}" stroke-width="4"/>`;
    }
    return s;
  }

  function brushAerator({ pose = 'samping', sudut = 0, percik = true, nyala = true } = {}) {
    if (!POSE.includes(pose)) throw new Error(`Unknown pose "${pose}". Choose: ${POSE.join(', ')}`);
    let s = '';
    if (pose === 'samping') {
      const cx = 0, cy = -60, R = 150;
      // frame from the float up to the motor platform
      s += `<path d="M-200 -20 L-60 -230 M200 -20 L60 -230" stroke="${W.garis}" stroke-width="22" stroke-linecap="round"/><path d="M-200 -20 L-60 -230 M200 -20 L60 -230" stroke="${W.rangka}" stroke-width="12" stroke-linecap="round"/>`;
      s += r(-130, -250, 260, 26, 10, W.rangka);
      s += motor(0, -250, nyala);
      // brush wheel (spins)
      let roda = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${W.brush}" fill-opacity=".25" ${OL}/>`;
      for (let i = 0; i < 12; i++) {
        const a = sudut + i * Math.PI / 6, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
        roda += `<path d="M${cx} ${cy} L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${W.garis}" stroke-width="10"/><path d="M${cx} ${cy} L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${W.brush}" stroke-width="5"/>`;
        roda += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 180 / Math.PI).toFixed(1)})"><rect x="-6" y="-22" width="34" height="44" rx="6" fill="${W.bulu}" ${OL} stroke-width="4"/><path d="M4 -16 v32 M14 -16 v32 M24 -16 v32" stroke="${W.garis}" stroke-width="2" opacity=".6"/></g>`;
      }
      roda += `<circle cx="${cx}" cy="${cy}" r="30" fill="${W.rangka}" ${OL}/><circle cx="${cx}" cy="${cy}" r="10" fill="${W.garis}"/>`;
      s += roda;
      // float in front (half under water)
      s += r(-290, -40, 580, 80, 40, W.pelampung) + `<rect x="-270" y="6" width="540" height="24" rx="12" fill="${W.pelampungGelap}"/>`;
      if (nyala && percik) s += percikan(cx, cy, R, sudut);
      return { svg: s, w: 600, h: 560 };
    }
    // depan: floats left & right, brush cylinder in the middle, motor on the left
    s += r(-330, -175, 660, 30, 12, W.rangka);                                    // top frame
    s += `<path d="M-250 -150 V-40 M250 -150 V-40" stroke="${W.garis}" stroke-width="22" stroke-linecap="round"/><path d="M-250 -150 V-40 M250 -150 V-40" stroke="${W.rangka}" stroke-width="12" stroke-linecap="round"/>`;
    s += motor(-210, -175, nyala);
    // brush (horizontal cylinder) with bristle lines that slide to show spinning
    s += r(-170, -110, 340, 120, 50, W.brush);
    const geser = ((sudut * 40) % 34 + 34) % 34;
    let bulu = '';
    for (let x = -170 + geser; x < 170; x += 34) bulu += `<path d="M${x.toFixed(1)} -104 v108" stroke="${W.bulu}" stroke-width="12" stroke-linecap="round"/>`;
    s += `<clipPath id="ba-clip"><rect x="-166" y="-106" width="332" height="112" rx="46"/></clipPath><g clip-path="url(#ba-clip)">${bulu}</g>`;
    s += `<path d="M-170 -50 H170" stroke="${W.garis}" stroke-width="6"/>`;
    // floats
    [-1, 1].forEach((k) => {
      s += r(k * 250 - 85, -45, 170, 90, 45, W.pelampung) + `<rect x="${k * 250 - 72}" y="2" width="144" height="26" rx="13" fill="${W.pelampungGelap}"/>`;
    });
    if (nyala && percik) s += percikan(0, -50, 120, sudut, 12);
    return { svg: s, w: 700, h: 470 };
  }

  // Pond model from the owner's image (assets/brush-aerator-kolam.png, 1265 x 928, background removed).
  // Used AS-IS; animate only with transforms + splash drops drawn around it. Bottom centre at (0, 0).
  const KOLAM = { f: 'brush-aerator-kolam.png', w: 1265, h: 928 };
  let SRC_KOLAM = 'assets/' + KOLAM.f;
  if (typeof module !== 'undefined' && module.exports) {
    try { const fs = require('fs'), path = require('path'); SRC_KOLAM = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '..', 'assets', KOLAM.f)).toString('base64'); } catch (e) { /* keep path */ }
  }
  function brushAeratorKolam({ lebar = 640 } = {}) {
    const h = lebar * KOLAM.h / KOLAM.w;
    return { svg: `<image href="${SRC_KOLAM}" x="${-lebar / 2}" y="${(-h).toFixed(1)}" width="${lebar}" height="${h.toFixed(1)}"/>`, w: lebar, h };
  }

  function brushAeratorSVG({ pose, sudut, percik, nyala, skala = 1 } = {}) {
    const p = brushAerator({ pose, sudut, percik, nyala });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${760 * skala}" height="${640 * skala}" viewBox="-380 -460 760 640"><rect x="-380" y="-460" width="760" height="640" fill="#fff"/>` +
      `<rect x="-380" y="0" width="760" height="180" fill="${WARNA.air}"/><path d="M-380 0 H380" stroke="${WARNA.garis}" stroke-width="4" opacity=".4"/>${p.svg}</svg>`;
  }

  const api = { WARNA, POSE, brushAerator, brushAeratorSVG, brushAeratorKolam };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BrushAerator = api;
})(typeof window !== 'undefined' ? window : globalThis);
