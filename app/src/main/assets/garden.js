(() => {
  'use strict';

  const crops = ['strawberry', 'carrot', 'sunflower'];
  const title = name => name[0].toUpperCase() + name.slice(1);
  const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
  const svg = (box, content) => `<svg viewBox="${box}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
  const at = (x, y, art, scale = 1, angle = 0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${art}</g>`;
  const oval = (x, y, rx, ry, color) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
  const path = (d, fill, stroke = 'none', width = 3) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const line = (d, color, width) => path(d, 'none', color, width);
  const ink = '#603935', green = '#328760';
  const face = [-1, 1].map(s => oval(16*s, 4, 5, 3, '#ff9181') +
    oval(10*s, -1, 3.3, 4.4, ink) + oval(10*s-1, -3, 1.3, 1.3, 'white')).join('') +
    line('M-4 3Q0 9 4 3', ink, 2.5);
  const leaf = path('M0 0Q-30 6-39-29Q-5-35 0 0Z', '#7ece58', green) + line('M0 0L-24-19', green, 2);
  const leaves = leaf + `<g transform="scale(-1.1 1.1)">${leaf}</g>`;
  const petals = repeat(12, i => at(0, 0, oval(0, -31, 10, 17, i%2 ? '#ffce32' : '#ffe454'), 1, 30*i));
  const produce = {
    sunflower: `<g stroke="#e99726" stroke-width="2.5">${petals}</g>` + oval(0, 0, 27, 27, '#a95937') +
      oval(0, -1, 24, 24, '#f9aa55') + at(0, 0, face),
    carrot: at(0, -19, repeat(3, i => at(0, 0, path('M0 0Q-21-25-7-27Q0-44 7-27Q21-25 0 0', '#89d763', green), 1, (i-1)*40))) +
      path('M-24-9C-30-34 30-34 24-9Q13 44 0 47Q-13 44-24-9Z', '#ff993c', '#c55c2d') +
      line('M-16-17L-8-19M-18 13H-9M14 22H6', '#dc6929') + line('M-14-12L-11-13', '#ffdc93', 5) + at(0, -2, face, .91),
    strawberry: path('M0-24C-54-44-46 18-9 40Q0 46 9 40C46 18 54-44 0-24Z', '#ff625d', '#bc3f41') +
      path('M0-26Q-27-42-32-25L-17-24L-24-12Q-8-14-3-22Q3-5 12-11L10-21L31-17Q27-31 8-30L12-41Q0-46 0-26Z', '#88d756', green) +
      line('M-29-5Q-29-10-26-12', '#ffbbb0', 5) + at(0, 1, face, 1.15) +
      [-1,1].map(s => oval(s*19, 16, 2, 3, '#ffed93') + oval(s*9, 26, 2, 3, '#ffed93')).join('') + oval(0, 16, 2, 3, '#ffed93')
  };
  const seed = path('M0-26C10-14 24-10 24 4C24 33-24 33-24 4Q-24-14 0-26Z', '#ffda87', '#ad6136') +
    line('M-14-6L-9-11', '#fff5ca', 5) + at(0, 4, face, .89);
  const drop = path('M0-22C4-12 16-3 16 5A16 16 0 1 1-16 5Q-16-3 0-22Z', '#56caf1', '#2783af') + line('M-9 3Q-10 8-6 10', 'white', 4);
  const sun = repeat(8, i => at(0, 0, line('M0-18V-22', '#f89825', 4), 1, i*45)) + oval(0, 0, 14, 14, '#ffbb21');
  const basket = line('M-15 0Q0-37 15 0', '#ae6031', 5) + path('M-21-3H21L16 17H-16Z', '#ffbd59', '#aa592c') + line('M-18 4H18M-5 0V15M5 0V15', '#d7893c');
  const plus = line('M-15 0H15M0-15V15', '#359975', 9);
  const actions = [['Plant', plus], ['Water', drop], ['Sun', sun], ['Pick', basket]];
  const bee = svg('-48 -45 96 90', line('M-12-16Q-13-28-24-29M1-16Q1-29 9-31', ink) +
    at(19, -18, oval(0, 0, 11, 22, '#fffdf5'), 1, 35) + oval(31, -9, 14, 10, '#e1f9ff') +
    path('M-32 0C-30-32 31-28 35 3C30 31-35 30-32 0', '#ffce43', ink) + line('M15-15Q27 0 15 17', ink, 8) + at(-10, 0, face, .86));

  const bed = oval(110, 181, 100, 17, '#50845355') +
    path('M9 141V168Q15 195 110 195T211 168V141Z', '#d98951', '#985332') +
    line('M19 165L40 173M182 173L199 167', '#fcb66f', 4) +
    `<g stroke="#985332" stroke-width="3">${oval(110, 141, 101, 32, '#ffcf82')}</g>` +
    oval(110, 141, 94, 25, '#884632') + oval(110, 145, 91, 21, '#af6441') +
    repeat(16, i => oval(32 + i*10, 136 + (i*13)%20, 4, 2.5, i%2 ? '#dc9460' : '#894632')) + oval(110, 143, 31, 9, '#703e30');

  function plant({crop, stage}) {
    const marker = at(49, 88, line('M0 0V47', '#964f32', 9) + line('M0 0V45', '#ffcc80', 5) +
      oval(0, 0, 28, 28, '#bd7441') + oval(0, -1, 25, 25, '#fff7d9') + at(0, -1, produce[crop], .44), 1, -9);
    if (stage === 0) return (crop ? marker : '') + at(110, 103, seed);
    if (stage === 1) return marker + at(110, 124, seed, 1.07);
    if (stage === 2) return marker + line('M110 142Q104 117 113 78', green, 8) + at(113, 82, leaves) +
      `<g stroke="${green}" stroke-width="3">${oval(110, 113, 26, 23, '#adE66c')}</g>` + at(110, 113, face);
    if (crop === 'carrot') return at(110, 94, produce.carrot, 1.39, 8);
    const stem = line('M110 142Q105 102 110 63', green, 10) + at(110, 133, leaves, 1.3);
    return stem + (crop === 'sunflower' ? at(110, 59, produce.sunflower, 1.12) : at(110, 70, produce.strawberry, 1.3, -6));
  }

  function play(ctx) {
    const {root, say, sound} = ctx;
    const profile = memory.profile();
    const plots = profile.plots ??= [null, null, null];
    let chosen, pending;
    root.classList.add('little-garden');
    root.innerHTML = `${scenery('garden')}<div class="lg-bee">${bee}</div><div class="lg-beds"></div><div class="lg-seeds"></div>`;
    const beds = root.querySelector('.lg-beds');
    const seeds = root.querySelector('.lg-seeds');
    const buttons = plots.map((_, i) => {
      const button = document.createElement('button');
      button.onclick = () => tend(i);
      beds.append(button);
      return button;
    });
    for (const crop of crops) {
      const button = document.createElement('button');
      button.setAttribute('aria-label', title(crop) + ' seeds');
      button.innerHTML = svg('-53 -56 106 110', produce[crop]) + title(crop);
      button.onclick = () => {
        chosen = crop;
        if (pending != null) return tend(pending);
        sound('pop');
        draw();
        say('Tap the soil to plant!', `${title(crop)} seeds! Tap the soil to plant!`);
      };
      seeds.append(button);
    }

    function draw(changed) {
      seeds.hidden = plots.every(Boolean);
      crops.forEach((crop, i) => seeds.children[i].setAttribute('aria-pressed', String(crop === chosen)));
      plots.forEach((plot, i) => {
        const stage = plot?.stage || 0;
        const [verb, icon] = actions[stage];
        const label = stage === 2 ? 'Give sunshine to' : verb;
        const target = plot?.crop || chosen || 'a seed';
        const focus = changed === i || pending === i || (!plot && chosen);
        buttons[i].classList.toggle('lg-focus', Boolean(focus));
        buttons[i].setAttribute('aria-label', `${label} ${target}, plot ${i+1}`);
        const growth = plant(plot || {crop: chosen, stage});
        let effect = '';
        if (changed === i && stage === 2) {
          effect = `<g class="lg-splash">${repeat(3, n => at(90+22*n, 31-n%2*15, drop, .45))}</g>`;
        } else if (stage === 3) {
          const sparkle = path('M0-14Q2-1 10 0Q2 1 0 14Q-2 1-10 0Q-2-1 0-14', '#ffdf49', '#fff9dd', 2);
          effect = at(41, 70, sparkle) + at(172, 31, sparkle, .86) + at(185, 52, sparkle, .5);
        }
        buttons[i].innerHTML = svg('0 0 220 210', bed + `<g class="${changed === i ? 'lg-grow' : ''}"><g class="lg-sway">${growth}</g></g>` + effect) +
          `<span>${svg('-26 -26 52 52', icon)}${verb}</span>`;
      });
    }

    function guide(plot) {
      if (!plot) return say('Choose a seed!');
      say(['', 'Tap the drop to water!', 'Tap the sun to help it grow!', `Pick your ${plot.crop}!`][plot.stage]);
    }

    function tend(i) {
      const plot = plots[i];
      if (!plot && !chosen) {
        pending = i;
        sound('pop');
        draw();
        return guide();
      }
      if (plot?.stage === 3) {
        plots[i] = null;
        if (plot.crop === 'strawberry') ctx.harvest();
        else ctx.pack(plot.crop);
        memory.save();
        return ctx.finish(`A ${plot.crop} for your bag!`);
      }
      if (plot) plot.stage++;
      else plots[i] = {crop: chosen, stage: 1};
      chosen = pending = undefined;
      memory.save();
      sound(['', 'pop', 'water', 'bell'][plots[i].stage]);
      draw(i);
      guide(plots[i]);
    }
    draw();
    guide(plots.find(Boolean));
  }

  window.gardenGame = {name: 'My little garden', icon: '🌱', play};
})();
