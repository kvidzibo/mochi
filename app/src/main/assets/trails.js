// The wildlife trail can be tended in place. The wand still offers the close-up route.
(() => {
  'use strict';
  const toy = name => toyArt(name);
  const weather = ['sun','moon','rain','snowflake'];
  const skyNames = ['sunshine','moonlight','rain','snow'];
  const habitats = [
    {id:'pond', rooms:['farm','beach','bathroom'], name:'Lily pool', sky:2, mark:'puddle',
      work:[['Set a lily pad afloat','leaf'],['Plant some sheltering reeds','reeds']],
      animals:['frog','duck','snail','duck'], skyGuests:['duck','frog','snail','duck'], material:'water',
      secret:['rainbow','A tiny bubble made a rainbow in the lily pool!'] },
    {id:'grove', rooms:['forest','park','dreams'], name:'Lantern grove', sky:1, mark:'mushroom',
      work:[['Leave a hollow log for a little neighbor','log'],['Grow glowing mushrooms beside the log','mushroom']],
      animals:['hedgehog','hedgehog','owl','owl'], skyGuests:['squirrel','owl','snail','deer'], material:'wood',
      secret:['nest','A little nest was hiding in the hollow log!'] },
    {id:'meadow', rooms:['garden','mountains','playroom'], name:'Pocket meadow', sky:0, mark:'sunflower',
      work:[['Plant a patch of flowers','sprout'],['Grow another kind of flower','tulip']],
      animals:['butterfly','bee','ladybug','squirrel'], skyGuests:['bee','hedgehog','snail','squirrel'], material:'leaf',
      secret:['heart','Two little leaves grew into a heart!'] },
    {id:'coast', rooms:['beach'], name:'Shell cove', sky:2, mark:'shell',
      work:[['Make a shady cave in the sand','sandcastle'],['Leave a shell by the cave','shell']],
      animals:['crab','turtle','crab','turtle'], skyGuests:['turtle','crab','crab','turtle'], material:'water',
      secret:['star','A little sea star was tucked under our shell!'] },
    {id:'reef', rooms:['ocean'], name:'Coral nook', sky:0, mark:'oyster',
      work:[['Give the little fish a coral shelter','coral'],['Set an oyster beside the coral','oyster']],
      animals:['fish','turtle','octopus','jellyfish'], skyGuests:['fish','jellyfish','octopus','turtle'], material:'water',
      secret:['pearl','Peek! The oyster is showing us its pearl!'] },
    {id:'ridge', rooms:['mountains'], name:'Pine ridge', sky:3, mark:'mountain',
      work:[['Plant a pine in a sheltered spot','pine'],['Set down a little seed tray','seeds']],
      animals:['goat','deer','squirrel','penguin'], skyGuests:['goat','owl','deer','penguin'], material:'leaf',
      secret:['footprints','Look! Tiny footprints lead right to our seeds!'] }
  ];
  const signs = {farm:'tractor', beach:'sandcastle', bathroom:'bathtub', forest:'tree', park:'slide',
    dreams:'moon', garden:'sunflower', ocean:'wave', mountains:'mountain', playroom:'kite', bedroom:'bed'};
  const pins = new WeakMap();
  let redrawRoom;
  const season = p => [0,1,2,3].includes(p.season) ? p.season : 0;
  const allowed = (p,id) => !p.places.includes(id);
  const sky = (p,site) => site.id === 'meadow' && season(p) === 3 ? 3 : site.sky;
  const roomWeather = p => [0,1,2,3].includes(p.weather) ? p.weather : 0;
  const neighbor = (p,site,w = sky(p,site)) => w === sky(p,site) ? site.animals[season(p)] : site.skyGuests[w];
  const key = site => `${site.id}-${site.room}`;
  const record = value => value && typeof value === 'object' && !Array.isArray(value);
  const read = (p,field,site) => record(p[field]) && Object.hasOwn(p[field],key(site)) ? p[field][key(site)] : undefined;
  function write(p,field,site,value) {
    if (!record(p[field])) p[field] = {};
    p[field][key(site)] = value;
  }
  const stage = (p,site) => {
    const value = read(p,'habitats',site);
    return value === 1 || value === 2 ? value : 0;
  };
  const visits = (p,site) => {
    const count = p.visits?.[site.room];
    return Number.isSafeInteger(count) && count >= 0 && count < Number.MAX_SAFE_INTEGER ? count : 0;
  };
  // Positive values are the first visit with a surprise; zero means it was found.
  // Existing grown habitats without this field can show their surprise right away.
  const secretAt = (p,site) => {
    const at = read(p,'trailSecrets',site);
    return Number.isSafeInteger(at) && at >= 0 ? at : undefined;
  };
  function tend(p,site,n) {
    write(p,'habitats',site,n+1);
    if (n === 1) write(p,'trailSecrets',site,visits(p,site)+1);
    memory.save();
  }
  const grown = (p,site) => stage(p,site) === 2;
  const roomName = site => places.find(({id})=>id === site.room).name;
  function route(p) {
    const used = new Set();
    const open = habitats.flatMap(site => {
      const room = site.rooms.find(id=>allowed(p,id) && !used.has(id));
      if (!room) return [];
      used.add(room);
      return [{...site,room}];
    });
    if (open.length) return open;
    const room = places.find(({id})=>allowed(p,id))?.id;
    return room ? [{...habitats[0],room}] : [];
  }
  const current = (p,site) => p === memory.profile() && route(p).some(h=>key(h) === key(site));
  const badge = (p,site) => artFor(signs[site.room] || 'map') + `<span>${toy(weather[sky(p,site)])}</span>`;
  const directions = (p,site) => `Look for ${skyNames[sky(p,site)]} in the ${roomName(site)}.`;
  const trailIcon = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 20l28-9 28 9 28-9v65l-28 9-28-9-28 9Z" fill="#fff3cd" stroke="#76513e" stroke-width="4" stroke-linejoin="round"/><path d="M36 11v65m28-56v65" stroke="#e9c88a" stroke-width="3"/><path d="M19 69Q20 48 43 59Q64 68 70 42" fill="none" stroke="#65a984" stroke-width="4" stroke-dasharray="3 6" stroke-linecap="round"/><path d="M71 49Q55 39 60 21Q80 22 78 40Q83 27 95 27Q94 44 71 49Z" fill="#88ca79" stroke="#457c57" stroke-width="3" stroke-linejoin="round"/><circle cx="19" cy="69" r="6" fill="#f39c87" stroke="#a75d50" stroke-width="2"/></svg>';
  const log = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 61Q6 43 21 34L71 24Q94 26 92 52Q95 67 81 74L31 83Z" fill="#bd8157" stroke="#754935" stroke-width="4"/><path d="M19 49L75 37M39 73l41-9" stroke="#e5a472" stroke-width="4" stroke-linecap="round"/><ellipse cx="27" cy="60" rx="17" ry="22" fill="#e9ac78" stroke="#754935" stroke-width="4"/><ellipse cx="27" cy="61" rx="9" ry="14" fill="#795343"/></svg>';
  const reeds = '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="84" rx="43" ry="11" fill="#abcf85" stroke="#649369" stroke-width="3"/><path d="M27 81Q39 57 30 30M49 82Q43 53 53 16M65 84Q61 66 72 40" fill="none" stroke="#51895f" stroke-width="4" stroke-linecap="round"/><path d="M29 66Q16 53 13 44q21 3 28 25M48 77Q49 55 67 46Q69 61 48 77m19 1q12-21 25-19q-6 17-25 19" fill="#82bf72" stroke="#51895f" stroke-width="3"/><path d="M29 37l-3-13m27 1 4-15m15 38 5-12" stroke="#96694b" stroke-width="8" stroke-linecap="round"/></svg>';
  const pine = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M44 73h12v19H44z" fill="#a27453" stroke="#735744" stroke-width="3"/><path d="M50 7Q38 27 25 35l11 2Q22 54 15 56l14 4Q20 75 8 79q42 12 84 0Q80 75 71 60l14-4Q74 51 64 37l11-2Q60 25 50 7Z" fill="#77b79b" stroke="#467c6e" stroke-width="3" stroke-linejoin="round"/><path d="M50 9Q38 28 31 31q17 4 29-4ZM63 42q-17 8-30 6l-9 7q22 7 44-8ZM29 69q25 6 47-3l8 10q-34 12-64 2Z" fill="#f9ffff"/></svg>';
  const seeds = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M8 70Q13 44 33 41Q57 31 90 46Q96 58 89 78Q49 94 8 70Z" fill="#d9a475" stroke="#8a614c" stroke-width="4"/><path d="M15 61Q29 42 59 43q18 0 27 5q-18 8-39 3q-16 15-32 10" fill="#fffefa"/><ellipse cx="49" cy="68" rx="27" ry="12" fill="#a7745a"/><path d="M33 68q-6-8 1-9q10 2 6 10q-3 2-7-1m15 2q-2-10 5-10q8 5 2 11q-4 3-7-1m15-1q1-8 8-7q5 5-2 10q-6 2-6-3" fill="#ffdb93" stroke="#845c40" stroke-width="2"/></svg>';
  const artFor = name => ({log,reeds,pine,seeds})[name] || toy(name);
  const soundFor = site => site.material === 'water' ? 'water' : 'bell';
  function workAt(p,site,w) {
    if (site.id === 'meadow' && (w === 3 || season(p) === 3)) {
      return [['Plant a tree for shelter','pine'],['Tuck seeds in a sheltered nook','seeds']];
    }
    return site.work;
  }
  function plantsAt(p,site,w) {
    if (site.id === 'pond') return [pads,reeds];
    if (site.id === 'grove') return [log,toy('mushroom')];
    if (site.id === 'meadow' && (w === 3 || season(p) === 3)) return [pine,seeds];
    if (site.id === 'meadow') return season(p) === 1 ? ['sunflower','tulip'].map(toy) : ['tulip','sunflower'].map(toy);
    return site.work.map(([,icon])=>artFor(icon));
  }
  const nextSite = (p,site) => route(p).find(h=>!grown(p,h) && key(h) !== key(site));
  function nextRoom(p,site) {
    const sites = route(p), here = sites.findIndex(h=>key(h) === key(site));
    if (here < 0) return;
    const onward = sites.slice(here+1).concat(sites.slice(0,here));
    return onward.find(h=>!grown(p,h)) || onward.find(h=>secretAt(p,h) !== 0) || onward[0];
  }
  const enabled = (ctx,p,site) => current(p,site) && ctx.root.isConnected;
  function travel(ctx,p,site) {
    if (!enabled(ctx,p,site)) return;
    pins.set(p,key(site));
    ctx.travel(site.room);
  }
  function button(root,cls,label,html,tap) {
    const el = document.createElement('button');
    el.type = 'button'; el.className = cls; el.setAttribute('aria-label',label);
    el.innerHTML = html; el.onclick = tap; root.append(el);
    return el;
  }
  function tile(p,site) {
    const w = sky(p,site);
    return scenery(site.room, w === 1, ['sun','sun','rain','snow'][w], p.bedroom) +
      `<span class="trail-tile-sign">${badge(p,site)}</span>`;
  }
  window.trailGame = {name:'Little wildlife trail',icon:trailIcon,play(ctx) {
    const {root,say} = ctx, p = memory.profile(), sites = route(p);
    pins.delete(p);
    root.classList.add('trail-map');
    const next = sites.find(site=>!grown(p,site));
    const row = document.createElement('div');
    row.className = `trail-route${sites.length > 3 ? ' trail-route-long' : ''}`; root.append(row);
    for (const site of sites) {
      const label = `${roomName(site)}: ${skyNames[sky(p,site)]}`;
      if (site === next || grown(p,site)) {
        button(row,`trail-tile${site === next ? ' trail-next' : ''}`,label,tile(p,site) +
          (grown(p,site) ? `<span class="trail-stamp">${toy(neighbor(p,site))}</span>` : ''),()=>travel(ctx,p,site));
      } else {
        const sketch = document.createElement('div'); sketch.className = 'trail-tile trail-future';
        sketch.innerHTML = tile(p,site); sketch.setAttribute('aria-hidden','true'); row.append(sketch);
      }
    }
    say(next ? directions(p,next) : 'Our little wildlife trail is ready. Let’s visit!');
  }};

  window.trailRoom = ctx => {
    const p = memory.profile();
    const site = route(p).find(h=>h.room === p.room);
    if (site && pins.get(p) === key(site)) pinnedClue(ctx,p,site);
    else {
      pins.delete(p);
      if (site) roomHabitat(ctx,p,site);
    }
  };
  // The original wand route is a weather clue followed by a close-up of the habitat.
  function pinnedClue(ctx,p,site) {
    const {screen,button:roomButton,changeSky,activity,playroom,cleanup,say,sound,busy} = ctx;
    const clue = roomButton(screen,'trail-clue','','',()=>{
      if (!current(p,site) || pins.get(p) !== key(site) || busy()) return;
      if (p.weather !== sky(p,site)) {
        changeSky(sky(p,site)); memory.save(); sound(soundFor(site));
        say('Look! A little door opened.');
      } else {
        pins.delete(p);
        sound('pop'); activity({play:inner=>playHabitat(inner,p,site)},playroom);
      }
    });
    function refresh(profile) {
      if (profile !== p || !current(p,site) || pins.get(p) !== key(site) || p.room !== site.room) {
        clue.hidden = true;
        return;
      }
      const ready = p.weather === sky(p,site);
      clue.hidden = false;
      clue.classList.toggle('trail-ready',ready);
      clue.setAttribute('aria-label',ready ? `Open the secret ${site.name}` : `Call the ${skyNames[sky(p,site)]}`);
      clue.innerHTML = ready ? toy('door')+`<span>${toy(grown(p,site) ? neighbor(p,site) : site.mark)}</span>` :
        toy(weather[sky(p,site)])+`<span>${toy('door')}</span>`;
    }
    redrawRoom = refresh; refresh(p);
    cleanup(()=>{ if (redrawRoom === refresh) redrawRoom = null; clue.remove(); });
  }
  window.trailSky = p => redrawRoom?.(p);

  function roomHabitat(ctx,p,site) {
    const {screen,button:roomButton,cleanup,say,sound,busy} = ctx;
    const valid = () => screen.classList.contains('room') && p.room === site.room && current(p,site);
    const live = () => patchButton.isConnected && valid() && !busy();
    const patchButton = roomButton(screen,'trail-clue trail-room-patch','','',()=>{
      if (!live()) return;
      const n = stage(p,site), w = roomWeather(p), name = neighbor(p,site,w);
      if (n < 2) {
        tend(p,site,n);
        sounds.material(site.material);
        refresh(p,true);
        say(n === 0 ? `${workAt(p,site,w)[1][0]}!` : `Hello, little ${name}!`);
      } else if (canFindSecret()) {
        write(p,'trailSecrets',site,0);
        memory.save();
        sounds.accent('nature');
        refresh(p,true,true);
        say(site.secret[1]);
      } else {
        refresh(p,true);
        sound('hug'); say(`Hello, little ${name}!`);
      }
    });
    patchButton.dataset.trailSite = site.id;
    const sign = roomButton(screen,'trail-room-sign','','',()=>{
      if (!live() || !grown(p,site)) return;
      const next = nextRoom(p,site);
      if (!next) return;
      pins.delete(p); ctx.travel(next.room);
    });
    // A single sign is enough when the ride and wildlife path lead to the same room.
    ctx.updateTrailSign = () => {
      const next = grown(p,site) && nextRoom(p,site);
      sign.hidden = !next || next.room === ctx.rideGoal;
      if (next) {
        sign.setAttribute('aria-label',`Follow the clue to ${roomName(next)}`);
        sign.innerHTML = artFor(signs[next.room] || 'map') + `<span>${art('next')}</span>`;
      }
    };
    function canFindSecret() {
      const at = secretAt(p,site);
      return at === undefined || (at > 0 && visits(p,site) >= at);
    }
    function refresh(profile,animate = false,reveal = false) {
      if (profile !== p || !valid()) {
        patchButton.hidden = true;
        sign.hidden = true;
        return;
      }
      const n = stage(p,site), w = roomWeather(p), animal = neighbor(p,site,w);
      const work = workAt(p,site,w), plants = plantsAt(p,site,w);
      const secret = n === 2 && canFindSecret();
      const found = n === 2 && secretAt(p,site) === 0;
      patchButton.hidden = false;
      patchButton.dataset.sky = weather[w];
      patchButton.dataset.season = season(p);
      patchButton.dataset.stage = n;
      patchButton.setAttribute('aria-label',n < 2 ? work[n][0] : secret ? `Find the secret at ${site.name}` : `Say hello to the ${animal}`);
      patchButton.innerHTML = '<span class="trail-mini-ground"></span><span class="trail-mini-weather"></span>' +
        `<span class="trail-mini-bed">${n > 0 ? plants[0] : artFor(site.mark)}</span>` +
        (n === 2 ? `<span class="trail-mini-bed trail-mini-bed-two">${plants[1]}</span>` : '') +
        `<span class="trail-mini-focus${animate ? ' trail-mini-bounce' : ''}">${reveal ? artFor(site.secret[0]) : n < 2 ? artFor(work[n][1]) : toy(animal)}</span>` +
        `<span class="trail-mini-sky">${toy(weather[w])}</span>` +
        (secret || found ? `<span class="trail-mini-secret">${toy(secret ? 'star' : site.secret[0])}</span>` : '') +
        (animate ? '<span class="trail-mini-glimmer"></span>' : '');
      ctx.updateTrailSign();
    }
    redrawRoom = refresh; refresh(p);
    cleanup(()=>{ if (redrawRoom === refresh) redrawRoom = null; patchButton.remove(); sign.remove(); });
  }

  const scenes = {
    pond: '<path fill="#9ad4de" d="M0 0h1000v520H0z"/><path fill="#83bf93" d="M0 244Q155 94 395 210Q605 75 1000 239V520H0Z"/><path fill="#b7d88f" d="M0 289Q338 189 1000 253V520H0Z"/><path d="M77 382Q100 318 260 309Q432 300 494 276Q638 225 811 303Q970 364 876 418Q786 480 542 486Q221 504 101 454Q55 432 77 382Z" fill="#81d9e0" stroke="#539eab" stroke-width="7"/><path d="M133 383h72m102 55h109m217-114h71m-83 99h84m77-41h40" fill="none" stroke="#d5f5f1" stroke-width="6" stroke-linecap="round"/>',
    grove: '<path fill="#4f5986" d="M0 0h1000v520H0z"/><path fill="#f7e4a0" d="M821 90a36 36 0 1 0 40 54q-47 6-40-54"/><path fill="#477674" d="M0 277Q289 164 500 241Q761 159 1000 281V520H0Z"/><path fill="#679582" d="M0 401Q554 255 1000 367V520H0Z"/><path fill="#49645e" d="M0 0h149Q139 69 110 139Q104 271 181 423Q103 454 0 427ZM1000 0H905Q902 125 919 180Q920 341 863 414Q937 447 1000 417Z"/><path fill="#73938c" d="M53 95Q83 227 76 350Q98 288 97 226Q103 165 53 95m913 43q-27 130-21 213q-22-94 21-213"/>',
    meadow: '<path fill="#b9e8ef" d="M0 0h1000v520H0z"/><circle cx="808" cy="100" r="52" fill="#ffdfa0"/><path class="trail-hills" d="M0 296Q229 117 437 255Q682 138 1000 234V520H0Z"/><path class="trail-ground" d="M0 338Q543 246 1000 319V520H0Z"/><path d="M0 461Q327 420 491 473Q738 518 1000 452V520H0Z" fill="#fff7db" opacity=".23"/>'
  };
  const snowOrRain = (snow) => Array.from({length:35},(_,i)=>{
    const x = (i * 173 + 61) % 1000, y = (i * 79 + 25) % 305;
    return snow ? `<circle cx="${x}" cy="${y}" r="${2+i%4}"/>` : `<path d="M${x} ${y}l-5 13"/>`;
  }).join('');
  function backdrop(p,site) {
    const w = sky(p,site);
    if (!scenes[site.id]) return scenery(site.room,w === 1,['sun','sun','rain','snow'][w],p.bedroom);
    const stars = 'M255 86h8m-4-4v8m79 72h12m-6-6v12m90-94h14m-7-7v14m77 21h6m-3-3v6m162 39h12m-6-6v12m43-74h8m-4-4v8';
    const shrubs = 'M-47 7Q-52-12-32-17Q-31-38-10-36Q1-53 18-36Q35-41 39-26Q58-27 58 7Z';
    const grass = 'M-13 0q-3-12-13-16m13 16q5-15 15-14M8 2q2-12 11-15m-11 15q-3-9-10-10';
    const meadow = w === 3 ? ['#dae9e9','#bbd2d5','#a7c1c3'] : ['#c8df92','#9cc77d','#85ac69'];
    const colors = site.id === 'grove' ? ['#57847c','#7ca692','#7cac94'] : meadow;
    const accents = (site.id === 'grove' ? [[93,340],[186,304],[835,330],[898,363]] :
      [[75,309],[171,267],[817,278],[936,334]]).map(([x,y],i)=>
      `<path d="${shrubs}" transform="translate(${x} ${y}) scale(${.64+i%2*.37})" fill="${colors[i%2]}"/>`).join('')+
      [[43,462],[146,486],[215,413],[748,451],[924,465],[958,398],[435,482],[558,397]].slice(0,site.id === 'pond' ? 2 : 8).map(([x,y],i)=>
      `<path d="${grass}" transform="translate(${x} ${y}) scale(${.7+i%3*.22})" fill="none" stroke="${colors[2]}" stroke-width="4" stroke-linecap="round"/>`).join('');
    const details = site.id === 'pond' ? '<path d="M604 326q44-25 98-16q27 4 23 18q-6 16-55 20q-58 3-69-9q-5-6 3-13Z" fill="#abd28b" stroke="#65a582" stroke-width="4"/><g fill="#a1bba8"><ellipse cx="136" cy="332" rx="24" ry="8"/><ellipse cx="104" cy="350" rx="17" ry="7"/><ellipse cx="868" cy="432" rx="32" ry="8"/><ellipse cx="905" cy="423" rx="15" ry="6"/></g>' : '';
    return `<svg viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">${scenes[site.id]}${accents}${details}`+
      (w === 1 ? `<path d="${stars}" fill="none" stroke="#ffe995" stroke-width="4" stroke-linecap="round"/>` : '')+
      (w >= 2 ? `<g fill="#fffefa" stroke="#eafbff" opacity=".66" stroke-width="2.5" stroke-linecap="round">${snowOrRain(w === 3)}</g>` : '')+'</svg>';
  }
  const pads = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M47 56l36-22q27 27 1 41q-28 16-62 3Q-9 66 12 44q19-19 60-15Z" fill="#80c56c" stroke="#4c8c65" stroke-width="4"/><path d="M22 62q10 12 28 10" fill="none" stroke="#cbe78e" stroke-width="4" stroke-linecap="round"/><path d="M50 54q-18 0-26-19q12-2 20 4q-4-12 6-22q12 10 7 22q8-7 20-4q-7 19-27 19Z" fill="#fba8c8" stroke="#a95479" stroke-width="3"/></svg>';
  function patch(root,cls,html) {
    const el = document.createElement('span'); el.className = 'trail-patch '+cls;
    el.innerHTML = html; el.setAttribute('aria-hidden','true'); root.append(el);
  }
  function playHabitat(ctx,p,site) {
    const {root,say,sound} = ctx;
    if (!enabled(ctx,p,site)) return;
    const s = season(p), w = sky(p,site);
    const frames = plantsAt(p,site,w);
    if (site.id === 'grove') frames[1] += toy('mushroom');
    const work = workAt(p,site,w);
    root.classList.add('trail-habitat',`trail-${site.id}`,`trail-season-${s}`);
    const scene = document.createElement('div'); scene.className = 'trail-landscape';
    scene.innerHTML = backdrop(p,site); root.append(scene);
    const props = document.createElement('div'); props.className = 'trail-props'; root.append(props);
    function draw(moveFocus = false) {
      props.replaceChildren();
      const n = stage(p,site);
      for (let i=0; i<n; i++) patch(props,'trail-bed-'+i,frames[i]);
      if (n < 2) {
        const [line,icon] = work[n];
        const action = button(props,`trail-tend trail-bed-${n}`,line,artFor(icon),()=>{
          if (!enabled(ctx,p,site) || stage(p,site) !== n) return;
          tend(p,site,n); sound(n ? 'yay' : soundFor(site)); draw(document.activeElement === action);
        });
        if (moveFocus) action.focus();
        say(line+'!');
        return;
      }
      const animal = neighbor(p,site);
      const greeting = `A ${animal} found a home here!`;
      const friend = button(props,'trail-neighbor',`Say hello to the ${animal}`,toy(animal),()=>{
        if (!enabled(ctx,p,site)) return;
        friend.classList.remove('trail-hello'); void friend.offsetWidth; friend.classList.add('trail-hello');
        sound('hug'); say(greeting);
      });
      const next = nextSite(p,site);
      if (next) button(props,'trail-next-stop',`Follow the clue to ${roomName(next)}`,badge(p,next),()=>travel(ctx,p,next));
      else button(props,'trail-next-stop','Back to Mochi',pet('proud',p.outfit),()=>{
        if (!enabled(ctx,p,site)) return;
        pins.delete(p);
        ctx.home();
      });
      if (moveFocus) friend.focus();
      say(next ? `${greeting} ${directions(p,next)}` : greeting);
    }
    draw();
  }
})();
