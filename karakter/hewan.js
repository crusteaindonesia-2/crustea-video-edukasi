/*
 * Hewan budidaya — fish and shrimp, used AS-IS from the owner's images (not redrawn), so they look
 * the same in every video.
 * Since Episode 2 (25 Nov 2026) the default is the POND MODEL images (side view, swimming left):
 *   Fish   : assets/ikan-kolam-referensi.webp  -> assets/ikan-kolam.png  (1353 x 814, background removed)
 *   Shrimp : assets/udang-kolam-referensi.webp -> assets/udang-kolam.png (1345 x 879, background removed)
 * The older icon-style images are still available with { versi: 'ikon' }:
 *   Fish   : assets/ikan-referensi.png  -> assets/ikan.png  (867 x 1386; only the enclosed inside filled white,
 *            exactly how it looks on a white background — the outline is untouched)
 *   Shrimp : assets/udang-referensi.webp -> assets/udang.png (1216 x 1216; cropped only)
 *
 * Usage (browser or Node):
 *   ikan({ lebar: 260 })  -> { svg, w, h }   pond model, swimming left; bottom centre at (0, 0)
 *   udang({ lebar: 240 }) -> { svg, w, h }   pond model, swimming left; bottom centre at (0, 0)
 *   ikan({ versi: 'ikon' }) / udang({ versi: 'ikon' }) -> the older icon-style images
 * Animate only with transforms (move, small bob); do not change the drawings.
 */
(function (root) {
  const GAMBAR = { ikan: { f: 'ikan-kolam.png', w: 1353, h: 814 }, udang: { f: 'udang-kolam.png', w: 1345, h: 879 },
    ikanIkon: { f: 'ikan.png', w: 867, h: 1386 }, udangIkon: { f: 'udang.png', w: 1216, h: 1216 } };
  const SRC = {};
  for (const k of Object.keys(GAMBAR)) {
    SRC[k] = 'assets/' + GAMBAR[k].f;
    if (typeof module !== 'undefined' && module.exports) {
      try {
        const fs = require('fs'), path = require('path');
        SRC[k] = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, '..', 'assets', GAMBAR[k].f)).toString('base64');
      } catch (e) { /* keep the relative path */ }
    }
  }
  function gambar(k, lebar) {
    const g = GAMBAR[k], h = lebar * g.h / g.w;
    return { svg: `<image href="${SRC[k]}" x="${-lebar / 2}" y="${-h}" width="${lebar}" height="${h.toFixed(1)}"/>`, w: lebar, h };
  }
  const ikan = ({ lebar = 260, versi = 'kolam' } = {}) => gambar(versi === 'ikon' ? 'ikanIkon' : 'ikan', lebar);
  const udang = ({ lebar = 240, versi = 'kolam' } = {}) => gambar(versi === 'ikon' ? 'udangIkon' : 'udang', lebar);

  const api = { ikan, udang };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Hewan = api;
})(typeof window !== 'undefined' ? window : globalThis);
