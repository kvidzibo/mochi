// Original pictures and spoken names for the symbols in story books and songs.
// Reuses room toys, friends and safari animals; everything else is drawn here.
(() => {
  'use strict';

  const ink = '#714438', brown = '#c98a59', gold = '#ffbf45', sunny = '#ffe04f', berry = '#f87372';
  const pink = '#ff9fb5', green = '#5dbb7c', leafy = '#8ed98a', sky = '#7fd0ee', glass = '#bfe9fa';
  const blue = '#5a9cf0', violet = '#b78af0', cream = '#fff6de', skin = '#ffcf8f', steel = '#c9ced6';

  const p = (d, fill, stroke = ink, width = 3) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const l = (d, stroke = ink, width = 3) => p(d, 'none', stroke, width);
  // A thick coloured line with a dark outline: stems, sticks, fingers.
  const ol = (d, color, width) => l(d, ink, width + 6) + l(d, color, width);
  const o = (x, y, rx, ry, fill, stroke = ink, width = 3) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const c = (x, y, r, fill, stroke, width) => o(x, y, r, r, fill, stroke, width);
  const r = (x, y, w, h, rx, fill, stroke = ink) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
  const g = (transform, art) => `<g transform="${transform}">${art}</g>`;
  const at = (x, y, scale, art, turn = 0) => g(`translate(${x} ${y}) rotate(${turn}) scale(${scale})`, art);
  const shine = d => l(d, '#ffffffaa', 5);

  const eyes = (x, y, gap = 0) => [x, 100 - x + gap].map(a => o(a, y, 3.6, 5, '#613728', 'none') + c(a + 1, y - 2, 1.3, 'white', 'none')).join('');
  const cheeks = (x, y, gap = 0) => [x, 100 - x + gap].map(a => o(a, y, 6, 3.5, '#ff9b8399', 'none')).join('');
  const smile = (x, y, w = 5) => l(`M${x - w} ${y}Q${x} ${y + w + 2} ${x + w} ${y}`, '#613728', 2.5);

  // Building blocks drawn around their own origin.
  const leaf = (x, y, turn, scale = 1, fill = leafy) => at(x, y, scale, p('M0 0Q14 -15 32 0Q14 15 0 0Z', fill) + l('M6 0H24', '#4c9f68', 2), turn);
  const heartPath = 'M50 88Q8 58 8 33Q8 12 28 12Q42 12 50 27Q58 12 72 12Q92 12 92 33Q92 58 50 88Z';
  const heart = (fill, light) => p(heartPath, fill) + l('M20 34Q20 22 31 21', light, 6);
  const drop = (x, y, scale) => at(x, y, scale, p('M0 -24Q18 2 16 12Q13 26 0 26Q-13 26 -16 12Q-18 2 0 -24Z', '#6cc4f2', '#3f86bd') + l('M-8 10Q-8 0 -2 -6', '#d8f3ff', 4));
  const sparkle = (x, y, scale, fill = '#ffda51') => at(x, y, scale, p('M0 -12Q2 -2 12 0Q2 2 0 12Q-2 2 -12 0Q-2 -2 0 -12Z', fill, '#c97929', 2.5 / scale));
  const flower = (x, y, scale, fill, middle = gold) => at(x, y, scale,
    [0, 72, 144, 216, 288].map(a => g(`rotate(${a})`, o(0, -11, 7.5, 9, fill))).join('') + c(0, 0, 6.5, middle));
  const star = () => window.art('star').replace(/^<svg[^>]*>|<\/svg>$/g, '');
  const disc = (fill, light) => c(50, 50, 42, fill) + l('M22 42Q26 25 43 20', light, 6);
  const square = (fill, light) => r(10, 10, 80, 80, 16, fill) + l('M22 38V28Q22 22 30 22H40', light, 6);
  const closedBook = (cover, spine) => r(18, 8, 66, 84, 8, spine) + r(24, 76, 60, 12, 3, cream) +
    p('M26 8H78Q84 8 84 14V76H26Z', cover) + r(38, 24, 34, 20, 5, cream) + l('M45 31H65M45 37H59', brown, 3) + l('M24 82H80', '#e3cfa4', 2);
  const envelope = r(8, 22, 84, 58, 9, cream) + l('M12 76L38 52M88 76L62 52', '#dcbd8c') + p('M10 28Q10 23 16 23H84Q90 23 90 28L54 55Q50 58 46 55Z', '#ffe9b8');
  const moon = c(50, 50, 43, '#ffe58a', '#c98c2c') + c(33, 33, 8, '#f6cf63', 'none') + c(66, 66, 10, '#f6cf63', 'none') + c(68, 30, 5, '#f6cf63', 'none') + l('M17 44Q22 24 40 16', '#fff6c2', 5);
  const face = c(50, 50, 43, '#ffdc5e', '#c98c2c') + l('M17 44Q22 24 40 16', '#fff2a8', 5);
  const shut = (y, way) => l(`M27 ${y}Q34 ${y + way} 41 ${y}M59 ${y}Q66 ${y + way} 73 ${y}`, '#613728', 3.5);
  const zed = (x, y, scale, color = '#7f8ff0') => at(x, y, scale, ol('M0 0H22L0 26H22', color, 5));
  const hand = ol('M-15 0V-26', skin, 9) + ol('M-5 -2V-34', skin, 9) + ol('M6 -2V-32', skin, 9) + ol('M16 0V-24', skin, 9) +
    ol('M-18 22L-32 6', skin, 10) + r(-22, -6, 44, 46, 17, skin) + r(-19, -9, 38, 20, 6, skin, 'none') +
    p('M-24 18L-18 26L-18 12Z', skin, 'none') + l('M-10 22Q0 28 10 20', '#e3a469', 2.5);
  const print = (x, y, turn) => at(x, y, 1, o(0, 8, 11, 17, '#8fb4e8', '#4f79b8') +
    [[-10, -16, 4], [-3, -21, 4.5], [5, -20, 4], [11, -15, 3.5]].map(([a, b, s]) => c(a, b, s, '#8fb4e8', '#4f79b8', 2)).join(''), turn);
  const paw = (x, y, scale, turn) => at(x, y, scale, p('M0 -2Q14 -2 17 12Q18 22 8 20Q0 17 -8 20Q-18 22 -17 12Q-14 -2 0 -2Z', '#a98be8', '#6b53b0') +
    [[-17, -9, -20], [-6, -19, -6], [6, -19, 6], [17, -9, 20]].map(([a, b, t]) => g(`rotate(${t} ${a} ${b})`, o(a, b, 5.5, 7.5, '#a98be8', '#6b53b0'))).join(''), turn);
  const fork = x => l(`M${x - 6} 12V30Q${x - 6} 40 ${x} 40Q${x + 6} 40 ${x + 6} 30V12M${x} 12V40`, '#8b95a3', 4) + ol(`M${x} 46V88`, steel, 4);
  const knife = x => p(`M${x - 4} 50V16Q${x + 9} 22 ${x + 6} 50Z`, '#e6eaef', '#8b95a3') + ol(`M${x} 56V88`, steel, 4);
  const notes = color => l('M32 70V26L78 14V58', ink, 5) + p('M32 26L78 14V26L32 38Z', color) + o(22, 72, 13, 10, color) + o(68, 60, 13, 10, color);
  const snow = [[14, 16], [84, 12], [92, 52], [8, 56], [20, 90], [86, 88]].map(([x, y]) => c(x, y, 4, 'white', '#8cc4e3', 2)).join('');

  const drawn = {
    '🌾': l('M4 92Q50 84 96 92', sky, 6) + l('M30 92Q24 60 12 44M70 92Q74 62 88 50', green, 4) +
      ol('M40 92Q38 60 34 38', green, 2) + ol('M58 92Q60 54 66 26', green, 2) + ol('M50 92V52', green, 2) +
      r(27, 14, 13, 30, 6.5, '#9a6240') + r(60, 6, 13, 28, 6.5, '#9a6240') + r(44, 30, 12, 26, 6, '#9a6240') + l('M31 20V34M64 12V24', '#c48a62', 3),
    '🪨': p('M8 80Q2 54 22 40Q38 16 62 26Q90 32 94 64Q98 84 80 86H20Q10 87 8 80Z', '#bdb6c9') +
      l('M22 50Q34 32 54 32', '#e6e1ee', 5) + l('M62 58L72 70M36 66L44 74', '#8f879f') + l('M4 90Q10 80 14 90M84 90Q90 80 96 88', green, 4),
    '🦢': l('M6 90Q28 84 50 90T94 90', sky, 5) +
      p('M22 62Q20 88 55 88Q90 88 95 56Q82 68 68 60Q52 48 40 60Q36 42 44 30Q54 10 35 8Q18 7 17 24Q26 20 30 28Q22 44 22 62Z', '#fffdf6') +
      p('M18 22L4 27L18 31Z', '#ff9a3d') + c(28, 18, 2.6, ink, 'none') + l('M50 70Q66 82 84 66M56 62Q66 70 78 62', '#d5cfe4', 3.5),
    '📕': closedBook('#ef5a4c', '#b93c3a'),
    '📘': closedBook(blue, '#3566b8'),
    '👒': o(50, 68, 46, 18, '#ffe08a') + p('M24 64Q20 20 50 20Q80 20 76 64Q50 76 24 64Z', '#ffd15c') +
      p('M23 50Q50 62 77 50L76 64Q50 76 24 64Z', berry) + l('M32 38Q36 28 48 26', '#fff0b0', 5) + flower(72, 58, .62, 'white'),
    '💧': drop(50, 50, 1.75),
    '💦': drop(34, 34, 1.05) + drop(72, 46, .8) + drop(44, 78, .7),
    '🌿': ol('M50 96Q46 54 54 12', green, 2) + leaf(49, 80, -150, .95) + leaf(50, 78, -30, .95) + leaf(49, 58, -155, .85) +
      leaf(51, 56, -30, .85) + leaf(50, 38, -150, .7) + leaf(52, 36, -35, .7) + leaf(54, 16, -85, .6),
    '✉️': envelope + r(70, 30, 12, 13, 2, berry),
    '💌': envelope + at(32, 34, .36, heart(berry, '#ffb1a8')),
    '📮': r(42, 58, 16, 34, 3, '#9a6240') + o(50, 93, 22, 5, '#7d4d33') + p('M18 68V34Q18 8 50 8Q82 8 82 34V68Z', '#ef5a4c') +
      r(30, 26, 40, 9, 4.5, '#6b2c2c', 'none') + r(34, 44, 32, 16, 3, cream) + l('M40 50H60M40 55H54', brown, 2.5) + l('M26 30Q28 18 40 15', '#ff9c8f', 5) +
      p('M56 20H72V31H56Z', 'white') + l('M56 21L64 27L72 21', brown, 2),
    '💨': l('M6 36H58Q76 36 74 22Q71 10 59 15', '#8ccbe6', 8) + l('M14 57H76Q94 57 90 73Q85 85 73 79', '#b3e0f2', 8) +
      l('M26 78H52M6 16H30', '#8ccbe6', 6) + leaf(70, 46, -30, .5, gold),
    '🌵': ol('M36 56H27Q20 56 20 48V38M64 46H73Q80 46 80 38V30', '#6cc98a', 10) + r(36, 8, 28, 74, 14, '#6cc98a') +
      l('M44 22V60M56 30V66', '#4aa56e') + p('M26 72H74L68 96H32Z', '#e88a5a') + r(22, 66, 56, 11, 4, '#f6a474') + flower(50, 10, .55, pink),
    '🐦': p('M72 58L97 48L92 72Z', '#3f86d8') + o(46, 54, 31, 28, '#6fb9ee') + o(42, 64, 19, 15, '#fff3d6', 'none') +
      p('M50 48Q78 42 84 68Q64 76 50 62Z', '#4a97d8') + p('M19 42L4 49L20 55Z', gold) + c(32, 42, 4.2, '#613728', 'none') + c(33, 40.5, 1.4, 'white', 'none') +
      o(27, 53, 5, 3, '#ff9b83', 'none') + l('M40 82V93M54 82V93M35 93H45M49 93H59', '#e58b3a', 3.5) + l('M40 30Q46 24 54 26', '#b5dcf7', 4),
    '🥀': ol('M56 94Q58 56 44 40Q34 30 24 42', green, 2) + leaf(56, 76, 30, .8, '#b7c979') + leaf(53, 62, 150, .7, '#b7c979') +
      p('M8 44Q6 66 22 72Q38 68 38 46Q30 54 23 46Q16 54 8 44Z', '#d8889c') + l('M18 60Q22 64 27 60', '#a85872', 2.5) +
      o(78, 90, 8, 4.5, '#d8889c') + p('M10 44L23 36L37 46Q23 52 10 44Z', '#8fbf7a'),
    '🌹': ol('M50 96V52', green, 2) + leaf(50, 80, -30, .9) + leaf(50, 70, -150, .8) + p('M26 46L50 62L74 46Q50 40 26 46Z', green) +
      p('M22 34Q20 6 50 8Q80 6 78 34Q76 58 50 58Q24 58 22 34Z', '#ef4f6a') +
      l('M50 32Q58 28 53 21Q42 18 39 30Q39 43 52 44Q66 42 65 27Q61 14 46 15', '#b12c4c', 3) + l('M28 30Q29 18 39 14', '#ff9aac', 4),
    '🔥': p('M50 5Q62 26 76 40Q90 56 84 74Q76 95 50 95Q24 95 16 74Q10 54 28 36Q32 50 40 48Q36 26 50 5Z', '#ff8a3d', '#b8452a') +
      p('M50 44Q66 60 64 76Q60 90 50 90Q38 90 36 76Q34 64 44 56Q46 62 50 60Q46 52 50 44Z', '#ffd95a', 'none') + l('M24 66Q22 54 30 46', '#ffb877', 4),
    '🐛': l('M38 82V90M54 84V92M70 82V90M84 78V86', ink, 4) + c(84, 68, 12, leafy) + c(68, 62, 13, '#6cc98a') + c(52, 68, 13, leafy) +
      c(37, 62, 13, '#6cc98a') + l('M14 30Q10 16 6 14M28 28Q30 14 36 10', ink, 3) + c(6, 13, 3, berry) + c(36, 9, 3, berry) +
      c(22, 46, 18, leafy) + o(15, 44, 2.8, 4, '#613728', 'none') + o(28, 44, 2.8, 4, '#613728', 'none') + smile(21, 52, 4) +
      o(10, 52, 4, 2.5, '#ff9b83', 'none') + o(33, 52, 4, 2.5, '#ff9b83', 'none'),
    '🍯': p('M24 32Q12 40 12 60Q12 93 50 93Q88 93 88 60Q88 40 76 32Z', '#ffb93c') + p('M26 33H74Q76 50 66 50Q60 50 60 42Q58 36 52 40Q50 56 42 56Q34 56 34 44Q32 38 26 33Z', '#ffe27a', 'none') +
      r(20, 14, 60, 20, 8, '#e8794c') + l('M28 22H50', '#ffb293', 4) + r(31, 58, 38, 24, 7, cream) + at(41, 61, .18, heart(berry, berry)) + l('M20 62Q20 50 26 46', '#ffe4a3', 4),
    '🖌️': ol('M90 10L52 48', gold, 8) + ol('M50 50L40 60', steel, 12) + p('M36 50Q20 60 10 92Q40 84 52 64Z', berry) + l('M22 80Q28 68 36 62', '#ffb1a8', 4),
    '🎨': p('M50 8Q95 8 94 46Q93 66 72 62Q58 60 60 74Q62 93 44 92Q6 90 6 48Q6 8 50 8Z', '#f0c489') + l('M16 40Q20 22 38 16', '#fde2b7', 5) +
      c(30, 38, 9, berry) + c(53, 26, 9, sunny) + c(76, 38, 9, blue) + c(24, 62, 9, green) + c(42, 76, 6, '#fff9ec'),
    '⚫': disc('#4a4452', '#8d8798'), '🟡': disc(sunny, '#fff6b5'), '🔴': disc('#ef5a4c', '#ffa79c'),
    '🔵': disc(blue, '#b5d5ff'), '🟢': disc('#62cc7c', '#c1f2c5'), '⚪': disc('#fffdf6', 'white'),
    '🟨': square(sunny, '#fff6b5'), '🟪': square(violet, '#e0ccff'), '⬜': square('#fffdf6', 'white'),
    '🔷': p('M50 5L91 50L50 95L9 50Z', blue) + l('M26 46L48 22', '#b5d5ff', 6),
    '🪟': r(9, 6, 82, 82, 9, brown) + r(18, 15, 64, 64, 4, glass) + p('M26 62Q26 54 34 54Q36 46 46 48Q54 46 56 54Q64 56 62 62Z', 'white', 'none') +
      c(68, 30, 8, sunny, 'none') + l('M50 15V79M18 47H82', ink, 9) + l('M50 15V79M18 47H82', brown, 4) + r(4, 84, 92, 10, 4, '#e0a674'),
    '🍋': leaf(60, 20, -40, .8) + p('M10 54Q10 26 44 22Q74 16 86 36Q96 40 92 50Q92 80 58 84Q30 90 16 68Q6 62 10 54Z', sunny, '#c98c2c') +
      l('M22 50Q26 36 42 32', '#fff7b0', 5) + l('M60 66L62 68M70 58L72 60M50 72L52 74', '#e5b93a', 3),
    '🌲': r(43, 78, 14, 18, 3, '#9a6240') + p('M50 42L90 82Q50 90 10 82Z', '#4fae7c') + p('M50 22L80 58Q50 66 20 58Z', '#5dbf88') +
      p('M50 4L70 34Q50 40 30 34Z', '#74d09a') + l('M40 28L50 12M32 52L44 36M24 76L38 58', '#a6e8bd', 4),
    '🔦': g('translate(4 12) rotate(-28 50 50) scale(.84)', p('M74 30L99 14V88L74 72Z', '#fff3a0cc', 'none') + r(2, 40, 50, 22, 9, berry) +
      p('M50 38L70 26V76L50 64Z', gold) + o(70, 51, 5, 25, '#fffbd6') + r(20, 35, 14, 7, 3, ink, 'none') + l('M10 46H40', '#ffb1a8', 4)),
    '🧹': ol('M84 6L46 54', brown, 5) + p('M36 44L60 62L40 95Q20 92 6 72Z', '#ffcf5c') + l('M24 74L34 60M36 84L46 68', '#d99a2e', 3) + ol('M36 47L58 63', berry, 5),
    '🌕': moon,
    '🌝': moon + eyes(36, 46) + cheeks(28, 57) + smile(50, 56, 7),
    '👢': p('M30 10H64V56Q86 58 92 72Q95 86 86 88H30Q26 88 26 82Z', '#ffc93c') + r(22, 82, 72, 11, 5, '#9a6240') +
      r(25, 6, 44, 14, 6, berry) + l('M36 28V62', '#ffe89b', 5) + l('M64 62Q72 66 74 74', '#e09a1c', 3),
    '🐾': paw(32, 36, 1.05, -18) + paw(68, 72, 1.05, 14),
    '👣': print(32, 56, -10) + g('translate(100 0) scale(-1 1)', print(32, 44, -10)),
    '🏝️': o(50, 84, 47, 11, sky, '#3f86bd') + p('M12 82Q50 46 88 82Q50 90 12 82Z', '#ffe09a') + ol('M52 68Q46 46 56 30', brown, 5) +
      leaf(56, 30, -160, 1) + leaf(56, 30, -20, 1) + leaf(56, 30, -110, .9) + leaf(56, 30, -65, .9) + leaf(56, 30, 150, .8) + leaf(56, 30, 20, .8) + c(54, 34, 4, '#9a6240'),
    '🐠': p('M40 28Q52 10 66 26ZM42 72Q52 88 62 74Z', gold) + p('M8 50Q32 16 66 34L92 20Q84 50 92 80L66 66Q32 84 8 50Z', sunny, '#c98c2c') +
      l('M36 32Q44 50 36 68M56 32Q63 50 56 68', blue, 7) + c(22, 46, 4.2, '#613728', 'none') + c(23, 44.5, 1.4, 'white', 'none') + l('M14 56Q18 59 22 57', '#613728', 2.5),
    '🎶': at(-2, 8, .62, notes(violet)) + at(40, 38, .6, notes(berry)) + sparkle(74, 18, .7),
    '🍁': ol('M50 96V66', '#b5562c', 2) + p('M50 6L60 26L76 18L72 40L93 42L78 58L84 72L58 70L50 82L42 70L16 72L22 58L7 42L28 40L24 18L40 26Z', '#ef6a3a', '#9c3c22') +
      l('M50 70V30M50 56L32 44M50 56L68 44M50 44L40 32M50 44L60 32', '#ffb072', 3),
    '🧵': r(28, 22, 44, 56, 5, violet) + l('M30 34L70 28M30 46L70 40M30 58L70 52M30 70L70 64', '#8b62c9') + r(18, 8, 64, 16, 7, brown) +
      r(18, 76, 64, 16, 7, brown) + l('M70 60Q92 62 84 84', violet, 3) + l('M26 14H48', '#e9bb8e', 4),
    '🧊': p('M50 6L90 27V71L50 94L10 71V27Z', '#c9f0fb', '#4f9cc2') + p('M10 27L50 48L90 27L50 6Z', '#e6faff', '#4f9cc2') +
      l('M50 48V94', '#4f9cc2') + l('M20 42V62M60 60L80 49', 'white', 5),
    '🦭': p('M10 86Q-2 84 4 72L22 62ZM90 86Q102 84 96 72L78 62Z', '#8f9db5') + p('M14 90Q8 60 30 52Q22 12 50 10Q78 12 70 52Q92 60 86 90Q50 97 14 90Z', '#b9c4d6') +
      o(50, 76, 21, 15, '#eef2f8', 'none') + eyes(37, 32) + o(50, 46, 14, 10, '#eef2f8', 'none') + o(50, 41, 4.5, 3.2, '#613728', 'none') +
      l('M50 44V48M44 49Q50 54 56 49', '#613728', 2.5) + l('M34 44L22 41M34 48L22 50M66 44L78 41M66 48L78 50', '#7d8794', 2) + cheeks(29, 42) + l('M34 20Q40 14 48 14', '#dde4ee', 4),
    '🍽️': c(50, 52, 31, 'white', '#9aa4b2') + c(50, 52, 20, '#f6f0e4', '#d9cdb8') + fork(10) + knife(90),
    '🍴': at(-8, -10, 1.2, fork(34)) + at(-8, -10, 1.2, knife(64)),
    '🎡': ol('M50 46L28 92M50 46L72 92', '#8fa3c9', 4) + r(18, 88, 64, 8, 4, '#8fa3c9') + c(50, 44, 35, 'none', ink, 9) + c(50, 44, 35, 'none', berry, 4) +
      l('M50 9V79M15 44H85M25 19L75 69M25 69L75 19', '#8b95a3', 2.5) +
      [[50, 9, gold], [75, 19, sky], [85, 44, leafy], [75, 69, violet], [50, 79, pink], [25, 69, gold], [15, 44, sky], [25, 19, leafy]]
        .map(([x, y, fill]) => r(x - 7, y - 5, 14, 12, 4, fill)).join('') + c(50, 44, 7, sunny),
    '🥦': p('M38 52H62L66 93H34Z', '#b5e08a') + l('M46 62V84', '#8fc46c') + c(27, 44, 18, green) + c(73, 44, 18, green) + c(50, 28, 22, '#6cc98a') +
      c(40, 50, 13, '#6cc98a') + c(61, 50, 13, green) + l('M38 22Q42 14 52 13M18 40Q20 34 26 32', '#b7ecc0', 4),
    '🥖': g('rotate(-38 50 50)', r(0, 35, 100, 30, 15, '#e9a857', '#9a5a2c') + l('M10 44Q30 38 50 40', '#f7cf8e', 4) +
      l('M24 43Q30 50 25 58M42 43Q48 50 43 58M60 43Q66 50 61 58M78 43Q84 50 79 58', '#fbe7b9', 5)),
    '🧢': p('M12 64Q12 20 50 20Q82 20 84 64Z', blue) + p('M56 64Q88 54 97 68Q82 80 52 72Z', '#3f78c9') + l('M50 22Q40 42 44 64', '#3f78c9') +
      c(50, 20, 4.5, sunny) + l('M22 46Q26 32 38 28', '#b5d5ff', 5),
    '🌟': at(15, 17, .7, star()) + sparkle(14, 20, .75) + sparkle(88, 22, .6) + sparkle(86, 84, .75) + sparkle(12, 80, .55),
    '✨': sparkle(40, 56, 3.1) + sparkle(78, 22, 1.5) + sparkle(80, 82, 1.1),
    '🧱': [[14, [[6, 42], [52, 42]]], [39, [[6, 20], [30, 40], [74, 20]]], [64, [[6, 42], [52, 42]]]]
      .map(([y, row]) => row.map(([x, w]) => r(x, y, w, 22, 4, '#e3714f', '#8f3d2c') + l(`M${x + 5} ${y + 6}H${x + w - 9}`, '#f5a283', 3)).join('')).join(''),
    '🚁': ol('M70 54L88 47', berry, 6) + c(89, 45, 7, gold) + l('M46 40V26', ink, 5) + ol('M8 24H84', '#8b95a3', 3) + o(46, 58, 31, 21, berry) +
      p('M18 56Q22 42 44 40V60H16Z', glass) + l('M28 80V88M60 80V88', ink, 4) + ol('M18 90H74', steel, 2) + l('M54 46Q64 46 70 52', '#ffb1a8', 4),
    '☎️': p('M14 86Q10 54 34 46H66Q90 54 86 86Q50 94 14 86Z', '#f05a50') + c(50, 68, 15, cream) + c(50, 68, 5, '#f05a50', 'none') +
      [[50, 59], [58, 64], [58, 73], [50, 77], [42, 73], [42, 64]].map(([x, y]) => c(x, y, 1.8, brown, 'none')).join('') +
      p('M8 40Q6 14 50 14Q94 14 92 40Q92 49 82 47L70 45Q65 44 66 35Q50 29 34 35Q35 44 30 45L18 47Q8 49 8 40Z', '#d8443f') + l('M22 28Q34 20 50 20', '#ff9c8f', 4),
    '💐': leaf(42, 50, -150, .9) + leaf(58, 50, -30, .9) + p('M28 54L50 97L72 54Q50 64 28 54Z', '#ffd9e6') + l('M40 62L50 90L60 62', '#f3a9c4', 2.5) +
      flower(30, 34, 1, pink) + flower(70, 34, 1, violet) + flower(50, 22, 1.1, sunny, '#ff9a3d') + p('M38 72Q50 64 62 72Q50 80 38 72Z', berry),
    '👋': at(52, 58, 1.15, hand, 14) + l('M10 28Q4 38 8 50M90 14Q98 22 96 34', '#8ccbe6', 5),
    '👏': at(34, 60, .82, hand, 24) + g('translate(100 0) scale(-1 1)', at(34, 60, .82, hand, 24)) + l('M50 6V18M30 10L36 20M70 10L64 20', gold, 5),
    '💗': heart('#ff8fb3', '#ffd0e0') + at(26, 28, .48, p(heartPath, '#ffc4d8', 'none')),
    '💜': heart(violet, '#e0ccff'),
    '❤️': heart('#ef5a4c', '#ffa79c'),
    '🛍️': l('M56 30Q56 12 68 12Q80 12 80 30', ink, 4) + p('M46 30H90L94 80H42Z', sky) + l('M30 38Q30 14 44 14Q58 14 58 38', ink, 4) +
      p('M14 38H74L80 94H8Z', pink) + l('M22 48L20 80', '#ffd0dc', 5) + at(30, 50, .3, heart('white', 'white')),
    '🏠': r(66, 14, 12, 24, 3, '#b93c3a') + r(18, 44, 64, 49, 5, '#fff0c9') + p('M4 50L50 8L96 50Q50 42 4 50Z', '#f0705a') +
      p('M41 93V70Q41 60 50 60Q59 60 59 70V93Z', brown) + c(55, 78, 2, ink, 'none') + r(23, 58, 13, 14, 3, glass) + r(65, 58, 13, 14, 3, glass) + l('M22 36L48 14', '#ffa694', 4),
    '🛶': l('M4 88Q28 82 50 88T96 88', sky, 5) + ol('M26 16L60 60', brown, 4) + o(22, 12, 8, 13, gold) +
      p('M3 50Q50 64 97 50Q90 82 50 82Q10 82 3 50Z', '#dc8c50') + l('M10 60Q50 72 90 60', '#f5c48c', 4),
    '🐜': l('M44 62L36 84M50 64L52 88M56 62L68 84M22 32Q20 18 12 14M32 30Q36 16 44 14', ink, 3.5) + o(74, 60, 19, 16, '#c9704f') + c(50, 58, 11, '#d98463') +
      c(27, 46, 17, '#d98463') + o(21, 44, 2.8, 4, '#613728', 'none') + o(33, 44, 2.8, 4, '#613728', 'none') + smile(27, 52, 4) +
      o(15, 52, 4, 2.5, '#ff9b83', 'none') + o(39, 52, 4, 2.5, '#ff9b83', 'none') + l('M68 50Q74 46 82 50', '#eaa78a', 4),
    '🍲': l('M34 28Q28 20 34 10M50 28Q44 20 50 10M66 28Q60 20 66 10', '#cfc4bd', 4) + r(2, 50, 16, 11, 5, '#e8794c') + r(82, 50, 16, 11, 5, '#e8794c') +
      p('M12 44H88V70Q88 92 66 92H34Q12 92 12 70Z', '#ff8a6b') + o(50, 44, 38, 10, '#ffcf5c') + c(36, 44, 4, '#ff9a3d', 'none') +
      c(52, 46, 4, green, 'none') + c(66, 43, 4, '#ff9a3d', 'none') + l('M22 58V74', '#ffb9a3', 5),
    '🥤': ol('M54 22L64 4', berry, 4) + p('M24 30H76L68 93H32Z', sky) + p('M26.5 48H73.5L71 68H29Z', 'white', 'none') + r(17, 20, 66, 13, 6, 'white') + l('M34 40L38 84', '#c5ecfa', 4),
    '🤫': face + eyes(34, 40) + cheeks(26, 52) + o(50, 62, 5, 4, '#613728', 'none') + ol('M50 90V56', '#ffe9c4', 9) + l('M46 60H54', '#e3a469', 2),
    '😊': face + shut(42, -8) + cheeks(26, 54) + l('M34 60Q50 78 66 60', '#613728', 3.5),
    '😴': face + shut(44, 7) + cheeks(26, 56) + o(48, 68, 6, 7, '#613728', 'none') + zed(64, 12, .6) + zed(80, 2, .4),
    '💤': zed(8, 46, 1.7) + zed(50, 24, 1.1) + zed(74, 8, .7),
    '🧈': o(50, 80, 46, 12, '#e6eef5', '#8b95a3') + p('M14 48L60 40L88 50V70L42 80L14 68Z', '#ffe272', '#c98c2c') + p('M14 48L42 58L88 50L60 40Z', '#fff3a8', '#c98c2c') +
      l('M42 58V80', '#c98c2c') + l('M22 58V66', '#fff7c9', 4),
    '🍐': ol('M50 18Q50 10 56 4', '#9a6240', 2) + leaf(54, 10, -20, .7) + p('M50 16Q64 16 64 34Q66 46 76 58Q88 74 74 87Q62 96 50 94Q38 96 26 87Q12 74 24 58Q34 46 36 34Q36 16 50 16Z', '#cfe566', '#7a9a2e') +
      l('M30 66Q32 56 38 50', '#f0f9b0', 5),
    '👂': p('M30 60Q12 10 52 8Q86 8 82 46Q80 64 64 72Q62 92 46 92Q32 92 30 60Z', skin) + l('M40 46Q34 24 52 22Q68 22 68 42Q66 54 54 58Q52 68 46 72', '#dd9a62', 4),
    '👃': p('M44 10Q58 6 60 22Q62 44 76 60Q88 78 68 85Q58 90 50 84Q42 90 32 85Q12 78 24 60Q38 44 40 22Q40 12 44 10Z', skin) +
      o(38, 76, 5, 3, '#c9824f', 'none') + o(62, 76, 5, 3, '#c9824f', 'none') + l('M48 20V46', '#ffe6bd', 5),
    '🦶': p('M32 6H62V48Q64 60 84 68Q98 74 94 86Q92 93 82 93H30Q18 93 20 78Q30 50 32 6Z', skin) + l('M84 70Q88 76 86 82M74 66Q78 72 77 78', '#dd9a62', 3) + l('M40 16V46', '#ffe6bd', 5),
    '👕': p('M34 10Q50 24 66 10L95 28L83 50L72 43V92H28V43L17 50L5 28Z', '#5ac8d8') + l('M34 10Q50 26 66 10', 'white', 5) + r(54, 48, 12, 12, 3, '#8fe0ea') + l('M34 34V80', '#9be4ee', 4),
    '👗': p('M37 6L44 20H56L63 6L72 13L64 40Q90 66 92 90Q50 98 8 90Q10 66 36 40L28 13Z', '#f58ab0') + l('M36 40H64', 'white', 5) +
      [[30, 70], [50, 62], [70, 70], [40, 82], [60, 82]].map(([x, y]) => c(x, y, 3, 'white', 'none')).join(''),
    '👖': p('M24 12H76L86 93H58L50 46L42 93H14Z', blue) + r(23, 6, 54, 13, 4, '#3f78c9') + l('M30 26Q32 36 42 34M70 26Q68 36 58 34', '#3566b8') + c(50, 12.5, 2.5, sunny, 'none') + l('M26 44L22 84', '#a5c8ff', 4)
  };

  // 't:' room toy, 'p:' friend, 'a:' safari animal; no source means drawn above.
  const names = {
    '🌾': 'reeds', '🐸': 'frog|t:frog', '🐌': 'snail|t:snail', '🪨': 'rock', '🦆': 'duck|p:Dodo', '🦢': 'swan', '🧺': 'basket|t:basket',
    '📦': 'box|t:box', '📕': 'red book', '📘': 'blue book', '🛏️': 'bed|t:bed', '🐰': 'rabbit|p:Pip', '🌰': 'seed|t:nut', '👒': 'sun hat',
    '🌱': 'sprout|t:sprout', '💧': 'water', '🍓': 'strawberry|t:strawberry', '🌿': 'leaves', '☀️': 'sun|t:sun', '🌙': 'moon|t:moon',
    '🌻': 'sunflower|t:sunflower', '🐻': 'bear|p:Bruno', '✉️': 'letter', '📮': 'postbox', '🎒': 'backpack|t:backpack', '💌': 'love letter',
    '🍞': 'bread|t:bread', '🥕': 'carrot|t:carrot', '🐭': 'mouse|p:Mimi', '🍃': 'leaf|t:leaf', '🌷': 'tulip|t:tulip', '🥄': 'spoon|t:spoon',
    '🧦': 'socks|t:socks', '🐢': 'turtle|p:Tilly', '🐟': 'fish|t:fish', '🧣': 'scarf|t:scarf', '💨': 'wind', '🌳': 'tree|t:tree', '🌵': 'cactus',
    '🐦': 'bird', '🐿️': 'squirrel|t:squirrel', '🪺': 'nest|t:nest', '🐘': 'elephant|p:Nala', '🥀': 'droopy flower', '🔥': 'fire', '🌹': 'rose',
    '🐝': 'bee|t:bee', '🐛': 'caterpillar', '🍯': 'honey', '🦓': 'zebra|p:Ziggy', '🖼️': 'picture|t:picture', '🖌️': 'paintbrush',
    '🪥': 'toothbrush|t:toothbrush', '🎨': 'paints', '⚫': 'black', '🟡': 'yellow', '🪟': 'window', '🐵': 'monkey|p:Coco', '🌴': 'palm tree|t:palm tree',
    '🍌': 'banana|t:banana', '🍋': 'lemon', '🦉': 'owl|p:Luna', '🌲': 'pine tree', '🔦': 'flashlight', '🧹': 'broom', '☁️': 'cloud|t:cloud',
    '🌕': 'full moon', '🐶': 'dog|p:Bobo', '🌧️': 'rain|t:rain', '👢': 'boot', '🧤': 'gloves|t:gloves', '🐾': 'paw prints', '🍂': 'leaves|t:leaves',
    '💦': 'splash', '🏝️': 'island', '🐚': 'shell|t:shell', '🦀': 'crab|t:crab', '🐠': 'striped fish', '🔔': 'bell|t:bell', '🥁': 'drum|t:drum',
    '🎶': 'music', '🦊': 'fox|p:Ruby', '🍁': 'red leaf', '🟨': 'yellow patch', '🟪': 'purple patch', '🧵': 'thread', '🦔': 'hedgehog|t:hedgehog',
    '🐧': 'penguin|p:Poppy', '🧊': 'ice', '🦭': 'seal', '🐬': 'dolphin|t:dolphin', '🥨': 'pretzel|t:pretzel', '🍽️': 'plate', '🚪': 'door|t:door',
    '👜': 'purse|t:purse', '🎀': 'bow|t:ribbon', '🔑': 'key|t:key', '🚏': 'bus stop|t:bus stop', '🚌': 'bus|t:bus', '🚗': 'car|t:car',
    '🎫': 'ticket|t:ticket', '📷': 'camera|t:camera', '🎡': 'big wheel', '⛺': 'tent|t:tent', '🥣': 'bowl|t:bowl', '🍴': 'fork and knife',
    '🥦': 'broccoli', '🥖': 'long loaf', '🔷': 'diamond', '🔴': 'red', '🪁': 'kite|t:kite', '🧢': 'cap', '⭐': 'star|star', '🪐': 'planet|t:planet',
    '🎺': 'horn|t:trumpet', '🎻': 'violin|t:violin', '🌟': 'twinkling star', '🐳': 'whale|t:whale', '🐙': 'octopus|t:octopus', '❤️': 'heart',
    '🚂': 'train|t:train', '🧱': 'bricks', '🚁': 'helicopter', '🧸': 'teddy bear|t:teddy bear', '🤖': 'robot|t:robot', '☎️': 'phone',
    '⏰': 'clock|t:alarm clock', '🪴': 'plant|t:plant pot', '💐': 'flowers', '👋': 'wave', '👣': 'footprints', '💗': 'pink heart', '🛒': 'cart|t:cart',
    '🦒': 'giraffe|t:giraffe', '🛍️': 'shopping bag', '🏠': 'house', '🌈': 'rainbow|t:rainbow', '🚀': 'rocket|t:rocket', '🛶': 'canoe',
    '🌎': 'earth|t:earth', '🌝': 'smiling moon', '🐜': 'ant', '🎹': 'piano|t:piano', '🐞': 'ladybug|t:ladybug', '🍲': 'pot of soup', '🥤': 'drink',
    '🥒': 'cucumber|t:cucumber', '🎵': 'music note|t:music note', '🦇': 'bat|a:bat', '🤫': 'shh', '👏': 'clap', '🐤': 'chick|t:chick',
    '❄️': 'snowflake|t:snowflake', '⚪': 'white circle', '⬜': 'white square', '⛄': 'snowman|t:snowman', '😊': 'smile', '😴': 'sleepy face',
    '☃️': 'snowman', '🚲': 'bicycle|t:bicycle', '💜': 'purple heart', '⛰️': 'mountain|t:mountain', '💤': 'sleep', '☔': 'umbrella|t:umbrella',
    '🧈': 'butter', '🟢': 'green', '🛁': 'bathtub|t:bathtub', '🧼': 'soap|t:soap', '🌊': 'wave|t:wave', '🍐': 'pear', '🍒': 'cherries|t:cherries',
    '🍇': 'grapes|t:grapes', '🍉': 'watermelon|t:watermelon', '👂': 'ear', '👃': 'nose', '🦶': 'foot', '👕': 'shirt', '🔵': 'blue', '👗': 'dress',
    '👖': 'trousers', '✨': 'fireflies', '⛵': 'sailboat|t:sailboat',
    // Named only: the story reader already has its own pictures for these.
    '🐱': 'Mochi|-', '🐥': 'baby duck|-', '🛞': 'wheel|-', '🫧': 'bubbles|-'
  };

  const plain = symbol => String(symbol).replace(/\uFE0F/g, '');
  const table = new Map(Object.entries(names).map(([symbol, entry]) => [plain(symbol), [symbol, ...entry.split('|')]]));
  const wrap = inner => `<svg aria-hidden="true" viewBox="0 0 100 100" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  const inside = svg => svg.replace(/^<svg[^>]*>|<\/svg>$/g, '');

  window.storyLabel = symbol => (table.get(plain(symbol)) || [])[1] || '';

  window.storyPicture = symbol => {
    const [key, , source] = table.get(plain(symbol)) || [];
    if (!key || source === '-') return '';
    if (key === '☃️') return wrap(at(11, 13, .78, inside(window.toyArt('snowman'))) + snow);
    if (!source) return wrap(drawn[key]);
    if (source === 'star') return window.art('star');
    const name = source.slice(2);
    return source[0] === 'p' ? window.pal(name) : source[0] === 'a' ? window.animalArt(name) : window.toyArt(name);
  };
})();
