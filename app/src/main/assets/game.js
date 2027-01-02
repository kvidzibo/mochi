(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const screen = $('#screen'), scene = $('#scene');
  const {profile, learn, save} = memory;
  const {sound, note} = sounds;
  const games = [...puzzles, ...creative, ...feelingGames, ...phraseGames, concertGame];
  const calls = new Set(['cow','hen','chick','pig','sheep','goat','dog','duck','owl','bird','frog','lion','monkey']);
  const objects = places.flatMap(place => place.items);
  const object = name => objects.find(item => item.name === name);
  const room = () => places.find(place => place.id === profile().room);
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const sessionKey = 'mochi.session.1';
  let exits = [], previous, page = 0, selected, onBreak = false, elapsed = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(sessionKey));
    onBreak = saved?.onBreak === true;
    if (Number.isFinite(saved?.elapsed)) elapsed = saved.elapsed;
  } catch (_) { /* No stored session. */ }
  function checkpoint() {
    try { localStorage.setItem(sessionKey, JSON.stringify({elapsed,onBreak})); }
    catch (_) { /* Keep the reminder active in this session even if storage is full. */ }
  }
  let spoken = '', secondLanguage = false, paused = false, since = Date.now();
  let sessionScreen = true, backdrop;

  // Scope all callbacks to the screen that created them, including delayed voice cues.
  function cleanup(fn) { exits.push(fn); }
  const timers = new Set();
  function after(fn, ms) {
    let id, started, remaining = ms;
    const job = {
      start() {
        started = performance.now();
        id = setTimeout(() => { if (timers.delete(job)) fn(); }, remaining);
      },
      pause() {
        clearTimeout(id);
        remaining = Math.max(0, remaining - (performance.now() - started));
      },
      cancel() { clearTimeout(id); timers.delete(job); }
    };
    timers.add(job);
    if (!paused) job.start();
    return job.cancel;
  }
  function show(kind, back, html = '') {
    timers.forEach(job => job.cancel());
    for (const exit of exits.splice(0)) exit();
    sounds.stop();
    previous = back;
    sessionScreen = !['gate','parents','rest'].includes(kind);
    document.body.classList.toggle('quiet', !profile().motion);
    screen.className = kind;
    screen.innerHTML = html;
    spoken = '';
    hunt = null;
    drawScene();
    sounds.environment(kind === 'room' ? profile().room : null, profile().weather);
    return screen;
  }
  function drawScene() {
    const {room, weather, season, bedroom} = profile();
    const signature = [room, weather, season, JSON.stringify(bedroom)].join(':');
    if (signature === backdrop) return;
    backdrop = signature;
    scene.innerHTML = scenery(room, weather === 1, ['sun','sun','rain','snow'][weather], bedroom);
    scene.dataset.season = season;
    trailSky(profile());
  }
  function button(parent, cls, label, html, tap) {
    const el = document.createElement('button');
    el.className = cls;
    el.setAttribute('aria-label', label);
    el.innerHTML = html;
    el.onclick = tap;
    parent.append(el);
    return el;
  }
  function round(cls, label, symbol, tap) {
    return button(screen,'round '+cls, label, art(symbol, symbol), tap);
  }
  function say(text, voice = text, spanish = false) {
    const target = hunt?.target;
    if (target) {
      text = voice = `Find the ${target.name}!`;
      spanish = false;
    }
    spoken = voice;
    secondLanguage = spanish;
    const label = $('#line');
    if (label) {
      label.textContent = text;
      if (target && (hunt.helped || !canHear() || memory.level(target.name) === 1)) {
        label.insertAdjacentHTML('beforeend',toyArt(target.name,target.icon));
      }
      label.parentElement.classList.toggle('long', text.length > 38);
      label.parentElement.classList.toggle('very-long', text.length > 68);
    }
    sounds.say(voice, spanish);
  }
  function canHear() {
    return profile().voice && profile().voiceVolume !== 0 &&
      (window.MochiVoice ? MochiVoice.available(false) : window.speechSynthesis?.getVoices().some(v=>v.localService && v.lang.startsWith('en')));
  }
  function header(home = false) {
    if (home) round('left map','World map','map',worldMap);
    else round('left','Back','back',() => previous());
    button(screen, 'bubble', 'Hear again', art('sound') + '<span id="line" aria-live="polite"></span>',
      () => sounds.say(spoken, secondLanguage));
    round('right grown','Grown-ups','lock',() => gate());
  }
  function burst(symbol, target, number = 5) {
    if (!profile().motion || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = target.getBoundingClientRect();
    for (let i = 0; i < number; i++) {
      const spark = document.createElement('span');
      spark.className = 'burst';
      spark.style.left = rect.left + rect.width/2 + 'px';
      spark.style.top = rect.top + rect.height*.4 + 'px';
      spark.style.setProperty('--dx', (i - number/2 + .5)*7 + 'vh');
      spark.style.setProperty('--dy', -(15 + Math.random()*15) + 'vh');
      spark.textContent = i % 2 ? '✦' : symbol;
      spark.onanimationend = () => spark.remove();
      screen.append(spark);
    }
  }
  function animate(el,cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }
  const friend = () => friends.find(f => f.name === room().friend);
  const weatherIcons = ['☀️','🌙','🌧️','❄️'];
  const moods = ['happy','curious','silly','laugh','wave','love','proud'];
  let moodTimer, hunt;
  function seek() {
    const search = $('.search');
    const stop = !!hunt;
    $('.peek-game')?.remove();
    $('.puppet-moment')?.remove();
    screen.querySelectorAll('.toy').forEach(el=>el.classList.remove('guide'));
    search.setAttribute('aria-pressed',String(!stop));
    if (stop) {
      hunt = null;
      return say('Let’s explore!');
    }
    const target = memory.pick(room().items.slice(page*4,page*4+4));
    hunt = {target,helped:false};
    selected = null;
    learn(target.name,'seen');
    react('curious','🔎','bell');
    say('');
  }
  function answer(item,el) {
    const {target,helped} = hunt;
    if (item !== target) {
      if (!helped) learn(target.name,'miss');
      hunt.helped = true;
      const goal = [...screen.querySelectorAll('[data-item]')].find(b=>b.dataset.item===target.name);
      goal.classList.add('guide');
      animate(el,'pop');
      sound('pop');
      const line = `That’s ${item.name}. Find the ${target.name}!`;
      // Keep the request visible for the next tap, with a picture hint.
      say(''); sounds.say(line);
      return;
    }
    hunt = null;
    el.classList.remove('guide');
    $('.search').setAttribute('aria-pressed','false');
    learn(target.name,helped ? 'helped':'correct');
    react('proud',target.icon,'yay');
    animate(el,'pop');
    const line = `You found the ${target.name}!`;
    say(line);
  }
  let living;
  function react(mood, emoji, effect = 'pop') {
    const hero = $('#mochi');
    if (!hero) return;
    moodTimer?.();
    hero.innerHTML = pet(mood, profile().outfit);
    if (hero.dataset.action !== 'pet') hero.firstElementChild.classList.add('kitten-react');
    if (emoji) burst(emoji, hero);
    sound(effect);
    if (effect === 'bell' || calls.has(effect)) living?.action('ear',440);
    sounds.mood(mood);
    const reaction = hero.firstElementChild;
    moodTimer = after(() => {
      if (hero.firstElementChild === reaction) hero.innerHTML = pet('happy', profile().outfit);
    }, 3400);
  }
  function kitty() {
    const hero = button(screen, 'hero', 'Mochi', pet('happy', profile().outfit));
    hero.id = 'mochi';
    let rubs, lastX, lastY, pointer, purred, sniff, closeup, zoomTap;
    function release() {
      sniff?.();
      pointer = zoomTap = null;
      if (['pet','sniff'].includes(hero.dataset.action)) living?.action(null);
    }
    hero.onpointerdown = e => {
      if (pointer != null) return;
      hero.setPointerCapture(e.pointerId);
      pointer = e.pointerId; purred = false; rubs = 0;
      lastX = e.clientX; lastY = e.clientY;
      sniff = after(() => living?.action('sniff'),650);
    };
    hero.onpointermove = e => {
      if (e.pointerId !== pointer) return;
      rubs += Math.hypot(e.clientX-lastX,e.clientY-lastY);
      lastX = e.clientX; lastY = e.clientY;
      if (rubs < innerHeight*.05) return;
      sniff?.();
      const box = hero.getBoundingClientRect();
      hero.style.setProperty('--stroke',2*(lastX-box.left)/box.width-1);
      if (hero.dataset.action !== 'pet') living?.action('pet');
      if (!purred && rubs > innerHeight*.14) {
        purred = true;
        learn('gentle touch','seen'); react('love','💕','purr'); say('Purr, purr. Such gentle pats!');
      }
    };
    hero.onpointercancel = hero.onlostpointercapture = e => {
      if (pointer === e.pointerId) release();
    };
    hero.onpointerup = e => {
      if (pointer !== e.pointerId) return;
      const held = hero.dataset.action === 'sniff', rect = zoomTap || hero.getBoundingClientRect();
      release();
      if (purred || held) return;
      const y = (e.clientY - rect.top) / rect.height, x = (e.clientX - rect.left) / rect.width;
      const [part, line, mood, effect] = y < .22 ? ['ears','My ears hear you!','wave','bell'] :
        y < .54 && x > .26 && x < .65 ? ['nose','My nose! Ah… ah… achoo!','sneeze','sneeze'] :
        y < .62 ? ['cheeks','My soft cheeks!','love','cat'] :
        x > .75 ? ['tail','My tail wiggles!','silly','boing'] :
        y > .84 ? ['paws','High five! Touch my paws.','wave','pop'] : ['belly','My belly is ticklish!','laugh','cat'];
      learn(part, 'seen'); react(mood,'💛',effect); say(line);
      if (part === 'cheeks' || part === 'nose') {
        closeup?.cancel();
        // Enlarge the hit target along with the drawing. Remember where the child
        // touched before skipping the zoom, not where that feature lands afterwards.
        const zoom = [{scale:1},{scale:1.27,offset:.28},{scale:1.27,offset:.68},{scale:1}];
        closeup = glimpse(hero,zoom.map(frame => ({...frame,transformOrigin:'bottom center'})),1550,event => {
          if (event.target === hero && pointer == null) zoomTap = hero.getBoundingClientRect();
        });
      }
    };
    hero.onclick = e => { if (!e.detail) { say('Meow!'); react('happy','💕','cat'); } };
  }
  function pack(item) {
    const p = profile();
    p.bag = [item.name, ...p.bag.filter(n => n !== item.name)].slice(0, 8);
    save();
  }
  function carry(item) {
    pack(item);
    sound('bell');
    const bag = $('.backpack');
    bag.classList.add('full');
    burst(item.icon, bag, 3);
    say('In my bag: ' + item.name + '!');
  }
  const fx = { eat:'😋', wear:'💛', play:'⭐', wash:'🫧', sleep:'🌙', grow:'🌱', heal:'💗',
    sing:'🎵', fly:'✨', move:'💨', hug:'💕', splash:'💧' };
  function takeToy() {
    const toy = selected;
    selected = null;
    if (!toy || Date.now() - toy.time >= 7000) return null;
    $('.flying')?.remove();
    return toy;
  }
  function use(item, el, other, toss) {
    if (hunt) return answer(item,el);
    $('.puppet-moment')?.remove();
    $('.flying')?.remove();
    $('.peek-game')?.remove();
    const p = profile();
    const name = item.name;
    const prior = other || takeToy()?.item.name;
    const discovery = discoveries.find(d => d.place === p.room &&
      ((d.a === name && d.b === prior) || (d.b === name && d.a === prior)));
    selected = {item,el,time:Date.now()};
    learn(name,'seen');
    p.interests[name] = (p.interests[name] || 0) + 1;
    if (p.interests[name] > (p.interests[p.favorite] || 0)) p.favorite = name;
    // Throwing replaces the normal animation, not learning or a pending toy combination.
    if (!discovery && toss?.()) return save();
    if (el) animate(el, 'pop');
    if (discovery) {
      const key = discoveries.indexOf(discovery);
      if (!p.combinations.includes(key)) p.combinations.push(key);
      selected = null;
      const vignette = document.createElement('div');
      vignette.className = 'puppet-moment';
      vignette.innerHTML = discoveryBook.illustration(discovery);
      screen.append(vignette);
      after(()=>{
        if (!vignette.isConnected) return;
        vignette.remove();
        if (discovery.a === 'teddy bear' && discovery.b === 'ball' && page === 0) {
          catchWithMimi({screen,button,react,say});
        }
      },3100);
      react(discovery.mood, '✨', 'yay');
      say(discovery.line);
    } else {
      if (el && p.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches) playWithToy(el,item);
      if (['hat','scarf','bow','crown'].includes(name)) wear(name);
      if (name === 'moon' || name === 'sun') changeSky(name === 'moon' ? 1 : 0);
      const effect = calls.has(name) ? name : ({wash:'water',splash:'water',hug:'hug',eat:'eat',play:'boing',sing:'bell'})[item.effect];
      react(item.mood, fx[item.effect], effect);
      if (p.spanish && spanish[name] && prior === name) say(spanish[name], spanish[name], true);
      else say(`${name[0].toUpperCase()+name.slice(1)}. ${item.line}`);
    }
    save();
  }
  // Each action moves the actual toy to a different part of Mochi's body.
  function playWithToy(el, item) {
    const face = $('#mochi').getBoundingClientRect(), from = el.getBoundingClientRect();
    const [x,y,scale,angle] = ({
      eat: [.46,.52,.46,20], wear: [.4,.08,.9,-8], play: [.19,.8,.82,360],
      wash: [.66,.38,.68,20], sleep: [.2,.58,.7,-24], grow: [.68,.7,1.13,8],
      heal: [.36,.71,.6,-10], sing: [.21,.42,.83,18], fly: [.68,.05,.74,-15],
      move: [.85,.83,.85,360], hug: [.48,.74,.8,-12], splash: [.33,.33,.62,60]
    })[item.effect];
    const dx = face.x + face.width*x - (from.x + from.width/2);
    const dy = face.y + face.height*y - (from.y + from.height/2);
    const toy = document.createElement('div');
    toy.className = 'toy ghost'; toy.innerHTML = el.innerHTML;
    toy.style.cssText = `top:${from.y}px;left:${from.x}px;transform:none;transform-origin:center`;
    toy.classList.add('flying');
    screen.append(toy);
    const end = `translate(${dx}px,${dy}px) scale(${scale}) rotate(${angle}deg)`;
    const animation = toy.animate([
      {transform:'none'},
      {transform:`translate(${dx*.5}px,${dy*.5-face.height*.27}px) rotate(${angle*.5}deg)`,offset:.25},
      {transform:end,offset:.5}, {transform:end,opacity:1,offset:.8},
      {transform:end+' scale(.55)',opacity:0}
    ],{duration:1250,easing:'ease-in-out'});
    animation.onfinish = () => toy.remove();
  }
  // A short tap always works. Dragging to another toy, to Mochi or to the bag is optional.
  function draggable(el, item, throwBall) {
    let pointer, drag, hold, startX, startY, packed;
    el.onpointerdown = e => {
      if (pointer != null) return;
      pointer = e.pointerId; el.setPointerCapture(pointer);
      startX = e.clientX; startY = e.clientY; packed = false;
      hold = after(() => { carry(item); packed = true; }, 750);
    };
    el.onpointermove = e => {
      if (pointer !== e.pointerId || packed) return;
      if (!drag && Math.hypot(e.clientX-startX,e.clientY-startY) < 12) return;
      hold?.();
      if (!drag) {
        // Only the picture follows the finger. Cloning the button makes the
        // furniture layout move the drop target away from the dragged toy.
        drag = document.createElement('div');
        drag.className = 'toy ghost';
        drag.setAttribute('aria-hidden','true');
        drag.innerHTML = el.innerHTML;
        screen.append(drag);
      }
      drag.style.left = `${e.clientX}px`; drag.style.top = `${e.clientY}px`;
    };
    const cancel = () => { hold?.(); drag?.remove(); drag = null; pointer = null; };
    cleanup(cancel);
    el.onpointercancel = cancel;
    el.onpointerup = e => {
      if (pointer !== e.pointerId) return;
      const picture = drag;
      const hit = picture && document.elementFromPoint(e.clientX,e.clientY);
      const target = hit?.closest('button');
      cancel();
      if (packed) return;
      if (target?.classList.contains('backpack')) return carry(item);
      // Drop and tap use the same prop action. Don't also feed the toy to Mochi.
      if (!hunt && target?.classList.contains('prop-play')) {
        selected = {item,el,time:Date.now()};
        target.click();
        return;
      }
      const toss = item.name === 'ball' && hit === screen ? () => throwBall(picture,e.clientX,e.clientY) : null;
      use(item,el,target?.dataset.item,toss);
    };
    el.onclick = e => { if (!e.detail) use(item,el); };
  }
  function changeSky(weather) {
    const p = profile();
    p.weather = weather;
    $('.weather').textContent = weatherIcons[weather];
    screen.querySelector('.sky-play')?.remove();
    skyPlay(screen,weather,button,react,say,changeSky);
    sounds.environment(p.room, weather);
    drawScene();
  }
  function activityDock() {
    const dock = document.createElement('nav');
    dock.setAttribute('aria-label','Activities');
    screen.append(dock);
    const launcher = button(dock,'round launcher','Open activities',
      art('book') + art('music') + art('games') + toyArt('wand'), () => {
        dock.classList.add('expanded');
        previous = close;
        launcher.nextElementSibling.focus({preventScroll:true});
      });
    function close() {
      dock.classList.remove('expanded');
      previous = null;
      if (dock.contains(document.activeElement)) launcher.focus({preventScroll:true});
    }
    // Dismiss without swallowing the tap that starts a new game in the room.
    const outside = e => { if (previous === close && !dock.contains(e.target)) close(); };
    const escape = e => { if (previous === close && e.key === 'Escape') close(); };
    screen.addEventListener('pointerdown',outside,true);
    screen.addEventListener('keydown',escape);
    cleanup(() => {
      screen.removeEventListener('pointerdown',outside,true);
      screen.removeEventListener('keydown',escape);
    });
    return dock;
  }
  function playroom(message, ride) {
    if (onBreak) return rest();
    const p = profile();
    show('room', null);
    selected = null;
    header(true);
    round('search','Find a toy','search',seek).setAttribute('aria-pressed','false');
    round('weather','Change the weather',weatherIcons[p.weather], () => {
      changeSky((p.weather + 1) % 4); save();
      react(p.weather === 1 ? 'sleepy':'happy', weatherIcons[p.weather], p.weather === 2 ? 'water':'bell');
      say(['Hello, warm sunshine!','Good night, moon.','Drip, drop. It’s raining!','Brrr! Snowflakes!'][p.weather]);
    });
    kitty();
    cleanup(() => { living = null; });
    const throwBall = ballToss(screen,cleanup,(x,y,flight) => living?.toss(x,y,flight));
    room().items.slice(page*4, page*4+4).forEach((item,i) => {
      const el = button(screen,'toy spot'+i, item.name, toyArt(item.name,item.icon));
      el.dataset.item = item.name;
      draggable(el,item,throwBall);
    });
    const visitor = friend();
    if (page === 2) {
      button(screen,'toy spot2',visitor.name,pal(visitor.name), e => {
        if (!p.friends.includes(visitor.name)) p.friends.push(visitor.name);
        e.currentTarget.innerHTML = pal(visitor.name,true);
        save(); react(pick(moods),'❤️','hug'); say(`${visitor.name}! ${visitor.line}`);
      });
      button(screen,'toy spot3','Play here','🎁',() => activity(games[roomGames[p.room]],playroom));
    } else {
      button(screen,'visitor',`Play with ${visitor.name}`,`<span class="peek">${pal(visitor.name)}</span>`,
        ()=>activity(visits.find(v=>v.place===p.room),playroom));
    }
    if (p.room === 'garden') button(screen,'sprout-plot','My little garden',toyArt('plant pot','🪴'),()=>activity(gardenGame,playroom));
    if (p.room === 'bedroom') {
      const bed = button(screen,'bedspread','Decorate bedroom','',()=>activity(decorateGame, playroom));
      if (p.bedroom?.flip) bed.classList.add('reversed');
      if (p.pictures.length) {
        const frame = button(screen,'wall-painting','My pictures','<img alt="">',()=>activity(galleryGame,playroom));
        frame.firstChild.src = p.pictures[0];
      }
    }
    round('backpack' + (p.bag.length ? ' full':''),'My backpack','bag',backpack);
    const dock = activityDock();
    for (const [label,icon,open] of [['Story time','book',() => shelf('stories')],['Sing together','music',() => shelf('songs')],['Play games','games',hub]]) {
      button(dock,'round '+icon,label,art(icon),open);
    }
    button(dock,'round trips','Little trips',toyArt('train'),trips);
    living = addMagic({screen,dock,button,after,cleanup,sound,say,react,catalog,activity,playroom,changeSky,takeToy,ride,travel:visit,
      busy:()=>!!hunt, useToy:el=>use(object(el.dataset.item),el)});
    round('toys','More toys','toys',() => {
      page = (page+1)%3; sound('boing'); playroom(page === 2 ? `Hello, ${friend().name}!` : 'What can you find?');
    });
    say(message || (p.name ? `Hello, ${p.name}!` : 'Hi! I’m Mochi!'));
  }
  const roomGames = {bedroom:15,kitchen:22,bathroom:20,lounge:24,playroom:10,garden:31,farm:18,forest:1,
    beach:32,ocean:13,mountains:9,market:0,hospital:25,bakery:26,park:34,station:19,zoo:1,dreams:33,space:11,music:29};
  function enter(id) {
    const p = profile();
    p.room = id;
    p.visits[p.room] = (p.visits[p.room] || 0)+1;
    save(); page = 0;
  }
  // Arrival and close-ups never own the room: any touch skips and still plays.
  function glimpse(el, frames, duration, beforeSkip) {
    if (!profile().motion || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = el.animate(frames,{duration,easing:'ease-in-out'});
    const skip = event => { beforeSkip?.(event); animation.cancel(); };
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    screen.addEventListener('pointerdown',skip,true);
    reduced.addEventListener('change',skip);
    animation.onfinish = animation.oncancel = () => {
      screen.removeEventListener('pointerdown',skip,true);
      reduced.removeEventListener('change',skip);
    };
    return animation;
  }
  function visit(id,ride) {
    const place = places.find(p=>p.id === id && !profile().places.includes(id));
    if (place) travel(place,ride);
  }
  function travel(place,ride) {
    enter(place.id);
    sound('bell'); playroom(place.intro,ride);
    if (!screen.classList.contains('room')) return;
    if (ride) {
      // Keep the real room live under the ride. A tap skips both tracks.
      const wagon = document.createElement('div');
      wagon.className = 'jr-arriving';
      wagon.setAttribute('aria-hidden','true');
      wagon.innerHTML = toyArt(ride.vehicle);
      screen.append(wagon);
      const motion = glimpse(wagon,[{translate:'-52vw 0'}, {translate:'-22vw -3vh'},
        {translate:'0 0',offset:.56}, {translate:'6vw 0',offset:.78}, {translate:'52vw 0'}],1650);
      if (!motion) return wagon.remove();
      const remove = () => wagon.remove();
      motion.addEventListener('finish',remove);
      motion.addEventListener('cancel',remove);
      const seat = ride.vehicle === 'sled' ? 12 : 21;
      glimpse($('#mochi'),[{translate:`-52vw -${seat}vh`,scale:.48},{translate:`-22vw -${seat+3}vh`,scale:.48},
        {translate:`0 -${seat}vh`,offset:.56,scale:.48},{translate:`0 -${seat+3}vh`,offset:.74,scale:.63},
        {translate:'0 0',scale:1}],1650);
      return;
    }
    for (const actor of screen.querySelectorAll('#mochi,.sidekick')) {
      glimpse(actor,[{translate:'-30vw 0',scale:.65},{translate:'-15vw -5vh',scale:.82},
        {translate:'-6vw 0',scale:.92},{translate:'0 0',scale:1}],850);
    }
  }
  function worldMap() {
    const p = profile();
    const allowed = places.filter(place => !p.places.includes(place.id));
    const pos = Math.max(0, allowed.indexOf(room()));
    catalog('Where shall we go?',allowed,travel,playroom,Math.floor(pos/4),true);
  }
  function catalog(title,entries,open,back,section = 0,map = false) {
    const size = map ? 4 : 6, total = Math.ceil(entries.length / size);
    const draw = () => {
      show(map ? 'atlas' : 'shelf',back, '<div class="catalog-page"></div>');
      header(); say(title);
      const cards = $('.catalog-page');
      const items = entries.slice(section*size, section*size+size);
      if (map) cleanup(islandMap(cards,items,profile().room,open));
      else {
        cards.classList.add('cards');
        for (const entry of items) {
          const icon = entry.icon.startsWith('<svg') ? entry.icon : toyArt(entry.name,entry.icon);
          const illustrated = icon.startsWith('<svg');
          const thumb = entry.buddy ? pal(entry.buddy)+icon : icon;
          const classes = 'thumb' + (illustrated ? ' illustration':'') +
            (entry.buddy ? ' duo':'') + (entry.strip ? ' strip':'');
          const card = button(cards,'card',entry.name,`<span class="${classes}">${thumb}</span><span></span>`,() => {
            sound('pop'); open(entry,draw);
          });
          card.lastChild.textContent = entry.name;
          if (entry.badge) card.insertAdjacentHTML('afterbegin','<span class="card-badge" aria-hidden="true">'+entry.badge+'</span>');
        }
      }
      if (total > 1) {
        const change = dir => { section = (section + total + dir) % total; sound('pop'); draw(); };
        round('prev','Previous page','next',() => change(-1));
        round('forward','Next page','next',() => change(1));
        const dots = document.createElement('div'); dots.className = 'dots';
        for (let i=0; i<total; i++) dots.append(document.createElement(i === section ? 'b':'i'));
        screen.append(dots);
      }
    };
    draw();
  }
  function trips() {
    littleTrips.open({activities:[...games,...visits,...tales,...offscreen,gardenGame],
      show,header,say,button,activity,home:playroom,catalog,travel:enter});
  }
  function hub() {
    const entries = [
      ['Games',art('games'),()=>shelf('games')],['Visit friends',pal('Pip'),visitorShelf],
      ['Word garden',toyArt('sunflower','🌻'),wordGarden],['Animals',animalArt('elephant'),()=>explore.showAnimals({catalog,flashcards,activity,back:hub})],
      ['Play together',toyArt('kite','🪁'),()=>shelf('together')],['My bedroom',toyArt('bed','🛏️'),()=>activity(decorateGame,hub)],
      ['Discoveries',toyArt('camera'),()=>catalog('Our little discoveries',discoveryBook.cards(profile()),activity,hub)],
      ['Feelings',feelingGames[0].icon,()=>catalog('Let’s explore feelings!',feelingGames,activity,hub)],
      [studioGame.name,studioGame.icon,()=>activity(studioGame,hub)],
      [galleryGame.name,galleryGame.icon,()=>activity(galleryGame,hub)]
    ];
    if (!profile().places.includes('garden')) entries.splice(2,0,[gardenGame.name,toyArt('plant pot','🪴'),()=>activity(gardenGame,hub)]);
    if (profile().family.length) entries.unshift([family.game.name,family.game.icon,()=>activity(family.game,hub)]);
    catalog('Let’s play!', entries.map(([name,icon,tap])=>({name,icon,tap})), entry=>entry.tap(),playroom);
  }
  function visitorShelf() {
    const allowed = visits.filter(v=>!profile().places.includes(v.place));
    catalog('Who shall we play with?',allowed,(episode,back)=>{
      enter(episode.place);
      activity(episode,back);
    },hub);
  }
  function shelf(kind) {
    if (kind === 'stories') {
      const entries = [{name:'Make a story',icon:toyArt('wand'),books:storyWorkshop.creators(profile())}];
      const recent = storyWorkshop.library(profile());
      if (recent.length) entries.push({name:'Our stories',icon:toyArt('book'),books:recent});
      catalog('Story time',[...entries,...tales],(entry,back)=>{
        if (entry.books) catalog(entry.name,entry.books,activity,()=>shelf('stories'));
        else activity(entry,back);
      },playroom);
      return;
    }
    const [title, entries] = {games:['Pick a game!',games],songs:['Let’s sing!',[concertGame,...songs]],together:['Play with a grown-up',offscreen]}[kind];
    const preferred = kind === 'games' && profile().focus;
    const order = preferred && memory.focus[preferred];
    const sorted = order ? [...order.map(i=>games[i]), ...entries.filter((_,i)=>!order.includes(i))] : entries;
    catalog(title, sorted, activity, kind === 'games' || kind === 'together' ? hub : playroom);
  }
  function wear(outfit) {
    const p = profile();
    p.outfit = outfit;
    if (p.scarf && (!outfit || outfit === 'scarf')) p.scarf.worn = false;
  }
  function activity(game,back,onFinish) {
    show('activity', back, '<div id="board"></div>');
    header();
    const root = $('#board');
    let done = false;
    game.play({root, say, sound, note, learn, level: memory.level, stage: memory.stage(), after, cleanup, canHear,
      resting:() => onBreak,
      home:playroom,
      travel:visit,
      wear(outfit) { wear(outfit); save(); },
      pack(name) { pack(object(name)); },
      harvest() { profile().garden++; pack(object('strawberry') || berry); },
      finish(text) {
        if (done || !root.isConnected) return;
        done = true;
        if (onFinish) return onFinish(text);
        show('finish',back,'<div class="end-pet">'+pet('proud',profile().outfit)+'</div>');
        header(); say(text); sound('yay');
        round('again','Play again','🔄',()=>activity(game,back));
        round('home','Back to Mochi','🏡',()=>playroom());
      }
    });
  }
  const berry = {name:'strawberry',icon:'🍓',line:'A sweet red strawberry!',effect:'eat',mood:'happy'};
  function backpack() {
    const p = profile();
    const entries = p.bag.map(n=>object(n) || berry);
    if (p.garden) entries.unshift({name:'Bake together',icon:toyArt('cake'),bake:true});
    if (!entries.length) {
      show('finish',playroom,'<div class="end-pet">'+art('bag')+'</div>'); header();
      say('Hold a toy to put it in your bag!');
      round('home','Back to Mochi','🏡',()=>playroom());
      return;
    }
    catalog('My backpack', entries, entry => {
      if (entry.bake) return strawberryTrip();
      playroom(); use(entry);
    },playroom);
  }
  // A harvest lives across rooms: count berries, wash, bake, then share with a friend.
  function strawberryTrip() {
    const steps = [
      ['garden','One, two, three! Pick the strawberries.','strawberry','Three strawberries!','basket','strawberry'],
      ['kitchen','Wash the strawberries.','water','All clean!','strawberry','bowl'],
      ['bakery','Mix the berries into the cake.','spoon','A strawberry cake!','bowl','cake'],
      ['lounge','Give a slice to Bruno.','cake','Thank you for sharing!','Bruno','heart']
    ];
    const p = profile();
    const [id,cue,ingredient,response,before,result] = steps[p.journey];
    if (!p.places.includes(id)) p.room = id;
    page = 0; save();
    show('activity visiting',playroom,'<div id="board" class="journey"><div class="trip-picture"></div><div class="trip-tray"></div></div>');
    header(); say(cue);
    let left = p.journey ? 1:3;
    const display = $('.trip-picture'), tray = $('.trip-tray');
    display.innerHTML = before === 'Bruno' ? pal('Bruno') : toyArt(before);
    for (let i=0; i<(p.journey ? 1:3); i++) button(tray,'',`${ingredient} ${i+1}`,toyArt(ingredient),e => {
      e.currentTarget.disabled = true; note(8-left); left--;
      if (left) return say(left === 2 ? 'One!' : 'Two!');
      say(response);
      display.innerHTML = before === 'Bruno' ? pal('Bruno',true) : toyArt(result);
      animate(display,'pop');
      tray.innerHTML = `<span>${before === 'Bruno' ? toyArt('heart') : pet('proud',p.outfit)}</span>`;
      learn('strawberry','seen');
      p.journey = (p.journey+1)%steps.length;
      if (!p.journey) p.garden--;
      save(); after(()=>p.journey ? strawberryTrip() : playroom('That was delicious!'),2100);
    });
  }
  function wordGarden() {
    const groups = ['Around me', ...new Set(words.map(word=>word.group))];
    const entries = groups.map((name,i)=>{
      const list = i ? words.filter(w=>w.group===name) : objects;
      return {name, icon:list[0].icon, list};
    });
    const personal = explore.practiceWords();
    if (personal.length) entries.unshift({name:'My words',icon:explore.image(personal[0]),list:personal});
    entries.unshift({name:'First phrases',icon:phraseGames[0].icon});
    catalog('Which words shall we play with?',entries,({list},back)=>{
      if (list) flashcards(list,back,list===personal ? objects : []);
      else catalog('Let’s talk together!',phraseGames,activity,back);
    },hub);
  }
  function flashcards(list,back,extras=[]) {
    // Three short turns with a caregiver, choosing pictures based on earlier observations.
    const shown = new Set();
    function turn(n) {
      const poolOfTargets = list.filter(w=>!shown.has(w.name));
      const target = memory.pick(poolOfTargets.length ? poolOfTargets : list);
      shown.add(target.name);
      const size = 1 + memory.level(target.name);
      const options = [target];
      for (const source of [list,extras]) {
        const pool = source.slice();
        while (pool.length && options.length < size) {
          const item = pool.splice(Math.floor(Math.random()*pool.length),1)[0];
          if (options.some(o=>o.name === item.name || o.icon === item.icon)) continue;
          options.splice(Math.floor(Math.random()*(options.length+1)),0,item);
        }
      }
      show('activity',back,'<div id="board" class="choices"></div>'); header();
      let assisted = false, solved = false;
      const cue = 'Find: ' + target.name;
      say(cue);
      if (!canHear() || memory.level(target.name) === 1) {
        $('#line').insertAdjacentHTML('beforeend',explore.image(target));
      }
      learn(target.name,'seen');
      for (const item of options) {
        const choice = button($('#board'),'choice',item.name,explore.image(item),()=>{
          if (solved) return;
          if (target !== item) {
            if (!assisted) learn(target.name,'miss');
            assisted = true;
            say(`${item.name}. ${cue}!`); sound(calls.has(item.name) ? item.name : 'pop');
            $('.answer').classList.add('hint');
            return;
          }
          solved = true; learn(target.name,assisted ? 'helped':'correct');
          burst('🌟',choice); sound(calls.has(item.name) ? item.name : 'bell'); choice.classList.add('hint');
          const es = profile().spanish && spanish[item.name];
          if (es) say(`${item.name} · ${es}`,es,true);
          else say(item.name + '! ' + item.line);
          // Let narration finish at the child's pace, without automatic advancement.
          round('forward',n === 3 ? 'All done':'Another word','next',()=> n === 3 ? playroom('Lovely playing together!') : turn(n+1));
        });
        if (item === target) choice.classList.add('answer');
      }
    }
    turn(1);
  }
  function rest() {
    onBreak = true;
    checkpoint();
    show('rest',null,`<div class="end-pet">${pet('sleepy',profile().outfit)}</div>`);
    round('right grown','Grown-ups','lock',gate);
    const message = document.createElement('p'); message.textContent = 'Time for a cuddle. Bye for now!';
    screen.append(message); sounds.say(message.textContent);
  }
  function gate() {
    parents.open({show,cleanup,close:()=>playroom(),resume() {
      page = 0; elapsed = 0; since = Date.now(); onBreak = false; checkpoint(); playroom();
    }, onBreak});
  }
  function tick() {
    const now = Date.now();
    if (sessionScreen && !paused && profile().minutes) {
      elapsed += Math.max(0,now-since);
      checkpoint();
    }
    since = now;
    if (profile().minutes && elapsed >= profile().minutes*60000 && sessionScreen) rest();
  }
  setInterval(tick,1000);
  window.mochiBack = () => { if (!previous) return false; previous(); return true; };
  let pausedAnimations = [];
  window.mochiPause = () => {
    if (paused) return;
    tick(); paused = true; sounds.pause(true);
    timers.forEach(job=>job.pause());
    pausedAnimations = document.getAnimations().filter(animation=>animation.playState==='running');
    pausedAnimations.forEach(animation=>animation.pause());
  };
  window.mochiResume = () => {
    if (!paused) return;
    since = Date.now(); paused = false; sounds.pause(false);
    timers.forEach(job=>job.start());
    pausedAnimations.forEach(animation=>{ if (animation.playState==='paused') animation.play(); });
    pausedAnimations = [];
  };
  document.addEventListener('visibilitychange',()=>document.hidden ? window.mochiPause() : window.mochiResume());
  playroom();
})();
