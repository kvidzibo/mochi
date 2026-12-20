(() => {
  'use strict';

  function button(parent, style, label, picture, tap) {
    const node = document.createElement('button');
    node.className = style;
    node.setAttribute('aria-label', label);
    node.innerHTML = picture;
    node.onclick = () => tap(node);
    parent.append(node);
    return node;
  }

  function scene(ctx, style, picture = '') {
    ctx.root.innerHTML = `<div class="feel ${style}">${picture}</div>`;
    return ctx.root.firstElementChild;
  }

  const heart = `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path fill="#ff8287" stroke="#983f44" stroke-width="4" d="M50 91C34 83 5 58 5 34C5 8 36 2 50 22C64 2 95 8 95 34C95 58 66 83 50 91Z"/>
    <path d="M16 33Q18 21 30 21" fill="none" stroke="#ffe4d9" stroke-width="7" stroke-linecap="round"/>
    <g fill="#66332e"><circle cx="33" cy="46" r="4"/><circle cx="67" cy="46" r="4"/></g>
    <path d="M43 53Q50 62 57 53" stroke="#66332e" stroke-width="4" stroke-linecap="round" fill="none"/>
  </svg>`;

  const faces = [
    {word:'happy', mood:'laugh', cue:'Big smile!'},
    {word:'surprised', mood:'surprised', cue:'Round mouth!'},
    {word:'sad', mood:'sad', cue:'Mouth turns down.'},
    {word:'sleepy', mood:'sleepy', cue:'Eyes closed.'}
  ];

  function mirror(ctx) {
    const count = ctx.stage >= 3 ? 3 : 2;
    const turns = faces.slice(0, ctx.stage >= 2 ? 4 : 3);
    function turn(index) {
      const face = turns[index];
      if (!face) return ctx.finish('Every feeling is welcome.');
      const board = scene(ctx, 'feel-mirrors');
      const friend = ctx.stage >= 4 ? ['Bruno','Pip','Mimi','Ruby'][index] : null;
      const prompt = `Copy my ${face.word} face. Tap me!`;
      const match = `Who looks ${face.word} like me?`;
      let matching = false, hinted = false, missed = false, done = false;
      ctx.learn(face.word, 'seen');
      ctx.say(prompt);
      const main = button(board, 'feel-glass', `Mochi looks ${face.word}`,
        `<span class="feel-star">${toyArt('star')}</span><span class="feel-face"></span>`, () => {
          if (done) return;
          // A fresh portrait replays the little head tilt on every tap.
          portrait.innerHTML = pet(face.mood);
          ctx.note([7,10,4,5][index]);
          if (matching) {
            hinted = true;
            return ctx.say(`${face.cue} ${match}`);
          }
          matching = true;
          ctx.say(match);
          const options = turns.filter(f => f !== face);
          while (options.length >= count) options.splice(Math.floor(Math.random() * options.length), 1);
          options.splice(Math.floor(Math.random() * count), 0, face);
          for (const option of options) {
            const picture = friend ? pal(friend, option.word === 'happy', option.mood) : pet(option.mood);
            const choice = button(board, 'feel-small', option.word, `<span class="feel-face">${picture}</span>`, () => {
              if (done) return;
              if (option !== face) {
                if (!missed) ctx.learn(face.word, 'miss');
                missed = true;
                board.querySelector('.feel-match').classList.add('feel-hint');
                ctx.say(`${face.cue} Find my ${face.word} face.`);
                return;
              }
              done = true;
              choice.classList.add('feel-hint');
              choice.insertAdjacentHTML('beforeend', `<span class="feel-star">${heart}</span>`);
              ctx.learn(face.word, hinted || missed ? 'helped' : 'correct');
              ctx.note(9);
              ctx.say(`Two ${face.word} faces!`);
              ctx.after(() => turn(index + 1), 1900);
            });
            if (option === face) choice.classList.add('feel-match');
          }
        });
      const portrait = main.querySelector('.feel-face');
      portrait.innerHTML = pet(face.mood);
    }
    turn(0);
  }

  // Shared picture-book landscape. The foreground stays clear for large tap targets.
  function meadow(ctx, weather) {
    const winter = weather === 'snowflake';
    return scene(ctx, `feel-meadow feel-${weather}`, `
      <svg class="feel-hills" viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden="true">
        <path fill="${winter ? '#b5cbe7' : '#86cbb0'}" d="M0 92Q100 64 243 129Q464 43 600 89V240H0Z"/>
        <path fill="${winter ? '#d5ecfa' : '#b3dd89'}" d="M0 117Q167 86 371 134Q504 95 600 110V240H0Z"/>
        <path fill="${winter ? '#f5fbff' : '#d2ec99'}" d="M0 153Q345 112 600 150V240H0Z"/>
      </svg>
      <span class="feel-tree">${toyArt(winter ? 'snowman' : 'tree')}</span>
      <span class="feel-cloud">${toyArt('cloud')}</span>
      <span class="feel-weather">${toyArt(weather)}</span>`);
  }

  const stories = [
    {friend:'Pip', weather:'rain', line:'Pip feels sad. Sit together or offer Teddy?', choices:[
      ['Sit together', 'Mochi', 'We can sit with Pip. It’s okay to feel sad.'],
      ['Offer Teddy', 'teddy bear', 'Teddy can stay with Pip.']
    ]},
    {friend:'Bruno', weather:'snowflake', line:'Bruno feels cold. A scarf or a coat?', choices:[
      ['Offer a scarf', 'scarf', 'A soft scarf for Bruno!'],
      ['Offer a coat', 'coat', 'A cozy coat for Bruno!']
    ]},
    {friend:'Mimi', weather:'sun', line:'Mimi wants company. Play or read together?', choices:[
      ['Play ball', 'ball', 'Let’s take turns rolling the ball.'],
      ['Read together', 'book', 'We can share a story.']
    ]}
  ];

  function comfort(ctx) {
    function visit(index) {
      const story = stories[index];
      if (!story) return ctx.finish('Thank you for being a friend.');
      const {friend, weather, line, choices} = story;
      const board = meadow(ctx, weather);
      const mood = weather === 'snowflake' ? 'surprised' : 'sad';
      const buddy = button(board, 'feel-buddy', friend, pal(friend, false, mood), () => ctx.say(line));
      const mochi = button(board, 'feel-mochi', 'Mochi', pet('curious'), () => ctx.say(line));
      const tray = document.createElement('div');
      tray.className = 'feel-offers';
      board.append(tray);
      ctx.say(line);
      for (const [label, item, reply] of choices) {
        const sit = item === 'Mochi';
        button(tray, '', label, sit ? pet('calm') : toyArt(item), () => {
          tray.remove();
          buddy.disabled = mochi.disabled = true;
          board.classList.add('feel-together');
          mochi.innerHTML = pet(index === 0 ? 'calm' : 'happy');
          // Companionship doesn't require Pip to stop feeling sad.
          if (index !== 0) buddy.innerHTML = pal(friend, true);
          board.insertAdjacentHTML('beforeend', `<span class="feel-heart">${heart}</span>`);
          if (!sit) board.insertAdjacentHTML('beforeend', `<span class="feel-gift">${toyArt(item)}</span>`);
          ctx.note(7);
          ctx.say(reply);
          ctx.learn('caring for friends', 'seen');
          ctx.after(() => visit(index + 1), 3300);
        });
      }
    }
    visit(0);
  }

  function flower(color) {
    const petals = Array.from({length:8}, (_, i) =>
      `<ellipse transform="rotate(${45*i} 50 50)" cx="50" cy="28" rx="13" ry="21"/>`).join('');
    return `<svg viewBox="0 0 100 100" aria-hidden="true">
      <g fill="${color}" stroke="#99514b" stroke-width="1.5">${petals}</g>
      <circle cx="50" cy="50" r="19" fill="#ffce53" stroke="#a7583e" stroke-width="2"/>
      <ellipse cx="44" cy="41" rx="6" ry="3" fill="#fff5aa" transform="rotate(-25 44 41)"/>
    </svg>`;
  }

  function garden(ctx) {
    const board = meadow(ctx, 'sun');
    board.classList.add('feel-garden');
    board.insertAdjacentHTML('beforeend', `<span class="feel-rest">${pet('calm')}</span><div class="feel-bed"></div>`);
    const bed = board.querySelector('.feel-bed');
    let opened = 0;
    ctx.say('With a grown-up, tap a flower. Breathe gently.');
    for (const [name, color] of [['Pink','#ff979b'], ['Peach','#ffbb79'], ['Purple','#d2b2ff']]) {
      button(bed, 'feel-flower', `${name} flower`, `
        <svg class="feel-stem" viewBox="0 0 100 65" aria-hidden="true">
          <path d="M50 0V62" stroke="#377e64" stroke-width="6"/>
          <path d="M50 60Q16 61 15 33Q45 32 50 60M50 48Q80 49 85 21Q58 19 50 48" fill="#64c888" stroke="#377e64" stroke-width="2"/>
        </svg><span>${flower(color)}</span>`, bloom => {
          bloom.disabled = true;
          ctx.note([2,4,7][opened], 1.2);
          opened++;
          if (opened === 1) ctx.say('Smell the flowers. Let the air drift out.');
          if (opened === 2) ctx.say('One more flower, whenever you like.');
          if (opened === 3) {
            board.insertAdjacentHTML('beforeend', `<span class="feel-wings">${toyArt('butterfly')}</span>`);
            ctx.learn('quiet time', 'seen');
            ctx.say('Let’s rest with our flowers.');
            ctx.after(() => ctx.finish('A quiet moment together.'), 4200);
          }
        });
    }
  }

  window.feelingGames = [
    {name:'Feelings Mirror', icon:toyArt('mirror'), play:mirror},
    {name:'Comfort a Friend', icon:heart, play:comfort},
    {name:'Quiet Flowers', icon:flower('#ff979b'), play:garden}
  ];
})();
