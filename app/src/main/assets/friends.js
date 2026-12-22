// Pretend play with friends: a party, a little theatre and a two-player adventure on one screen.
(() => {
  'use strict';
  const names = ['Pip','Bruno','Mimi','Dodo','Nala','Ziggy','Coco','Luna','Bobo','Tilly','Ruby','Poppy'];
  const cast = ['Mochi',...names];
  const pick = list => list[Math.floor(Math.random()*list.length)];
  const mix = list => list.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
  const svg = (body, box = '0 0 100 100') => `<svg aria-hidden="true" viewBox="${box}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const ink = '#6a3f33';
  const check = svg('<path d="M16 52L40 76L86 24" fill="none" stroke="#2e957f" stroke-width="13"/>');
  // The travelling companion comes first, then friends already met, then everyone else.
  const familiar = () => {
    const p = memory.profile();
    return [...new Set([p.companion,...(p.friends || []),...names])].filter(n=>names.includes(n));
  };
  const meet = name => {
    const {friends} = memory.profile();
    if (names.includes(name) && !friends.includes(name)) friends.push(name);
  };
  const button = (parent, cls, label, html, tap) => {
    const el = document.createElement('button');
    el.className = cls; el.setAttribute('aria-label',label); el.innerHTML = html; el.onclick = tap;
    parent.append(el);
    return el;
  };
  const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  // Timers that a newer tap can replace, so replies always belong to the latest action.
  const timeline = ctx => {
    let jobs = [];
    return {later:(fn,ms)=>jobs.push(ctx.after(fn,ms)), clear() { jobs.forEach(stop=>stop()); jobs = []; }};
  };

  // Hats sit at the origin, centred on the top of a 200-unit character.
  const hats = {
    party: `<path d="M-27 6L2-58L29 6Q0 15-27 6Z" fill="#a196ed"/><path d="M-19-10L17-24M-24 1L25-9" stroke="#ffe15a" stroke-width="7"/><circle cx="2" cy="-58" r="9" fill="#f87372"/>`,
    doctor: `<path d="M-42 6L-36-28Q0-44 36-28L42 6Q0-7-42 6Z" fill="#fff"/><path d="M0-29V-7M-11-18H11" stroke="#f05f62" stroke-width="8"/>`,
    baker: `<path d="M-32-12C-66-22-49-58-26-48C-18-72 18-72 26-48C49-58 66-22 32-12Z" fill="#fff"/><path d="M-34-14H34L32 9Q0 0-32 9Z" fill="#ffe9c9"/><path d="M-13-18V-34M13-18V-34" stroke="#dcc4aa"/>`,
    firefighter: `<path d="M-40 0Q-38-50 0-50T40 0Z" fill="#ef5c55"/><path d="M-60 6Q0-20 60 6Q0 18-60 6Z" fill="#d8443f"/><path d="M0-42L15-34Q15-14 0-8Q-15-14-15-34Z" fill="#ffd34f"/>`,
    royal: `<path d="M-38 4L-47-38L-20-20L0-52L20-20L47-38L38 4Q0-7-38 4Z" fill="#ffd34f"/><circle cx="0" cy="-16" r="7" fill="#f87372"/><circle cx="-24" cy="-10" r="4" fill="#62b6ee"/><circle cx="24" cy="-10" r="4" fill="#62b6ee"/>`,
    pilot: `<path d="M-46-10Q-46-46 0-46T46-10L38 2H-38Z" fill="#4776ad"/><path d="M-38 2Q0-14 38 2Q30 18 0 14T-38 2Z" fill="#2f4766"/><path d="M-25-24L-6-20L0-28L6-20L25-24L10-10H-10Z" fill="#ffd34f"/>`,
    farmer: `<path d="M-32-4Q-34-46 0-46T32-4Z" fill="#ffd982"/><path d="M-68 2Q0-22 68 2Q0 24-68 2Z" fill="#f4bd59"/><path d="M-32-14Q0-26 32-14V-5Q0-17-32-5Z" fill="#ef6b5e"/>`
  };
  const hatArt = hat => svg(`<g stroke="${ink}" stroke-width="3">${hats[hat]}</g>`,'-72 -76 144 100');
  function figure(name, mood = 'happy', hat = '') {
    const joy = mood === 'joy' || mood === 'love';
    const body = name === 'Mochi'
      ? pet(mood === 'joy' ? 'laugh' : mood, hat ? '' : memory.profile().outfit)
      : pal(name,joy,joy ? 'happy' : mood);
    if (!hat) return body;
    const top = {Pip:47, Mochi:33, Nala:36, Mimi:33, Coco:33}[name] || 29;
    return body + `<svg class="fr-hat" aria-hidden="true" viewBox="0 0 200 200" stroke-linecap="round" stroke-linejoin="round">
      <g transform="translate(100 ${top}) scale(.92)" stroke="${ink}" stroke-width="3">${hats[hat]}</g></svg>`;
  }
  const song = (ctx, notes, gap = 260) => notes.forEach((n,i)=>ctx.after(()=>ctx.note(n),i*gap));

  /* A party: choose, invite, arrange the table, serve wishes, then pour tea or blow out candles. */
  const parties = {
    tea: {foods:['cookie','sandwich','strawberry'], decor:['tulip','sunflower','lamp','teddy bear','cake']},
    birthday: {foods:['cupcake','juice','doughnut'], decor:['balloon','ribbon','box','tulip','teddy bear']}
  };
  const candle = svg(`<path class="fr-flame" d="M50 2Q72 27 50 42Q28 27 50 2Z" fill="#ffd34f" stroke="#f08c39" stroke-width="4"/>
    <path d="M50 40V52" stroke="${ink}" stroke-width="4"/><rect x="37" y="51" width="26" height="48" rx="6" fill="#8fd8f2" stroke="${ink}" stroke-width="4"/>
    <path d="M38 70L62 60M38 86L62 76" stroke="#fff" stroke-width="6"/>`);
  const cup = full => svg(`<path d="M72 44Q98 40 92 62Q86 76 66 74" fill="none" stroke="${ink}" stroke-width="7"/>
    <path d="M14 34H78Q80 84 46 84T14 34Z" fill="#fff6ec" stroke="${ink}" stroke-width="4"/>
    <ellipse cx="46" cy="35" rx="32" ry="10" fill="${full ? '#c9783f' : '#f3dccb'}" stroke="${ink}" stroke-width="4"/>
    ${full ? '<path d="M36 20q-7-8 0-15M54 20q-7-8 0-15" fill="none" stroke="#fff" stroke-width="5"/>' : '<path d="M36 58q10-13 20 0q-10 14-20 0" fill="#f79aa4"/>'}`);

  function party(ctx) {
    const {root, say, sound} = ctx, p = memory.profile(), time = timeline(ctx);
    root.className = 'friends-play fr-party';
    root.innerHTML = '<div class="fr-seats"></div><div class="fr-table"></div><div class="fr-tray"></div>';
    const [seats,table,tray] = root.children;
    const old = p.party || {};
    let kind, guests = [], decor = [], chairs = {}, next;
    const people = () => ['Mochi',...guests];
    const mood = (name, feeling, hop = true) => {
      const chair = chairs[name];
      if (!chair) return;
      chair.firstChild.innerHTML = figure(name,feeling,kind === 'birthday' && name === guests[0] ? 'party' : '');
      if (hop) restart(chair.firstChild,'fr-hop');
    };
    const settle = () => people().forEach(name=>mood(name,'happy',false));
    function seat() {
      seats.replaceChildren(); chairs = {};
      for (const name of people()) {
        chairs[name] = button(seats,'fr-seat',name,'<span class="fr-figure"></span>',()=>{ mood(name,'joy'); sound(name === 'Mochi' ? 'cat' : 'hug'); });
        mood(name,'happy',false);
      }
    }
    function forward(label, go) {
      next?.remove();
      next = button(root,'fr-next',label,check,()=>{ next.remove(); next = null; time.clear(); sound('bell'); go(); });
    }
    function choose() {
      say('Tea party or birthday party?');
      seat();
      [['tea','Tea party',cup(true)],['birthday','Birthday party',toyArt('cake')]].forEach(([id,label,art])=>
        button(tray,'fr-pick fr-big',label,art,()=>{ kind = id; sound('bell'); invite(); }));
    }
    function invite() {
      say(kind === 'tea' ? 'Who is coming to tea?' : 'Whose birthday is it? Invite friends!');
      tray.replaceChildren();
      const usual = (Array.isArray(old.guests) ? old.guests : []).filter(n=>names.includes(n));
      const list = [...new Set([p.companion,...usual,...familiar()])].filter(n=>names.includes(n)).slice(0,6);
      list.forEach(name=>{
        const card = button(tray,'fr-pick','Invite '+name,pal(name),()=>{
          if (guests.includes(name)) guests = guests.filter(n=>n !== name);
          else if (guests.length === 3) { say('The table is full. Lovely!'); return restart(next,'fr-hop'); }
          else guests.push(name);
          const here = guests.includes(name);
          card.setAttribute('aria-pressed',here);
          seat(); sound(here ? 'hug' : 'pop');
          if (here) {
            meet(name); mood(name,'joy');
            const host = guests.length > 1 ? guests[guests.length-2] : 'Mochi';
            mood(host,'joy');
            say(`${host} says: Hello, ${name}!`);
          }
          if (!guests.length) { next?.remove(); next = null; }
          else if (!next) forward('Set the table',arrange);
        });
        card.setAttribute('aria-pressed',false);
      });
    }
    function place(name, x) {
      const item = {name,x}; decor.push(item);
      let start, moved = false;
      const el = button(table,'fr-decor','Move or remove '+name,toyArt(name),()=>{
        if (moved) { moved = false; return; }
        decor.splice(decor.indexOf(item),1); el.remove(); sound('pop');
      });
      el.style.left = x+'%';
      el.onpointerdown = e=>{ start = e.clientX; moved = false; el.setPointerCapture(e.pointerId); };
      el.onpointermove = e=>{
        if (start == null || (!moved && Math.abs(e.clientX-start) < 10)) return;
        const box = table.getBoundingClientRect();
        moved = true; item.x = Math.max(6,Math.min(94,(e.clientX-box.left)/box.width*100));
        el.style.left = item.x+'%';
      };
      el.onpointerup = el.onpointercancel = ()=>{ start = null; };
      restart(el,'fr-hop');
    }
    function arrange() {
      settle(); say('Make the table pretty!'); tray.replaceChildren();
      const spots = [50,26,74,10,90,38,62];
      parties[kind].decor.forEach(name=>button(tray,'fr-pick','Put '+name+' on the table',toyArt(name),()=>{
        if (decor.length >= spots.length) return say('So many pretty things!');
        place(name,spots.find(x=>!decor.some(d=>Math.abs(d.x-x) < 8)) ?? 50);
        const fan = pick(guests); mood(fan,'joy'); sound('bell');
        say(`${fan} likes the ${name}!`);
      }));
      forward('Serve the food',()=>{
        p.party = {guests:guests.slice()}; memory.save();
        table.querySelectorAll('button').forEach(b=>{ b.disabled = true; });
        serve();
      });
    }
    function serve() {
      settle(); tray.replaceChildren();
      const {foods} = parties[kind], order = mix(foods), wishes = new Map(guests.map((g,i)=>[g,order[i%order.length]]));
      const bubble = {};
      wishes.forEach((food,name)=>{
        bubble[name] = document.createElement('span');
        bubble[name].className = 'fr-wish'; bubble[name].innerHTML = toyArt(food);
        chairs[name].append(bubble[name]);
        chairs[name].setAttribute('aria-label',`${name} would like ${food}`);
      });
      const hint = () => { const [name,food] = [...wishes][0]; say(`${name} would like: ${food}.`); };
      hint();
      foods.forEach(food=>button(tray,'fr-pick','Serve '+food,toyArt(food),()=>{
        time.clear(); settle(); seats.querySelectorAll('.fr-plate').forEach(el=>el.remove());
        const name = [...wishes.keys()].find(n=>wishes.get(n) === food);
        if (!name) {
          mood('Mochi','joy'); sound('eat'); say(`Mochi has a nibble. Yum, ${food}!`);
          time.later(()=>wishes.size ? hint() : finale(),2300);
          return;
        }
        wishes.delete(name); bubble[name].className = 'fr-plate'; restart(bubble[name],'fr-hop');
        mood(name,'joy'); sound('eat'); say(`${name} says: ${food}! Thank you!`);
        // Friends look after one another: each guest offers the next one a taste.
        const near = people()[(people().indexOf(name)+1)%people().length];
        time.later(()=>{
          bubble[name].remove();
          const treat = document.createElement('span'); treat.className = 'fr-plate'; treat.innerHTML = toyArt(food);
          chairs[near].append(treat); mood(near,'love'); sound('hug');
          say(`${name} shares with ${near}.`);
          time.later(()=>{ treat.remove(); settle(); wishes.size ? hint() : finale(); },2300);
        },1900);
      }));
    }
    function finale() {
      tray.replaceChildren(); time.clear(); settle();
      root.classList.add('fr-finale');
      kind === 'tea' ? pour() : blow();
    }
    function celebrate(line, ending) {
      people().forEach(name=>mood(name,'joy')); sound('yay'); say(line);
      ctx.after(()=>song(ctx,[7,7,9,7,12,11]),500);
      ctx.after(()=>ctx.finish(ending),3600);
    }
    function pour() {
      say('Pour some tea for everyone!');
      let left = people().length;
      people().forEach((name,i)=>{
        const el = button(tray,'fr-cup','Pour tea for '+name,cup(false),()=>{
          el.disabled = true; el.innerHTML = cup(true); restart(el,'fr-hop');
          sound('water'); mood(name,'joy');
          if (--left) say(i ? `${name} says: Mmm, warm!` : 'Sip, sip!');
          else celebrate('Clink, clink! Cheers, friends!','What a lovely tea party!');
        });
      });
    }
    function blow() {
      const star = guests[0], cake = document.createElement('div');
      cake.className = 'fr-cake';
      cake.innerHTML = `<div class="fr-candles"></div>${toyArt('cake')}`;
      root.append(cake);
      // Clear the middle of the table so the flames are easy to see.
      [...table.children].forEach((el,i)=>{ el.hidden = Math.abs(decor[i].x-50) < 20; });
      say(`Help ${star} blow out the candles!`);
      let left = 3;
      const candles = [1,2,3].map(n=>{
        const el = button(cake.firstChild,'fr-candle','Blow candle '+n,candle,()=>puff(el));
        return el;
      });
      function puff(el) {
        if (el.disabled) return;
        el.disabled = true; sound('sneeze'); left--;
        const helper = people()[(3-left)%people().length];
        mood(helper,'surprised'); mood(star,'joy');
        if (left) say(`${helper} helps. Puff!`);
        else celebrate(`Hooray! Happy birthday, ${star}!`,`Happy birthday, ${star}! What a party!`);
      }
      // A finger can also sweep across all of the candles like one big breath.
      cake.onpointerdown = e=>e.target.releasePointerCapture?.(e.pointerId);
      cake.onpointermove = e=>{
        if (!e.buttons) return;
        const el = document.elementFromPoint(e.clientX,e.clientY)?.closest('.fr-candle');
        if (candles.includes(el)) puff(el);
      };
    }
    choose();
  }

  /* Theatre: every costume has something to give and its own way of saying thank you. */
  const jobs = {
    doctor: {title:'Doctor', prop:'stethoscope', line:'Let me hear your heart!', thanks:'Healthy and happy!', sound:'drum'},
    baker: {title:'Baker', prop:'cupcake', line:'I baked this for you!', thanks:'Let’s bake one together!', sound:'eat'},
    firefighter: {title:'Firefighter', prop:'water', line:'Whoosh! I can help!', thanks:'Thank you, helper!', sound:'water'},
    royal: {title:'Royal', prop:'wand', line:'Abracadabra!', thanks:'A royal thank you!', sound:'bell'},
    pilot: {title:'Pilot', prop:'rocket', line:'Fly with me!', thanks:'Up, up and away!', sound:'yay'},
    farmer: {title:'Farmer', prop:'carrot', line:'A crunchy carrot for you!', thanks:'Fresh from my farm? Yum!', sound:'eat'}
  };
  const moves = {
    'High five': {art:'gloves', line:'High five!', reply:'Clap! High five!', mood:'joy', sound:'pop'},
    Hug: {art:'heart', line:'Can I have a hug?', reply:'Yes! A big, warm hug!', mood:'love', sound:'hug'},
    Peekaboo: {art:'box', line:'Peekaboo!', reply:'Oh! You surprised me!', mood:'surprised', sound:'boing'},
    Dance: {art:'music note', line:'Dance with me!', reply:'La, la, la! We’re dancing!', mood:'joy', sound:'bell'}
  };
  function theatre(ctx) {
    const {root, say, sound} = ctx, p = memory.profile(), time = timeline(ctx);
    const sets = ['park','kitchen','hospital','farm','space','dreams','beach'].filter(id=>!p.places.includes(id));
    if (!sets.length) sets.push('bedroom');
    const kept = p.theatre || {};
    const known = (list, i, options, fallback) => options.includes(list?.[i]) ? list[i] : fallback;
    const show = {
      set: sets.includes(kept.set) ? kept.set : sets[0],
      cast: [known(kept.cast,0,cast,'Mochi'),known(kept.cast,1,cast,familiar()[0])],
      jobs: [known(kept.jobs,0,Object.keys(jobs),''),known(kept.jobs,1,Object.keys(jobs),'')]
    };
    if (show.cast[0] === show.cast[1]) show.cast = ['Mochi',familiar()[0]];
    root.className = 'friends-play fr-theatre';
    root.innerHTML = `<div class="fr-set"></div><div class="fr-curtain" aria-hidden="true"></div>
      <div class="fr-actors"></div><div class="fr-tabs"></div><div class="fr-tray"></div>`;
    const [set,,actors,tabs,tray] = root.children;
    let active = 0, tab = 'set', cast0 = 0;
    const keep = () => { p.theatre = {set:show.set,cast:show.cast.slice(),jobs:show.jobs.slice()}; memory.save(); };
    const who = i => (show.jobs[i] ? jobs[show.jobs[i]].title+' ' : '') + show.cast[i];
    const stars = [0,1].map(i=>button(actors,'fr-actor','','<span class="fr-figure"></span>',()=>{
      if (tab === 'act' && active === i) return perform('Hug');
      select(i); feel(i,'joy'); sound('pop'); say(`Hello, I’m ${who(i)}!`);
    }));
    function feel(i, mood, hop = true) {
      stars[i].setAttribute('aria-label',who(i));
      stars[i].firstChild.innerHTML = figure(show.cast[i],mood,show.jobs[i]);
      if (hop) restart(stars[i].firstChild,'fr-hop');
    }
    function select(i) {
      active = i;
      stars.forEach((el,n)=>el.setAttribute('aria-pressed',n === i));
      if (tab !== 'set') options();
    }
    function calm() {
      time.clear(); actors.querySelector('.fr-prop')?.remove(); actors.classList.remove('fr-close','fr-dance'); root.classList.remove('fr-bow');
      [0,1].forEach(i=>feel(i,'happy',false));
    }
    function perform(name) {
      calm();
      const from = active, to = 1-from, job = jobs[show.jobs[from]];
      const move = name === 'job' ? {art:job.prop,line:job.line,mood:'joy',sound:job.sound,
        reply:show.jobs[to] ? jobs[show.jobs[to]].thanks : 'Thank you! That was kind.'} : moves[name];
      const prop = document.createElement('span');
      prop.className = 'fr-prop' + (to ? ' right':''); prop.innerHTML = toyArt(move.art);
      actors.append(prop);
      if (name === 'Hug' || name === 'High five') actors.classList.add('fr-close');
      if (name === 'Dance') { actors.classList.add('fr-dance'); song(ctx,[7,9,11,12,11,9]); }
      feel(from,'joy'); sound(move.sound); say(`${who(from)}: ${move.line}`);
      time.later(()=>{
        feel(to,move.mood); say(`${who(to)}: ${move.reply}`);
        // Hand the next turn to the other character, so a conversation grows.
        time.later(()=>{ calm(); if (tab === 'act') select(to); },2600);
      },2100);
    }
    function options() {
      tray.replaceChildren();
      const add = (label, art, on, tap) => button(tray,'fr-pick',label,art,tap).setAttribute('aria-pressed',on);
      if (tab === 'set') sets.forEach(id=>add('Set: '+id,
        {bedroom:toyArt('bed'),park:toyArt('tree'),kitchen:toyArt('pan'),hospital:toyArt('hospital'),farm:toyArt('tractor'),space:toyArt('planet'),dreams:toyArt('rainbow'),beach:toyArt('sandcastle')}[id],
        id === show.set,()=>{ show.set = id; scene(); keep(); options(); sound('bell'); say(`Welcome to the ${id}!`); }));
      if (tab === 'cast') {
        const all = ['Mochi',...familiar()];
        all.slice(cast0,cast0+5).forEach(name=>add('Actor: '+name,name === 'Mochi' ? pet() : pal(name),show.cast.includes(name),()=>{
          calm();
          const other = 1-active;
          // Choosing the other performer simply swaps places.
          if (show.cast[other] === name) { show.cast.reverse(); show.jobs.reverse(); }
          else show.cast[active] = name;
          meet(name); keep(); feel(other,'joy'); feel(active,'joy'); options(); sound('hug');
          say(`${show.cast[other]} says: Hello, ${name}!`);
        }));
        button(tray,'fr-pick','More actors',art('next'),()=>{ cast0 = cast0+5 < all.length ? cast0+5 : 0; sound('pop'); options(); });
      }
      if (tab === 'wear') Object.keys(jobs).forEach(id=>add('Dress as '+jobs[id].title,hatArt(id),show.jobs[active] === id,()=>{
        calm(); show.jobs[active] = show.jobs[active] === id ? '' : id; keep();
        feel(active,'joy'); options(); sound('bell');
        say(show.jobs[active] ? `${show.cast[active]} is a ${jobs[id].title.toLowerCase()}!` : `Hello, ${show.cast[active]}!`);
      }));
      if (tab === 'act') {
        if (show.jobs[active]) add(jobs[show.jobs[active]].title+' action',toyArt(jobs[show.jobs[active]].prop),false,()=>perform('job'));
        Object.keys(moves).forEach(name=>add(name,toyArt(moves[name].art),false,()=>perform(name)));
      }
    }
    const scene = () => { set.innerHTML = scenery(show.set); };
    const tabList = [['set','Choose a place','picture','Where is our show?'],['cast','Choose actors',null,'Tap an actor. Who will it be?'],
      ['wear','Dress up',null,'Tap an actor. Dress up!'],['act','Act together','microphone','What happens next?']];
    const tabButtons = tabList.map(([id,label,icon,line])=>button(tabs,'fr-tab',label,
      icon ? toyArt(icon) : id === 'cast' ? pal('Pip') : hatArt('royal'),()=>{ calm(); open(id); sound('pop'); say(line); }));
    function open(id) {
      tab = id;
      tabButtons.forEach((el,i)=>el.setAttribute('aria-pressed',tabList[i][0] === id));
      options();
    }
    button(root,'fr-next','Take a bow',check,()=>{
      calm(); [0,1].forEach(i=>feel(i,'joy')); root.classList.add('fr-bow'); sound('yay');
      say('Clap, clap! Take a bow!');
      time.later(()=>ctx.finish('What a wonderful show!'),2600);
    });
    scene(); feel(0,'happy',false); feel(1,'happy',false); select(0); open('set');
    say('Let’s put on a show! Pick a place.');
  }

  /* Two players: each half of the screen is one player's touch area, with independent fingers. */
  const fruits = ['strawberry','apple','banana','orange','cherries'];
  const treats = [['cake','Cake for two!'],['kite','A kite to share!'],['drum','Boom, boom! Play with me!'],['balloon','A balloon for us!'],['frog','Ribbit! A froggy friend!']];
  function together(ctx) {
    const {root, say, sound} = ctx, p = memory.profile(), time = timeline(ctx);
    const chosen = names.includes(p.coplay?.friend) ? p.coplay.friend : familiar()[0];
    root.className = 'friends-play fr-together';
    root.innerHTML = `${scenery(p.places.includes('park') ? p.room : 'park')}<div class="fr-half"></div><div class="fr-half right"></div>
      <div class="fr-field"><div class="fr-middle"></div><div class="fr-runner"><span class="fr-figure"></span></div><div class="fr-runner"><span class="fr-figure"></span></div></div>`;
    const field = root.querySelector('.fr-field'), middle = field.querySelector('.fr-middle');
    const still = () => !p.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Positions are percentages of the screen; a character never leaves its player's half.
    const players = [...field.querySelectorAll('.fr-runner')].map((el,side)=>({
      el, side, name:side ? chosen : 'Mochi', x:side ? 62:38, y:64, tx:side ? 62:38, ty:64, pointer:null, rest:null}));
    let goals = [], phase = 'fruit', round = 0, near = false, frame, last = 0;
    const surprises = mix(treats), menu = mix(fruits);
    function feel(player, mood) {
      player.rest?.(); player.rest = null;
      player.el.firstChild.innerHTML = figure(player.name,mood);
      if (mood === 'happy') return;
      restart(player.el.firstChild,'fr-hop');
      player.rest = ctx.after(()=>feel(player,'happy'),1700);
    }
    function aim(player, x, y) {
      player.tx = player.side ? Math.max(56,Math.min(93,x)) : Math.max(7,Math.min(44,x));
      player.ty = Math.max(36,Math.min(84,y));
    }
    function goal(side, x, y, cls, label, html) {
      const item = {side,x,y,done:false};
      item.el = button(field,cls,label,html,e=>{ if (!e.detail) aim(players[side],x,y); });
      item.el.style.left = x+'%'; item.el.style.top = y+'%';
      goals.push(item);
    }
    const clearGoals = () => { goals.forEach(g=>g.el.remove()); goals = []; };
    function pickFruit() {
      phase = 'fruit'; clearGoals();
      const fruit = menu[round];
      middle.className = 'fr-middle'; middle.innerHTML = toyArt('basket')+'<div class="fr-pile"></div>';
      [0,1].forEach(side=>[[13,48],[27,37],[24,80]].forEach(([x,y],i)=>{
        x += Math.random()*6-3;
        goal(side,side ? 100-x : x,y,'fr-fruit',`${players[side].name}’s ${fruit} ${i+1}`,toyArt(fruit));
      }));
      say(round ? `Now fill the basket with ${fruit}!` : 'One side each! Fill the basket together.');
    }
    function meetAtGift() {
      phase = 'wait'; clearGoals();
      time.later(()=>{
        phase = 'gift';
        middle.className = 'fr-middle fr-gift'; middle.innerHTML = toyArt('box');
        [0,1].forEach(side=>goal(side,side ? 65:35,70,'fr-spot',`${players[side].name}’s spot`,''));
        say('Stand on both circles to open the box!');
      },1500);
    }
    function reveal() {
      phase = 'wait';
      const [toy,line] = surprises[round];
      middle.className = 'fr-middle fr-surprise'; middle.innerHTML = toyArt(toy);
      clearGoals(); players.forEach(pl=>feel(pl,'joy')); sound('yay'); say(line);
      time.later(()=>{
        if (++round < 3) return pickFruit();
        players.forEach(pl=>feel(pl,'love')); sound('hug'); say(`${players[1].name} says: You’re my friend, Mochi!`);
        time.later(()=>ctx.finish('We did it together!'),2700);
      },3000);
    }
    function reach(player) {
      const wide = field.clientWidth/100, high = field.clientHeight/100;
      for (const item of goals) {
        if (item.side !== player.side) continue;
        const close = Math.hypot((item.x-player.x)*wide,(item.y-player.y)*high) < high*13;
        if (phase === 'gift') {
          if (close && !item.done) {
            sound('bell'); feel(player,'joy');
            const other = players[1-player.side];
            if (!goals.find(g=>g.side === other.side).done) say(`${player.name} says: Come here, ${other.name}!`);
          }
          item.done = close; item.el.classList.toggle('fr-on',close);
        } else if (phase === 'fruit' && close && !item.done) {
          item.done = true; item.el.remove();
          middle.lastChild.insertAdjacentHTML('beforeend',item.el.innerHTML);
          restart(middle,'fr-hop'); feel(player,'joy');
          const all = goals.filter(g=>g.done).length, mine = goals.some(g=>g.side === player.side && !g.done);
          ctx.note(6+all);
          if (all === goals.length) { say('A full basket! Great teamwork!'); players.forEach(pl=>feel(pl,'joy')); return meetAtGift(); }
          if (!mine) say(`${player.name} says: You can do it, ${players[1-player.side].name}!`);
        }
      }
      if (phase === 'gift' && goals.every(g=>g.done)) reveal();
    }
    function step(now) {
      const high = field.clientHeight/100, wide = field.clientWidth/100;
      const travel = still() ? Infinity : Math.min(.05,(now-last)/1000)*high*85;
      last = now;
      for (const player of players) {
        const dx = (player.tx-player.x)*wide, dy = (player.ty-player.y)*high, far = Math.hypot(dx,dy);
        player.el.classList.toggle('fr-walk',far > 1);
        const part = far > travel ? travel/far : 1;
        player.x += (player.tx-player.x)*part; player.y += (player.ty-player.y)*part;
        player.el.style.left = player.x+'%'; player.el.style.top = player.y+'%';
        player.el.style.zIndex = Math.round(player.y);
        reach(player);
      }
      // Meeting in the middle is its own little moment.
      const [a,b] = players, gap = Math.hypot((a.x-b.x)*wide,(a.y-b.y)*high);
      if (gap < high*31 && !near && phase !== 'wait') {
        near = true; players.forEach(pl=>feel(pl,'love')); sound('hug'); say('High five, friend!');
      } else if (gap > high*42) near = false;
      frame = requestAnimationFrame(step);
    }
    const follow = (player, e) => {
      const box = field.getBoundingClientRect();
      aim(player,(e.clientX-box.left)/box.width*100,(e.clientY-box.top)/box.height*100);
    };
    field.onpointerdown = e=>{
      const player = players[e.clientX < innerWidth/2 ? 0 : 1];
      if (player.pointer != null) return;
      player.pointer = e.pointerId; field.setPointerCapture(e.pointerId); follow(player,e);
    };
    field.onpointermove = e=>{ const player = players.find(pl=>pl.pointer === e.pointerId); if (player) follow(player,e); };
    field.onpointerup = field.onpointercancel = field.onlostpointercapture = e=>{
      const player = players.find(pl=>pl.pointer === e.pointerId);
      if (player) player.pointer = null;
    };
    button(root,'fr-swap','Change friend',art('next'),()=>{
      const list = familiar(), friend = players[1];
      friend.name = list[(list.indexOf(friend.name)+1)%list.length];
      p.coplay = {friend:friend.name}; meet(friend.name); memory.save();
      goals.filter(g=>g.side).forEach(g=>g.el.setAttribute('aria-label',g.el.getAttribute('aria-label').replace(/^\w+/,friend.name)));
      feel(friend,'joy'); feel(players[0],'joy'); sound('hug'); say(`Mochi says: Hello, ${friend.name}!`);
    });
    meet(chosen); memory.save();
    players.forEach(pl=>feel(pl,'happy'));
    pickFruit();
    frame = requestAnimationFrame(now=>{ last = now; step(now); });
    ctx.cleanup(()=>cancelAnimationFrame(frame));
  }

  window.friendGames = [
    {name:'Party time', icon:toyArt('cake'), play:party},
    {name:'Little theatre', icon:hatArt('royal'), play:theatre},
    {name:'Two player fun', icon:toyArt('basket'), play:together}
  ];
})();
