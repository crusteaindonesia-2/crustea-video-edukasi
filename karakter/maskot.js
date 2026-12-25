/*
 * Maskot Crustea — the narrator character (replaces the farmer in the videos).
 *   Reference : assets/maskot-crustea-referensi.webp  (owner's image)
 *   Cutout    : assets/maskot-crustea.png             (original face, transparent background, 1293 x 841)
 *   Base      : assets/maskot-crustea-dasar.png        (same, without eyebrows and mouth)
 *
 * The body, eyes, hands and logo always come from the owner's image. An expression only redraws
 * the eyebrows, the pupils (when needed) and the mouth, in the same black-outline sticker style.
 *
 * Usage (browser or Node):
 *   maskot({ ekspresi: 'normal', lebar: 400, mulut: 0, cermin: false })
 *     -> { svg, w, h, alas }   local coordinates: bottom of the column at (0, 0), mascot upward (y negative)
 *   maskotSVG({ ekspresi, lebar, mulut, cermin }) -> complete SVG string (for previews)
 *
 * Expressions (EKSPRESI):
 *   'normal'  : friendly, explaining (calm smile)
 *   'senang'  : excited / proud (big open smile + accent lines) — like the reference image
 *   'kaget'   : surprised / alert (raised brows, small pupils, round mouth + shock lines)
 *   'bingung' : asking / puzzled (one brow up, eyes looking up, small wavy mouth + "?")
 *   'serius'  : focused / careful (flat brows, eyes looking down, straight mouth)
 * mulut : 0..1, how far the mouth is open while talking (0 = closed shape of the expression)
 * cermin: true = mirrored horizontally (note: the "Crustea" text on the ring would read backwards)
 */
