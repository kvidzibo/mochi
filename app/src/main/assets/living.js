// Mochi's life between taps: watching, playing, inviting, hiding and noticing small surprises.
// Everything here is silent until a child responds, and every beat gives way to real play.
(() => {
  const QUIET = 6000, BUDDY_QUIET = 4500;
  const beats = ['idle','roam','invite','seek','surprise','nap','idle','roam','idle'];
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

  // Shared rules, with a different prop, gesture and voice for each friend.
  // Rule, invitation, art, motion, material, opening line.
  const styles = {
    Pip:    ['echo','Hop along','carrot','hop','rubber','Hop, hop! Copy the little beat.',[1,0,1]],
    Bruno:  ['pass','Share a teddy','teddy bear','cuddle','soft','I brought my teddy. Who shall we cuddle?'],
    Mimi:   ['pass','Roll with Mimi','ball','scoot','rubber','A teeny roll! Who shall catch it?'],
    Dodo:   ['pass','Float a duckling','duck','waddle','water','Quack! Float the duckling to a friend.'],
    Nala:   ['echo','Sway with Nala','bell','sway','metal','Ding, dong! Sway along with me.',[0,1,0]],
    Ziggy:  ['echo','Trot with Ziggy','train','trot','wood','Clip, clop! Copy my hoofbeats.',[0,0,1]],
    Coco:   ['echo','Clap with Coco','drum','trot','wood','Clap, clap! Your paws can play, too.',[1,1,0]],
    Luna:   ['lights','Find moon glimmers','moon','glide','glass','Hoo! Can you find the next glow?'],
    Bobo:   ['pass','Play puppy catch','frisbee','hop','rubber','Woof! Who gets the next catch?'],
    Tilly:  ['pass','Share a flower','tulip','cuddle','leaf','Let’s pass our flower, nice and easy.'],
    Ruby:   ['lights','Follow fox flickers','leaf','scoot','leaf','Follow the little fox trail!'],
    Poppy:  ['pass','Slide a snowball','snowflake','waddle','soft','Wheee! Slide it to a friend.'],
    Dragon: ['lights','Catch dragon sparks','star','glide','glass','A little spark! Where will it go?']
  };
  // Animate the picture, not the touch target. The visitor keeps its peek position.
  const gestures = {
    hop:    [600, {translate:'0 -21%', scale:'1.02 1.09'}, {translate:'0 0', scale:'1.12 .87'}],
    cuddle: [960, {scale:'1.08 .93', rotate:'-7deg'}, {scale:'1.08 .93', rotate:'4deg'}],
    scoot:  [480, {translate:'12% -5%', rotate:'10deg'}, {translate:'-5% 0', rotate:'-7deg'}],
    waddle: [660, {translate:'-8% -3%', rotate:'-12deg'}, {translate:'8% -4%', rotate:'12deg'}],
    sway:   [850, {rotate:'-10deg'}, {rotate:'10deg'}],
    trot:   [550, {translate:'-4% -12%', rotate:'-9deg'}, {translate:'5% -13%', rotate:'7deg'}],
    glide:  [880, {translate:'-3% -15%', rotate:'-8deg'}, {translate:'5% -10%', rotate:'5deg'}]
  };

  // A new room shouldn't repeat a lesson the child has already seen this session.
  const shownStrokes = new WeakSet(), shownTaps = new WeakSet();
  window.livingRoom = function livingRoom({screen,hero,button,after,cleanup,react,say,sound,busy,useToy}) {
    const p = memory.profile();
    if (p.places?.includes(p.room)) return;
    const buddy = screen.querySelector('.sidekick');
    const friend = buddy && (p.companion || 'Dragon');
    const style = Object.hasOwn(styles,friend) && styles[friend];
    const localName = places.find(place => place.id === p.room)?.friend;
    const visitor = screen.querySelector('.visitor') || [...screen.querySelectorAll('.toy:not([data-item])')]
      .find(el => el.getAttribute('aria-label') === localName);
    const palActors = [[buddy,friend],[visitor,localName]].filter(([el,name]) => el && Object.hasOwn(styles,name));
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const still = () => !p.motion || motion.matches;
    const fingers = new Set(), steps = new Set();
    let touched = performance.now(), moved = 0, nextBeat, relax, endDemo;
    let extra, hiding, prop, propButton, carried, posing, courier, beat = 0, lastIdle, stroll = 0, hideSpot = 0, throwCount = 0, hugTurn = 0;
    let quietTurn = 0, legacyBeat = 0, duet, choice, waiting, trail, pendingHug;
    const palPictures = new Map(), acting = new Map();
    const quiet = style ? BUDDY_QUIET : QUIET;
    const encore = roomEncore({screen,hero,buddy,button,after,cleanup,react,say,sound,busy});
    const encoreTouch = event => encore.active() || event.target.closest?.('.encore-play');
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
    function float(symbol, actor = hero) {
      if (!symbol) return;
      const bit = document.createElement('span');
      const box = actor.getBoundingClientRect();
      bit.className = 'living-bit';
      bit.textContent = symbol;
      bit.setAttribute('aria-hidden','true');
      bit.style.left = Math.min(screen.clientWidth - 35, box.right - box.width*.17) + 'px';
      bit.style.top = Math.max(0, box.top - box.height*.06) + 'px';
      screen.append(bit);
      jobs(() => bit.remove(), 1500);
    }
    // One articulated action at a time. Changing faces replaces the inner SVG, not this clock.
    let endAction;
    function action(name,ms) {
      endAction?.(); endAction = null;
      if (!name || still()) { delete hero.dataset.action; return; }
      hero.dataset.action = name;
      if (ms) endAction = after(() => action(null),ms);
    }
    function home(el) {
      if (el === hero && el.classList.contains('living-walk')) {
        faceTravel(el.offsetLeft + el.offsetWidth/2);
        action('walk',630);
      }
      el?.classList.remove('living-walk','living-hiding');
      for (const key of ['--walk-x','--walk-y','--walk-scale','--peek']) el?.style.removeProperty(key);
    }
    function stopPose() {
      endDemo?.(); endDemo = null;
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
      const hadFocus = extra === document.activeElement || choice === document.activeElement;
      extra.remove(); extra = null;
      choice?.remove(); choice = null;
      if (focus && hadFocus) hero.focus({preventScroll:true});
    }
    function clear(focus = true) {
      steps.forEach(cancel => cancel()); steps.clear();
      screen.querySelectorAll('.living-bit').forEach(el => el.remove());
      removeExtra(focus);
      stopDuet();
      stopPose(); look(); stopChase(); action(null);
      screen.classList.remove('living-toss');
      home(hero); home(buddy);
      if (hiding) hero.setAttribute('aria-label','Mochi');
      hiding = pendingHug = false;
      prop?.classList.remove('living-foreground'); prop = null;
      if (propButton) { propButton.hidden = false; propButton = null; }
    }
    function schedule(ms) {
      nextBeat?.();
      nextBeat = after(step, ms);
    }
    function step() {
      const wait = touched + quiet - performance.now();
      if (busy() || encore.active() || fingers.size || extra || duet || hiding || posing || hero.dataset.action ||
          screen.querySelector('.peek-game,.puppet-moment') || wait > 0) return schedule(Math.max(700, wait));
      // Encore gets first refusal, without consuming the next regular beat.
      // If it played, let the next due buddy or room beat have its full turn.
      if (quietTurn++ % 4 === 0 && encore.start()) return schedule(quiet);
      if (!style || beat++ % 3 !== 0 || !offerDuet()) {
        const kind = beats[legacyBeat++ % beats.length];
        if (kind !== 'idle' || !demonstrateGesture()) {
          ({idle,invite,surprise,seek,roam,nap})[kind]();
        }
      }
      schedule(quiet + Math.random()*1200);
    }

    const overlaps = (a,b,gap = 5) => a[0] < b[2]+gap && a[2]+gap > b[0] && a[1] < b[3]+gap && a[3]+gap > b[1];
    function controls(ignore) {
      return [...screen.querySelectorAll('button,[role="button"]')].filter(el => !ignore.includes(el))
        .map(el => el.getBoundingClientRect()).filter(b => b.width && b.height)
        .map(b => [b.left,b.top,b.right,b.bottom]);
    }
    function roomSpace(w, h, ignore) {
      const occupied = controls(ignore), right = screen.clientWidth-5, bottom = screen.clientHeight-5;
      return ([x,y]) => {
        const box = [x-w/2,y-h/2,x+w/2,y+h/2];
        return box[0] >= 5 && box[1] >= 5 && box[2] <= right && box[3] <= bottom &&
          !occupied.some(b => overlaps(box,b));
      };
    }
    function openAt(x, y, w, h, ignore = []) {
      return roomSpace(w,h,ignore)([x,y]);
    }
    const point = ([x,y]) => [x*screen.clientWidth,y*screen.clientHeight];
    // Measure from the moving kitten, not the centre of the room. A reversal can happen mid-stride.
    function faceTravel(x) {
      const b = hero.getBoundingClientRect();
      const dx = x - b.left - b.width/2;
      hero.style.setProperty('--travel', Math.max(-1, Math.min(1, dx/(b.width*.32))).toFixed(2));
    }
    function walk(el, [x,y], scale = 1, gait = 'walk') {
      if (el === hero) {
        faceTravel(x);
        action(gait,gait === 'jump' ? 800 : el.classList.contains('living-follow') ? 315 : 630);
      }
      el.style.setProperty('--walk-x', (x-el.offsetLeft-el.offsetWidth/2)+'px');
      el.style.setProperty('--walk-y', (y-el.offsetTop-el.offsetHeight/2)+'px');
      el.style.setProperty('--walk-scale', scale);
      el.classList.add('living-walk');
    }
    // Find a paw-sized destination near the finger, without covering other controls.
    // Snapshot the obstacles once per drag, not on every pointer event.
    const chaseScale = .49;
    function playground() {
      const size = hero.offsetWidth*chaseScale;
      const open = roomSpace(size,size,[hero]);
      const spots = [];
      for (let y=.37; y<=.68; y+=.05) {
        for (let x=.09; x<=.92; x+=.035) {
          const spot = point([x,y]);
          if (open(spot)) spots.push(spot);
        }
      }
      return spots;
    }
    function nearest(spots, target) {
      return spots.reduce((best,s) => !best || distance(s,target) < distance(best,target) ? s : best,null);
    }
    function bump(spot) {
      const reach = hero.offsetWidth*chaseScale*.58;
      for (const toy of screen.querySelectorAll('.toy[data-item]')) {
        const b = toy.getBoundingClientRect(), [x,y] = spot;
        if (Math.hypot(Math.max(b.left-x,x-b.right,0),Math.max(b.top-y,y-b.bottom,0)) > reach) continue;
        const tilt = x < b.left+b.width/2 ? 13 : -13;
        acting.get(toy)?.cancel();
        const wobble = toy.animate([0,tilt,-tilt*.6,tilt*.25,0].map(a=>({rotate:a+'deg'})),{duration:520});
        acting.set(toy,wobble);
      }
    }
    function toss(x,y,flight) {
      if (still() || busy() || fingers.size || encore.active() || screen.querySelector('.peek-game,.puppet-moment')) return false;
      clear(false);
      const target = nearest(playground(),[x,y-hero.offsetHeight*chaseScale*.34]);
      if (!target) return false;
      const [tx,ty] = target;
      screen.classList.add('living-toss');
      play('fetch'); pose('curious'); look(x,y);
      walk(hero,target,chaseScale,'run');
      flight(tx + Math.sign(x-tx)*hero.offsetWidth*chaseScale*.14,ty+hero.offsetHeight*chaseScale*.34,660);
      jobs(() => {
        action('skid',390); bump(target); pose('proud');
        carried = document.createElement('span');
        carried.className = 'living-carry';
        carried.setAttribute('aria-hidden','true');
        carried.innerHTML = picture('ball');
        courier = hero; hero.append(carried);
        remember('fetch'); sound('boing'); say('Caught it!');
      },640);
      jobs(() => { home(hero); look(); },1230);
      whenFree(clear,1950);
      return true;
    }

    let chase, sniffWait;
    function stopChase() {
      sniffWait?.(); sniffWait = chase = null;
      hero.classList.remove('living-follow');
    }
    function approach(fast) {
      const target = nearest(chase.spots,chase.at);
      if (!target) return;
      if (fast) chase.fast = performance.now();
      const gait = fast ? 'run' : 'walk';
      if (target === chase.target) {
        // Change cadence for the remaining steps, without restarting the arrival timer.
        if (['walk','run'].includes(hero.dataset.action)) hero.dataset.action = gait;
        return;
      }
      if (!chase.target) { play('chase'); pose('curious'); }
      chase.target = target;
      hero.classList.add('living-follow');
      walk(hero,target,chaseScale,gait);
    }
    function sniffSoon() {
      sniffWait?.();
      sniffWait = after(() => {
        if (!chase) return;
        if (!chase.target) approach(false);
        action('sniff');
      },620);
    }
    function follow(event) {
      const at = [event.clientX,event.clientY], now = performance.now();
      const travel = distance(at,chase.at);
      if (travel < 6) return;
      const fast = travel > Math.max(10,(now-chase.time)*screen.clientHeight*.002);
      chase.at = at; chase.time = now;
      approach(fast); sniffSoon();
    }
    function releaseChase(cancelled) {
      const {target,fast} = chase;
      sniffWait?.();
      chase = null;
      if (!target || cancelled) return clear(false);
      const leap = fast != null && performance.now()-fast < 400;
      if (leap) action('pounce',750);
      jobs(() => bump(target),leap ? 570 : 250);
      whenFree(clear,leap ? 1000 : 740);
    }

    function route(el, options, scale, ignore = []) {
      return options.map(point).find(([x,y]) => openAt(x,y,el.offsetWidth*scale,el.offsetHeight*scale,[el,...ignore]));
    }
    const floor = [[.65,.51],[.34,.56],[.57,.53],[.43,.55],[.61,.56],[.39,.55],[.5,.58]];
    const bubbles = [[.665,.35],[.335,.35],[.69,.41],[.29,.42],[.61,.55],[.39,.57],[.18,.33],[.83,.33],[.66,.235],[.34,.235]];
    function placeButton(options) {
      const size = Math.max(50,screen.clientHeight*.145);
      const open = roomSpace(size,size,[extra]);
      const preferred = options.map(point).find(open);
      if (preferred) return preferred;
      // Nearby gaps vary with the current toys, scenery controls and caption length.
      for (const y of [.28,.35,.42,.49,.56,.63]) {
        for (const x of [.66,.34,.75,.25,.84,.16,.58,.42]) {
          const gap = point([x,y]);
          if (open(gap)) return gap;
        }
      }
      return duetSpots(hero,[extra])[0];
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
    // Companion play is a guest in the room: no overlay, no intercepted actor taps,
    // and every temporary control fits outside the existing buttons.
    const center = el => {
      const b = el.getBoundingClientRect();
      return [b.left + b.width/2,b.top + b.height/2];
    };
    const chipSize = () => Math.max(50,screen.clientHeight*.145);
    const distance = ([a,b],[c,d]) => Math.hypot(a-c,b-d);
    function duetSpots(actor, ignore = []) {
      const origin = center(actor), size = chipSize();
      const spots = [...bubbles];
      for (let y = .235; y <= .727; y += .07) {
        for (let x = .09; x <= .92; x += .055) spots.push([x,y]);
      }
      const open = roomSpace(size,size,ignore);
      // Leave room for the talking bubble to grow when the player joins.
      return spots.map(point).filter(at => at[1]-size/2 >= screen.clientHeight*.19 && open(at))
        .sort((a,b) => distance(a,origin)-distance(b,origin));
    }
    function putChip(el, point) {
      [el.style.left,el.style.top] = point.map(n => n+'px');
    }
    const heroActor = [hero,'Mochi'];
    const players = [...palActors,heroActor];
    const actor = index => players[index%players.length];
    const duoArt = ([el,name]) => el === hero ? pet('happy',p.outfit) : name === 'Dragon' ? dragonArt(p) : pal(name);
    function gesture([el,name], mood = 'happy', move = styles[name]?.[3] || 'hop') {
      if (el === hero) return pose(mood === 'happy' ? 'laugh' : mood, move === 'cuddle' ? lean : move === 'sway' ? sway : hop, 640);
      let svg = el.querySelector('svg');
      if (!svg) return;
      acting.get(el)?.cancel();
      if (name !== 'Dragon') {
        const previous = palPictures.get(el);
        const original = previous?.sprite === svg ? previous.original : svg;
        const holder = document.createElement('template');
        holder.innerHTML = pal(name, true, mood);
        const sprite = holder.content.firstElementChild;
        svg.replaceWith(sprite);
        palPictures.set(el,{original,sprite});
        svg = sprite;
      }
      if (still()) return;
      const [duration,peak,settle] = gestures[move];
      const base = {translate:'0 0',scale:'1',rotate:'0deg'};
      acting.set(el, svg.animate([base,{...base,...peak},{...base,...settle},base],{duration,easing:'ease-in-out'}));
    }
    function stopDuet() {
      waiting?.(); waiting = null;
      trail?.remove(); trail = null;
      for (const animation of acting.values()) animation.cancel();
      acting.clear();
      for (const {original,sprite} of palPictures.values()) {
        if (still()) original.querySelectorAll('animateTransform').forEach(el => el.remove());
        sprite.replaceWith(original);
      }
      palPictures.clear();
      duet = null;
    }
    function duetWait(fn, ms) {
      waiting?.();
      waiting = after(() => {
        waiting = null;
        if (fingers.size) duetWait(fn,220);
        else fn();
      },ms);
    }
    function duetChip(el, label, icon, action) {
      el.setAttribute('aria-label',label);
      el.innerHTML = icon;
      el.onclick = () => {
        if (busy()) return clear();
        touched = performance.now();
        action();
      };
    }
    function chooseChip() {
      if (choice) return choice;
      let at = duetSpots(extra)[0];
      if (duet.kind === 'echo' && (!at || distance(at,center(extra)) > chipSize()*2.35)) {
        // If that invitation was in a pocket, try placing both beats close together.
        const slots = duetSpots(buddy,[extra]), size = chipSize();
        for (const origin of slots) {
          const neighbor = slots.find(point => {
            const d = distance(point,origin);
            return d < size*2.35 && !overlaps(
              [origin[0],origin[1],origin[0]+size,origin[1]+size],
              [point[0],point[1],point[0]+size,point[1]+size]);
          });
          if (neighbor) { putChip(extra,origin); at = neighbor; break; }
        }
      }
      if (!at) return null;
      choice = button(screen,'living-invite living-duet living-choice','','',() => {});
      putChip(choice,at);
      return choice;
    }
    function offerDuet() {
      const [kind,label,item] = style, icon = picture(item);
      const spot = duetSpots(buddy)[0];
      if (!spot || !cue(label,icon,joinDuet,spot)) return false;
      duet = {kind, icon, turn:0, holder:palActors[0], at:spot};
      extra.classList.add('living-duet','living-duet-offer');
      extra.dataset.duet = kind;
      extra.classList.toggle('living-tail-right',spot[0] < center(buddy)[0]);
      play('buddy-offer');
      lookAt(buddy); pose('curious');
      gesture(palActors[0]);
      jobs(() => gesture(actor(1)),520);
      duetWait(() => {
        // No guilt or spoken reminder: the pals just finish their play on their own.
        removeExtra();
        if (kind === 'pass') sendObject(icon,palActors[0],actor(1));
        gesture(actor(1));
        gesture(palActors[0]);
        float('💛',buddy);
        duetWait(clear,1100);
      },10500);
      return true;
    }
    function joinDuet() {
      waiting?.();
      steps.forEach(cancel => cancel()); steps.clear();
      extra.classList.remove('living-duet-offer');
      play('buddy-'+duet.kind);
      sounds.accent('duet');
      say(style[5]);
      if (duet.kind === 'echo') return echoPrompt();
      if (duet.kind === 'lights') return lightPrompt();
      passPrompt();
    }
    function nextDuet() { duetWait(() => finishDuet(false),14500); }
    function finishDuet(joined = true) {
      removeExtra();
      gesture(heroActor,'happy',style[3]);
      gesture(palActors[0],'happy');
      if (palActors[1]) gesture(palActors[1],'happy');
      float('💛',buddy);
      if (joined) say('That was lovely together!');
      duetWait(clear,1450);
    }
    function duetSound() {
      sounds.material(style[4]);
    }
    function echoPrompt() {
      const target = style[6][duet.turn];
      const other = chooseChip();
      const giveBeat = (chip,index) => {
        const label = index ? 'Double beat' : 'Little beat';
        chip.classList.toggle('living-answered',target === index);
        duetChip(chip,label,`<span class="living-note note-${index}">${index ? '♫' : '♪'}</span>`,() => {
          const turn = duet.turn;
          sounds.material(style[4]);
          sounds.note(index ? 4 : 0,.18);
          if (index) jobs(() => sounds.note(7,.18),145);
          gesture(heroActor,'happy',style[3]);
          gesture(actor(turn),'happy');
          lookAt(chip);
          float(index ? '♫' : '♪',actor(turn)[0]);
          if (index !== target) {
            // Our friend copies this beat, too. The outline stays as an invitation, not a penalty.
            say('A new beat! Now try the glowing one.');
            return nextDuet();
          }
          if (++duet.turn === 3) return finishDuet();
          say(duet.turn === 1 ? 'We played it together! Look for the next beat.' : 'One more little beat?');
          echoPrompt();
        });
      };
      giveBeat(extra,other ? 0 : target);
      if (other) giveBeat(other,1);
      gesture(actor(duet.turn),'surprised');
      lookAt(other && target ? other : extra);
      nextDuet();
    }
    function sendObject(icon, from, to) {
      trail?.remove();
      const [sx,sy] = center(from[0]), [tx,cy] = center(to[0]);
      const ty = cy + to[0].getBoundingClientRect().height*.25;
      const token = trail = document.createElement('span');
      token.className = 'living-pass-bit';
      token.setAttribute('aria-hidden','true');
      token.innerHTML = icon;
      token.style.left = tx+'px'; token.style.top = ty+'px';
      screen.append(token);
      if (!still()) {
        const x = sx-tx, y = sy-ty, low = ['cuddle','waddle','scoot'].includes(style?.[3]);
        token.animate([
          {transform:`translate(${x}px,${y}px) scale(.72)`},
          {transform:`translate(${x*.45}px,${y*.5 - (low ? 8 : 42)}px) rotate(${low ? 8 : 65}deg)`,offset:.55},
          {transform:'none',offset:.83},{transform:'scale(.9)',opacity:.65}
        ],{duration:800,easing:'ease-out'});
      }
      jobs(() => { token.remove(); if (trail === token) trail = null; },900);
    }
    function passPrompt() {
      const other = chooseChip();
      const recipients = [heroActor,...palActors].filter(a => a !== duet.holder);
      const show = (chip,to) => {
        const [el,name] = to;
        chip.classList.toggle('living-pass-visitor',el === visitor);
        const recipient = el === visitor && localName === friend ? `visiting ${name}` : name;
        duetChip(chip,`Pass ${style[2]} to ${recipient}`,
          `<span class="living-pass-face">${duoArt(to)}</span><span class="living-pass-toy">${duet.icon}</span>`,() => {
          const from = duet.holder;
          duet.holder = to;
          duetSound();
          gesture(from);
          gesture(to,'surprised');
          lookAt(to[0]);
          sendObject(duet.icon,from,to);
          if (++duet.turn === 3) return finishDuet();
          say(`${name} caught it! Who’s next?`);
          passPrompt();
        });
      };
      show(extra,recipients[0]);
      if (other && recipients[1]) show(other,recipients[1]);
      if (other && !recipients[1]) { other.remove(); choice = null; }
      nextDuet();
    }
    function lightPrompt() {
      extra.classList.add('living-glimmer');
      const guide = actor(duet.turn);
      lookAt(extra);
      duetChip(extra,`Follow ${friend}’s glow`,duet.icon,() => {
        duetSound();
        const next = actor(duet.turn + 1);
        gesture(guide,'surprised');
        gesture(next);
        sendObject(duet.icon,[extra],next);
        if (++duet.turn === 3) return finishDuet();
        const spot = duetSpots(next[0]).find(at => distance(at,duet.at) > chipSize()*1.25);
        if (spot) { duet.at = spot; putChip(extra,spot); }
        say(duet.turn === 1 ? 'There it goes! Find the next glow.' : 'One more little glimmer!');
        lightPrompt();
      });
      nextDuet();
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
    let idleTurn = 0, butterflyTurn = 0;
    function demonstrateGesture() {
      if (still() || focusedForKeys(hero)) return false;
      const tap = shownStrokes.has(p) || !!p.words['gentle touch']?.seen;
      if (tap && (shownTaps.has(p) || p.words.ears?.seen)) return false;
      const b = hero.getBoundingClientRect();
      const x = tap ? .27 : .55, y = tap ? .16 : .32;
      if (!openAt(b.x + b.width*x, b.y + b.height*y, b.width*(tap ? .2 : .55), b.height*.24, [hero])) return false;
      // Only the artwork moves. The target stays put and no input or learning is recorded.
      (tap ? shownTaps : shownStrokes).add(p);
      play(tap ? 'tap ear' : 'gentle stroke'); pose(tap ? 'curious' : 'love');
      const hand = document.createElement('span');
      hand.className = 'living-stroke';
      hand.setAttribute('aria-hidden','true');
      hand.innerHTML = `<svg viewBox="0 0 40 40" fill="none">
        <circle class="living-stroke-contact" cx="10" cy="8" r="6" stroke="#fff7d8" stroke-width="2.4"/>
        <path d="M22 36c-4-1-5-3-8-6l-6-6c-2-2 1-6 4-4l4 3-8-12c-3-4 2-7 5-4l8 10c0-3 4-4 6-1 1-2 5-2 6 1 2-1 5 1 5 4l-1 7c-1 5-6 10-11 9Z" fill="#fff7e5" stroke="#45776e" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>`;
      hero.append(hand);
      const cancel = new AbortController();
      // Even observers such as the camera and narration can dismiss this idle beat.
      for (const type of ['pointerdown','click','focusin']) {
        screen.addEventListener(type,stopPose,{capture:true,signal:cancel.signal});
      }
      const flick = tap && after(() => action('ear',440),650);
      const done = after(stopPose,2400);
      endDemo = () => {
        if (tap) { flick(); if (hero.dataset.action === 'ear') action(null); }
        done(); cancel.abort(); hand.remove();
      };
      return true;
    }
    const habits = ['stretch','roll','groom'];
    let habit = Math.floor(Math.random()*habits.length);
    function idle() {
      if (!still() && idleTurn++ % 2 === 0) {
        const name = habits[habit++ % habits.length];
        play(name); pose('happy'); action(name);
        return whenFree(clear,name === 'roll' ? 5100 : 3050);
      }
      const toys = [...screen.querySelectorAll('.toy[data-item]')];
      if (toys.length) lookAt(pick(toys));
      lastIdle = pick(Object.keys(idles).filter(name => name !== lastIdle));
      perform(lastIdle, idles[lastIdle]);
    }
    // A touch leaves focus behind indefinitely. Only keep a keyboard focus ring stationary.
    const focusedForKeys = el => el === document.activeElement && el.matches(':focus-visible');
    function nap() {
      const bed = screen.querySelector('.bedspread');
      if (!bed || still() || focusedForKeys(hero)) return idle();
      const flip = p.bedroom?.flip, scale = .41;
      const target = route(hero,[.19,.24,.14,.27,.29,.10,.084].map(x=>[flip ? 1-x : x,.315]),scale,[bed]);
      if (!target) return idle();
      play('bedtime'); pose('sleepy'); lookAt(bed);
      walk(hero,target,scale,'jump');
      jobs(() => { action('curl'); look(); float('💤'); },800);
      jobs(() => { home(hero); action('jump',800); },4350);
      whenFree(clear,5200);
    }
    function butterfly() {
      play('butterfly'); pose('curious');
      const wing = document.createElement('span');
      wing.className = 'living-bit living-butterfly';
      wing.setAttribute('aria-hidden','true');
      wing.innerHTML = toyArt('butterfly','🦋');
      hero.append(wing);
      look(0,0);
      jobs(() => { look(); action('sniff',1250); },1400);
      jobs(() => look(innerWidth,0),2850);
      whenFree(clear,4300);
    }
    function roam() {
      // No looping patrol: a few steps with a pause, then both settle back to their spots.
      if (focusedForKeys(hero)) return idle();
      const order = stroll++%2 ? [1,0,3,2,5,4,6] : [0,1,2,3,4,5,6];
      const to = route(hero,order.map(i=>floor[i]),.55);
      if (!to) return idle();
      play('roam'); pose(p.weather === 1 ? 'sleepy' : 'curious');
      walk(hero,to,.55);
      jobs(() => {
        const foot = buddy && !focusedForKeys(buddy) && route(buddy, [[.57,.64],[.43,.62],[.53,.60],[.35,.55]],.91);
        if (foot) walk(buddy,foot,.91);
        if (still()) return;
        bump(to);
        const pal = palActors[0];
        if (!pal) return;
        gesture(pal);
        jobs(() => {
          lookAt(pal[0]);
          sendObject(picture('ball'),heroActor,pal);
        },660);
        jobs(() => {
          gesture(pal,'proud');
          sendObject(picture('ball'),pal,heroActor);
        },1480);
        jobs(() => { pose('laugh'); action('skid',390); },2230);
      }, 760);
      if (!palActors.length || still()) jobs(() => pose('calm',lean,850), 2000);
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
          walk(hero,to,.55,'run'); pose('curious');
          jobs(() => { action('skid',390); bump(to); },630);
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
        const marker = screen.querySelector(`.prop-play[aria-controls="${el.id}"]`);
        return [b.x+b.width*.5,b.y+b.height*.5,el,marker];
      });
      const room = corners[p.room] || [];
      anchors.push(...room.map(([x,y]) => point([p.room === 'bedroom' && p.bedroom?.flip ? 1-x : x,y])));
      const w = hero.offsetWidth*peekScale, h = hero.offsetHeight*peekScale;
      // Only the area above the furniture is exposed. Validate that tap target, not the hidden body.
      // The chosen piece lends its own tap area to Mochi until the peek ends.
      return anchors.filter(([x,y,,marker]) => openAt(x,y-h*.25,w,h*.5,[hero,extra,marker]));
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
      const [x,y,el,marker] = cover;
      propButton = marker;
      if (propButton) propButton.hidden = true;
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
      if (!still() && ['bedroom','garden','forest','park','farm'].includes(p.room) && butterflyTurn++ % 2 === 0) return butterfly();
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
      if (busy() || encore.active()) return;
      clear(false);
      const moment = record();
      pendingHug = true;
      jobs(() => {
        pendingHug = false;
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

    // Touch feedback lives on the button so it survives the normal tap/purr redrawing the SVG.
    let touchPointer, endTouch;
    function clearTouch() {
      endTouch?.(); endTouch = null; touchPointer = null;
      delete hero.dataset.touch;
      delete hero.dataset.touchRelease;
    }
    function pressHero(event) {
      if (touchPointer != null || event.button !== 0) return;
      clearTouch();
      touchPointer = event.pointerId;
      const box = hero.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width, y = (event.clientY - box.top) / box.height;
      const side = x < .5 ? 'left' : 'right';
      // Match the room's tap regions; leave its nose/sneeze gesture alone.
      if (y < .22) hero.dataset.touch = `ear-${side}`;
      else if (y < .54 && x > .26 && x < .65) return;
      else hero.dataset.touch = y < .62 ? `cheek-${side}` : 'fur';
    }
    function releaseHero(event) {
      if (event.pointerId !== touchPointer) return;
      touchPointer = null;
      if (event.type !== 'pointerup' || still()) return clearTouch();
      if (hero.dataset.action === 'pet') hero.dataset.touch = 'fur';
      if (!hero.dataset.touch) return clearTouch();
      hero.dataset.touchRelease = '';
      endTouch = after(clearTouch,460);
    }

    // Camera capture and replaying narration must see the moment before it is cleared.
    const observer = el => el?.matches('.bubble,.room-camera,.room-photo,.camera,[data-living-photo]');
    // Only the temporary peek and belly roll borrow Mochi's normal tap.
    function down(event) {
      touched = performance.now();
      if (encoreTouch(event)) return;
      const control = event.target.closest?.('button');
      fingers.add(event.pointerId);
      if (hiding && control === hero) { event.stopPropagation(); return; }
      if (chase) clear(false);
      if (control === hero && hero.dataset.action === 'roll') {
        event.stopPropagation();
        clear(false); play('tickle'); pose('laugh'); action('tickle');
        sound('cat'); say('My belly is ticklish!'); float('💛');
        whenFree(clear,1050);
        return;
      }
      // Only open scenery starts a chase. Toy drags, multi-touch games and controls own their gestures.
      if (event.target === screen && fingers.size === 1 && !still() && !busy() && !hiding &&
          !pendingHug && !extra && !duet && !screen.querySelector('.peek-game,.puppet-moment')) {
        clear(false);
        screen.setPointerCapture(event.pointerId);
        chase = {id:event.pointerId,at:[event.clientX,event.clientY],time:touched,spots:playground()};
        sniffSoon();
      }
      if (control && control !== extra && control !== choice && !observer(control)) {
        if (control === hero || control === buddy) {
          // Don't snap a roaming button back out from under a finger. Its turn ends on release.
          if (!control.classList.contains('living-walk')) clear(false);
          else { removeExtra(false); steps.forEach(stop=>stop()); steps.clear(); }
        } else clear(false);
      }
      if (control === hero) pressHero(event);
      else if (touchPointer == null) clearTouch();
      look(event.clientX,event.clientY); rest();
    }
    function move(event) {
      const now = performance.now();
      if (event.buttons) touched = now;
      if (chase?.id === event.pointerId) follow(event);
      if (now - moved < 45 || hiding || encoreTouch(event)) return;
      moved = now;
      look(event.clientX,event.clientY); rest();
    }
    function rest() { relax?.(); relax = after(look,2500); }
    function up(event) {
      releaseHero(event);
      if (!fingers.delete(event.pointerId)) return;
      touched = performance.now();
      if (chase?.id === event.pointerId) return releaseChase(event.type === 'pointercancel');
      if (!fingers.size && !hiding && !extra && (hero.classList.contains('living-walk') || buddy?.classList.contains('living-walk'))) {
        jobs(clear,560); // Hold position until the normal tap or hug has fired.
      }
    }
    function click(event) {
      touched = performance.now();
      if (encoreTouch(event)) return;
      const control = event.target.closest?.('button');
      if (hiding && control === hero) { event.stopPropagation(); found(); }
      else if (!event.detail && control && control !== extra && control !== choice && !observer(control)) clear(false);
    }
    function reset() { fingers.clear(); clearTouch(); clear(); touched = performance.now(); }
    const listeners = {pointerdown:down,pointermove:move,lostpointercapture:releaseHero,click};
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
      nextBeat?.(); relax?.(); clearTouch(); clear(false); action(null);
    });
    schedule(quiet);
    return {action,toss};
  };
})();
