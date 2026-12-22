// Three props and an action for each room. A completed set opens an optional way to another place.
(() => {
  const stages = {
    bedroom:['Blanket castle','bed',['teddy bear','star','moon'],'dreams','Tuck three treasures under the blanket.'],
    kitchen:['Silly pancakes','pan',['banana','cheese','apple'],'bakery','Mix a topping. Tap the pan to flip!'],
    bathroom:['Bubble flight','bubbles',['soap','water','duck'],'ocean','Make bubbles. Tap them to pop!'],
    lounge:['Puppet television','television',['cow','frog','lion'],'zoo','Choose puppets. Tap the TV to swap the stars!'],
    playroom:['Marble mountain','ball',['ball','planet','orange'],'space','Pick a marble and watch it roll!'],
    garden:['Up the beanstalk','sprout',['rain','sun','butterfly'],'forest','Grow a garden up to the sky!'],
    farm:['Tractor parade','tractor',['cow','hen','pig'],'market','Who’s riding? Tap the tractor to go!'],
    forest:['Tree village','tree',['squirrel','owl','hedgehog'],'garden','Give everyone a little tree house.'],
    beach:['Tiny sand kingdom','sandcastle',['crab','shell','umbrella'],'ocean','Decorate a castle. Tap it to shrink!'],
    ocean:['Whale city','whale',['coral','oyster','jellyfish'],'beach','Build a town and ride the whale!'],
    mountains:['Snow friend','sled',['snowflake','carrot','scarf'],'station','Dress the snowman. Tap the sled to ride!'],
    market:['My little shop','basket',['orange','grapes','watermelon'],'farm','Fill the basket. Tap to share with Mimi!'],
    hospital:['Silly checkup','doctor',['thermometer','stethoscope','bandage'],'park','Help Nala chase away the hiccups!'],
    bakery:['Cake factory','cake',['strawberry','chocolate','cherries'],'kitchen','Decorate the cakes. Tap to send them along!'],
    park:['Build a slide','slide',['slide','fountain','balloon'],'playroom','Build your slide. Tap Mochi to try it!'],
    station:['All aboard','train',['suitcase','dog','teddy bear'],'mountains','Load the train. Tap the engine!'],
    zoo:['Find my family','panda',['elephant','panda','monkey'],'forest','Tap a baby and find a matching hug!'],
    dreams:['Upside down','wand',['cloud','unicorn','rainbow'],'bedroom','Tap a friend. Tap Mochi to flip the world!'],
    space:['Planet maker','planet',['earth','comet','satellite'],'music','Design a little planet. Tap to spin!'],
    music:['Animal orchestra','music note',['drum','guitar','piano'],'lounge','Pick a band. Tap Mochi to conduct!']
  };
  const toy = name=>toyArt(name);
  const svg = body=>`<svg viewBox="0 0 100 100" stroke="#804738" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const fort = svg('<path fill="#e97467" d="M8 88L17 28H83L94 88Z"/><path fill="#fff2cf" d="M29 86L50 32L72 86Z"/><path fill="#93deca" d="M6 22H20V12H34V22H43V12H57V22H66V12H80V22H94V34H6Z"/><path fill="#ffc658" d="M50 12V0L69 6Z"/>');
  const treehouse = svg('<path fill="#ffc56b" d="M19 40H81V86H19Z"/><path fill="#ef7968" d="M7 44L50 9L93 44Z"/><path fill="#844d3e" d="M30 86V65A20 20 0 0 1 70 65V86Z"/>');
  const track = svg('<path d="M10 7L83 25Q94 29 82 35L18 55Q6 58 18 62L88 83" stroke="#8e4e38" fill="none" stroke-width="7"/><path d="M10 7L83 25Q94 29 82 35L18 55Q6 58 18 62L88 83" stroke="#ffc658" fill="none" stroke-width="4"/>');
  function play(ctx,id) {
    const [,main,props,portal,line] = stages[id];
    const {root,after,sound,note,say} = ctx, p = memory.profile();
    const saved = p.wonders ??= {};
    const set = saved[id] ??= [];
    const still = !p.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('wonder','w-'+id);
    root.innerHTML = '<div class="w-stage"></div><div class="w-tray"></div>';
    const [stage,tray] = root.children;
    const controls = [];
    let turn = 0, lead, mochi, stopMusic, active = 0;
    function add(parent,label,html,tap) {
      const el = document.createElement(tap ? 'button':'div');
      if (tap) { el.setAttribute('aria-label',label); el.onclick = tap; }
      else el.setAttribute('aria-hidden','true');
      el.innerHTML = html; parent.append(el); return el;
    }
    // Vh units around the centre of the stage keep the play area clear of system bars and the voice bubble.
    function put(html,x,y,size,label,tap) {
      const el = add(stage,label,html,tap);
      el.style.cssText = `left:calc(50% + ${x-size/2}vh);top:${y-size/2}vh;width:${size}vh;height:${size}vh`;
      return el;
    }
    function move(el,frames,ms=1200) {
      if (still) return;
      el.getAnimations().forEach(a=>a.cancel());
      el.animate(frames.map(transform=>({transform})),{duration:ms,easing:'ease-in-out'});
    }
    const hop = el=>move(el,['none','translateY(-22%) rotate(-12deg)','none'],620);
    function actor(html,x=0,y=51,size=49,label=main) {
      lead = put(html,x,y,size,label,act);
      return lead;
    }
    function ride(html,passengers) {
      const train = actor(html,36,57,37);
      passengers.forEach((pic,i)=>{
        const car = add(train,'',pic); car.className='w-car'; car.style.right=(100+i*82)+'%';
      });
    }
    function draw() {
      stage.replaceChildren();
      const full = set.length === 3;
      const cat = pet(full?'proud':'happy',p.outfit);
      const pictures = set.map(i=>toy(props[i]));
      controls.forEach((el,i)=>el.setAttribute('aria-pressed',String(set.includes(i))));
      const lineUp = (y,step=26,size=20)=>pictures.forEach((pic,i)=>put(pic,(i-1)*step,y,size));
      switch (id) {
        case 'bedroom':
          actor(set.length ? fort : toy('bed'),0,51,57,'Blanket fort');
          put(cat,0,60,full?17:29); lineUp(41,19,14); break;
        case 'beach':
          actor(toy(main),0,53,full?59:43); lineUp(62,20,16);
          put(cat,-42,57,full && turn%2 ? 13:33); break;
        case 'kitchen':
          actor(toy(main),0,61,43); put(toy('pancakes'),-6,48,27);
          pictures.forEach((pic,i)=>put(pic,-16+i*10,40-i*3,12));
          put(pet(turn%2?'silly':'hungry',p.outfit),-43,55,37); break;
        case 'bathroom':
          actor(cat,-38,56,35,'Blow bubbles');
          pictures.forEach((pic,i)=>{
            const bubble = put(pic,-4+i*24,55-i%2*16,23,'Pop '+props[set[i]],()=>{
              sound('pop'); bubble.remove(); say('Pop!');
            });
            bubble.className = 'w-soap';
          }); break;
        case 'lounge': {
          const tv = actor(toy(main),0,50,56);
          const cast = pictures.length ? pictures : [cat];
          const puppet = add(tv,'',cast[turn%cast.length]); puppet.className = 'w-puppet';
          break;
        }
        case 'playroom':
          put(track,0,52,57);
          actor(toy(props[active]),22,68,12,'Roll marble'); break;
        case 'garden': {
          const height = 17+set.length*9;
          put(toy('sprout'),0,71-height/2,height);
          pictures.forEach((_,i)=>put(toy(['tulip','sunflower','butterfly'][set[i]]),i%2?15:-15,64-i*11,18));
          actor(cat,0,69-height,20,'Climb');
          if (full) put(toy(turn%2?'bee':'snail'),34,60,20); break;
        }
        case 'forest':
          actor(toy('tree'),0,51,55);
          pictures.forEach((pic,i)=>{const x = (i-1)*24, y=i===1?37:52;
            put(treehouse,x,y,27); put(pic,x,y+5,15);
          }); break;
        case 'farm': case 'station':
          ride(toy(main),pictures); break;
        case 'ocean':
          lineUp(61,35,26); actor(toy('whale'),0,42,33); put(cat,0,31,15); break;
        case 'mountains': {
          const sled = actor(toy('sled'),0,64,39);
          const passenger = add(sled,'',toy('snowman')); passenger.className = 'w-passenger';
          pictures.forEach((pic,i)=>{const piece = add(passenger,'',pic); piece.className='w-piece w-piece'+set[i];});
          break;
        }
        case 'market':
          put(pal('Mimi',turn%2),-40,55,37); actor(toy(main),6,59,38);
          pictures.forEach((pic,i)=>put(pic,-7+13*i,47-i%2*6,17)); break;
        case 'hospital':
          actor(pal('Nala',full),0,53,42,'Nala');
          pictures.forEach((pic,i)=>put(pic,[-23,0,19][set[i]],[48,66,41][set[i]],17));
          if (full) put(toy('heart'),29,35,17); break;
        case 'bakery':
          put(svg('<rect x="1" y="45" width="98" height="9" rx="4" fill="#64bda9"/>'),0,68,94);
          actor(toy(main),0,55,27);
          pictures.forEach((pic,i)=>{const x = ((i+turn)%3-1)*32; if (x) put(toy('cupcake'),x,56,24); put(pic,x,41,17);}); break;
        case 'park':
          actor(toy('slide'),0,52,37+set.length*5);
          mochi = put(cat,20,66,19,'Slide with Mochi',act);
          if (set.includes(1)) put(toy('fountain'),39,56,21);
          if (set.includes(2)) put(toy('balloon'),-36,44,21); break;
        case 'zoo':
          props.forEach((name,i)=>{
            const x = (i-1)*36; const html = toy(name);
            const grown = put(html,x,48,31,'Grown '+name,()=>{hop(grown); sound(name==='monkey'?'monkey':'bell');});
            if (set.includes(i)) put(html,x+9,62,18);
          }); break;
        case 'dreams':
          actor(cat,0,50,29,'Flip gravity'); lead.style.rotate=turn%2?'180deg':'0deg';
          pictures.forEach((pic,i)=>put(pic,[-29,29,0][i],(turn+i)%2?35:65,i===2?14:23)); break;
        case 'space':
          actor(toy(main),0,52,42);
          pictures.forEach((pic,i)=>{
            const moon = add(lead,'',pic); moon.className='w-satellite'; moon.style.rotate=(120*i)+'deg';
          }); break;
        case 'music':
          actor(cat,0,34,24,'Conduct');
          pictures.forEach((pic,i)=>{const x = (i-1)*30;
            put(pal(['Coco','Pip','Bruno'][set[i]],true),x,57,24); put(pic,x,67,16);
          }); break;
      }
    }
    function conduct() {
      stopMusic?.();
      const tune = p.melody.length ? p.melody.slice(-8).map(([,key])=>[0,2,4,5,7,9][key]) : [0,2,4,7,4,2];
      function beat(i) {
        const part = set.length ? set[i%set.length] : 0;
        if (part === 0) sound('drum'); else note(tune[i]+(part===1?2:0));
        hop(controls[part ?? 0]);
        if (i+1<tune.length) stopMusic=after(()=>beat(i+1),380);
      }
      beat(0);
    }
    function act() {
      turn++;
      draw();
      if (id === 'music') return conduct();
      if (id === 'zoo') return;
      sound(({bathroom:'water',ocean:'water',kitchen:'eat',market:'eat',lounge:['cow','frog','lion'][set[turn%set.length]]})[id] || 'boing');
      switch (id) {
        case 'playroom': return move(lead,['translate(-45vh,-35vh)','translate(-1vh,-24vh)','translate(-41vh,-10vh)','none'],2200);
        case 'station': case 'farm': case 'mountains': return move(lead,['none','translateX(75vw)','translate(75vw,-120vh)','translate(-86vw,-120vh)','translateX(-86vw)','none'],3600);
        case 'park': return move(mochi,['translate(-34vh,-33vh)','translate(-31vh,-32vh)','none'],1600);
        case 'kitchen': case 'space': return move(lead,['none','translateY(-24%) rotate(180deg)','rotate(360deg)']);
        case 'ocean': return move(lead,['none','translateX(40vh)','translateX(-40vh)','none'],3000);
        case 'market': say('A treat for Mimi!'); break;
      }
      hop(lead);
    }
    const goal = [portal,...places.map(place=>place.id)].find(place=>place!==id && !p.places.includes(place));
    const door = goal && add(root,'Secret door to '+places.find(place=>place.id===goal).name,toy('door'),()=>ctx.travel(goal));
    if (door) { door.className='w-door'; door.hidden=set.length<3; }
    props.forEach((name,i)=>{
      controls.push(add(tray,name,toy(name),()=>{
        active = i;
        const fresh = !set.includes(i);
        if (fresh) { set.push(i); memory.save(); }
        draw();
        const complete = fresh && set.length === 3;
        if (complete && door) door.hidden=false;
        sound(complete ? 'yay':'pop'); say(complete && door?'You found a secret door!':name+'!');
        if (id==='playroom' || id==='music' || (!fresh && id!=='zoo')) act();
        else hop(id==='zoo'?stage.lastChild:lead);
      }));
    });
    add(tray,'Start over','↺',()=>{
      stopMusic?.(); set.length=0; active=turn=0; memory.save(); draw(); if (door) door.hidden=true; say(line);
    });
    draw(); say(line);
  }
  window.wonderGame = id=>({name:stages[id][0],icon:toy(stages[id][1]),play:ctx=>play(ctx,id)});
})();
