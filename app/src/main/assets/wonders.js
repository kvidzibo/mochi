// Each room is a small free-play stage. The original prop sets still unlock secret doors.
(() => {
  const stages = {
    bedroom:['Blanket castle','bed',['teddy bear','star','moon'],'dreams','Turn the blanket into a fort. Which room shall we crawl into?'],
    kitchen:['Silly pancakes','pan',['banana','cheese','apple'],'bakery','Pick a topping, flip a pancake, then offer it to a friend.'],
    bathroom:['Bubble flight','bubbles',['soap','water','duck'],'ocean','Choose what goes in the bubbles. Can you pop them all?'],
    lounge:['Puppet television','television',['cow','frog','lion'],'zoo','Choose a puppet. Turn the dial to change its story!'],
    playroom:['Marble mountain','ball',['ball','planet','orange'],'space','Tap the track to turn the gates. Then let a marble go!'],
    garden:['Up the beanstalk','sprout',['rain','sun','butterfly'],'forest','Grow two vines. Which one will you climb?'],
    farm:['Tractor parade','tractor',['cow','hen','pig'],'market','Make a cardboard ride. Pick a passenger and a delivery!'],
    forest:['Tree village','tree',['squirrel','owl','hedgehog'],'garden','Cross the little bridges and see who lives inside!'],
    beach:['Tiny sand kingdom','sandcastle',['crab','shell','umbrella'],'ocean','Tap the castle to become tiny. Look inside the towers!'],
    ocean:['Whale city','whale',['coral','oyster','jellyfish'],'beach','Ride the whale to a little city. Visit the reef and the lookout!'],
    mountains:['Snow friend','sled',['snowflake','carrot','scarf'],'station','Dress our snow friend, then choose a sled trail.'],
    market:['My little shop','basket',['orange','grapes','watermelon'],'farm','Look in a friend’s thought bubble. Can you pack their order?'],
    hospital:['Silly checkup','doctor',['thermometer','stethoscope','bandage'],'park','Choose a gentle checkup. Tap a friend to see how they feel.'],
    bakery:['Cake factory','cake',['strawberry','chocolate','cherries'],'kitchen','Decorate a cake and send it down the belt to your friend.'],
    park:['Build a slide','slide',['slide','fountain','balloon'],'playroom','Put playground pieces in the two spots. Take Mochi for a ride!'],
    station:['All aboard','train',['suitcase','dog','teddy bear'],'mountains','Pick who comes along. Then choose a track and ride!'],
    zoo:['Find my family','panda',['elephant','panda','monkey'],'forest','Pick a baby, then tap the grown-up who looks like them.'],
    dreams:['Upside down','wand',['cloud','unicorn','rainbow'],'bedroom','Put a friend in the room. Turn gravity to catch stars!'],
    space:['Planet maker','planet',['earth','comet','satellite'],'music','Paint a planet and move its moon. Tap the planet to put it in orbit!'],
    music:['Animal orchestra','music note',['drum','guitar','piano'],'lounge','Choose a part for each friend. Play them yourself or tap the conductor!']
  };
  const toy = name=>toyArt(name);
  const svg = (body,box='0 0 100 100')=>`<svg viewBox="${box}" fill="none" stroke="#804738" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  const colors = ['#ed8c80','#f8ca77','#92d9c3'];
  const arrow = svg('<circle cx="50" cy="50" r="42" fill="#c2f3dd"/><path d="M32 50H67M52 34L68 50L52 66" stroke-width="7"/>');
  const reset = svg('<path d="M27 44a25 25 0 1 1 7 27M26 23v22h23" stroke="#24565f" stroke-width="8"/>');
  const fort = svg('<path fill="#e97467" d="M8 88L17 28H83L94 88Z"/><path fill="#fff2cf" d="M29 86L50 32L72 86Z"/><path fill="#93deca" d="M6 22H20V12H34V22H43V12H57V22H66V12H80V22H94V34H6Z"/><path fill="#ffc658" d="M50 12V1L69 6Z"/>');
  // Furnishings sit behind the actors; each little route ends in a different playable place.
  const rooms = {
    bedroom:[
      '<path d="M164 183q-8-43 27-54q15-21 49 0q34-1 39 38l-10 24Z" fill="#ffedca"/><path d="M169 178q36-20 102-15l-3 28H169Z" fill="#e78783"/><path d="M343 179h109v24H343z" fill="#b98062"/>',
      '<path d="M208 48q102 71 206 0" stroke-width="4"/><path d="M249 71v24m51-15v31m48-31v19m39-31v19"/><path fill="#fff5bc" d="M228 169q82-47 163 0l-15 33H243Z"/>',
      '<path d="M171 190l60-51h147l71 51-23 27H191Z" fill="#f6a69a"/><path d="M206 163h200m-222 20h251m-223 27h219m-199-68l-27 68m72-67l-12 68m57-68l13 68m40-68l29 68" stroke="#ffe2b9" stroke-width="6"/>'
    ],
    forest:[
      '<path d="M148 83h124v16H148zM166 126h94v14h-94z" fill="#b97e59"/><path d="M343 168h107l-11 39h-85z" fill="#f2bd75"/><path d="M367 172q33-58 65 0" stroke-width="6"/><path d="M359 182h83m-76 12h66"/>',
      '<path d="M218 59h180v75H218z" fill="#ffeac2"/><path d="M228 70h160v54H228z" fill="#ace0e3"/><path d="M230 113q66-49 115-12l42-10v34H230z" fill="#aad18f"/><path d="M305 73v51" stroke="#ffe7c1" stroke-width="7"/><path d="M166 193h272m-257 0v23m57-23v23m57-23v23m57-23v23m57-23v23" stroke-width="6"/>',
      '<path d="M268 201q9-69 72-70q74-9 104 61q-71 41-176 9Z" fill="#b99567"/><path d="M287 186q53-55 125-11m-126 15q55-14 129 2m-120 8q53 6 126-8" stroke="#fff0bc" stroke-width="6"/>'
    ],
    beach:[
      '<path d="M294 212V114q0-58 69-58t69 58v98Z" fill="#e2a86b"/><path d="M307 210v-94q0-43 56-43t55 43v94Z" fill="#986451"/><path d="M319 100h83v102h-83z" fill="#f1c07e"/><path d="M335 102v96m22-96v96m22-96v96" stroke="#ae7753" stroke-width="4"/>',
      '<path d="M327 213H182v-31h38v-29h39v-30h34V91h41Z" fill="#eeb376"/><path d="M206 182h121m-86-29h84m-44-30h44" stroke="#fff2bb" stroke-width="5"/><path d="M343 83h112v25H343z" fill="#ffdd9d"/>',
      '<ellipse cx="336" cy="178" rx="119" ry="40" fill="#fff2c8"/><ellipse cx="336" cy="178" rx="100" ry="30" fill="#97e2e5"/><path d="M266 176q21-11 43 0m-20 14q22-11 49 0m10-18q22-11 49 0" stroke="#f4ffff" stroke-width="5"/>'
    ],
    ocean:[
      '<path d="M169 206q-14-18-11-74m10 58q-29-3-36-33m38 25q28-14 25-38m251 64q12-25 6-60m-6 44q26-9 34-39m-38 33q-23-10-26-34" stroke="#e4828f" stroke-width="12"/><circle cx="239" cy="86" r="11" fill="#d6f9ee"/><circle cx="222" cy="61" r="7" fill="#d6f9ee"/>',
      '<path d="M222 204h208v-70a104 75 0 0 0-208 0Z" fill="#989dd1"/><path d="M237 192h178v-58a89 60 0 0 0-178 0Z" fill="#5a839e"/><path d="M179 200h263m-251-14h222" stroke="#f7e0ab" stroke-width="6"/>',
      '<path d="M306 213V106h128v107Z" fill="#a3d3d7"/><path d="M283 114q86-94 173 0Z" fill="#dcb6ea"/><path d="M323 124h94v34h-94Z" fill="#d7faff"/><path d="M369 125v31m-63 27h129" stroke-width="5"/>'
    ]
  };
  const discoveries = {
    bedroom:[
      '<path d="M321 172l29-18 21 5 22-5 29 18-51 18Z" fill="#fff5d5"/><path d="M371 159v31m-31-19 20-6m22 0 20 6"/>',
      '<path fill="#ffeb91" stroke="#d8935b" d="M249 94l4 8 9 2-7 6 1 9-7-4-8 4 2-9-7-6 9-2ZM300 108l5 10 10 1-7 7 2 11-10-5-9 5 2-11-8-7 11-1ZM387 82l4 8 9 2-7 6 1 9-7-4-8 4 2-9-7-6 9-2Z"/>',
      '<ellipse cx="336" cy="173" rx="34" ry="11" fill="#fffaeb"/><ellipse cx="328" cy="170" rx="15" ry="8" fill="#f3b975"/><ellipse cx="343" cy="172" rx="11" ry="7" fill="#fcd49c"/>'
    ],
    forest:[
      '<path d="M351 165q9-24 25 0q9-26 24-1q14-25 33 1" fill="#a9cc79"/>',
      '<path d="M242 96q13-11 25 0q13-11 25 0m35-10q11-10 22 0q11-10 22 0" stroke="#527982" stroke-width="3"/>',
      '<path d="M297 185q31-30 60-12q-7 23-60 12Zm34 6q32-25 61-9q-21 22-61 9Z" fill="#c9d98b" stroke="#8d8956"/>'
    ],
    beach:[
      '<path d="M319 100l-25 13v98l25-9Z" fill="#e4a775"/><path d="M402 100l27 13v98l-27-9Z" fill="#e4a775"/><path d="M319 100v102m83-102v102" stroke="#986451" stroke-width="4"/><path d="M325 104h72v96h-72Z" fill="#fdf2b4" stroke="none"/>',
      '<path d="M397 76v-16m18 22 11-13m2 31h16" stroke="#fff7ca" stroke-width="5"/>',
      '<path d="M276 163q8-19 15 0m101 1q7-23 13 0m-113 22q8-25 17-1" stroke="#fff" stroke-width="5"/><circle cx="358" cy="171" r="7" fill="#f5fdff" stroke="none"/>'
    ],
    ocean:[
      '<path d="M218 106l-14-8v16l14-8q20-18 36 0q-15 18-36 0Zm191-27 14-8v16l-14-8q-20-18-36 0q15 18 36 0Z" fill="#ffcd88"/>',
      '<path d="M303 181q11-19 41-19t41 19q-32 22-82 0Z" fill="#dcb1d6"/><path d="M302 181q11-37 40-37t41 37q-42-19-81 0Z" fill="#f0c9ec"/><circle cx="345" cy="176" r="10" stroke="#c687b9" fill="#fff5de"/>',
      '<path d="M361 130l109-32v81l-109-26Z" stroke="none" fill="#fff1b2" opacity=".72"/><circle cx="370" cy="141" r="11" fill="#fff3b7"/>'
    ]
  };
  const boxcar = i=>svg(`<path fill="#e0a76d" d="M9 46L29 31H87L95 46V75L76 90H9Z"/><path fill="#ffe0a5" d="M9 46L28 31H87L76 46Z"/><path d="M76 46V90"/>${[
    '<circle cx="25" cy="81" r="11" fill="#755554"/><circle cx="64" cy="81" r="11" fill="#755554"/><circle cx="25" cy="81" r="4" fill="#fff4d0"/><circle cx="64" cy="81" r="4" fill="#fff4d0"/>',
    '<path fill="#ef8775" d="M3 65Q50 81 97 62L85 87H22Z"/><path d="M45 64V8L70 33H45" fill="#a1dbbb"/>',
    '<path fill="#91cfc2" d="M47 57L8 74L20 82L64 75L88 64Z"/><path fill="#f38777" d="M79 43L75 21H86L93 43Z"/><path d="M10 46V22M3 34H17" stroke-width="5"/>'
  ][i] || '<path d="M37 42L50 31H68L54 43Z" fill="#fff0c6"/>'}`);
  const scenes = {
    bedroom:{name:'Blanket fort',outside:fort,rooms:[['Pillow nook','teddy bear','book','A book for our teddy!'],['Star lantern room','star','moon','Look! A whole sky in the blankets.'],['Midnight picnic','moon','cupcake','A tiny picnic for two!']]},
    forest:{name:'Tree village',outside:toy,rooms:[['Squirrel’s pantry','squirrel','apple','Squirrel saves a snack for later.'],['Owl’s lookout','owl','telescope','Owl can see the whole village!'],['Hedgehog’s nest','hedgehog','leaf','Hedgehog tucks into the crunchy leaves.']]},
    beach:{name:'Tiny sand kingdom',outside:toy,rooms:[['Crab gatehouse','crab','shell','Crab opens the secret gate!'],['Shell tower','shell','star','The shell rings like a little bell!'],['Courtyard pool','umbrella','water','Splash! Even a tiny castle needs a pool.']]},
    ocean:{name:'Whale city',outside:toy,rooms:[['Coral garden','coral','fish','A school of fish found the garden.'],['Oyster station','oyster','star','Oyster let us peek at its pearl!'],['Jellyfish lookout','jellyfish','bubbles','The lookout lights a path for the whale!']]}
  };
  const counts = ['Zero','One','Two','Three','Four','Five','Six'];
  function play(ctx,id) {
    const [,main,props,portal,line] = stages[id];
    const {root,after,sound,note,say,cleanup} = ctx, p = memory.profile();
    const saved = p.wonders ??= {};
    const set = Array.isArray(saved[id]) ? saved[id] : (saved[id] = []);
    const complete = ()=>props.every((_,i)=>set.includes(i));
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const still = ()=>!p.motion || media.matches;
    const cat = (mood='happy')=>pet(mood,p.outfit);
    const friend = pal;
    root.classList.add('wonder','w-'+id);
    root.innerHTML = '<div class="w-stage"></div><div class="w-tray"></div>';
    const [stage,tray] = root.children;
    const add = (parent,label,art,fn)=>{
      const el = document.createElement(fn?'button':'div');
      if (fn) { el.type='button'; el.setAttribute('aria-label',label); el.onclick=fn; }
      else el.setAttribute('aria-hidden','true');
      el.innerHTML=art; parent.append(el); return el;
    };
    const item = (art,x,y,size,label,fn,rim=false)=>{
      const el=add(stage,label,art,fn);
      el.className='w-item'+(rim?' w-rim':'');
      el.style.cssText=`left:${x/6.2}%;top:${y/2.48}%;width:${size/6.2}%;--size:${size}`;
      return el;
    };
    const tap = (art,x,y,size,label,fn)=>item(art,x,y,size,label,fn,true);
    const paint = body=>{add(stage,'',svg(body,'0 0 620 248')).className='w-paint';};
    const ground = (fill='#ffe0ad',y=193)=>paint(`<ellipse cx="310" cy="${y}" rx="235" ry="35" fill="${fill}" stroke="none"/>`);
    let s, cancel;
    const stopMotion = ()=>stage.getAnimations({subtree:true}).forEach(a=>a.cancel());
    function clear() { cancel?.(); cancel=null; stopMotion(); }
    function motionChanged() { clear(); redraw(); }
    media.addEventListener('change',motionChanged);
    cleanup(()=>{clear(); media.removeEventListener('change',motionChanged);});
    function later(fn,ms) { cancel=after(()=>{cancel=null; fn();},ms); }
    function travelArt(el,points,ms=650) {
      if (still() || !el) return;
      el.getAnimations().forEach(a=>a.cancel());
      const size=Number(el.style.getPropertyValue('--size'));
      el.animate(points.map(([x,y,r=0])=>({transform:`translate(${x/size*100}%,${y/size*100}%) rotate(${r}deg)`})),{duration:ms,easing:'ease-in-out'});
    }
    function begin() {
      clear();
      s={pick:set.filter(i=>props[i]).at(-1) ?? 0, room:-1, rooms:[0,0,0], order:[], bubbles:[], dish:[], baked:false, fed:-1, tale:0,
        gates:[0,0], cup:-1, totals:[0,0,0], vines:[0,0], bloom:[0,0], climb:-1, mode:0, riders:[], destination:-1,
        customer:0, wants:[0,1], checks:[[],[]], belt:[null,null,null], runs:0, builds:[null,null], slot:0,
        rescued:[], gravity:0, collected:[], orbit:0, world:0, moons:[], band:[null,null,null], player:0};
    }
    // These are creations to come back to. Performances, counts and rides start fresh.
    function saveDesign() {
      if (id === 'park' || id === 'playroom' || id === 'space') {
        p.designs ??= {};
        p.designs[id] = id === 'park' ? {builds:s.builds.slice()} :
          id === 'playroom' ? {gates:s.gates.slice()} : {world:s.world, orbit:s.orbit, moons:s.moons.slice()};
        memory.save();
      }
    }
    function restoreDesign() {
      const saved = p.designs?.[id];
      if (!saved) return;
      const valid = n=>[0,1,2].includes(n);
      if (id === 'park') s.builds = s.builds.map((_,i)=>valid(saved.builds?.[i]) ? saved.builds[i] : null);
      if (id === 'playroom') s.gates = s.gates.map((_,i)=>saved.gates?.[i] === 1 ? 1 : 0);
      if (id === 'space') {
        if (valid(saved.world)) s.world=saved.world;
        if (valid(saved.orbit)) s.orbit=saved.orbit;
        if (Array.isArray(saved.moons)) s.moons=[...new Set(saved.moons.filter(n=>n===1||n===2))];
      }
    }
    function redraw() {
      root.classList.toggle('w-still',still());
      const focus = stage.contains(document.activeElement) ? document.activeElement.getAttribute('aria-label') : '';
      stopMotion();
      stage.replaceChildren();
      if (scenes[id]) exploreRoom(); else room();
      if (focus) [...stage.querySelectorAll('button')].find(el=>el.getAttribute('aria-label')===focus)?.focus({preventScroll:true});
      controls.forEach((el,i)=>el.setAttribute('aria-pressed',String(set.includes(i))));
      if (door) door.hidden=!complete();
    }
    const goal = [portal,...places.map(place=>place.id)].find(place=>place!==id && !p.places.includes(place));
    const door = goal && add(root,'Secret door to '+places.find(place=>place.id===goal).name,toy('door'),()=>{
      if (!p.places.includes(goal)) ctx.travel(goal);
    });
    if (door) door.className='w-door';
    const controls = props.map((name,i)=>add(tray,name,toy(name),()=>{
      const was=complete();
      s.pick=i;
      if (!set.includes(i)) { set.push(i); memory.save(); }
      const cue = choose(i);
      saveDesign();
      redraw(); sound(!was && complete() && door?'yay':'pop');
      say(!was && complete() && door?'You found a secret door!':cue || name+'!');
    }));
    add(tray,'Start over',reset,()=>{
      set.length=0;
      if (p.designs) delete p.designs[id];
      memory.save(); begin(); redraw(); say(line);
    });
    const reply = (message,effect='bell')=>{redraw(); sound(effect); say(message);};
    function choose(i) {
      if (scenes[id]) {
        if (s.room>=0) {s.rooms[s.room]=Math.max(1,s.rooms[s.room]); return `${props[i]} came inside with us!`;}
        return;
      }
      switch (id) {
        case 'kitchen': s.dish.push(i); s.dish=s.dish.slice(-3); s.baked=false; s.fed=-1; break;
        case 'bathroom': s.bubbles=Array.from({length:i+2},(_,n)=>({n,i})); return `${counts[i+2]} bubbles to pop!`;
        case 'lounge': return `Now starring ${props[i]}!`;
        case 'garden': return i===2?'Choose a vine to visit!':'Tap a vine to help it grow.';
        case 'farm': case 'station':
          s.riders=s.riders.includes(i)?s.riders.filter(n=>n!==i):[...s.riders,i];
          return `${props[i]} ${s.riders.includes(i)?'is aboard':'hopped out'}!`;
        case 'market': if(s.order.length<3) s.order.push(i); return `${counts[s.order.length]} in the basket.`;
        case 'hospital': {
          const list=s.checks[s.customer];
          if (!list.includes(i)) list.push(i);
          return checkup[s.customer][i];
        }
        case 'bakery': s.belt[0]=i; return `${props[i]} on the cake. Now turn the belt!`;
        case 'park': s.builds[s.slot]=i; s.slot=1-s.slot; return `Try your ${props[i]}!`;
        case 'zoo': return s.rescued.includes(i)?'They’re together! Choose another baby.':`Where is the big ${props[i]}?`;
        case 'dreams': return `${props[i]} can help collect the stars!`;
        case 'space':
          if (!i) s.world=(s.world+1)%3;
          else if(s.moons.includes(i)) s.orbit=(s.orbit+1)%3;
          else s.moons.push(i);
          return i?'Move the little orbit rings to change its path.':'A new surface for our planet!';
        case 'music': s.band[s.player]=i; s.player=(s.player+1)%3; return `${props[i]} joins the band!`;
      }
    }
    function exploreRoom() {
      const spec=scenes[id], room=s.room;
      const outside=id==='bedroom' ? (set.length||room>=0?fort:toy('bed')) : spec.outside(main);
      const arrive=n=>{s.room=n; reply(n<0?'Back outside!':spec.rooms[n][0]+'!',id==='ocean'?'water':'boing');};
      if (room<0) {
        ground(({forest:'#c7e2a3',beach:'#ffe0a0',ocean:'#abe7e9'})[id]);
        const entry=id==='bedroom'&&!set.length?'Build blanket fort':id==='beach'?'Shrink into the sandcastle':id==='ocean'?'Ride into whale city':'Enter '+spec.name;
        item(outside,310,126,205,entry,()=>arrive(0));
        item(cat(),200,181,95);
        spec.rooms.forEach(([name,pic],i)=>tap(toy(pic),430+i*54,190-i%2*61,58,'Go to '+name,()=>arrive(i)));
        set.forEach((i,n)=>{if(props[i])item(toy(props[i]),72+n*46,190-n%2*44,52);});
        return;
      }
      const [name,host,thing,cue]=spec.rooms[room], used=s.rooms[room];
      const style={
        bedroom:['#ffc1ab','#f8d4a8','M116 220L216 24H404L504 220Z','M216 24L274 221M404 24L349 221'],
        forest:['#c7e4af','#d99864','M106 218V73L310 15L514 73V218Z','M142 111H477M142 140H477'],
        beach:['#ffe09f','#fbc47e','M108 217V47H165V29H213V47H407V29H455V47H512V217Z','M121 101H499M121 129H499'],
        ocean:['#afebed','#85cbd5','M96 214Q109 26 310 22Q511 26 524 214Z','M116 153Q311 92 504 153M128 178Q309 130 493 178']
      }[id];
      paint(`<path fill="${style[0]}" stroke="#9b6456" stroke-width="4" d="${style[2]}"/><path d="${style[3]}" stroke="${style[1]}" stroke-width="6"/><ellipse cx="310" cy="201" rx="172" ry="27" fill="${style[1]}" stroke="none"/><path d="M63 195Q131 158 212 189M411 189Q482 156 556 195" stroke="#fff9dc" stroke-width="9" stroke-dasharray="5 15"/>${rooms[id][room]}${used===2?discoveries[id][room]:''}`);
      const decor=[['moon','star','cupcake'],['apple','moon','leaf'],['shell','star','water'],['fish','star','jellyfish']][Object.keys(scenes).indexOf(id)];
      item(toy(decor[room]),310,73,65);
      item(cat(used?'proud':'happy'),245,180,id==='beach'?57:83);
      const action=[['Read to Teddy','Light the stars','Share the picnic'],['Feed squirrel','Look through the telescope','Make a leaf bed'],['Open the crab gate','Ring the shell','Fill the pool'],['Call the fish','Open the oyster','Light the lookout']][Object.keys(scenes).indexOf(id)][room];
      tap(toy(host),395,158,72,action,()=>{
        s.rooms[room]=used===2?1:2;
        reply(cue,id==='ocean'?'water':'bell');
        travelArt(stage.querySelector('.w-discovery'),[[27,17,-18],[0,-12,10],[0,0]],580);
      });
      if (used) item(toy(thing),324,used===2?132:162,used===2?67:43).classList.add('w-discovery');
      if (used===2) item(toy(decor[(room+1)%3]),283,110,44);
      if (set.length) item(toy(props[s.pick]),190,170,46);
      const left=(room+2)%3, right=(room+1)%3;
      tap(toy(spec.rooms[left][1]),73,180,68,'Go to '+spec.rooms[left][0],()=>arrive(left));
      tap(toy(spec.rooms[right][1]),548,180,68,'Go to '+spec.rooms[right][0],()=>arrive(right));
      tap(outside,74,74,61,'Go back outside',()=>arrive(-1));
    }
    const checkup=[['Nala is warm and cozy.','Bum-bum! Nala’s hiccups are gone.','Nala likes a bandage on her paw.'],['Pip is just the right temperature.','Pip’s little heart goes pat-pat!','Pip’s wing gets a soft bandage.']];
    function room() {
      switch (id) {
        case 'kitchen': return kitchen();
        case 'bathroom': return bathroom();
        case 'lounge': return theatre();
        case 'playroom': return marbles();
        case 'garden': return garden();
        case 'farm': return trip(true);
        case 'station': return trip(false);
        case 'mountains': return snow();
        case 'market': return market();
        case 'hospital': return hospital();
        case 'bakery': return bakery();
        case 'park': return playground();
        case 'zoo': return rescue();
        case 'dreams': return gravity();
        case 'space': return planet();
        case 'music': return band();
      }
    }
    function kitchen() {
      ground();
      const names=['Mimi','Bruno'];
      names.forEach((name,i)=>{
        const x=120+i*380;
        tap(friend(name,s.fed===i),x,154,106,`Serve ${name}`,()=>{
          if (!s.baked) return say('Flip the pancake first!');
          s.fed=i; s.baked=false; s.dish=[];
          reply(i?'Bruno takes a biiig bear bite!':'Mimi nibbles around all the edges!','eat');
        });
        if (s.fed===i) item(toy(i?'heart':'star'),x+32,84,50);
      });
      item(toy('pan'),310,163,164,'Flip pancake',()=>{
        s.baked=!s.baked; s.fed=-1;
        dish.innerHTML=toy(s.baked?'pancakes':'pan');
        travelArt(dish,[[0,0],[0,-67,180],[0,0,360]]);
        sound('boing'); say(s.baked?'Flipped! Who gets a bite?':'Other side up!');
      });
      const dish=item(toy(s.baked||s.dish.length?'pancakes':'pan'),306,132,85);
      s.dish.forEach((n,i)=>item(toy(props[n]),274+i*32,121-i%2*13,42));
    }
    function bathroom() {
      ground('#b7e6e6');
      tap(cat('silly'),118,153,111,'Blow bubbles',()=>{
        s.bubbles=Array.from({length:s.pick+2},(_,n)=>({n,i:s.pick})); reply(`${counts[s.bubbles.length]} bubbles!`,'water');
      });
      s.bubbles.forEach(({n,i})=>{
        const bubble=tap(toy(props[i]),233+n*102,133-n%2*60,80,`Pop bubble ${n+1}`,()=>{
          s.bubbles=s.bubbles.filter(b=>b.n!==n);
          reply(s.bubbles.length?`${counts[s.bubbles.length]} left!`:'All popped! Blow some more?','pop');
        });
        bubble.classList.add('w-soap');
      });
      if (!s.bubbles.length) item(toy('bubbles'),340,117,115);
    }
    function theatre() {
      const placesArt=['moon','tree','umbrella'], scene=placesArt[s.tale], who=props[s.pick];
      const speech=[['Moo! Cow wants a nap.','Moo! Cow is looking for apples.','Moo! Cow splashes in the sea.'],['Ribbit! Frog sings to the moon.','Ribbit! Frog jumps into the leaves.','Ribbit! Frog makes a big splash.'],['Roar! Lion tells a bedtime story.','Roar! Lion is king of this tree.','Roar! Lion keeps the beach safe.']];
      paint(`<rect x="100" y="24" width="420" height="189" rx="30" fill="#d1916b" stroke-width="5"/><rect x="125" y="42" width="370" height="135" rx="30" fill="${['#d8c9f1','#c8e4ae','#a9e5e9'][s.tale]}" stroke-width="4"/><path d="M129 46h52l-13 129h-39ZM491 46h-52l13 129h39Z" fill="#e78885"/>`);
      item(toy(scene),345,97,91);
      const puppet=item(toy(who),274,121,111,'Make '+who+' talk',()=>{
        sound(who); say(speech[s.pick][s.tale]); travelArt(puppet,[[0,0],[10,-26,-12],[0,0]]);
      });
      tap(arrow,463,190,60,'Change the puppet scenery',()=>{
        s.tale=(s.tale+1)%3; reply(speech[s.pick][s.tale],who);
      });
      item(cat('laugh'),555,181,91);
    }
    function marbles() {
      const x=s.gates[0]?380:236, land=s.gates[1]?466:s.gates[0]?311:156;
      const path=`M310 41L${x} 104L${s.gates[1]?420:205} 150L${land} 187`;
      paint(`<path d="${path}" stroke="#9d6246" stroke-width="18"/><path d="${path}" stroke="#ffd68d" stroke-width="12"/>${[156,311,466].map((n,i)=>`<path d="M${n-43} 187l11 43h64l11-43Z" fill="${colors[i]}" stroke-width="4"/>`).join('')}`);
      s.gates.forEach((_,i)=>tap(arrow,i?512:110,i?115:88,65,i?'Turn lower ramp':'Turn upper ramp',()=>{
        s.gates[i]=1-s.gates[i]; s.cup=-1; saveDesign(); reply('The ramp points the other way now!');
      }));
      const bowl=[156,311,466];
      bowl.forEach((n,i)=>{
        for(let j=0;j<s.totals[i];j++) item(toy('ball'),n-27+j%3*25,211-Math.floor(j/3)*19,24);
      });
      tap(toy(props[s.pick]),310,37,60,'Roll marble',()=>{
        const cup=bowl.indexOf(land); if (s.totals[cup]>=6) s.totals[cup]=0;
        s.totals[cup]++; s.cup=cup;
        reply(`${counts[s.totals[cup]]} in the ${['pink','yellow','green'][cup]} cup!`,'boing');
        travelArt(stage.querySelector('.w-marble'),[[310-land,-174],[x-land,-111],[(s.gates[1]?420:205)-land,-65],[0,0]],850);
      });
      if(s.cup>=0) item(toy(props[s.pick]),bowl[s.cup],209,31).classList.add('w-marble');
    }
    function garden() {
      ground('#b9df9a');
      s.vines.forEach((n,i)=>{
        const x=195+i*230, y=182-n*33;
        paint(`<path d="M${x} 196Q${x-34} ${y+27} ${x} ${y}" stroke="#60975b" stroke-width="14"/>`);
        for(let j=0;j<n;j++) item(toy('leaf'),x+(j%2?22:-20),171-j*31,46);
        tap(toy(n===3?['tulip','sunflower'][i]:'sprout'),x,y,74,`${s.pick===2?'Visit':'Grow'} ${i?'right':'left'} vine`,()=>{
          if(s.pick===2) {s.bloom[i]=1-s.bloom[i]; reply(s.bloom[i]?'Butterfly found a landing spot!':'Butterfly flies away.');}
          else {s.vines[i]=Math.min(n+1,3); reply(n===3?'Tall enough to climb!':`${counts[n+1]} ${n===0?'leaf':'leaves'} on this vine!`,s.pick?'bell':'water');}
        });
        if(s.bloom[i]) item(toy('butterfly'),x+52,y-13,54);
        tap(arrow,x+(i?85:-85),192,60,`Climb ${i?'right':'left'} vine`,()=>{
          s.climb=i; reply(n===3?'Mochi reached the flower!':'Mochi climbed a little!','boing');
          travelArt(stage.querySelector('.w-climber'),[[0,n*24],[0,0]]);
        });
      });
      const i=s.climb;
      item(cat(i<0?'happy':'proud'),i<0?310:195+i*230+35,i<0?159:172-s.vines[i]*28,76).classList.add('w-climber');
    }
    function trip(cardboard) {
      const descriptions=cardboard?['Make a box car','Make a box sailboat','Make a box plane']:['Take the meadow track','Take the tunnel track','Take the lake track'];
      const stops=cardboard?['basket','fish','book']:['tulip','mountain','duck'];
      const backdrop=['#cdf0b9','#c9e8e2','#d2eafa'];
      const paths=cardboard?['M113 169Q305 216 504 162','M113 169Q303 98 504 162','M113 169Q305 -31 504 162']:['M113 169Q305 219 504 162','M113 169Q307 72 504 162','M113 169Q325 119 504 162'];
      const active=s.destination<0?0:s.destination;
      paint(`<ellipse cx="310" cy="161" rx="256" ry="65" fill="${backdrop[active]}" stroke="none"/><path d="${paths[active]}" stroke="#aa785e" stroke-width="${cardboard?9:18}"/><path d="${paths[active]}" stroke="#fff8d9" stroke-width="5" stroke-dasharray="${cardboard?'4 14':'3 9'}"/>`);
      const icons=cardboard?[0,1,2].map(boxcar):stops.map(toy);
      [0,1,2].forEach(i=>tap(icons[i],212+i*98,52,77,descriptions[i],()=>go(i)));
      if(!cardboard && s.destination===1) paint('<path d="M243 144v-14a65 58 0 0 1 130 0v14h-29v-12a36 30 0 0 0-72 0v12Z" fill="#aa8e8d"/>');
      if(!cardboard && s.destination===2) paint('<ellipse cx="367" cy="192" rx="69" ry="19" fill="#95dbeb" stroke="none"/><path d="M325 190h24m37-5h23m-51 15h29" stroke="#f6ffff"/>');
      if(s.destination>=0) {
        item(toy(stops[active]),533,115,88);
        if(cardboard) item(toy(['apple','water','star'][active]),477,101,52);
      }
      const x=s.destination<0?200:465;
      const vehicle=item(cardboard?boxcar(s.destination):toy('train'),x,158,137,cardboard?'Drive cardboard ride':'Drive train',()=>go(active));
      s.riders.forEach((n,i)=>{
        const passenger=add(vehicle,'',toy(props[n]));
        passenger.className='w-rider'; passenger.style.left=(cardboard?11+24*i:-25-i*29)+'%';
      });
      function go(i) {
        s.destination=i; s.mode=i;
        const call=cardboard?['The box rolls to the hay!','The box sails to the fish!','The box flies with the mail!'][i]:['Across the meadow!','Through the tunnel!','Along the lake!'][i];
        reply(`${call} ${counts[s.riders.length]} aboard.`,cardboard&&i===1?'water':'boing');
        travelArt(stage.querySelector(`[aria-label="${cardboard?'Drive cardboard ride':'Drive train'}"]`),[[-285,0],[-137,(cardboard?[29,-23,-100]:[30,-43,-20])[i]],[0,0]],1050);
      }
    }
    function snow() {
      paint('<path d="M40 211Q133 30 249 68L391 172Q460 222 584 201L580 225H40Z" fill="#e9faff" stroke="#aad3e4" stroke-width="4"/><path d="M195 93Q360 202 511 201M227 77Q400 111 511 201" stroke="#b5d8ec" stroke-width="7" stroke-dasharray="5 13"/>');
      const x=s.destination<0?202:468;
      const sled=item(toy('sled'),x,176,123,'Ride sled',()=>ride(s.mode));
      const rider=add(sled,'',toy('snowman')); rider.className='w-snowman';
      set.filter(n=>props[n]).forEach((n)=>{add(rider,'',toy(props[n])).className='w-wear w-wear'+n;});
      tap(toy('tree'),93,152,69,'Take the tree trail',()=>ride(0));
      tap(toy('star'),523,98,69,'Take the star trail',()=>ride(1));
      if(s.destination>=0) item(toy(s.mode?'star':'tree'),550,191,61);
      function ride(i) {
        s.destination=i; s.mode=i; reply(i?'Snow friend caught a star!':'Snow friend waved to the trees!','boing');
        travelArt(stage.querySelector('[aria-label="Ride sled"]'),[[-270,-70],[-155,i?-52:8],[0,0]],900);
      }
    }
    function market() {
      ground();
      const names=['Mimi','Coco'];
      names.forEach((name,i)=>tap(friend(name,s.fed===i),104+i*412,163,92,`Shop with ${name}`,()=>{
        s.customer=i; s.order=[]; s.fed=-1;
        const first=(s.runs+i)%3; s.wants=i?[first,first]:[first,(first+1)%3];
        reply(i?'Coco wants two the same!':'Mimi wants two different fruits!');
      }));
      paint(`<ellipse cx="${s.customer?501:116}" cy="61" rx="64" ry="36" fill="#fffdf0" stroke="#db9d73"/><circle cx="${s.customer?510:110}" cy="104" r="6" fill="#fffdf0"/>`);
      s.wants.forEach((n,i)=>item(toy(props[n]),(s.customer?478:93)+i*46,61,43));
      tap(toy('basket'),311,161,119,'Give the basket',()=>{
        if (!s.order.length) return say('Let’s put something in the basket.');
        const match=s.wants.length===s.order.length && [...s.wants].sort().join() === [...s.order].sort().join();
        if (match) {
          s.fed=s.customer; s.order=[]; s.runs++;
          const first=(s.runs+s.customer)%3; s.wants=s.customer?[first,first]:[first,(first+1)%3];
          reply(s.customer?'Coco chirps and shares one with you!':'Mimi does a little thank-you dance!','yay');
        } else {s.order=[]; reply('A snack for Mochi. Look at the next order and try again!','eat');}
      });
      s.order.forEach((n,i)=>tap(toy(props[n]),260+i*51,102,49,`Take out ${props[n]} ${i+1}`,()=>{
        s.order.splice(i,1); reply(`${counts[s.order.length]} left in the basket.`);
      }));
      if(s.fed>=0) item(toy('heart'),s.fed?559:63,152,43);
    }
    function hospital() {
      ground('#d4edda');
      ['Nala','Pip'].forEach((name,i)=>{
        const list=s.checks[i], x=i?435:185;
        tap(friend(name,list.length>1),x,147,i===s.customer?133:97,`Check on ${name}`,()=>{
          s.customer=i; reply(list.length===3?(i?'Pip flaps a thank-you!':'Nala purrs and asks for a cuddle!'):(i?'Pip has a tickly wing.':'Nala has the hiccups.'),'hug');
        });
        list.forEach((n,j)=>item(toy(props[n]),x-53+j*53,218,47));
      });
      if(s.checks[s.customer].length===3) item(toy('heart'),310,87,79);
      else item(toy('doctor'),310,96,74);
    }
    function bakery() {
      paint('<rect x="94" y="138" width="431" height="58" rx="27" fill="#72c9b2" stroke-width="5"/>'+Array.from({length:9},(_,i)=>`<circle cx="${126+i*45}" cy="168" r="14" fill="#ffdf9e" stroke-width="4"/>`).join(''));
      const names=['Mimi','Bruno'];
      tap(friend(names[s.customer],s.runs>0),535,105,92,'Change cake customer',()=>{
        s.customer=1-s.customer; reply(s.customer?'Bruno likes a BIG slice!':'Mimi likes a tiny cupcake.');
      });
      s.belt.forEach((n,i)=>{
        const x=157+i*145;
        const cake=item(toy(n===null?'cupcake':s.customer?'cake':'cupcake'),x,128,87,i===0?'Cake decorating spot':undefined,i===0?()=>say('Choose a topping below.'):undefined);
        cake.classList.add('w-cake');
        if(n!==null) add(cake,'',toy(props[n])).className='w-topping';
        else if(i>0) cake.classList.add('w-unbaked');
      });
      if (s.runs) item(toy('heart'),568,175,51);
      tap(arrow,308,207,65,'Turn bakery conveyor',()=>{
        const served=s.belt[2], moving=s.belt.some(n=>n!==null);
        s.belt=[null,s.belt[0],s.belt[1]];
        if(served!==null) s.runs=(s.runs%6)+1;
        reply(served!==null?`${counts[s.runs]} ${s.runs===1?'cake':'cakes'} served! ${s.customer?'Bruno takes a big bite!':'Mimi takes a tiny bite!'}`:moving?'The cakes moved one spot.':'Put a topping on the first cake.',served!==null?'eat':'pop');
        if(!still() && moving) for(const el of stage.querySelectorAll('.w-cake:not(.w-unbaked)')) {
          if(el!==stage.querySelector('.w-cake')) el.animate([{transform:'translateX(-167%)'},{transform:'none'}],{duration:440,easing:'ease-out'});
        }
      });
    }
    function playground() {
      ground('#c8e6a7');
      s.builds.forEach((n,i)=>{
        const x=207+i*205;
        paint(`<ellipse cx="${x}" cy="188" rx="93" ry="30" fill="${i===s.slot?'#ffe198':'#faf2c9'}" stroke="#b19568" stroke-width="3" stroke-dasharray="7 8"/>`);
        tap(toy(n===null?'star':props[n]),x,123,93,`Build in ${i?'right':'left'} spot`,()=>{
          s.slot=i;
          if(n!==null) { s.builds[i]=(n+1)%3; saveDesign(); }
          reply(n===null?'Choose a piece below.':`Now try the ${props[s.builds[i]]}!`);
        });
        tap(arrow,x,194,56,`Play in ${i?'right':'left'} spot`,()=>ride(i));
      });
      item(cat(s.destination<0?'happy':'laugh'),s.destination<0?309:238+s.destination*205,174,78,'Slide with Mochi',()=>ride(s.destination<0?s.slot:s.destination));
      if(s.destination>=0 && s.builds[s.destination]===1) item(toy('water'),194+s.destination*205,78,52);
      if(s.destination>=0 && s.builds[s.destination]===2) item(toy('balloon'),271+s.destination*205,70,68);
      function ride(i) {
        const n=s.builds[i];
        if(n===null) {s.slot=i; return reply('Put a piece in this spot first.');}
        s.destination=i; reply(['Whee, down the slide!','Splash in the fountain!','Bounce up to the balloon!'][n],n===1?'water':'boing');
        travelArt(stage.querySelector('[aria-label="Slide with Mochi"]'),[[-38,n===0?-85:0],[-12,n===2?-91:-22],[0,0]],760);
      }
    }
    function rescue() {
      ground('#cbe9b4');
      props.forEach((name,i)=>{
        const x=150+i*160;
        tap(toy(name),x,100,113,'Grown '+name,()=>{
          if(s.rescued.includes(s.pick)) return say('Choose another little one.');
          if(s.pick!==i) {sound('bell'); return say(`That’s the big ${name}. Look for the one with a face like the baby.`);}
          s.rescued.push(i); reply(`${counts[s.rescued.length]} ${s.rescued.length===1?'family':'families'} together! ${['A trunk hug!','A soft panda cuddle!','A monkey piggyback!'][i]}`,'hug');
        });
        const home=s.rescued.includes(i), baby=tap(toy(name),home?x+48:150+((i+1)%3)*160,home?146:197,69,`Little ${name}`,()=>{
          s.pick=i; reply(home?'Safe with family!':`Where is the big ${name}?`);
        });
        if(!home && i===s.pick) baby.classList.add('w-picked');
        if(home) item(toy('heart'),x-44,150,41);
      });
    }
    function gravity() {
      paint('<path d="M113 45Q310 16 507 45V203Q310 233 113 203Z" fill="#dccaf2" stroke="#a388bd" stroke-width="4"/><path d="M134 53Q309 27 485 53M134 196Q309 222 485 196" stroke="#ffecd0" stroke-width="11"/>');
      const corners=[[205,179],[412,179],[412,66],[205,66]], [x,y]=s.collected.length ? corners[s.gravity] : [310,125];
      corners.forEach(([sx,sy],i)=>{
        if(!s.collected.includes(i)) tap(toy('star'),sx,sy,53,`Catch star ${i+1}`,()=>fall(i));
        else item(toy('star'),262+i*32,125,31);
      });
      item(toy(props[s.pick]),x+(x<300?-42:42),y,64);
      tap(cat(),x,y,72,'Flip gravity',()=>fall((s.gravity+2)%4));
      tap(arrow,92,123,61,'Turn gravity left',()=>fall((s.gravity+3)%4));
      tap(arrow,528,123,61,'Turn gravity right',()=>fall((s.gravity+1)%4));
      function fall(i) {
        s.gravity=i;
        if(s.collected.length===4) s.collected=[];
        if(!s.collected.includes(i)) s.collected.push(i);
        reply(`${counts[s.collected.length]} ${s.collected.length===1?'star':'stars'} caught!`,s.collected.length===4?'yay':'boing');
        const [nx,ny]=corners[i];
        travelArt(stage.querySelector('[aria-label="Flip gravity"]'),[[x-nx,y-ny],[0,0,i>=2?180:0]]);
      }
      if(s.gravity>=2) stage.querySelector('[aria-label="Flip gravity"]').style.rotate='180deg';
      stage.querySelector('[aria-label="Turn gravity left"]').style.rotate='180deg';
    }
    function planet() {
      const [base,land]=[['#91d2e2','#98d28e'],['#ecac8c','#ffd284'],['#c7aaee','#e698ca']][s.world];
      paint(`<rect x="80" y="18" width="460" height="210" rx="96" fill="#49446e" stroke="#f7d3ac" stroke-width="4"/>${[111,177,200,250,367,445,502].map((x,i)=>`<circle cx="${x}" cy="${47+i*29%143}" r="4" fill="#fff4b4" stroke="none"/>`).join('')}<ellipse cx="310" cy="125" rx="${108+s.orbit*27}" ry="${53+s.orbit*10}" stroke="#ecd3ff" stroke-dasharray="5 12"/>`);
      item(svg(`<circle cx="50" cy="50" r="42" fill="${base}"/><path fill="${land}" d="M13 39L27 25L42 28L54 45L42 55L38 73L24 65Z M57 17L77 24L86 45L72 51L60 40Z M63 62L76 57L87 65L78 78L63 85L54 74Z"/><path d="M17 47Q19 32 31 27" stroke="#fff6e6" stroke-width="5"/>`),310,124,139,'Spin planet',()=>{
        s.mode=(s.mode+1)%4; reply('Around our little planet!','boing');
        travelArt(stage.querySelector('[aria-label="Spin planet"]'),[[0,0],[0,0,360]],700);
      });
      s.moons.forEach((n,i)=>{
        const points=[[310,72-s.orbit*10],[418+s.orbit*27,124],[310,178+s.orbit*10],[202-s.orbit*27,124]];
        const [x,y]=points[(s.mode+i*2)%4]; item(toy(props[n]),x,y,58);
      });
      tap(arrow,514,178,61,'Change orbit size',()=>{s.orbit=(s.orbit+1)%3; saveDesign(); reply(['A close orbit.','A wider orbit.','The widest orbit!'][s.orbit]);});
      tap(toy('earth'),105,174,61,'Paint planet',()=>{s.world=(s.world+1)%3; saveDesign(); reply('A new planet surface!');});
    }
    function band() {
      ground('#e6d5f3');
      const names=['Coco','Pip','Bruno'];
      names.forEach((name,i)=>{
        const n=s.band[i], x=143+i*167;
        const player=tap(friend(name,s.player===i),x,147,94,'Play with '+name,()=>{
          s.player=i;
          if(n===null) return reply(`Give ${name} an instrument.`);
          if(!n) sound('drum'); else note([0,5,9][i]+(n===1?2:0));
          say([`${name} taps softly.`,`${name} strums a bouncy tune.`,`${name} plays a bright note.`][n]);
          travelArt(player,[[0,0],[0,-16],[0,0]],390);
        });
        if(s.player===i) player.classList.add('w-picked');
        if(n!==null) item(toy(props[n]),x,205,53);
      });
      tap(cat('dance'),310,51,77,'Conduct',()=>{
        clear();
        const melody=p.melody.length?p.melody.slice(-8).map(([,key])=>[0,2,4,5,7,9][key]):[0,2,4,7,4,2];
        const parts=s.band.map((part,i)=>[part,i]).filter(([part])=>part!==null);
        if (!parts.length) return say('Choose an instrument for our band!');
        function beat(i) {
          const [part,player]=parts[i%parts.length];
          if(!part) sound('drum'); else note(melody[i]+(part===1?2:0));
          const name=names[player];
          travelArt(stage.querySelector(`[aria-label="Play with ${name}"]`),[[0,0],[0,-13],[0,0]],270);
          if(i+1<melody.length) later(()=>beat(i+1),310);
        }
        say('Ready, band!'); beat(0);
      });
    }
    begin(); restoreDesign(); redraw(); say(line);
  }
  window.wonderGame = id=>({name:stages[id][0],icon:toy(stages[id][1]),play:ctx=>play(ctx,id)});

  // Real-room journeys are independent of the wand's prop sets and secret doors.
  const journeys = {
    station:['train',['mountains','garden'],[
      ['Load the little train','suitcase','Click! Our suitcase is aboard.','wood'],
      ['Ring the train bell','bell','Ding-ding! The little train is ready.','metal']]],
    mountains:['sled',['garden','station'],[
      ['Brush snow off the sled','snowflake','Swish! A clear run through the snow.','soft'],
      ['Tuck a scarf on the sled','scarf','All snug. Down the hill we go!','soft']]],
    garden:['basket',['station','mountains'],[
      ['Water the garden stop','water','Drip, drop. Look at that flower grow!','water'],
      ['Pack a flower for the train','sunflower','A sunny flower for the ride!','leaf']]],
    farm:['tractor',['market'],[
      ['Load the tractor basket','basket','The apples fit in our little trailer.','wood'],
      ['Honk for the farm parade','cow','Beep-beep! Cow is waving us off.','rubber']]],
    market:['basket',['farm'],[
      ['Weigh the farm apples','apple','Down goes the scale. Just right!','wood'],
      ['Pack the market basket','basket','A basket of treats to take to the farm.','paper']]],
    beach:['whale',['ocean'],[
      ['Call the whale ferry','shell','Whooo! Whale heard the shell.','water'],
      ['Climb aboard the whale','ticket','Splash! Our whale ferry is ready.','paper']]],
    ocean:['whale',['beach'],[
      ['Find the whale’s bubbles','bubbles','Pop-pop! There’s our whale!','water'],
      ['Light the way for the whale','star','The light shows the way back to the beach.','glass']]],
    zoo:['monkey',['forest'],[
      ['Help the little monkey','leaf','A soft leaf bridge for little monkey.','leaf'],
      ['Offer little monkey a banana','banana','A snack, and a tiny monkey grin.','soft'],
      ['Reunite the monkey family','monkey','There’s big monkey! Time for a cuddle.','soft']]],
    forest:['owl',['zoo'],[
      ['Help the little owl','leaf','Let’s lift the leaves gently. There’s little owl!','leaf'],
      ['Make a soft owl nest','nest','Soft leaves make a warm nest.','soft'],
      ['Reunite the owl family','owl','Big owl found us! They’re cozy together.','soft']]]
  };
  const signs = {
    station:'train', mountains:'mountain', garden:'sunflower', farm:'tractor', market:'basket',
    beach:'sandcastle', ocean:'coral', forest:'tree', zoo:'elephant'
  };
  const bundles={station:'suitcase',mountains:'scarf',garden:'sunflower',farm:'apple',market:'basket',beach:'shell',ocean:'star'};
  const interiors = {
    bedroom:['Peek in the blanket fort',fort,['#a86280','#f2aaad','#ffdfae'],[
      ['Open the pillow nook','Fluff Teddy’s pillow','Read to Teddy','soft'],
      ['Open the star lantern room','Uncover the lantern','Light the stars','glass'],
      ['Open the midnight picnic','Open the picnic basket','Share the picnic','paper']]],
    forest:['Peek inside the treehouse',toy('tree'),['#507d69','#91ba79','#ffdc9f'],[
      ['Open Squirrel’s pantry','Find Squirrel’s snack','Feed Squirrel','wood'],
      ['Open Owl’s lookout','Unfold the telescope','Look through the telescope','glass'],
      ['Open Hedgehog’s nest','Find a soft leaf','Make a leaf bed','leaf']]],
    beach:['Peek in the sandcastle',toy('sandcastle'),['#b97863','#f0a873','#ffdea0'],[
      ['Open the crab gatehouse','Lift the shell latch','Open the crab gate','wood'],
      ['Open the shell tower','Find the tower shell','Ring the shell','glass'],
      ['Open the courtyard pool','Uncover the pool','Fill the pool','water']]],
    ocean:['Peek inside whale city',toy('coral'),['#367b87','#69b7bb','#c5f1df'],[
      ['Open the coral garden','Peek behind the coral','Call the fish','water'],
      ['Open Oyster station','Find Oyster’s pearl','Open the oyster','glass'],
      ['Open the jellyfish lookout','Uncover the lookout light','Light the lookout','glass']]]
  };
  const record = value=>value && typeof value === 'object' && !Array.isArray(value);
  const count = (n,max)=>Number.isInteger(n) && n>=0 && n<=max ? n : 0;
  const checkpoint = (p,key)=> record(p.roomJourneys) && Object.hasOwn(p.roomJourneys,key) ? p.roomJourneys[key] : undefined;
  function saveCheckpoint(p,key,value) {
    if (!record(p.roomJourneys)) p.roomJourneys={};
    p.roomJourneys[key]=value;
    memory.save();
  }
  const allowed = (p,id)=>!p.places?.includes(id);
  const badge = picture=>`<span class="jr-badge" aria-hidden="true">${toy(picture)}</span>`;
  const roomMark = (picture,extra)=>`<span class="jr-figure" aria-hidden="true">${picture}</span>${extra||''}`;
  const starWink = svg('<path d="M50 6Q55 44 94 50Q55 56 50 94Q44 55 6 50Q44 44 50 6Z" fill="#fff3a6" stroke-width="4"/>');
  const roomArrow = svg('<path d="M12 50H81M54 22L82 50L54 78" stroke="#765044" stroke-width="13"/>');

  function motion(p,cleanup) {
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    let animation;
    const stop=()=>{animation?.cancel(); animation=null;};
    media.addEventListener('change',stop);
    cleanup(()=>{stop(); media.removeEventListener('change',stop);});
    return (el,distance=0)=>{
      stop();
      if (!el || !p.motion || media.matches || document.hidden) return;
      animation=el.animate([{transform:`translateX(${distance}%) rotate(-7deg)`},
        {transform:'translateY(-13%) rotate(5deg)',offset:.53},{transform:'none'}],{duration:430,easing:'ease-out'});
    };
  }

  window.journeyRoom = ctx=>{
    const {screen,button,say,activity,playroom,cleanup}=ctx, p=memory.profile(), id=p.room;
    const route=journeys[id], inside=interiors[id];
    if ((!route && !inside) || !allowed(p,id)) return;
    let carried=ctx.ride?.bundle || '';
    const layer=document.createElement('div');
    layer.className='jr-room'; screen.append(layer);
    const live=()=>layer.isConnected && memory.profile()===p && p.room===id && allowed(p,id) && !ctx.busy?.();
    const move=motion(p,cleanup);
    const rescue=id==='zoo' || id==='forest';
    const indoorKey=id+'Inside', positions=new Map();
    const number=()=>count(checkpoint(p,id),route[2].length);
    function add(cls,label,html,tap) {
      const el=button(layer,'jr-piece '+cls,label,html,()=>{if (live()) tap(el);});
      el.type='button'; return el;
    }
    function reunite(animal) {
      const family=document.createElement('div');
      family.className='jr-reunion'; family.setAttribute('aria-hidden','true');
      family.innerHTML=toy(animal)+toy(animal)+toy('heart');
      layer.append(family);
      ctx.after(()=>family.remove(),2600);
    }
    function redraw(focus='') {
      layer.replaceChildren();
      if (route) {
        const [vehicle,links,steps]=route;
        const n=number(), ready=n===steps.length;
        const [label,item,message,kind]=steps[ready?0:n];
        const cargo=rescue ? (ready?vehicle:(n===0?'leaf':n===2?steps[1][1]:'')) : (carried || (n?steps[n-1][1]:''));
        const cargoArt=cargo ? `<span class="jr-cargo${rescue&&n===0?' jr-cover':''}" aria-hidden="true">${toy(cargo)}</span>` : '';
        add('jr-ride',ready ? (rescue?'Play the '+vehicle+' rescue again':'Play the '+vehicle+' stop again') : label,
          roomMark(toy(vehicle),cargoArt+(ready ? badge('star') : n ? badge(item) : `<span class="jr-wink" aria-hidden="true">${starWink}</span>`)),el=>{
            const focused=document.activeElement===el;
            carried='';
            saveCheckpoint(p,id,ready ? 1 : n+1);
            const next=ready ? 1 : n+1;
            redraw(focused ? '.jr-ride' : '');
            move(layer.querySelector('.jr-ride .jr-figure'),!rescue&&next===steps.length ? -35 : 0);
            sounds.material(kind);
            if (next===steps.length) {
              sounds.accent(rescue?'nature':'travel');
              if (rescue) reunite(vehicle);
            }
            say(message);
          });
        const goal=links.find(to=>allowed(p,to));
        ctx.rideGoal=ready && goal;
        ctx.updateTrailSign?.();
        if (ready && goal) {
          const dest=places.find(place=>place.id===goal);
          const label=(rescue?'Follow the trail to ':'Ride to ')+dest.name;
          const sign=svg('<path d="M39 48H54V94H39Z" fill="#c98e64"/><path d="M7 12H69L94 35L69 61H7Q3 61 3 56V17Q3 12 7 12Z" fill="#ffe7a4" stroke-width="4"/>');
          const link=add('jr-link',label,`<span class="jr-sign" aria-hidden="true">${sign}</span><span class="jr-landmark" aria-hidden="true">${toy(signs[goal])}</span><span class="jr-arrow" aria-hidden="true">${roomArrow}</span>`,()=>{
            if (number()!==steps.length || !allowed(p,goal)) return;
            ctx.travel(goal,rescue ? null : {vehicle:vehicle==='basket' ? (id==='market'?'tractor':'train') : vehicle,bundle:bundles[id]});
          });
          link.dataset.destination=goal;
        }
      }
      if (inside) {
        add('jr-entrance',inside[0],roomMark(inside[1],badge('door')),()=>{
          activity({play:inner=>journeyInterior(inner,p,id,indoorKey)},playroom);
        });
      }
      layout();
      if (focus) layer.querySelector(focus)?.focus({preventScroll:true});
    }
    // Fit the little stage around the room's toys, speech, scenery targets and trail clue.
    // Refit while resizing, and when the speech bubble changes size after a tap.
    const candidates=[[67,29],[66,27],[86,22],[21,27],[89,29],[68,22],[13,30],[61,22],[22,20],
      [76,19],[90,48],[12,44],[27,36],[68,46],[33,27],[15,20],[85,56],[8,46],[21,55],[77,49]];
    function layout() {
      if (!live()) return;
      const taken=[...screen.querySelectorAll('button:not(.jr-piece)')]
        .map(el=>el.getBoundingClientRect()).filter(r=>r.width&&r.height);
      const bounds=screen.getBoundingClientRect();
      for (const el of layer.querySelectorAll('.jr-piece')) {
        const w=el.offsetWidth, h=el.offsetHeight, previous=positions.get(el.className);
        const options=previous?[previous,...candidates]:candidates.slice();
        if (el.classList.contains('jr-link')) {
          const [x,y]=positions.get('jr-piece jr-ride'), gap=(w+6)*100/bounds.width;
          options.unshift([x+gap,y],[x-gap,y],[x,y+(h+6)*100/bounds.height]);
        }
        let cost=Infinity, best=candidates[0];
        for (const pos of options) {
          const x=bounds.left+bounds.width*pos[0]/100-w/2, y=bounds.top+bounds.height*pos[1]/100-h/2;
          if (x<bounds.left+4 || y<bounds.top+4 || x+w>bounds.right-4 || y+h>bounds.bottom-4) continue;
          const hit=taken.reduce((sum,r)=>sum+Math.max(0,Math.min(r.right+3,x+w)-Math.max(r.left-3,x))*
            Math.max(0,Math.min(r.bottom+3,y+h)-Math.max(r.top-3,y)),0);
          if (hit<cost) {cost=hit; best=pos;}
          if (!hit) break;
        }
        positions.set(el.className,best);
        el.style.left=best[0]+'%';el.style.top=best[1]+'%';
        taken.push(el.getBoundingClientRect());
      }
    }
    redraw();
    if (carried) move(layer.querySelector('.jr-ride .jr-figure'),-48);
    const observer=new ResizeObserver(layout);
    observer.observe(screen);
    const speech=screen.querySelector('.bubble'); if (speech) observer.observe(speech);
    cleanup(()=>{observer.disconnect(); layer.remove();});
  };

  function journeyInterior(ctx,p,id,key) {
    const {root,cleanup,say}=ctx;
    if (memory.profile()!==p || p.room!==id || !allowed(p,id)) return;
    const [,,palette,actions]=interiors[id], spec=scenes[id];
    const stored=checkpoint(p,key);
    const progress=[0,1,2].map(i=>count(Array.isArray(stored?.found) ? stored.found[i] : null,2));
    let nook=count(stored?.nook,2);
    const store=()=>saveCheckpoint(p,key,{nook,found:progress.slice()});
    const move=motion(p,cleanup);
    const [ink,middle,light]=palette;
    root.classList.add('jr-interior','jr-inside-'+id);
    const room=document.createElement('div'), doors=document.createElement('div');
    room.className='jr-cutaway'; doors.className='jr-nooks'; root.append(room,doors);
    const active=()=>root.isConnected && memory.profile()===p && p.room===id && allowed(p,id);
    const add=(parent,cls,label,html,tap)=>{
      const el=document.createElement(tap?'button':'span'); el.className=cls; el.innerHTML=html;
      if (tap) {el.type='button';el.setAttribute('aria-label',label);el.onclick=()=>{if(active()) tap(el);};}
      else el.setAttribute('aria-hidden','true');
      parent.append(el); return el;
    };
    const windowDraw = (x,icon)=>`<g transform="translate(${x} 53)"><path d="M0 80V30a38 38 0 0 1 76 0v50Z" fill="${ink}" stroke="${middle}" stroke-width="7"/><path d="M9 71V31a29 29 0 0 1 58 0v40Z" fill="${light}" stroke="none"/></g>`+
      `<svg x="${x+11}" y="68" width="54" height="54">${toy(icon)}</svg>`;
    const backdrops={bedroom:['moon','star','star'],forest:['leaf','butterfly','mushroom'],beach:['shell','star','water'],ocean:['fish','bubbles','jellyfish']};
    function draw(focus='') {
      const found=progress[nook], [,host,thing,cue]=spec.rooms[nook];
      const [,open,use,kind]=actions[nook];
      const sky=backdrops[id];
      room.innerHTML=`<span class="jr-walls" aria-hidden="true">${svg(
        `<path d="M22 242V99Q30 25 99 23Q312 -8 521 23Q590 25 598 99V242Z" fill="${ink}" stroke="${light}" stroke-width="5"/>
        <path d="M39 219V109Q47 51 108 43Q313 13 514 43Q574 50 581 109V219Z" fill="${middle}" stroke="none"/>
        <path d="M53 211L145 173H475L567 211Q577 228 563 237H57Q43 229 53 211Z" fill="${light}" stroke="none"/>
        <path d="M96 213Q309 180 529 213M70 228Q310 195 548 228" stroke="${middle}" stroke-width="3" opacity=".67"/>
        ${windowDraw(98,sky[nook])}${windowDraw(446,sky[(nook+1)%3])}
        ${rooms[id][nook]}${found===2?discoveries[id][nook]:''}`,'0 0 620 248')}</span>`;
      add(room,'jr-guest','',pet(found===2?'proud':'happy',p.outfit));
      add(room,'jr-host',found?'Say hello to '+host:open,toy(host),el=>{
        if (!progress[nook]) {
          progress[nook]=1; store(); draw(document.activeElement===el ? '.jr-find' : '');
          move(room.querySelector('.jr-find svg')); sounds.material(kind); say(use+'!');
          return;
        }
        move(el.querySelector('svg')); ctx.sound('hug'); say('Hello, '+host+'!');
      });
      if (found) {
        add(room,'jr-find'+(found===2?' jr-found':''),use,toy(thing),el=>{
          if (progress[nook]!==2) {
            progress[nook]=2; store(); draw(document.activeElement===el ? '.jr-find' : '');
            sounds.accent('play');
          }
          move(room.querySelector('.jr-find svg')); sounds.material(kind); say(cue);
        });
      }
      doors.replaceChildren();
      spec.rooms.forEach(([name,mark],i)=>{
        const door=add(doors,'jr-nook',actions[i][0],toy(mark)+(progress[i]===2 ? badge('star') : ''),el=>{
          const focused=document.activeElement===el;
          nook=i; store(); draw(focused ? `.jr-nook:nth-child(${i+1})` : '');
          sounds.material(id==='ocean'?'water':'wood'); say(name+'!');
        });
        door.setAttribute('aria-pressed',String(i===nook));
      });
      if (focus) root.querySelector(focus)?.focus({preventScroll:true});
    }
    draw(); sounds.material(id==='ocean'?'water':'wood'); say(spec.rooms[nook][0]+'!');
  }
})();
