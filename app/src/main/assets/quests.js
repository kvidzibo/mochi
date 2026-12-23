// Illustrated adventures across Mochi's world. Each scene is saved, so a story resumes where it stopped.
(() => {
  'use strict';
  const svg = (body, box = '0 0 100 100') =>
    `<svg aria-hidden="true" viewBox="${box}" stroke="#714438" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const face = (sad, y = 55) => `<g fill="#613728" stroke="none"><circle cx="38" cy="${y}" r="4"/><circle cx="62" cy="${y}" r="4"/></g>
    <g fill="#ff9f9b" stroke="none"><ellipse cx="29" cy="${y+8}" rx="6" ry="4"/><ellipse cx="71" cy="${y+8}" rx="6" ry="4"/></g>
    <path d="M43 ${y+(sad ? 13 : 8)}Q50 ${y+(sad ? 6 : 16)} 57 ${y+(sad ? 13 : 8)}" fill="none"/>`;
  const cracks = ['M50 12L43 25L54 34L46 44','M46 44L60 51L52 61','M46 44L31 49L25 42','M60 51L74 45L82 54M31 49L30 62L20 66'];
  const egg = (n = 0) => svg(`<path d="M50 5C75 5 90 43 88 64C86 105 14 105 12 64C10 43 25 5 50 5Z" fill="#c4ecd5"/>
    <g fill="#7ccdb0" stroke="none"><circle cx="30" cy="38" r="7"/><circle cx="70" cy="30" r="6"/><circle cx="73" cy="70" r="9"/><circle cx="28" cy="75" r="8"/><circle cx="52" cy="82" r="5"/></g>
    <path d="M27 27Q33 15 42 13" fill="none" stroke="#fff" stroke-width="6"/>${n > 2 ? face(false,60) : ''}
    ${cracks.slice(0,n).map(d=>`<path d="${d}" fill="none" stroke-width="4"/>`).join('')}`);
  const cloud = (color = '#fff', mood = '') => svg(`<path d="M22 77C-3 77 0 46 22 46C21 20 52 13 61 32C82 23 94 42 86 53C105 62 96 79 80 77Z" fill="${color}"/>
    ${mood && face(mood === 'sad')}${mood === 'sad' ? '<path d="M25 85V94M50 85V96M75 85V94" stroke="#56a9dc" stroke-width="5"/>' : ''}`);
  const bush = svg('<path d="M8 88C-6 62 12 48 25 53C25 24 57 17 64 42C89 33 101 65 91 88Z" fill="#69bd83"/><path d="M27 72Q34 60 42 71M58 62Q65 51 73 62" fill="none" stroke="#3f8f68"/><g fill="#ff8b8b"><circle cx="45" cy="48" r="4"/><circle cx="78" cy="75" r="4"/></g>');
  const mound = svg('<path d="M5 88Q22 80 31 58Q48 35 67 58Q78 81 95 88Z" fill="#f2c479"/><path d="M36 66L62 80M61 63L38 83" stroke="#d8605a" stroke-width="7"/>');
  const weed = svg('<path d="M28 98Q5 75 26 53T27 3Q50 27 40 52T46 98ZM60 98Q43 72 62 51T67 8Q88 34 76 57T77 98Z" fill="#4fb48d"/>');
  const chest = open => svg(`${open ? '<path d="M12 45L20 8H80L88 45Z" fill="#8f5136"/><path d="M15 45Q50 10 85 45Z" fill="#ffe27a" stroke="none"/><g fill="#ffc658"><circle cx="35" cy="43" r="8"/><circle cx="51" cy="38" r="8"/><circle cx="67" cy="43" r="8"/></g>' : '<path d="M8 47Q8 15 34 15H66Q92 15 92 47Z" fill="#d1814d"/>'}
    <path d="M8 46H92V91H8Z" fill="#d1814d"/><path d="M23 47V90M77 47V90" stroke="#ffc658" stroke-width="8"/><rect x="40" y="42" width="20" height="24" rx="5" fill="#ffc658"/><circle cx="50" cy="53" r="3" fill="#714438"/>`);
  const shapes = {
    star: '<path d="M50 8L62 36L93 39L70 59L77 90L50 74L23 90L30 59L7 39L38 36Z"/>',
    heart: '<path d="M50 88C-14 45 15-5 50 27C85-5 114 45 50 88Z"/>',
    circle: '<circle cx="50" cy="50" r="38"/>'
  };
  const shape = (name, fill) => svg(`<g fill="${fill}" stroke-width="5">${shapes[name]}</g>`);
  const pale = {
    flower: '<path d="M50 55V96" stroke="#4d9d72" stroke-width="7"/><g class="paint"><circle cx="50" cy="22" r="15"/><circle cx="73" cy="39" r="15"/><circle cx="64" cy="64" r="15"/><circle cx="36" cy="64" r="15"/><circle cx="27" cy="39" r="15"/></g><circle cx="50" cy="44" r="12" fill="#fff2bd"/>',
    house: '<path class="paint" d="M15 45H85V94H15Z"/><path d="M5 48L50 10L95 48Z" fill="#fff8e8"/><path d="M41 94V65H60V94" fill="#fff8e8"/>',
    fish: '<path class="paint" d="M8 50Q38 12 70 45L93 25V76L70 56Q38 88 8 50Z"/><circle cx="29" cy="45" r="4" fill="#613728"/><path d="M48 35Q58 50 48 66" fill="none"/>'
  };
  const doodle = '<rect x="2" y="2" width="96" height="96" rx="6" fill="#fffdf4" stroke="none"/><g fill="none" stroke-width="5"><path d="M22 74Q14 28 50 26Q86 28 78 74Q50 88 22 74Z" stroke="#a07bce" fill="#e3d5fb"/><path d="M34 29L27 11M66 29L73 11" stroke="#ef7275"/><path d="M31 58L40 66L50 58L60 66L69 58" stroke="#55bca2"/></g>';
  const limbs = {
    wings: '<g fill="#ffd56b"><path d="M27 50C-8 8-16 65 2 72Q16 78 27 66Z"/><path d="M93 50C128 8 136 65 118 72Q104 78 93 66Z"/></g>',
    wheels: '<g fill="#5b7780"><circle cx="37" cy="108" r="14"/><circle cx="83" cy="108" r="14"/></g><g fill="#ffd56b"><circle cx="37" cy="108" r="5"/><circle cx="83" cy="108" r="5"/></g>',
    boots: '<path d="M43 92V106M77 92V106" stroke-width="7"/><g fill="#ef7275"><path d="M32 104H50V118H22Q22 108 32 108Z"/><path d="M70 104H88Q98 108 98 118H70Z"/></g>'
  };
  const limb = (name, box = '-14 0 148 122') => svg(limbs[name],box);
  const toy = name => toyArt(name) || art(name);
  const shuffle = list => list.map(value=>[Math.random(),value]).sort((a,b)=>a[0]-b[0]).map(pair=>pair[1]);

  // Runs one scene at a time. Coordinates are % from the left and % from the floor; sizes are vh.
  function quest(id, name, icon, rooms, scenes) {
    return {name, icon, rooms, play(ctx) {
      const p = memory.profile();
      if (rooms.some(room=>p.places.includes(room))) return;
      p.quests ??= {};
      const q = p.quests[id] ??= {step:0, done:0};
      const finds = p.quests.finds ??= [];
      const root = ctx.root;
      root.classList.add('quest');
      root.closest('main').classList.add('questing');
      // A finger may sweep across anything marked data-swipe; separate taps work equally well.
      root.onpointermove = e => {
        if (e.buttons) document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-swipe]:not(:disabled)')?.click();
      };
      let sceneEvents;
      ctx.cleanup?.(()=>{ root.onpointermove = null; sceneEvents?.abort(); });
      const skipHidden = () => {
        while (scenes[q.step] && p.places.includes(scenes[q.step][0])) q.step++;
      };
      function draw() {
        sceneEvents?.abort();
        sceneEvents = new AbortController();
        if (!Number.isInteger(q.step) || q.step < 0 || q.step >= scenes.length) q.step = 0;
        skipHidden();
        if (!scenes[q.step]) q.step = 0;
        const [place, secret, scene] = scenes[q.step];
        let busy = false, line = '';
        root.innerHTML = `<div class="quest-scene">${scenery(place,false,'sun',p.bedroom)}</div>
          <div class="quest-dots" aria-hidden="true">${scenes.map((_,i)=>i <= q.step ? '<b></b>' : '<i></i>').join('')}</div>`;
        const s = {q, p, ctx,
          ask(text) { line = text; ctx.say(text); },
          put(html, x, y, size, cls = '', tag = 'div') {
            const el = document.createElement(tag);
            el.className = 'quest-item ' + cls;
            el.style.cssText = `left:${x}%;bottom:${y}%;--size:${size}vh`;
            el.innerHTML = html;
            root.append(el);
            return el;
          },
          add(label, html, x, y, size, tap, cls = '') {
            const el = s.put(html,x,y,size,cls,'button');
            el.setAttribute('aria-label',label);
            el.onclick = () => { if (!busy) tap(el); };
            return el;
          },
          swipe(el) { el.dataset.swipe = ''; return el; },
          move(el,x,y) { el.style.left = `${x}%`; el.style.bottom = `${y}%`; },
          // Optional drag: drop onto a pictured destination; every destination is a tap target too.
          drag(el, drop) {
            let pointer = null, start, moved = false;
            const tap = el.onclick;
            el.classList.add('quest-drag');
            el.onclick = e => { if (!moved || !e.detail) tap(e); moved = false; };
            el.onpointerdown = e => {
              if (busy || pointer !== null || e.button !== 0) return;
              pointer = e.pointerId; start = [e.clientX,e.clientY]; moved = false;
              el.classList.remove('cloud-sliding');
            };
            const reset = () => {
              pointer = null; el.style.translate = ''; el.classList.remove('dragging');
            };
            const listen = (type,fn) => root.addEventListener(type,fn,{signal:sceneEvents.signal});
            listen('pointermove',e=>{
              if (e.pointerId !== pointer || busy) return;
              if (!moved && Math.hypot(e.clientX-start[0],e.clientY-start[1]) < 10) return;
              moved = true; el.classList.add('dragging');
              el.style.translate = `${e.clientX-start[0]}px ${e.clientY-start[1]}px`;
            });
            listen('pointercancel',e=>{ if (e.pointerId === pointer) reset(); });
            listen('pointerleave',e=>{ if (e.pointerId === pointer) reset(); });
            listen('pointerup',e=>{
              if (e.pointerId !== pointer) return;
              reset();
              if (moved && !busy) {
                el.style.pointerEvents = 'none';
                const destination = document.elementFromPoint(e.clientX,e.clientY);
                el.style.pointerEvents = '';
                drop(destination,e.clientX,e.clientY);
              }
            });
          },
          bounce(el) { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); },
          mochi(mood) { hero.innerHTML = pet(mood,p.outfit); },
          // Save first: leaving during the happy ending of a scene still counts.
          next(text, last) {
            if (busy) return;
            busy = true;
            s.mochi('proud'); ctx.say(text); ctx.sound('yay');
            q.step++;
            skipHidden();
            if (q.step === scenes.length) { q.step = 0; q.done = (q.done || 0) + 1; }
            memory.save();
            ctx.after(last || draw, Math.max(2500,text.length*75));
          }
        };
        const hero = s.add('Mochi, help me',pet('curious',p.outfit),13,4,38,()=>{
          ctx.say(line); ctx.sound('cat');
          root.querySelectorAll('.goal:not(:disabled)').forEach(el=>el.classList.add('glow'));
        },'quest-mochi');
        const [thing,x,y,words] = secret;
        s.add(`Secret ${thing}`,toy(thing),x,y,18,el=>{
          if (!finds.includes(thing)) finds.push(thing);
          el.classList.add('found'); s.bounce(el);
          ctx.sound('bell'); ctx.say(words); memory.save();
        },'secret' + (finds.includes(thing) ? ' found' : ''));
        scene(s);
      }
      draw();
    }};
  }
  // Going home shows the new companion there. Fall back to the normal ending outside the playroom.
  const goHome = (ctx, text) => () => ctx.home ? ctx.home(text) : ctx.finish(text);

  const cosy = {scarf:'A soft, warm scarf!','teddy bear':'A big teddy hug!',lamp:'A warm, golden light!'};
  const scales = {mint:['#91d9ac','#559c7d'], peach:['#ffb38d','#db806c'], lilac:['#c4adf2','#9075bd']};
  const charms = {star:'#ffda70', heart:'#f48f9c', circle:'#97dcde'};
  const own = (obj,key) => typeof key === 'string' && Object.hasOwn(obj,key);
  function hatchling(look) {
    const [skin,wing] = own(scales,look?.skin) ? scales[look.skin] : scales.mint;
    const charm = own(charms,look?.charm) ? `<g transform="translate(57 73) scale(.23)" fill="${charms[look.charm]}" stroke-width="7">${shapes[look.charm]}</g>` : '';
    return svg(`<ellipse cx="61" cy="101" rx="48" ry="6" fill="#684338" opacity=".13" stroke="none"/>
      <path d="M43 87Q17 100 6 71Q14 77 20 64Q20 84 45 73Z" fill="${skin}"/>
      <path d="M42 77Q18 68 14 45Q36 45 52 67M76 73Q95 42 116 45Q114 64 97 75Q95 65 87 79" fill="${wing}"/>
      <ellipse cx="63" cy="79" rx="29" ry="23" fill="${skin}"/>
      <ellipse cx="69" cy="83" rx="17" ry="15" fill="#fff0bf" stroke="none"/>
      <path d="M37 83Q27 91 38 99Q51 106 56 96M83 83Q100 90 90 99Q81 106 72 98" fill="${skin}"/>
      <path d="M43 29Q30 15 38 5Q51 9 57 25M72 26Q80 7 91 8Q95 18 85 33" fill="#ffdd8c"/>
      <path d="M29 46Q32 23 61 22Q90 22 96 49Q112 51 108 66Q103 81 65 78Q28 79 29 46Z" fill="${skin}"/>
      <path d="M69 25L63 19L57 25" fill="${wing}"/>
      <g stroke="none"><ellipse cx="48" cy="49" rx="6" ry="8" fill="#54362f"/><ellipse cx="77" cy="47" rx="6" ry="8" fill="#54362f"/>
      <circle cx="50" cy="46" r="2" fill="white"/><circle cx="79" cy="44" r="2" fill="white"/><ellipse cx="40" cy="60" rx="7" ry="4" fill="#ff9c9c"/>
      <ellipse cx="85" cy="59" rx="7" ry="4" fill="#ff9c9c"/><ellipse cx="98" cy="56" rx="3" ry="2" fill="#714438"/></g>
      <path d="M69 62Q77 71 86 64" fill="none"/>${charm}`,'0 0 122 108');
  }
  window.dragonArt = p => p?.quests?.egg?.look ? hatchling(p.quests.egg.look) : toy('dragon');
  const magicFlame = svg('<path d="M46 89Q8 81 20 52Q23 43 33 37Q28 57 41 56Q44 25 69 9Q61 33 78 49Q102 80 71 89Z" fill="#ff9b68"/><path d="M45 87Q31 78 48 63L57 48Q55 60 67 70Q78 87 62 90Z" fill="#ffdf80" stroke="none"/><path d="M12 30L17 23M91 33L97 25" stroke="#fff3b7" stroke-width="7"/>');
  const oven = hot => svg(`<rect x="6" y="10" width="88" height="82" rx="15" fill="#efa878"/><path d="M7 31H93"/><circle cx="26" cy="21" r="4" fill="#ffe5ad"/><circle cx="74" cy="21" r="4" fill="#ffe5ad"/>
    <path d="M19 78V57Q19 39 50 39Q81 39 81 57V78Z" fill="${hot ? '#ffbb69' : '#976b66'}"/><path d="M27 82H73" stroke="#ffe6bc" stroke-width="6"/>`);
  const bread = warmth => svg(`<path d="M20 70C6 44 25 21 50 21S94 44 80 70L74 83H26Z" fill="${['#ffe9b8','#ffd78b','#f7ba6b','#de9662'][warmth]}"/><path d="M33 42L40 53M47 35L54 47M61 36L68 48" stroke="#fff0cc" stroke-width="6"/>`);
  const ribbon = svg('<path d="M13 66Q47 61 46 25Q72 22 89 39Q76 66 40 75L20 89L22 73Z" fill="#fff3bc"/><path d="M48 30Q66 29 80 40M43 45Q63 42 74 51" fill="none" stroke="#ef9b83" stroke-width="5"/>');
  const home = svg('<path d="M16 41L50 13L84 41V85H16Z" fill="#f9b687"/><path d="M9 45L50 9L91 45" fill="none" stroke="#395d60" stroke-width="8"/><path d="M41 85V60Q51 51 61 60V85" fill="#fff3ba"/><circle cx="50" cy="35" r="7" fill="#a2d9ce"/>');
  const ring = fill => svg(`<circle cx="50" cy="50" r="39" fill="#fffdf3af" stroke="#fffdf4" stroke-width="10"/><circle cx="50" cy="50" r="39" fill="none" stroke="${fill}" stroke-width="7" stroke-dasharray="8 9"/><g fill="${fill}" stroke="none" transform="translate(24 24) scale(.52)">${shapes.star}</g>`);
  const eggQuest = quest('egg','The mystery egg',egg(2),['forest','lounge','bedroom'],[
    ['forest',['owl',91,56,'You found a sleepy owl! Hoo-hoo!'],s=>{
      const hide = Math.floor(Math.random()*3), others = shuffle(['hedgehog','squirrel']);
      s.ask('Giggle, giggle! Who is hiding in the bush?');
      [39,61,83].forEach((x,i)=>{
        const prize = i === hide ? '' : others.pop();
        // The peeking shell is the clue when motion is off.
        const peek = !prize && s.put(egg(),x,22,19);
        s.add(`Bush ${i+1}`,bush,x,9,34,el=>{
          el.disabled = true; el.classList.add('open');
          if (peek) peek.remove();
          s.bounce(s.put(prize ? toy(prize) : egg(),x,17,24));
          if (!prize) return s.next('An egg! A mystery egg!');
          s.ctx.sound('pop'); s.ctx.say(`Peekaboo, ${prize}! Where is the giggle?`);
        },prize ? '' : 'goal wiggle');
      });
    }],
    ['lounge',['yarn',94,8,'You found some rolling yarn!'],s=>{
      let warmth = 0;
      const nest = s.put(egg(),56,33,38,'shiver');
      s.ask('Brrr! What will warm the egg?');
      shuffle([...Object.keys(cosy),'snowflake']).forEach((name,i)=>s.add(name,toy(name),36+i*15,5,22,el=>{
        s.bounce(nest);
        if (name === 'snowflake') { s.ctx.sound('bell'); return s.ctx.say('Brrr! Too cold! Find something warm.'); }
        el.disabled = true; warmth++;
        if (warmth === 1) s.q.cosy = name;
        nest.classList.add('warm'+warmth);
        s.put(toy(name),warmth === 1 ? 45 : 67,30,19);
        s.ctx.sound('hug');
        if (warmth === 2) { nest.classList.remove('shiver'); s.next('So cozy! The egg is purring!'); }
        else s.ctx.say(cosy[name]+' One more!');
      },name === 'snowflake' ? '' : 'goal'));
    }],
    ['bedroom',['slippers',92,7,'You found two tiny slippers!'],s=>{
      let taps = 0;
      s.ask('Knock, knock! Tap the egg!');
      s.add('Knock on the egg',egg(),57,9,54,el=>{
        taps++; el.innerHTML = egg(taps); s.bounce(el); s.ctx.note(taps*2);
        if (taps < 4) return s.ctx.say(['Crick!','Crack! Somebody is inside!','Two little eyes! One more knock!'][taps-1]);
        el.disabled = true; el.innerHTML = window.dragonArt(s.p);
        s.p.littlePet = '🐉';
        s.next('A baby dragon! Hello, little dragon!');
      },'goal');
    }],
    ['bedroom',['slippers',92,7,'You found two tiny slippers!'],s=>{
      const dragon = s.put(window.dragonArt(s.p),57,31,42);
      if (own(cosy,s.q.cosy)) s.put(toy(s.q.cosy),74,31,18);
      s.ask('Baby dragon is hungry! Pick a snack.');
      [['strawberry','heart','Yum! A puff of hearts!'],['cookie','star','Crunch! A puff of stars!'],['juice','circle','Slurp! A puff of bubbles!']]
        .forEach(([snack,puff,text],i)=>s.add(snack,toy(snack),40+i*17,5,22,el=>{
          el.disabled = true; s.q.snack = snack; s.bounce(dragon);
          for (let n=0; n<3; n++) s.put(shape(puff,charms[puff]),68+n*8,48+n%2*10,11,'puff');
          s.next(text);
        },'goal'));
    }],
    ['bedroom',['slippers',94,60,'You found two tiny slippers!'],s=>{
      const dragon = s.put(hatchling(s.q.look),61,26,49);
      const buttons = [];
      s.ask('Dress your dragon! Try colors and charms.');
      const choose = (key,value) => {
        s.q.look = {...s.q.look,[key]:value};
        dragon.innerHTML = hatchling(s.q.look); s.bounce(dragon);
        buttons.forEach(([kind,name,el])=>el.setAttribute('aria-pressed',String(s.q.look[kind] === name)));
        s.ctx.sound('pop'); memory.save();
      };
      Object.keys(scales).forEach((skin,i)=>{
        buttons.push(['skin',skin,s.add(`${skin} scales`,hatchling({skin}),36+i*10,5,17,()=>choose('skin',skin),'quest-chip')]);
      });
      Object.entries(charms).forEach(([charm,fill],i)=>{
        buttons.push(['charm',charm,s.add(`${charm} charm`,shape(charm,fill),69+i*10,5,17,()=>choose('charm',charm),'quest-chip')]);
      });
      buttons.forEach(([kind,name,el])=>el.setAttribute('aria-pressed',String((s.q.look?.[kind] || (kind === 'skin' ? 'mint' : '')) === name)));
      s.add('Go with your dragon',art('next'),86,29,19,()=>{
        s.q.look ??= {skin:'mint'};
        s.next('Come on, little dragon!');
      },'quest-chip goal');
    }],
    ['kitchen',['spoon',94,6,'You found a little spoon!'],s=>{
      let heat = 0, cancelPuff;
      const dragon = s.add('Puff with baby dragon',window.dragonArt(s.p),42,14,39,puff,'glide goal');
      const stove = s.put(oven(false),76,9,54);
      const flame = s.put('',58,29,24);
      const loaf = s.add('Warm the bread',bread(0),76,19,27,puff,'goal');
      s.ask('Baby dragon can warm the bread. Puff, puff!');
      s.drag(dragon,(_,x,y)=>{
        const b = stove.getBoundingClientRect();
        if (x >= b.left && x <= b.right && y >= b.top && y <= b.bottom) puff();
      });
      function puff() {
        if (heat >= 3) return;
        heat++;
        stove.innerHTML = oven(true); loaf.innerHTML = bread(heat);
        flame.innerHTML = magicFlame; s.bounce(dragon); s.bounce(flame);
        cancelPuff?.(); cancelPuff = s.ctx.after(()=>{ flame.innerHTML = ''; },670);
        s.ctx.note(heat*2);
        if (heat < 3) return s.ctx.say('A little warmer! Puff again!');
        loaf.disabled = true; loaf.classList.add('glide');
        s.move(loaf,25,5);
        s.next('Golden bread! Mochi gets a piece too.');
      }
    }],
    ['forest',['owl',92,57,'Hoo-hoo! Owl is watching you fly!'],s=>{
      let count = 0;
      const stations = new Map();
      const dragon = s.add('Fly baby dragon',window.dragonArt(s.p),36,17,32,()=>{
        const first = stations.values().next().value;
        if (first) first.fly();
      },'glide');
      s.ask('Fly through the star rings with baby dragon!');
      s.drag(dragon,target=>stations.get(target?.closest('button'))?.fly());
      [[55,47,'#ed9b7c'],[69,12,'#ac88e2'],[83,38,'#67bd9e']].forEach(([x,y,fill],i)=>{
        const el = s.add(`Fly through ring ${i+1}`,ring(fill),x,y,22,()=>stations.get(el)?.fly(),'goal');
        stations.set(el,{fly() {
          stations.delete(el); el.disabled = true; el.classList.add('ring-earned');
          s.move(dragon,x,y); s.bounce(dragon); s.ctx.note(++count*2);
          if (count === 3) s.next('You flew together!',goHome(s.ctx,'Baby dragon lives with us now!'));
          else s.ctx.say('Whoosh! Find another star ring!');
        }});
      });
    }]
  ]);

  const rides = {rocket:'Whoosh! In a rocket!',kite:'Swish! On a kite!','cable car':'Ding ding! All aboard!'};
  const tint = q => q.treat === 'rainbow' ? '#ffd9ee' : q.treat === 'star' ? '#fff0ad' : '#fff';
  const balloonQuest = quest('cloud','The runaway balloon',cloud('#ffd9ee','happy'),['park','mountains','dreams'],[
    ['park',['ladybug',91,8,'You found a tiny ladybug!'],s=>{
      let hops = 0;
      s.ask('Catch the balloon!');
      const balloon = s.add('Catch the balloon',toy('balloon'),45,28,30,el=>{
        hops++; s.ctx.sound('boing');
        if (hops < 3) {
          el.style.left = [68,52][hops-1]+'%'; el.style.bottom = [18,42][hops-1]+'%';
          return s.ctx.say(['Boing! It hopped away!','Oops! So close!'][hops-1]);
        }
        el.disabled = true; el.style.bottom = '110%';
        s.ask('Up, up and away! How shall we follow?');
        Object.keys(rides).forEach((name,i)=>s.add(name,toy(name),43+i*20,18,28,ride=>{
          s.q.ride = name; s.bounce(ride); s.next(rides[name]);
        },'goal'));
      },'goal glide');
    }],
    ['mountains',['snowman',92,6,'You found a smiling snowman!'],s=>{
      const inside = shuffle(['balloon','comet','butterfly','snowflake','pigeon']);
      s.ask('Brush the clouds away! Find the balloon.');
      inside.forEach((name,i)=>{
        const x = 36+i*13, y = i%2 ? 43 : 18;
        const prize = s.put(toy(name),x,y,20);
        s.swipe(s.add(`Cloud ${i+1}`,cloud(),x,y-4,30,el=>{
          el.disabled = true; el.classList.add('gone'); s.bounce(prize); s.ctx.sound('pop');
          if (name === 'balloon') s.next('There it is! Follow that balloon!');
          else s.ctx.say(`Hello, ${name}! Keep looking!`);
        },'veil'+(name === 'balloon' ? ' goal' : '')));
      });
    }],
    ['dreams',['planet',93,60,'You found a secret planet!'],s=>{
      let at = 0;
      const count = {star:0,rainbow:0}, stops = [[],[],[]];
      const ride = s.put(toy(s.q.ride || 'kite'),29,34,23,'glide');
      const mark = () => stops.forEach((pair,i)=>pair.forEach(el=>{ el.classList.toggle('goal',i===at); el.classList.toggle('later',i>at); }));
      s.ask('Fly high or low? Choose your way!');
      stops.forEach((pair,i)=>['star','rainbow'].forEach((name,j)=>{
        const x = 45+i*18, y = (i+j)%2 ? 46 : 10;
        pair.push(s.add(`${name} ${i+1}`,toy(name),x,y,23,el=>{
          if (i !== at) return s.ctx.say('First, the shining ones!');
          pair.forEach(other=>{ other.disabled = true; });
          el.classList.add('gone'); pair[1-j].classList.add('later');
          ride.style.left = x+'%'; ride.style.bottom = y+'%';
          count[name]++; at++; s.ctx.note(at*2); mark();
          if (at < 3) return s.ctx.say(name === 'star' ? 'Twinkle! A star!' : 'Wheee! A rainbow!');
          s.q.treat = count.star > count.rainbow ? 'star' : 'rainbow';
          s.next('What a ride! Who is up there?');
        }));
      }));
      mark();
    }],
    ['dreams',['fairy',93,58,'You found a cloud fairy!'],s=>{
      let kind = 0;
      s.put(toy('balloon'),77,38,27);
      const friend = s.add('Little cloud',cloud('#c9d9ea','sad'),55,33,42,el=>{
        s.bounce(el);
        if (kind < 2) return s.ctx.say('Little cloud is sad. How can we help?');
        el.disabled = true; s.p.cloud = true;
        s.next('Little cloud wants to play with us!');
      },'glide');
      s.ask('Little cloud is sad. How can we help?');
      [['teddy bear','A big, soft hug!','hug'],['music note','A happy little song!','bell'],['tulip','Tickle, tickle! Hee hee!','pop']].forEach(([name,text,noise],i)=>
        s.add(name,toy(name),40+i*17,5,22,el=>{
          if (kind === 2) return s.ctx.say('Tap your new cloud friend!');
          el.disabled = true; kind++; s.bounce(friend); s.ctx.sound(noise);
          friend.innerHTML = cloud(kind === 2 ? tint(s.q) : '#e6eef7',kind === 2 ? 'happy' : 'sad');
          if (kind < 2) return s.ctx.say(text+' One more!');
          friend.closest('.quest').querySelectorAll('.goal').forEach(b=>b.classList.remove('goal','glow'));
          friend.classList.add('goal','glow');
          s.ask('A smile! Now tap little cloud!');
        },'goal'));
    }],
    ['dreams',['fairy',93,61,'You found a cloud fairy!'],s=>{
      const slide = svg('<path d="M9 66Q7 19 50 18Q87 17 92 68" fill="none" stroke="#f4949a" stroke-width="15"/><path d="M19 69Q14 31 50 30Q76 29 82 70" fill="none" stroke="#ffdc80" stroke-width="12"/><path d="M26 71Q23 42 50 40Q70 39 73 72" fill="none" stroke="#75cdbd" stroke-width="11"/><path d="M4 78Q1 66 19 69Q25 55 35 67Q50 66 48 80ZM58 84Q55 70 70 72Q76 57 87 70Q99 69 99 84Z" fill="#fff9ec"/>');
      const puddle = svg('<ellipse cx="50" cy="72" rx="45" ry="16" fill="#8ed7f7"/><path d="M26 69Q35 76 48 70M61 73Q69 78 79 72M43 56Q48 40 54 34M60 55Q73 44 82 45" fill="none" stroke="#f4feff" stroke-width="5"/>');
      const garden = fill => svg(`<path d="M18 77Q19 62 38 70Q46 61 54 72Q76 62 82 78Q97 78 94 89H8Q2 79 18 77Z" fill="#fff9ec"/>
        ${fill ? `<g transform="translate(20 3) scale(.66)" fill="${fill}">${pale.flower}</g><circle cx="78" cy="47" r="5" fill="#b3ddfa" stroke="none"/>`
          : '<path d="M50 76V44M50 64Q34 68 26 52Q42 50 50 64ZM50 59Q56 48 70 45Q68 60 50 65Z" fill="#84cba0" stroke="#4d9d72" stroke-width="5"/><path d="M38 40Q36 26 50 23Q64 26 62 40Q57 55 50 52Q43 55 38 40Z" fill="#dec3e9"/>'}`);
      let watered = 0, cancelWeather;
      const cloudFriend = s.add('Bounce with little cloud',cloud(tint(s.q),'happy'),60,36,37,el=>{
        s.bounce(el); s.ctx.sound('boing'); s.ctx.say('Boing! A cloud cuddle!');
      },'glide');
      const weather = s.put('',59,25,16);
      const playground = new Map();
      function play(x,y,text,noises) {
        cloudFriend.classList.remove('cloud-sliding');
        s.move(cloudFriend,x,y); s.bounce(cloudFriend); s.ctx.sound(noises); s.ctx.say(text);
      }
      function station(label,html,x,act) {
        const el = s.add(label,html,x,6,25,act,'goal'); playground.set(el,act);
      }
      station('Slide down the rainbow',slide,39,()=>{
        play(49,17,'Wheee! Down the rainbow!', 'boing');
        cloudFriend.classList.add('cloud-sliding');
      });
      station('Splash in the cloud puddle',puddle,59,el=>{
        play(59,20,'Splish, splash!', 'water'); s.bounce(el);
      });
      station('Water the cloud flower',garden(),79,el=>{
        const hues = ['#ffd874','#f2a0b7','#bca3ec'];
        el.innerHTML = garden(hues[watered++ % hues.length]);
        s.move(weather,78,22); weather.innerHTML = svg('<path d="M24 20Q3 45 24 49Q44 47 24 20ZM69 27Q49 51 69 55Q89 52 69 27ZM46 53Q27 79 46 82Q65 79 46 53Z" fill="#8ed7f7"/>');
        s.bounce(el); s.bounce(weather);
        cancelWeather?.(); cancelWeather = s.ctx.after(()=>{ weather.innerHTML = ''; },1100);
        play(78,31,'Drip, drop! The flower bloomed!', 'water');
      });
      s.drag(cloudFriend,target=>{
        const el = target?.closest('button'); playground.get(el)?.(el);
      });
      s.add('Take little cloud home',home,93,26,17,()=>{
        s.p.cloud = true;
        s.next('Bye-bye, cloud playground!',goHome(s.ctx,'Little cloud lives with us now!'));
      },'quest-chip');
      s.ask('A cloud playground! Slide, splash, or make a flower grow.');
    }]
  ]);

  const drawingRooms = ['playroom','garden','dreams'];
  // Studio saves raster data locally. Reject everything that could break out of a quoted SVG attribute
  // or load a remote resource, even if the profile did not come from the studio.
  const isPicture = src => typeof src === 'string' && src.length <= 36000 &&
    /^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/]+={0,2}$/i.test(src);
  const gallery = p => Array.isArray(p?.pictures) ? p.pictures.filter(isPicture) : [];
  function pictureKey(src) {
    let key = 0;
    for (let i=0;i<src.length;i++) key = (Math.imul(31,key)+src.charCodeAt(i))|0;
    return key;
  }
  // Keep only a reference, not a copy: reordering the gallery is safe, and deletion removes the art.
  function pictureRef(src) {
    let reverse = 0;
    for (let i=src.length-1;i>=0;i--) reverse = (Math.imul(37,reverse)+src.charCodeAt(i))|0;
    return `${src.length}:${pictureKey(src)}:${reverse}`;
  }
  function chosenPicture(p,key) {
    return key == null ? '' : gallery(p).find(src=>Number.isInteger(key) ? pictureKey(src) === key : pictureRef(src) === key);
  }
  const drawing = (src,x,y,w,h) => `<image x="${x}" y="${y}" width="${w}" height="${h}" href="${src}"/>`;
  function livingArt(move,src) {
    const paper = src ? `<rect width="100" height="100" rx="8" fill="#fff9e9"/><rect x="5" y="5" width="90" height="78" rx="4" fill="white" stroke="none"/>${drawing(src,5,5,90,78)}` : doodle;
    return svg(`${own(limbs,move) ? limbs[move] : ''}<g transform="translate(24 20) scale(.72)">${paper}${face(false,src ? 82 : 47)}</g>`,'-14 0 148 122');
  }
  function legacyFriend(q) {
    return q && own(limbs,q.move) && Object.hasOwn(q,'picture') && ((q.step === 0 && q.done > 0) || q.step >= 2)
      ? {move:q.move,picture:q.picture} : null;
  }
  // An album remembers which drawing it saw, not a copy of the drawing itself.
  window.doodleIdentity = p => {
    const q = p?.quests?.drawing;
    const friend = q && (Object.hasOwn(q,'friend') ? q.friend : legacyFriend(q));
    if (!friend || !own(limbs,friend.move)) return;
    return {move:friend.move,picture:friend.picture};
  };
  window.doodleFriend = (p,friend = doodleIdentity(p)) => {
    if (!p || !friend || !own(limbs,friend.move) || drawingRooms.some(room=>p.places?.includes(room))) return '';
    const src = chosenPicture(p,friend.picture);
    return friend.picture === null || src ? livingArt(friend.move,src) : '';
  };
  function creature(s,x,y,size) {
    return s.put(livingArt(s.q.move,chosenPicture(s.p,s.q.picture)),x,y,size,'glide');
  }
  const colors = {red:'#f27569',blue:'#75a7ec',yellow:'#ffcb5c'};
  const drawingQuest = quest('drawing','My drawing wakes up',livingArt('wings'),drawingRooms,[
    ['playroom',['crayon',93,60,'You found the magic crayon!'],s=>{
      s.ask('Which drawing shall we wake up?');
      const sources = [...gallery(s.p).slice(0,6),null];
      sources.forEach((src,n)=>{
        const few = sources.length < 4;
        const el = s.add(src ? `My drawing ${n+1}` : 'Crayon friend',svg(src ? drawing(src,0,0,100,100) : doodle),
          few ? 61+(n-(sources.length-1)/2)*20 : 38+n%4*16,few ? 22 : n < 4 ? 41 : 9,few ? 34 : 25,()=>{
            if (!Object.hasOwn(s.q,'friend')) s.q.friend = legacyFriend(s.q);
            s.q.picture = src ? pictureRef(src) : null; s.q.move = '';
            s.bounce(el); s.next('Blink, blink! It is waking up!');
          },'framed goal');
      });
    }],
    ['playroom',['robot',93,60,'You found a shy robot!'],s=>{
      const friend = creature(s,60,33,36);
      s.ask('How will your drawing move?');
      [['wings','Flap, flap! It can fly!'],['wheels','Vroom! It can roll!'],['boots','Stomp, stomp! It can walk!']].forEach(([name,text],i)=>
        s.add(name,limb(name,name === 'wings' ? '-14 0 148 100' : '18 65 84 84'),40+i*20,5,23,()=>{
          s.q.move = name;
          const src = chosenPicture(s.p,s.q.picture);
          s.q.friend = {move:name,picture:src ? pictureRef(src) : (s.q.picture ?? null)};
          friend.remove(); s.bounce(creature(s,60,33,36)); s.next(text);
        },'card-look goal'));
    }],
    ['garden',['bee',91,56,'Bzzz! You found a busy bee!'],s=>{
      let done = 0;
      const hues = ['#f27569','#ffa64f','#ffcb5c','#69c98f','#75a7ec'];
      s.put(svg('<path d="M12 0H88L100 40H0Z" fill="#7ccdea" stroke="none"/><path d="M22 12H40M55 21H75M20 31H36" stroke="#e5f9ff"/>','0 0 100 40'),61,0,0,'river');
      s.put(toy('snail'),92,14,20);
      const friend = creature(s,33,25,25);
      s.ask('Draw a bridge to snail! Slide over the dots.');
      hues.forEach((color,i)=>{
        const dot = s.swipe(s.add(`Bridge dot ${i+1}`,'',45+i*8.5,15,16,el=>{
          el.disabled = true; el.classList.add('plank'); done++; s.ctx.note(i*2);
          if (done < hues.length) return;
          friend.style.left = '80%';
          s.next('What a bridge! Hello, snail!');
        },'dot goal'));
        dot.style.setProperty('--paint',color);
      });
    }],
    ['dreams',['unicorn',92,58,'You found a hidden unicorn!'],s=>{
      let brush = 'red';
      const painted = new Set(), pots = {};
      creature(s,34,40,24);
      s.ask('This land lost its colors! Paint it!');
      Object.keys(pale).forEach((name,i)=>s.add(`Paint the ${name}`,svg(pale[name]),50+i*16,31,29,el=>{
        el.style.setProperty('--paint',colors[brush]); s.bounce(el); painted.add(name); el.classList.remove('goal','glow'); s.ctx.note(painted.size*2);
        (s.q.colors ??= {})[name] = brush;
        if (painted.size < 3) return s.ctx.say(`A ${brush} ${name}!`);
        s.next('So many colors! You did it!');
      },'goal'));
      const choose = name => {
        brush = name;
        for (const key in pots) pots[key].setAttribute('aria-pressed',String(key === name));
      };
      Object.keys(colors).forEach((name,i)=>{
        pots[name] = s.add(`${name} paint`,svg(`<path d="M15 28H85L77 92H23Z" fill="#fff8e8"/><ellipse cx="50" cy="28" rx="36" ry="16" fill="${colors[name]}"/><path d="M34 40V59M34 40H46V50" stroke="${colors[name]}" stroke-width="10"/>`),48+i*18,5,20,()=>{
          choose(name); s.ctx.sound('pop'); s.ctx.say(`${name[0].toUpperCase()+name.slice(1)}!`);
        },'pot');
      });
      choose(brush);
    }],
    ['garden',['bee',94,60,'Bzzz! A bee came to the show!'],s=>{
      const friend = s.add('Play with your drawing',window.doodleFriend(s.p) || livingArt(s.q.move),61,32,38,el=>{
        s.bounce(el); s.ctx.note(7);
      },'glide');
      const spots = new Map();
      const captions = {flower:['Visit the flowers','Sniff, sniff! Hello, flower!','pop'],house:['Knock on the door','Knock, knock! Anybody home?', 'bell'],fish:['Splash with fish','Splish, splash! Hello, fish!', 'water']};
      Object.entries(pale).forEach(([name,body],i)=>{
        const x = 40+i*20, [label,text,noise] = captions[name];
        const el = s.add(label,svg(body),x,6,25,()=>spots.get(el)(),'goal');
        const brush = s.q.colors?.[name];
        el.style.setProperty('--paint',own(colors,brush) ? colors[brush] : '#ffcd7a');
        spots.set(el,()=>{ s.move(friend,x,28); s.bounce(friend); s.bounce(el); s.ctx.sound(noise); s.ctx.say(text); });
      });
      s.drag(friend,target=>spots.get(target?.closest('button'))?.());
      s.add('Take your drawing home',home,91,31,17,()=>{
        s.next('Come along, little drawing!',goHome(s.ctx,'Your drawing can play at home and join stories!'));
      },'quest-chip');
      s.ask('Look what your drawing made! Let’s play.');
    }]
  ]);

  const treasureQuest = quest('treasure','Turtle and the treasure',chest(true),['beach','ocean'],[
    ['beach',['coconut',94,48,'You found a coconut!'],s=>{
      let pieces = 0;
      const map = s.put('<i></i><i></i><i></i>',61,52,24,'map-pieces');
      [...map.children].forEach(piece=>{ piece.innerHTML = toy('map'); });
      s.ask('Dig in the sand! Find three map pieces.');
      shuffle(['map','map','map','crab','shell','coin']).forEach((name,i)=>{
        const x = 38+i%3*22+(i > 2 ? 6 : 0), y = i < 3 ? 27 : 3;
        s.add(`Sand pile ${i+1}`,mound,x,y,24,el=>{
          el.disabled = true; el.classList.add('open');
          s.bounce(s.put(toy(name),x,y+4,17));
          if (name !== 'map') { s.ctx.sound('pop'); return s.ctx.say(`Surprise! A ${name}!`); }
          map.children[pieces++].classList.add('found'); s.ctx.note(pieces*2);
          if (pieces === 3) s.next('The map is ready! Into the sea!');
          else s.ctx.say(pieces === 1 ? 'One piece!' : 'Two pieces!');
        },name === 'map' ? 'goal' : '');
      });
    }],
    ['ocean',['jellyfish',92,57,'You found a glowing jellyfish!'],s=>{
      let left = 4;
      const turtle = s.put(toy('turtle'),61,18,40);
      s.ask('Turtle is stuck! Brush the seaweed away.');
      [48,57,66,75].forEach((x,i)=>s.swipe(s.add(`Seaweed ${i+1}`,weed,x,12,40,el=>{
        el.disabled = true; el.classList.add('gone'); s.ctx.sound('water');
        if (--left) return;
        s.bounce(turtle);
        s.ask('Turtle is free! Who will help us next?');
        [['dolphin',40,'Dolphin knows the way!'],['octopus',83,'Octopus has eight helping arms!']].forEach(([name,at,text])=>
          s.add(name,toy(name),at,24,29,helper=>{ s.q.guide = name; s.bounce(helper); s.next(text); },'goal'));
      },'goal veil')));
    }],
    ['ocean',['oyster',93,8,'You found a sleepy oyster!'],s=>{
      const order = shuffle(Object.keys(shapes));
      let lock = 0;
      s.put(chest(false),57,31,36);
      if (s.q.guide) s.put(toy(s.q.guide),81,37,25);
      const hole = s.put('',57,33,16,'keyhole');
      const keys = {};
      function show() {
        hole.innerHTML = shape(order[lock],'#59423c');
        Object.entries(keys).forEach(([name,el])=>{ el.classList.remove('glow'); el.classList.toggle('goal',name === order[lock]); });
        s.ask(`Which key fits? Find the ${order[lock]}.`);
      }
      shuffle(Object.keys(shapes)).forEach((name,i)=>{
        keys[name] = s.add(`${name} key`,shape(name,{star:'#ffd64f',heart:'#f27569',circle:'#75a7ec'}[name]),40+i*17,5,21,el=>{
          s.bounce(el);
          if (name !== order[lock]) {
            s.ctx.sound('pop'); keys[order[lock]].classList.add('glow');
            return s.ctx.say(`That is a ${name}. Find the ${order[lock]}!`);
          }
          el.disabled = true; s.ctx.note(++lock*2);
          if (lock < order.length) return show();
          hole.innerHTML = shape(name,'#ffd64f');
          s.next('Click, click, click! It is open!');
        });
      });
      show();
    }],
    ['ocean',['pearl',93,8,'You found a shiny pearl!'],s=>{
      s.put(chest(true),60,31,38);
      s.put(toy('turtle'),82,33,24);
      s.ask('Treasure! Pick one to share with turtle.');
      [['crown','A crown for you and turtle!'],['cake','A cake party under the sea!'],['trumpet','Toot, toot! A sea parade!']].forEach(([name,text],i)=>
        s.add(name,toy(name),42+i*18,5,23,el=>{
          s.q.treasure = name; s.bounce(el);
          if (name === 'crown') s.ctx.wear?.('crown');
          s.next(text,()=>s.ctx.finish('You saved turtle and found treasure!'));
        },'goal'));
    }]
  ]);
  window.questGames = [eggQuest,balloonQuest,drawingQuest,treasureQuest];
})();