(function (root) {
  const WARNA = {
    garis: '#16191B',     // outline (same as the image)
    stiker: '#ffffff',    // white sticker border around the eyebrows
    rongga: '#4A1410',    // inside of the mouth
    lidah: '#F08A80',     // tongue
    gigi: '#ffffff',      // teeth
    aksenKuning: '#F5C518', aksenHijau: '#8CC63F',   // accent lines (as in the reference image)
  };
  const EKSPRESI = ['normal', 'senang', 'kaget', 'bingung', 'serius'];
  const GAMBAR = { w: 1293, h: 841, alasX: 660 };   // alasX = x of the bottom of the column

  let SRC = 'assets/maskot-crustea-dasar.png';
  if (typeof module !== 'undefined' && module.exports) {
    try {
      const fs = require('fs'), path = require('path');
      SRC = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '..', 'assets', 'maskot-crustea-dasar.png')).toString('base64');
    } catch (e) { /* keep the relative path */ }
  }

  const G = WARNA.garis;
  const alis = (d) => `<path d="${d}" fill="none" stroke="${WARNA.stiker}" stroke-width="26" stroke-linecap="round"/>` +
    `<path d="${d}" fill="none" stroke="${G}" stroke-width="13" stroke-linecap="round"/>`;
  // redraw both pupils (covers the original ones); dx, dy = gaze offset, r = pupil radius
  function pupil(dx, dy, r) {
    const mata = [[602, 125, 33, 51], [740, 107, 30, 47]];
    return mata.map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff"/>` +
      `<circle cx="${cx + dx}" cy="${cy + dy}" r="${r}" fill="${G}"/><circle cx="${cx + dx + r * 0.35}" cy="${cy + dy - r * 0.4}" r="${r * 0.32}" fill="#fff"/>`).join('');
  }
  // mouth shapes; o = 0..1 opening while talking
  function mulutSenyum(o, besar) {
    const lebar = besar ? 58 : 50, y0 = besar ? 186 : 192, dalam = (besar ? 80 : 22) + (besar ? 14 : 46) * o;
    if (!besar && o < 0.05) return `<path d="M${682 - lebar} ${y0} Q682 ${y0 + 44} ${682 + lebar} ${y0 - 4}" fill="none" stroke="${G}" stroke-width="10" stroke-linecap="round"/>`;
    const d = `M${682 - lebar} ${y0} Q682 ${y0 + 10} ${682 + lebar} ${y0 - 6} Q${682 + lebar * 0.75} ${y0 + dalam} 682 ${y0 + dalam + 6} Q${682 - lebar * 0.75} ${y0 + dalam} ${682 - lebar} ${y0} Z`;
    return `<clipPath id="mk${besar ? 'b' : 'k'}"><path d="${d}"/></clipPath><path d="${d}" fill="${WARNA.rongga}"/>` +
      `<g clip-path="url(#mk${besar ? 'b' : 'k'})"><rect x="${682 - lebar}" y="${y0 - 10}" width="${lebar * 2}" height="${10 + dalam * 0.22}" fill="${WARNA.gigi}"/>` +
      (dalam > 30 ? `<ellipse cx="682" cy="${y0 + dalam + 4}" rx="${lebar * 0.62}" ry="${dalam * 0.42}" fill="${WARNA.lidah}"/>` : '') + `</g>` +
      `<path d="${d}" fill="none" stroke="${G}" stroke-width="9" stroke-linejoin="round"/>`;
  }
  const mulutO = (o) => `<ellipse cx="682" cy="214" rx="${(22 + 8 * o).toFixed(1)}" ry="${(27 + 14 * o).toFixed(1)}" fill="${WARNA.rongga}" stroke="${G}" stroke-width="9"/>` +
    `<ellipse cx="682" cy="${(226 + 8 * o).toFixed(1)}" rx="${(12 + 4 * o).toFixed(1)}" ry="${(9 + 5 * o).toFixed(1)}" fill="${WARNA.lidah}"/>`;
  const mulutKecil = (o, x, miring) => o < 0.05
    ? `<path d="M${x - 26} ${206 + miring} q13 -10 26 0 t26 0" fill="none" stroke="${G}" stroke-width="9" stroke-linecap="round"/>`
    : `<ellipse cx="${x}" cy="206" rx="${(18 + 4 * o).toFixed(1)}" ry="${(6 + 16 * o).toFixed(1)}" fill="${WARNA.rongga}" stroke="${G}" stroke-width="8" transform="rotate(${-miring * 2} ${x} 206)"/>`;
  const mulutDatar = (o) => o < 0.05
    ? `<path d="M648 206 L716 202" stroke="${G}" stroke-width="10" stroke-linecap="round"/>`
    : `<ellipse cx="682" cy="205" rx="${(30 - 4 * o).toFixed(1)}" ry="${(5 + 15 * o).toFixed(1)}" fill="${WARNA.rongga}" stroke="${G}" stroke-width="8"/>`;

  function wajah(ekspresi, o) {
    switch (ekspresi) {
      case 'senang':
        return alis('M540 54 Q578 6 618 22') + alis('M696 18 Q738 -6 774 30') + mulutSenyum(o, true);
      case 'kaget':
        return alis('M542 34 Q580 -16 620 0') + alis('M694 -6 Q736 -30 774 6') + pupil(0, 2, 13) + mulutO(o);
      case 'bingung':
        return alis('M540 40 Q580 -14 620 6') + alis('M698 38 Q736 32 774 48') + pupil(10, -18, 18) + mulutKecil(o, 696, 4);
      case 'serius':
        return alis('M542 52 Q580 38 620 46') + alis('M696 40 Q736 34 774 46') + pupil(4, 20, 19) + mulutDatar(o);
      default:   // normal
        return alis('M540 62 Q578 18 616 30') + alis('M697 30 Q737 8 772 42') + mulutSenyum(o, false);
    }
  }
  function aksen(ekspresi) {
    const L = (d, c, w = 22) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    if (ekspresi === 'senang') return L('M380 -10 l-50 -40', WARNA.aksenKuning) + L('M430 -40 l-26 -58', WARNA.aksenKuning) + L('M500 -50 l4 -64', WARNA.aksenKuning) +
      L('M1000 30 l58 -36', WARNA.aksenHijau, 16) + L('M1030 80 l60 -10', WARNA.aksenHijau, 16);
    if (ekspresi === 'kaget') return L('M560 -60 l-30 -50', G, 16) + L('M680 -80 v-60', G, 16) + L('M800 -60 l30 -50', G, 16);
    if (ekspresi === 'bingung') return `<text x="830" y="10" font-size="190" font-family="Kalam, sans-serif" font-weight="700" fill="${G}" stroke="#fff" stroke-width="10" paint-order="stroke">?</text>`;
    return '';
  }

  function maskot({ ekspresi = 'normal', lebar = 400, mulut = 0, cermin = false } = {}) {
    if (!EKSPRESI.includes(ekspresi)) throw new Error(`Unknown expression "${ekspresi}". Choose: ${EKSPRESI.join(', ')}`);
    const k = lebar / GAMBAR.w, h = GAMBAR.h * k;
    const isi = `<image href="${SRC}" x="0" y="0" width="${GAMBAR.w}" height="${GAMBAR.h}"/>${wajah(ekspresi, Math.max(0, Math.min(1, mulut)))}${aksen(ekspresi)}`;
    const svg = `<g transform="${cermin ? 'scale(-1 1) ' : ''}scale(${k}) translate(${-GAMBAR.alasX} ${-GAMBAR.h})">${isi}</g>`;
    return { svg, w: lebar, h, alas: { x: 0, y: 0 } };
  }

  function maskotSVG({ ekspresi, lebar = 400, mulut, cermin } = {}) {
    const p = maskot({ ekspresi, lebar, mulut, cermin }), k = lebar / GAMBAR.w;
    const x0 = -GAMBAR.alasX * k - 40, y0 = -p.h - 70, W = p.w + 80, H = p.h + 90;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${x0} ${y0} ${W} ${H}"><rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="#fff"/>${p.svg}</svg>`;
  }

  const api = { WARNA, EKSPRESI, maskot, maskotSVG };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Maskot = api;
})(typeof window !== 'undefined' ? window : globalThis);
