(() => {
  'use strict';

  // Crown, chin, tummy and accent colours.
  const coats = {
    Pip:   ['#fffefa', '#ffdfcd', '#fffaf0', '#ff9b98'],
    Bruno: ['#e69858', '#ad5838', '#ffdda4', '#874630'],
    Mimi:  ['#e4deff', '#a697d9', '#fff5f1', '#ff9faa'],
    Dodo:  ['#fff78b', '#ffbf35', '#fff6bd', '#ff9128'],
    Nala:  ['#bceaff', '#74b6e4', '#e7f7ff', '#efadca'],
    Ziggy: ['#fffefa', '#e5dce5', '#fffaf2', '#4c4055'],
    Coco:  ['#c97a44', '#894135', '#ffdfa7', '#ee9e68'],
    Luna:  ['#b898d6', '#795396', '#fff1cf', '#654379'],
    Bobo:  ['#ffdf94', '#ec9d51', '#fff7db', '#ad592e'],
    Tilly: ['#d3f88c', '#77ce83', '#fff0a3', '#43ae80'],
    Ruby:  ['#ffad53', '#f26232', '#fff9e5', '#a3412f'],
    Poppy: ['#597399', '#293557', '#fffdf1', '#293557'],
  };
  const ink = '#693b35';
  const pink = '#ff968a';
  const dark = '#352431';
  let serial = 0;
  const path = (d, fill = 'none', stroke = ink, width = 2.8) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const dot = (x, y, rx, ry, fill, stroke = 'none', width = 2.8) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const group = (transform, art) => `<g transform="${transform}">${art}</g>`;
  const mirror = art => group('translate(200 0) scale(-1 1)', art);
  const pair = art => art + mirror(art);
  const shine = (x, y) => group(`translate(${x} ${y}) rotate(-30)`,
    dot(0, 0, 7, 3, '#ffffff99') + dot(10, 1, 2, 2, '#ffffffbb'));

  // SMIL isn't stopped by CSS. Retire existing loops if Android changes its
  // motion setting while the room is on screen. New poses read the setting below.
  window.matchMedia?.('(prefers-reduced-motion: reduce)').addEventListener('change', e => {
    if (e.matches) document.querySelectorAll('svg animateTransform').forEach(el=>el.remove());
  });

  window.pal = function pal(name, excited = false, mood = 'happy') {
    const [top, bottom, cream, accent] = coats[name] || coats.Pip;
    const id = `pal${++serial}`;
    const gradient = (key, a, b) => `<linearGradient id="${id}${key}" x2="0" y2="1">
      <stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    const fur = `url(#${id}coat)`;
    const iris = `url(#${id}eye)`;
    const gold = `url(#${id}gold)`;
    const bird = ['Dodo', 'Poppy', 'Luna'].includes(name);
    const asleep = mood === 'sleepy';
    const sad = mood === 'sad';
    const wide = mood === 'surprised';
    const joy = excited && !asleep && !sad;
    const still = window.memory?.profile().motion === false || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const motion = (type, values, seconds, timing = '') => still ? '' :
      `<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${seconds}s" ${timing} repeatCount="indefinite"/>`;
    const swing = (x, y, a, b, seconds) => motion('rotate', `${a} ${x} ${y};${b} ${x} ${y};${a} ${x} ${y}`, seconds);

    function eye(right) {
      const x = right ? 136 : 64;
      const brow = sad ? 'M52 64 Q62 63 69 56' : 'M54 62 Q60 56 68 58';
      const browArt = path(brow, 'none', ink, 3);
      if (asleep) return group(`translate(${x} 90)`, path('M-13 0 Q0 13 13 0', 'none', dark, 4));
      const blink = motion('scale', '1 1;1 1;1 .06;1 1', 3.4, 'keyTimes="0;.94;.97;1"');
      return (right ? mirror(browArt) : browArt) + group(`translate(${x} 87) scale(${wide ? 1.12 : 1})`,
        `<g>${blink}` + dot(0, 0, 16, 18, '#fffef8', ink, 2) +
        dot(right ? -1 : 1, 0, 14.3, 17, iris) + dot(0, -2, 12, 13, dark) +
        path('M-7 11 Q0 16 7 11', 'none', '#ffcb78', 1.7) +
        dot(-5, -7, 5.4, 5.4, 'white') + dot(6, 3, 2.6, 2.6, 'white') + dot(-7, 6, 1.4, 1.4, '#ffdda8') + '</g>');
    }

    function smile(y) {
      if (wide || asleep) return dot(100, y + 3, wide ? 6 : 3, wide ? 8 : 4, '#672939');
      if (sad) return path(`M92 ${y + 5} q8 -9 16 0`);
      if (!joy) return path(`M90 ${y} q10 12 20 0`);
      return group(`translate(100 ${y})`, path('M-13 -2 Q0 1 13 -2 C11 17 -11 17 -13 -2Z', '#72283a') +
        path('M-9 5 Q0 1 9 5 Q0 16 -9 5', pink, 'none'));
    }

    function muzzle() {
      if (name === 'Dodo') return group('translate(100 108)',
        path(`M-22 1 Q0 ${joy ? 37 : 24} 22 1Z`, joy ? '#a53e27' : '#f67b29') +
        path('M-24 0 C-23 -6 -11 -4 -8 -9 Q0 -15 8 -9 C11 -4 23 -6 24 0 Q24 9 0 6 Q-24 9 -24 0Z', gold) +
        dot(-5, -6, 2, 1.3, ink) + dot(5, -6, 2, 1.3, ink));
      if (bird) return (joy ? smile(111) : '') + path('M85 105 Q100 90 115 105 Q115 111 100 119 Q85 111 85 105Z', gold) + dot(97, 102, 4, 2, '#fff7a2');
      if (name === 'Nala') return smile(112) + `<g>${swing(100, 99, -3, joy ? 23 : 5, joy ? .85 : 3.2)}` +
        path('M85 103 C88 136 112 155 134 130 C143 130 147 114 133 112 Q125 109 123 118 Q111 128 115 103', fur) +
        path('M94 111 q6 -3 12 -1 M98 119 q4 -3 8 -2 M127 116 q5 0 8 6', 'none', '#538cb4', 2) + '</g>';
      if (name === 'Ziggy') return dot(100, 115, 33, 21, '#f7b3aa', ink, 2) +
        pair(dot(86, 108, 3, 4, ink)) + smile(116);
      if (name === 'Tilly') return smile(106) + pair(dot(95, 95, 1.7, 2.2, ink));
      if (name === 'Coco') return smile(109) + pair(dot(96, 98, 2, 2.6, ink));
      const nose = ['Pip', 'Mimi'].includes(name) ? '#ff8f94' : dark;
      return (['Bruno', 'Bobo'].includes(name) ? dot(100, 112, 29, 22, cream) : '') +
        smile(112) + path('M100 105 V116') +
        path('M91 99 C91 94 109 94 109 99 Q109 105 100 107 Q91 105 91 99Z', nose, ink, 2) +
        dot(97, 98.8, 3, 1.4, '#ffffffbb');
    }

    function head() {
      let ears = '', markings = '', tuft = '';
      let outline = 'M25 81 C26 40 56 21 100 21 S174 40 175 81 C187 124 148 141 100 141 S13 124 25 81Z';
      const roundEar = (x, y, r) => pair(dot(x, y, r, r, fur, ink) + dot(x, y, r * .68, r * .68, accent) + shine(x - r * .4, y - r * .7));
      switch (name) {
        case 'Pip':
          ears = pair(path('M52 51 C12 -6 52 -43 73 -12 Q88 10 83 43Z', fur) +
            path('M59 35 C28 -6 56 -26 65 -4 Q72 8 72 32Z', accent, 'none'));
          tuft = group('translate(147 43) rotate(29)', path('M0 0 Q-29 -26 -21 5 Q-19 16 0 4 Q22 19 22 1 Q25 -22 0 0Z', '#ff766b') + dot(0, 1, 7, 7, gold, ink));
          break;
        case 'Bruno':
          ears = roundEar(42, 37, 29);
          markings = pair(dot(60, 58, 10, 5, cream));
          break;
        case 'Mimi':
          ears = roundEar(43, 47, 38);
          tuft = pair(path('M40 111 l-27 -5 M40 117 l-23 7', 'none', ink, 2));
          break;
        case 'Dodo':
          tuft = path('M81 27 Q59 5 91 15 Q98 -6 110 15 Q132 8 119 26', fur) + shine(91, 17);
          break;
        case 'Nala':
          ears = pair(path('M62 45 C7 -22 -15 68 19 118 Q37 142 66 111Z', fur) +
            path('M55 51 C11 5 6 68 26 107 Q39 123 54 98Z', accent, 'none'));
          outline = 'M37 80 C36 37 57 17 100 17 S164 37 163 80 Q176 137 100 137 Q24 137 37 80Z';
          break;
        case 'Ziggy':
          ears = pair(path('M50 58 Q17 40 25 8 Q56 7 72 40Z', fur) + path('M52 45 Q31 33 32 16 Q55 24 61 40Z', '#fbaca8', 'none'));
          markings = pair(path('M51 35 Q82 58 65 29 L80 25 Q101 72 48 38 M30 62 Q69 81 27 74 M24 89 Q62 100 25 99', accent, 'none'));
          tuft = path('M77 30 Q63 4 93 14 Q98 -4 106 13 Q134 1 124 30 Q116 46 89 48 L94 36Z', accent) + shine(87, 21);
          break;
        case 'Coco':
          ears = roundEar(30, 83, 25);
          markings = path('M100 61 C60 14 13 74 46 102 C42 143 158 143 154 102 C187 74 140 14 100 61Z', cream, 'none');
          tuft = path('M80 25 Q75 6 96 14 Q120 -2 121 24 Q116 38 101 32 Q96 28 104 24', fur);
          break;
        case 'Luna':
          outline = 'M25 76 Q17 50 23 12 Q55 16 70 29 Q100 20 130 29 Q145 16 177 12 Q183 50 175 76 C188 122 143 141 100 141 S12 122 25 76Z';
          markings = pair(dot(66, 85, 39, 42, cream, accent, 2) + path('M32 27 L51 35 L36 44Z', '#ffb5a0', 'none')) +
            path('M90 33 q10 11 20 0 M95 44 q5 6 10 0', 'none', cream, 4);
          break;
        case 'Bobo':
          markings = path('M99 27 C106 53 112 76 136 99 Q164 117 130 132 Q100 145 70 132 Q36 117 64 99 C88 76 94 53 99 27Z', cream, 'none') + dot(64, 84, 27, 32, accent);
          tuft = pair(path('M51 33 C19 11 2 64 10 94 Q22 119 37 94 Q38 59 51 33Z', accent) + shine(28, 44));
          break;
        case 'Tilly':
          outline = 'M20 82 C20 44 55 18 100 18 S180 44 180 82 Q187 140 100 140 Q13 140 20 82Z';
          markings = pair(dot(77, 43, 6, 5, accent) + dot(88, 35, 3, 3, accent)) + dot(100, 44, 9, 7, accent);
          break;
        case 'Ruby':
          ears = pair(path('M30 78 Q20 38 28 9 Q46 4 79 41Z', fur) + path('M37 59 L35 21 Q52 26 66 43Z', accent, 'none'));
          outline = 'M28 74 Q42 25 100 25 Q158 25 172 74 L184 87 L174 89 L186 104 Q151 139 100 141 Q49 139 14 104 L26 89 L16 87Z';
          markings = path('M17 104 Q64 82 100 106 Q136 82 183 104 Q149 138 100 139 Q51 138 17 104', cream, 'none');
          break;
        case 'Poppy':
          markings = path('M100 58 C36 -4 -1 139 100 135 C201 139 164 -4 100 58Z', cream, 'none');
          break;
      }
      const cheeks = pair(dot(44, 110, 13, 6, '#ff9280aa') + path('M40 111 l2 -3 M46 111 l2 -3', 'none', '#f67572', 1.8));
      const art = ears + path(outline, fur) + markings + shine(67, 35) + cheeks + eye(false) + eye(true) + muzzle() + tuft;
      // Leave room for the tallest ears to swing without clipping the square.
      const size = { Pip: .8, Mimi: .93, Coco: .93, Nala: .91, Dodo: .94, Ziggy: .94, Bruno: .95, Ruby: .96, Bobo: .97 }[name] || 1;
      return group(`translate(100 145) scale(${size}) translate(-100 -145)`, art);
    }

    function tail() {
      switch (name) {
        case 'Ruby': return path('M121 178 C166 175 136 123 188 112 Q212 188 121 184Z', fur) +
          path('M161 131 Q169 121 187 114 Q194 133 188 147 L178 138 L174 145Z', cream, 'none');
        case 'Coco':
        case 'Mimi': {
          const d = 'M132 181 C191 185 198 134 171 136 C151 138 159 161 171 153';
          const size = name === 'Mimi' ? 6 : 12;
          return path(d, 'none', ink, size + 5) + path(d, 'none', name === 'Mimi' ? accent : bottom, size);
        }
        case 'Pip': return dot(150, 163, 19, 19, cream, ink);
        case 'Tilly': return dot(100, 143, 70, 42, '#24866d', ink) + dot(100, 146, 61, 36, accent, ink);
        default: return '';
      }
    }

    function arm(raised) {
      const hoof = name === 'Ziggy';
      const wing = bird ? path('M67 137 Q48 117 14 140 Q13 149 24 148 Q26 156 36 152 Q47 161 64 151 Q74 145 67 137Z', fur) :
        path('M66 132 Q45 125 25 132 C8 139 17 157 32 156 Q54 156 65 149 Q74 141 66 132Z', fur) +
        (hoof ? path('M33 130 L34 156 Q13 158 17 141 Q18 133 33 130Z', accent) :
          dot(30, 144, 7, 6, name === 'Tilly' ? accent : pink) +
          dot(22, 141, 2, 2, cream) + dot(23, 147, 2, 2, cream));
      const angle = raised ? 24 : -42;
      return group(`rotate(${angle} 61 142)`, `<g>${swing(61, 142, raised ? -16 : -5, raised ? 17 : 5, raised ? .66 : 2.7)}${wing}</g>`);
    }

    function body() {
      const feet = bird ? path('M66 175 C51 176 43 191 59 190 Q66 197 75 191 Q93 196 87 181Z', gold) :
        dot(67, 179, 21, 16, name === 'Ziggy' ? accent : fur, ink) +
        path('M57 190 q-1 -5 2 -7 M65 193 q-1 -5 1 -8', 'none', '#99553980', 2);
      let bib = dot(100, 157, 33, 27, cream);
      if (name === 'Luna') bib += path('M78 154 q5 8 10 0 M95 154 q5 8 10 0 M112 154 q5 8 10 0 M87 165 q5 8 10 0 M104 165 q5 8 10 0', 'none', top, 4);
      if (name === 'Tilly') bib += path('M85 139 L83 161 L68 166 M115 139 L117 161 L132 166 M83 161 L100 171 L117 161 M100 171 V183', 'none', '#e5b85d', 2);
      if (name === 'Bruno' || name === 'Poppy') bib += path('M115 134 Q146 136 140 170 L123 168Z', '#e54654') + path('M51 123 Q100 140 149 123 L146 139 Q100 158 54 139Z', '#ff6261');
      if (name === 'Bobo') bib += path('M55 129 Q100 142 145 129 L144 141 Q100 152 56 141Z', '#37bcb4') + dot(100, 149, 10, 10, gold, ink) + shine(97, 146);
      const torso = 'M51 126 Q100 93 149 126 C181 206 19 206 51 126Z';
      return pair(feet) + path(torso, fur, 'none') + bib + path(torso);
    }

    const tilt = joy ? 5 : 2.5;
    const face = `<g>${swing(100, 125, -tilt, tilt, joy ? 1.5 : 4.8)}${head()}</g>`;
    const bothUp = joy && (bird || name === 'Coco');
    const behind = (bothUp ? '' : arm(false)) + (joy ? '' : mirror(arm(false)));
    const front = (bothUp ? arm(true) : '') + (joy ? mirror(arm(true)) : '');
    const breathe = motion('scale', `1 1;1 ${joy ? 1.02 : 1.01};1 1`, joy ? .92 : 3.1);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 200 200" stroke-linecap="round" stroke-linejoin="round">
      <defs>${gradient('coat', top, bottom)}${gradient('eye', dark, '#bd692e')}${gradient('gold', '#ffdf60', '#ff902b')}</defs>
      ${tail()}<g transform="translate(0 195)"><g>${breathe}
        <g transform="translate(0 -195)">${body()}${behind}${face}${front}</g>
      </g></g></svg>`;
  };
})();
