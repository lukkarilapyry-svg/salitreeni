'use strict';
/* Yksinkertaiset liikekuvat (tikku-ukot). Korostettu raaja = liikkuva osa.
   Koordinaatisto 160 × 96, lattia y = 89. */
const FIG = (() => {
  const P = (pts, c = '') => `<polyline points="${pts}"${c ? ` class="${c}"` : ''}/>`;
  const Q = (d, c = '') => `<path d="${d}"${c ? ` class="${c}"` : ''}/>`;
  const H = (x, y) => `<circle cx="${x}" cy="${y}" r="6.5" class="h"/>`;
  const ARR = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), l = 6;
    const h1 = [x2 - l * Math.cos(a - 0.5), y2 - l * Math.sin(a - 0.5)];
    const h2 = [x2 - l * Math.cos(a + 0.5), y2 - l * Math.sin(a + 0.5)];
    return `<polyline class="arr" points="${x1},${y1} ${x2},${y2}"/><polyline class="arr" points="${h1.map((n) => n.toFixed(1))} ${x2},${y2} ${h2.map((n) => n.toFixed(1))}"/>`;
  };
  const svg = (inner, floor = true) =>
    `<svg viewBox="0 0 160 96" class="figsvg" aria-hidden="true">${floor ? '<line x1="4" y1="90" x2="156" y2="90" class="floor"/>' : ''}${inner}</svg>`;

  return {
    // --- Keskivartalo
    deadbug: svg(
      H(36, 80) + P('44,83 88,83') + P('52,83 52,48') + P('52,83 24,58', 'mv') +
      P('88,83 90,58 114,58') + P('88,83 142,74', 'mv')),
    birddog: svg(
      H(44, 40) + P('54,50 100,50') + P('56,50 56,89') + P('54,50 14,52', 'mv') +
      P('100,50 102,89 128,89') + P('100,50 148,45', 'mv')),
    sideplank: svg(
      H(42, 54) + P('52,62 100,73 148,87', 'mv') + P('52,62 54,89 74,89') + P('52,62 52,30') +
      ARR(100, 64, 100, 46)),
    copenhagen: svg(
      '<rect x="114" y="62" width="40" height="28" rx="3" class="eq"/>' +
      H(34, 58) + P('44,66 90,62 148,58') + P('44,66 46,89 64,89') + P('44,66 48,38') +
      P('90,62 118,70', 'mv') + ARR(104, 82, 112, 74)),
    pallof: svg(
      '<rect x="8" y="6" width="12" height="84" rx="3" class="eq"/>' +
      `<line x1="20" y1="42" x2="76" y2="46" class="cable"/>` +
      H(90, 14) + P('90,22 90,58') + P('90,58 76,89') + P('90,58 104,89') +
      P('80,30 100,30') + P('80,30 86,46 94,46 100,30', 'mv')),
    suitcase: svg(
      H(78, 12) + P('78,20 78,56') + P('78,56 66,89') + P('78,56 92,88') +
      P('78,26 70,42 68,58', 'mv') + P('78,26 88,42 92,54') +
      '<circle cx="68" cy="70" r="8" class="kb"/>' + Q('M63,63 Q68,55 73,63', 'kbh') +
      ARR(110, 78, 146, 78)),

    // --- Lämmittely ja liikkuvuus
    catcow: svg(
      H(44, 60) + P('49,57 56,52') + P('56,52 56,89') + Q('M56,52 Q79,28 102,52', 'mv') + P('102,52 104,89 128,89')),
    hipflexor: svg(
      H(76, 12) + P('76,20 78,54') + P('76,26 68,40 74,52') + P('76,26 86,40 80,52') +
      P('78,54 104,56 106,89') + P('78,54 64,88 38,89', 'mv') + ARR(86, 66, 100, 60)),
    pelvictilt: svg(
      H(24, 80) + P('34,83 80,83') + P('80,83 100,58 120,89') + P('40,85 70,87') +
      Q('M66,72 Q78,62 90,72', 'arr') + ARR(86, 69, 90, 72)),
    breathing: svg(
      H(24, 80) + P('34,83 80,83') + P('80,83 100,58 120,89') + P('40,83 56,70 62,78') +
      Q('M50,58 Q55,52 60,58 Q65,64 70,58', 'arr')),
    bear: svg(
      H(42, 46) + P('54,52 100,50') + P('56,52 56,89') + P('100,50 104,78 128,88', 'mv') + ARR(118, 70, 118, 60)),
    pullapart: svg(
      H(80, 12) + P('80,20 80,56') + P('80,56 70,89') + P('80,56 90,89') +
      P('80,28 46,30', 'mv') + P('80,28 114,30', 'mv') + Q('M46,30 Q80,38 114,30', 'cable') +
      ARR(40, 30, 22, 30) + ARR(120, 30, 138, 30)),
    wgs: svg(
      H(116, 37) + P('82,64 106,46') + P('106,46 100,89') + P('106,46 114,8', 'mv') +
      P('82,64 112,62 116,89') + P('82,64 52,79 24,88')),
    hip9090: svg(
      H(80, 26) + P('80,34 80,72', 'mv') + P('80,40 64,60') + P('80,40 96,60') +
      P('84,74 120,78 100,90') + P('76,74 42,78 42,60') + Q('M60,18 Q80,8 100,18', 'arr') + ARR(96, 15, 100, 18)),
    openbook: svg(
      H(28, 78) + P('38,82 84,82') + P('84,82 104,64 124,82') + P('44,82 68,64') + P('44,82 20,62', 'mv') +
      Q('M64,54 Q44,38 24,50', 'arr') + ARR(28, 47, 24, 50)),
    child: svg(
      H(56, 80) + P('66,77 108,64', 'mv') + P('66,79 28,89') + P('108,64 88,88 124,89')),
  };
})();

const ytUrl = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
