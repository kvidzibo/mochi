(() => {
  'use strict';

  const kitten = '🐱';
  // Each spread: an illustration beside the hero, its narration, and two
  // things the child can try. The last pair is the closing illustration and line.
  const books = [
    ['Lost Baby Duck', 'pond', '🐥',
      ['🌾', 'Baby Duck is lost! Ask the frog for help.', '🐸', '🐌'],
      ['🐸', '“I heard a quack!” Peek behind the reeds.', '🌾', '🪨'],
      ['🌾', 'Quack, quack! Can you find Mama Duck?', '🦆', '🦢'],
      ['🦆', 'Mama tucks Baby under one warm wing.']],
    ['The Missing Red Sock', 'room', kitten,
      ['redSock', 'One red sock is missing. Look in the basket.', '🧺', '📦'],
      ['🧺', 'Just a blanket! Lift the pillow instead.', 'pillow', '📕'],
      ['🛏️', 'Two socks! Which one is red?', 'redSock', 'blueSock'],
      ['redPair', 'Two toasty toes do a little wiggle dance!']],
    ['A Sleepy Seed', 'meadow', '🐰',
      ['🌰', 'Pip has a sleepy seed. Find a pot for its bed.', 'pot', '👒'],
      ['🌱', 'A tiny green nose! Give it a drop of water.', '💧', '🍓'],
      ['🌿', 'The little leaves stretch up. Bring out the sun.', '☀️', '🌙'],
      ['🌻', 'A sunflower! Now Pip has to look up.']],
    ['The Picnic Post', 'meadow', '🐻',
      ['✉️', 'Bruno plans a picnic. Post his invitation.', '📮', '🎒'],
      ['📮', 'Here comes a reply. Open the letter!', '✉️', '📘'],
      ['💌', '“I’ll bring jam!” Pack some bread to share.', '🍞', '🥕'],
      ['🐰', 'Pip and Bruno share a sticky, happy picnic.']],
    ['Mimi’s Tiny Boat', 'pond', '🐭',
      ['💧', 'Mimi needs a boat. Pick a wide green leaf.', '🍃', '🌷'],
      ['🍃', 'Her boat spins round! Use a spoon to paddle.', '🥄', '🧦'],
      ['🥄', 'A friend waves from shore. Paddle to Turtle!', '🐢', '🐟'],
      ['🐢', 'Tilly gives Mimi a ride home on her shell.']],
    ['A Hat for Dodo', 'meadow', '🦆',
      ['☀️', 'Dodo squints in the sun. Try a hat.', '👒', '🧣'],
      ['💨', 'Whoosh! The hat blew into a tree. Shake it!', '🌳', '🌵'],
      ['🌳', 'Chirp! Who put a nest in the hat?', '🐦', '🐿️'],
      ['🪺', '“Keep it, little bird!” Dodo rests in the shade.']],
    ['Nala Makes Rain', 'meadow', '🐘',
      ['🥀', 'The garden droops. Help Nala find a puddle.', '💧', '🔥'],
      ['💧', 'Slurp! Aim her trunk at the thirsty flower.', '🥀', '🪨'],
      ['🌹', 'Splish! Who comes to sniff the rose? Buzz!', '🐝', '🐛'],
      ['🍯', 'The bee brings a sweet thank-you for Nala.']],
    ['Ziggy’s Stripes', 'room', '🦓',
      ['🖼️', 'Ziggy wants a portrait. Pick up a brush.', '🖌️', '🪥'],
      ['🎨', 'His paper is white. Find black for his stripes.', '⚫', '🟡'],
      ['🖌️', 'Swish, swish! Hang the picture in a frame.', '🖼️', '🪟'],
      ['🦓', '“Hello, Stripey!” Ziggy smiles at his twin.']],
    ['Coco’s Long Lunch', 'meadow', '🐵',
      ['🌴', 'Coco wants a long yellow snack. Pick it!', '🍌', '🍋'],
      ['🍌', 'A rumbling tummy! Find the bear behind the tree.', '🐻', '🐰'],
      ['🐻', 'One for each friend. Pick two bananas!', '🍌🍌', '🍌'],
      ['🍌🍌', 'Two full tummies make two happy hums.']],
    ['Luna’s Night Light', 'night', '🦉',
      ['🌲', 'Luna hears a squeak. Shine a flashlight.', '🔦', '🧹'],
      ['🔦', 'Two round ears! Who squeaked?', '🐭', '🐸'],
      ['🐭', 'Mimi wants a night light. Wake the moon.', '🌙', '☁️'],
      ['🌕', 'A silver blanket of light settles over Mimi.']],
    ['Bobo’s Mud Boots', 'meadow', '🐶',
      ['🌧️', 'Rain! Give Bobo boots for a puddle walk.', '👢', '🧤'],
      ['👢', 'Squelch! Where did Bobo leave a paw print?', '🐾', '🍂'],
      ['🐾', 'Mud on his nose! Help him wash with water.', '💦', '🍃'],
      ['🫧', 'Bobo shakes. Now the flowers have a shower!']],
    ['Tilly’s Beach Bell', 'pond', '🐢',
      ['🏝️', 'Tilly hears a tiny ring. Look under the shell.', '🐚', '🪨'],
      ['🐚', 'Snip, snap! Who has two little claws?', '🦀', '🐠'],
      ['🦀', 'Crab is making music. Ring his little bell.', '🔔', '🥁'],
      ['🎶', 'Ding, snap, ding! Tilly dances sideways.']],
    ['Ruby’s Leaf Quilt', 'meadow', '🦊',
      ['🍂', 'Ruby makes a quilt. Find a bright red leaf.', '🍁', '🍃'],
      ['🍁', 'One corner is bare. Add a yellow patch.', '🟨', '🟪'],
      ['🧵', 'Who needs a nap? Tuck in the hedgehog.', '🦔', '🐰'],
      ['🦔', 'Even the prickles are snug under Ruby’s quilt.']],
    ['Poppy’s Ice Café', 'pond', '🐧',
      ['🧊', 'Poppy opens an ice café. Call the seal.', '🦭', '🐬'],
      ['🦭', '“Something fishy, please!” Serve a fish.', '🐟', '🥨'],
      ['🍽️', 'Clap, clap! Rinse Seal’s whiskers with water.', '💦', '🥄'],
      ['🦭', 'Seal bows. His whiskers are sparkling clean!']],
    ['The Purring Parcel', 'room', '🐰',
      ['🚪', 'A parcel for Pip! Bring in the box.', '📦', '👜'],
      ['📦', 'Something purrs inside. Undo the bow.', '🎀', '🔑'],
      ['🎀', 'Whiskers peek out. Who says meow?', kitten, '🐶'],
      [kitten, 'Surprise! Mochi came to play hide-and-seek.']],
    ['The Little Bus', 'meadow', kitten,
      ['🚏', 'Mochi waits at the bus stop. Wave to the bus.', '🚌', '🚗'],
      ['🚌', 'Ding! Show the driver a ticket.', '🎫', '📷'],
      ['🎫', 'One last stop! Find the big round wheel.', '🎡', '⛺'],
      ['🎡', 'From the very top, the bus looks like a toy!']],
    ['Bread with Ears', 'room', kitten,
      ['🥣', 'Mochi makes dough. Stir it with a spoon.', '🥄', '🍴'],
      ['🍞', 'Pinch two long ears. Who does it look like?', '🐰', '🐻'],
      ['🐰', 'Pip wants a turn! Add a nose like a berry.', '🍓', '🥦'],
      ['🥖', 'Two bunny loaves cool side by side. Sniff!']],
    ['A Kite for Two', 'meadow', '🦊',
      ['💨', 'A windy day! Pick a diamond for Ruby’s kite.', '🔷', '🔴'],
      ['🪁', 'The kite wobbles. Add a bow to its tail.', '🎀', '🧢'],
      ['🎀', 'Whoosh! Pass the string to Bobo the dog.', '🐶', '🐵'],
      ['🪁', 'Four paws, one string, and a kite in the clouds!']],
    ['The Shy Star', 'night', kitten,
      ['⭐', 'Mochi counts stars. Move that fluffy cloud.', '☁️', '🪐'],
      ['⭐', 'One shy star hides. Play it a tune on a horn.', '🎺', '🎻'],
      ['🎺', 'Toot! The star blinks back. Find it!', '⭐', '🌙'],
      ['🌟', 'The shy star twinkles a tiny tune of its own.']],
    ['A Whale’s Hiccup', 'pond', '🐳',
      ['💦', 'Hic! A splash wakes a sleepy octopus. Find her.', '🐙', '🐠'],
      ['🐙', '“Let’s blow bubbles!” Pop the bubbles.', '🫧', '🐚'],
      ['🫧', 'Hic? All quiet! Give Whale a little heart.', '❤️', '⭐'],
      ['🐙', 'No more hiccups. Just eight arms for a hug.']],
    ['The Runaway Wheel', 'room', '🐻',
      ['🚂', 'A wheel rolls off Bruno’s toy train! Find it.', '🛞', '🧱'],
      ['🛞', 'Roll it back. Which toy goes choo-choo?', '🚂', '🚁'],
      ['🚂', 'Click! All aboard! Pick up the teddy bear.', '🧸', '🤖'],
      ['🧸', 'Round the rug they go. Next stop, the sofa!']],
    ['Grandma’s Call', 'room', kitten,
      ['🔔', 'Ring, ring! Help Mochi answer the phone.', '☎️', '⏰'],
      ['☎️', 'Grandma asks, “How tall is your plant?” Show her.', '🪴', '💐'],
      ['🪴', '“As tall as my ears!” Wave goodbye.', '👋', '👣'],
      ['💗', 'Grandma sends a kiss right through the phone.']],
    ['Mimi’s Pink Shop', 'room', '🐭',
      ['🛒', 'Mimi opens a shop. Hang up the pink bow.', '🎀', '🧢'],
      ['🎀', 'A customer with a long trunk! Welcome Nala.', '🐘', '🦒'],
      ['🐘', '“I’ll wear it on my tail!” Pack it in a bag.', '🛍️', '🧺'],
      ['🎀', 'Nala’s tail swishes pink all the way home.']],
    ['The Grumbly Sky', 'meadow', '🐰',
      ['☁️', 'Rumble! Take Pip inside the little house.', '🏠', '🌳'],
      ['🪟', 'Pip feels wobbly. Bring his soft teddy.', '🧸', '🚗'],
      ['🧸', 'The rain stops. Find the colors in the sky.', '🌈', '☁️'],
      ['🌈', 'Pip shows Teddy where the rainbow ends.']],
    ['The Moon Mail', 'night', '🦉',
      ['💌', 'Luna wrote to the moon. Choose a rocket.', '🚀', '🛶'],
      ['🚀', 'Zoom past the planet with a ring!', '🪐', '🌎'],
      ['🪐', 'Special delivery! Hand the letter to the moon.', '🌙', '☀️'],
      ['🌝', 'The moon reads, “You light up my night!”']],
    ['The Teeny Parade', 'meadow', '🐜',
      ['🌱', 'Ant starts a parade. Give her a drum.', '🥁', '🎹'],
      ['🥁', 'Rat-a-tat! Invite the bug with black spots.', '🐞', '🐝'],
      ['🐞', 'Slow down! Who carries a spiral shell?', '🐌', '🐛'],
      ['🐌', 'The band slows to a lovely snail pace.']],
    ['A Carrot Clock', 'room', '🐰',
      ['⏰', 'Tick tock! Pip smells breakfast. Lift the lid.', '🍲', '🥤'],
      ['🥣', 'Warm porridge! Add Pip’s favorite orange root.', '🥕', '🥒'],
      ['🥕', 'Sniff! A little nose peeks in. Invite Mimi.', '🐭', '🐸'],
      ['🐭', 'Now two spoons tick and tock against the bowl.']],
    ['The Quiet Concert', 'night', '🐻',
      ['🎵', 'Bruno wants to sing. Find the sleepy owl.', '🦉', '🦇'],
      ['🦉', 'Let’s hum instead. Put a finger to your lips.', '🤫', '👏'],
      ['🤫', 'Mmm. Who hums along with soft green cheeks?', '🐸', '🐤'],
      ['🐸', 'Bear and Frog hum Luna a lullaby.']],
    ['Snowball’s Smile', 'night', '🐧',
      ['❄️', 'Poppy builds a snow friend. Pick a round head.', '⚪', '⬜'],
      ['⛄', 'Brrr! Wrap a scarf around his neck.', '🧣', '🧦'],
      ['🧣', 'His mouth is missing. Give him a smile!', '😊', '😴'],
      ['☃️', 'Poppy smiles back until her cheeks feel warm.']],
    ['Dream Train', 'night', kitten,
      ['🛏️', 'Mochi curls up. Listen! Catch the dream train.', '🚂', '🚲'],
      ['🚂', 'Up it climbs! Punch a star-shaped ticket.', '⭐', '💜'],
      ['⭐', 'Last stop, Cloud Town! Pick a fluffy cloud.', '☁️', '⛰️'],
      ['💤', 'The cloud feels just like Mochi’s own pillow.']]
  ];

  const sock = color => `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path fill="${color}" d="M41 11h40v57c0 11-8 19-20 19H25C5 87 4 61 21 57l20-4Z"/>
    <path fill="#fff1d0" d="M81 60v8c0 11-8 19-20 19h-4V73q0-13 13-13ZM24 56v31C5 87 3 60 24 56ZM41 28h40v6H41Z"/>
    <rect x="36" y="7" width="49" height="17" rx="6" fill="${color}"/></svg>`;
  const red = sock('#e74443');
  const art = {
    redSock: red, redPair: red + red, blueSock: sock('#498cdb'),
    pot: `<svg viewBox="0 0 100 100">
      <path d="M13 27H87L75 88Q74 94 50 94T25 88Z" fill="#cd674b"/>
      <path d="M26 31H84L72 83Q55 90 36 85Z" fill="#ec9064"/>
      <rect x="5" y="15" width="90" height="23" rx="6" fill="#ffad73"/>
      <ellipse cx="50" cy="17" rx="43" ry="9" fill="#88553d" stroke="#fbb584" stroke-width="4"/>
    </svg>`,
    '🛞': `<svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="45" fill="#395566"/>
      <circle cx="50" cy="50" r="32" fill="#ffcc65"/>
      <path d="M50 20V80M20 50H80M29 29L71 71M29 71L71 29" stroke="#e46750" stroke-width="8"/>
      <circle cx="50" cy="50" r="10" fill="#ffefb8"/>
    </svg>`,
    '🫧': `<svg viewBox="0 0 100 100">
      <g fill="#b5edfa" stroke="#78b9db" stroke-width="3">
        <circle cx="67" cy="29" r="22"/><circle cx="32" cy="63" r="27"/><circle cx="79" cy="76" r="13"/>
      </g>
      <path d="M54 28Q55 17 67 16M15 61Q16 49 29 46M73 76Q73 71 78 70" stroke="white" fill="none" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
    '🐥': `<svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M29 97Q10 98 12 106Q13 112 48 109L52 98M74 98Q98 96 97 106Q95 111 64 109L60 98" fill="#f69040"/>
      <path d="M85 73Q98 81 109 67Q109 104 57 104Q12 104 26 64Z" fill="#ffbd43"/>
      <ellipse cx="54" cy="86" rx="25" ry="16" fill="#ffe588"/>
      <path d="M31 23Q39 15 55 16L52 7Q62 7 66 15L74 10L73 18Q93 27 93 51Q93 78 52 78T10 51Q10 32 31 23" fill="#ffdc62"/>
      <path d="M31 82Q27 98 9 88Q12 75 25 72M69 79Q93 67 97 82Q91 99 69 79" fill="#ffda53"/>
      <path d="M41 55Q51 50 61 55Q69 62 51 67Q34 62 41 55" fill="#f3833c"/>
      <g fill="#653a2f"><ellipse cx="32" cy="44" rx="5" ry="7"/><ellipse cx="70" cy="44" rx="5" ry="7"/></g>
      <g fill="white"><circle cx="33" cy="42" r="2"/><circle cx="71" cy="42" r="2"/></g>
      <path d="M21 55h8M74 55h8" stroke="#ff9b76" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
    pillow: '<svg viewBox="0 0 100 100"><path fill="#c0b6ef" stroke="#8472b6" stroke-width="3" d="M10 25Q0 13 22 20Q50 15 78 20Q100 13 90 25Q100 50 90 75Q100 87 78 80Q50 85 22 80Q0 87 10 75Q0 50 10 25Z"/></svg>'
  };
  const labels = {redSock:'red sock',blueSock:'blue sock',redPair:'two red socks',pot:'pot',pillow:'pillow','🍌🍌':'two bananas'};
  const label = symbol => labels[symbol] || storyLabel(symbol);
  function picture(symbol) {
    if (symbol === kitten) return window.pet('happy');
    if (symbol === '🍌🍌') return storyPicture('🍌').repeat(2);
    return art[symbol] || storyPicture(symbol) || symbol;
  }

  function dots(count) {
    return `<div class="ml-dots" aria-hidden="true">${'<i></i>'.repeat(count)}</div>`;
  }

  function landscape(setting) {
    if (setting === 'room') return '<div class="ml-window"></div><div class="ml-floor"></div>';
    return `<div class="ml-sky">${setting === 'night' ? '✦　·　✧　　　　✦　·　✧' : '☁️　　　　☁️'}</div>
      <svg class="ml-land" viewBox="0 0 800 260" preserveAspectRatio="none" aria-hidden="true">
        <path fill="var(--far)" d="M0 50Q100 -10 250 57T540 54T800 38V260H0Z"/>
        <path fill="var(--near)" d="M0 96Q140 120 340 77T800 92V260H0Z"/>
        <path fill="var(--ground)" d="M0 132Q130 94 340 126T800 118V260H0Z"/>
        <path stroke="#fff8cf" stroke-width="5" stroke-linecap="round" opacity=".7" d="M41 158h16m286 40h21m345 22h29m-680 2h30m452 6h9m215-66h9"/>
      </svg>`;
  }

  function readBook(ctx, setting, hero, pages) {
    const { root } = ctx;
    root.innerHTML = `<div class="ml-board ml-book ml-${setting}">
      ${landscape(setting)}${dots(pages.length - 1)}
      <div class="ml-hero">${picture(hero)}</div><div class="ml-scene"></div></div>`;
    const scene = root.querySelector('.ml-scene');
    const marks = root.querySelectorAll('.ml-dots i');
    const concept = 'Story listening';
    function show(index) {
      const [prop, line, target, other] = pages[index];
      const pair = prop === 'redPair' || prop === '🍌🍌';
      scene.innerHTML = `<div class="ml-prop${pair ? ' ml-pair' : ''}">${picture(prop)}</div>`;
      if (!target) {
        scene.classList.add('ml-ending');
        // Leave the closing illustration and narration together for as long as needed.
        ctx.say(line);
        const close = document.createElement('button');
        close.className = 'ml-close';
        close.setAttribute('aria-label','Close the book');
        close.textContent = '✓';
        close.onclick = ()=>ctx.finish('The end!');
        scene.append(close);
        return;
      }
      marks[index].classList.add('ml-current');
      ctx.learn(concept, 'seen');
      ctx.say(line);
      let solved = false, missed = false;
      let guided = !ctx.canHear();
      const options = Math.random() < .5 ? [other, target] : [target, other];
      const buttons = options.map((item, n) => {
        const button = document.createElement('button');
        button.className = `ml-choice ml-side${n}`;
        button.innerHTML = `<span${item === '🍌🍌' ? ' class="ml-pair"' : ''}>${picture(item)}</span>`;
        button.setAttribute('aria-label', label(item));
        scene.append(button);
        button.onclick = () => {
          if (solved) return;
          if (item !== target) {
            missed = true;
            ctx.sound('pop');
            button.disabled = true;
            buttons[1 - n].classList.add('ml-hint');
            ctx.say(line);
            return;
          }
          solved = true;
          ctx.learn(concept, missed ? 'helped' : guided ? 'guided' : 'correct');
          ctx.sound(['💧', '💦', '🫧'].includes(item) ? 'water' : item === kitten ? 'cat' : 'bell');
          marks[index].className = 'ml-filled';
          buttons[1 - n].disabled = true;
          button.classList.add('ml-chosen');
          scene.classList.add('ml-respond');
          ctx.after(() => {
            scene.classList.remove('ml-respond');
            show(index + 1);
          }, 850);
        };
        return button;
      });
      const hint = ()=>{
        if (solved) return;
        guided = true;
        buttons[options.indexOf(target)].classList.add('ml-hint');
      };
      if (guided) hint();
      else ctx.after(hint,6500);
    }
    show(0);
  }

  const covers = '🐥 🧦 🌻 📮 🐭 👒 🐘 🦓 🍌 🦉 👢 🐚 🍁 🐧 📦 🚌 🍞 🪁 ⭐ 🐳 🚂 ☎️ 🎀 🌈 🚀 🐜 🥕 🐻 ⛄ 💤'.split(' ');
  window.tales = books.map(([name, setting, hero, ...pages], i) => ({
    name, icon: picture(covers[i]), play: ctx => readBook(ctx, setting, hero, pages)
  }));

  // Four sung phrases per tune. Each digit is a scale step; a dash holds it.
  const tunes = [
    ['Pocket Rain', '☔', '💧 ☔ 👢 🌈', '420- 424- 5564 210-',
      'A drop on my pocket, a drop on my shoe.', 'My little umbrella has room for two.', 'Boots make a splash, then a splish, then a flop.', 'A rainbow peeks out and the raindrops stop!'],
    ['Toast Train', '🍞', '🍞 🧈 🚂 🍓', '0024 442- 5575 420-',
      'Toast on a plate at the breakfast station.', 'Butter on board for a short vacation.', 'Chug past the cup, round the saucer we go.', 'Next stop, jam, where the berries grow!'],
    ['Moon in My Spoon', '🌙', '🌙 🥄 🥣 ⭐', '753- 575- 4323 210-',
      'I caught a moon in my silver spoon.', 'It slid right off a bit too soon.', 'I stirred my soup and looked inside.', 'A sky of stars came out to ride.'],
    ['Paw Parade', '🐾', '🐾 🐱 🐶 🥁', '0242 0353 4642 210-',
      'Soft little paws on the kitchen floor.', 'Mochi taps twice at the cupboard door.', 'Bobo trots in with a tum, tum, tum.', 'Now the whole floor is a big bass drum!'],
    ['Pea in a Pod', '🌱', '🌱 🌿 🟢 🍲', '202- 424- 757- 420-',
      'One green pea had a little green bed.', 'Two green peas popped up instead.', 'Three green peas rolled loop the loop.', 'Plip, plop, plunk in a bowl of soup!'],
    ['Ribbon Wind', '🎀', '🎀 💨 🍂 🪁', '0123 4567 8754 320-',
      'Tie a ribbon to the breeze.', 'Watch it tickle all the trees.', 'Leaves turn left and leaves turn right.', 'Up it lifts my paper kite!'],
    ['Bubble Band', '🫧', '🛁 🧼 🫧 🦆', '404- 515- 6467 740-',
      'One little tub is a concert hall.', 'Soap makes bubbles, big and small.', 'Pop up high and pop down low.', 'Duck takes a bow at the end of the show.'],
    ['Wiggle Roots', '🥕', '🥕 🌧️ ☀️ 🐰', '3301 3321 5543 210-',
      'Carrot wears a leafy crown.', 'Rain taps in and roots reach down.', 'Sun rolls up a golden sleeve.', 'Pip pulls out a snack by its leaves!'],
    ['Pocket Rocket', '🚀', '🚀 🪐 🌟 🏠', '0247 7897 7542 320-',
      'A rocket in my pocket goes zip, zip, zoom.', 'I fly past a ring in a purple room.', 'A star winks twice in a sky of blue.', 'I zoom right home to a hug from you.'],
    ['Bear’s Big Boots', '🐻', '🐻 👢 🐜 🐾', '0004 2204 7775 420-',
      'Bruno has boots that go boom, boom, boom.', 'They take up half of his little room.', 'Ant has boots that go tick, tick, tick.', 'Six tiny steps for one big kick!'],
    ['Shell Phone', '🐚', '🐚 🌊 🐳 🐢', '4542 2320 5653 4210',
      'I hold a shell against my ear.', 'A rolling wave is all I hear.', 'Then Whale calls out a long hello.', 'And Tilly whispers soft and slow.'],
    ['Fruit Hats', '🍐', '🍐 🍒 🍇 🍉', '2234 4456 7754 210-',
      'A pear for a hat? Imagine that!', 'Two red cherries on a velvet cat.', 'Grapes for a crown on a little mouse.', 'A melon makes a hat for the whole house!'],
    ['Tickle Clock', '⏰', '⏰ 👂 👃 🦶', '0404 1515 2626 420-',
      'My clock has hands but never knocks.', 'It tickles my ears with ticks and tocks.', 'It tickles my nose when the big bell goes.', 'And wakes up all ten sleepy toes!'],
    ['Mail by Snail', '🐌', '🐌 ✉️ 🌿 💌', '0-12 2-34 5-43 2-10',
      'Slow little post on a silver trail.', 'One small letter, one small snail.', 'Over the leaf, around the stone.', 'A hug in the mail has made it home.'],
    ['Lemon Sun', '🍋', '🍋 ☀️ 🥤 🧊', '5313 6424 7542 310-',
      'A lemon sun in a lemonade sky.', 'A warm yellow morning rolling by.', 'Pour the sunshine into a cup.', 'Clink go the cubes as they bob back up.'],
    ['Silly Sleeves', '👕', '👕 👋 🧦 👣', '2342 3453 4564 3210',
      'Two long sleeves with nobody there.', 'Out pop hands to wave in the air.', 'Two stripy socks in a floppy heap.', 'In go feet for a cozy sleep.'],
    ['Paintbox Fish', '🎨', '🔵 🟡 🟢 🐠', '0204 2425 4547 5420',
      'Blue makes a pool where the paintbrush dips.', 'Yellow makes a sun with a smile on its lips.', 'Swirl them together. What have we seen?', 'A little fish with a tail of green!'],
    ['Laundry Waltz', '🧺', '🧺 👗 👖 🧦', '024 357 642 310',
      'Round in the basket the laundry goes.', 'A dress does a twirl as the warm wind blows.', 'Two trouser legs take a dancing chance.', 'A pair of socks joins the washing line dance.'],
    ['Firefly Lanterns', '🌟', '🌳 ✨ 🌙 🦉', '747- 858- 754- 320-',
      'Under the branches the lanterns glow.', 'Fireflies flicker in a little row.', 'Moon hangs up a silver light.', 'Luna sings a soft goodnight.'],
    ['Pillow Boat', '🛏️', '🛏️ ⛵ ☁️ 💤', '4-32 5-43 2-12 0---',
      'My pillow is a little boat.', 'On blanket waves I gently float.', 'A cloud sails by, a woolly sheep.', 'My pillow takes me off to sleep.']
  ];

  function sing(ctx, symbols, music, lines) {
    const { root } = ctx;
    const bars = music.split(' ');
    const beat = bars[0].length === 3 ? 255 : music.includes('---') ? 310 : 210;
    root.innerHTML = `<div class="ml-board ml-band">
      <div class="ml-staff" aria-hidden="true">♫　　　♪　　　♬</div>
      <div class="ml-singer">${picture(kitten)}</div>
      <div class="ml-keys">${symbols.split(' ').map(s => `<button aria-label="${label(s)}">${picture(s)}</button>`).join('')}</div></div>`;
    const keys = root.querySelectorAll('.ml-keys button');
    const singer = root.querySelector('.ml-singer');
    let next = 0;
    function playBar(bar) {
      [...bar].forEach((pitch, i) => {
        if (pitch === '-') return;
        const length = 1 + bar.slice(i + 1).match(/^-*/)[0].length;
        ctx.after(() => ctx.note(Number(pitch), length * beat / 1000), beat * i);
      });
    }
    ctx.say('Tap the glowing keys to make a song!');
    keys[0].classList.add('ml-lit');
    keys.forEach((key, i) => {
      key.onclick = () => {
        if (i !== next) {
          ctx.note(Number(bars[i][0]), .3);
          return;
        }
        next = -1;
        key.className = 'ml-played';
        singer.classList.add('ml-dance');
        ctx.say(lines[i]);
        playBar(bars[i]);
        ctx.after(() => {
          singer.classList.remove('ml-dance');
          if (i + 1 < keys.length) {
            next = i + 1;
            keys[next].classList.add('ml-lit');
          } else {
            // A short instrumental encore joins the four phrases together.
            const span = beat * bars[0].length;
            bars.forEach((bar, n) => ctx.after(() => {
              keys[n].classList.add('ml-lit');
              playBar(bar);
              ctx.after(() => keys[n].classList.remove('ml-lit'), span);
            }, n * span));
            ctx.after(() => ctx.finish('We made music together!'), bars.length * span + 300);
          }
        }, Math.max(2400, lines[i].split(' ').length * 350));
      };
    });
  }

  window.songs = tunes.map(([name, icon, symbols, music, ...lines]) => ({
    name, icon:picture(icon), play: ctx => sing(ctx, symbols, music, lines)
  }));

  const together = [
    ['Mirror Hands', '🪞 👋 🙌', 'Sit facing your grown-up. Copy each other!', 'Wave one hand slowly. Now switch hands.', 'Make a funny shape with both hands. Swap turns!'],
    ['Tiny Thunder', '🌧️ 👏 ☀️', 'Make rain with a grown-up. Tap your knees softly.', 'Clap twice together for faraway thunder.', 'The sun is out! Open your hands like rays.'],
    ['Face Parade', '😊 🐡 😛', 'Trade big smiles with a grown-up.', 'Puff your cheeks like a fish. Can they copy?', 'Let them make a silly face. Your turn to copy!'],
    ['Color Detectives', '🔴 🔵 🟡', 'With a grown-up, point to something red.', 'Can they spot something blue? Look together.', 'Take turns pointing to sunny yellow things.'],
    ['A Hug for Me', '🫂 👐 💗', 'Sit with a grown-up. Each hug your own shoulders.', 'Open your arms like butterfly wings.', 'Would you both like a hug or a friendly wave?'],
    ['Finger Family', '👍 ✌️ 🖐️', 'Show your grown-up one thumb. Can they copy?', 'Make two bunny ears with your fingers.', 'Open both hands. Count fingers together!'],
    ['Listening Ears', '👂 🎵 🐦', 'Sit quietly with a grown-up. What can you hear?', 'Ask them to hum. Can you hum back?', 'Take turns making little bird sounds.'],
    ['Pretend Bakery', '🥣 🍞 👃', 'Stir an imaginary bowl with a grown-up.', 'Pat pretend dough gently between your palms.', 'Smell your make-believe bread. How does it smell?'],
    ['Chair Safari', '🐘 🦋 🐢', 'Sit with a grown-up. Swing one arm like a trunk.', 'Flutter your fingers like tiny butterflies.', 'Shrug like a turtle. Let your shoulders relax.'],
    ['Foot Orchestra', '🦶 🥁 🎶', 'Sit beside a grown-up. Wiggle your toes.', 'Tap your heels softly. Ask them to copy.', 'Let them tap a beat. Can your feet play it back?'],
    ['Growing Flower', '🌱 🌷 🍃', 'Sit with a grown-up. Make tiny fists like seeds.', 'Open fingers slowly like flower petals.', 'Sway your hands in a gentle breeze together.'],
    ['Hand Shapes', '🌙 ⭕ 💛', 'With a grown-up, curve a hand like a moon.', 'Make a circle with your arms. Can they copy?', 'Try a heart with your hands. Help each other!'],
    ['Where Is It?', '👃 👂 🦵', 'Point to your nose. Can your grown-up copy?', 'Ask them to point to an ear. Find yours too.', 'Tap your knees. What will they point to next?'],
    ['Quiet Waves', '🌊 🐚 ⛵', 'Sit with a grown-up. Make waves with your hands.', 'Cup a hand near your ear. Make a soft whoosh.', 'Rock gently together like boats on calm water.'],
    ['Make a Tale', '🐰 🚪 🎁', 'With a grown-up, wiggle a pretend bunny nose.', 'Bunny hears a knock! Tap your palm twice.', 'Open a pretend gift. What did Bunny find?']
  ];

  function act(ctx, symbols, lines) {
    const { root } = ctx;
    root.innerHTML = `<div class="ml-board ml-together">${dots(lines.length)}
      <div class="ml-buddy">${picture(kitten)}</div>
      <div class="ml-action"></div><div class="ml-buddy ml-pal">${pal('Bruno')}</div>
      <button class="ml-done" aria-label="Done together">✓</button></div>`;
    const action = root.querySelector('.ml-action');
    const done = root.querySelector('.ml-done');
    const marks = root.querySelectorAll('.ml-dots i');
    let index = 0;
    function cue() {
      action.innerHTML = picture(symbols[index]);
      marks[index].className = 'ml-current';
      ctx.say(lines[index]);
    }
    done.onclick = () => {
      if (index >= lines.length) return;
      ctx.sound('bell');
      marks[index++].className = 'ml-filled';
      if (index === lines.length) ctx.finish('Thank you for playing together!');
      else cue();
    };
    cue();
  }

  window.offscreen = together.map(([name, icons, ...lines]) => {
    const symbols = icons.split(' ');
    return { name, icon: picture(symbols[0]), play: ctx => act(ctx, symbols, lines) };
  });
})();
