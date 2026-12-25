/*
 * Smart Energy — 2D flat prop, drawn from the SOP 2026 description (no official sheet yet):
 * smart power meter in a closed panel box. Display shows Voltage (V, green), Current (A, orange) and
 * Energy (kWh, blue); LED WiFi (green, blinking = connected) and LED PULSE; MCB switch; controls the
 * aerator ON/OFF and schedules through the Crustea app (WiFi 2.4 GHz). Needs PLN 230 VAC.
 * Same outline as EBII (#101719, 6 px).
 *
 * Usage (browser or Node):
 *   smartEnergy({ nyala: true, nilai: { v: 221, a: 2.6, kwh: 128.4 }, led: true })
 *     -> { svg, w, h }   local coordinates: bottom centre of the box at (0, 0), box upward (y negative)
 *   smartEnergySVG({ nyala, nilai, led, skala }) -> complete SVG string (for previews)
 *
 * nyala: true = aerator output ON (display lit, MCB up); false = OFF
 * led  : true/false = WiFi/PULSE LEDs lit (toggle it over time to make them blink)
 */
(function (root) {
  const WARNA = {
    garis: '#101719',
    kotak: '#E8EEF0', kotakGelap: '#AAB9BD',
    layar: '#263E43',
    volt: '#7BD389', ampere: '#FFB020', kwh: '#5AB3E8',   // display colours as in the SOP table
    ledWifi: '#7BD389', ledPulse: '#FF6B5B', ledMati: '#5d6b70',
    mcb: '#ffffff', tuasOn: '#7BD389', tuasOff: '#E5533D',
  };
  const W = WARNA, OL = `stroke="${W.garis}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  const r = (x, y, w, h, rx, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${OL} ${extra}/>`;
  const t = (x, y, s, fs, fill, anchor = 'start', w = 700) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${fs}" font-weight="${w}" font-family="Poppins, Arial, sans-serif" fill="${fill}">${s}</text>`;

  function smartEnergy({ nyala = true, nilai = { v: 221, a: 2.6, kwh: 128.4 }, led = true } = {}) {
    let s = '';
    // cables in/out at the bottom
    s += `<path d="M-70 -10 V60 M70 -10 V60" stroke="${W.garis}" stroke-width="16" stroke-linecap="round"/>`;
    s += r(-95, -30, 50, 34, 8, W.kotakGelap) + r(45, -30, 50, 34, 8, W.kotakGelap);
    // box
    s += r(-160, -420, 320, 400, 26, W.kotak);
    s += `<rect x="-146" y="-406" width="292" height="372" rx="18" fill="#F7FAFB" stroke="${W.garis}" stroke-width="3"/>`;
    s += t(0, -372, 'SMART ENERGY', 22, W.garis, 'middle');
    // display
    s += r(-128, -352, 256, 150, 14, W.layar);
    if (nyala) {
      s += t(112, -312, `${nilai.v} V`, 34, W.volt, 'end');
      s += t(112, -268, `${nilai.a.toFixed(1)} A`, 34, W.ampere, 'end');
      s += t(112, -224, `${nilai.kwh.toFixed(1)} kWh`, 28, W.kwh, 'end');
    } else {
      s += t(112, -268, '0.0 A', 34, '#5f7479', 'end');
    }
    // LEDs
    s += `<circle cx="-100" cy="-172" r="12" fill="${led ? W.ledWifi : W.ledMati}" ${OL} stroke-width="4"/>` + t(-80, -164, 'WiFi', 20, W.garis);
    s += `<circle cx="30" cy="-172" r="12" fill="${led && nyala ? W.ledPulse : W.ledMati}" ${OL} stroke-width="4"/>` + t(50, -164, 'PULSE', 20, W.garis);
    // MCB switch
    s += r(-60, -140, 120, 92, 10, W.mcb);
    s += r(-22, nyala ? -132 : -98, 44, 42, 8, nyala ? W.tuasOn : W.tuasOff);
    s += t(0, nyala ? -58 : -112, nyala ? 'ON' : 'OFF', 18, W.garis, 'middle');   // label on the side the lever is not
    return { svg: s, w: 330, h: 480 };
  }

  function smartEnergySVG({ nyala, nilai, led, skala = 1 } = {}) {
    const p = smartEnergy({ nyala, nilai, led });
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${420 * skala}" height="${560 * skala}" viewBox="-210 -470 420 560"><rect x="-210" y="-470" width="420" height="560" fill="#fff"/>${p.svg}</svg>`;
  }

  const api = { WARNA, smartEnergy, smartEnergySVG };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SmartEnergy = api;
})(typeof window !== 'undefined' ? window : globalThis);
