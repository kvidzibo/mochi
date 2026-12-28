// Touch play in one room, then every room in two halves. All gameplay uses touch.
import {strict as assert} from 'node:assert';
import {setTimeout as wait} from 'node:timers/promises';

export async function rooms({js,call,tap,press,screen,unlock,until}, part, restart) {
  const profile = key => js(`memory.profile().${key}`);
  const has = selector => js(`!!document.querySelector(${JSON.stringify(selector)})`);
  const touch = (type,touchPoints=[]) => call('Input.dispatchTouchEvent',{type,touchPoints});
  const waitFor = async (selector,attempts=100) => {
    for (let i=0;i<attempts;i++) { if (await has(selector)) return; await wait(100); }
    assert.fail('Waiting for '+selector);
  };
  if (restart && part === 'rooms-near') {
    assert.equal(await profile('trailSecrets["pond-farm"]'),0);
    assert.equal(await js('Object.keys(memory.profile().wonders).length'),10);
    console.log('Cold restart and trail checkpoints OK');
    return;
  }
  if (restart && part === 'rooms-far') {
    assert.equal(await profile('room'),'zoo');
    assert.equal(await profile('roomJourneys.zoo'),2);
    assert.equal(await profile('motion'),false);
    assert.equal(await js('Object.keys(memory.profile().wonders).length'),10);
    await press('Reunite the monkey family');
    await screen('reunion');
    await press('Follow the trail to Forest');
    assert.equal(await profile('room'),'forest');
    console.log('Cold restart and rescue OK');
    return;
  }
  if (restart) {
    assert.equal(await profile('roomJourneys.bedroomInside.found[0]'),2);
    assert.equal(await profile('ambience'),true);
    assert.equal(await profile('habitats["pond-farm"]'),2);
    assert.equal(await profile('scrapbook[0].favourite'),true);
    await unlock(); await tap('header button:nth-child(2)');
    await tap('.parents section > button'); await tap('header button:last-child');
    assert.equal(await js('memory.state.selected'),1);
    assert.equal(await profile('room'),'bedroom');
    assert.ok(!await has('.sidekick,.prop-play'));
    assert.ok(!await js('memory.profile().roomJourneys || memory.profile().habitats || memory.profile().scrapbook'));
    await press('Peek in the blanket fort'); await press('Fluff Teddy’s pillow');
    assert.equal(await profile('roomJourneys.bedroomInside.found[0]'),1);
    assert.equal(await js('memory.state.profiles[0].roomJourneys.bedroomInside.found[0]'),2);
    await press('Back');
    await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await press('Magic and adventures'); await press('Travel buddies'); await press('Pip');
    await waitFor('.living-duet-offer'); await tap('.living-duet-offer');
    for(let i=0;i<3;i++) await tap('.living-answered');
    assert.match(await js('document.getElementById("line").textContent'),/together/);
    assert.equal(await js('document.querySelectorAll(".sidekick animateTransform").length'),0);
    await call('Emulation.setEmulatedMedia',{features:[]});
    console.log('Cold restart, preferences, profile isolation and quiet rhythm game OK');

    // A placed sofa is a hiding spot, even with its own tap target.
    await js(`Object.assign(memory.profile(),{room:'hospital',motion:false,companion:'',
      furnishings:{hospital:{spots:['sofa']}}})`);
    await press('World map'); await press('Hospital');
    await waitFor('[aria-label="Play peekaboo with Mochi"]',500);
    await press('Play peekaboo with Mochi');
    assert.ok(await has('.furnishing.living-foreground'));
    assert.ok(await has('.prop-play[hidden]'));
    const ears = await js(`(()=>{const b=document.querySelector('.hero').getBoundingClientRect();
      return {x:b.left+b.width/2, y:b.top+b.height*.18};})()`);
    await screen('sofa-peek');
    await touch('touchStart',[ears]); await wait(60); await touch('touchEnd');
    await waitFor('[aria-label="Hide again"]');
    await tap('.prop-play:not([hidden])');
    assert.ok(await has('.prop-action[data-prop="sofa"]'));
    console.log('Furniture peekaboo and restored prop touch OK');
    return;
  }
  const places = await js('places.map(p=>[p.id,p.name])'); assert.equal(places.length,20);
  async function go(id) {
    const index = places.findIndex(p=>p[0] === id);
    await press('World map');
    const current = await js('Math.floor(places.findIndex(p=>p.id===memory.profile().room)/4)');
    for (let n=(Math.floor(index/4)-current+5)%5;n>0;n--) await press('Next page');
    await press(places[index][1]);
    assert.equal(await profile('room'),id);
  }
  const points = selector => js(`Array.from(document.querySelectorAll(${JSON.stringify(selector)}),(el,id)=>{
    const {x,y,width,height}=el.getBoundingClientRect(); return {id,x:x+width/2,y:y+height/2};
  })`);
  if (part === 'touch') {
    // The system bar checks can outlast the one-time cue. Start a fresh page session.
    await js('document.documentElement.dataset.beforeReload = ""');
    await call('Page.reload');
    await waitFor('html:not([data-before-reload]) .hero[data-play="gentle stroke"] .living-stroke');
    // Real room touches: hold, pet, chase across empty scenery, and throw without packing.
    const [cat] = await points('.hero'), [ball] = await points('.toy[data-item="ball"]');
    const [left,right] = await js(`[.32,.74].map(f=>{
      for (let row=22;row<=62;row+=4) {
        const x=innerWidth*f,y=innerHeight*row/100;
        if(document.elementFromPoint(x,y)===document.querySelector('main'))return {x,y};
      }
    })`);
    assert.ok(left && right);
    assert.ok(await js(`[...document.querySelectorAll('.hero .kitten-silhouette')].every(el=>el.getBBox().width>300)`));
    const faceTouch = async (x,y) => {
      const point = await js(`(()=>{const b=document.querySelector('.hero').getBoundingClientRect();
        return {x:b.left+b.width*${x},y:b.top+b.height*${y}};})()`);
      await touch('touchStart',[point]);
    };
    await wait(500);
    await screen('stroke-demo');
    await faceTouch(.8,.14);
    assert.ok(!await has('.living-stroke'));
    await waitFor('.hero[data-touch="ear-right"]');
    await touch('touchEnd');
    const reacting = name => `document.querySelector('.hero').getAnimations({subtree:true})
      .some(a=>a.animationName===${JSON.stringify(name)})`;
    await until(reacting('kitten-greet'));
    await waitFor('.hero:not([data-touch])');
    await faceTouch(.18,.49);
    await waitFor('.hero[data-touch="cheek-left"]');
    // Sample the slow blink on the WebView timeline, not with a wall-clock sleep.
    assert.ok(await js(`(()=>{
      const eye=document.querySelector('.hero .kitten-eye');
      const lids=[...eye.querySelectorAll('.mochi-blink')];
      const at=fraction=>{
        for (const lid of lids) {
          const [a]=lid.getAnimations(), {duration,delay}=a.effect.getTiming();
          a.pause(); a.currentTime=duration*(1+fraction)+delay;
        }
        return lids.map(lid=>lid.getBBox().height);
      };
      const open=at(0), closed=at(.41);
      for (const lid of lids) {
        const [a]=lid.getAnimations();
        a.currentTime=0; a.play();
      }
      return lids.length===2 && open.every(h=>h>60) && closed.every(h=>h<15) &&
        eye.querySelector('.mochi-pupil').getBBox().height>45;
    })()`));
    await screen('cheek');
    // A screenshot can outlast the long-press threshold. Use a fresh tap for zoom.
    await touch('touchCancel');
    const top = await js("document.querySelector('.hero').getBoundingClientRect().top");
    await faceTouch(.18,.49); await touch('touchEnd');
    await waitFor('.hero .kitten-react[data-expression="love"]');
    await wait(660);
    // Tap the ear tip exposed above the original button during the cheek zoom.
    const artBox = () => js("document.querySelector('.hero > .kitten-art').getBoundingClientRect().toJSON()");
    const zoom = await artBox();
    const tip = {x:zoom.left+zoom.width*.21,y:zoom.top+zoom.height*.115};
    assert.ok(tip.y < top,JSON.stringify({tip,top,zoom}));
    await touch('touchStart',[tip]); await touch('touchEnd');
    await waitFor('.hero .kitten-react[data-expression="wave"]');
    await waitFor('.hero:not([data-touch])');
    await faceTouch(.5,.48); await touch('touchEnd');
    await waitFor('.hero .kitten-react[data-expression="sneeze"]');
    await until(reacting('kitten-atchoo'));
    await wait(520);
    const enlarged = await artBox();
    await wait(1080);
    const home = await artBox();
    assert.ok(enlarged.width > home.width*1.2);
    assert.ok(Math.abs(enlarged.bottom - home.bottom) < 1);
    await touch('touchStart',[cat]); await waitFor('.hero[data-action="sniff"]');
    await touch('touchEnd');
    assert.ok(!await js(reacting('kitten-atchoo')));
    await touch('touchStart',[cat]);
    await touch('touchMove',[{x:cat.x+cat.y*.34,y:cat.y,id:0}]);
    await waitFor('.hero[data-action="pet"]'); await touch('touchEnd');
    assert.ok(!await js(reacting('kitten-greet')));
    await wait(650);
    await touch('touchStart',[left]); await wait(60); await touch('touchMove',[right]);
    await waitFor('.hero.living-follow'); await touch('touchEnd');
    await waitFor('.hero[data-action="pounce"]');
    await waitFor('.hero:not(.living-walk):not([data-action])');
    async function throwBall() {
      await touch('touchStart',[ball]); await wait(60); await touch('touchMove',[right]); await wait(60); await touch('touchEnd');
    }
    await throwBall();
    await waitFor('.living-toss .toss-ball');
    assert.ok(await has('.living-toss .toss-shadow[aria-hidden="true"]'));
    assert.equal(await profile('interests.ball'),1);
    await waitFor('.hero[data-action="skid"] .living-carry'); await screen('catch');
    await waitFor('main:not(.living-toss) .hero:not(.living-walk)');
    assert.ok(!await has('.toss-ball,.toss-shadow,.living-carry'));
    await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    await touch('touchStart',[left]); await wait(60); await touch('touchMove',[right]); await wait(100);
    assert.ok(!await has('.living-follow,.hero[data-action]'));
    await touch('touchEnd');
    await call('Emulation.setEmulatedMedia',{features:[]});
    await press('World map'); await press('Bedroom');
    await press('teddy bear'); await throwBall();
    await waitFor('.puppet-moment');
    assert.ok(!await has('.toss-ball'));
    assert.equal(await profile('interests.ball'),2);
    console.log('Room motion: sniff, pet, pounce, ball catch, combinations and reduced motion OK');
  }

  // Settings and a sparse room from a previous version. The home part tests the editor.
  await js(`Object.assign(memory.profile(),{minutes:0,ambience:true,voice:false,companion:'Mimi',
    furnishings:{bedroom:{spots:['sofa','lamp','tent']}}});memory.save()`);
  await press('World map'); await press('Bedroom');
  if (part === 'touch') {
    await waitFor('.living-duet-offer');
    await wait(11900);
    assert.ok(!await has('.living-duet-offer'));
    async function tapScenery() {
      const blank = await js(`[.32,.42,.58,.69,.81].map(f=>({x:innerWidth*f,y:innerHeight*.25}))
        .find(({x,y})=>document.elementFromPoint(x,y)===document.querySelector('main'))`);
      assert.ok(blank);
      await touch('touchStart',[blank]); await wait(70); await touch('touchEnd');
    }
    await press('Hug Mimi');
    // The first tap lands in the pause before the cue. The next must leave it open, too.
    await tapScenery();
    await waitFor('[aria-label="Give Mimi a gift"]');
    await tapScenery();
    assert.ok(await has('[aria-label="Give Mimi a gift"]'));
    await press('World map'); await press('Bedroom');
    await waitFor('.living-duet-offer'); await tap('.living-duet-offer');
    await press('Pass ball to Pip'); await screen('passing');
    await press('Pass ball to Mimi'); await press('Pass ball to Mochi');
    assert.match(await js('document.getElementById("line").textContent'),/together/);
    await press('ball'); await tap('[data-prop="sofa"]');
    assert.ok(await has('.prop-action[data-prop="sofa"][data-toy="ball"]'));
    await screen('sofa');
    await tap('[data-prop="lamp"]'); await tap('[data-prop="tent"]');
    assert.ok(await has('.prop-action[data-prop-combo="lamp"]'));
    const [from] = await points('.toy[data-item="book"]'), [to] = await points('.prop-play[data-prop="tent"]');
    await touch('touchStart',[from]); await wait(60); await touch('touchMove',[to]); await wait(80); await touch('touchEnd');
    await waitFor('.prop-action[data-prop="tent"][data-toy="book"]');
    await press('Peek in the blanket fort'); await press('Fluff Teddy’s pillow'); await press('Back');
    await press('Peek in the blanket fort'); await press('Read to Teddy'); await screen('nook'); await press('Back');
    await press('Take a photo'); await press('Magic and adventures'); await press('Make and remember');
    await press('My photo album'); await press('Photo 1'); await press('Favourite photo');
    await press('Back'); await press('Back'); await press('Back');
    await waitFor('.encore-play');
    const pads = await points('.encore-play'); assert.equal(pads.length,2);
    await touch('touchStart',pads); await wait(80); await touch('touchEnd'); await wait(160);
    await tap('.encore-play'); await waitFor('.encore-celebrating .encore-cart'); await screen('encore');
    await go('farm'); await tap('.trail-room-patch'); await tap('.trail-room-patch');
    console.log('Settings, buddy play, combinations, fort, album and two-finger encore OK');
    return;
  }

  const near = part === 'rooms-near';
  for (const [id] of near ? places.slice(0,10) : places.slice(10)) {
    console.log('Room and wand:',id);
    await go(id); await wait(900);
    if (await has('.trail-room-patch')) {
      await tap('.trail-room-patch'); await tap('.trail-room-patch');
      assert.ok(await has('.trail-room-patch[data-stage="2"]'));
      const sky = await js('document.querySelector(".trail-room-patch").dataset.sky');
      await press('Change the weather');
      assert.notEqual(await js('document.querySelector(".trail-room-patch").dataset.sky'),sky);
    }
    if (await has('.jr-ride')) {
      await tap('.jr-ride'); await tap('.jr-ride');
      if (id === 'forest') await tap('.jr-ride');
      assert.equal(await has('.jr-link'),id !== 'zoo');
    }
    const blocked = await js(`Array.from(document.querySelectorAll('.jr-piece,.trail-room-patch,.trail-room-sign:not([hidden]),.prop-play,.toy,.visitor,.sidekick')).filter(el=>{
      const b=el.getBoundingClientRect();return !el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
    }).map(el=>el.ariaLabel)`);
    assert.deepEqual(blocked,[],id+': '+blocked);
    await screen('room-'+id);
    await press('Magic and adventures'); await tap('.card');
    assert.ok(await has('.wonder.w-'+id));
    for(let i=1;i<=3;i++) await tap(`.w-tray button:nth-child(${i})`);
    assert.ok(await has('.w-door:not([hidden])'));
    await tap('.w-stage button'); await screen('activity-'+id);
    await press('Back'); await press('Back');
  }
  assert.equal(await js('Object.keys(memory.profile().habitats).length'),near ? 5 : 1);
  if (near) {
    // The sign prioritizes ungrown habitats. Finish the sixth one before the secret.
    await go('mountains'); await tap('.trail-room-patch'); await tap('.trail-room-patch');
    assert.equal(await js('Object.keys(memory.profile().habitats).length'),6);
    await go('farm'); await press('Find the secret at Lily pool');
    await tap('.trail-room-sign'); assert.equal(await profile('room'),'forest');
    console.log('First ten rooms, wand activities, wildlife and hidden stop OK');
    return;
  }
  await go('station'); await press('Ride to Mountains');
  assert.equal(await profile('room'),'mountains'); assert.ok(await has('.jr-cargo'));
  await screen('train-arrival');
  await press('Ride to Garden'); assert.equal(await profile('room'),'garden');
  // Garden is in the other half; complete its ride on this profile too.
  await tap('.jr-ride'); await tap('.jr-ride');
  await js(`Object.assign(memory.profile(),{motion:false,places:['forest','station']}); memory.save()`);
  await press('More toys'); assert.equal(await js('document.querySelector(".jr-link").dataset.destination'),'mountains');
  await press('Ride to Mountains');
  assert.equal(await js('document.querySelectorAll(".visitor animateTransform").length'),0);
  await js(`memory.profile().places=[]; memory.save()`);
  await go('zoo'); await screen('rescue-checkpoint');
  console.log('Last ten rooms, wand activities, wildlife and travel OK');
}
