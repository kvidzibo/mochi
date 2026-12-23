// Mochi's life between taps: watching, playing, inviting, hiding and noticing small surprises.
// Everything here is silent until a child responds, and every beat gives way to real play.
(() => {
  const QUIET = 6000;
  const beats = ['invite','roam','idle','seek','surprise','roam','idle'];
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
  // Peek above the actual top edge of the room's furniture/landscape, in scenery.js coordinates.
  const corners = {
    bedroom:[[.886,.383],[.84,.383],[.18,.294]], kitchen:[[.24,.385],[.86,.389]], bathroom:[[.21,.39],[.875,.399]],
    lounge:[[.16,.31],[.81,.418]], playroom:[[.19,.263],[.88,.415]], hospital:[[.24,.38],[.77,.39]],
    music:[[.19,.235],[.83,.38]], bakery:[[.24,.395],[.83,.445]], farm:[[.245,.257],[.81,.445]],
    forest:[[.146,.43],[.877,.42]], mountains:[[.2,.405],[.84,.41]], market:[[.22,.49],[.81,.45]],
    park:[[.21,.415]], station:[[.23,.25],[.785,.25]], zoo:[[.22,.477],[.82,.28]], garden:[[.25,.435],[.77,.437]],
    beach:[[.069,.44],[.935,.465]], ocean:[[.082,.66],[.896,.66]], space:[[.23,.66],[.79,.66]],
    dreams:[[.211,.567],[.796,.565]]
  };
  const gifts = ['star','tulip','shell'];
  const moments = {fetch:'ball',peekaboo:'search',gift:'box'};
  const picture = name => toyArt(name) || art(name);

  window.livingRoom = function livingRoom({screen,hero,button,after,cleanup,react,say,sound,busy,useToy}) {
    const p = memory.profile();
    if (p.places?.includes(p.room)) return;
    const buddy = screen.querySelector('.sidekick');
    const friend = buddy && (p.companion || 'Dragon');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const still = () => !p.motion || motion.matches;
    const fingers = new Set(), steps = new Set();
    let touched = performance.now(), moved = 0, nextBeat, relax;
    let extra, hiding, prop, carried, posing, courier, beat = 0, lastIdle, stroll = 0, hideSpot = 0, throwCount = 0, hugTurn = 0;
    const jobs = (fn, ms) => {
      const stop = after(() => { steps.delete(stop); fn(); }, ms);
      steps.add(stop);
    };
    const whenFree = (fn, ms) => jobs(() => {
      if (fingers.size) whenFree(fn, 240); else fn();
    }, ms);

    // Gaze lives on the stable button, not the changing facial SVG.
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
      hero.innerHTML = pet(mood, p.outfit);
      posing = hero.firstElementChild;
      hero.dataset.mood = mood;
      if (movement && !still()) posing.animate(movement, {duration:Math.min(ms,1900),easing:'ease-in-out',fill:'forwards'});
      if (carried && courier === hero) hero.append(carried);
    }
    function play(name) { hero.dataset.play = hero.dataset.living = name; }
    function float(symbol) {
      if (!symbol) return;
      const bit = document.createElement('span');
      const box = hero.getBoundingClientRect();
      bit.className = 'living-bit';
      bit.textContent = symbol;
      bit.setAttribute('aria-hidden','true');
      bit.style.left = Math.min(screen.clientWidth - 35, box.right - box.width*.17) + 'px';
      bit.style.top = Math.max(0, box.top - box.height*.06) + 'px';
      screen.append(bit);
      jobs(() => bit.remove(), 1500);
    }
    function home(el) {
      el?.classList.remove('living-walk','living-hiding');
      for (const key of ['--walk-x','--walk-y','--walk-scale','--peek']) el?.style.removeProperty(key);
    }
    function stopPose() {
      carried?.remove(); carried = courier = null;
      // Don't undo a more recent normal room reaction (for example Hug).
      if (posing && hero.firstElementChild === posing) hero.innerHTML = pet('happy', p.outfit);
      posing = null;
      delete hero.dataset.mood;
      delete hero.dataset.play;
      delete hero.dataset.living;
    }
    function removeExtra(focus = true) {
      if (!extra) return;
      const hadFocus = extra === document.activeElement;
      extra.remove(); extra = null;
      if (focus && hadFocus) hero.focus({preventScroll:true});
    }
    function clear(focus = true) {
      steps.forEach(cancel => cancel()); steps.clear();
      screen.querySelectorAll('.living-bit').forEach(el => el.remove());
      removeExtra(focus);
      stopPose(); look();
      home(hero); home(buddy);
      if (hiding) hero.setAttribute('aria-label','Mochi');
      hiding = false;
      prop?.classList.remove('living-foreground'); prop = null;
    }
    function schedule(ms) {
      nextBeat?.();
      nextBeat = after(step, ms);
    }
    function step() {
      const wait = touched + QUIET - performance.now();
      if (busy() || fingers.size || extra || hiding || posing || screen.querySelector('.peek-game,.puppet-moment') ||
          wait > 0) return schedule(Math.max(1000, wait));
      ({idle,invite,surprise,seek,roam})[beats[beat++ % beats.length]]();
      schedule(QUIET + Math.random()*1800);
    }

    const overlaps = (a,b,gap = 5) => a[0] < b[2]+gap && a[2]+gap > b[0] && a[1] < b[3]+gap && a[3]+gap > b[1];
    function openAt(x, y, w, h, ignore = []) {
      const box = [x-w/2,y-h/2,x+w/2,y+h/2];
      if (box[0] < 5 || box[1] < 5 || box[2] > screen.clientWidth-5 || box[3] > screen.clientHeight-5) return false;
      return ![...screen.querySelectorAll('button')].some(el => {
        if (ignore.includes(el)) return false;
        const b = el.getBoundingClientRect();
        return b.width && b.height && overlaps(box,[b.left,b.top,b.right,b.bottom]);
      });
    }
    const point = ([x,y]) => [x*screen.clientWidth,y*screen.clientHeight];
    function walk(el, [x,y], scale = 1) {
      el.style.setProperty('--walk-x', (x-el.offsetLeft-el.offsetWidth/2)+'px');
      el.style.setProperty('--walk-y', (y-el.offsetTop-el.offsetHeight/2)+'px');
      el.style.setProperty('--walk-scale', scale);
      el.classList.add('living-walk');
    }
    function route(el, options, scale, ignore = []) {
      return options.map(point).find(([x,y]) => openAt(x,y,el.offsetWidth*scale,el.offsetHeight*scale,[el,...ignore]));
    }
    const floor = [[.65,.51],[.34,.56],[.57,.53],[.43,.55],[.61,.56],[.39,.55],[.5,.58]];
    const bubbles = [[.665,.35],[.335,.35],[.69,.41],[.29,.42],[.61,.55],[.39,.57],[.18,.33],[.83,.33],[.66,.235],[.34,.235]];
    function placeButton(options) {
      const size = Math.max(50,screen.clientHeight*.145);
      const open = ([x,y]) => openAt(x,y,size,size,[extra]);
      const preferred = options.map(point).find(open);
      if (preferred) return preferred;
      // Nearby gaps vary with the current toys, scenery controls and caption length.
      for (const y of [.28,.35,.42,.49,.56,.63]) {
        for (const x of [.66,.34,.75,.25,.84,.16,.58,.42]) {
          const gap = point([x,y]);
          if (open(gap)) return gap;
        }
      }
    }
    function cue(label, icon, run, where = placeButton(bubbles)) {
      if (!where) return false;
      if (!extra) {
        extra = button(screen,'living-invite',label,icon,() => {});
      }
      extra.innerHTML = icon;
      delete extra.dataset.item;
      extra.setAttribute('aria-label',label);
      extra.style.left = where[0]+'px';
      extra.style.top = where[1]+'px';
      extra.onclick = () => {
        if (busy()) return clear();
        touched = performance.now();
        run();
      };
      return true;
    }
    function perform(name, script) {
      play(name);
      let at = 0;
      for (const [mood,ms,symbol,movement] of script) {
        const show = () => { pose(mood, movement, ms); float(symbol); };
        if (at) jobs(show, at); else show();
        at += ms;
      }
      jobs(() => { stopPose(); look(); }, at);
    }
    function idle() {
      const toys = [...screen.querySelectorAll('.toy[data-item]')];
      if (toys.length) lookAt(pick(toys));
      lastIdle = pick(Object.keys(idles).filter(name => name !== lastIdle));
      perform(lastIdle, idles[lastIdle]);
    }
    function roam() {
      // No looping patrol: a few steps with a pause, then both settle back to their spots.
      if (document.activeElement === hero) return idle();
      const order = stroll++%2 ? [1,0,3,2,5,4,6] : [0,1,2,3,4,5,6];
      const to = route(hero,order.map(i=>floor[i]),.55);
      if (!to) return idle();
      play('roam'); pose(p.weather === 1 ? 'sleepy' : 'curious', sway, 700);
      walk(hero,to,.55);
      jobs(() => {
        const foot = buddy && document.activeElement !== buddy && route(buddy, [[.57,.64],[.43,.62],[.53,.60],[.35,.55]],.91);
        if (foot) { walk(buddy,foot,.91); lookAt(buddy); }
      }, 760);
      jobs(() => pose('calm',lean,850), 2000);
      whenFree(clear, 3500);
    }
    function invite() {
      // Chase a toy that's already visible here; never pull one from a different place.
      const toss = [...screen.querySelectorAll('.toy[data-item]')].find(el =>
        ['ball','train','toy car','sled','frisbee'].includes(el.dataset.item));
      const icon = toss?.innerHTML || picture('ball');
      if (!cue('Roll a toy for Mochi',icon,() => fetchToy(icon))) return idle();
      if (toss) lookAt(toss);
      perform('invite',[['wave',1900,'',lean],['curious',3000]]);
      whenFree(clear, 11500);
    }
    function fetchToy(icon) {
      const focused = extra === document.activeElement;
      clear(false);
      play('fetch'); pose('curious');
      const lane = [[.59,.69],[.42,.69],[.64,.62],[.36,.62],[.7,.59],[.30,.59]];
      const takeTurns = throwCount++%2;
      if (takeTurns) lane.reverse();
      const size = Math.max(50,screen.clientHeight*.145), w = hero.offsetWidth*.55, h = hero.offsetHeight*.55;
      let landing, to;
      for (const end of lane) {
        const [x,y] = point(end);
        if (!openAt(x,y,size,size,[hero])) continue;
        const dx = (w/2+size/2+7)*(end[0] > .5 ? -1 : 1);
        const yCat = y-h*.33;
        to = [[x+dx,yCat],[x-dx,yCat]].find(([cx,cy]) => openAt(cx,cy,w,h,[hero]));
        if (to) { landing = [x,y]; break; }
      }
      const landed = () => retrieve(icon);
      if (!cue('Tap the toy to call Mochi',icon,landed,landing)) {
        if (focused) hero.focus({preventScroll:true});
        clear(); return idle();
      }
      if (focused) extra.focus({preventScroll:true});
      extra.classList.add('living-rolled');
      sound('boing');
      say(friend ? 'Roll it! We’ll bring it back.' : 'Roll it! I’ll bring it back.');
      lookAt(extra);
      const box = extra.getBoundingClientRect();
      if (!still()) extra.animate([
        {transform:`translate(${screen.clientWidth*.5-box.x-box.width/2}px, ${screen.clientHeight*.73-box.y-box.height/2}px) rotate(-210deg)`},
        {transform:'none'}
      ],{duration:550,easing:'ease-out'});
      courier = hero;
      if (landing) {
        const chase = () => {
          walk(hero,to,.55); pose('curious',hop,580);
          if (buddy && takeTurns) {
            const [x,y] = landing;
            const side = x > to[0] ? 1 : -1;
            const bx = x + side*(size/2+buddy.offsetWidth*.47+6), by = y-buddy.offsetHeight*.38;
            if (openAt(bx,by,buddy.offsetWidth*.94,buddy.offsetHeight*.94,[hero,buddy,extra])) {
              courier = buddy;
              walk(buddy,[bx,by],.94);
            }
          }
        };
        if (still()) chase(); else jobs(chase,230);
      }
      whenFree(landed, still() ? 950 : 1250);
    }
    function retrieve(icon) {
      if (!extra || !extra.classList.contains('living-rolled')) return;
      steps.forEach(stop=>stop()); steps.clear();
      extra.classList.replace('living-rolled','living-return');
      extra.setAttribute('aria-label','Mochi is bringing back the toy');
      extra.onclick = () => {};
      pose('proud',hop,760);
      carried = document.createElement('span');
      carried.className = 'living-carry'; carried.innerHTML = icon;
      carried.setAttribute('aria-hidden','true');
      courier.append(carried);
      remember('fetch');
      home(hero); home(buddy); look();
      jobs(() => {
        carried?.remove(); carried = null;
        extra.classList.remove('living-return');
        if (!cue('Roll it again',icon,() => fetchToy(icon))) return clear();
        pose('laugh');
        sound('bell'); say('Here it is! Again?');
        whenFree(clear, 10000);
      }, still() ? 550 : 850);
    }

    const peekScale = .49;
    function hidePlaces() {
      const furniture = [...screen.querySelectorAll('.furnishing')].filter(el => el.firstElementChild);
      const anchors = furniture.map(el => {
        const b = el.getBoundingClientRect();
        return [b.x+b.width*.5,b.y+b.height*.5,el];
      });
      const room = corners[p.room] || [];
      anchors.push(...room.map(([x,y]) => point([p.room === 'bedroom' && p.bedroom?.flip ? 1-x : x,y])));
      const w = hero.offsetWidth*peekScale, h = hero.offsetHeight*peekScale;
      // Only the area above the furniture is exposed. Validate that tap target, not the hidden body.
      return anchors.filter(([x,y]) => openAt(x,y-h*.25,w,h*.5,[hero,extra]));
    }
    function seek() {
      if (!hidePlaces().length || !cue('Play peekaboo with Mochi',art('search'),hide)) return idle();
      perform('seek',[['silly',2000,'',sway],['curious',2300]]);
      whenFree(clear, 10500);
    }
    function hide() {
      const focused = extra === document.activeElement;
      clear(false);
      const available = hidePlaces();
      if (!available.length) { if (focused) hero.focus({preventScroll:true}); return idle(); }
      const cover = available[hideSpot++%available.length];
      const [x,y,el] = cover;
      prop = el; prop?.classList.add('living-foreground');
      hiding = true; play('peekaboo'); pose('curious');
      hero.setAttribute('aria-label','Find Mochi');
      hero.style.setProperty('--peek','50%');
      walk(hero,[x,y],peekScale);
      hero.classList.add('living-hiding');
      if (focused) hero.focus({preventScroll:true});
      sound('pop'); say('Where am I?');
      whenFree(() => {
        clear(); perform('peekaboo',[['wave',1700,'💛',hop]]);
      }, 14000);
    }
    function found() {
      clear();
      remember('peekaboo');
      play('peekaboo'); pose('laugh',hop,900); float('💛');
      sound('yay'); say('Peekaboo! You found me!');
      cue('Hide again',art('search'),hide);
      whenFree(clear, 11000);
    }
    function surprise() {
      const name = local[p.room] && Math.random() < .6 ? local[p.room] : pick(Object.keys(surprises));
      const [mood,symbol,effect,line] = surprises[name];
      if (!cue(name,toyArt(name,symbol),() => {
        clear(); react(mood, symbol, effect); say(line);
      })) return idle();
      lookAt(extra);
      perform('surprise',[['surprised',950,'',hop],['curious',3700]]);
      whenFree(clear, 9500);
    }

    // A single shared picture per companion, local to this child; no counters, scores or timestamps.
    function record() {
      // A starred shared game takes precedence over our most recent one.
      const favourite = Array.isArray(p.scrapbook) && p.scrapbook.find(shot=>shot?.favourite &&
        Object.hasOwn(moments,shot.play) && Object.hasOwn(corners,shot.place) && !p.places?.includes(shot.place) &&
        Array.isArray(shot.items) && shot.items.some(item=>item?.[0] === 'pal' && item[1] === friend));
      if (favourite) return {kind:favourite.play,room:favourite.place};
      const m = p.sharedMoments?.[friend];
      return m && Object.hasOwn(corners,m.room) && !p.places?.includes(m.room) && Object.hasOwn(moments,m.kind) ? m : null;
    }
    function remember(kind, item) {
      if (!friend || memory.profile() !== p || p.places?.includes(p.room)) return;
      if (!p.sharedMoments || typeof p.sharedMoments !== 'object' || Array.isArray(p.sharedMoments)) p.sharedMoments = {};
      p.sharedMoments[friend] = {room:p.room,kind,...(item ? {item} : {})};
      memory.save();
    }
    function gift() {
      if (!cue(`Give ${friend} a gift`,picture('box'),passGift,placeButton([...bubbles].reverse()))) return;
      whenFree(clear, 12000);
    }
    function passGift() {
      steps.forEach(stop=>stop()); steps.clear();
      const item = pick(gifts);
      play('gift'); pose('love',lean,1100); float('💛');
      sound('hug'); say(`A present for ${friend}!`);
      extra.classList.add('living-received');
      const to = route(buddy,[[.5,.44],[.33,.52],[.67,.44],[.5,.6]],1);
      if (to) walk(buddy,to);
      extra.onclick = () => {};
      jobs(() => {
        extra.classList.remove('living-received');
        if (!cue(`Open ${friend}’s gift`,picture('box'),() => {
          steps.forEach(stop=>stop()); steps.clear();
          remember('gift',item);
          extra.dataset.item = item;
          pose('proud',hop,850);
          onePicture(picture(item),`${friend} brought you a ${item}!`);
        })) return clear();
        sound('bell'); say(`One for you, too!`);
        whenFree(clear, 12000);
      }, still() ? 350 : 850);
    }
    function onePicture(icon,line) {
      extra.innerHTML = icon;
      extra.setAttribute('aria-label','See our picture');
      extra.onclick = () => { sound('bell'); say(line); };
      sound('bell'); say(line);
      whenFree(clear, 4600);
    }
    function afterHug() {
      if (busy()) return;
      clear(false);
      const moment = record();
      jobs(() => {
        if (!moment || hugTurn++%2) return gift();
        const icon = picture(moment.kind === 'gift' && gifts.includes(moment.item) ? moment.item : moments[moment.kind]);
        if (!cue(`Remember with ${friend}`,icon,() => {
          steps.forEach(stop=>stop()); steps.clear();
          play('remember'); pose('love',lean,1000); float('💛');
          const line = {gift:'our presents',peekaboo:'peekaboo',fetch:'rolling the toy'}[moment.kind];
          onePicture(icon,`${friend} remembers ${line}!`);
        })) return;
        whenFree(clear, 12000);
      }, 450);
    }
    buddy?.addEventListener('click',afterHug);

    // Camera capture and replaying narration must see the moment before it is cleared.
    const observer = el => el?.matches('.bubble,.room-camera,.room-photo,.camera,[data-living-photo]');
    // Ordinary controls keep their pointer listeners; only the temporary peek uses Mochi's tap.
    function down(event) {
      const control = event.target.closest?.('button');
      fingers.add(event.pointerId);
      touched = performance.now();
      if (hiding && control === hero) { event.stopPropagation(); return; }
      if (control && control !== extra && !observer(control)) {
        if (control === hero || control === buddy) {
          // Don't snap a roaming button back out from under a finger. Its turn ends on release.
          if (!control.classList.contains('living-walk')) clear(false);
          else { removeExtra(false); steps.forEach(stop=>stop()); steps.clear(); }
        } else clear(false);
      }
      look(event.clientX,event.clientY); rest();
    }
    function move(event) {
      const now = performance.now();
      if (event.buttons) touched = now;
      if (now - moved < 45 || hiding) return;
      moved = now;
      look(event.clientX,event.clientY); rest();
    }
    function rest() { relax?.(); relax = after(look,2500); }
    function up(event) {
      if (!fingers.delete(event.pointerId)) return;
      touched = performance.now();
      if (!fingers.size && !hiding && !extra && (hero.classList.contains('living-walk') || buddy?.classList.contains('living-walk'))) {
        jobs(clear,560); // Hold position until the normal tap or hug has fired.
      }
    }
    function click(event) {
      const control = event.target.closest?.('button');
      touched = performance.now();
      if (hiding && control === hero) { event.stopPropagation(); found(); }
      else if (!event.detail && control && control !== extra && !observer(control)) clear(false);
    }
    function reset() { fingers.clear(); clear(); touched = performance.now(); }
    const listeners = {pointerdown:down,pointermove:move,click};
    for (const [type,fn] of Object.entries(listeners)) screen.addEventListener(type,fn,true);
    for (const type of ['pointerup','pointercancel']) window.addEventListener(type,up,true);
    window.addEventListener('resize',reset);
    window.addEventListener('blur',reset);
    motion.addEventListener('change',reset);
    cleanup(() => {
      for (const [type,fn] of Object.entries(listeners)) screen.removeEventListener(type,fn,true);
      for (const type of ['pointerup','pointercancel']) window.removeEventListener(type,up,true);
      window.removeEventListener('resize',reset);
      window.removeEventListener('blur',reset);
      motion.removeEventListener('change',reset);
      buddy?.removeEventListener('click',afterHug);
      nextBeat?.(); relax?.(); clear(false);
    });
    schedule(QUIET);
  };
})();
