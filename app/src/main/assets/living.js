// Mochi's life between taps: watching, playing, inviting, hiding and noticing small surprises.
// Everything here is silent until a child responds, and every beat gives way to real play.
(() => {
  const QUIET = 6000;
  const beats = ['idle','invite','idle','surprise','idle','hide'];
  let beat = 0, lastIdle, spot = 0;  // Kept between rooms so quick explorers still see variety.
  const pick = list => list[Math.floor(Math.random() * list.length)];

  // Each step: mood, milliseconds, floating symbol, body movement.
  const hop = [{transform:'none'},{transform:'translateY(-13%) scale(.96,1.05)'},{transform:'translateY(0) scale(1.07,.92)'},{transform:'none'}];
  const sway = [-7,7,-7,7,0].map(a => ({transform:`rotate(${a}deg)`}));
  const lean = [{transform:'none'},{transform:'scale(1.09) translateY(-1%)',offset:.35},{transform:'scale(1.09) translateY(-1%)',offset:.7},{transform:'none'}];
  const roll = [{transform:'none'},{transform:'translateX(-10%) rotate(-14deg)',offset:.2},{transform:'translateX(12%) rotate(360deg)',offset:.85},{transform:'rotate(360deg)'}];
  const spin = [1,-1,1,-1,1].map(x => ({transform:`scaleX(${x})`}));
  const flop = [{transform:'none'},{transform:'translateY(-14%) rotate(20deg)',offset:.25},{transform:'translateY(16%) rotate(88deg)',offset:.5},{transform:'translateY(16%) rotate(84deg)',offset:.8},{transform:'none'}];
  const nod = [{transform:'none'},{transform:'rotate(9deg) translateY(2%)',offset:.6},{transform:'rotate(12deg) translateY(3%)'}];
  const idles = {
    kiss: [['love',2600,'💕',lean]],
    cuddle: [['calm',1700,'',sway],['love',1900,'💗']],
    tumble: [['silly',1500,'',roll],['surprised',900,'💫'],['laugh',1700,'',hop]],
    'tail chase': [['curious',900],['silly',1500,'💫',spin],['laugh',1600,'',sway]],
    flop: [['happy',400],['surprised',1900,'',flop],['proud',1800,'✨',hop]],
    nap: [['sleepy',2700,'💤',nod],['surprised',900,'❗',hop],['laugh',1500]],
    sneeze: [['curious',700],['sneeze',1000,'💨',hop],['surprised',900],['laugh',1500]],
    dance: [['dance',3000,'🎵',sway]],
    wave: [['wave',2600,'💛',lean]]
  };
  const surprises = {
    balloon: ['laugh','🎈','pop','Pop! Bye-bye, balloon!'],
    butterfly: ['love','🦋','bell','Hello, butterfly!'],
    bubbles: ['surprised','🫧','water','Pop, pop, bubbles!'],
    kite: ['wave','✨','bell','Fly high, little kite!']
  };
  const local = {ocean:'bubbles',bathroom:'bubbles',garden:'butterfly',farm:'butterfly',forest:'butterfly',park:'kite',beach:'kite',mountains:'kite'};
  const cover = shapes => `<svg viewBox="0 0 160 75" stroke="#79442e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${shapes}</svg>`;
  const covers = [
    cover('<path d="M8 18H152L139 66Q138 73 130 73H30Q22 73 21 66Z" fill="#e9ab5c"/><path d="M15 36H145M19 54H141" stroke="#bf7a3b"/><path d="M42 20L49 72M80 20V72M118 20L111 72" stroke="#ffd896"/><rect x="3" y="4" width="154" height="17" rx="8.5" fill="#f6c477"/>'),
    cover('<path d="M9 23H151V67Q151 73 145 73H15Q9 73 9 67Z" fill="#69cdb8"/><rect x="3" y="4" width="154" height="21" rx="7" fill="#91e4cd"/><path d="M69 4H91V73H69Z" fill="#ff9080"/><path d="M80 14Q52-8 48 8Q47 22 80 14Q113 22 112 8Q108-8 80 14Z" fill="#f87372"/>'),
    cover('<path d="M7 73Q-3 50 15 43Q12 22 34 24Q43 3 63 15Q80-4 97 15Q118 3 126 24Q148 22 145 43Q163 50 153 73Z" fill="#77c98a"/><path d="M36 58V43M80 60V38M124 58V43" stroke="#4d9b6b"/><g fill="#ffda63" stroke-width="2.5"><circle cx="35" cy="37" r="7"/><circle cx="80" cy="30" r="7"/><circle cx="125" cy="37" r="7"/></g>')
  ];

  window.livingRoom = function livingRoom({screen,hero,button,after,cleanup,react,say,sound,busy,useToy}) {
    const profile = memory.profile;
    const still = () => !profile().motion || matchMedia('(prefers-reduced-motion: reduce)').matches;
    let touched = performance.now(), moved = 0, seeker = null, posing = false;
    const fingers = new Set();
    let nextBeat, relax, steps = [], extra, extraEnd, hiding;

    // Gaze variables live on the button so they survive each new facial expression.
    function look(x, y) {
      const box = hero.getBoundingClientRect(), limit = n => Math.max(-1, Math.min(1, n / (innerHeight * .4)));
      hero.style.setProperty('--look-x', x == null ? 0 : limit(x - box.x - box.width/2).toFixed(2));
      hero.style.setProperty('--look-y', y == null ? 0 : limit(y - box.y - box.height*.42).toFixed(2));
    }
    function lookAt(el) {
      const box = el.getBoundingClientRect();
      look(box.x + box.width/2, box.y + box.height/2);
    }
    function pose(mood, movement, ms) {
      posing = true;
      hero.innerHTML = pet(mood, profile().outfit);
      if (movement && !still()) hero.firstElementChild.animate(movement, {duration:Math.min(ms, 1900),easing:'ease-in-out',fill:'forwards'});
    }
    function float(symbol) {
      if (!symbol) return;
      const bit = document.createElement('span');
      bit.className = 'living-bit'; bit.textContent = symbol; bit.setAttribute('aria-hidden','true');
      screen.append(bit);
      steps.push(after(() => bit.remove(), 1700));
    }
    function calm() {
      steps.forEach(cancel => cancel()); steps = [];
      screen.querySelectorAll('.living-bit').forEach(el => el.remove());
      if (posing) hero.innerHTML = pet('happy', profile().outfit);
      posing = false;
      delete hero.dataset.living;
    }
    function drop(el) {
      const focused = el === document.activeElement;
      el.remove();
      if (focused) hero.focus({preventScroll:true});
    }
    function clearExtra() {
      extraEnd?.();
      if (extra) drop(extra);
      extra = extraEnd = null;
    }
    function reveal() {
      if (!hiding) return;
      hiding.end(); hiding.cover.remove(); hiding = null;
      hero.classList.remove('living-hiding');
      hero.setAttribute('aria-label','Mochi');
    }
    function clear() { calm(); reveal(); clearExtra(); look(); }
    function schedule(ms) {
      nextBeat?.();
      nextBeat = after(step, ms);
    }
    function step() {
      const wait = touched + QUIET - performance.now();
      if (busy() || fingers.size || extra || hiding || posing || wait > 0) return schedule(Math.max(1000, wait));
      ({idle,invite,surprise,hide})[beats[beat++ % beats.length]]();
      schedule(QUIET + Math.random()*2500);
    }

    function perform(name, script) {
      hero.dataset.living = name;
      let at = 0;
      for (const [mood,ms,symbol,movement] of script) {
        const show = () => { pose(mood, movement, ms); float(symbol); };
        if (at) steps.push(after(show, at)); else show();
        at += ms;
      }
      steps.push(after(() => { calm(); look(); }, at));
    }
    function idle() {
      const toys = [...screen.querySelectorAll('.toy[data-item]')];
      if (toys.length) lookAt(pick(toys));
      lastIdle = pick(Object.keys(idles).filter(name => name !== lastIdle));
      perform(lastIdle, idles[lastIdle]);
    }
    function invite() {
      const toys = [...screen.querySelectorAll('.toy[data-item]')];
      if (!toys.length) return idle();
      const likes = el => profile().interests?.[el.dataset.item] || 0;
      const most = Math.max(...toys.map(likes));
      const toy = pick(toys.filter(el => likes(el) === most));
      perform('invite', [['wave',2400,'',lean],['curious',2600,'',sway],['happy',2600,'',hop]]);
      lookAt(toy);
      if (!still()) toy.animate(sway.map(({transform}) => ({rotate:transform.slice(7,-1)})), {duration:1100,iterations:3});
      extra = button(screen, 'living-invite', `Play with Mochi: ${toy.dataset.item}`, toy.innerHTML, () => {
        clear(); useToy(toy);
      });
      extraEnd = after(clearExtra, 10000);
    }
    function surprise() {
      const name = local[profile().room] && Math.random() < .6 ? local[profile().room] : pick(Object.keys(surprises));
      const [mood,symbol,effect,line] = surprises[name];
      extra = button(screen, 'living-gift', name, toyArt(name,symbol), () => {
        clear();
        if (busy()) return sound('pop');
        react(mood, symbol, effect); say(line);
      });
      perform('surprise', [['surprised',1000,'❗',hop],['curious',4000],['happy',5500]]);
      const follow = () => {
        if (!extra) return;
        if (performance.now() - touched > 1500) lookAt(extra);
        steps.push(after(follow, 350));
      };
      follow();
      extraEnd = after(clearExtra, 11000);
    }
    function hide() {
      calm();
      const place = [-1,1,0][spot++ % 3], prop = document.createElement('div');
      prop.className = 'living-cover'; prop.setAttribute('aria-hidden','true');
      prop.innerHTML = covers[place + 1];
      for (const el of [hero,prop]) el.style.setProperty('--hide-x', `calc(${place} * (15vw - 16vh))`);
      screen.append(prop);
      look();
      hero.classList.add('living-hiding');
      hero.setAttribute('aria-label','Find Mochi');
      hiding = {cover:prop, end:after(() => {
        reveal(); perform('peekaboo', [['wave',2400,'💛',hop]]);
      }, 15000)};
    }
    function found() {
      clear();
      react('laugh','🎉','yay'); say('Peekaboo! You found me!');
    }

    // Capture at the room level lets hiding borrow the hero button without changing its usual gestures.
    function down(event) {
      fingers.add(event.pointerId);
      touched = performance.now();
      const control = event.target.closest?.('button');
      if (hiding && control === hero) {
        seeker = event.pointerId;
        event.stopPropagation();
        return;
      }
      if (control === hero) calm();
      else if (control && control !== extra) clear();
      look(event.clientX, event.clientY); rest();
    }
    function move(event) {
      const now = performance.now();
      if (event.buttons) touched = now;
      if (now - moved < 45 || hiding) return;
      moved = now;
      look(event.clientX, event.clientY); rest();
    }
    function rest() { relax?.(); relax = after(look, 2500); }
    function up(event) {
      fingers.delete(event.pointerId);
      touched = performance.now();
      if (event.pointerId !== seeker) return;
      seeker = null;
      if (event.type === 'pointerup') found();
    }
    // Keyboard and accessibility clicks have no preceding pointer gesture.
    function click(event) {
      if (event.detail) return;
      touched = performance.now();
      const control = event.target.closest?.('button');
      if (hiding && control === hero) { event.stopPropagation(); found(); }
      else if (control && control !== extra) clear();
    }
    const listeners = {pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,click};
    for (const [type,fn] of Object.entries(listeners)) screen.addEventListener(type, fn, true);
    cleanup(() => {
      for (const [type,fn] of Object.entries(listeners)) screen.removeEventListener(type, fn, true);
    });
    schedule(QUIET);
  };
})();
