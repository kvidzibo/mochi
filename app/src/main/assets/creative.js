(() => {
  'use strict';

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function button(parent, label, art, action) {
    const el = document.createElement('button');
    el.type = 'button';
    el.setAttribute('aria-label', label);
    el.innerHTML = art;
    el.onclick = () => action(el);
    parent.append(el);
    return el;
  }

  // Keep the artwork and the touch controls separate so prompts can change
  // without moving a child's next target.
  function game(name, icon, start) {
    return { name, icon, play(ctx) {
      ctx.root.innerHTML = '<div class="cr-stage"><div class="cr-scene"></div><div class="cr-row"></div></div>';
      const [scene, row] = ctx.root.firstElementChild.children;
      const report = result => ctx.learn(name, result);
      const cue = text => { report('seen'); ctx.say(text); };
      let waiting = false;
      function pause(ms, next) {
        waiting = true;
        ctx.after(() => { waiting = false; next(); }, ms);
      }
      function control(label, art, action) {
        return button(row, label, art, el => { if (!waiting) action(el); });
      }
      function finish(text) {
        if (waiting) return;
        waiting = true;
        ctx.finish(text);
      }
      function success(text, ms = 1100) {
        report('correct');
        ctx.sound('yay');
        pause(ms, () => finish(text));
      }
      function hint(target, text) {
        report('helped');
        target.classList.add('cr-cue');
        ctx.say(text);
      }
      start({ ctx, scene, row, control, report, cue, pause, finish, success, hint });
    }};
  }

  const kitten = (mood = 'happy', outfit = '') => `<div class="cr-kitten">${window.pet(mood, outfit)}</div>`;
  const big = art => `<div class="cr-big">${art}</div>`;
  const bubble = art => `<div class="cr-bubble">${art}</div>`;
  const sparkle = '<div class="cr-sparkle">✨</div>';
  const done = (g, line) => {
    const check = g.control('All done', '✓', () => { g.report('correct'); g.finish(line); });
    check.className = 'cr-check';
    return check;
  };

  // Illustrated routines: the child picks the tool, then sees its effect.
  function routine(name, icon, steps, draw, ending, complete) {
    return game(name, icon, g => {
      const { ctx, scene, control } = g;
      let index = 0;
      const tools = steps.map(([label, art, , sound], i) => control(label, art, el => {
        if (index !== i) return g.hint(tools[index], steps[index][2]);
        el.classList.remove('cr-cue');
        el.disabled = true;
        ctx.sound(sound);
        scene.innerHTML = draw(++index) + `<div class="cr-tool">${art}</div>`;
        if (index === steps.length) {
          if (complete) complete(ctx);
          scene.insertAdjacentHTML('beforeend', sparkle);
          g.success(ending, 1550);
        } else {
          g.report('correct');
          g.pause(760, ask);
        }
      }));
      if (ctx.level(name) >= 3) g.row.replaceChildren(...shuffle(tools));
      function ask() {
        g.cue(steps[index][2]);
        if (ctx.level(name) <= 2) tools[index].classList.add('cr-cue');
      }
      scene.innerHTML = draw(0);
      ask();
    });
  }

  const bath = routine('Bath Time', '🛁', [
    ['Soap', '🧼', 'Make bubbles with the soap!', 'pop'],
    ['Sponge', '🧽', 'Scrub gently with the sponge.', 'boing'],
    ['Shower', '🚿', 'Rinse with the shower!', 'water'],
    ['Towel', '🧺', 'All clean! Get a towel from the basket.', 'cat']
  ], i => `<div class="cr-bath">${kitten(['curious', 'surprised', 'laugh', 'calm', 'proud'][i])}
    ${i < 4 ? '<div class="cr-tub"></div><div class="cr-duck">🐤</div>' : '<div class="cr-towel"></div>'}
    ${i < 2 ? '<div class="cr-mud">🐾</div>' : ''}
    ${i === 1 || i === 2 ? '<div class="cr-foam"><i></i><i></i><i></i><i></i><i></i></div>' : ''}
    ${i === 3 ? '<div class="cr-drops">💧 💧 💧</div>' : ''}</div>`, 'Fluffy, clean Mochi!');

  const dress = game('Get Dressed', '🎀', g => {
    const { ctx, scene, control } = g;
    g.cue('Pick something for Mochi to wear!');
    const outfits = [['bow', '🎀'], ['scarf', '🧣'], ['hat', '🎩'], ['crown', '👑'], ['', '🧺']];
    const show = item => { scene.innerHTML = `<div class="cr-mirror">${kitten('proud', item)}</div>`; };
    show(window.memory?.profile().outfit);
    const choices = outfits.map(([item, icon]) => control(item || 'Take it off', icon, el => {
      ctx.wear(item);
      ctx.sound('bell');
      show(item);
      scene.insertAdjacentHTML('beforeend', sparkle);
      choices.forEach(b => b.setAttribute('aria-pressed', b === el));
      ctx.say(item ? `A ${item}! Try another, or tap the check.` : 'Just Mochi!');
      check.disabled = false;
    }));
    const check = done(g, 'Looking lovely, Mochi!');
    check.disabled = true;
  });

  const chef = routine('Little Chef', '🥣', [
    ['Banana', '🍌', 'Let’s make fruit salad! Add a banana.', 'pop'],
    ['Strawberries', '🍓', 'Add some red strawberries.', 'pop'],
    ['Blueberries', '🫐', 'In go the blueberries!', 'pop'],
    ['Spoon', '🥄', 'Stir it up with the spoon!', 'boing']
  ], i => `<div class="cr-counter">${kitten()}<div class="cr-bowl">
    <div class="cr-fruit ${i === 4 ? 'cr-mix' : ''}">${['🍌','🍓','🫐'].slice(0, i).join('')}</div></div></div>`, 'Yum! A rainbow fruit salad!');

  const tidy = game('Clean My Room', '🧸', g => {
    const { ctx, scene } = g;
    g.cue('Tap the toys to put them in the basket.');
    g.row.hidden = true;
    scene.classList.add('cr-room');
    scene.innerHTML = '<div class="cr-rug"></div><div class="cr-basket">🧺</div>';
    const spots = [[15, 23], [76, 18], [35, 76], [84, 64], [13, 58], [60, 80], [45, 19]];
    const toys = shuffle(['🪀','🧩','🧸','⚽','🚂','🚗','🎲']).slice(0, 4 + Math.min(ctx.stage, 3));
    let left = toys.length;
    toys.forEach((toy, i) => {
      const el = button(scene, 'Put toy away', toy, b => {
        b.disabled = true;
        b.classList.add('cr-away');
        ctx.note(2 + 7 - left);
        if (!--left) {
          scene.insertAdjacentHTML('beforeend', sparkle);
          g.success('All tidy! Thank you for helping.');
        }
      });
      el.style.left = spots[i][0] + '%';
      el.style.top = spots[i][1] + '%';
    });
  });

  const feelings = game('Happy or Sad', '😊', g => {
    const { scene, ctx } = g;
    const stories = shuffle([
      ['🐰','🎁','Pip got a gift.', true], ['🧸','💔','Bruno lost a toy.', false],
      ['🐭','🍰','Mimi got a cake.', true], ['🐶','🩹','Bobo hurt a paw.', false]
    ]);
    let i = 0;
    function ask() {
      const [friend, event, line, happy] = stories[i];
      scene.innerHTML = big(friend) + bubble(event) + `<div class="cr-feeling">${happy ? '😊' : '😢'}</div>`;
      g.cue(`${line} Happy or sad?`);
    }
    const faces = [true, false].map(happy => g.control(happy ? 'Happy' : 'Sad', happy ? '😊' : '😢', el => {
      if (stories[i][3] !== happy) return g.hint(faces[Number(happy)], 'Look for the matching face.');
      el.classList.remove('cr-cue');
      ctx.say(happy ? 'Happy! Let’s smile together.' : 'Sad. Let’s send a hug.');
      ctx.sound('bell');
      scene.innerHTML = big(stories[i][0]) + bubble(happy ? '💕' : '🫂');
      g.report('correct');
      g.pause(2200, () => ++i === stories.length ? g.finish('All feelings are okay.') : ask());
    }));
    ask();
  });

  const doctor = routine('Little Doctor', '🩺', [
    ['Stethoscope', '🩺', 'Listen to Mochi’s heart with the stethoscope.', 'boing'],
    ['Thermometer', '🌡️', 'Check with the thermometer.', 'bell'],
    ['Bandage', '🩹', 'A little bandage for that sore paw.', 'pop'],
    ['Hug', '🤗', 'Give Mochi a big hug!', 'cat']
  ], i => kitten(i < 3 ? 'sad' : 'happy') + bubble(['🐾','💓','🐾','🩹','💕'][i]), 'Thank you, little doctor!');

  const share = game('Share the Snacks', '🍪', g => {
    const { scene, row, ctx } = g;
    const friends = [['Pip','🐰'], ['Bobo','🐶'], ['Mimi','🐭']];
    const treats = [['apple','🍎'], ['cookie','🍪'], ['banana','🍌']];
    let round = 0;
    function serve() {
      const [name, snack] = treats[round];
      g.cue(`Tap each friend to share. One ${name} each!`);
      row.innerHTML = `<span class="cr-plate">${snack.repeat(3)}</span>`;
      scene.replaceChildren();
      let left = 3;
      friends.forEach(([friend, face]) => {
        const b = button(scene, friend, `${face}<span>♡</span>`, el => {
          el.disabled = true;
          el.lastElementChild.textContent = snack;
          ctx.note(9 - left * 2);
          row.firstElementChild.textContent = snack.repeat(--left);
          if (!left) {
            g.report('correct');
            g.pause(1050, () => ++round === treats.length ? g.finish('Everyone has a snack!') : serve());
          }
        });
        b.className = 'cr-friend';
      });
    }
    serve();
  });

  const colors = ['#ed615c', '#ffcc39', '#478ed7', '#45ad82', '#9967c9'];
  const names = ['Red', 'Yellow', 'Blue', 'Green', 'Purple'];
  const swatch = i => `<span class="cr-paint" style="background:${colors[i]}"></span>`;
  const paint = game('Magic Paint', '🎨', g => {
    const { ctx, scene, control } = g;
    scene.innerHTML = '<canvas aria-label="Drawing paper"></canvas>';
    const canvas = scene.firstElementChild;
    const brush = canvas.getContext('2d');
    // Normalised paper coordinates keep the drawing intact on screen resize.
    const aspect = scene.clientHeight ? scene.clientWidth / scene.clientHeight : 2.5;
    canvas.width = Math.round(800 * aspect);
    canvas.height = 800;
    brush.lineWidth = 26;
    brush.lineCap = 'round';
    const rainbow = colors.length;
    let color = rainbow, hue = 0, pointer = null, previous;
    g.row.classList.add('cr-palette');
    const palette = [...names, 'Rainbow'].map((name, i) => control(name, i === rainbow ? '🌈' : swatch(i), () => {
      color = i;
      ctx.note(i * 2);
      palette.forEach((el, j) => el.setAttribute('aria-pressed', i === j));
    }));
    palette[color].setAttribute('aria-pressed', true);
    control('New paper', '🗑️', () => {
      brush.clearRect(0, 0, canvas.width, canvas.height);
      ctx.sound('pop');
      check.disabled = true;
    });
    const check = done(g, 'You made a beautiful picture!');
    check.disabled = true;
    function draw(e) {
      if (e.pointerId !== pointer) return;
      const box = canvas.getBoundingClientRect();
      const x = (e.clientX - box.left) * canvas.width / box.width;
      const y = (e.clientY - box.top) * canvas.height / box.height;
      if (color === rainbow) {
        const distance = previous ? Math.hypot(x - previous[0], y - previous[1]) : 65;
        hue = (hue + distance * .45) % 360;
        brush.strokeStyle = `hsl(${hue}, 75%, 58%)`;
      } else brush.strokeStyle = colors[color];
      brush.beginPath();
      brush.moveTo(...(previous || [x - 0.1, y]));
      brush.lineTo(x, y);
      brush.stroke();
      previous = [x, y];
    }
    canvas.onpointerdown = e => {
      if (pointer !== null) return;
      canvas.setPointerCapture(e.pointerId);
      pointer = e.pointerId;
      previous = null;
      draw(e);
      check.disabled = false;
    };
    canvas.onpointermove = draw;
    canvas.onlostpointercapture = e => { if (e.pointerId === pointer) pointer = null; };
    g.cue('Draw with your finger. Tap the check when done.');
  });

  const lab = game('Color Laboratory', '🧪', g => {
    const { ctx, scene } = g;
    const mixes = shuffle([[0,1,'orange','#ff9545'], [0,2,'purple',colors[4]], [1,2,'green',colors[3]]]);
    let first = null;
    const pots = names.slice(0, 3).map((name, i) => g.control(name, swatch(i), el => {
      const [a,b,result,tint] = mixes[0];
      if (i !== a && i !== b) {
        const need = first === a ? b : a;
        return g.hint(pots[need], `Try ${names[need].toLowerCase()}!`);
      }
      el.classList.remove('cr-cue');
      el.disabled = true;
      ctx.sound('water');
      const liquid = scene.querySelector('.cr-liquid');
      liquid.style.background = first === null ? colors[i] : tint;
      liquid.style.height = first === null ? '35%' : '78%';
      if (first === null) {
        first = i;
        ctx.say(`Now add ${names[a === i ? b : a].toLowerCase()}.`);
      } else {
        ctx.say(`${names[a]} and ${names[b].toLowerCase()} make ${result}!`);
        scene.insertAdjacentHTML('beforeend', sparkle);
        g.report('correct');
        mixes.shift();
        g.pause(2400, () => mixes.length ? ask() : g.finish('So many wonderful colors!'));
      }
    }));
    function ask() {
      const [a,b,result] = mixes[0];
      first = null;
      pots.forEach(p => { p.disabled = false; p.classList.remove('cr-cue'); });
      scene.innerHTML = `<div class="cr-recipe">${swatch(a)} + ${swatch(b)}</div><div class="cr-jar"><div class="cr-liquid"></div></div>`;
      g.cue(`Mix ${names[a].toLowerCase()} and ${names[b].toLowerCase()} to make ${result}.`);
    }
    ask();
  });

  const instruments = [['Drum','🥁',0], ['Guitar','🎸',2], ['Trumpet','🎺',4], ['Piano','🎹',7], ['Bell','🔔',9]];
  function playInstrument(ctx, i) {
    const pitch = instruments[i][2];
    ctx.note(pitch, [0.12,0.4,0.65,0.35,0.7][i]);
    if (i === 0) ctx.sound('pop');
    if (i === 1) ctx.after(() => ctx.note(pitch + 4, 0.32), 80);
    if (i === 3) ctx.note(pitch + 2, 0.3);
    if (i === 4) ctx.sound('bell');
  }
  // Free play with a short, repeatable phrase. Keep only the last eight taps.
  function concert(g, choices, interval, perform, ending) {
    const { scene, ctx } = g;
    const phrase = [];
    scene.classList.add('cr-concert');
    scene.innerHTML = kitten();
    const keys = choices.map(([label, art], i) => g.control(label, art, () => {
      if (phrase.length === 8) phrase.shift();
      phrase.push(i);
      perform(i, false);
      check.disabled = replay.disabled = false;
    }));
    function play(pos) {
      const id = phrase[pos];
      keys[id].classList.add('cr-cue');
      perform(id, true);
      g.pause(interval, () => {
        keys[id].classList.remove('cr-cue');
        if (pos + 1 < phrase.length) play(pos + 1);
      });
    }
    const replay = g.control('Play it back', '🔁', () => play(0));
    const check = done(g, ending);
    check.disabled = replay.disabled = true;
  }
  const orchestra = game('Little Orchestra', '🎹', g => {
    g.cue('Make music! Tap replay to hear your tune.');
    concert(g, instruments, 480, i => {
      playInstrument(g.ctx, i);
      g.scene.innerHTML = kitten('dance') + bubble(instruments[i][1]) + '<div class="cr-notes">♫ ♪ ♫</div>';
    }, 'What a lovely song!');
  });

  const rhythm = game('Repeat the Rhythm', '🥁', g => {
    const { scene, ctx } = g;
    let pattern, pos, round = 0;
    const keys = instruments.slice(0, ctx.stage >= 3 ? 3 : 2).map(([name, art], i) => g.control(name, art, el => {
      if (pattern[pos] !== i) return g.hint(keys[pattern[pos]], 'Try this sound next.');
      el.classList.remove('cr-cue');
      playInstrument(ctx, i);
      scene.children[pos++].className = 'cr-beat cr-played';
      if (pos === pattern.length) {
        g.report('correct');
        g.pause(800, () => ++round === 3 ? g.finish('You played the rhythm!') : next());
      } else scene.children[pos].classList.add('cr-cue');
    }));
    function listen() {
      pos = 0;
      keys.forEach(k => k.classList.remove('cr-cue'));
      scene.innerHTML = pattern.map(i => `<span class="cr-beat">${instruments[i][1]}</span>`).join('');
      ctx.say('Listen.');
      pattern.forEach((id, j) => ctx.after(() => {
        playInstrument(ctx, id);
        scene.children[j].classList.add('cr-hit');
      }, 650 + j * 650));
      g.pause(650 + pattern.length * 650, () => {
        ctx.say('Your turn!');
        scene.firstElementChild.classList.add('cr-cue');
      });
    }
    function next() {
      g.report('seen');
      const count = 2 + Math.floor(round / 2) + Number(ctx.stage >= 4);
      pattern = Array.from({length:count}, () => Math.floor(Math.random() * keys.length));
      if (pattern.every(i => i === pattern[0])) pattern[count - 1] = (pattern[0] + 1) % keys.length;
      listen();
    }
    g.control('Listen again', '🔁', listen);
    next();
  });

  const garden = routine('Grow a Garden', '🌱', [
    ['Seeds','🌰','Plant a little seed.', 'pop'], ['Water','💧','Give the seed some water.', 'water'],
    ['Sunshine','☀️','Give the sprout some sunshine!', 'bell'], ['Basket','🧺','Pick strawberries for your basket!', 'pop']
  ], i => `<div class="cr-garden"><div class="cr-plant${i === 4 ? ' cr-harvest' : ''}">${['','🌰','🌱','🍓🌿🍓','🧺'][i]}</div>
    ${i === 4 ? '<div class="cr-berries">🍓🍓</div>' : '<div class="cr-pot"></div>'}</div>`,
  'You grew strawberries for Mochi!', ctx => ctx.harvest());

  const float = game('Float or Sink', '🌊', g => {
    const { scene, ctx } = g;
    const things = shuffle([['rock','🪨',false], ['ball','⚽',true], ['key','🔑',false], ['apple','🍎',true]]);
    scene.classList.add('cr-water');
    function ask() {
      const [item, art] = things[0];
      scene.innerHTML = `<div class="cr-drop">${art}</div>`;
      g.cue(`Will the ${item} float up or sink down?`);
    }
    [true, false].forEach(up => g.control(up ? 'Float' : 'Sink', up ? '⬆️' : '⬇️', () => {
      const [item, , floats] = things.shift();
      g.report(floats === up ? 'correct' : 'helped');
      ctx.sound('water');
      scene.firstElementChild.classList.add(floats ? 'cr-float' : 'cr-sink');
      ctx.say(`The ${item} ${floats ? 'floats on top!' : 'sinks to the bottom!'}`);
      g.pause(2550, () => things.length ? ask() : g.finish('You explored floating and sinking!'));
    }));
    ask();
  });

  const shadow = game('Shadow Theatre', '🔦', g => {
    const { ctx, scene, row } = g;
    scene.classList.add('cr-theatre');
    const cast = shuffle([['elephant','🐘'], ['duck','🦆'], ['giraffe','🦒'], ['fish','🐟'], ['dog','🐕'], ['snail','🐌']]);
    let round = 0;
    function ask() {
      g.cue('Who made this shadow?');
      const star = cast[round];
      scene.innerHTML = big(star[1]);
      row.replaceChildren();
      const options = shuffle([star, ...shuffle(cast.filter(animal => animal !== star)).slice(0, ctx.stage > 2 ? 3 : 2)]);
      const buttons = options.map(animal => g.control(animal[0], animal[1], () => {
        if (animal !== star) return g.hint(buttons[options.indexOf(star)], `Find the ${star[0]}.`);
        scene.firstElementChild.classList.add('cr-reveal');
        ctx.sound('bell');
        ctx.say(`It’s the ${star[0]}!`);
        g.report('correct');
        g.pause(1500, () => ++round === 4 ? g.finish('Bravo, little shadow detective!') : ask());
      }));
    }
    ask();
  });

  const dance = game('Dance With Mochi', '🪩', g => {
    const { ctx, scene } = g;
    const moves = [['Hop','⬆️'], ['Twirl','🔄'], ['Wiggle','↔️'], ['Bow','⬇️']];
    g.cue('Pick some moves! Tap replay to dance along.');
    concert(g, moves, 1100, (i, replay) => {
      const name = moves[i][0];
      scene.innerHTML = `<div class="cr-${name.toLowerCase()}">${kitten('dance')}</div><div class="cr-notes">♪ ♫ ♪</div>`;
      if (!replay) ctx.say(`${name}!`);
      const pitch = [7,4,2,0][i];
      ctx.note(pitch, 0.25);
      ctx.after(() => ctx.note(pitch + i + 1, 0.28), 270);
    }, 'What a joyful dance!');
  });

  window.creative = [bath, dress, chef, tidy, feelings, doctor, share, paint, lab, orchestra, rhythm, garden, float, shadow, dance];
})();
