/*
 * Panel Surya — 2D prop: solar panel on a pole (like the SOP photo), as the EBII System power source.
 * Uses the same outline as EBII (#101719, 6 px) so it matches the equipment.
 *
 * Usage (browser or Node):
 *   panelSurya({ pose: 'depan', monitor: false })
 *     -> { svg, w, h, dudukanMonitor }  local coordinates: pole base center at (0, 0), upward (y negative)
 *   monitor: true -> EBII monitor (from ebii-system.js) mounted on the pole, scale 0.5
 *   panelSuryaSVG({ pose, monitor, skala }) -> complete SVG string (for previews)
 *
 * Poses: 'depan' | 'tiga_perempat' | 'samping' | 'belakang'
 */
(function (root) {
  const WARNA = {
    garis: '#101719',       // outline (same as EBII)
    sel: '#2B4C7E',         // solar cells
    garisSel: '#ffffff',    // lines between cells
    kilau: '#4E74A8',       // light reflection on the panel
    bingkai: '#DCE3E2',     // panel frame (silver)
    tiang: '#DCE3E2',       // pole
    bracket: '#AAB9BD',     // bracket & clamps
    alas: '#AAB9BD',        // pole base
  };
  const POSE = ['depan', 'tiga_perempat', 'samping', 'belakang'];
  const W = WARNA;
  const OL = `stroke="${W.garis}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;

  const EBII = (typeof module !== 'undefined' && module.exports)
    ? (() => { try { return require('./ebii-system.js'); } catch (e) { return null; } })()
    : root.EBII;

  // Panel 360x200, tilted. Returns the panel face drawn in the given 2D transform.
  function wajahPanel(belakang) {
    if (belakang) {
      return `<rect x="0" y="0" width="360" height="200" rx="10" fill="${W.bingkai}" ${OL}/>` +
        `<path d="M60 20 V180 M300 20 V180" stroke="${W.bracket}" stroke-width="16" stroke-linecap="round"/>` +
        `<rect x="150" y="70" width="60" height="40" rx="6" fill="${W.bracket}" ${OL} stroke-width="4"/>`;
    }
    let s = `<rect x="0" y="0" width="360" height="200" rx="10" fill="${W.bingkai}" ${OL}/>`;
    s += `<rect x="12" y="12" width="336" height="176" rx="4" fill="${W.sel}"/>`;
    for (let i = 1; i < 6; i++) s += `<path d="M${12 + i * 56} 12 V188" stroke="${W.garisSel}" stroke-width="3"/>`;
    for (let j = 1; j < 3; j++) s += `<path d="M12 ${12 + j * 58.7} H348" stroke="${W.garisSel}" stroke-width="3"/>`;
    s += `<path d="M40 180 L120 20 H160 L80 180 Z" fill="${W.kilau}" opacity=".55"/>`;
    return s;
  }

  function tiang(x, top, h) {
    return `<rect x="${x - 15}" y="${top}" width="30" height="${h}" fill="${W.tiang}" ${OL}/>` +
      `<rect x="${x - 50}" y="-24" width="100" height="24" rx="6" fill="${W.alas}" ${OL}/>`;
  }

  function panelSurya({ pose = 'depan', monitor = false } = {}) {
    if (!POSE.includes(pose)) throw new Error(`Unknown pose "${pose}". Choose: ${POSE.join(', ')}`);
    const H = 900;                       // pole height
    let s = '', panel = '';
    const top = -H;
    // panel position & shape per view (tilted toward the sun)
    if (pose === 'depan' || pose === 'belakang')
      panel = `<g transform="translate(-180 ${top - 150}) matrix(1 0 0 0.78 0 0)">${wajahPanel(pose === 'belakang')}</g>`;
    else if (pose === 'tiga_perempat')
      panel = `<g transform="translate(-150 ${top - 120}) matrix(0.82 -0.22 0.18 0.72 0 0)">${wajahPanel(false)}</g>`;
    else // samping: panel seen edge-on, slanted
      panel = `<g transform="translate(0 ${top - 40}) rotate(-32)"><rect x="-200" y="-14" width="400" height="28" rx="6" fill="${W.bingkai}" ${OL}/>` +
        `<rect x="-188" y="-14" width="376" height="10" fill="${W.sel}"/></g>`;

    // bracket from the pole to the panel
    s += `<path d="M0 ${top + 10} L0 ${top - 60}" stroke="${W.garis}" stroke-width="30" stroke-linecap="round"/>`;
    s += `<path d="M0 ${top + 10} L0 ${top - 60}" stroke="${W.bracket}" stroke-width="18" stroke-linecap="round"/>`;
    s += tiang(0, top, H - 24);
    if (pose !== 'belakang') s += panel; else s = panel + s;   // back view: panel behind the bracket
    if (pose === 'belakang') s += `<rect x="-26" y="${top - 70}" width="52" height="40" rx="8" fill="${W.bracket}" ${OL} stroke-width="4"/>`;

    // power cable from the panel down the pole
    s += `<path d="M18 ${top - 20} C40 ${top + 40} 34 ${top + 120} 20 ${top + 200} V-60" fill="none" stroke="${W.garis}" stroke-width="8" stroke-linecap="round"/>`;

    // monitor mount (clamp) + EBII monitor
    const dudukan = { x: 0, y: top + 260 };
    s += `<rect x="-34" y="${dudukan.y - 20}" width="68" height="40" rx="8" fill="${W.bracket}" ${OL}/>`;
    if (monitor && EBII) {
      const m = EBII.monitor({ pose });
      const sk = 0.5, mw = m.w * sk;
      s += `<g transform="translate(${-mw / 2} ${dudukan.y - 60}) scale(${sk})">${m.svg}</g>`;
    }
    return { svg: s, w: 420, h: H + 320, dudukanMonitor: dudukan };
  }

  function panelSuryaSVG({ pose, monitor, skala = 1 } = {}) {
    const p = panelSurya({ pose, monitor });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${520 * skala}" height="${1280 * skala}" viewBox="-260 -1240 520 1280"><rect x="-260" y="-1240" width="520" height="1280" fill="#fff"/>${p.svg}</svg>`;
  }

  const api = { WARNA, POSE, panelSurya, panelSuryaSVG };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PanelSurya = api;
})(typeof window !== 'undefined' ? window : globalThis);
