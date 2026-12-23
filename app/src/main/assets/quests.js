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
  const doodle = svg('<rect x="2" y="2" width="96" height="96" rx="6" fill="#fffdf4" stroke="none"/><g fill="none" stroke-width="5"><path d="M22 74Q14 28 50 26Q86 28 78 74Q50 88 22 74Z" stroke="#a07bce" fill="#e3d5fb"/><path d="M34 29L27 11M66 29L73 11" stroke="#ef7275"/><path d="M31 58L40 66L50 58L60 66L69 58" stroke="#55bca2"/></g>');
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
      function draw() {
        if (!(q.step >= 0 && q.step < scenes.length)) q.step = 0;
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
          bounce(el) { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); },
          mochi(mood) { hero.innerHTML = pet(mood,p.outfit); },
          // Save first: leaving during the happy ending of a scene still counts.
          next(text, last) {
            if (busy) return;
            busy = true;
            s.mochi('proud'); ctx.say(text); ctx.sound('yay');
            q.step++;
            if (q.step === scenes.length) { q.step = 0; q.done++; }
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
        el.disabled = true; el.innerHTML = toy('dragon');
        s.p.littlePet = '🐉';
        s.next('A baby dragon! Hello, little dragon!');
      },'goal');
    }],
    ['bedroom',['slippers',92,7,'You found two tiny slippers!'],s=>{
      const dragon = s.put(toy('dragon'),57,31,42);
      if (s.q.cosy) s.put(toy(s.q.cosy),74,31,18);
      s.ask('Baby dragon is hungry! Pick a snack.');
      [['strawberry','❤️','Yum! A puff of hearts!'],['cookie','⭐','Crunch! A puff of stars!'],['juice','🫧','Slurp! A puff of bubbles!']]
        .forEach(([snack,puff,text],i)=>s.add(snack,toy(snack),40+i*17,5,22,el=>{
          el.disabled = true; s.q.snack = snack; s.bounce(dragon);
          for (let n=0; n<3; n++) s.put(puff,68+n*8,48+n%2*10,11,'puff');
          s.next(text,goHome(s.ctx,'Baby dragon lives with us now!'));
        },'goal'));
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
        s.next('Little cloud wants to come home!',goHome(s.ctx,'Little cloud lives with us now!'));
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
    }]
  ]);

  // The child's saved painting is looked up by position, never copied into quest progress.
  function drawing(el, src) {
    if (!src) { el.innerHTML = doodle; return; }
    const img = document.createElement('img');
    img.alt = ''; img.src = src;
    el.replaceChildren(img);
  }
  // The gallery can be reordered between scenes. Recognize a picture without keeping a copy after deletion.
  function pictureKey(src) {
    let key = 0;
    for (let i=0;i<src.length;i++) key = (Math.imul(31,key)+src.charCodeAt(i))|0;
    return key;
  }
  function creature(s, x, y, size) {
    const move = Object.hasOwn(limbs,s.q.move) ? s.q.move : '';
    const el = s.put(`${move ? limb(move) : ''}<div class="canvas"></div>${svg(face(false,45))}`,x,y,size,'creature glide '+move);
    drawing(el.querySelector('.canvas'),s.p.pictures.find(src=>pictureKey(src)===s.q.picture));
    return el;
  }
  const colors = {red:'#f27569',blue:'#75a7ec',yellow:'#ffcb5c'};
  const drawingQuest = quest('drawing','My drawing wakes up',svg(limbs.wings+`<svg x="24" y="20" width="72" height="72" viewBox="0 0 100 100">${doodle}${face(false,45)}</svg>`,'-14 0 148 122'),['playroom','garden','dreams'],[
    ['playroom',['crayon',93,60,'You found the magic crayon!'],s=>{
      s.ask('Which drawing shall we wake up?');
      const sources = [...(s.p.pictures || []).slice(0,6).map((src,i)=>[src,i]),[null,-1]];
      sources.forEach(([src,i],n)=>{
        const few = sources.length < 4;
        const el = s.add(src ? `My drawing ${i+1}` : 'Crayon friend','',few ? 61+(n-(sources.length-1)/2)*20 : 38+n%4*16,few ? 22 : n < 4 ? 41 : 9,few ? 34 : 25,()=>{
          s.q.picture = src ? pictureKey(src) : null; s.bounce(el); s.next('Blink, blink! It is waking up!');
        },'framed goal');
        drawing(el,src);
      });
    }],
    ['playroom',['robot',93,60,'You found a shy robot!'],s=>{
      s.q.move = '';
      const friend = creature(s,60,33,36);
      s.ask('How will your drawing move?');
      [['wings','Flap, flap! It can fly!'],['wheels','Vroom! It can roll!'],['boots','Stomp, stomp! It can walk!']].forEach(([name,text],i)=>
        s.add(name,limb(name,name === 'wings' ? '-14 0 148 100' : '18 65 84 84'),40+i*20,5,23,()=>{
          s.q.move = name; friend.remove(); s.bounce(creature(s,60,33,36)); s.next(text);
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
        s.next('So many colors! You did it!',()=>s.ctx.finish('Your drawing had a big adventure!'));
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
