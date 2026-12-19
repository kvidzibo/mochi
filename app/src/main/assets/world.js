(() => {
  'use strict';

  const places = [];
  const discoveries = [];

  function item(name, icon, line, effect, mood) {
    return { name, icon, line, effect, mood };
  }

  function place(id, name, icon, intro, friend, items, pairs) {
    places.push({ id, name, icon, intro, friend, items });
    for (const [a, b, line, mood] of pairs) {
      discoveries.push({ place: id, a, b, line, mood });
    }
  }

  place('bedroom', 'Bedroom', '🛏️', 'Pip is here for a bedtime story!', 'Pip', [
    item('teddy bear', '🧸', 'Soft paws give the warmest hugs.', 'hug', 'love'),
    item('ball', '⚽', 'Bounce up high, roll down low!', 'play', 'laugh'),
    item('book', '📖', 'Turn a page. What comes next?', 'play', 'curious'),
    item('star', '⭐', 'Can you count my five points?', 'fly', 'surprised'),
    item('bed', '🛏️', 'Stretch out long, then curl up small.', 'sleep', 'sleepy'),
    item('moon', '🌙', 'A crescent moon looks like a smile.', 'sleep', 'calm'),
    item('socks', '🧦', 'Two fluffy socks for two little feet.', 'wear', 'silly'),
    item('slippers', '🥿', 'Slip them on and tiptoe softly.', 'wear', 'happy'),
    item('alarm clock', '⏰', 'Tick, tock, time to wake up!', 'move', 'surprised'),
    item('sun', '☀️', 'Morning sunshine warms my whiskers.', 'grow', 'happy'),
  ], [
    ['teddy bear', 'book', 'Teddy reads a story in a tiny bear voice!', 'love'],
    ['ball', 'star', 'Boing! The ball bounces into the stars!', 'surprised'],
    ['teddy bear', 'ball', 'Teddy catches the ball with both paws!', 'proud'],
    ['bed', 'moon', 'The moon rocks our bed like a cradle.', 'sleepy'],
    ['socks', 'slippers', 'Warm on the inside, fluffy on the outside!', 'calm'],
    ['alarm clock', 'sun', 'Ding! Even the sun needs a wake-up call!', 'laugh'],
  ]);

  place('kitchen', 'Kitchen', '🍳', 'Bruno is hungry. Let’s make breakfast!', 'Bruno', [
    item('banana', '🍌', 'Peel back the yellow skin. Yum!', 'eat', 'hungry'),
    item('milk', '🥛', 'One sip gives me a white mustache!', 'eat', 'silly'),
    item('bread', '🍞', 'A loaf makes lots of slices.', 'eat', 'happy'),
    item('cheese', '🧀', 'Peek through the holes in my cheese!', 'eat', 'laugh'),
    item('egg', '🥚', 'Crack! There’s a yellow yolk inside.', 'play', 'surprised'),
    item('pan', '🍳', 'Listen to breakfast sizzle!', 'play', 'curious'),
    item('bowl', '🥣', 'Round and deep, just right for soup.', 'move', 'hungry'),
    item('spoon', '🥄', 'Scoop a little, stir a lot!', 'move', 'happy'),
    item('apple', '🍎', 'Crunch! Apples have seeds in the middle.', 'eat', 'happy'),
    item('pancakes', '🥞', 'Stack them up, one, two, three!', 'eat', 'proud'),
  ], [
    ['banana', 'milk', 'Whizz! A banana shake with a foamy top!', 'silly'],
    ['bread', 'cheese', 'Two slices and cheese make a sandwich!', 'proud'],
    ['banana', 'bread', 'Mashed bananas make sweet banana bread!', 'hungry'],
    ['egg', 'pan', 'Sizzle! A sunny yellow egg for breakfast.', 'happy'],
    ['bowl', 'spoon', 'Clink, clink! Our bowl is a bell!', 'dance'],
    ['apple', 'pancakes', 'An apple slice makes a pancake smile!', 'laugh'],
  ]);

  place('bathroom', 'Bathroom', '🛁', 'Dodo is ready for a bubbly bath!', 'Dodo', [
    item('soap', '🧼', 'Rub your paws together to make suds!', 'wash', 'happy'),
    item('water', '💧', 'Drip, drop, one little drop!', 'splash', 'surprised'),
    item('duck', '🦆', 'My rubber duck floats. Quack, quack!', 'splash', 'laugh'),
    item('bathtub', '🛁', 'Wiggle those toes in the warm bath.', 'wash', 'calm'),
    item('toothbrush', '🪥', 'Brush the front and back of each tooth.', 'wash', 'proud'),
    item('tooth', '🦷', 'A little tooth helps me bite.', 'wash', 'happy'),
    item('sponge', '🧽', 'Squeeze me and water comes out!', 'splash', 'silly'),
    item('bucket', '🪣', 'Fill it up, then pour it out.', 'splash', 'curious'),
    item('mirror', '🪞', 'Who blinks when I blink?', 'play', 'curious'),
    item('bubbles', '🫧', 'Round bubbles float up and pop!', 'fly', 'laugh'),
  ], [
    ['soap', 'water', 'Rub, rub! Tiny bubbles tickle my paws!', 'laugh'],
    ['duck', 'bathtub', 'Captain Duck sails across the tub!', 'proud'],
    ['soap', 'duck', 'Quack! Ducky has a big white beard!', 'silly'],
    ['toothbrush', 'tooth', 'Brush in little circles. What a sparkly smile!', 'proud'],
    ['sponge', 'bucket', 'Squeeze! It’s raining in the bucket!', 'surprised'],
    ['mirror', 'bubbles', 'One bubble here, one in the mirror!', 'curious'],
  ]);

  place('lounge', 'Lounge', '🛋️', 'Come get cozy with Mimi!', 'Mimi', [
    item('sofa', '🛋️', 'Sink into the squishy cushions.', 'sleep', 'calm'),
    item('television', '📺', 'Pictures move across the screen!', 'play', 'curious'),
    item('radio', '📻', 'Hear the music? Wiggle to the beat!', 'sing', 'dance'),
    item('microphone', '🎤', 'My tiny meow sounds so loud!', 'sing', 'surprised'),
    item('lamp', '💡', 'Click! Light fills the room.', 'play', 'happy'),
    item('newspaper', '📰', 'Rustle, rustle! Paper makes a sound.', 'play', 'curious'),
    item('yarn', '🧶', 'Pull one end. Look how long it is!', 'play', 'silly'),
    item('scarf', '🧣', 'A soft scarf keeps my neck warm.', 'wear', 'love'),
    item('camera', '📷', 'Click! Hold still for a picture.', 'play', 'happy'),
    item('picture', '🖼️', 'Four corners make a picture frame.', 'hug', 'love'),
  ], [
    ['sofa', 'television', 'Our sofa is the front row at the movies!', 'happy'],
    ['radio', 'microphone', 'That’s my song on the radio! Meow!', 'proud'],
    ['sofa', 'microphone', 'The cushions sing back with a squeak!', 'laugh'],
    ['lamp', 'newspaper', 'Fold the paper. Look, a bunny shadow!', 'surprised'],
    ['yarn', 'scarf', 'Loop by loop, the yarn becomes a scarf!', 'proud'],
    ['camera', 'picture', 'Click! A picture of a picture!', 'silly'],
  ]);

  place('playroom', 'Playroom', '🪀', 'Bobo wants to play. What shall we try?', 'Bobo', [
    item('robot', '🤖', 'Beep! I walk with stiff knees.', 'move', 'silly'),
    item('car', '🚗', 'Four wheels roll along the floor.', 'move', 'happy'),
    item('balloon', '🎈', 'Up goes my red balloon!', 'fly', 'surprised'),
    item('dinosaur', '🦕', 'A long neck reaches the high leaves.', 'play', 'curious'),
    item('crayon', '🖍️', 'Make a dot, then draw a line.', 'play', 'proud'),
    item('paper', '📄', 'A blank page can hold any drawing.', 'play', 'curious'),
    item('kite', '🪁', 'The wind lifts my kite!', 'fly', 'happy'),
    item('ribbon', '🎀', 'Two loops make a bow.', 'wear', 'proud'),
    item('puzzle', '🧩', 'Turn the piece until it fits.', 'play', 'curious'),
    item('box', '📦', 'Open the lid. What’s inside?', 'play', 'surprised'),
  ], [
    ['robot', 'car', 'Beep, beep! A robot taxi driver!', 'wave'],
    ['balloon', 'dinosaur', 'A floating snack? No, it’s a balloon!', 'silly'],
    ['robot', 'dinosaur', 'Stomp, beep! They invented a new dance!', 'dance'],
    ['crayon', 'paper', 'Round and round. We drew a snail shell!', 'proud'],
    ['kite', 'ribbon', 'A ribbon tail helps the kite fly steady.', 'happy'],
    ['puzzle', 'box', 'Shake the box. The pieces rattle like rain!', 'surprised'],
  ]);

  place('garden', 'Garden', '🌻', 'Pip found a tiny sprout. Let’s help it grow!', 'Pip', [
    item('sprout', '🌱', 'Two little leaves reach for the light.', 'grow', 'proud'),
    item('rain', '🌧️', 'Pitter-patter, plants need a drink.', 'splash', 'calm'),
    item('sunflower', '🌻', 'Yellow petals all around a big brown middle!', 'grow', 'happy'),
    item('bee', '🐝', 'Buzz! I carry yellow pollen.', 'fly', 'curious'),
    item('butterfly', '🦋', 'Two wings on each side make four!', 'fly', 'surprised'),
    item('tulip', '🌷', 'My petals make a little cup.', 'grow', 'love'),
    item('snail', '🐌', 'Slowly I slide, leaving a shiny trail.', 'move', 'calm'),
    item('leaf', '🍃', 'Tiny lines carry water through a leaf.', 'grow', 'curious'),
    item('worm', '🪱', 'Wiggle through the soil with no legs!', 'move', 'silly'),
    item('plant pot', '🪴', 'Roots grow down into the soil.', 'grow', 'happy'),
  ], [
    ['sprout', 'rain', 'Slurp! The roots drink up the rain.', 'happy'],
    ['sunflower', 'bee', 'The bee has yellow pollen pants!', 'laugh'],
    ['rain', 'sunflower', 'The sunflower takes a shower taller than me!', 'surprised'],
    ['butterfly', 'tulip', 'A long curly tongue sips sweet nectar!', 'curious'],
    ['snail', 'leaf', 'A little green umbrella for a snail!', 'love'],
    ['worm', 'plant pot', 'Worm tunnels let air into the soil.', 'proud'],
  ]);

  place('farm', 'Farm', '🚜', 'Bruno hears a moo. Who’s in the field?', 'Bruno', [
    item('cow', '🐄', 'Moo! I chew my food twice.', 'move', 'silly'),
    item('grass', '🌿', 'Green blades tickle my toes.', 'grow', 'laugh'),
    item('hen', '🐔', 'Cluck, cluck! Hens lay eggs.', 'move', 'happy'),
    item('chick', '🐤', 'Peep! I have soft yellow fluff.', 'hug', 'love'),
    item('tractor', '🚜', 'Big back wheels pull heavy loads.', 'move', 'proud'),
    item('wheat', '🌾', 'Golden grains can become flour.', 'grow', 'curious'),
    item('pig', '🐖', 'Oink! My nose is called a snout.', 'move', 'silly'),
    item('puddle', '💦', 'Splash! A little pool of rain.', 'splash', 'laugh'),
    item('sheep', '🐑', 'Baa! My wool keeps me warm.', 'hug', 'calm'),
    item('goat', '🐐', 'I can climb a rocky hill!', 'move', 'proud'),
  ], [
    ['cow', 'grass', 'Munch, munch! A lawn mower that moos!', 'silly'],
    ['hen', 'chick', 'Peek! The chick is snug under Mama’s wing.', 'love'],
    ['cow', 'chick', 'A great big moo and a teeny little peep!', 'laugh'],
    ['tractor', 'wheat', 'Chug along! We’re bringing grain to the mill.', 'proud'],
    ['pig', 'puddle', 'Splat! Mud helps a pig stay cool.', 'happy'],
    ['sheep', 'goat', 'Who has a woolly coat? Who has a beard?', 'curious'],
  ]);

  place('forest', 'Forest', '🌲', 'Rustle, rustle! Ruby is behind a tree.', 'Ruby', [
    item('tree', '🌳', 'A strong trunk holds up the branches.', 'grow', 'proud'),
    item('squirrel', '🐿️', 'My bushy tail helps me balance.', 'move', 'happy'),
    item('nut', '🌰', 'A hard shell protects the seed.', 'grow', 'curious'),
    item('mushroom', '🍄', 'A little cap on a stem. Just look!', 'grow', 'surprised'),
    item('owl', '🦉', 'Hoo, hoo! I can see in dim light.', 'fly', 'calm'),
    item('nest', '🪹', 'Twigs and grass make a cozy nest.', 'sleep', 'sleepy'),
    item('hedgehog', '🦔', 'I curl into a prickly ball!', 'move', 'surprised'),
    item('leaves', '🍂', 'Red and brown leaves crunch underfoot.', 'play', 'laugh'),
    item('deer', '🦌', 'My big ears turn toward sounds.', 'move', 'curious'),
    item('footprints', '👣', 'Each step leaves a mark in soft mud.', 'move', 'happy'),
  ], [
    ['tree', 'squirrel', 'Up the trunk and out on a branch!', 'proud'],
    ['nut', 'squirrel', 'A hidden nut makes a winter snack!', 'hungry'],
    ['tree', 'mushroom', 'A tiny mushroom umbrella in a giant tree’s shade!', 'happy'],
    ['owl', 'nest', 'Two sleepy owlets peek over the edge!', 'love'],
    ['hedgehog', 'leaves', 'The leaf pile is snoring! Who’s inside?', 'sleepy'],
    ['deer', 'footprints', 'Two little hoof marks make a heart!', 'curious'],
  ]);

  place('beach', 'Beach', '🏖️', 'Tilly saved us a sunny spot on the sand!', 'Tilly', [
    item('shell', '🐚', 'Round and round goes the spiral.', 'play', 'curious'),
    item('crab', '🦀', 'Sideways I scuttle across the sand.', 'move', 'silly'),
    item('wave', '🌊', 'Whoosh! In and out goes the water.', 'splash', 'happy'),
    item('sandcastle', '🏰', 'Pack wet sand to make tall towers.', 'play', 'proud'),
    item('umbrella', '⛱️', 'Shade makes the sand feel cooler.', 'sleep', 'calm'),
    item('sunglasses', '🕶️', 'Dark lenses help block bright light.', 'wear', 'silly'),
    item('coconut', '🥥', 'There’s water inside that hairy shell!', 'eat', 'surprised'),
    item('palm tree', '🌴', 'Long leaves sway in the breeze.', 'grow', 'dance'),
    item('flip-flops', '🩴', 'Flip, flop! Listen to my feet.', 'wear', 'laugh'),
    item('sand', '🏖️', 'So many tiny grains between my toes!', 'play', 'happy'),
  ], [
    ['shell', 'crab', 'A hermit crab moves into a bigger shell!', 'happy'],
    ['wave', 'sandcastle', 'Whoosh! The castle has a swimming pool!', 'surprised'],
    ['crab', 'sandcastle', 'King Crab walks sideways to his throne!', 'silly'],
    ['umbrella', 'sunglasses', 'Shade for my head and shade for my eyes!', 'calm'],
    ['coconut', 'palm tree', 'Look up! Coconuts grow in bunches!', 'curious'],
    ['flip-flops', 'sand', 'My shoes stamp a trail in the sand!', 'proud'],
  ]);

  place('ocean', 'Ocean', '🐳', 'Dive into the blue with Tilly!', 'Tilly', [
    item('whale', '🐳', 'Whoosh! I breathe through a blowhole.', 'splash', 'surprised'),
    item('fish', '🐠', 'Fins help me turn and swim.', 'move', 'happy'),
    item('octopus', '🐙', 'Eight arms for a great big hug!', 'hug', 'love'),
    item('coral', '🪸', 'Tiny animals build big coral reefs.', 'grow', 'curious'),
    item('dolphin', '🐬', 'Click, whistle, leap out of the sea!', 'splash', 'laugh'),
    item('sailboat', '⛵', 'Wind pushes my sail along.', 'move', 'wave'),
    item('oyster', '🦪', 'Two shell halves close up tight.', 'play', 'curious'),
    item('pearl', '⚪', 'Small, shiny, smooth and round.', 'play', 'surprised'),
    item('turtle', '🐢', 'Sea turtles paddle with flippers.', 'move', 'calm'),
    item('jellyfish', '🪼', 'My bell squeezes to push me along.', 'move', 'dance'),
  ], [
    ['whale', 'octopus', 'Eight arms can’t quite hug this big whale!', 'laugh'],
    ['fish', 'coral', 'Peekaboo! A fish hides in the reef.', 'silly'],
    ['octopus', 'coral', 'The octopus changes color to match the coral!', 'surprised'],
    ['dolphin', 'sailboat', 'The dolphin rides the boat’s little waves!', 'happy'],
    ['oyster', 'pearl', 'A shiny pearl grew inside the oyster!', 'surprised'],
    ['turtle', 'jellyfish', 'Some sea turtles love a jellyfish lunch!', 'hungry'],
  ]);

  place('mountains', 'Mountains', '🏔️', 'Poppy found snow way up high!', 'Poppy', [
    item('snowflake', '❄️', 'A snowflake has six little arms.', 'fly', 'curious'),
    item('snowman', '☃️', 'A small snowball sits on a big one.', 'play', 'proud'),
    item('carrot', '🥕', 'Long, orange and pointy at one end.', 'eat', 'hungry'),
    item('sled', '🛷', 'Whee! We slide downhill on snow.', 'move', 'laugh'),
    item('gloves', '🧤', 'Five fingers fit in each glove.', 'wear', 'happy'),
    item('coat', '🧥', 'Zip up to keep the wind out.', 'wear', 'calm'),
    item('tent', '⛺', 'A little home that folds up!', 'sleep', 'sleepy'),
    item('backpack', '🎒', 'Two straps rest on my shoulders.', 'wear', 'proud'),
    item('mountain', '🏔️', 'The very top is called the peak.', 'move', 'curious'),
    item('cable car', '🚠', 'We glide along a cable in the sky!', 'fly', 'wave'),
  ], [
    ['snowflake', 'sled', 'Lots of flakes make a slippery slide!', 'laugh'],
    ['snowman', 'carrot', 'A crunchy orange nose for our snowman!', 'silly'],
    ['snowman', 'sled', 'Hold on to your nose, little snowman!', 'surprised'],
    ['gloves', 'coat', 'Warm from my shoulders to my fingertips!', 'happy'],
    ['tent', 'backpack', 'Our whole little house fits on my back!', 'surprised'],
    ['mountain', 'cable car', 'Up to the peak without taking a step!', 'wave'],
  ]);

  place('market', 'Market', '🛒', 'Mimi has a shopping list. Let’s look around!', 'Mimi', [
    item('basket', '🧺', 'Carry the basket by its handle.', 'move', 'happy'),
    item('orange', '🍊', 'An orange is orange inside too!', 'eat', 'silly'),
    item('grapes', '🍇', 'Lots of little grapes make a bunch.', 'grow', 'curious'),
    item('cart', '🛒', 'Push the handle and the wheels turn.', 'move', 'proud'),
    item('scale', '⚖️', 'A scale tells us which side is heavier.', 'play', 'curious'),
    item('watermelon', '🍉', 'Green outside and juicy pink inside!', 'eat', 'hungry'),
    item('coin', '🪙', 'A round coin has two sides.', 'play', 'surprised'),
    item('purse', '👛', 'Snap the top shut to keep things inside.', 'move', 'happy'),
    item('tomato', '🍅', 'A ripe red tomato is juicy.', 'eat', 'happy'),
    item('cucumber', '🥒', 'Slice a cucumber into green circles.', 'eat', 'hungry'),
  ], [
    ['basket', 'orange', 'Roll, roll, stop! The basket caught the orange!', 'laugh'],
    ['grapes', 'cart', 'A whole bunch of purple passengers!', 'wave'],
    ['orange', 'grapes', 'One big orange, lots of tiny grapes!', 'curious'],
    ['scale', 'watermelon', 'Down goes the heavy watermelon side!', 'surprised'],
    ['coin', 'purse', 'Jingle, jingle! Now my purse makes music!', 'dance'],
    ['tomato', 'cucumber', 'Toss red and green together for a salad!', 'hungry'],
  ]);

  place('hospital', 'Hospital', '🏥', 'Nala is here for a checkup. Let’s help!', 'Nala', [
    item('stethoscope', '🩺', 'Doctors listen through these little tubes.', 'heal', 'curious'),
    item('heart', '❤️', 'My heart pumps blood. Thump, thump!', 'hug', 'love'),
    item('bandage', '🩹', 'A bandage covers a little scrape.', 'heal', 'calm'),
    item('knee', '🦵', 'Bend your knee, then straighten it.', 'move', 'happy'),
    item('thermometer', '🌡️', 'This checks how warm I am.', 'heal', 'curious'),
    item('doctor', '🧑‍⚕️', 'A doctor helps us feel better.', 'heal', 'wave'),
    item('bone', '🦴', 'Strong bones hold us up.', 'move', 'proud'),
    item('x-ray', '🩻', 'This picture shows bones inside me!', 'heal', 'surprised'),
    item('ambulance', '🚑', 'Wee-woo! Help is on the way.', 'move', 'wave'),
    item('hospital', '🏥', 'Nurses and doctors work here together.', 'heal', 'calm'),
  ], [
    ['stethoscope', 'heart', 'Lub-dub! There’s a little drum in my chest!', 'surprised'],
    ['bandage', 'knee', 'A little patch for a scraped knee.', 'calm'],
    ['heart', 'bandage', 'A heart on my bandage! A hug that sticks!', 'love'],
    ['thermometer', 'doctor', 'Beep! The doctor can read my temperature now.', 'proud'],
    ['bone', 'x-ray', 'Look! My bones show up white in the picture!', 'curious'],
    ['ambulance', 'hospital', 'The doors slide open. The nurses are ready!', 'wave'],
  ]);

  place('bakery', 'Bakery', '🥐', 'Bruno smells something warm and sweet!', 'Bruno', [
    item('cake', '🎂', 'Count the layers from bottom to top.', 'eat', 'happy'),
    item('candle', '🕯️', 'A little flame flickers in the air.', 'play', 'curious'),
    item('strawberry', '🍓', 'Tiny dots cover my red strawberry.', 'eat', 'hungry'),
    item('cupcake', '🧁', 'A tiny cake in a paper cup!', 'eat', 'love'),
    item('cookie', '🍪', 'Snap! Two halves make one cookie.', 'eat', 'happy'),
    item('chocolate', '🍫', 'Warm chocolate melts into a puddle.', 'eat', 'surprised'),
    item('pretzel', '🥨', 'Follow the twist around each loop.', 'eat', 'curious'),
    item('salt', '🧂', 'A tiny pinch makes food taste salty.', 'play', 'silly'),
    item('doughnut', '🍩', 'A round treat with a hole in the middle!', 'eat', 'laugh'),
    item('cherries', '🍒', 'Two red cherries hang by their stems.', 'grow', 'happy'),
  ], [
    ['cake', 'candle', 'Make a wish and blow! Happy birthday!', 'love'],
    ['strawberry', 'cupcake', 'A bright red hat for a little cupcake!', 'silly'],
    ['cake', 'strawberry', 'Pink spots inside! A strawberry surprise cake!', 'surprised'],
    ['cookie', 'chocolate', 'Little chocolate chips in every bite!', 'hungry'],
    ['pretzel', 'salt', 'Crunchy white crystals on every twist!', 'curious'],
    ['doughnut', 'cherries', 'A cherry peeks through the doughnut hole!', 'laugh'],
  ]);

  place('park', 'Park', '🛝', 'Bobo is wagging his tail. Let’s play outside!', 'Bobo', [
    item('dog', '🐕', 'Wag, wag! My tail says hello.', 'move', 'wave'),
    item('frisbee', '🥏', 'A flat disc spins through the air.', 'fly', 'happy'),
    item('slide', '🛝', 'Up the steps and down we go!', 'move', 'laugh'),
    item('ladybug', '🐞', 'Count the spots on my red back.', 'fly', 'curious'),
    item('bicycle', '🚲', 'Pedals make the wheels turn.', 'move', 'proud'),
    item('helmet', '⛑️', 'Buckle the strap under your chin.', 'wear', 'calm'),
    item('sandwich', '🥪', 'Two triangles make a square lunch!', 'eat', 'hungry'),
    item('juice', '🧃', 'Sip through the straw. Slurp!', 'eat', 'silly'),
    item('fountain', '⛲', 'Water shoots up and falls back down.', 'splash', 'surprised'),
    item('pigeon', '🕊️', 'Coo, coo! My head bobs as I walk.', 'fly', 'dance'),
  ], [
    ['dog', 'frisbee', 'Leap, catch, wag! Bobo brings it back!', 'proud'],
    ['slide', 'ladybug', 'Six tiny feet go sliding down!', 'laugh'],
    ['frisbee', 'ladybug', 'A spinning flying saucer for a tiny bug!', 'silly'],
    ['bicycle', 'helmet', 'Click! Helmet on before we pedal!', 'proud'],
    ['sandwich', 'juice', 'A bite and a sip. It’s picnic time!', 'happy'],
    ['fountain', 'pigeon', 'Flap, splash! A bird bath in the park!', 'laugh'],
  ]);

  place('station', 'Station', '🚉', 'All aboard! Ziggy is ready to ride.', 'Ziggy', [
    item('train', '🚂', 'Chug, chug! The engine pulls the cars.', 'move', 'happy'),
    item('ticket', '🎫', 'My ticket shows where I’m going.', 'play', 'proud'),
    item('tracks', '🛤️', 'Two long rails guide the wheels.', 'move', 'curious'),
    item('suitcase', '🧳', 'Pack it, zip it, roll it along!', 'move', 'wave'),
    item('bus', '🚌', 'Lots of seats for lots of riders.', 'move', 'happy'),
    item('bus stop', '🚏', 'We wait by the sign for our ride.', 'play', 'calm'),
    item('taxi', '🚕', 'A driver takes us where we need to go.', 'move', 'wave'),
    item('traffic light', '🚦', 'Red means stop. Green means go!', 'play', 'curious'),
    item('map', '🗺️', 'Follow a line to find the way.', 'play', 'curious'),
    item('compass', '🧭', 'The needle points north.', 'move', 'proud'),
  ], [
    ['train', 'tracks', 'Clickety-clack! Wheels roll along the rails!', 'dance'],
    ['ticket', 'suitcase', 'My ticket was hiding in the front pocket!', 'surprised'],
    ['train', 'ticket', 'Clip! One tiny hole means we’re ready to ride!', 'proud'],
    ['bus', 'bus stop', 'Hiss! The doors open right by the sign.', 'wave'],
    ['taxi', 'traffic light', 'Stop at red. Now it’s green. Off we go!', 'happy'],
    ['map', 'compass', 'Turn the map until both north arrows match!', 'proud'],
  ]);

  place('zoo', 'Zoo', '🦒', 'Nala wants us to meet her tall friends!', 'Nala', [
    item('elephant', '🐘', 'I use my trunk like a long nose.', 'splash', 'happy'),
    item('giraffe', '🦒', 'My long tongue grabs high leaves.', 'move', 'curious'),
    item('monkey', '🐒', 'My hands hold tight as I swing.', 'move', 'silly'),
    item('zebra', '🦓', 'My stripes are different from yours!', 'move', 'proud'),
    item('lion', '🦁', 'Roar! A fluffy mane frames my face.', 'sing', 'proud'),
    item('tiger', '🐅', 'Dark stripes hide me in tall grass.', 'move', 'curious'),
    item('flamingo', '🦩', 'I can rest on one leg.', 'sleep', 'calm'),
    item('penguin', '🐧', 'I waddle on land and zoom underwater.', 'splash', 'laugh'),
    item('panda', '🐼', 'I hold my snack with both paws.', 'hug', 'hungry'),
    item('bamboo', '🎋', 'This tall plant is a kind of grass!', 'grow', 'surprised'),
  ], [
    ['elephant', 'giraffe', 'A long nose waves to a long neck!', 'wave'],
    ['monkey', 'zebra', 'The monkey counts stripes and loses his place!', 'silly'],
    ['giraffe', 'zebra', 'Spots meet stripes at the watering hole!', 'happy'],
    ['lion', 'tiger', 'Two big cats sing a roaring duet!', 'dance'],
    ['flamingo', 'penguin', 'One bird stands tall, one waddles low!', 'laugh'],
    ['panda', 'bamboo', 'Crunch! Bamboo is a panda’s favorite lunch!', 'hungry'],
  ]);

  place('dreams', 'Dreamland', '💫', 'Luna found a door to a dream!', 'Luna', [
    item('unicorn', '🦄', 'One shiny horn, right in the middle!', 'move', 'love'),
    item('rainbow', '🌈', 'Colors curve across the sky.', 'grow', 'surprised'),
    item('cloud', '☁️', 'Tiny drops of water float together.', 'fly', 'calm'),
    item('wand', '🪄', 'Swish a circle in the air!', 'play', 'silly'),
    item('crown', '👑', 'Golden points sit high on my head.', 'wear', 'proud'),
    item('frog', '🐸', 'Bend two back legs and spring!', 'move', 'laugh'),
    item('dragon', '🐉', 'My long tail wiggles when I giggle.', 'fly', 'silly'),
    item('fairy', '🧚', 'Flutter, flutter, tiny wings!', 'fly', 'happy'),
    item('key', '🔑', 'Turn the key to open a lock.', 'play', 'curious'),
    item('door', '🚪', 'Knock twice. Who’s on the other side?', 'play', 'curious'),
  ], [
    ['unicorn', 'rainbow', 'Every hoof makes a different color!', 'love'],
    ['cloud', 'wand', 'Poof! A cloud shaped like a kitten!', 'surprised'],
    ['unicorn', 'cloud', 'Clip, clop, plop! A soft cloud bed!', 'sleepy'],
    ['crown', 'frog', 'All hail the king of the lily pads! Ribbit!', 'proud'],
    ['dragon', 'fairy', 'A tiny fairy teaches a giant dragon to twirl!', 'dance'],
    ['key', 'door', 'Click! Behind the door is another dream!', 'curious'],
  ]);

  place('space', 'Space', '🚀', 'Luna says three, two, one, lift off!', 'Luna', [
    item('rocket', '🚀', 'Zoom! Hot gas pushes a rocket up.', 'fly', 'proud'),
    item('planet', '🪐', 'Saturn wears rings made of ice and rock.', 'fly', 'curious'),
    item('astronaut', '🧑‍🚀', 'A space suit helps me breathe in space.', 'wear', 'wave'),
    item('earth', '🌍', 'Our home looks blue from far away.', 'hug', 'love'),
    item('telescope', '🔭', 'Faraway things look bigger through here.', 'play', 'curious'),
    item('comet', '☄️', 'Warm sunlight helps a comet grow a tail.', 'fly', 'surprised'),
    item('alien', '👽', 'Imagine a friend from another world!', 'hug', 'wave'),
    item('spaceship', '🛸', 'My pretend ship looks like a saucer.', 'fly', 'silly'),
    item('satellite', '🛰️', 'Round and round Earth I go.', 'fly', 'happy'),
    item('dish', '📡', 'A big curved dish catches radio signals.', 'play', 'curious'),
  ], [
    ['rocket', 'astronaut', 'Buckle up, space explorer! Next stop, the stars!', 'proud'],
    ['planet', 'earth', 'Earth is a planet too, but without rings!', 'curious'],
    ['astronaut', 'earth', 'From up here, clouds look like white swirls!', 'surprised'],
    ['telescope', 'comet', 'I spy a bright tail longer than mine!', 'laugh'],
    ['alien', 'spaceship', 'A flying saucer delivers a wiggly hello!', 'wave'],
    ['satellite', 'dish', 'Beep! A message from high above Earth!', 'happy'],
  ]);

  place('music', 'Music Room', '🎵', 'Coco is tapping a beat. Join the band!', 'Coco', [
    item('drum', '🥁', 'Tap softly, then boom out loud!', 'play', 'dance'),
    item('guitar', '🎸', 'Strum across the strings. Twang!', 'sing', 'happy'),
    item('piano', '🎹', 'Press a key to hear a note.', 'play', 'curious'),
    item('trumpet', '🎺', 'Buzz your lips to make a toot!', 'sing', 'silly'),
    item('violin', '🎻', 'A bow slides across four strings.', 'sing', 'calm'),
    item('flute', '🪈', 'Blow across the hole to make music.', 'sing', 'happy'),
    item('maracas', '🪇', 'Shake to hear the little bits inside!', 'play', 'dance'),
    item('bell', '🔔', 'Ding! Listen until the sound fades.', 'sing', 'curious'),
    item('headphones', '🎧', 'One soft cup for each ear.', 'wear', 'calm'),
    item('music note', '🎵', 'A little mark tells us what to sing.', 'sing', 'proud'),
  ], [
    ['drum', 'guitar', 'Boom, strum, boom, strum! A rock band!', 'dance'],
    ['piano', 'trumpet', 'The piano asks a question. Toot! The trumpet answers!', 'laugh'],
    ['drum', 'trumpet', 'Boom, toot! Here comes our marching band!', 'proud'],
    ['violin', 'flute', 'One sings with strings, one sings with air!', 'love'],
    ['maracas', 'bell', 'Shake, shake, ding! Can you copy that?', 'dance'],
    ['headphones', 'music note', 'A little song just for my ears!', 'happy'],
  ]);

  function friend(name, icon, line) {
    return { name, icon, line };
  }

  const friends = [
    friend('Pip', '🐰', 'I’m Pip the rabbit. Hop twice with me!'),
    friend('Bruno', '🐻', 'I’m Bruno the bear. Big bear hug?'),
    friend('Mimi', '🐭', 'I’m Mimi the mouse. Can you squeak softly?'),
    friend('Dodo', '🦆', 'I’m Dodo the duck. Waddle this way!'),
    friend('Nala', '🐘', 'I’m Nala the elephant. I wave with my trunk!'),
    friend('Ziggy', '🦓', 'I’m Ziggy the zebra. Trot along with me!'),
    friend('Coco', '🐵', 'I’m Coco the monkey. Clap your hands with me!'),
    friend('Luna', '🦉', 'I’m Luna the owl. Hoo wants to explore?'),
    friend('Bobo', '🐶', 'I’m Bobo the dog. Woof! Let’s play!'),
    friend('Tilly', '🐢', 'I’m Tilly the turtle. Slow and steady, here I come!'),
    friend('Ruby', '🦊', 'I’m Ruby the fox. Follow my fluffy tail!'),
    friend('Poppy', '🐧', 'I’m Poppy the penguin. Slide on your tummy with me!'),
  ];

  function animal(name, icon, line) {
    return { name, icon, line };
  }

  const animals = [
    animal('cat', '🐱', 'Meow! My whiskers help me feel my way.'),
    animal('dog', '🐶', 'Woof! My nose knows so many smells.'),
    animal('rabbit', '🐰', 'Thump! I tap the ground with my back foot.'),
    animal('mouse', '🐭', 'Squeak! I can squeeze through tiny gaps.'),
    animal('hamster', '🐹', 'I carry snacks inside my cheeks!'),
    animal('cow', '🐮', 'Moo! My baby is called a calf.'),
    animal('horse', '🐴', 'Neigh! My hooves go clip-clop.'),
    animal('pig', '🐷', 'Oink, snort! I dig with my nose.'),
    animal('sheep', '🐑', 'Baa! A baby sheep is a lamb.'),
    animal('goat', '🐐', 'Maa! Baby goats are called kids.'),
    animal('rooster', '🐓', 'Cock-a-doodle-doo! Wake up, farm!'),
    animal('duck', '🦆', 'Quack! My wide feet paddle like oars.'),
    animal('turkey', '🦃', 'Gobble, gobble! My tail opens like a fan.'),
    animal('bear', '🐻', 'Grunt! My big paws are good for digging.'),
    animal('fox', '🦊', 'Yip! My fluffy tail makes a warm blanket.'),
    animal('wolf', '🐺', 'Awooo! I howl to call my pack.'),
    animal('deer', '🦌', 'A spotted baby deer is called a fawn.'),
    animal('squirrel', '🐿️', 'Chitter, chatter! I hide nuts for later.'),
    animal('hedgehog', '🦔', 'Snuffle! My tummy is soft under my spines.'),
    animal('bat', '🦇', 'Squeak! I sleep hanging upside down.'),
    animal('owl', '🦉', 'Hoo, hoo! My wings are very quiet.'),
    animal('eagle', '🦅', 'I glide way up high on wide wings.'),
    animal('parrot', '🦜', 'Squawk! Some parrots can copy your voice.'),
    animal('flamingo', '🦩', 'My food helps turn my feathers pink!'),
    animal('penguin', '🐧', 'I use my wings to swim instead of fly.'),
    animal('lion', '🦁', 'Roar! A group of lions is a pride.'),
    animal('tiger', '🐯', 'My skin has stripes under my fur!'),
    animal('leopard', '🐆', 'I can climb trees with my strong paws.'),
    animal('elephant', '🐘', 'Toot! I flap my ears to cool down.'),
    animal('giraffe', '🦒', 'My tall legs help me take giant steps.'),
    animal('zebra', '🦓', 'My striped friends and I run in a herd.'),
    animal('rhino', '🦏', 'Snort! I love a cool mud bath.'),
    animal('hippo', '🦛', 'My eyes peek out while my body stays underwater.'),
    animal('monkey', '🐒', 'Ooh, ooh! I pick bugs from my friends’ fur.'),
    animal('gorilla', '🦍', 'Thump, thump! I beat my chest with my hands.'),
    animal('panda', '🐼', 'My strong jaws crush crunchy bamboo.'),
    animal('koala', '🐨', 'I nap in a tree with a branch for a pillow.'),
    animal('kangaroo', '🦘', 'Boing! My baby rides in my pouch.'),
    animal('camel', '🐪', 'My long lashes keep sand out of my eyes.'),
    animal('crocodile', '🐊', 'Splash! My strong tail pushes me through water.'),
    animal('snake', '🐍', 'Hiss! My tongue helps me smell.'),
    animal('frog', '🐸', 'Ribbit! I started life as a tadpole.'),
    animal('turtle', '🐢', 'My shell is part of my body!'),
    animal('whale', '🐋', 'I swim up to the surface to breathe.'),
    animal('dolphin', '🐬', 'Click, click! Echoes help me find fish.'),
    animal('octopus', '🐙', 'My arms can taste what they touch!'),
    animal('crab', '🦀', 'Snip, snap! I hold food with my claws.'),
    animal('bee', '🐝', 'Buzz! Honeybees dance to share directions.'),
    animal('butterfly', '🦋', 'I was a hungry caterpillar before I had wings.'),
    animal('snail', '🐌', 'One big foot helps me glide along.'),
  ];

  Object.assign(window, { places, friends, animals, discoveries });
})();
