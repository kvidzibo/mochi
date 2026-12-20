// The same vocabulary is available for free listening, three-turn matching and parent selections.
(() => {
  const byName = new Map(animals.map(a=>[a.name,a]));
  const vocabulary = new Map([...places.flatMap(p=>p.items),...animals,...words].map(w=>[w.name,w]));
  function image(item) {
    return byName.has(item.name) ? animalArt(item.name) : toyArt(item.name,item.icon);
  }
  function practiceWords() {
    return memory.profile().practice.map(word=>vocabulary.get(word)).filter(Boolean);
  }
  const habitats = [
    ['Around us','garden','cat dog rabbit mouse hamster bee butterfly snail'],
    ['On the farm','farm','cow horse pig sheep goat rooster duck turkey'],
    ['In the woods','forest','bear fox wolf deer squirrel hedgehog bat owl eagle'],
    ['Wild neighbors','zoo','lion tiger leopard elephant giraffe zebra rhino hippo camel'],
    ['Faraway friends','park','parrot monkey gorilla panda koala kangaroo snake frog'],
    ['By the water','beach','whale dolphin octopus turtle crab penguin flamingo crocodile']
  ].map(([name,place,list])=>({name,place,animals:list.split(' ').map(n=>byName.get(n))}));
  const effects = new Map(Object.entries({cat:'cat',dog:'dog',cow:'cow',pig:'pig',sheep:'sheep',goat:'goat',
    rooster:'hen',duck:'duck',owl:'owl',parrot:'bird',lion:'lion',monkey:'monkey',frog:'frog'}));
  function showAnimals({catalog,flashcards,activity,back}) {
    const choices = [{name:'Find an animal', icon:art('search'), open:returnTo=>flashcards(animals,returnTo)}];
    for (const habitat of habitats) {
      choices.push({name:habitat.name,icon:animalArt(habitat.animals[0].name),open:returnTo=>{
        const entries = habitat.animals.map((item,index)=>({name:item.name,icon:image(item),index}));
        catalog(habitat.name, entries, (entry,shelf)=>activity({play:ctx=>browse(ctx,habitat,entry.index)},shelf),returnTo);
      }});
    }
    catalog('Which animals shall we meet?',choices,(entry,returnTo)=>entry.open(returnTo),back);
  }
  function browse(ctx,habitat,index) {
    const {root} = ctx;
    const p = memory.profile();
    root.classList.add('animal-page');
    root.innerHTML = '<div class="habitat"></div><button class="round animal-previous" aria-label="Previous animal">'+art('next')+'</button>' +
      '<button class="animal-focus"></button><button class="animal-name"></button>' +
      '<button class="round animal-next" aria-label="Next animal">'+art('next')+'</button>';
    const focus = root.querySelector('.animal-focus'), name = root.querySelector('.animal-name');
    function draw() {
      const item = habitat.animals[index];
      const sea = ['whale','dolphin','octopus'].includes(item.name);
      const background = sea ? 'ocean' : habitat.place;
      root.querySelector('.habitat').innerHTML = p.places.includes(background) ? '' : scenery(background);
      focus.setAttribute('aria-label',item.name);
      focus.innerHTML = image(item);
      name.setAttribute('aria-label','Hear the name');
      name.innerHTML = art('sound')+'<span></span>';
      const es = p.spanish && spanish[item.name];
      name.lastChild.textContent = es ? `${item.name} · ${es}` : item.name;
      name.onclick = () => es ? ctx.say(es,es,true) : ctx.say(item.name);
      focus.onclick = ()=>{
        ctx.sound(effects.get(item.name) || 'pop');
        ctx.say(`${item.name[0].toUpperCase()+item.name.slice(1)}! ${item.line}`);
        focus.classList.remove('pop'); void focus.offsetWidth; focus.classList.add('pop');
      };
      ctx.learn(item.name,'seen');
      focus.onclick();
    }
    function move(dir) {
      const total = habitat.animals.length;
      index = (index+dir+total)%total;
      draw();
    }
    root.querySelector('.animal-next').onclick = ()=>move(1);
    root.querySelector('.animal-previous').onclick = ()=>move(-1);
    draw();
  }
  window.explore = {habitats,showAnimals,practiceWords,image,vocabulary};
})();
