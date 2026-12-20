// My little band: pick an instrument, tap big keys, then play your own tune back on an outdoor stage.
(() => {
  'use strict';
  const LIMIT = 16, BEAT = 460;
  const svg = body => `<svg aria-hidden="true" viewBox="0 0 100 100" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const ink = '#6a3f33';
  const drum = (top, side) => `<ellipse cx="50" cy="72" rx="38" ry="14" fill="${side}" stroke="${ink}" stroke-width="3"/>
    <path d="M12 40V72H88V40" fill="${side}" stroke="${ink}" stroke-width="3"/>
    <path d="M14 44L32 70L50 44L68 70L86 44" fill="none" stroke="#fff5d8" stroke-width="3"/>
    <ellipse cx="50" cy="40" rx="38" ry="14" fill="${top}" stroke="${ink}" stroke-width="3"/>`;
  const art = {
    xylophone: ['#f87372', '#ffbf45', '#ffe15a', '#69d5b6', '#62b6ee', '#a196ed'].map((c, i) =>
      `<rect x="${10 + i * 14}" y="${18 + i * 5}" width="11" height="${66 - i * 10}" rx="4" fill="${c}" stroke="${ink}" stroke-width="2.5"/>
       <circle cx="${15.5 + i * 14}" cy="${26 + i * 5}" r="2" fill="${ink}"/>`).join('') +
      '<path d="M55 12L84 4" stroke="#b7774a" stroke-width="4"/><circle cx="52" cy="13" r="7" fill="#f87372" stroke="' + ink + '" stroke-width="2.5"/>',
    drum: drum('#fff8e6', '#f87372') + '<path d="M18 6L44 34M82 6L58 34" stroke="#b7774a" stroke-width="5"/><circle cx="18" cy="6" r="5" fill="#ffbf45"/><circle cx="82" cy="6" r="5" fill="#ffbf45"/>',
    bell: `<path d="M50 10Q78 12 78 48L86 72H14L22 48Q22 12 50 10Z" fill="#ffd34f" stroke="${ink}" stroke-width="3"/>
      <circle cx="50" cy="80" r="9" fill="#f6a93b" stroke="${ink}" stroke-width="3"/><path d="M34 30Q38 20 48 19" stroke="#fff6c4" stroke-width="5" fill="none"/>`,
    shaker: `<path d="M56 54L84 92" stroke="#b7774a" stroke-width="9"/><circle cx="42" cy="38" r="30" fill="#69d5b6" stroke="${ink}" stroke-width="3"/>
      <circle cx="32" cy="30" r="5" fill="#fff"/><circle cx="52" cy="28" r="5" fill="#ffbf45"/><circle cx="40" cy="48" r="5" fill="#f87372"/>`,
    splash: `<path d="M50 8Q80 46 80 64A30 30 0 0 1 20 64Q20 46 50 8Z" fill="#62b6ee" stroke="${ink}" stroke-width="3"/>
      <path d="M34 62Q34 50 42 42" stroke="#d9f3ff" stroke-width="6" fill="none"/>`,
    boom: drum('#ffe9c2', '#a196ed'),
    play: `<path d="M30 16L84 50L30 84Z" fill="#69d5b6" stroke="#34515b" stroke-width="6"/>`,
    stop: `<rect x="22" y="22" width="56" height="56" rx="10" fill="#f87372" stroke="#34515b" stroke-width="6"/>`,
    undo: `<path d="M44 16L12 44L44 72V56Q74 54 88 76Q88 32 44 30Z" fill="#ffbf45" stroke="#34515b" stroke-width="5"/>`,
    clear: `<path d="M22 30H78L72 90H28Z" fill="#fff3d6" stroke="#34515b" stroke-width="5"/>
      <path d="M14 24H86M40 24V14H60V24M42 42V78M58 42V78" fill="none" stroke="#34515b" stroke-width="5"/>`,
    done: `<path d="M16 52L40 76L86 24" fill="none" stroke="#2e957f" stroke-width="13"/>`
  };
  const hue = ['#f87372', '#ffbf45', '#ffe15a', '#69d5b6', '#62b6ee', '#a196ed'];

  // Each instrument: chooser art, a performer, and six keys of [art, play(ctx)].
  const instruments = [
    {pick: () => svg(art.xylophone), player: () => window.pet('happy'),
      keys: hue.map((c, i) => [`<span class="cn-bar" style="--c:${c};--h:${100 - i * 9}%"></span>`, ctx => ctx.note(7 + [0, 2, 4, 5, 7, 9][i], .45)])},
    {pick: () => svg(art.drum), player: () => window.animalArt('bear'),
      keys: [['drum', 'drum'], ['bell', 'bell'], ['shaker', 'shaker'], ['splash', 'water'], ['boom', 'bassDrum'], ['star', 'yay']]
        .map(([a, s]) => [a === 'star' ? window.art('star') : svg(art[a]), ctx => ctx.sound(s)])},
    {pick: () => window.animalArt('duck'), player: () => window.animalArt('dog'),
      keys: ['cat', 'duck', 'dog', 'cow', 'sheep', 'chick'].map(a => [window.animalArt(a), ctx => ctx.sound(a)])}
  ];
  const labels = [
    ['Red C','Orange E','Yellow G','Green A','Blue high C','Purple high E'],
    ['Drum','Bell','Shaker','Splash','Bass drum','Star'],
    ['Cat','Duck','Dog','Cow','Sheep','Chick']
  ];
  const valid = e => Array.isArray(e) && Number.isInteger(e[0]) && instruments[e[0]] &&
    Number.isInteger(e[1]) && e[1] >= 0 && e[1] < 6;

  function play(ctx) {
    const profile = memory.profile();
    let tune = (Array.isArray(profile.melody) ? profile.melody : []).filter(valid).slice(-LIMIT).map(e => [e[0], e[1]]);
    const history = [];
    let current = tune.length ? tune[tune.length - 1][0] : 0, run = 0;

    ctx.root.innerHTML = `<div class="cn-wrap">
      <div class="cn-picks"></div>
      <div class="cn-stage"><div class="cn-sun"></div><div class="cn-flags">${hue.map(c => `<i style="--c:${c}"></i>`).join('')}</div>
        <div class="cn-hills"></div><div class="cn-floor"></div>
        <div class="cn-crowd">${['rabbit', 'mouse', 'penguin'].map(a => `<div>${window.animalArt(a)}</div>`).join('')}</div>
        <div class="cn-star"></div><div class="cn-notes"><i>♪</i><i>♫</i><i>♪</i></div>
        <div class="cn-tape"></div></div>
      <div class="cn-tools"></div></div>
      <div class="cn-keys"></div>`;
    const $ = s => ctx.root.querySelector(s);
    const picks = $('.cn-picks'), keys = $('.cn-keys'), tape = $('.cn-tape'), star = $('.cn-star'), stage = $('.cn-stage'), tools = $('.cn-tools');
    const button = (parent, cls, label, html, onclick) => {
      const b = document.createElement('button');
      b.className = cls; b.setAttribute('aria-label', label); b.innerHTML = html; b.onclick = onclick;
      parent.append(b); return b;
    };

    const chooser = instruments.map((inst, i) => button(picks, 'cn-pick', ['Xylophone', 'Drums', 'Animal choir'][i], inst.pick(), () => {
      stop(); choose(i); instruments[i].keys[0][1](ctx);
    }));
    const playBtn = button(tools, 'cn-tool cn-play', 'Play my song', svg(art.play), () => run % 2 ? stop() : performSong());
    const undoBtn = button(tools, 'cn-tool', 'Undo', svg(art.undo), undo);
    const clearBtn = button(tools, 'cn-tool', 'Start again', svg(art.clear), clear);
    button(tools, 'cn-tool cn-done', 'Done', svg(art.done), () => { stop(); ctx.finish('What a lovely concert!'); });

    function choose(i) {
      current = i;
      chooser.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      star.innerHTML = instruments[i].player();
      keys.replaceChildren();
      instruments[i].keys.forEach(([html], k) => button(keys, `cn-key cn-i${i}`, labels[i][k], html, () => {
        stop(); sound([i, k]); add([i, k]);
      }).style.setProperty('--c', hue[k]));
    }

    function sound([i, k], from) {
      instruments[i].keys[k][1](ctx);
      star.classList.remove('cn-bop'); void star.offsetWidth; star.classList.add('cn-bop');
      stage.style.setProperty('--glow', hue[k]);
      const key = current === i && keys.children[k];
      if (key) { key.classList.remove('cn-hit'); void key.offsetWidth; key.classList.add('cn-hit'); }
      if (from !== undefined) tape.children[from]?.classList.add('cn-now');
    }

    // Keep the in-memory song even if saving fails; the profile only changes when the save succeeds.
    function keep() {
      const before = profile.melody;
      profile.melody = tune.map(e => e.slice());
      if (!memory.save()) { profile.melody = before; ctx.say('I can’t keep this song right now, but we can still play!'); }
    }
    function edit(next) {
      // Keep complete prior sequences: adding a note can also evict the oldest note.
      history.push(tune);
      if (history.length > LIMIT) history.shift();
      tune = next;
      draw(); keep();
    }
    function add(e) { edit([...tune,e].slice(-LIMIT)); }
    function undo() {
      stop();
      tune = history.pop() || tune.slice(0,-1);
      ctx.sound('pop');
      draw(); keep();
    }
    function clear() {
      stop();
      if (!tune.length) return;
      ctx.sound('water'); edit([]);
    }

    function draw() {
      tape.innerHTML = tune.map(([i, k]) => `<span class="cn-dot cn-d${i}" style="--c:${hue[k]}"></span>`).join('') +
        Array.from({length: Math.max(0, 4 - tune.length)}, () => '<span class="cn-dot cn-empty"></span>').join('');
      playBtn.disabled = !tune.length;
      undoBtn.disabled = !tune.length && !history.length;
      clearBtn.disabled = !tune.length;
      undoBtn.classList.toggle('cn-glow', !tune.length && history.length > 0);
    }

    // `run` is odd while a song plays; any change makes pending beats stale.
    function stop() {
      if (run % 2) run++;
      stage.classList.remove('cn-show');
      playBtn.innerHTML = svg(art.play);
      playBtn.setAttribute('aria-label','Play my song');
      tape.querySelectorAll('.cn-now').forEach(d => d.classList.remove('cn-now'));
    }
    function performSong() {
      if (!tune.length) return;
      const id = ++run, song = tune.slice();
      stage.classList.add('cn-show');
      playBtn.innerHTML = svg(art.stop);
      playBtn.setAttribute('aria-label','Stop my song');
      song.forEach((e, n) => ctx.after(() => {
        if (id !== run) return;
        if (e[0] !== current) choose(e[0]);
        sound(e, n);
      }, 200 + n * BEAT));
      ctx.after(() => {
        if (id !== run) return;
        stop(); ctx.sound('yay');
        stage.classList.add('cn-cheer');
        ctx.after(() => stage.classList.remove('cn-cheer'), 1600);
      }, 200 + song.length * BEAT + 300);
    }
    ctx.cleanup(() => { run += 2; });

    choose(current); draw();
    ctx.say(tune.length ? 'Your song is here! Tap play.' : 'Tap the keys to make a song!');
  }

  window.concertGame = {name: 'My little band', icon: svg(art.drum), play};
})();
