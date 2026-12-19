// A visitor asks for a short, concrete sequence of actions. No reading or drag precision required.
(() => {
  const scripts = {
    bedroom: ['A sleepy bunny', 'book', [
      ['slippers','Pip has chilly toes. Find the slippers.','Warm feet!', 'wear'],
      ['book','Shall we read a book?','Turn the page with me.','read'],
      ['teddy bear','Give Pip a teddy bear to cuddle.','Snuggle up. Good night!','hug']]],
    kitchen: ['Breakfast for two', 'apple', [
      ['apple','Bruno is hungry. An apple, please!','Apple! Crunch, crunch!','eat'],
      ['milk','Can Bruno have some milk?','Milk! A little sip.','eat'],
      ['pancakes','Share the pancakes with Mochi.','One for each of us!','share']]],
    bathroom: ['Splish splash', 'duck', [
      ['water','Let’s fill the tub with water.','Splash! The tub is full.','wash'],
      ['soap','Find the soap for Dodo.','Rub, rub. Little bubbles!','wash'],
      ['duck','Find the little toy duck.','Two ducks! Quack, quack!','bounce']]],
    lounge: ['A tiny concert', 'microphone', [
      ['radio','Mimi wants music. Find the radio.','Turn it on!','sing'],
      ['microphone','Pass Mimi the microphone.','La, la, la!','sing'],
      ['camera','Let’s take a picture. Find the camera.','Say cheese! Click!','snap']]],
    playroom: ['Roll it back', 'ball', [
      ['box','Find the toy box for Bobo.','Open the box!','bounce'],
      ['car','Push the car to Bobo.','Vroom! Back to Mochi.','roll'],
      ['ball','Roll the ball to Bobo.','Your turn! Roll it back.','roll']]],
    garden: ['A flower for Pip', 'sunflower', [
      ['sprout','Can you find a tiny sprout?','Two little green leaves!','grow'],
      ['rain','A thirsty plant needs rain.','Drip, drop!','wash'],
      ['sunflower','Give Pip a sunflower.','A flower as tall as my ears!','grow']]],
    farm: ['A day on the farm', 'cow', [
      ['cow','Who says moo? Find the cow.','Hello, cow!','bounce'],
      ['grass','Can you bring some grass?','The cow munches grass.','eat'],
      ['milk','Find the milk for our breakfast.','Milk comes from cows!','share']]],
    forest: ['A little nest', 'nest', [
      ['tree','Where is the big tree?','Up, up, up!','grow'],
      ['nest','Find a cozy nest.','A nest in the tree!','hug'],
      ['owl','Who goes hoo? Find the owl.','The owl is home.','fly']]],
    beach: ['A sunny day', 'sandcastle', [
      ['sunglasses','Find sunglasses for Tilly.','Bright sun, shady eyes!','wear'],
      ['bucket','Fill a bucket with sand.','Pat the sand down.','bounce'],
      ['sandcastle','Where is our sandcastle?','A castle on the beach!','grow']]],
    ocean: ['Peek under the waves', 'pearl', [
      ['wave','Can you find a wave?','Let’s dive under!','wash'],
      ['oyster','Look for an oyster.','Open its shell.','bounce'],
      ['pearl','Can you see a shiny pearl?','A pearl was hiding inside!','grow']]],
    mountains: ['Build a snow friend', 'snowman', [
      ['gloves','Find warm gloves for Poppy.','Cozy hands!','wear'],
      ['snowman','Find the snowman.','Big snowball. Little snowball.','grow'],
      ['carrot','What about a carrot nose?','A long orange nose!','bounce']]],
    market: ['A fruit basket', 'basket', [
      ['basket','Give Mimi a basket.','An empty basket.','hug'],
      ['orange','Find a round orange.','One orange goes in!','roll'],
      ['grapes','Now find some grapes.','Many little grapes!','share']]],
    hospital: ['Helping Nala', 'bandage', [
      ['knee','Nala took a tumble. Find the knee.','A little scrape.','bounce'],
      ['water','Bring water to wash the scrape.','Gentle little drops.','wash'],
      ['bandage','Find a bandage for Nala.','Thank you for helping!','hug']]],
    bakery: ['A birthday wish', 'cake', [
      ['cake','Pick a cake for Bruno.','A birthday cake!','grow'],
      ['candle','Find the birthday candle.','Make a wish!','bounce'],
      ['strawberry','Let’s share the strawberry.','Happy birthday, Bruno!','share']]],
    park: ['Fetch with Bobo', 'frisbee', [
      ['ball','Roll the ball to Bobo.','Watch it roll back!','roll'],
      ['frisbee','Throw the frisbee.','Up it goes!','fly'],
      ['water','Bring Bobo some water.','A drink after our run!','eat']]],
    station: ['All aboard', 'train', [
      ['suitcase','What will hold our clothes?','A suitcase! All packed.','hug'],
      ['ticket','Pass Ziggy the ticket.','One ticket, please.','read'],
      ['train','Which one goes choo choo?','Here comes our train!','roll']]],
    zoo: ['A hungry panda', 'panda', [
      ['panda','Find the black and white panda.','Hello, little panda!','bounce'],
      ['bamboo','Can you find some bamboo?','Pandas like bamboo.','eat'],
      ['camera','Find the camera.','Click! A panda picture.','snap']]],
    dreams: ['Paint the sky', 'rainbow', [
      ['rain','Can you make it rain?','Raindrops in the sky!','wash'],
      ['sun','Where is the sun?','Warm sunshine!','grow'],
      ['rainbow','Can you find a rainbow?','Sun and rain make a rainbow!','grow']]],
    space: ['A trip to the moon', 'rocket', [
      ['telescope','Find the telescope.','Look up at the stars!','read'],
      ['rocket','Find a rocket for Luna.','Three, two, one. Lift off!','fly'],
      ['moon','Where is the moon?','We made it to the moon!','bounce']]],
    music: ['A noisy parade', 'drum', [
      ['drum','Tap the drum with Coco.','Boom, boom!','sing'],
      ['maracas','Let’s shake the maracas!','Shake them high!','sing'],
      ['bell','Ring the little bell.','Ding! Take a bow!','sing']]]
  };
  const itemByName = new Map(places.flatMap(p=>p.items).map(i=>[i.name,i]));
  const picture = name => toyArt(name,itemByName.get(name).icon);
  const reorder = list => {
    for (let i=list.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [list[i],list[j]] = [list[j],list[i]];
    }
    return list;
  };
  function visit(place) {
    const [name,cover,steps] = scripts[place.id];
    const buddy = place.friend;
    return {name, icon:picture(cover), place:place.id, buddy, steps, play(ctx) {
      const p = memory.profile();
      if (!p.friends.includes(buddy)) { p.friends.push(buddy); memory.save(); }
      const stage = ctx.root;
      stage.classList.add('visit');
      const main = stage.closest('main');
      main.classList.add('visiting');
      stage.innerHTML = `<button class="host" aria-label="Mochi">${pet('happy',p.outfit)}</button>
        <button class="guest" aria-label="${buddy}">${pal(buddy)}</button>
        <div class="request"></div><div class="gifts"></div>`;
      const host = stage.querySelector('.host'), guest = stage.querySelector('.guest');
      const request = stage.querySelector('.request'), gifts = stage.querySelector('.gifts');
      let index = 0, solved = false, helped = false;
      function prompt() {
        if (solved) return;
        const [goal,line] = steps[index];
        request.innerHTML = picture(goal);
        request.hidden = false;
        ctx.say(line);
      }
      host.onclick = guest.onclick = prompt;
      function round() {
        solved = helped = false;
        const [goal] = steps[index];
        gifts.replaceChildren();
        const others = reorder(place.items.map(i=>i.name).filter(n=>n!==goal));
        const choices = reorder([goal,...others.slice(0,ctx.stage === 1 ? 1 : ctx.stage < 4 ? 2 : 3)]);
        ctx.learn(goal,'seen');
        prompt();
        for (const choice of choices) {
          const el = document.createElement('button');
          el.className = 'gift';
          el.setAttribute('aria-label',choice);
          el.innerHTML = picture(choice);
          gifts.append(el);
          // Drag anywhere to hand over a present. A normal tap works just as well.
          let pointer, x, y;
          el.onpointerdown = e=>{
            if (solved || pointer != null) return;
            pointer=e.pointerId; x=e.clientX; y=e.clientY;
            el.setPointerCapture(pointer);
          };
          el.onpointermove = e=>{
            if (pointer !== e.pointerId || solved) return;
            el.style.transform=`translate(${e.clientX-x}px,${e.clientY-y}px)`;
          };
          el.onpointercancel = () => { pointer=null; el.style.transform=''; };
          el.onpointerup = e=>{
            if (e.pointerId !== pointer) return;
            el.onpointercancel(); answer(choice,el);
          };
          el.onclick=e=>{ if (!e.detail) answer(choice,el); };
        }
      }
      function answer(choice,el) {
        if (solved) return;
        const [goal,line,reply,action] = steps[index];
        if (choice !== goal) {
          if (!helped) ctx.learn(goal,'miss');
          helped = true;
          ctx.say(`${choice}. ${line}`);
          gifts.querySelector(`[aria-label="${goal}"]`).classList.add('invited');
          ctx.sound('pop');
          return;
        }
        solved = true;
        ctx.learn(goal,helped ? 'helped' : 'correct');
        ctx.say(reply);
        ctx.sound(({eat:'eat',wash:'water',roll:'boing',hug:'hug',snap:'pop'})[action] || 'bell');
        if (action==='sing') [2,4,7].forEach((n,i)=>ctx.after(()=>ctx.note(n),170*i));
        guest.innerHTML = pal(buddy,true);
        host.innerHTML = pet(action==='hug'?'love':action==='sing'?'dance':'proud',p.outfit);
        request.hidden = true;
        gifts.classList.add('sent');
        const prop = document.createElement('div');
        prop.className = `prop ${action}`;
        prop.innerHTML = picture(choice);
        if (action==='share') prop.innerHTML += picture(choice);
        if (action==='wash') prop.innerHTML += '<i></i><i></i><i></i>';
        if (action==='sing') prop.innerHTML += '<b>♫</b>';
        stage.append(prop);
        if (index === steps.length-1) {
          p.visitsPlayed ??= {};
          p.visitsPlayed[place.id] = (p.visitsPlayed[place.id] || 0)+1;
          memory.save();
        }
        ctx.after(()=>{
          if (++index === steps.length) return ctx.finish(`Thank you for playing with ${buddy}!`);
          prop.remove();
          host.innerHTML = pet('happy',p.outfit); guest.innerHTML = pal(buddy);
          gifts.classList.remove('sent');
          round();
        },2600);
      }
      round();
    }};
  }
  window.visits = places.map(visit);
})();
