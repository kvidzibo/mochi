// Android WebView smoke test over its debug-only developer socket, Node 22+.
import { strict as assert } from 'node:assert';
import { setTimeout as wait } from 'node:timers/promises';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const [,, port, part, phase] = process.argv, restart = phase === 'restart';
const url = `http://127.0.0.1:${port}`;
// ADB accepts the forward before a cold WebView starts serving its page list.
let page;
for (let attempt=0; !page && attempt<40; attempt++) {
  if (attempt) await wait(250);
  const response = await fetch(url + '/json/list', {signal:AbortSignal.timeout(1500)}).catch(error=>{
    if (error.cause?.code !== 'UND_ERR_SOCKET') throw error;
  });
  if (response) page = (await response.json()).find(p=>p.url === 'https://mochi.invalid/index.html');
}
assert.ok(page, 'local game page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
const pending = new Map(), errors = [];
let id = 0;
ws.onmessage = ({data}) => {
  const msg = JSON.parse(data);
  if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails);
  if (msg.id) pending.get(msg.id)?.(msg);
};
await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject;});
function call(method,params={}) {
  return new Promise((resolve,reject)=>{
    const key = ++id;
    const timeout = setTimeout(()=>reject(Error('Timed out: '+method)),6000);
    pending.set(key,msg=>{
      pending.delete(key); clearTimeout(timeout);
      if (msg.error) reject(Error(JSON.stringify(msg.error))); else resolve(msg.result);
    });
    ws.send(JSON.stringify({id:key,method,params}));
  });
}
async function js(expression) {
  const response = await call('Runtime.evaluate',{expression,returnByValue:true});
  assert.ok(!response.exceptionDetails,JSON.stringify(response.exceptionDetails));
  return response.result.value;
}
const screen = async name => {
  await wait(450);
  writeFileSync(`build/screens/${part}/${name}.png`,execFileSync('adb',['exec-out','screencap','-p'],{maxBuffer:12000000}));
};
const state = () => js('document.querySelector("main").className');
async function tap(selector, hold=50) {
  const point = await js(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});if(!el)return null;const b=el.getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+b.height/2};})()`);
  assert.ok(point,selector);
  if (selector === '[aria-label="Decorate bedroom"]') {
    // Verify the game is actually reachable through the system window stack.
    const scale = await js('devicePixelRatio');
    execFileSync('adb',['shell','input','tap',String(Math.round(point.x*scale)),String(Math.round(point.y*scale))]);
    await until('!!document.querySelector(".decorator")');
    return;
  }
  await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
  await wait(hold);
  await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await wait(200);
}
const press = async name => {
  const selector = `[aria-label="${name}"]`;
  if (await js(`!!document.querySelector('nav:not(.expanded) ${selector}:not(.launcher)')`)) await tap('.launcher');
  await tap(selector);
};
async function until(expression) {
  for (let i=0;i<50;i++) {
    if (await js(expression)) return;
    await wait(100);
  }
  assert.fail(`Waiting for ${expression}`);
}
async function unlock() {
  await press('Grown-ups');
  const answer = await js('document.querySelector(".gate p").textContent.match(/\\d+/g).map(Number).reduce((a,b)=>a*b)');
  for (const digit of String(answer)) await tap(`.gate div button:nth-child(${Number(digit)+1})`);
  assert.equal(await state(),'parents');
}
try {
  await call('Runtime.enable');
  await until('!!document.querySelector("main.room, main.rest")');
  console.log('English offline TTS available:', await js('MochiVoice.available(false)'));
  if (['touch','rooms-near','rooms-far'].includes(part)) {
    const {rooms} = await import('./rooms.mjs');
    await rooms({js,call,tap,press,screen,unlock,until},part,restart);
  } else if (restart && part === 'home') {
    assert.equal(await state(),'room');
    assert.deepEqual(await js('memory.profile().wonders.bedroom'),[0,1,2]);
    assert.equal(await js('memory.profile().playground.mode'),'water');
    assert.equal(await js('memory.profile().habitats["pond-farm"]'),2);
    assert.equal(await js('memory.profile().furnishings.bedroom.spots[0]'),'sofa');
    assert.equal(await js('memory.profile().sharedMoments.Mimi.kind'),'gift');
    assert.equal(await js('memory.profile().scrapbook[0].place'),'bedroom');
    assert.ok(await js('memory.profile().scrapbook[0].favourite'));
    console.log('Bedroom, playground, habitat, friend and photo persistence OK');
  } else if (restart && part === 'make') {
    assert.equal(await state(),'room');
    assert.equal(await js('memory.profile().pictures.length'),1);
    assert.ok(await js('!!document.querySelector(".room-drawing image")'));
    assert.deepEqual(await js('memory.profile().practice'),['apple']);
    assert.equal(await js('memory.profile().trips.morning'),1);
    assert.deepEqual(await js('memory.profile().melody'),[[0,0],[1,2],[2,1]]);
    await press('Story time'); await press('Our stories');
    assert.equal(await js('document.querySelectorAll(".thumb.strip > svg").length'),3);
    await tap('.card');
    await press('Turn the page'); await press('Turn the page');
    assert.match(await js('document.querySelector("#line").textContent'),/hedgehog hugs the nut/);
    await press('Back'); await press('Back'); await press('Back');
    await press('Little trips'); await press('Good morning');
    assert.ok(await js('!!document.querySelector(".gifts")'));
    await press('Back'); await press('Back');
    console.log('Drawing, practice, song, story and trip persistence OK');
  } else if (restart) {
    assert.equal(await state(),'rest');
    await unlock();
    await tap('header button:last-child');
    assert.equal(await state(),'room');
    assert.equal(await js('memory.profile().pictures.length'),1);
    assert.equal(await js('memory.profile().room'),'kitchen');
    assert.equal(await js('memory.profile().bag[0]'),'book');
    assert.equal(await js('memory.profile().plots[1].crop'),'carrot');
    assert.equal(await js('memory.profile().bedroom.quilt'),1);
    assert.equal(await js('memory.profile().visitsPlayed.kitchen'),1);
    // Synthetic fixture: no family media or device permissions required.
    await js(`Object.assign(memory.profile(),{voice:true,voiceVolume:0,family:[{name:'Example',sticker:'🐸'}]}); memory.save()`);
    await press('Play games'); await press('My Family'); await tap('.fm-primary');
    await wait(350);
    assert.ok(await js('!!document.querySelector(".fm-picked")'));
    assert.equal(await js('document.querySelectorAll(".fm-row button:not([hidden])").length'),0);
    await tap('.fm-picked');
    assert.equal(await js('memory.profile().words["my family"].helped'),1);
    console.log('Break, profile, bedroom and crop persistence and muted family cues OK');
  } else if (part === 'home') {
    assert.equal(await state(),'room');
    await screen('bedroom');
    const dockSize = () => js('[...document.querySelectorAll("nav button")].filter(b=>b.offsetWidth).length');
    assert.equal(await dockSize(),1);
    await press('Open activities');
    assert.equal(await dockSize(),5);
    await screen('activities');
    assert.equal(await js('mochiBack()'),true);
    assert.equal(await dockSize(),1);
    await press('Open activities');
    await press('Hear again');
    assert.equal(await dockSize(),1);
    // Touch an empty patch of floor. Both motion preferences must stop tracking, not just easing.
    const following = async () => {
      const point = await js('({x:innerWidth*.22,y:innerHeight*.87})');
      await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
      await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      await wait(450);
      return js(`['.mochi-head','.mochi-gaze','.kitten-face','.mochi-pupil'].map((selector,i)=>{
        const style=getComputedStyle(document.querySelector('.hero '+selector));
        return i ? style.transform : style.rotate;
      })`);
    };
    const still = ['none','none','none','none'];
    await js('memory.profile().motion=false'); await press('More toys');
    assert.deepEqual(await following(),still);
    assert.equal(await js('document.querySelectorAll(".visitor animateTransform").length'),0);
    await js('memory.profile().motion=true'); await press('More toys'); await press('More toys');
    await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
    assert.deepEqual(await following(),still);
    assert.equal(await js('document.querySelectorAll(".visitor animateTransform").length'),0);
    await call('Emulation.setEmulatedMedia',{features:[]});
    assert.ok((await following()).every(v=>v!=='none'));
    // A pre-0.6 three-slot room stays intact until the child rearranges it.
    await js('memory.profile().furnishings={bedroom:[1,0,0]}');
    await press('Magic and adventures'); await press('Make and remember');
    await press('Dress the room'); await press('Choose sofa'); await press('lamp, back left spot');
    await screen('room-layout'); await press('Done');
    assert.equal(await js('memory.profile().furnishings.bedroom.spots[0]'),'sofa');
    await press('Close the curtains'); await press('Open the cupboard');
    assert.ok(await js('!!document.querySelector(".scenery-cupboard")'));
    await screen('cupboard');
    await press('Magic and adventures'); await press('Travel buddies'); await press('Mimi');
    await press('Hug Mimi');
    await until('!!document.querySelector(\'[aria-label="Give Mimi a gift"]\')');
    await press('Give Mimi a gift');
    await until('!!document.querySelector(\'[aria-label="Open Mimi’s gift"]\')');
    await press('Open Mimi’s gift'); await press('Take a photo');
    assert.equal(await js('memory.profile().scrapbook[0].play'),'gift');
    await screen('gift-photo');
    await press('Magic and adventures'); await press('Make and remember'); await press('My photo album');
    await press('Photo 1'); await press('Favourite photo'); await press('Recreate with friends');
    await until('!!document.querySelector(".ks-parade")'); await screen('friends-replay');
    await press('Back'); await press('Back'); await press('Travel buddies'); await press('Just Mochi');
    await press('Magic and adventures'); await press('Adventures'); await press('Little wildlife trail');
    await press('Farm: rain'); await press('Call the rain'); await press('Open the secret Lily pool');
    await press('Set a lily pad afloat'); await press('Plant some sheltering reeds'); await screen('lily-pool');
    await press('Follow the clue to Forest'); await press('Call the moonlight');
    await press('Open the secret Lantern grove'); await screen('lantern-grove');
    await press('Back'); await press('World map'); await press('Previous page'); await press('Bedroom');
    await press('Change the weather'); await press('Change the weather'); await press('Change the weather');
    await press('Magic and adventures'); await press('Blanket castle');
    await press('teddy bear'); await press('star'); await press('moon');
    await screen('castle');
    await press('Go to Pillow nook'); await press('Read to Teddy');
    await press('Go to Star lantern room'); await screen('inside-castle');
    await press('Secret door to Dreamland');
    assert.equal(await js('memory.profile().room'),'dreams');
    await press('Magic and adventures'); await press('Upside down');
    await press('Catch star 1');
    assert.equal(await js('document.querySelector("#line").textContent'),'One star caught!');
    await press('Catch star 2');
    assert.equal(await js('document.querySelector("#line").textContent'),'Two stars caught!');
    await press('Back'); await press('Mochi’s playground');
    await press('Splash and pour'); await press('Blow bubbles'); await screen('splash');
    await press('Back'); await press('Back');
    await press('World map'); await press('Next page'); await press('Bedroom');
    console.log('Activities, reduced motion, furnishing, gift, album, wildlife trail, castle and playground OK');
  } else if (part === 'make') {
    await press('Play games'); await press('Word garden'); await press('First phrases');
    await press('Picture Phrases'); await press('Pip'); await press('hugs'); await press('Teddy');
    assert.equal(await js('document.querySelector("#line").textContent'),'Pip hugs Teddy.');
    await screen('phrase'); await press('Back'); await press('Little Requests');
    await tap('.ph-turn'); await screen('requests'); await tap('.ph-turn'); await press('Next');
    await press('Back'); await press('In, On & Under'); await screen('directions');
    await tap('.ph-target.ph-glow');
    for (let i=0; i<4; i++) await press('Back');
    await press('Sing together'); await press('My little band'); await press('Red C');
    await press('Drums'); await press('Shaker'); await press('Animal choir'); await press('Duck');
    await screen('band'); await press('Play my song'); await until('!!document.querySelector(".cn-now")');
    // Exercise the managed playback timer even on devices without a voice installed.
    await js('mochiPause()');
    const played = await js('document.querySelectorAll(".cn-now").length');
    await wait(2200);
    assert.ok(played > 0);
    assert.equal(await js('document.querySelectorAll(".cn-now").length'),played);
    await js('mochiResume()');
    await until('!document.querySelector(".cn-now")');
    await press('Start again'); await press('Undo');
    assert.deepEqual(await js('memory.profile().melody'),[[0,0],[1,2],[2,1]]);
    await js(`for(let i=0; i<13; i++) document.querySelector('.cn-key').click()`);
    const fullTune = await js('memory.profile().melody');
    assert.equal(fullTune.length,16);
    await press('Sheep'); await press('Undo');
    assert.deepEqual(await js('memory.profile().melody'),fullTune);
    await js(`for(let i=0; i<13; i++) document.querySelector('[aria-label="Undo"]').click()`);
    await press('Back'); await press('Pocket Rain'); await tap('.ml-lit'); await screen('rhyme');
    await press('Back'); await press('Back');
    await press('Story time'); await press('Make a story'); await screen('make-story');
    await press('A little lost thing'); await screen('story-choice'); await press('hedgehog');
    await press('Turn the page'); await press('nut'); await press('Turn the page'); await press('mushroom');
    await screen('our-story'); await press('The end'); await press('Back to Mochi');
    assert.deepEqual(await js('memory.profile().storyHistory'),[{id:'forest',choices:[1,0,1]}]);
    await press('Play games'); await press('Next page'); await press('Magic Paint');
    await press('Red');
    assert.equal(await js('document.querySelector("#line").textContent'),'Red');
    assert.equal(await js('new Set([...document.querySelectorAll(".st-swatch")].map(b=>b.ariaLabel)).size'),10);
    // Draw two simultaneous strokes with distinct touch IDs.
    const two = await js(`(()=>{const b=document.querySelector('.st-canvas').getBoundingClientRect();
      return [.25,.65].map((u,id)=>({id,x:b.left+b.width*u,y:b.top+b.height*.4}))})()`);
    await call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:two});
    await call('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:two.map(p=>({...p,y:p.y+42}))});
    await call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    // Check both trails away from the initial touch points, before the stamp.
    assert.deepEqual(await js(`(()=>{
      const c=document.querySelector('.st-canvas'), b=c.getBoundingClientRect();
      return [.25,.65].map(u=>{
        const [r,g,blue]=c.getContext('2d').getImageData(u*c.width,(.4+28/b.height)*c.height,1,1).data;
        return r>190 && g<150 && blue<150;
      });
    })()`),[true,true]);
    await press('flower'); await tap('.st-canvas');
    await screen('paint'); await press('Done');
    assert.ok(await js('memory.profile().pictures[0].startsWith("data:image/jpeg")'));
    await press('Back to Mochi'); await press('My pictures');
    await press('Picture on bedroom wall'); await press('Back');
    await press('Magic and adventures'); await press('Adventures'); await press('My drawing wakes up');
    await press('My drawing 1'); await until('!!document.querySelector(\'[aria-label="wings"]\')');
    await press('wings'); await press('Back'); await press('Back'); await press('Back');
    await press('Play with your drawing'); await screen('drawing-friend');
    assert.ok(await js('!!document.querySelector(".room-drawing image")'));
    await press('Play games'); await press('Next page'); await press('Feelings'); await press('Feelings Mirror');
    await tap('.feel-glass'); await tap('.feel-glass'); await screen('mirror'); await tap('.feel-match');
    assert.equal(await js('memory.profile().words.happy.helped'),1);
    assert.equal(await js('memory.profile().words.happy.correct'),0);
    await unlock(); await tap('header button:nth-child(4)');
    await js(`const field=document.querySelector('.practice-search');field.value='apple';field.oninput()`);
    await press('Add apple'); await tap('header button:last-child');
    await press('Play games'); await press('Word garden'); await press('My words');
    assert.equal(await js('document.querySelector(".answer").ariaLabel'),'apple');
    assert.equal(await js('document.querySelectorAll(".choice").length'),2);
    await press('Back'); await press('Back'); await press('Back');
    await press('Play games'); await press('Animals'); await press('In the woods'); await press('fox');
    await screen('fox'); await press('Next animal');
    assert.equal(await js('document.querySelector(".animal-focus").ariaLabel'),'wolf');
    await press('Back'); await press('Back'); await press('Back'); await press('Back');
    await press('Little trips'); await screen('trips'); await press('Good morning');
    await press('scarf'); await press('All done'); await screen('next-stop');
    assert.equal(await js('memory.profile().trips.morning'),1);
    await press('Back to Mochi');
    // Wait for the room and its saved picture to render before switching to a system-level tap.
    await until('document.querySelector(".wall-painting img")?.naturalWidth > 0');
    await screen('bedroom-art');
    console.log('Phrases, band, story, painting, awakened drawing, feelings, practice words and trip OK');
  } else {
    await press('Decorate bedroom'); await press('Change blanket'); await press('Change rug');
    await press('move the bed'); await screen('decorated'); await press('Back');
    assert.equal(await js('memory.profile().bedroom.flip'),true);
    await press('Play games'); await press('My little garden');
    await press('Carrot seeds'); await tap('.lg-beds button:nth-child(2)');
    await press('Strawberry seeds');
    for (let i=0;i<3;i++) await tap('.lg-beds button');
    await screen('garden'); await tap('.lg-beds button');
    assert.equal(await js('memory.profile().bag[0]'),'strawberry');
    await press('Back to Mochi'); await press('My backpack'); await press('Bake together');
    for (let i=1;i<=3;i++) await press('strawberry '+i);
    for (const item of ['water','spoon','cake']) {
      await until(`!!document.querySelector('[aria-label="${item} 1"]')`);
      await press(item+' 1');
    }
    await until('!!document.querySelector("main.room")');
    assert.equal(await js('memory.profile().garden'),0);
    await press('World map'); await press('Bedroom');
    await press('Find a toy');
    const name = await js('document.getElementById("line").textContent.split("!")[0].slice(9)');
    await press(name);
    assert.equal(await js(`memory.profile().words[${JSON.stringify(name)}].correct`),1);
    await press('teddy bear'); await press('ball');
    assert.equal(await js('memory.profile().combinations.length'),1);
    await screen('discovery');
    await until('!!document.querySelector(".peek-game")');
    await wait(1600);
    await press('Who is under the bed?'); await press('Play catch with Mimi');
    assert.ok(await js('!!document.querySelector(".peek-game.thrown")'));
    await screen('catch');
    await press('Play games'); await press('Next page'); await press('Discoveries');
    await tap('.card'); await press('Play the discovery');
    assert.equal(await js('document.querySelectorAll(".puppet-show .puppets svg").length'),2);
    await press('Back'); await press('Back'); await press('Back');
    await tap('[data-item=book]',900);
    assert.equal(await js('memory.profile().bag[0]'),'book');
    await press('World map'); await screen('map'); await press('Kitchen');
    assert.equal(await js('memory.profile().room'),'kitchen');
    await press('My backpack'); await press('book');
    await press('Play with Bruno'); await screen('breakfast');
    await tap('.gift:not([aria-label="apple"])');
    assert.equal(await js('document.querySelector(".invited").ariaLabel'),'apple');
    for (const word of ['apple','milk','pancakes']) {
      await until(`!!document.querySelector('.gifts:not(.sent) [aria-label="${word}"]')`);
      await press(word);
    }
    await until('!!document.querySelector("main.finish")');
    assert.equal(await js('memory.profile().words.apple.helped'),1);
    assert.equal(await js('memory.profile().words.apple.correct'),0);
    await press('Back to Mochi');
    await press('Play games'); await press('Games'); await press('Find the Object');
    assert.equal(await state(),'activity'); await screen('find');
    await press('Back'); await press('Back'); await press('Back');
    await press('Story time'); await press('Lost Baby Duck'); await screen('story');
    if (await js('MochiVoice.available(false)')) {
      await js('mochiPause()');
      await wait(6800);
      assert.equal(await js('!!document.querySelector(".ml-hint")'),false);
      await js('mochiResume()');
      await wait(6500);
    }
    await tap('.ml-hint');
    assert.equal(await js('memory.profile().words["story listening"].helped'),1);
    await press('Back'); await js('memory.profile().voiceVolume=0'); await press('Lost Baby Duck');
    assert.equal(await js('document.querySelector(".ml-hint").ariaLabel'),'frog');
    await js('memory.profile().voiceVolume=.9');
    await unlock();
    await tap('header button:nth-child(2)'); await screen('settings');
    if (await js('MochiVoice.available(false)')) {
      const change = async (title,index) => js(`(()=>{
        const field = [...document.querySelectorAll('.field')].find(el=>el.firstChild.textContent===${JSON.stringify(title)});
        const input = field.querySelector('select');
        input.selectedIndex = ${index};
        input.dispatchEvent(new Event('change'));
      })()`);
      await js('document.querySelector(".hear-mochi").scrollIntoView({block:"center"})');
      await tap('.hear-mochi');
      const voices = await js('JSON.parse(MochiVoice.englishVoices())');
      if (voices.length > 1) {
        await change('English voice',2);
        assert.equal(await js('memory.profile().englishVoice'),voices[1][0]);
      }
      await change('Voice style',1);
      assert.equal(await js('memory.profile().voiceStyle'),1);
      await js('document.querySelector(".parents input[type=checkbox]").click()');
      assert.ok(await js('document.querySelector(".hear-mochi").disabled'));
      await js('document.querySelector(".parents input[type=checkbox]").click()');
      assert.ok(await js('!document.querySelector(".hear-mochi").disabled'));
    }
    await tap('header button:last-child'); await press('More toys'); await press('More toys');
    await press('Play here'); assert.equal(await state(),'activity');
    await press('Back'); assert.equal(await state(),'room');
    await press('Play games'); await press('Next page'); await press('Magic Paint');
    await tap('.st-canvas');
    execFileSync('adb',['shell','cmd','uimode','night','yes']);
    await wait(1500);
    assert.equal(await js('document.querySelector(".st-done")?.disabled'),false,'drawing after a theme switch');
    await js('memory.profile().minutes=.001');
    await wait(1300);
    assert.equal(await state(),'rest');
    await js('memory.profile().minutes=5; memory.save()');
    await press('Grown-ups'); await tap('.gate>button');
    assert.equal(await state(),'rest');
    console.log('Android taps, garden, cake, discovery, backpack, map, activity, story, gate, settings OK');
  }
  assert.deepEqual(errors,[]);
} finally { ws.close(); }
