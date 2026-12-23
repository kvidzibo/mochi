// A second shelf for free play, reachable from every room without disturbing the learning catalogue.
(() => {
  const toy = name => toyArt(name);
  const buddies = [...friends.map(f=>f.name),'Dragon'];
  const face = (name,joy) => name === 'Dragon' ? toy('dragon') : pal(name,joy);
  function companions(p) {
    return buddies.filter(name=>name !== 'Dragon' || p.littlePet).map(name=>({name,icon:face(name,true)}));
  }
  window.skyPlay = (screen,weather,button,react,say,changeSky) => {
    const p = memory.profile();
    if (!weather && !p.cloud) return;
    const scenes = [
      ['Little cloud',['cloud'],'Here comes the rain!','water','💧'],
      ['Catch the firefly',['bee','star','moon'],'A little light for the night!','bell','✨'],
      ['Splash in the puddle',['puddle','water','rainbow'],'Splish, splash! Here comes a rainbow!','water','💦'],
      ['Roll a snowball',['snowflake','snowman','sled'],'Snowy toes! Let’s go sledding!','boing','❄️']
    ];
    const [label,items,line,noise,fx] = scenes[weather];
    let i = 0;
    const el = button(screen,'sky-play sky-'+weather,label,toy(items[0]),()=>{
      if (!weather) {
        changeSky(2);
        const thirsty = p.room === 'garden' && p.plots?.filter(plot=>plot?.stage===1);
        if (thirsty) thirsty.forEach(plot=>plot.stage++);
        memory.save(); react('happy',fx,noise); say(thirsty?.length ? 'Little cloud watered the garden!' : line);
      } else {
        i = (i+1)%items.length;
        el.innerHTML = toy(items[i]);
        if (weather === 1) el.classList.toggle('flutter');
        react(i === 1 ? 'surprised':'laugh',fx,noise); say(i === 1 ? items[i]+'!' : line);
      }
    });
  };
  // A pair can spill out of its little album illustration and become a game in the room.
  window.catchWithMimi = ({screen,button,react,say}) => {
    const p = memory.profile();
    let pass = 0;
    const el = button(screen,'peek-game'+(p.bedroom?.flip?' flipped':''),'Who is under the bed?',
      '<span class="peek-eyes">👀</span>',()=>{
        if (!pass) {
          el.innerHTML = pal('Mimi',true)+'<span>'+toy('ball')+'</span>';
          el.setAttribute('aria-label','Play catch with Mimi');
          react('surprised','⭐','boing'); say('Mimi found our ball! Tap her to throw it!');
        } else {
          const catchIt = pass%2;
          el.classList.toggle('thrown',!!catchIt);
          react(catchIt?'laugh':'wave','✨','boing');
          say(catchIt ? 'Caught it! Back to Mimi?' : 'Mimi caught it! Again?');
        }
        pass++;
      });
    const ball = document.createElement('div');
    ball.className = 'lost-ball'; ball.innerHTML = toy('ball'); el.append(ball);
  };
  window.addMagic = ctx => {
    const {screen,dock,button,sound,say,react,catalog,activity,playroom} = ctx;
    const p = memory.profile();
    const wonder = wonderGame(p.room);
    const quests = questGames.filter(q=>q.rooms.every(id=>!p.places.includes(id)));
    const solo = {name:'Just Mochi',icon:pet('happy',p.outfit)};
    function chooseBuddy() {
      catalog('Who’s coming with us?', [solo,...companions(p)],entry=>{
        p.companion = entry === solo ? '' : entry.name;
        memory.save(); sound('hug'); playroom(p.companion ? `Come along, ${p.companion}!` : 'Just you and me!');
      },magic);
    }
    function magic() {
      const shelf = (name,icon,games) => ({name,icon,open:()=>catalog(name,games,activity,magic)});
      const entries = [wonder,playgroundGame];
      if (quests.length) entries.push(shelf('Adventures',quests[0].icon,quests));
      entries.push(shelf('Party and play',friendGames[0].icon,friendGames),
        shelf('Make and remember',toy('camera'),[...keepsakeGames,decorations]),
        {name:'Travel buddies',icon:face(p.companion || 'Pip',true),open:chooseBuddy});
      catalog('What shall we try?',entries,(entry,back)=>entry.open ? entry.open() : activity(entry,back),playroom);
    }
    button(dock,'round magic','Magic and adventures',toy('wand'),magic);
    skyPlay(screen,p.weather,button,react,say,ctx.changeSky);
    const buddy = p.companion || (p.littlePet && p.companion == null ? 'Dragon' : '');
    if (buddies.includes(buddy)) {
      let turn = 0;
      const friend = button(screen,'sidekick',`Hug ${buddy}`,face(buddy),()=>{
        turn++; friend.innerHTML = face(buddy,turn%2);
        const favorite = places.find(place=>place.id === p.room).items.find(t=>t.name === p.favorite);
        if (favorite && turn%2 === 0) {
          friend.innerHTML += `<span>${toy(favorite.name)}</span>`;
          react('proud','✨','bell'); say(`${buddy} remembers your ${favorite.name}!`);
        } else { react('love','💕','hug'); say(`A big cuddle for ${buddy}!`); }
      });
    }
    furnish(screen,p);
    livingRoom({...ctx,hero:screen.querySelector('#mochi')});
  };

  // Three movable sets of room furnishings. Only indices are stored, never rendered markup.
  const choices = [['lamp','plant pot','tree','sunflower','palm tree'],['sofa','bed','television','radio','tent'],['basket','robot','teddy bear','train','balloon']];
  function furnish(parent,p) {
    const row = p.furnishings?.[p.room];
    if (!row) return;
    row.forEach((n,i)=>{
      if (!n) return;
      const prop = document.createElement('span');
      prop.className = 'furnishing f-'+i;
      prop.innerHTML = toy(choices[i][n-1]);
      parent.append(prop);
    });
  }
  const decorations = {name:'Dress the room',icon:toy('sofa'),play({root,say,sound,home}) {
    const p = memory.profile();
    p.furnishings ??= {};
    const row = p.furnishings[p.room] ??= [0,0,0];
    root.classList.add('furnish');
    const draw = ()=>{
      root.replaceChildren(); furnish(root,p);
      function add(label,html,tap) {
        const b = document.createElement('button'); b.setAttribute('aria-label',label);
        b.innerHTML = html; b.onclick = tap; root.append(b);
      }
      choices.forEach((list,i)=>add(['Change plant or light','Change furniture','Change toy'][i],toy(list[row[i]%list.length]),()=>{
        row[i] = (row[i]+1)%(list.length+1); memory.save(); sound('pop'); draw(); say(list[row[i]-1] || 'All clear!');
      }));
      add('Done',art('next'),()=>home('Just the way we like it!'));
    };
    draw(); say('Tap to decorate this place!');
  }};
})();
