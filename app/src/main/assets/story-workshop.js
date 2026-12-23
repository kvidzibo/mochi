// A child makes three picture choices. Only the theme and the three choices need
// to travel home, so the same illustrated book can be told again without audio files.
(() => {
  const themes = [
    {id:'forest', name:'A little lost thing', buddy:'Ruby', cover:'mushroom',
      pages:[
        ['Ruby hears a rustle. Who peeks out?', ['squirrel','hedgehog'],
          ['A squirrel peeks out. Its fluffy tail shakes!','A hedgehog peeks out. Its little nose wiggles!']],
        ['The {0} lost something. What was it?', ['nut','leaf'],
          ['“My nut rolled away!” Ruby sees a little trail.','“My leaf blew away!” Ruby feels the wind.']],
        ['Where will Ruby look for the {1}?', ['tree','mushroom'],
          ['Behind the tree! Ruby gives the {1} back to the {0}.','Under a mushroom! The {0} hugs the {1}.']]
      ]},
    {id:'station', name:'Tickets, please!', buddy:'Ziggy', cover:'train',
      pages:[
        ['Ziggy has two tickets! What will we ride?', ['train','bus'],
          ['Chug, chug! The train pulls in beside Ziggy.','Beep, beep! The bus opens its big doors.']],
        ['Who will ride the {0} with Ziggy?', ['pig','goat'],
          ['“Oink! One seat, please!” Pig climbs aboard.','“Baa! Wait for me!” Goat hops aboard.']],
        ['Where will the {0} take them?', ['mountain','sandcastle'],
          ['Up, up, up! Ziggy and the {1} wave from a snowy mountain.','At the beach! Ziggy and the {1} build a sandcastle.']]
      ]},
    {id:'bakery', name:'The surprise treat', buddy:'Bruno', cover:'cake',
      pages:[
        ['Bruno has a little bowl of dough. What will he bake?', ['cookie','cupcake'],
          ['Pat, pat! Bruno makes a round cookie.','Plop! Bruno fills a little cupcake cup.']],
        ['What goes on the {0}?', ['strawberry','chocolate'],
          ['A red strawberry sits right on top.','Drip, drop! Warm chocolate trickles down.']],
        ['Who will share the {1} {0}?', ['mouse','rabbit'],
          ['Squeak! A mouse takes a tiny bite. Bruno takes one too!','Hop, hop! A rabbit and Bruno each get half.']]
      ]},
    {id:'garden', name:'The tiny concert', buddy:'Pip', cover:'drum',
      pages:[
        ['Pip wants to play a song. What will Pip play?', ['drum','bell'],
          ['Tum, tum, tum! Pip taps the drum.','Ding, ding, ding! Pip rings the bell.']],
        ['Who hears the {0} and comes to dance?', ['butterfly','frog'],
          ['A butterfly twirls high above Pip!','A frog jumps up and down to the beat!']],
        ['How will the song end?', ['rain','sun'],
          ['Tip, tap! The rain joins in. Pip and the {1} take a bow.','Out comes the sun! Pip and the {1} dance in its light.']]
      ]},
    {id:'space', name:'Moon delivery', buddy:'Luna', cover:'rocket',
      pages:[
        ['Luna has a gift for the moon. What is inside?', ['scarf','crown'],
          ['A soft scarf! The moon gets chilly at night.','A shiny crown! Tonight is the moon’s birthday.']],
        ['How will Luna carry the {0} to the moon?', ['rocket','spaceship'],
          ['Three, two, one! The rocket zooms up.','Whoosh! The spaceship glides past the stars.']],
        ['Who will show Luna the way?', ['alien','comet'],
          ['An alien waves. “This way!” The moon puts on the {0}.','A comet lights the way. The moon loves the {0}!']]
      ]},
    {id:'bedroom', name:'One more cuddle', buddy:'Mimi', cover:'teddy bear',
      pages:[
        ['Mimi is getting sleepy. Who will snuggle up?', ['teddy bear','dog'],
          ['A soft teddy bear fits under Mimi’s arm.','A little dog curls up by Mimi’s feet.']],
        ['What shall we do before bed?', ['book','guitar'],
          ['Mimi and the {0} listen to a quiet story.','Strum, strum. A lullaby for Mimi and the {0}.']],
        ['What will Mimi dream about?', ['sailboat','balloon'],
          ['A sailboat! Mimi and the {0} float on a sea of dreams.','A balloon! Mimi and the {0} drift above the clouds.']]
      ]}
  ];
  const visible = (theme,p)=>!p.places.includes(theme.id);
  const picture = word=>explore.image(explore.vocabulary.get(word));
  function page(theme, choices, index) {
    const [prompt, options, lines] = theme.pages[index];
    const fill = text=>text.replace(/\{(\d)\}/g,(_,i)=>theme.pages[i][1][choices[i]]);
    const answer = choices[index];
    return {prompt:fill(prompt), options, word:options[answer], line:lines[answer] && fill(lines[answer])};
  }
  function keep(p,id,choices) {
    const old = p.storyHistory;
    const different = story=>story.id!==id || story.choices.some((n,i)=>n!==choices[i]);
    p.storyHistory = [{id,choices:choices.slice()}, ...old.filter(different)].slice(0,6);
    if (memory.save()) return true;
    p.storyHistory = old;
    return false;
  }
  function tell(ctx,theme,saved) {
    const p = memory.profile(), {root} = ctx;
    const choices = saved ? saved.slice() : [];
    const night = theme.id==='bedroom';
    root.classList.add('storybook');
    root.innerHTML = `<div class="sb-land">${scenery(theme.id,night,'sun',p.bedroom)}</div>
      <div class="sb-path"></div><div class="sb-friend"></div><div class="sb-doodle"></div><div class="sb-stage"></div>`;
    const path = root.querySelector('.sb-path'), stage = root.querySelector('.sb-stage');
    const doodle = root.querySelector('.sb-doodle');
    function control(parent,cls,label,icon,onTap) {
      const button = document.createElement('button');
      button.setAttribute('aria-label',label); button.className = cls; button.innerHTML = icon;
      button.onclick = onTap;
      parent.append(button);
      return button;
    }
    function draw(index) {
      stage.replaceChildren(); path.replaceChildren(); doodle.replaceChildren();
      const {prompt,options,word,line} = page(theme,choices,index);
      root.querySelector('.sb-friend').innerHTML = pal(theme.buddy,!!word,night && index===2 && word?'sleepy':'happy');
      // The current companion comes along, even when rereading an older book. Books never store its art.
      const guest = window.doodleFriend?.(p);
      if (guest) {
        const actor = control(doodle,'sb-guest','Play with your drawing',guest,()=>{
          actor.classList.remove('sb-moving'); void actor.offsetWidth; actor.classList.add('sb-moving');
          ctx.sound('pop'); ctx.say('Your drawing came to read with us!');
        });
      }
      // Picture trail: revisit a spread at any time without changing the book.
      for (let i=0;i<theme.pages.length;i++) {
        const item = theme.pages[i][1][choices[i]];
        if (item) control(path,i===index?'sb-here':'',`Read page ${i+1}`,picture(item),()=>draw(i));
        else path.append(document.createElement('i'));
      }
      if (!word) {
        ctx.say(prompt);
        options.forEach((option,n)=>control(stage,'sb-option',option,picture(option),()=>{
          choices.push(n);
          ctx.learn(option,'seen');
          draw(index);
          if (choices.length===theme.pages.length && !keep(p,theme.id,choices)) {
            const warning = document.createElement('div');
            warning.className='sb-warning'; warning.setAttribute('role','status');
            warning.textContent = 'Book not saved. Ask a grown-up for space.';
            root.append(warning);
          }
        }));
        return;
      }
      const last = index===theme.pages.length-1;
      const perform = ()=>{
        const actor = stage.querySelector('.sb-actor');
        actor.classList.remove('sb-moving'); void actor.offsetWidth; actor.classList.add('sb-moving');
        if (word==='drum' || word==='bell') ctx.sound(word);
        else ctx.note([3,5,7][index]);
        ctx.say(line);
      };
      // Bring all three choices back together on the closing spread.
      const scene = last ? [2,0,1].map(i=>picture(theme.pages[i][1][choices[i]])).join('') : picture(word);
      control(stage,'sb-actor'+(last?' sb-ending':''),`Hear about the ${word}`,scene,perform);
      perform();
      if (!last) control(stage,'sb-arrow','Turn the page',art('next'),()=>draw(index+1));
      else {
        control(stage,'sb-arrow','Read again',art('book'),()=>draw(0));
        control(stage,'sb-end','The end',storyPicture('❤️'),()=>ctx.finish('A story we made together!'));
      }
    }
    draw(0);
  }
  function creators(p) {
    return themes.filter(theme=>visible(theme,p)).map(theme=>({
      name:theme.name, icon:picture(theme.cover), buddy:theme.buddy, play:ctx=>tell(ctx,theme)
    }));
  }
  function library(p) {
    return p.storyHistory.flatMap(({id,choices})=>{
      const theme = themes.find(t=>t.id===id);
      if (!theme || !visible(theme,p)) return [];
      const words = theme.pages.map((_,i)=>page(theme,choices,i).word);
      return [{name:`${theme.buddy} · ${words.join(' · ')}`, icon:words.map(picture).join(''),
        strip:true, play:ctx=>tell(ctx,theme,choices)}];
    });
  }
  window.storyWorkshop = {themes,page,creators,library};
})();
