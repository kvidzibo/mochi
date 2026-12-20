(() => {
  'use strict';
  const games = [];
  const pick = list => list[Math.floor(Math.random() * list.length)];
  function mix(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const choices = (pool, goal, size) => mix([goal, ...mix(pool.filter(x => x !== goal)).slice(0, size - 1)]);
  function el(parent, cls, html = '', tag = 'div') {
    const node = document.createElement(tag);
    node.className = cls;
    node.innerHTML = html;
    parent.append(node);
    return node;
  }
  function button(parent, cls, html, label, tap) {
    const b = el(parent, cls, html, 'button');
    b.setAttribute('aria-label', label);
    b.onclick = () => tap(b);
    return b;
  }
  const row = (parent, cls = '') => el(parent, 'pz-row ' + cls);
  const pet = () => window.pet('happy');
  const animals = ['🐶','🐱','🐰','🐻','🐵','🐷','🐸','🐥','🐢','🦊','🐼','🦁'];

  // Each turn owns its callbacks. A held finger or a late animation cannot answer the next turn.
  function game(name, icon, turn, rounds = 3) {
    games.push({name, icon, play(ctx) {
      const board = el(ctx.root, 'pz');
      const stage = Math.max(ctx.stage, ctx.level(name));
      const count = [2, 3, 3, 4, 5][stage - 1];
      const decks = new Map();
      function draw(list) {
        if (!decks.get(list)?.length) decks.set(list, mix(list));
        return decks.get(list).pop();
      }
      function start(index) {
        board.replaceChildren();
        let busy = false, helped = false, concept;
        function learn(result) {
          ctx.learn(name, result);
          if (concept) ctx.learn(concept, result);
        }
        const after = (fn, delay) => ctx.after(() => { if (!busy) fn(); }, delay);
        function miss(hint, line = 'Let’s try together!') {
          if (busy) return;
          if (!helped) learn('miss');
          helped = true;
          ctx.say(line);
          ctx.sound('pop');
          if (hint) hint.classList.add('pz-hint');
        }
        function win(node, line) {
          if (busy) return;
          busy = true;
          board.classList.add('pz-done');
          if (node) node.classList.add('pz-right');
          learn(helped ? 'helped' : 'correct');
          ctx.sound('bell');
          if (line) ctx.say(line);
          ctx.after(() => {
            board.classList.remove('pz-done');
            if (index + 1 === rounds) ctx.finish('We did it together!');
            else start(index + 1);
          }, line ? 1650 : 950);
        }
        // Single-piece games: a tap on the destination works even without picking up the piece.
        function draggable(source, targets) {
          source.classList.add('pz-drag');
          source.onpointerdown = e => {
            if (busy || !e.isPrimary) return;
            source.setPointerCapture(e.pointerId);
            const rect = source.getBoundingClientRect();
            const ghost = source.cloneNode(true);
            ghost.classList.add('pz-ghost');
            ghost.style.width = rect.width + 'px';
            ghost.style.height = rect.height + 'px';
            const move = ev => {
              if (!ev.isPrimary) return;
              if (!ghost.parentNode) board.append(ghost);
              ghost.style.left = ev.clientX - rect.width / 2 + 'px';
              ghost.style.top = ev.clientY - rect.height / 2 + 'px';
            };
            source.onpointermove = move;
            source.onlostpointercapture = () => { ghost.remove(); source.onpointermove = null; };
            source.onpointerup = ev => {
              if (!ev.isPrimary || busy) return;
              ghost.remove();
              const hit = document.elementFromPoint(ev.clientX, ev.clientY);
              const target = targets.find(t => t.contains(hit));
              if (target) target.click();
            };
          };
        }
        function choose(parent, list, answer, render, options = {}) {
          if (options.concept) {
            concept = options.concept;
            ctx.learn(concept, 'seen');
          }
          const tray = row(parent, 'pz-tray ' + (options.cls || ''));
          let right;
          const cards = list.map((x, i) => {
            const card = button(tray, 'pz-card', render(x, i), options.label?.(x) || x.name || String(x), b => {
              if (busy) return;
              if (x !== answer) return miss(right, options.hint);
              options.onMatch?.(b);
              win(b, options.line);
            });
            if (x === answer) right = card;
            return card;
          });
          if (options.source) draggable(options.source, cards);
          return cards;
        }
        ctx.learn(name, 'seen');
        turn({ctx, board, index, stage, count, draw, after, win, miss, choose, draggable, locked: () => busy});
      }
      start(0);
    }});
  }

  const things = [
    ['ball','⚽'], ['apple','🍎'], ['shoe','👟'], ['book','📕'], ['car','🚗'], ['banana','🍌'],
    ['spoon','🥄'], ['hat','👒'], ['toothbrush','🪥'], ['sock','🧦'], ['umbrella','☂️'], ['kite','🪁']
  ];
  const objectIcon = item => item[1];
  const illustration = item => item[0] === 'cat' ? pet() : toyArt(item[0], item[1]);
  const objectLabel = item => item[0];
  game('Find the Object', '🔎', ({board, ctx, stage, count, draw, choose}) => {
    const goal = draw(things);
    const search = row(board, 'pz-scene');
    el(search, 'pz-pet', pet());
    el(search, 'pz-bubble', stage < 3 || !ctx.canHear() ? illustration(goal) : '🔎');
    ctx.say(`Can you find the ${goal[0]}?`);
    choose(board, choices(things, goal, count), goal, illustration, {label: objectLabel, concept: goal[0], line: `The ${goal[0]}!`});
  });

  const calls = [
    ['cow','🐮','Moo, moo'], ['dog','🐶','Woof, woof'], ['cat','🐱','Meow'], ['duck','🦆','Quack, quack'],
    ['pig','🐷','Oink, oink'], ['sheep','🐑','Baa, baa'], ['owl','🦉','Hoot, hoot'], ['frog','🐸','Ribbit']
  ];
  game('Who Makes That Sound', '🐮', ({board, ctx, draw, count, choose}) => {
    const goal = draw(calls);
    const say = () => {
      ctx.sound(goal[0]);
      ctx.say(`${goal[2]}! Who makes that sound?`);
    };
    say();
    const silent = !ctx.canHear() && (!memory.profile().effects || !memory.profile().soundVolume);
    const portrait = entry => animalArt(entry[0]);
    button(board, 'pz-bubble pz-listen', silent ? portrait(goal) : art('music'), 'Listen again', say);
    choose(board, choices(calls, goal, count), goal, portrait, {label: objectLabel, concept: goal[0], line: `The ${goal[0]}!`});
  });

  const otherFeatures = ['ears','eyes','mouth','cheeks'];
  const features = ['nose', ...otherFeatures];
  game('Where Is My Nose', '👃', ({board, ctx, index, draw, win, miss}) => {
    const goal = index === 0 ? 'nose' : draw(otherFeatures);
    ctx.say(`Touch my ${goal}!`);
    const head = el(board, 'pz-bear');
    let hint;
    features.forEach(part => {
      const pair = ['eyes','cheeks','ears'].includes(part);
      for (let i = 0; i <= Number(pair); i++) {
        const b = button(head, `pz-part pz-${part} pz-side${i}`, '<i></i>', part, node => {
          if (part === goal) win(node, `My ${part}!`);
          else miss(hint, `My ${part}! Now find my ${goal}.`);
        });
        if (part === goal) hint = b;
      }
    });
  });

  const actions = [
    ['sleeping','💤','🛏️','sleep'], ['eating','🍉','🍽️','eat'], ['dancing','🎵','💃','dance'],
    ['playing ball','⚽','🥅','bounce'], ['brushing my teeth','🪥','🦷','brush'], ['reading','📖','📚','read']
  ];
  game('What Am I Doing', '💃', ({board, ctx, draw, count, stage, choose}) => {
    const goal = draw(actions);
    const mood = {sleep: 'sleepy', dance: 'dance', read: 'curious'}[goal[3]] || 'happy';
    el(board, `pz-action pz-${goal[3]}`, `<div>${window.pet(mood)}</div><span>${goal[1]}</span>`);
    ctx.say('What am I doing?');
    choose(board, choices(actions, goal, count), goal, a => a[stage <= 2 ? 1 : 2], {
      label: objectLabel, hint: `Find what goes with ${goal[0]}.`, line: `I’m ${goal[0]}!`
    });
  });

  game('What’s Missing', '🫣', ({board, ctx, count, stage, choose, after}) => {
    const set = mix(things).slice(0, count);
    const goal = pick(set);
    const shelf = row(board, 'pz-shelf');
    const items = set.map(x => el(shelf, 'pz-token', illustration(x)));
    const space = el(board, 'pz-space');
    ctx.say('Look carefully. Remember these things!');
    after(() => {
      space.remove();
      items[set.indexOf(goal)].textContent = '?';
      ctx.say('What’s missing?');
      choose(board, mix(set), goal, illustration, {label: objectLabel, onMatch() {
        items[set.indexOf(goal)].innerHTML = illustration(goal);
      }});
    }, 2800 + stage * 350);
  });

  game('Follow My Instructions', '👆', ({board, ctx, count, stage, win, miss, locked}) => {
    const set = mix(things).slice(0, count);
    const order = mix(set).slice(0, stage < 2 ? 1 : stage < 4 ? 2 : 3);
    const path = row(board, 'pz-path');
    const steps = order.map((x, i) => {
      if (i) el(path, 'pz-arrow', '➜');
      return el(path, 'pz-token', stage < 4 || !ctx.canHear() ? illustration(x) : '?');
    });
    const tray = row(board, 'pz-tray');
    let step = 0;
    ctx.say('Tap the ' + order.map(objectLabel).join(', then the ') + '.');
    const cards = set.map(x => button(tray, 'pz-card', illustration(x), x[0], b => {
      if (locked()) return;
      if (order[step] !== x) return miss(cards[set.indexOf(order[step])], `Tap the ${order[step][0]} next.`);
      b.disabled = true;
      steps[step].innerHTML = illustration(x);
      steps[step].classList.add('pz-traced');
      b.classList.add('pz-collected');
      ctx.note(4 + step * 2);
      if (++step === order.length) win(b);
      else if (stage <= 3) ctx.say(`Now tap the ${order[step][0]}.`);
    }));
  });

  game('Feed the Bunnies', '🥕', ({board, ctx, count, stage, index, win, draggable, locked}) => {
    const group = row(board, 'pz-bunnies');
    const source = el(board, 'pz-source', '🥕');
    let hungry = Math.min(count, stage + index, 4);
    ctx.say('Give each bunny a carrot!');
    const bunnies = Array.from({length: hungry}, () => button(group, 'pz-bunny', '🐰<span>♡</span>', 'Bunny', b => {
      if (locked()) return;
      b.disabled = true;
      b.lastChild.textContent = '🥕';
      ctx.note(9 - hungry);
      if (!--hungry) {
        source.style.visibility = 'hidden';
        win(b, 'Happy bunnies!');
      }
    }));
    draggable(source, bunnies);
  });

  const shapes = ['circle','square','triangle','star','heart','diamond','oval','rectangle','pentagon','hexagon','cross','crescent'];
  const colors = [
    ['red','#ed514d'], ['blue','#3984df'], ['yellow','#ffce38'], ['green','#48b572'], ['orange','#ff9338'],
    ['purple','#9353c4'], ['pink','#fc91bc'], ['brown','#985638'], ['black','#323538'], ['white','#fffef6'],
    ['gray','#9cabb4'], ['light blue','#82d9ff'], ['dark green','#176449'], ['light purple','#c5a1f9'], ['dark blue','#284585']
  ];
  function shape(x, color) {
    return `<i class="pz-shape pz-${x}" style="background:${color}"></i>`;
  }
  // Mix new shapes and shades with familiar ones at each stage.
  function lesson(pool, stage, index) {
    const end = Math.ceil(pool.length * stage / 5);
    return pool[(end - 1 - index + end) % end];
  }
  game('Shape Sorter', '🔷', ({board, ctx, count, stage, index, choose}) => {
    const goal = lesson(shapes, stage, index);
    const source = el(board, 'pz-source', shape(goal, pick(colors.slice(0, 7))[1]));
    ctx.say(`Where does the ${goal} fit?`);
    choose(board, choices(shapes.slice(0, Math.ceil(shapes.length * stage / 5)), goal, count), goal,
      x => shape(x, '#4d7779'), {source, concept: goal, cls: 'pz-slots', onMatch: b => b.append(source.firstChild)});
  });
  game('Color Baskets', '🧺', ({board, ctx, count, stage, index, choose}) => {
    const goal = lesson(colors, stage, index);
    const source = el(board, 'pz-source', `<i class="pz-ball" style="background-color:${goal[1]}"></i>`);
    ctx.say(`Find the ${goal[0]} basket!`);
    choose(board, choices(colors.slice(0, stage * 3), goal, count), goal,
      x => `<i class="pz-basket" style="background-color:${x[1]}"></i>`, {label: objectLabel, concept: goal[0], source, onMatch(b) {
        b.prepend(source.firstChild);
      }});
  });
  game('Big and Small', '🐘', ({board, ctx, stage, index, draw, choose}) => {
    const sizes = stage < 3 ? [9, 21] : [8, 14, 21];
    const goal = index === 1 ? sizes[0] : sizes.at(-1);
    const animal = draw(animals);
    ctx.say(`Which one is the ${goal === sizes[0] ? 'smallest' : 'biggest'}?`);
    choose(board, mix(sizes), goal, n => `<span style="font-size:${n}vh">${animal}</span>`, {cls:'pz-sizes'});
  });

  game('Build a Tower', '🧱', ({board, ctx, count, index, miss, win, locked}) => {
    const tower = el(board, 'pz-tower');
    const tray = row(board, 'pz-blocks');
    const lengths = Array.from({length: count + (index === 2 ? 1 : 0)}, (_, i) => i);
    let next = lengths.length - 1;
    ctx.say('Build a tower. Tap the widest block!');
    const order = mix(lengths);
    const blocks = order.map(i => button(tray, 'pz-block', '', 'Block', b => {
      if (locked()) return;
      if (i !== next) return miss(blocks.find(block => block.dataset.size === String(next)), 'Try the widest one!');
      b.disabled = true;
      b.classList.remove('pz-hint');
      tower.append(b);
      ctx.note(10 - next);
      if (--next < 0) win(tower, 'Up to the sky!');
    }));
    blocks.forEach((b, i) => {
      const size = order[i];
      b.dataset.size = size;
      b.style.width = (12 + size * 3) + 'vh';
      b.style.backgroundColor = colors[size][1];
    });
  });

  game('Complete the Pattern', '🔴', ({board, ctx, stage, index, choose}) => {
    const icons = mix(['🌷','🌞','🍎','🍇','🍀','🦋']).slice(0, stage <= 3 ? 2 : 3);
    const repeat = ['01','01','001','012','0112'][stage - 1];
    const sequence = [...repeat.repeat(2)].map(n => icons[n]);
    const gap = stage <= 2 ? sequence.length - 1 : sequence.length - 1 - index;
    const shelf = row(board, 'pz-shelf pz-pattern');
    const tokens = sequence.map((x, i) => el(shelf, 'pz-token', i === gap ? '?' : x));
    ctx.say('What fits in the pattern?');
    choose(board, mix(icons), sequence[gap], x => x, {onMatch: () => { tokens[gap].textContent = sequence[gap]; }});
  });
  const groups = [['🍎','🍐','🍇','🍌'], ['🚗','🚒','🚕','🚓'], ['🐟','🐠','🐡','🦈'], ['👞','👟','🥿','🥾']];
  game('Which Doesn’t Belong', '🍐', ({board, ctx, count, stage, draw, choose}) => {
    const family = draw(groups);
    const odd = pick(pick(groups.filter(g => g !== family)));
    const others = stage < 4 ? Array(Math.max(2, count - 1)).fill(pick(family)) : mix(family).slice(0, count - 1);
    ctx.say('Which one is different?');
    choose(board, mix([odd, ...others]), odd, x => x);
  });
  const silhouettes = ['🦒','🐘','🐌','🦆','🐓','🦕','🐕','🐢','🐬','🦀'];
  game('Match the Shadows', '🐾', ({board, ctx, draw, count, choose}) => {
    const goal = draw(silhouettes);
    const source = el(board, 'pz-source', goal);
    ctx.say('Find my shadow!');
    choose(board, choices(silhouettes, goal, count), goal, x => `<span>${x}</span>`, {cls:'pz-shadows', source,
      onMatch: () => { source.style.visibility = 'hidden'; }});
  });

  const pictures = ['🌻','🍓','🦋','🚀','🐠','🚂'];
  function tile(icon, n) {
    return `<span class="pz-tile" style="--x:${-100 * (n % 2)}%;--y:${-100 * Math.floor(n / 2)}%"><i>${icon}</i></span>`;
  }
  game('Missing Puzzle Piece', '🧩', ({board, ctx, draw, count, choose}) => {
    const icon = draw(pictures);
    const grid = el(board, 'pz-picture');
    const tiles = [0,1,2,3];
    const goal = pick(tiles);
    const pieces = tiles.map(n => el(grid, n === goal ? 'pz-gap' : '', tile(icon, n)));
    ctx.say('Put the picture back together!');
    choose(board, choices(tiles, goal, Math.min(4, count)), goal, n => tile(icon, n), {
      cls:'pz-pieces', onMatch: () => pieces[goal].classList.remove('pz-gap')
    });
  });

  game('Peekaboo', '☁️', ({board, ctx, count, after, miss, win, locked}) => {
    const sky = row(board, 'pz-sky');
    const goal = Math.floor(Math.random() * count);
    let ready = false;
    ctx.say('Watch where Mochi hides!');
    const clouds = Array.from({length:count}, (_, i) => button(sky,'pz-cloud',
      `<span>${i === goal ? pet() : pick(animals)}</span>☁️`, 'Cloud', b => {
        if (!ready || locked()) return;
        b.classList.add('pz-peek');
        if (i === goal) win(b, 'Peekaboo!');
        else { b.disabled = true; miss(clouds[goal], 'A friend! Where’s Mochi?'); }
      }));
    clouds[goal].classList.add('pz-peek');
    after(() => {
      clouds[goal].classList.remove('pz-peek');
      ctx.say('Where’s Mochi hiding?');
      ready = true;
    }, 2250);
  });
  game('Magic Cups', '🥤', ({board, ctx, stage, after, miss, win, locked}) => {
    const n = stage < 3 ? 2 : 3;
    const table = row(board, 'pz-table');
    const goal = Math.floor(Math.random() * n);
    const positions = Array.from({length:n}, (_, i) => i);
    let ready = false;
    ctx.say('Watch the little ball!');
    const cups = positions.map(i => button(table, 'pz-cup', `${i === goal ? '🔴' : ''}<i></i>`, 'Cup', b => {
      if (!ready || locked()) return;
      b.classList.add('pz-lift');
      if (i === goal) win(b, 'There it is!');
      else { b.disabled = true; miss(cups[goal], 'Let’s look under another cup!'); }
    }));
    cups[goal].classList.add('pz-lift');
    after(() => cups[goal].classList.remove('pz-lift'), 1850);
    function shuffle(times) {
      if (times === 0) { ready = true; ctx.say('Where is the ball?'); return; }
      const other = pick(positions.filter(i => i !== goal));
      [positions[goal], positions[other]] = [positions[other], positions[goal]];
      cups.forEach((cup, i) => { cup.style.left = (positions[i] - i) * 32 + 'vh'; });
      ctx.sound('boing');
      after(() => shuffle(times - 1), 1450);
    }
    // An instant swap would be impossible to follow when motion is disabled.
    const still = board.closest('.quiet') || parseFloat(getComputedStyle(cups[0]).transitionDuration) < .1;
    after(() => shuffle(still ? 0 : Math.floor(stage / 2)), 2550);
  });

  game('Matching Cards', '🃏', ({board, ctx, count, stage, after, win, miss, locked}) => {
    const pairs = mix(animals).slice(0, count);
    const deck = mix([...pairs, ...pairs]);
    const table = el(board, 'pz-memory');
    table.style.gridTemplateColumns = `repeat(${count}, 1fr)`;
    let first, waiting = true, remaining = count;
    ctx.say('Find two friends that look the same!');
    const cards = deck.map(x => button(table, 'pz-card pz-memory-card', `<span>${x}</span>`, 'Card', b => {
      if (waiting || locked() || first === b) return;
      b.classList.remove('pz-back');
      b.classList.add('pz-picked');
      ctx.sound('pop');
      if (!first) { first = b; return; }
      const a = first;
      first = null;
      if (a.textContent === x) {
        a.disabled = b.disabled = true;
        ctx.note(9 - remaining);
        if (!--remaining) win(b, 'All together!');
        return;
      }
      waiting = true;
      after(() => {
        if (stage > 1) b.classList.add('pz-back');
        b.classList.remove('pz-picked');
        first = a;
        miss(cards.find(card => card !== a && card.textContent === a.textContent), 'Let’s find the twin!');
        waiting = false;
      }, 800);
    }));
    after(() => {
      if (stage > 1) cards.forEach(b => b.classList.add('pz-back'));
      waiting = false;
    }, stage > 1 ? 2700 : 0);
  }, 1);
  const families = [['🐣','🐔'], ['🐶','🐕'], ['🐱','🐈'], ['🐷','🐖'], ['🐰','🐇'], ['🐮','🐄'], ['🦁','🦁'], ['🐵','🐒']];
  game('Animal Families', '🐣', ({board, ctx, draw, count, choose}) => {
    const goal = draw(families);
    const source = el(board, 'pz-source pz-baby', goal[0]);
    ctx.say('Help the baby find its family!');
    choose(board, choices(families, goal, count), goal, objectIcon, {source, onMatch(b) {
      source.style.visibility = 'hidden';
      el(b, 'pz-little', goal[0]);
    }});
  });

  const parts = ['wheel','window','chimney'];
  game('Fix the Toy', '🚂', ({board, ctx, index, choose}) => {
    const goal = parts[index];
    const train = el(board, 'pz-train', '<div class="pz-cab"></div><div class="pz-engine"></div><div class="pz-rail"></div>');
    const pieces = parts.map(x => el(train, `pz-spare pz-${x}`));
    el(train, 'pz-spare pz-wheel pz-front');
    pieces.slice(index).forEach(piece => piece.classList.add('pz-broken'));
    pieces[index].classList.add('pz-repair');
    ctx.say(`Our toy train needs a ${goal}!`);
    choose(board, choices(parts, goal, 2 + Math.min(1, index)), goal, x => `<i class="pz-spare pz-${x}"></i>`, {onMatch() {
      pieces[index].classList.remove('pz-broken', 'pz-repair');
      if (index === parts.length - 1) train.classList.add('pz-go');
    }});
  });
  window.puzzles = games;
})();
