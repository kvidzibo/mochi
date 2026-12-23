// Things a child makes and keeps: costumes, living paintings, a friends' orchestra and a photo album.
// Photos are local player recipes, never screenshots or copies of drawings.
(() => {
  'use strict';
  const PHOTOS = 12, FRIENDS = 6;
  const colors = ['#ef6f6c','#ffc24b','#58c3a5','#5ba9e6','#a78be0','#f79ac0'];
  const names = ['Red','Yellow','Green','Blue','Purple','Pink'];
  const ink = '#34515b';
  const svg = body => `<svg aria-hidden="true" viewBox="0 0 100 100" stroke="${ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const icon = {
    done: svg('<path d="M16 52L40 76L86 24" fill="none" stroke="#2e957f" stroke-width="13"/>'),
    play: svg('<path d="M28 15L84 50L28 85Z" fill="#69d5b6"/>'),
    stop: svg('<rect x="22" y="22" width="56" height="56" rx="10" fill="#f87372"/>'),
    paint: svg('<path d="M50 12C22 12 7 32 8 53C9 77 29 89 47 87C59 85 45 72 57 66C70 60 92 70 92 46C92 25 74 12 50 12Z" fill="#fff3d6"/><g stroke-width="3"><circle cx="30" cy="38" r="8" fill="#f87372"/><circle cx="53" cy="28" r="8" fill="#ffc24b"/><circle cx="74" cy="41" r="8" fill="#5ba9e6"/><circle cx="26" cy="61" r="8" fill="#58c3a5"/></g>'),
    dice: svg('<rect x="15" y="15" width="70" height="70" rx="17" fill="#fff"/><g stroke="none"><circle cx="34" cy="34" r="8" fill="#ef6f6c"/><circle cx="66" cy="34" r="8" fill="#ffc24b"/><circle cx="50" cy="50" r="8" fill="#58c3a5"/><circle cx="34" cy="66" r="8" fill="#5ba9e6"/><circle cx="66" cy="66" r="8" fill="#a78be0"/></g>'),
    face: svg('<circle cx="50" cy="50" r="40" fill="#ffd968"/><g fill="#fff"><circle cx="35" cy="42" r="12"/><circle cx="65" cy="42" r="12"/></g><g fill="#34515b" stroke="none"><circle cx="38" cy="44" r="5"/><circle cx="68" cy="44" r="5"/></g><path d="M32 66Q50 82 68 66" fill="none"/>'),
    slow: svg('<path d="M18 63Q22 25 52 26Q79 27 80 63Z" fill="#69c98c"/><path d="M80 55Q96 38 97 56Q96 66 80 65M27 65V79M66 65V79M35 46H65M50 29V62" fill="none"/>'),
    fast: svg('<path d="M46 47Q29 13 41 11Q53 11 58 42Q53 11 66 12Q76 15 70 46Q88 51 86 66Q84 79 66 79H24Q12 69 25 57Q34 49 46 47Z" fill="#fff"/><circle cx="71" cy="59" r="3" fill="#34515b"/>'),
    album: svg('<rect x="15" y="11" width="70" height="78" rx="9" fill="#f79ac0"/><rect x="30" y="25" width="43" height="43" rx="4" fill="#fff"/><path d="M34 63L46 44L54 54L61 46L69 63Z" fill="#69c98c" stroke-width="3"/><path d="M8 31H21M8 50H21M8 69H21" fill="none"/>'),
    shutter: svg('<path d="M10 31H28L36 18H64L72 31H90V81H10Z" fill="#f87372"/><circle cx="50" cy="55" r="20" fill="#fff"/><circle cx="50" cy="55" r="11" fill="#5ba9e6"/>'),
    clear: svg('<rect x="13" y="31" width="74" height="46" rx="14" fill="#ffd968"/><path d="M13 58H87V65Q87 77 74 77H26Q13 77 13 65Z" fill="#58c3a5"/><g stroke="none" fill="#dba534"><circle cx="35" cy="44" r="4"/><circle cx="62" cy="47" r="5"/></g>'),
    bin: svg('<path d="M23 32H77L71 88H29Z" fill="#fff3d6"/><path d="M14 27H86M38 27V15H62V27M42 45V73M58 45V73" fill="none"/>'),
    undo: svg('<path d="M44 16L12 44L44 72V56Q74 54 88 76Q88 32 44 30Z" fill="#ffc24b"/>'),
    edit: svg('<path d="M20 65L66 17L84 35L37 81L14 87Z" fill="#ffc24b"/><path d="M56 27L74 45M20 65L37 81" fill="none"/>'),
    more: svg('<path d="M36 20L67 50L36 80" fill="none" stroke-width="12"/>'),
    none: svg('<path d="M20 33Q50 48 80 33L85 52Q50 70 15 52ZM62 57L78 54L82 86H62Z" fill="#dfe7e4"/><path d="M14 86L86 14" stroke="#ef6f6c" stroke-width="9"/>'),
    hanger: svg('<path d="M41 24C41 10 61 9 62 23Q62 29 54 34Q50 36 50 42" fill="none"/><path d="M50 42L11 68Q4 76 17 78H83Q96 76 89 68Z" fill="#ffc46b"/><path d="M51 57L56 65L65 66L59 72L60 81L51 77L43 81L44 72L37 66L47 65Z" fill="#ffed9a" stroke="#b4794e" stroke-width="3"/>')
  };
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const inside = (n, size) => Number.isInteger(n) && n >= 0 && n < size;
  const still = () => !memory.profile().motion || matchMedia('(prefers-reduced-motion: reduce)').matches;
  function add(parent, cls, html = '', tag = 'div') {
    const el = document.createElement(tag);
    el.className = cls; el.innerHTML = html;
    parent.append(el);
    return el;
  }
  function button(parent, cls, label, html, tap) {
    const el = add(parent, cls, html, 'button');
    el.type = 'button'; el.setAttribute('aria-label', label); el.onclick = tap;
    return el;
  }
  function replay(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function layout(ctx, kind) {
    ctx.root.className = 'ks ' + kind;
    ctx.root.replaceChildren();
    return ['ks-side','ks-stage','ks-side'].map(cls => add(ctx.root, cls));
  }
  // Apply a change to the player, undoing it when the device cannot store it.
  function keep(ctx, key, value) {
    const p = memory.profile(), before = p[key];
    p[key] = value;
    if (memory.save()) return true;
    p[key] = before;
    ctx.say('I can’t keep it right now, but we can still play!');
    return false;
  }

  // ---- Dressing up ----
  const costumes = [['bee','Buzz, buzz!'],['moon wizard','A little moon magic!'],['sea explorer','Ready for a splash!'],['flower','I’m in bloom!']];
  const outfits = ['scarf','bow','hat','crown', ...costumes.map(([name]) => name)];
  function dressUp(ctx) {
    const p = memory.profile(), [left, stage, right] = layout(ctx, 'ks-shop ks-dress');
    let outfit = p.outfit;
    const model = button(stage, 'ks-model', 'Mochi', '', () => { ctx.sound('purr'); draw('love'); });
    const row = add(stage, 'ks-row');
    const choices = costumes.map(([name, line], i) => {
      const b = button(i < 2 ? left : right, 'ks-costume', name, pet('happy', name, {}), () => wear(name, line));
      b.style.setProperty('--cloth', ['#ffdf85','#ded0fa','#b7eceb','#ffcbe2'][i]);
      return b;
    });
    button(row, '', 'Surprise costume', icon.dice, () => wear(...pick(costumes.filter(([name]) => name !== outfit))));
    button(row, '', 'Take costume off', icon.none, () => wear('', 'Just me!'));
    button(row, 'ks-done', 'Wear it in my room', icon.done, () => ctx.home('Let’s play!'));
    function wear(name, line) {
      outfit = name;
      ctx.sound('pop'); ctx.say(line); draw(name ? 'proud' : 'happy');
      keep(ctx, 'outfit', outfit);
    }
    function draw(mood) {
      model.innerHTML = pet(mood, outfit, p);
      choices.forEach((b, i) => b.setAttribute('aria-pressed', costumes[i][0] === outfit));
    }
    draw('happy'); ctx.say('What shall I dress up as?');
  }

  const patterns = [
    ['Stripes', c => `<path d="M-10 10L10 -10M0 40L40 0M30 50L50 30" stroke="${c}" stroke-width="13"/>`],
    ['Dots', c => `<g fill="${c}"><circle cx="10" cy="10" r="7"/><circle cx="30" cy="30" r="7"/></g>`],
    ['Hearts', c => `<path d="M20 34C-7 15 12 0 20 13C28 0 47 15 20 34Z" fill="${c}"/>`],
    ['Stars', c => `<path d="M20 3L25 14L37 15L28 23L31 35L20 29L9 35L12 23L3 15L15 14Z" fill="${c}"/>`],
    ['Zigzags', c => `<path d="M-5 15L10 5L30 25L45 10M-5 35L10 25L30 45L45 30" stroke="${c}" stroke-width="7" fill="none"/>`],
    ['Checks', c => `<path d="M0 0H20V20H0ZM20 20H40V40H20Z" fill="${c}"/>`]
  ];
  let serial = 0;
  const fabric = (id, s) => `<pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse" stroke="none">
    <rect width="40" height="40" fill="${colors[s.color]}"/>${patterns[s.pattern][1](colors[s.accent])}</pattern>`;
  const validScarf = s => !!s && inside(s.color, 6) && inside(s.accent, 6) && inside(s.pattern, 6);
  // Drawn in Mochi's own 400x400 space. It belongs directly before <g class="mochi-head">, so the chin overlaps it.
  window.scarfArt = profile => {
    const s = profile?.scarf;
    if (!validScarf(s) || !s.worn) return '';
    const id = `ks-scarf${++serial}`, fill = `url(#${id})`;
    return `<svg class="ks-scarf" aria-hidden="true" x="0" y="0" width="400" height="400" viewBox="0 0 400 400" stroke="#744333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <defs>${fabric(id, s)}</defs>
      <path d="M241 270Q292 284 297 351L249 361Q256 307 220 283Z" fill="${fill}"/>
      <path d="M253 361l2 12M266 359l2 12M280 356l3 12M293 353l3 11" stroke="${colors[s.accent]}" stroke-width="6"/>
      <path d="M116 236Q200 260 284 236Q309 277 269 293Q200 319 131 293Q91 277 116 236Z" fill="${fill}"/>
      <path d="M128 285Q200 309 272 285" stroke="#fff" stroke-opacity=".45" fill="none"/>
      <rect x="222" y="268" width="40" height="42" rx="15" transform="rotate(-14 242 289)" fill="${fill}"/></svg>`;
  };


  function scarfShop(ctx) {
    const p = memory.profile(), [left, stage, right] = layout(ctx, 'ks-shop');
    let s = validScarf(p.scarf) ? {...p.scarf} : {color:3, pattern:3, accent:1, worn:false};
    const model = button(stage, 'ks-model', 'Mochi', '', () => { ctx.sound('purr'); draw('love'); });
    const row = add(stage, 'ks-row');
    const change = (part, line) => {
      s = {...s, worn:true, ...part};
      if (s.accent === s.color) s.accent = (s.color + 1) % 6;
      ctx.sound('pop'); ctx.say(line); draw(pick(['love','laugh','proud']));
      keep(ctx, 'scarf', s);
    };
    const cloth = colors.map((c, i) => {
      const b = button(left, 'ks-color', `${names[i]} scarf`, '', () => change({color:i}, `${names[i]}!`));
      b.style.setProperty('--c', c);
      return b;
    });
    const prints = patterns.map(([name], i) => button(right, 'ks-print', name, '', () => change({pattern:i}, `${name}!`)));
    const trim = button(row, 'ks-color', 'Change pattern color', '', () => {
      let accent = (s.accent + 1) % 6;
      if (accent === s.color) accent = (accent + 1) % 6;
      change({accent}, `${names[accent]} ${patterns[s.pattern][0].toLowerCase()}!`);
    });
    button(row, '', 'Surprise scarf', icon.dice, () => {
      const color = Math.floor(Math.random() * 6);
      change({color, pattern:Math.floor(Math.random() * 6), accent:(color + 1 + Math.floor(Math.random() * 5)) % 6}, 'Ta-da! A surprise scarf!');
    });
    button(row, '', 'Take scarf off', icon.none, () => {
      const before = p.outfit;
      if (before === 'scarf') p.outfit = '';
      s = {...s, worn:false}; draw('happy'); ctx.sound('boing'); ctx.say('Scarf off!');
      if (!keep(ctx, 'scarf', s)) p.outfit = before;
    });
    button(row, 'ks-done', 'Done', icon.done, () => ctx.finish(s.worn ? 'I love the scarf you made!' : 'Come make a scarf again soon!'));
    function draw(mood) {
      model.innerHTML = pet(mood, p.outfit === 'scarf' ? '' : p.outfit, {scarf:s});
      cloth.forEach((b, i) => b.setAttribute('aria-pressed', i === s.color));
      trim.style.setProperty('--c', colors[s.accent]);
      prints.forEach((b, i) => {
        const id = `ks-print${++serial}`;
        b.innerHTML = `<svg aria-hidden="true" viewBox="0 0 80 80"><defs>${fabric(id, {...s, pattern:i})}</defs><rect width="80" height="80" rx="14" fill="url(#${id})"/></svg>`;
        b.setAttribute('aria-pressed', i === s.pattern);
      });
    }
    draw('happy');
    ctx.say('Let’s make a scarf for me!');
  }

  // ---- Paintings that move ----
  const moves = [['Dance','music note','Dance, dance, dance!','bell'],['Fly','kite','Up, up and away!','bird'],
    ['Swim','fish','Splish, splash, swim!','water'],['Hop','frog','Hop, hop, hop!','boing']];
  const SLICES = 12;
  const image = src => new Promise((done, fail) => {
    const img = new Image();
    img.onload = () => done(img); img.onerror = fail; img.src = src;
  });
  const sample = name => 'data:image/svg+xml,' + encodeURIComponent(toyArt(name).replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"'));
  // Cut the painting out of its white paper: only paper connected to the edge disappears.
  function cutOut(img) {
    const w = 300, h = Math.max(1, Math.min(300, Math.round(w * img.height / img.width)));
    const paper = Object.assign(document.createElement('canvas'), {width:w, height:h});
    const g = paper.getContext('2d', {willReadFrequently:true});
    g.drawImage(img, 0, 0, w, h);
    const data = g.getImageData(0, 0, w, h), px = data.data, seen = new Uint8Array(w * h), todo = [];
    const visit = (x, y) => {
      const i = y * w + x;
      if (x < 0 || y < 0 || x >= w || y >= h || seen[i]) return;
      if (px[i*4+3] > 20 && Math.min(px[i*4], px[i*4+1], px[i*4+2]) < 232) return;
      seen[i] = 1; todo.push(i);
    };
    for (let x = 0; x < w; x++) { visit(x, 0); visit(x, h - 1); }
    for (let y = 0; y < h; y++) { visit(0, y); visit(w - 1, y); }
    while (todo.length) {
      const i = todo.pop(), x = i % w, y = (i - x) / w;
      visit(x + 1, y); visit(x - 1, y); visit(x, y + 1); visit(x, y - 1);
    }
    let x0 = w, y0 = h, x1 = 0, y1 = 0;
    seen.forEach((gone, i) => {
      if (gone) { px[i*4+3] = 0; return; }
      const x = i % w, y = (i - x) / w;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    });
    if (x1 - x0 < 4 || y1 - y0 < 4) return {paper, x:0, y:0, w, h};  // Nearly blank: let the whole page play.
    g.putImageData(data, 0, 0);
    return {paper, x:x0, y:y0, w:x1 - x0 + 1, h:y1 - y0 + 1};
  }
  function alive(ctx) {
    const [left, stage, right] = layout(ctx, 'ks-alive');
    const own = (memory.profile().pictures || []).filter(src => typeof src === 'string' && src.startsWith('data:image/')).slice(0, 6);
    const sources = own.length ? own : ['butterfly','fish','rocket'].map(sample);
    let move = 0, face = true, loading = 0;
    add(stage, 'ks-props', '<i></i><i></i><i></i><i></i><i></i>');
    const fan = add(stage, 'ks-fan', pet('happy', memory.profile().outfit, memory.profile()));
    const live = button(stage, 'ks-live', 'Tickle the painting', '', () => {
      replay(live, 'ks-tickle'); ctx.sound(pick(['boing','pop','bell'])); ctx.say(pick(['Hee hee!','That tickles!','Wheee!']));
    });
    const body = add(live, 'ks-body'), slices = add(body, 'ks-slices');
    const eyes = add(body, 'ks-eyes', '<i></i><i></i><b></b>'), feet = add(body, 'ks-feet', '<i></i><i></i>');
    function go(x, y) { live.style.left = `${x}%`; live.style.top = `${y}%`; }
    function wander() {
      if (!still()) go(25 + Math.random() * 50, move === 1 ? 28 + Math.random() * 25 : move === 2 ? 32 + Math.random() * 35 : 60);
      ctx.after(wander, 3600);
    }
    stage.onclick = e => {
      if (e.target.closest('button')) return;
      const box = stage.getBoundingClientRect();
      go(Math.max(18, Math.min(82, (e.clientX - box.x) / box.width * 100)), Math.max(28, Math.min(68, (e.clientY - box.y) / box.height * 100)));
      ctx.sound('pop');
    };
    async function choose(i) {
      const turn = ++loading;
      thumbs.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
      try {
        const cut = cutOut(await image(sources[i]));
        if (turn !== loading || !live.isConnected) return;
        const scale = Math.min(52 / cut.w, 32 / cut.h);
        slices.style.width = `${cut.w * scale}vh`; slices.style.height = `${cut.h * scale}vh`;
        slices.replaceChildren(...Array.from({length:SLICES}, (_, n) => {
          const strip = Object.assign(document.createElement('canvas'), {width:Math.ceil(cut.w / SLICES) + 1, height:cut.h});
          strip.getContext('2d').drawImage(cut.paper, cut.x + n * cut.w / SLICES, cut.y, strip.width, cut.h, 0, 0, strip.width, cut.h);
          strip.style.setProperty('--n', n);
          return strip;
        }));
        replay(live, 'ks-tickle');
      } catch (_) { if (turn === loading && live.isConnected) ctx.say('This picture is resting. Try another!'); }
    }
    const thumbs = sources.map((src, i) => {
      const b = button(left, 'ks-thumb', own.length ? `My picture ${i + 1}` : ['Butterfly','Fish','Rocket'][i], '<img alt="">', () => {
        ctx.sound('yay'); ctx.say('It’s alive!'); choose(i);
      });
      b.firstChild.src = src;
      return b;
    });
    if (own.length < 6) button(left, '', 'Paint a picture', icon.paint, () => {
      loading++; ctx.root.className = ''; ctx.root.replaceChildren(); studioGame.play(ctx);
    });
    const steps = moves.map(([name, toy, line, effect], i) => button(right, '', name, toyArt(toy, '🎵'), () => { setMove(i); ctx.sound(effect); ctx.say(line); }));
    const faceButton = button(right, '', 'Face and feet', icon.face, () => { face = !face; ctx.sound('pop'); setMove(move); });
    button(right, 'ks-done', 'Done', icon.done, () => ctx.finish('Your picture came to life!'));
    function setMove(i) {
      move = i;
      stage.dataset.move = moves[i][0].toLowerCase();
      steps.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
      faceButton.setAttribute('aria-pressed', face);
      eyes.hidden = feet.hidden = !face;
      fan.innerHTML = pet(['dance','surprised','happy','laugh'][i], memory.profile().outfit, memory.profile());
      go(50, [60,36,48,60][i]);
    }
    ctx.cleanup(() => { loading++; });
    setMove(0); choose(0); ctx.after(wander, 3600);
    ctx.say(own.length ? 'Look! Your picture is alive!' : 'Pick a picture and make it move!');
  }

  // ---- Orchestra ----
  const scale = [0,2,4,5,7,9];
  const drums = ['drum','bell','shaker','water','bassDrum','yay'], choir = ['cat','duck','dog','cow','sheep','chick'];
  const twinkle = [0,0,3,3,4,4,3,2,2,1,1,0].map(k => [0,k]);
  const players = [
    ['Pip','piano', (ctx, [i,k]) => i ? ctx.sound([drums, choir][i-1][k]) : ctx.note(7 + scale[k], .45)],
    ['Bruno','drum', (ctx, _, beat) => ctx.sound(beat % 2 ? 'shaker' : 'bassDrum')],
    ['Dodo','flute', (ctx, [,k], beat) => beat % 2 && ctx.note(14 + scale[k], .3)],
    ['Luna','violin', (ctx, [,k], beat) => beat % 2 === 0 && ctx.note(scale[k], .9)]
  ];
  function orchestra(ctx) {
    const [left, stage, right] = layout(ctx, 'ks-band');
    left.remove();
    const p = memory.profile();
    const saved = (Array.isArray(p.melody) ? p.melody : []).filter(e => Array.isArray(e) && inside(e[0], 3) && inside(e[1], 6)).slice(-16);
    const tune = saved.length ? saved : twinkle;
    const awake = players.map(() => true);
    let run = 0, playing = false, slow = false;
    const tape = add(stage, 'ks-tape', tune.map(([,k]) => `<i style="--c:${colors[k]}"></i>`).join(''));
    const seats = add(stage, 'ks-seats');
    const chairs = players.map(([name], i) => button(seats, 'ks-seat', name, '', () => {
      awake[i] = !awake[i];
      seat(i); ctx.sound(awake[i] ? 'bell' : 'purr');
      if (!playing) ctx.say(awake[i] ? `${name} will play!` : `Shh. ${name} is napping.`);
    }));
    const mochi = button(seats, 'ks-seat ks-leader', 'Start the orchestra', '', toggle);
    chairs[1].after(mochi);
    const playButton = button(right, 'ks-main', 'Play', icon.play, toggle);
    const pace = button(right, '', 'Slow', icon.fast, () => {
      slow = !slow; pace.innerHTML = slow ? icon.slow : icon.fast;
      pace.setAttribute('aria-label', slow ? 'Fast' : 'Slow');
      ctx.sound('pop'); if (!playing) ctx.say(slow ? 'Slow like a turtle!' : 'Fast like a bunny!');
    });
    button(right, '', 'Make my own song', toyArt('music note'), () => {
      halt(); ctx.root.className = ''; ctx.root.replaceChildren(); concertGame.play(ctx);
    });
    button(right, 'ks-done', 'Done', icon.done, () => { halt(); ctx.finish('Bravo! What a big orchestra!'); });
    function seat(i) {
      const [name, instrument] = players[i];
      chairs[i].innerHTML = `<span class="ks-player">${pal(name, playing && awake[i], awake[i] ? 'happy' : 'sleepy')}</span><span class="ks-instrument">${awake[i] ? toyArt(instrument) : '💤'}</span>`;
      chairs[i].setAttribute('aria-pressed', awake[i]);
    }
    function refresh() {
      players.forEach((_, i) => seat(i));
      mochi.innerHTML = `<span class="ks-player">${pet(playing ? 'dance' : 'happy', p.outfit, p)}</span>`;
      for (const b of [mochi, playButton]) b.setAttribute('aria-label', playing ? 'Stop the orchestra' : 'Start the orchestra');
      playButton.innerHTML = playing ? icon.stop : icon.play;
      stage.classList.toggle('ks-playing', playing);
    }
    function clearBeat() { stage.querySelectorAll('.ks-now').forEach(el => el.classList.remove('ks-now')); }
    function halt() { run++; playing = false; clearBeat(); }
    function toggle() {
      if (playing) { halt(); refresh(); return; }
      if (!awake.includes(true)) { ctx.say('Everyone is asleep! Tap a friend.'); return; }
      const id = ++run;
      playing = true; refresh(); sounds.stop();
      ctx.after(() => beat(id, 0), 250);
    }
    function beat(id, n) {
      if (id !== run) return;
      clearBeat();
      if (n === tune.length * 2) {
        halt(); refresh(); ctx.sound('yay'); ctx.say('Hooray for the orchestra!');
        return;
      }
      const at = n % tune.length;
      tape.children[at].classList.add('ks-now');
      players.forEach(([, , perform], i) => {
        if (awake[i] && perform(ctx, tune[at], n) !== false) chairs[i].classList.add('ks-now');
      });
      ctx.after(() => beat(id, n + 1), slow ? 620 : 380);
    }
    ctx.cleanup(halt);
    refresh();
    ctx.say(saved.length ? 'My friends can play your song!' : 'Tap play to hear the orchestra!');
  }

  // ---- Camera and scrapbook ----
  const moods = ['happy','laugh','love','wave','silly','surprised','sleepy','proud','dance','calm','sick','sneeze','curious','scared','sad','hungry'];
  const weather = ['sun','sun','rain','snow'];
  const rolling = ['ball','train','toy car','sled','frisbee'];
  const slots = [[17,94],[83,94],[33,74],[67,74],[12,68],[88,68],[50,64]];
  const allowedPlaces = p => window.places.filter(place => !(p.places || []).includes(place.id));
  const palNames = p => [...new Set([...allowedPlaces(p).map(place => place.friend), ...(p.littlePet ? ['Dragon'] : [])])];
  const toyOf = (p, name) => allowedPlaces(p).flatMap(place => place.items).find(item => item.name === name);
  const percent = n => Number.isFinite(n) && n >= 0 && n <= 100;
  const gestures = {
    fetch:['wave','boing','Let’s roll it back!'], peekaboo:['laugh','pop','Peekaboo!'],
    gift:['love','hug','A present for you!'], remember:['love','bell','Just like before!'],
    invite:['wave','bell','Come and play!'],
    seek:['curious','pop','What’s over there?'], surprise:['surprised','pop','Surprise!'],
    roam:['curious','boing','Off we go!'], kiss:['love','hug','A little kiss!'], cuddle:['love','hug','Snuggle time!'],
    tumble:['silly','boing','Tumble and roll!'], 'tail chase':['silly','boing','Round and round!'],
    flop:['proud','boing','Plop!'], nap:['sleepy','purr','Shh…'], sneeze:['sneeze','pop','Ah-choo!'],
    dance:['dance','bell','Let’s dance!'], wave:['wave','bell','Hello again!']
  };
  const shots = p => Array.isArray(p.scrapbook) ? p.scrapbook : [];
  const bedStyle = b => b && typeof b === 'object' ? {
    flip:b.flip === true, ...Object.fromEntries(['wall','rug','quilt'].filter(k => inside(b[k], 4)).map(k => [k,b[k]]))
  } : undefined;
  // Old photos use 4 entries per actor; live shots also include its size relative to screen height.
  function clean(shot, p) {
    if (!shot || !allowedPlaces(p).some(place => place.id === shot.place) || !Array.isArray(shot.items)) return null;
    const toys = new Set(allowedPlaces(p).flatMap(place => place.items.map(item => item.name))), pals = palNames(p);
    const items = shot.items.filter(e => Array.isArray(e) && percent(e[2]) && percent(e[3]) &&
      (e[0] === 'mochi' ? moods.includes(e[1]) : e[0] === 'pal' ? pals.includes(e[1]) :
        e[0] === 'toy' ? toys.has(e[1]) : e[0] === 'doodle' && e[1] === 'Drawing friend'));
    return {place:shot.place, weather:inside(shot.weather, 4) ? shot.weather : 0, outfit:outfits.includes(shot.outfit) ? shot.outfit : '',
      scarf:validScarf(shot.scarf) ? {color:shot.scarf.color, accent:shot.scarf.accent, pattern:shot.scarf.pattern, worn:!!shot.scarf.worn} : null,
      doodle:items.some(e=>e[0] === 'doodle') ? shot.doodle || doodleIdentity(p) : undefined,
      furniture:Array.isArray(shot.furniture) ? shot.furniture.slice(0,6) : undefined,
      bedroom:shot.place === 'bedroom' ? bedStyle(shot.bedroom) : undefined,
      play:typeof shot.play === 'string' && Object.hasOwn(gestures, shot.play) ? shot.play : undefined,
      items:items.slice(0, FRIENDS + 3).map(e => percent(e[4]) && e[4] >= 8 ? e.slice(0, 5) : e.slice(0, 4))};
  }
  function actorArt([kind, name], shot, joy, p = memory.profile()) {
    if (kind === 'mochi') return pet(name, shot.outfit, shot);
    if (kind === 'pal') return name === 'Dragon' ? dragonArt(p) : pal(name, joy);
    if (kind === 'doodle') return doodleFriend(p,shot.doodle);
    return toyArt(name, toyOf(p, name)?.icon);
  }
  function setPlace(el, item) {
    el.style.left = `${item[2]}%`; el.style.top = `${item[3]}%`; el.style.zIndex = Math.round(item[3]);
    if (item[4]) el.style.setProperty('--actor-size', `${item[4]}cqh`);
  }
  function photo(parent, shot, tap) {
    const view = add(parent, 'ks-photo', `<div class="ks-scenery">${scenery(shot.place, shot.weather === 1, weather[shot.weather], shot.bedroom)}</div>`);
    if (shot.furniture) roomFurniture.furnish(view,{room:shot.place,bedroom:shot.bedroom},shot.furniture);
    const actors = shot.items.map(item => {
      const cls = `ks-actor ks-${item[0]}`, art = actorArt(item, shot);
      if (!art) return null;
      const el = tap ? button(view, cls, item[0] === 'mochi' ? 'Mochi' : item[1], art, () => tap(item, el)) : add(view, cls, art);
      setPlace(el, item);
      return el;
    });
    return {view, actors};
  }

  const live = new WeakMap();
  function roomRecipe({screen}, p) {
    const hero = screen.querySelector('#mochi');
    if (!hero || !allowedPlaces(p).some(place => place.id === p.room)) return null;
    const box = screen.getBoundingClientRect();
    if (!box.width || !box.height) return null;
    const pct = n => Math.max(0, Math.min(100, Math.round(n * 100)));
    const placeAt = (el, kind, name) => {
      const r = el.getBoundingClientRect();
      return [kind, name, pct((r.left + r.width / 2 - box.left) / box.width), pct((r.bottom - box.top) / box.height), pct(r.height / box.height)];
    };
    const mood = [hero.dataset.mood, hero.firstElementChild?.dataset.expression].find(m => moods.includes(m)) || 'happy';
    const items = [placeAt(hero, 'mochi', mood)];
    const buddy = screen.querySelector('.sidekick');
    if (buddy) items.push(placeAt(buddy, 'pal', p.companion || 'Dragon'));
    const local = allowedPlaces(p).find(place => place.id === p.room).friend;
    const visitor = screen.querySelector('.visitor') || [...screen.querySelectorAll('.toy:not([data-item])')].find(el => el.getAttribute('aria-label') === local);
    if (visitor) items.push(placeAt(visitor.querySelector('.peek') || visitor, 'pal', local));
    const drawing = screen.querySelector('.room-drawing');
    if (drawing) items.push(placeAt(drawing,'doodle','Drawing friend'));
    const present = screen.querySelector('.living-invite[data-item]');
    if (present) items.push(placeAt(present,'toy',present.dataset.item));
    const toys = [...screen.querySelectorAll('.toy[data-item]')];
    if (hero.dataset.play === 'fetch') {
      const prop = screen.querySelector('.living-carry') || screen.querySelector('.living-invite');
      const kind = toys.find(el => rolling.includes(el.dataset.item))?.dataset.item || 'ball';
      if (prop) items.push(placeAt(prop, 'toy', kind));
    }
    for (const el of toys) items.push(placeAt(el, 'toy', el.dataset.item));
    return clean({place:p.room, weather:p.weather, outfit:p.outfit, scarf:p.scarf, bedroom:p.bedroom,
      furniture:roomFurniture.layout(p), play:hero.dataset.play, items}, p);
  }
  function liveState(ctx) {
    if (live.has(ctx.screen)) return live.get(ctx.screen);
    const state = {player:memory.profile(), frame:null, stop:null, staged:null, celebrated:false};
    live.set(ctx.screen, state);
    ctx.cleanup(() => { state.stop?.(); state.frame?.remove(); live.delete(ctx.screen); });
    return state;
  }
  window.snapMoment = ctx => {
    const state = liveState(ctx), p = memory.profile();
    const shot = state.player === p && (state.staged || roomRecipe(ctx, p));
    state.staged = null;
    if (ctx.busy?.() || !shot || shot.place !== p.room || p.places?.includes(p.room)) return;
    const list = shots(p);
    if (list.length >= PHOTOS) {
      ctx.activity({play:board => camera(board, 'Your album is full! Put one photo in the bin.')}, ctx.playroom);
      return;
    }
    if (!keep(ctx, 'scrapbook', [shot, ...list])) return;
    state.stop?.(); state.frame?.remove();
    state.frame = add(ctx.screen, 'ks-print-out ks-live-print');
    photo(state.frame, shot);
    const cheer = !state.celebrated && Math.random() < .25;
    if (cheer) { state.celebrated = true; confetti(state.frame); }
    ctx.sound(cheer ? 'yay' : 'bell'); ctx.say(cheer ? 'Hooray! A new memory!' : 'Click! It’s in your album!');
    state.stop = ctx.after(() => { state.frame?.remove(); state.frame = null; }, 1500);
  };
  // The room's pointer handlers reset independent play. Sample before those handlers, save only on click.
  window.snapMoment.prepare = (ctx, control) => {
    const state = liveState(ctx);
    let expire, pointer;
    function stage(event) {
      if (!control.contains(event.target) || state.player !== memory.profile() || (event.type === 'pointerdown' && !event.isPrimary)) return;
      expire?.();
      state.staged = roomRecipe(ctx, state.player);
      pointer = event.pointerId;
    }
    function keyboard(event) { if (!event.detail) stage(event); }
    function release(event) {
      if (event.pointerId !== pointer) return;
      pointer = null;
      if (event.type === 'pointercancel') state.staged = null;
      else expire = ctx.after(() => { state.staged = null; }, 550);
    }
    window.addEventListener('pointerdown', stage, true);
    window.addEventListener('click', keyboard, true);
    window.addEventListener('pointerup', release, true);
    window.addEventListener('pointercancel', release, true);
    ctx.cleanup(() => {
      expire?.();
      window.removeEventListener('pointerdown', stage, true);
      window.removeEventListener('click', keyboard, true);
      window.removeEventListener('pointerup', release, true);
      window.removeEventListener('pointercancel', release, true);
    });
  };

  function confetti(parent) {
    const fringe = add(parent, 'ks-confetti', Array.from({length:12}, (_, i) => `<i style="--x:${8 + (i * 31) % 85}%;--y:${7 + (i * 19) % 67}%;--c:${colors[i % 6]};--tilt:${i * 29}deg"></i>`).join(''));
    fringe.setAttribute('aria-hidden', 'true');
    return fringe;
  }
  // ---- Room encores ----
  const instruments = ['drum','bell','piano','guitar','violin','trumpet','flute','maracas','xylophone'];
  const encoreGames = {
    fetch: {labels:['Roll the toy','Roll it back'], mood:'wave', effect:'boing', material:'rubber'},
    peekaboo: {labels:['Peek behind the coral curtain','Peek behind the mint curtain'], mood:'laugh', effect:'pop', material:'paper'},
    gift: {labels:['Open the coral present','Open the mint present'], mood:'love', effect:'bell', material:'paper'},
    dance: {labels:['Play the first instrument','Play the second instrument'], mood:'dance', effect:'bell', material:'wood'},
    parade: {labels:['Send out the coral float','Send out the mint float'], mood:'proud', effect:'bell', material:'wood'},
    nap: {labels:['Rock the little moon','Rock the little star'], mood:'calm', effect:'purr', material:'soft'}
  };
  function encoreScenes(p, room, buddy) {
    const favourites = shots(p).slice(0, PHOTOS).filter(raw => raw?.favourite === true && raw.place === room)
      .map(raw => clean(raw, p)).filter(shot => shot?.items.some(item => item[0] !== 'doodle' || actorArt(item, shot, false, p)));
    if (favourites.length) return favourites;
    const name = p.companion || 'Dragon';
    const shared = buddy && palNames(p).includes(name) && Object.hasOwn(p.sharedMoments || {}, name) && p.sharedMoments[name];
    if (shared?.room !== room || !['fetch','peekaboo','gift'].includes(shared.kind)) return [];
    const item = shared.kind === 'fetch' ? 'ball' : shared.kind === 'gift' && ['star','tulip','shell'].includes(shared.item) ? shared.item : '';
    const scene = clean({place:room, play:shared.kind, items:[['pal',name,68,65], ...(item ? [['toy',item,33,65]] : [])]}, p);
    return scene ? [scene] : [];
  }
  // Find two real gaps. Use screen-relative coordinates, including the actual (possibly flipped)
  // scenery buttons, dock, companions and caption. Never shrink below a touch-sized hit area.
  function encoreSpots(screen) {
    const view = screen.getBoundingClientRect(), w = view.width, h = view.height;
    const blocked = [...screen.querySelectorAll('button,[role="button"]')].flatMap(el => {
      const r = el.getBoundingClientRect();
      return r.width && r.height ? [[r.left-view.left,r.top-view.top,r.right-view.left,r.bottom-view.top]] : [];
    });
    for (const size of [...new Set([.166,.144,.124].map(scale => Math.max(48, Math.min(94, Math.round(h*scale)))))]) {
      const clear = ([x,y]) => !blocked.some(([l,t,r,b]) => x+size/2+7 > l && x-size/2-7 < r && y+size/2+7 > t && y-size/2-7 < b);
      const points = [];
      for (let y = Math.max(h*.28, size/2+9); y <= Math.min(h*.79, h-size/2-9); y += 10) {
        for (let x = Math.max(w*.12, size/2+9); x <= Math.min(w*.88, w-size/2-9); x += 12) {
          if (clear([x,y])) points.push([x,y]);
        }
      }
      let best, score = Infinity;
      for (const a of points) for (const b of points) {
        const dx = b[0]-a[0], dy = Math.abs(a[1]-b[1]);
        if (dx < Math.max(size+12,.16*w) || dy > h*.27) continue;
        const cost = Math.abs(dx-w*.42)*.42 + dy*.95 + Math.abs((a[0]+b[0])-w)*.4 +
          Math.abs(a[1]-h*.55)*.8 + Math.abs(b[1]-h*.55)*.8;
        if (cost < score) { best = [a,b]; score = cost; }
      }
      if (best) return {size, points:best};
    }
    return null;
  }
  const pennant = '<svg aria-hidden="true" viewBox="0 0 100 100"><path d="M22 48Q50 72 78 48" fill="none" stroke="#7a5246" stroke-width="3"/><path d="m24 50 16 8-12 12z" fill="#f27569"/><path d="m41 59 18 0-9 15z" fill="#ffd365"/><path d="m60 58 16-8-4 20z" fill="#63c3ae"/></svg>';

  const curtain = svg('<path d="M11 24H89V86H11Z" fill="#714c48"/><path d="M9 20H51V70Q37 80 10 77Q24 48 9 20ZM91 20H49V70Q63 80 90 77Q76 48 91 20Z" fill="var(--fabric)"/><path d="M14 21H86M43 24Q38 49 31 57M57 24Q62 49 69 57" fill="none" stroke="var(--spot)"/><path d="M8 16H92M10 88H90" stroke="#aa764d" stroke-width="8"/><path d="M38 78Q42 72 46 78M54 78Q58 72 62 78" stroke="#fff4cf" fill="none" stroke-width="3"/>');
  const present = svg('<path d="M50 35Q19 34 25 19Q32 4 50 35Q68 4 75 19Q81 34 50 35Z" fill="#ffc75c"/><rect x="19" y="44" width="62" height="43" rx="6" fill="var(--fabric)"/><rect x="12" y="33" width="76" height="19" rx="6" fill="var(--fabric)"/><path d="M45 34H55V86H45Z" fill="#ffe297" stroke="none"/><path d="M24 42H37M22 59V71" stroke="var(--spot)" stroke-width="4"/>');

  window.roomEncore = function roomEncore({screen,hero,buddy,button,after,cleanup,sound,busy}) {
    const player = memory.profile(), room = player.room;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let scene, turn = 0, disposed = false;
    const canPlay = () => !disposed && screen.isConnected && screen.classList.contains('room') && !document.hidden &&
      memory.profile() === player && player.room === room && !player.places?.includes(room) && !busy?.();
    function stop(restoreFocus = false) {
      if (!scene) return;
      const s = scene;
      scene = null;
      s.expire?.();
      for (const animation of s.animations.values()) animation.cancel();
      const focused = s.root.contains(document.activeElement);
      s.root.remove();
      if (s.pose && hero.firstElementChild === s.pose) {
        hero.replaceChildren(...s.original);
        for (const key of ['play','mood']) {
          if (s.dataset[key] == null) delete hero.dataset[key]; else hero.dataset[key] = s.dataset[key];
        }
      }
      if (restoreFocus && focused && screen.contains(hero)) hero.focus({preventScroll:true});
    }
    function expire(s, ms) {
      s.expire?.();
      s.expire = after(() => { if (scene === s) s.fingers.size ? expire(s, 280) : stop(true); }, ms);
    }
    function move(s, node, frames, duration, delay = 0) {
      if (!node || !player.motion || motion.matches) return;
      s.animations.get(node)?.cancel();
      const animation = node.animate(frames, {duration, delay, easing:'ease-in-out', fill:'backwards'});
      s.animations.set(node, animation);
      animation.onfinish = () => { if (s.animations.get(node) === animation) s.animations.delete(node); };
    }
    const hop = [{transform:'none'},{transform:'translateY(-18%) rotate(-8deg)'},{transform:'none'}];
    function pose(s, mood) {
      if (!s.pose) { s.original = [...hero.childNodes]; s.dataset = {...hero.dataset}; }
      if (s.pose) { s.animations.get(s.pose)?.cancel(); s.animations.delete(s.pose); }
      hero.innerHTML = pet(mood, player.outfit, player);
      s.pose = hero.firstElementChild;
      hero.dataset.mood = mood;
      hero.dataset.play = s.play;
      move(s, s.pose, hop, 490);
    }
    function march(s) {
      const [left,right] = s.points;
      s.floats.forEach((html,i) => {
        const at = i < 2 ? left : right;
        const cart = add(s.root,'encore-cart',`<span>${html}</span>${pennant}`);
        cart.setAttribute('aria-hidden','true');
        cart.style.left = `${at[0]+(i%2 ? s.size*.36 : -s.size*.34)}px`;
        cart.style.top = `${at[1]+s.size*.44}px`;
        const from = i < 2 ? right : left;
        const dx = from[0]-at[0], dy = from[1]-at[1];
        move(s, cart, [
          {transform:`translate(${dx}px,${dy}px)`,opacity:0},
          {transform:`translate(${dx*.76}px,${dy*.76-5}px)`,opacity:1},
          {transform:`translate(${dx*.51}px,${dy*.51}px)`},
          {transform:`translate(${dx*.26}px,${dy*.26-5}px)`},
          {transform:'none'}
        ], 1160, i*240);
      });
    }
    function finale(s) {
      s.root.classList.add('encore-celebrating');
      pose(s, s.kind === 'nap' ? 'love' : 'dance');
      sounds.accent(s.kind === 'nap' ? 'rest' : 'party');
      if (s.kind !== 'nap') { sound('yay'); march(s); }
      s.pads.forEach((pad, i) => {
        // Both little floats unfurl their pennants even if only one child is playing.
        pad.setAttribute('aria-disabled','true');
        const flags = add(pad, 'encore-flags', pennant);
        flags.setAttribute('aria-hidden','true');
        move(s, flags, [{transform:'scale(.36)',opacity:0},{transform:'none',opacity:1}], 400, i*180);
        move(s, pad.querySelector('.encore-figure'), [
          {transform:'none'}, {transform:`translate(${i ? -16 : 16}%, -24%) rotate(${i ? -10 : 10}deg)`},
          {transform:'translateY(4%)'}, {transform:'translateY(-17%) rotate(7deg)'}, {transform:'none'}
        ], 1050, 100+i*185);
      });
      if (buddy) move(s, buddy.firstElementChild, hop, 610, 240);
      if (s.visitor !== buddy) move(s, s.visitor?.querySelector('svg'), hop, 610, 440);
      expire(s, 2400);
    }
    function play(s, seat) {
      if (scene !== s || !canPlay()) { if (scene === s) stop(); return; }
      if (s.count >= 3) return;
      const {kind,pads,points,game} = s;
      const end = 1-s.at;
      s.count++;
      pose(s, game.mood);
      if (kind === 'fetch') {
        const from = points[s.at], to = points[end];
        s.at = end;
        s.token.style.left = `${to[0]}px`;
        s.token.style.top = `${to[1]}px`;
        move(s,s.token, [
          {transform:`translate(${from[0]-to[0]}px,${from[1]-to[1]}px) rotate(0deg)`},
          {transform:`translate(${(from[0]-to[0])/2}px,${(from[1]-to[1])/2-s.size*.34}px) rotate(130deg)`},
          {transform:'rotate(260deg)'}
        ], 460);
      } else {
        // Two pads respond independently. Repeating the same pad works, too: the other
        // performer answers on the final tap, without requiring a partner or a pattern.
        const opened = s.count === 3 ? [0,1] : [seat];
        for (const i of opened) {
          pads[i].classList.add('encore-open');
          pads[i].querySelector('.encore-figure').innerHTML = s.reveals[i];
          move(s, pads[i].querySelector('.encore-figure'), hop, 540);
        }
      }
      const lead = kind === 'fetch' ? s.at : seat;
      pads.forEach((pad,i) => pad.classList.toggle('encore-lit', i === lead));
      move(s, pads[lead].querySelector('.encore-guest') || buddy?.firstElementChild || s.visitor?.querySelector('svg'), hop, 520);
      const prop = s.props[seat];
      sound(kind === 'dance' && ['drum','guitar','piano','bell'].includes(prop) ? prop : game.effect);
      sounds.material(game.material);
      if (s.count === 3) finale(s); else expire(s, 8000);
    }
    function start() {
      if (scene || !canPlay() || screen.querySelector('.peek-game,.puppet-moment,.living-invite')) return false;
      const variants = encoreScenes(player, room, buddy);
      if (!variants.length) return false;
      const spots = encoreSpots(screen);
      if (!spots) return false;
      const shot = variants[turn++ % variants.length];
      const toys = shot.items.filter(item => item[0] === 'toy').map(item => item[1]);
      const props = [...new Set(toys)];
      const roll = props.find(name => rolling.includes(name));
      const tunes = props.filter(name => instruments.includes(name));
      const mood = shot.items.find(item => item[0] === 'mochi')?.[1];
      const kind = ['gift','nap','fetch','dance'].includes(shot.play) ? shot.play :
        ['peekaboo','seek'].includes(shot.play) ? 'peekaboo' : tunes.length || mood === 'dance' ? 'dance' :
        mood === 'sleepy' ? 'nap' : roll ? 'fetch' : 'parade';
      const roomFriend = allowedPlaces(player).find(place => place.id === room)?.friend;
      const visitor = [...screen.querySelectorAll('button')].find(el => el.getAttribute('aria-label') === `Play with ${roomFriend}`);
      const guests = shot.items.filter(item => item[0] === 'doodle' || (item[0] === 'pal' &&
        !(visitor && item[1] === roomFriend) && !(buddy && item[1] === (player.companion || 'Dragon'))))
        .map(item => actorArt(item, shot, true, player)).filter(Boolean);
      const art = name => toyArt(name, toyOf(player, name)?.icon);
      const objects = {fetch:['flag','flag'], peekaboo:['ribbon','ribbon'], gift:['box','box'], nap:['moon','star'],
        dance:[tunes[0] || 'drum',tunes[1] || (tunes[0] === 'bell' ? 'drum' : 'bell')],
        parade:[props[0] || 'balloon',props[1] || 'star']}[kind];
      const root = add(screen,'encore-room');
      root.dataset.encoreGame = kind;
      root.style.setProperty('--encore-size',`${spots.size}px`);
      const game = encoreGames[kind];
      const s = scene = {...spots, root, visitor, game, kind, count:0, at:0, animations:new Map(), fingers:new Map(),
        play:shot.play || (kind === 'parade' ? 'wave' : kind), props:objects,
        floats:[...guests, ...props.map(art), art('star'), art('balloon')].filter(Boolean).slice(0,3),
        reveals:[0,1].map(i => {
          if (kind === 'peekaboo') return guests[i] || art(props[i] || (i ? 'teddy bear' : 'star'));
          if (kind === 'gift') return art(props[i] || (i ? 'tulip' : 'star'));
          return art(objects[i]);
        })};
      s.pads = spots.points.map(([x,y],i) => {
        const visual = kind === 'fetch' ? pennant : kind === 'peekaboo' ? curtain : kind === 'gift' ? present : art(objects[i]);
        const pad = button(root, 'encore-play', game.labels[i],
          `<span class="encore-figure">${visual}</span>`, event => { if (!event.detail) play(s,i); });
        pad.dataset.encoreSeat = i;
        pad.style.left = `${x}px`;
        pad.style.top = `${y}px`;
        if (guests[i] && kind !== 'peekaboo') add(pad,'encore-guest',guests[i]).setAttribute('aria-hidden','true');
        pad.addEventListener('pointerdown', event => {
          if (event.button !== 0 || scene !== s) return;
          s.fingers.set(event.pointerId, [i,event.clientX,event.clientY]);
          pad.setPointerCapture(event.pointerId);
        });
        pad.addEventListener('pointerup', event => {
          const finger = s.fingers.get(event.pointerId);
          s.fingers.delete(event.pointerId);
          if (finger?.[0] === i && Math.hypot(event.clientX-finger[1],event.clientY-finger[2]) < spots.size*.68) play(s,i);
        });
        for (const type of ['pointercancel','lostpointercapture']) pad.addEventListener(type, event => s.fingers.delete(event.pointerId));
        return pad;
      });
      if (kind === 'fetch') {
        s.token = add(root,'encore-token',art(roll || 'ball'));
        s.token.setAttribute('aria-hidden','true');
        s.token.style.left = `${s.points[0][0]}px`;
        s.token.style.top = `${s.points[0][1]}px`;
        s.pads[0].classList.add('encore-lit');
      }
      expire(s, 12000);
      return true;
    }
    const interrupt = event => { if (scene && !scene.root.contains(event.target)) stop(); };
    const reset = () => stop();
    screen.addEventListener('pointerdown',interrupt,true);
    screen.addEventListener('click',interrupt,true);
    window.addEventListener('resize',reset);
    window.addEventListener('blur',reset);
    document.addEventListener('visibilitychange',reset);
    motion.addEventListener('change',reset);
    cleanup(() => {
      disposed = true;
      stop();
      screen.removeEventListener('pointerdown',interrupt,true);
      screen.removeEventListener('click',interrupt,true);
      window.removeEventListener('resize',reset);
      window.removeEventListener('blur',reset);
      document.removeEventListener('visibilitychange',reset);
      motion.removeEventListener('change',reset);
    });
    return {start, stop:reset, active:() => !!scene};
  };

  function camera(ctx, opening) {
    const p = memory.profile(), allowed = allowedPlaces(p);
    const home = allowed.find(place => place.id === p.room) || allowed[0];
    const fresh = () => home && clean({place:home.id, weather:p.weather, outfit:p.outfit, scarf:p.scarf, bedroom:p.bedroom,
      items:[['mochi','happy',50,94],['pal',home.friend,17,94]]}, p);
    let shot = fresh(), page = 0, show = 0, celebrated = false;

    function react(item, el) {
      if (item[0] === 'mochi') {
        item[1] = moods[(moods.indexOf(item[1]) + 1) % moods.length];
        el.innerHTML = actorArt(item, shot); ctx.sound('cat');
      } else {
        if (item[0] === 'pal') el.innerHTML = actorArt(item, shot, true);
        ctx.sound(item[0] === 'pal' || item[0] === 'doodle' ? 'hug' : 'boing'); ctx.say(`${item[1][0].toUpperCase()}${item[1].slice(1)}!`);
      }
      replay(el, 'ks-hop');
    }
    function build(line) {
      if (!shot) return;
      show++;
      const [left, middle, right] = layout(ctx, 'ks-camera');
      const stage = add(middle, 'ks-set'), tray = add(middle, 'ks-row ks-tray');
      const where = () => allowed.findIndex(place => place.id === shot.place);
      button(left, '', 'Change place', toyArt('map', '🗺️'), () => {
        const next = allowed[(where() + 1) % allowed.length];
        shot.place = next.id; shot.furniture = undefined; shot.bedroom = next.id === 'bedroom' ? bedStyle(p.bedroom) : undefined;
        page = 0; ctx.sound('bell'); ctx.say(`${next.name}!`); draw(); fill();
      });
      const sky = button(left, '', 'Change the weather', '', () => {
        shot.weather = (shot.weather + 1) % 4; ctx.sound('pop'); ctx.say(['Sunshine!','Night time!','Rain!','Snow!'][shot.weather]); draw();
      });
      button(left, '', 'Clear the picture', icon.clear, () => {
        shot.items = shot.items.filter(e => e[0] === 'mochi'); ctx.sound('water'); draw(); fill();
      });
      button(right, 'ks-shutter', 'Take a photo', icon.shutter, () => {
        const recipe = clean(shot, p), list = shots(p);
        if (!recipe) return;
        if (list.length >= PHOTOS) return album('Your album is full! Put one in the bin.');
        if (!keep(ctx, 'scrapbook', [recipe, ...list])) return;
        ctx.sound('bell'); ctx.say('Click! It’s in your album!');
        ctx.root.querySelector('.ks-print-out')?.remove();
        const print = add(ctx.root, 'ks-print-out');
        photo(print, recipe);
        ctx.after(() => print.remove(), 1500);
      });
      button(right, '', 'My album', icon.album, () => album());
      button(right, 'ks-done', 'Done', icon.done, () => ctx.finish('What wonderful photos!'));

      function draw() {
        sky.innerHTML = `<span class="ks-emoji">${['☀️','🌙','🌧️','❄️'][shot.weather]}</span>`;
        stage.replaceChildren();
        let dragged = false;
        const {view, actors} = photo(stage, shot, (item, el) => { if (!dragged) react(item, el); dragged = false; });
        actors.forEach((el, i) => {
          if (!el) return;
          const item = shot.items[i];
          let start = null;
          const put = (x, y) => {
            item[2] = Math.round(Math.max(6, Math.min(94, x))); item[3] = Math.round(Math.max(45, Math.min(98, y)));
            setPlace(el, item);
          };
          el.onpointerdown = e => {
            if (start) return;
            dragged = false; start = {id:e.pointerId, x:e.clientX, y:e.clientY, from:[item[2], item[3]]};
            el.setPointerCapture(e.pointerId);
          };
          el.onpointermove = e => {
            if (start?.id !== e.pointerId) return;
            const dx = e.clientX - start.x, dy = e.clientY - start.y, box = view.getBoundingClientRect();
            if (!dragged && Math.hypot(dx, dy) < 10) return;
            dragged = true;
            put(start.from[0] + dx / box.width * 100, start.from[1] + dy / box.height * 100);
          };
          el.onpointerup = el.onpointercancel = e => { if (start?.id === e.pointerId) start = null; };
          el.onkeydown = e => {
            const step = {ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[e.key];
            if (step) { e.preventDefault(); put(item[2] + step[0], item[3] + step[1]); }
          };
        });
      }
      function fill() {
        const pals = palNames(p), toys = allowed[Math.max(0, where())].items, doodle = window.doodleFriend?.(p);
        const perPage = doodle ? 4 : 5, pages = Math.ceil(Math.max(pals.length / 3, toys.length / perPage));
        const choices = [...Array.from({length:Math.min(3, pals.length)}, (_, i) => ['pal', pals[(page * 3 + i) % pals.length]]),
          ...Array.from({length:Math.min(perPage, toys.length)}, (_, i) => ['toy', toys[(page * perPage + i) % toys.length].name])];
        if (doodle) choices.unshift(['doodle', 'Drawing friend']);
        tray.replaceChildren();
        for (const [kind, name] of choices) {
          const same = e => e[0] === kind && e[1] === name;
          const b = button(tray, '', name, kind === 'doodle' ? doodle : actorArt([kind, name], shot), () => {
            if (kind === 'doodle') shot.doodle = doodleIdentity(p);
            if (shot.items.some(same)) { shot.items = shot.items.filter(e => !same(e)); ctx.sound('pop'); }
            else {
              const guests = shot.items.filter(e => e[0] !== 'mochi');
              if (guests.length >= FRIENDS) shot.items.splice(shot.items.indexOf(guests[0]), 1);
              const spot = slots.find(([x, y]) => !shot.items.some(e => Math.abs(e[2] - x) < 11 && Math.abs(e[3] - y) < 11)) || [20 + Math.random() * 60, 85];
              shot.items.push([kind, name, ...spot]);
              ctx.sound('boing');
              ctx.say(guests.length >= FRIENDS ? `${name} hops in, ${guests[0][1]} hops out!` : `Hello, ${name}!`);
            }
            draw(); fill();
          });
          b.setAttribute('aria-pressed', shot.items.some(same));
        }
        button(tray, 'ks-more', 'More friends and toys', icon.more, () => { page = (page + 1) % pages; ctx.sound('pop'); fill(); });
      }
      draw(); fill();
      ctx.say(line || 'Make a picture, then tap the camera!');
    }

    function album(line, at = 0, removed) {
      show++;
      ctx.root.className = 'ks ks-album'; ctx.root.replaceChildren();
      const shelf = add(ctx.root, 'ks-shelf'), row = add(ctx.root, 'ks-row');
      const all = shots(p), pages = Math.max(1, Math.ceil(all.length / 3));
      at = Math.min(at, pages - 1);
      all.slice(at * 3, at * 3 + 3).forEach((raw, i) => {
        const index = at * 3 + i, recipe = clean(raw, p), card = add(shelf, 'ks-card');
        // Hide the whole recipe, not just the scenery, if the room is no longer allowed.
        if (recipe) {
          photo(button(card, 'ks-open', `Photo ${index + 1}`, '', () => watch(raw, at)), recipe);
          if (raw.favourite) add(card,'ks-star',toyArt('star'));
        } else add(card, 'ks-closed', icon.album);
        button(card, 'ks-bin', `Put photo ${index + 1} in the bin`, icon.bin, () => {
          if (!keep(ctx, 'scrapbook', shots(p).filter((_, n) => n !== index))) return;
          ctx.sound('pop'); album('Bye-bye, photo! Tap the arrow to bring it back.', at, {raw, index});
        });
      });
      function openCamera() { shot = fresh(); page = 0; build(); }
      if (home && !all.length) button(shelf, 'ks-empty', 'Take a photo', icon.shutter, openCamera);
      if (home && all.length) button(row, '', 'Back to the camera', icon.shutter, openCamera);
      if (removed) button(row, 'ks-undo', 'Bring photo back', icon.undo, () => {
        const list = shots(p).slice();
        list.splice(removed.index, 0, removed.raw);
        if (keep(ctx, 'scrapbook', list)) { ctx.sound('yay'); album('Here it is again!', at); }
      });
      if (pages > 1) button(row, '', 'More photos', icon.more, () => { ctx.sound('pop'); album('More memories!', (at + 1) % pages); });
      button(row, 'ks-done', 'Back to Mochi', icon.done, () => ctx.home());
      ctx.say(line || (all.length ? 'Tap a photo to see it play!' : home ? 'No photos yet. Let’s take one!' : 'No photos yet.'));
    }
    function watch(recipe, at) {
      shot = clean(recipe, p);
      if (!shot) return album('', at);
      show++;
      const [left, middle, right] = layout(ctx, 'ks-camera ks-watch');
      const stage = add(middle, 'ks-set');
      const friend = shot.items.find(e => e[0] === 'pal')?.[1] || allowed.find(place => place.id === shot.place).friend;
      function draw(scene) { stage.replaceChildren(); return photo(stage, scene, react); }
      function perform() {
        const id = ++show;
        const scene = clean(shot, p);
        if (!scene) return album('', at);
        if (!scene.items.some(e => e[0] === 'pal')) scene.items.push(['pal', friend, 76, 90, 29]);
        const {view, actors} = draw(scene);
        const cat = scene.items.findIndex(e => e[0] === 'mochi');
        const guest = scene.items.findIndex(e => e[0] === 'pal');
        const toy = scene.items.findIndex(e => e[0] === 'toy' && rolling.includes(e[1]));
        const [mood, noise, line] = gestures[scene.play] || [scene.items[cat]?.[1] || 'happy','bell','Let’s do it again!'];
        const later = (ms, fn) => ctx.after(() => { if (id === show) fn(); }, ms);
        const spotlight = el => {
          if (!el) return;
          replay(el, 'ks-hop'); el.classList.add('ks-glow');
          later(650, () => el.classList.remove('ks-glow'));
        };
        ctx.say(`${friend}: ${line}`);
        later(180, () => {
          if (actors[guest]) actors[guest].innerHTML = actorArt(scene.items[guest], scene, true);
          spotlight(actors[guest]); ctx.sound(noise);
          if (scene.play === 'peekaboo' && actors[cat]) actors[cat].classList.add('ks-peeking');
        });
        later(850, () => {
          if (scene.play === 'fetch' && actors[toy]) {
            const move = [...scene.items[toy]];
            move[2] = Math.max(10, Math.min(90, scene.items[guest][2] * .65 + (scene.items[cat]?.[2] ?? 50) * .35));
            move[3] = Math.min(96, Math.max(move[3], scene.items[guest][3]));
            actors[toy].classList.add('ks-roll'); setPlace(actors[toy], move); spotlight(actors[toy]);
          }
          if (actors[cat]) {
            actors[cat].classList.remove('ks-peeking');
            actors[cat].innerHTML = actorArt(['mochi',mood], scene);
            spotlight(actors[cat]);
            if (scene.play === 'tumble' || scene.play === 'tail chase') replay(actors[cat], 'ks-tumble');
            if (scene.play === 'dance') spotlight(actors[guest]);
          }
          ctx.sound(scene.play === 'fetch' ? 'boing' : 'bell');
        });
        later(1540, () => {
          scene.items.forEach((e, i) => { if (e[0] === 'doodle') spotlight(actors[i]); });
          if (!celebrated && (recipe.favourite || Math.random() < 1/3)) {
            celebrated = true;
            const flags = confetti(view);
            const parade = add(view, 'ks-parade');
            parade.setAttribute('aria-hidden','true');
            // Use only this child's available friends. A still group portrait works without motion.
            const guests = [...new Set([friend,...palNames(p)])].slice(0,3);
            for (const name of guests) add(parade,'',actorArt(['pal',name],scene,true));
            ctx.sound('yay');
            later(2900, () => { flags.remove(); parade.remove(); });
          }
        });
      }
      draw(shot);
      button(left, '', 'My album', icon.album, () => album('', at));
      const star = button(left, 'ks-favourite', 'Favourite photo', toyArt('star'), () => {
        const updated = {...recipe, favourite:!recipe.favourite};
        if (!keep(ctx,'scrapbook',shots(p).map(raw=>raw === recipe ? updated : raw))) return;
        recipe = updated;
        star.setAttribute('aria-pressed',String(recipe.favourite));
        ctx.sound('bell'); ctx.say(recipe.favourite ? 'One of our favourites!' : 'Still here in our album!');
      });
      star.setAttribute('aria-pressed',String(!!recipe.favourite));
      button(right, 'ks-shutter', 'Recreate with friends', icon.play, perform);
      button(right, '', 'Change this picture', icon.edit, () => {
        shot = clean(shot, p); page = 0; build('Let’s make a new one from this!');
      });
      ctx.say(`${friend} remembers! Tap play to do it again.`);
    }
    ctx.cleanup(() => { show++; });
    album(opening);
  }

  const scarfIcon = `<svg aria-hidden="true" viewBox="85 225 235 160">${'<defs>' + fabric('ks-icon', {color:3, pattern:3, accent:1}) + '</defs>'}
    <g fill="url(#ks-icon)" stroke="#744333" stroke-width="6" stroke-linejoin="round"><path d="M241 270Q292 284 297 361L245 371Q256 307 220 283Z"/><path d="M116 236Q200 260 284 236Q309 277 269 293Q200 319 131 293Q91 277 116 236Z"/></g></svg>`;
  window.keepsakeGames = [
    {name:'Make a scarf', icon:scarfIcon, play:scarfShop},
    {name:'Dress up Mochi', icon:icon.hanger, play:dressUp},
    {name:'Living pictures', icon:icon.paint, play:alive},
    {name:'Friends’ orchestra', icon:toyArt('violin','🎻'), play:orchestra},
    {name:'My photo album', icon:icon.album, play:camera}
  ];
})();
