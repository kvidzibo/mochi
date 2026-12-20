(() => {
  'use strict';

  const svg = (body, box = '0 0 100 100') => `<svg aria-hidden="true" viewBox="${box}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const path = (d, fill = 'none', stroke = '#774537', width = 3) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const dot = (x,y,r,color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const group = (x,y,s,body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const mirror = body => `<g transform="translate(100 0) scale(-1 1)">${body}</g>`;
  const heart = path('M50 87Q-8 48 15 23Q31 8 50 30Q69 8 85 23Q108 48 50 87Z','#ff797a','#b84b49',5) + path('M23 37Q25 26 34 28','none','#ffeacb',6);
  const glint = path('M50 6Q53 45 87 50Q53 55 50 94Q47 55 13 50Q47 45 50 6','#fff4a0','#de9236',4);
  const tick = path('M18 52L40 74L84 24','none','#298b74',14);
  const paw = path('M8 60C-2 43 12 28 27 35L35 40Q40 54 25 64Z','#fff6de');
  const animal = (name, happy) => name === 'Mochi' ? pet(happy ? 'proud' : 'happy', memory.profile().outfit) : pal(name, happy);

  function button(parent, cls, label, html, tap) {
    const el = document.createElement('button');
    el.className = cls;
    el.setAttribute('aria-label',label);
    el.innerHTML = html;
    el.onclick = tap;
    parent.append(el);
    return el;
  }
  function stage(root, kind) {
    root.classList.add('ph-play');
    root.innerHTML = `<div class="ph-scene ph-${kind}"></div><div class="ph-tray"></div>`;
    return [root.firstChild, root.lastChild];
  }
  const picture = (cls, html) => `<span class="ph-${cls}">${html}</span>`;
  const card = (image, label) => `<span class="ph-icon">${image}</span>${label}`;
  const meadow = svg(`<g fill="#fffef0" opacity=".88">
    <path d="M28 29q-8-8 6-10q10-22 25-2q14-2 14 12Z M292 19q-4-9 10-9q7-18 22 0q11-1 13 9Z"/></g>
    <path fill="#9dd7a0" d="M0 48Q32 20 95 58T240 56T360 40V100H0Z"/>
    <path fill="#cfe899" d="M0 56Q80 42 142 65T360 53V100H0Z"/>
    <ellipse cx="180" cy="91" rx="108" ry="7" fill="#91c488"/>
    ${[17,41,69,288,310,341].map((x,i) => group(x, 69+i%3*8, .1, path('M0 0v60m0-8q-34 0-32-23q26 2 32 23','#51aa83','#51aa83',8)+[0,72,144,216,288].map(a=>`<g transform="rotate(${a})">${dot(0,-23,18,i%2?'white':'#ff9981')}</g>`).join('')+dot(0,0,15,'#ffc443'))).join('')}`, '0 0 360 100');

  // A live miniature of the action doubles as its non-reading choice card.
  function vignette(who, verb, object) {
    const accents = {
      hugs: group(76,3,.24,heart) + group(32,60,.36,paw+mirror(paw)),
      lifts: path('M13 57V30M4 40L13 30L22 40','none','#23897a',5) + group(29,10,.42,paw+mirror(paw)),
      finds: group(77,35,.24,glint) + group(62,41,.13,glint) + path('M57 94Q48 83 64 84Q67 74 76 86Q90 76 98 94','#70bb82','#478964',2)
    };
    return `<span class="ph-vignette ph-${verb}">${picture('actor',animal(who,!!object))}${verb ? picture('prop',toyArt(object || 'star')) + picture('accent',svg(accents[verb])) : ''}</span>`;
  }

  function builder(ctx) {
    const [scene,tray] = stage(ctx.root,'meadow');
    const options = [['Pip','Mochi','Bruno'],['hugs','lifts','finds'],['teddy bear','ball','star']];
    const words = [];
    const label = item => item === 'teddy bear' && ctx.stage === 1 ? 'Teddy' : item;
    const icon = (i,item) => [() => animal(item), () => vignette(words[0],item,words[2]), () => toyArt(item)][i]();
    function draw(i) {
      const [who,verb,thing] = words;
      scene.innerHTML = meadow + (who ? vignette(who,verb,thing) :
        `<div class="ph-cast">${options[0].map(name => picture('friend',animal(name))).join('')}</div>`);
      tray.replaceChildren();
      if (i < 3) {
        ctx.say(['Who will play?',`${who}… What happens?`,`${who} ${verb}… what?`][i]);
        options[i].forEach(item => button(tray,'ph-card',label(item),card(icon(i,item),label(item)),() => {
          ctx.sound('pop');
          words[i] = item;
          ctx.learn(item,'seen');
          draw(words.length);
        }));
      } else {
        const noun = label(thing) === 'Teddy' ? 'Teddy' : `a ${thing}`;
        const phrase = `${who} ${verb} ${noun}.`;
        ctx.say(phrase);
        ctx.learn(phrase.slice(0,-1),'seen');
        words.forEach((item,j) => button(tray,'ph-card',`Change ${item}`,card(icon(j,item),j === 2 ? noun : item),() => draw(j)));
        button(scene,'ph-replay','Act it out again',art('sound'),() => {
          scene.querySelector('.ph-vignette').outerHTML = vignette(...words);
          ctx.say(phrase);
        });
      }
      if (i > 0) button(scene,'ph-reset','Start a new phrase',svg(path('M23 39A32 32 0 1 1 19 64M22 13L21 41L49 37','none','#338f81',10)),() => {
        words.length = 0;
        draw(0);
      });
    }
    draw(0);
  }

  // Child and adult can pass the turn back and forth by tapping the pictured gesture.
  const hand = path('M31 90L29 74Q18 65 8 46Q6 34 16 38L29 51L22 18Q24 9 32 16L40 43L37 9Q41 1 48 9L51 41L54 13Q60 5 65 14L63 45L71 25Q80 18 82 30L77 63Q75 75 66 80L67 90Z','#ffc592') + path('M29 51Q45 51 48 66M32 81L64 77','none','#ca805a',2);
  const point = path('M28 92L27 78L8 51Q6 40 17 43L30 56V12Q36 1 43 12L44 41Q51 33 58 43Q68 37 72 47Q82 42 85 54L82 71L72 83V92Z','#ffc592') + path('M44 41V54M58 43V55M72 47V57','none','#ca805a',2);
  function cup(full) {
    return path('M66 38Q97 27 91 54Q89 72 66 70','none','#427995',12) + path('M66 38Q97 27 91 54Q89 72 66 70','none','#a9edf8',6) +
      path('M12 25H74L68 84Q45 94 19 84Z','#eefeff','#427995') +
      path(full ? 'M17 42Q31 34 44 42T69 42L65 81Q43 90 22 81Z' : 'M22 79Q43 75 65 79V81Q43 90 22 81Z','#52c7ef','none') +
      path('M12 25Q43 12 74 25Q43 38 12 25Z','#c2efff','#427995') + path('M24 38L27 64','none','white',5);
  }
  function jar(open) {
    return path('M21 26H79V37Q90 42 88 56V84Q85 96 15 89L12 53Q12 41 21 37Z','#ffecc5') +
      [28,67,46].map((x,i)=>group(x,i===2?55:72,1,dot(0,0,14,'#da8b45')+dot(-5,-5,3,'#754737')+dot(6,2,3,'#754737'))).join('') +
      path('M21 26Q50 18 79 26Q50 34 21 26Z','#b17554') + group(open ? 43 : 0,open ? -6 : 0,open ? .65 : 1,path('M15 28V16Q50 7 85 16V28Q50 34 15 28Z','#fb8270')+path('M23 20H66','none','#ffbea1',4));
  }
  const bowl = done => path('M9 46Q50 22 91 46L61 65H35Z',done?'#fffbe6':'#ffb33f') +
    (done ? '' : path('M57 44L85 15','none','#628e99',8)+dot(38,43,5,'#63a263')) +
    path('M8 46Q50 56 92 46Q90 69 68 78V84H32V78Q10 68 8 46Z','#fb907a')+path('M17 58Q50 67 83 58','none','#fff9ce',5);
  function requests(ctx) {
    const [scene,tray] = stage(ctx.root,'kitchen');
    const turns = [
      ['More water','My cup is empty.','Point to the cup','Pour some water','Here’s more water!',cup,point],
      ['Help, please','The lid is stuck.','Reach out','Lift the lid','I can help!',jar,hand],
      ['All done','My tummy is full.','Show both palms','Wave back','All done. Thank you!',bowl,group(0,23,.55,hand)+mirror(group(0,23,.55,hand))]
    ];
    function draw(i,step) {
      const [phrase,setup,gesture,response,reply,prop,hands] = turns[i];
      const done = step === 2;
      scene.innerHTML = `<div class="ph-window"></div><div class="ph-pair">
        ${picture('child',pal('Pip',done))}${picture('adult',pal('Bruno',step===1))}</div>
        <div class="ph-table"></div>${picture('dish'+(done ? ' ph-served' : ''),svg(prop(done)))}
        ${picture(`speech ph-turn${step}`,svg(done ? heart : step ? hands : prop(true)))}`;
      tray.replaceChildren();
      ctx.say([setup,phrase+'!',reply][step]);
      if (!step) {
        button(tray,'ph-card ph-turn',gesture,card(svg(hands),`<span>${phrase}<small>${gesture}</small></span>`),() => {
          ctx.learn(phrase,'seen');
          ctx.sound('pop');
          draw(i,1);
        });
      } else if (step === 1) {
        button(tray,'ph-card ph-turn',response,card(svg(i===2 ? hand : prop(true)),`<span>Grown-up’s turn<small>${response}</small></span>`),() => {
          ctx.sound('bell');
          draw(i,2);
        });
      } else {
        button(tray,'ph-card ph-turn',phrase,card(svg(hands),phrase),() => ctx.say(phrase));
        button(tray,'ph-next','Next',art('next'),() => i===2 ? ctx.finish('We took turns!') : draw(i+1,0));
      }
    }
    draw(0,0);
  }

  const basket = path('M6 45Q50 19 94 45L87 90H13Z','#aa6644');
  const rim = path('M6 45Q50 62 94 45L87 90Q50 99 13 90Z','#fbb555') + path('M11 58Q50 71 89 58M13 74Q50 86 87 74','none','#e48b43',5) + path('M20 57L24 85M39 60L40 89M60 60L59 89M79 57L76 85','none','#ffda83',6) + path('M5 45Q50 62 95 45','none','#ffdd86',6);
  const bench = path('M10 43H22V92H10ZM78 43H90V92H78Z','#df8753') + path('M3 35H97V48H3Z','#ffb56b') + path('M8 39H92','none','#ffe2a2',4);
  const locations = ['in','on','under'];
  const destination = loc => loc === 'in' ? 'in the basket' : `${loc} the table`;
  const token = name => name === 'duck' ? animalArt(name) : toyArt(name);
  function model(loc,name) {
    return `<span class="ph-model ph-${loc}">${svg(loc==='in' ? basket : bench)}${picture('token',token(name))}${loc==='in' ? svg(rim) : ''}</span>`;
  }
  function directions(ctx) {
    const [scene,tray] = stage(ctx.root,'room');
    const first = Math.floor(Math.random()*3);
    const order = [0,1,2].map(n => locations[(first+n)%3]);
    const rounds = [[order[0]],[order[1],order[2]],[order[2],order[0]]];
    function round(i) {
      const route = rounds[i];
      const name = ['ball','duck','star'][i];
      let step = 0, busy = false, missed = false;
      let assistance = ctx.stage <= 2 || !ctx.canHear() ? 'guided' : '';
      const prompt = () => `Put the ${name} ${destination(route[step])}${!step && route.length>1 ? ', then '+destination(route[1]) : ''}.`;
      scene.innerHTML = `<div class="ph-furniture"><div class="ph-basket">${svg(basket)}${svg(rim)}</div><div class="ph-bench">${svg(bench)}</div></div>`;
      const floor = scene.firstChild;
      const piece = document.createElement('span');
      piece.className = 'ph-piece';
      piece.innerHTML = token(name);
      floor.append(piece);
      function guide() {
        tray.replaceChildren();
        route.forEach((loc,j) => {
          if (j) tray.insertAdjacentHTML('beforeend',picture('arrow',art('next')));
          const image = j < step ? svg(tick) : assistance ? model(loc,name) : token(name);
          button(tray,'ph-guide '+(j===step ? 'ph-current' : j<step ? 'ph-past' : ''), 'Show me',card(image,loc),() => {
            if (busy) return;
            assistance ||= 'helped';
            ctx.say(prompt());
            guide();
          });
        });
        targets.forEach((el,k) => {
          el.hidden = locations[k] === route[step-1];
          el.classList.toggle('ph-glow',!busy && !!assistance && locations[k]===route[step] && (missed || ctx.stage===1));
        });
      }
      const targets = locations.map(loc => button(floor,'ph-target ph-'+loc,destination(loc),'',() => {
        if (busy) return;
        const goal = route[step];
        if (goal !== loc) {
          if (!missed) ctx.learn(goal,'miss');
          missed = true;
          assistance = 'helped';
          ctx.say(`Look! ${destination(goal)}.`);
          guide();
          return;
        }
        busy = true;
        ctx.learn(goal,assistance || 'correct');
        ctx.sound('bell');
        piece.className = 'ph-piece ph-'+loc;
        ctx.say(`The ${name} is ${destination(loc)}!`);
        step++;
        // A revealed picture strip stays visible. Its next cue is automatic,
        // not a request for help with the next position.
        if (assistance) assistance = 'guided';
        guide();
        ctx.after(() => {
          if (step === route.length) {
            if (i===rounds.length-1) ctx.finish('In, on and under!');
            else round(i+1);
          } else {
            busy = missed = false;
            guide();
            ctx.say(prompt());
          }
        },1800);
      }));
      guide();
      ctx.say(prompt());
    }
    round(0);
  }

  window.phraseGames = [
    {name:'Picture Phrases',icon:svg(path('M8 38Q8 10 50 10T92 38Q92 68 54 70L29 87L32 68Q8 63 8 38Z','#fff9d7')+group(24,12,.52,heart)),play:builder},
    {name:'Little Requests',icon:svg(hand+group(54,0,.46,heart)),play:requests},
    {name:'In, On & Under',icon:svg(basket+group(24,-2,.52,heart)+rim),play:directions}
  ];
})();
