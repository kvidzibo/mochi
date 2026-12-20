// Baby animals for the explorer and matching cards.
(() => {
  'use strict';
  const pals = {
    rabbit: 'Pip', bear: 'Bruno', mouse: 'Mimi', duck: 'Dodo', elephant: 'Nala',
    zebra: 'Ziggy', monkey: 'Coco', owl: 'Luna', dog: 'Bobo', turtle: 'Tilly',
    fox: 'Ruby', penguin: 'Poppy'
  };
  const ink = '#693b35', dark = '#392738', milk = '#fff9eb', pink = '#ff9996';
  const gold = '#ffbd40', rust = '#ac5134', slate = '#4f5067';
  const path = (d, fill, stroke = ink, width = 1.9) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const line = (d, stroke = ink, width = 1.7) => path(d, 'none', stroke, width);
  const patch = (d, fill) => path(d, fill, 'none');
  const oval = (x, y, rx, ry, fill, stroke = 'none') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="1.9"/>`;
  const group = (t, art) => `<g transform="${t}">${art}</g>`;
  const pair = art => art + group('translate(100 0) scale(-1 1)', art);
  const rotate = (a, x, y, art) => group(`rotate(${a} ${x} ${y})`, art);
  const glint = (x, y) => rotate(-30, x, y, oval(x, y, 3.5, 1.6, '#ffffffad') + oval(x+5, y, 1, 1, '#fff9'));
  const eye = (x, y) => oval(x, y, 5.1, 6.1, dark, milk) + oval(x, y+3, 3.3, 1.9, '#985637') +
    oval(x-1.4, y-2, 1.95, 1.95, 'white') + oval(x+2, y+1.6, 1, 1, 'white');
  const eyes = (x = 35, y = 45) => pair(eye(x, y) + oval(x-5, y+8, 5, 2.6, '#ff8789b8'));
  const nose = (color = dark) => path('M45 51C45 47 55 47 55 51Q50 58 45 51Z', color, ink, 1.2) +
    oval(48.5, 50, 1.6, .8, '#fff9') + line('M50 54V56M44 56Q47 60 50 56Q53 60 56 56');
  const roundEars = (color, center = pink, size = 11) => pair(
    oval(22, 24, size, size, color, ink) + oval(22, 24, size*.62, size*.62, center));
  const pointed = color => pair(path('M16 39Q10 16 17 6Q33 10 39 28Z', color) +
    patch('M20 31L20 14Q28 18 32 27Z', pink));
  const tall = color => pair(path('M26 33Q10 24 18 3Q35 9 36 28Z', color) +
    patch('M28 29Q18 23 20 10Q29 16 31 27Z', pink));
  const floppy = color => pair(path('M30 31Q19 19 4 24Q7 42 27 39Z', color) +
    patch('M27 34Q19 28 10 28Q16 37 27 36Z', pink));
  const snout = (color, w = 17) => oval(50, 57, w, 11, color, ink) +
    pair(oval(43, 55, 1.9, 2.6, ink)) + line('M46 61Q50 65 54 61');
  const bib = patch('M16 45Q30 47 38 51Q50 40 62 51Q70 47 84 45C81 74 19 74 16 45', milk);
  const muzzle = oval(50, 54, 13, 9, milk);
  const paws = color => pair(oval(35, 89, 10, 7.5, color, ink) + line('M32 95L33 92M37 96V93', '#85413c80', 1.4));

  // Layers are ordered back to front: silhouette, body, ears, face, markings and expression.
  function cub(fur, { tail = '', coat = fur, tummy = milk, feet = coat, ears = '', cheeks = 35,
    marks = '', mouth = muzzle + nose(), front = '', gaze = eyes() }) {
    return tail + oval(50, 73, 23, 21, coat, ink) + oval(50, 77, 15, 15, tummy) +
      pair(rotate(20, 31, 72, oval(31, 72, 6.5, 12, coat, ink))) + paws(feet) + ears +
      oval(50, 41, cheeks, 25, fur, ink) + marks + glint(32, 24) + gaze + mouth + front;
  }
  const tuft = color => path('M34 21Q37 15 45 14L41 8Q58 7 65 20Q56 17 51 26L47 20Q41 25 34 24', color);
  const feline = (fur, markings) => cub(fur, {
    tail: line('M62 86Q90 94 89 68', ink, 10) + line('M62 86Q90 94 89 68', '#ffa539', 6) +
      line('M88 72L89 68', ink, 7), ears: roundEars(fur), marks: bib + markings, feet: milk, mouth: nose()
  });
  const birds = (fur, wings, crest, face, bill, tail = '') => tail +
    pair(oval(39, 91, 10, 5, gold, ink) + line('M36 95L37 92M41 95V92', rust, 1.2)) +
    oval(50, 69, 24, 23, wings, ink) + oval(50, 73, 16, 17, fur) +
    pair(path('M29 56Q12 66 17 83L23 80Q26 88 35 75L38 59Z', wings) + line('M23 80L25 74', ink, 1.3)) +
    oval(50, 40, 30, 25, fur, ink) + face + crest + eyes(36, 42) + bill;
  const beak = path('M41 52Q50 44 59 52Q55 61 50 61Q45 61 41 52Z', gold) + line('M43 54Q50 57 57 54', rust);
  const hook = color => path('M41 54C43 42 65 46 54 64Q51 56 41 54Z', color) + glint(48, 51);

  // Each palette runs from the lit crown to the shaded chin.
  const designs = {
    hamster: ['#ffdc91', '#e98742', f => cub(f, {
      ears: roundEars(f), cheeks: 40, feet: '#ffc4ae', tummy: milk,
      marks: patch('M46 17Q50 16 54 17Q55 41 65 46Q84 38 89 43C84 72 16 72 11 43Q16 38 35 46Q45 41 46 17', milk),
      mouth: path('M46 55V62H54V55Z', 'white') + nose(pink),
      front: oval(50, 78, 8, 10, '#e59938', ink) + path('M40 76Q41 67 50 68Q60 68 60 76Z', '#924b30') +
        pair(oval(40, 80, 5, 4, milk, ink))
    })],
    cow: ['#fff', '#ffe8da', f => cub(f, {
      ears: floppy(slate) + pair(path('M29 24Q24 12 32 6Q33 15 41 19Z', '#ffdf98')),
      marks: patch('M26 24Q33 18 44 17C56 31 34 38 26 24M82 33Q88 44 78 54Q63 55 59 43Q60 30 82 33', slate),
      mouth: snout('#ffb2b0', 19), feet: slate
    })],
    horse: ['#efac66', '#b76139', f => cub(f, {
      tail: path('M62 72Q88 53 95 85Q89 81 86 88Q78 80 68 89Z', ink),
      cheeks: 29, ears: tall(f), feet: ink, marks: patch('M42 18L50 53L58 18Z', milk) +
        path('M27 28Q35 2 58 12Q70 11 78 26Q64 26 58 20Q48 34 34 32L39 24Z', '#854130'),
      mouth: snout('#ffcf95', 21)
    })],
    pig: ['#ffd0ce', '#f8849e', f => cub(f, {
      ears: pair(path('M21 32L9 22Q13 3 36 19Z', f) + patch('M16 21Q20 15 28 20L21 27Z', '#d95b71')),
      tail: line('M68 84C91 90 89 69 80 73C72 78 91 85 94 71', ink, 5) +
        line('M68 84C91 90 89 69 80 73C72 78 91 85 94 71', pink, 2.5),
      feet: '#bc5e62', mouth: snout('#ff8292', 14)
    })],
    sheep: ['#c17c5a', '#783f37', f => {
      const fleece = Array.from({ length: 14 }, (_, i) => rotate(i * 360 / 14, 50, 39,
        oval(50, 15, 12, 10, milk, ink))).join('');
      return cub(f, { coat: milk, feet: ink, cheeks: 28,
        ears: fleece + oval(50, 39, 32, 28, milk) + floppy('#a56446'),
        marks: path('M23 35Q15 21 31 18Q36 7 47 13Q59 5 66 16Q84 16 77 32Q71 40 61 33Q53 42 44 33Q30 41 23 35Z', milk),
        mouth: nose(pink) });
    }],
    goat: ['#fff9eb', '#ecccac', f => cub(f, {
      ears: floppy(f) + pair(path('M29 24Q30 11 18 4Q35 4 40 21Z', '#bf8b65') + line('M29 13L34 11')),
      cheeks: 27, feet: ink, marks: pair(patch('M32 24Q37 19 44 18L36 38Q27 46 24 37Z', '#bf7845')),
      mouth: path('M40 62Q39 72 50 78L51 73L55 76L60 62Z', milk) + snout('#ffcbb3', 14)
    })],
    rooster: ['#fffefa', '#ffe3aa', f => birds(f, '#ef9240',
      path('M34 23C24 13 34 5 41 12C40 0 57 0 56 12C67 3 74 20 62 24Z', '#f84b45') + glint(47, 9),
      '', oval(50, 61, 7, 10, '#ed4845', ink) + beak,
      path('M61 55Q91 19 97 58Q87 51 85 59Q101 64 93 79L69 77Z', '#318a85') + line('M73 65Q83 57 92 68'))],
    turkey: ['#d99255', '#934639', f => {
      const fan = [-72,-48,-24,0,24,48,72].map(a => rotate(a, 50, 56,
        oval(50, 31, 12, 28, '#b34835', ink) + oval(50, 16, 9, 10, gold) +
        oval(50, 22, 8, 7, '#ef7339'))).join('');
      return group('translate(4 1) scale(.92)', fan) + group('translate(10 20) scale(.8)', birds(f, '#823f39', tuft('#fd5945'), '',
        path('M54 52Q71 73 57 74Q50 72 54 52Z', '#ec443d') + beak));
    }],
    wolf: ['#bac7df', '#64779b', f => cub(f, {
      ears: pointed(f), feet: milk, marks: patch('M16 41Q34 25 50 45Q66 25 84 41C85 73 15 73 16 41', milk) +
        tuft('#66769a'), mouth: nose(), tail: path('M64 83Q81 78 90 51Q109 92 64 90Z', f) +
          patch('M84 66L90 54L94 69L89 66L86 71Z', milk)
    })],
    deer: ['#f5b977', '#c87142', f => {
      const antlers = 'M36 24Q28 16 30 5M30 14Q20 14 17 8';
      return cub(f, { ears: floppy(f) + pair(line(antlers, ink, 7) + line(antlers, '#d79756', 3.5)),
        cheeks: 30, feet: ink, marks: pair(oval(39, 31, 2.5, 3, milk) + oval(45, 25, 2, 2, milk)) });
    }],
    bat: ['#aa91de', '#655590', f => {
      const wing = path('M40 56Q27 24 14 24Q3 32 2 67Q12 57 16 75Q26 67 34 83L43 71Z', '#514172') +
        path('M31 55Q26 40 15 32L8 57Q13 56 17 65L19 43L23 68L33 69Z', '#b37dc7', 'none');
      return pair(wing) + group('translate(12 8) scale(.76)', cub(f, { ears: pointed(f), tummy: '#e6c7ff',
        mouth: path('M40 53Q50 57 60 53Q50 72 40 53Z', pink) + pair(path('M42 54L45 61L48 55Z', milk, ink, 1)) }));
    }],
    eagle: ['#fffefa', '#ffeac9', f => birds(f, '#985439', tuft(milk),
      path('M23 50L21 64L33 61L35 69L44 64L50 70L56 64L65 69L67 61L79 64L77 50', milk) +
      pair(line('M29 32Q34 29 38 32', ink, 2)), hook(gold))],
    parrot: ['#ff9572', '#ed3f46', f => birds(f, '#2badd0',
      path('M37 21Q33 12 27 10Q40 7 47 13L40 4Q57 5 63 19', '#ff634c'),
      pair(oval(35, 44, 13, 14, milk)), hook('#ffcb3d') +
        pair(path('M27 58Q18 61 17 72Q33 73 36 62Z', gold)))],
    lion: ['#ffde71', '#ffa642', f => cub(f, {
      ears: path('M50 6Q67 -2 74 14Q94 14 91 33Q104 46 89 57Q90 74 71 73Q62 85 50 77Q38 85 29 73Q10 74 11 57Q-4 46 9 33Q6 14 26 14Q33 -2 50 6Z', '#ed7037') +
        roundEars(f, rust, 9), cheeks: 31, marks: tuft('#ffbe41'), mouth: muzzle + nose()
    })],
    tiger: ['#ffc75f', '#f87527', f => feline(f, pair(patch('M36 19L41 30L43 17M17 35L28 40L16 41M17 50L27 48L20 55', ink)) +
      patch('M46 17L50 34L54 17Z', ink))],
    leopard: ['#ffe585', '#f8a331', f => feline(f, pair(
      oval(36, 28, 4, 3.5, rust, ink) + oval(45, 22, 2.7, 2.7, ink) + oval(23, 39, 3, 4, ink) +
      oval(23, 51, 2, 2, ink)) + oval(50, 32, 3, 3, ink))],
    giraffe: ['#ffe576', '#ffb73b', f => group('translate(5 1) scale(.9)',
      path('M36 53L31 97Q50 110 69 97L64 53Z', f) + patch('M34 76L44 77L46 86L34 91M65 83L55 88L56 98L67 96', rust) +
      floppy(f) + pair(line('M35 24L31 9', ink, 9) + line('M35 24L31 9', gold, 5) + oval(31, 9, 6, 6, rust, ink)) +
      oval(50, 42, 30, 26, f, ink) + pair(oval(34, 29, 5, 4, rust)) + tuft(rust) + eyes() + snout('#ffe7ae', 21))],
    rhino: ['#b9d4e2', '#7892b1', f => cub(f, {
      ears: pair(path('M26 30Q10 28 12 9Q33 10 34 25Z', f) + oval(22, 19, 5, 5, pink)),
      cheeks: 37, gaze: eyes(29, 42), mouth: snout('#b6c8da', 21) +
        path('M41 48Q50 40 51 27Q61 38 59 49Q50 53 41 48Z', milk) + glint(51, 42)
    })],
    hippo: ['#d8c2f9', '#9982c6', f => cub(f, {
      ears: roundEars(f, pink, 8), cheeks: 34, gaze: eyes(33, 37),
      mouth: pair(path('M33 66V73Q38 77 41 73V66Z', milk)) + oval(50, 56, 32, 16, '#efadc1', ink) +
        pair(oval(37, 51, 3, 4, '#854760')) + line('M43 62Q50 68 57 62') + glint(28, 51)
    })],
    gorilla: ['#777991', '#36364e', f => cub(f, {
      ears: roundEars(f, '#c5a0a4', 9), tummy: '#9993ae', marks: tuft(slate) +
        patch('M50 35C25 19 11 57 36 58Q50 70 64 58C89 57 75 19 50 35Z', '#b6abc1'),
      mouth: oval(50, 55, 14, 10, '#d8bfc2') + pair(oval(47, 51, 2, 2.4, dark)) + line('M44 58Q50 63 56 58'),
      front: pair(oval(24, 80, 11, 10, slate, ink) + line('M21 88V83M26 89V84', dark))
    })],
    panda: ['#fff', '#fff0de', f => cub(f, {
      ears: roundEars(slate, dark, 12), coat: slate, cheeks: 38,
      marks: pair(rotate(32, 34, 43, oval(34, 43, 10, 13, slate))), mouth: nose()
    })],
    koala: ['#d4e6f0', '#8fa6bf', f => cub(f, {
      ears: pair(oval(20, 32, 18, 19, f, ink) + oval(20, 32, 12, 13, '#ffb8b6', milk)),
      cheeks: 30, marks: tuft('#d2dfeb'), mouth: muzzle + oval(50, 48, 7, 9, dark) + glint(48, 44) + line('M46 59Q50 62 54 59')
    })],
    kangaroo: ['#ffc78b', '#c67345', f => cub(f, {
      ears: tall(f), cheeks: 28, tail: path('M61 73Q77 89 97 85Q85 99 59 91Z', f),
      front: path('M33 73Q50 79 67 73Q64 94 50 93Q36 94 33 73Z', '#ffe0ae') +
        pair(rotate(15, 30, 91, oval(30, 91, 14, 5, f, ink)))
    })],
    camel: ['#ffdc9d', '#d19148', f => {
      const body = path('M27 66Q41 30 53 48Q69 5 80 49Q101 61 82 81Q58 91 27 80Z', f) +
        path('M42 62Q48 39 56 54Q70 25 78 59Z', '#ba7136', 'none');
      const legs = [36,51,71,81].map(x => oval(x, 81, 5, 14, f, ink) + oval(x, 93, 6, 4, rust, ink)).join('');
      return legs + body + group('translate(0 5) scale(.75)', floppy(f) + oval(50, 42, 32, 31, f, ink) +
        tuft('#b76830') + pair(line('M30 37L26 32M35 36L32 30')) + eyes(34, 41) + snout('#ffe4b5', 23) + line('M50 58V63'));
    }],
    crocodile: ['#beef76', '#58bf72', f => {
      const tail = path('M58 75L70 64L76 73L84 64L86 72L97 65Q93 95 60 90Z', '#50b471');
      return tail + oval(50, 74, 24, 21, f, ink) + oval(50, 77, 15, 16, '#ffefac') +
        line('M38 80H62M41 86H59', '#e0b65a') + paws('#80d875') +
        path('M16 46C12 18 31 4 50 23C69 4 88 18 84 46Z', f) + eyes(32, 34) +
        oval(50, 58, 38, 17, '#ffe9a3', ink) + oval(50, 53, 40, 15, f, ink) +
        pair(oval(39, 49, 2, 3, ink) + path('M24 64L30 73L34 67Z', milk) + oval(26, 54, 5, 2, pink)) +
        line('M43 58Q50 64 57 58') + glint(25, 24);
    }],
    snake: ['#c4f67d', '#49ba84', f =>
      path('M65 77Q90 74 92 51Q104 87 65 86Z', f) + oval(47, 81, 36, 13, f, ink) +
      oval(50, 72, 30, 11, f, ink) + pair(oval(28, 72, 5, 4, '#288a72')) +
      path('M39 50Q54 66 38 83Q70 79 61 51Z', '#fff3a6') + line('M47 68H62M45 74H60', '#daaa54') +
      oval(50, 36, 34, 25, f, ink) + patch('M40 15L50 27L60 15Q50 10 40 15', '#288a72') +
      glint(31, 20) + eyes(33, 37) + pair(oval(47, 44, 1.3, 1.7, ink)) +
      line('M50 53V62L46 66M50 62L54 66', '#df3863', 3) + line('M41 50Q50 56 59 50')]
  };

  let serial = 0;
  window.animalArt = name => {
    if (name === 'cat') return window.pet('happy');
    if (Object.hasOwn(pals, name)) return window.pal(pals[name]);
    if (!Object.hasOwn(designs, name)) {
      return window.toyArt(name).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" ');
    }
    const [top, bottom, draw] = designs[name];
    const id = `safari${++serial}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 100 100" stroke-linecap="round" stroke-linejoin="round">
      <defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>
      ${draw(`url(#${id})`)}</svg>`;
  };
})();
