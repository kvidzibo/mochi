// node --test tests/content.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
let saved;
global.localStorage = {getItem: () => saved, setItem: (_, v) => { saved = v; }};
global.window = global;
for (const script of ['world','words','scenery','pet','puzzles','studio','creative','learning',
  'home-art','wild-art','town-art','dream-art','art','pals','visits','garden','decorate','discoveries','safari-art','explore','feelings','trips',
  'concert','phrases','story-workshop','story-art','tales','quests','wonders','scenery-play','trails','keepsakes']) {
  require(path.resolve(__dirname, '../app/src/main/assets', script+'.js'));
}

test('unexpected visitors and sky effects fit the place and weather', () => {
  for (const [room,weather,kind] of [
    ['bedroom','sun','bird'], ['bedroom','night','meteor'], ['bedroom','rain','rainbow'],
    ['garden','sun','rabbit'], ['forest','rain','rainbow'], ['ocean','sun','fish']
  ]) {
    const scene = scenery(room,weather === 'night',weather);
    assert.deepEqual([...scene.matchAll(/data-surprise="(\w+)"/g)].map(m=>m[1]),[kind]);
    assert.ok(!scene.includes('data-arriving'));
  }
});

test('all destinations and discoveries are reachable', () => {
  assert.equal(new Set(places.map(p=>p.id)).size,20);
  assert.equal(new Set(places.flatMap(p=>p.items.map(i=>i.name))).size,200);
  assert.equal(friends.length,12);
  assert.equal(animals.length,50);
  assert.equal(discoveries.length,120);
  for (const p of places) {
    assert.equal(p.items.length,10);
    assert.ok(friends.some(f=>f.name === p.friend));
    assert.ok(!scenery(p.id).includes('undefined'));
    for (const d of discoveries.filter(d=>d.place===p.id)) {
      const index = name=>p.items.findIndex(i=>i.name===name);
      assert.ok(index(d.a)>=0 && index(d.b)>=0);
      assert.equal(Math.floor(index(d.a)/4),Math.floor(index(d.b)/4),d.a+' + '+d.b);
    }
  }
});

test('all 200 toys, visitor requests and picture-book pairs have original illustrations', () => {
  assert.equal(visits.length,20);
  for (const place of places) {
    const visit = visits.find(v=>v.place===place.id);
    assert.equal(visit.buddy,place.friend);
    assert.equal(visit.steps.length,3);
    assert.ok(pal(place.friend).includes('<svg'));
    const names = [...place.items.map(i=>i.name),...visit.steps.map(([name])=>name)];
    for (const name of names) {
      const drawing = toyArt(name);
      assert.match(drawing,/^<svg/,name);
      assert.doesNotMatch(drawing,/undefined|NaN|<script|<image|<text/,name);
    }
  }
  for (const pair of discoveries) {
    const illustration = discoveryBook.illustration(pair);
    assert.equal((illustration.match(/<svg /g)||[]).length,2);
  }
  const example = memory.child('');
  example.combinations = [0,6];
  example.places = ['kitchen'];
  assert.deepEqual(discoveryBook.cards(example).map(card=>card.name),['teddy bear & book']);
});

test('each focus prioritizes six different existing activities', () => {
  const all = [...puzzles,...creative,...feelingGames,...phraseGames,concertGame];
  for (const row of Object.values(memory.focus)) {
    assert.equal(new Set(row).size,6);
    assert.ok(row.every(i=>all[i]));
  }
});

test('all vocabulary has a picture, sentence and Spanish name', () => {
  const dictionary = [...places.flatMap(p=>p.items),...animals,...words];
  assert.ok(new Set(dictionary.map(w=>w.name)).size>=500);
  for (const word of dictionary) assert.ok(word.icon && word.line && spanish[word.name],word.name);
});

test('activities have distinct names and entry points', () => {
  const games = [...puzzles,...creative];
  assert.deepEqual([games.length,tales.length,songs.length,offscreen.length],[35,30,20,15]);
  const all = [...games,...tales,...songs,...offscreen];
  assert.equal(new Set(all.map(a=>a.name)).size,100);
  all.push(...visits,gardenGame,decorateGame,...feelingGames,galleryGame,...phraseGames,concertGame);
  assert.equal(new Set(all.map(a=>a.name)).size,130);
  for (const item of [...tales,...songs]) assert.match(item.icon,/^<svg/,item.name);
  assert.equal(games[27],studioGame);
  for (const game of all) assert.equal(typeof game.play,'function');
});

test('the six story themes have 48 complete illustrated paths and respect hidden places', () => {
  const p = memory.child('Storyteller');
  const titles = new Set();
  for (const theme of storyWorkshop.themes) {
    for (let n=0;n<8;n++) {
      const choices = [n&1,(n>>1)&1,(n>>2)&1];
      for (let i=0;i<3;i++) {
        const {prompt,line,word} = storyWorkshop.page(theme,choices,i);
        assert.ok(prompt && line && word);
        assert.doesNotMatch(prompt+line,/undefined|[{}]/);
        assert.match(explore.image(explore.vocabulary.get(word)),/^<svg/);
      }
      p.storyHistory = [{id:theme.id,choices}];
      titles.add(storyWorkshop.library(p)[0].name);
    }
  }
  assert.equal(titles.size,48);
  assert.equal(storyWorkshop.creators(p).length,6);
  p.places = ['forest'];
  p.storyHistory = [{id:'forest',choices:[0,1,0]}];
  assert.equal(storyWorkshop.library(p).length,0);
  assert.equal(storyWorkshop.creators(p).length,5);
});

test('every animal has an illustrated habitat and each child has a private word list', () => {
  const cards = explore.habitats.flatMap(group=>group.animals);
  assert.equal(cards.length,50);
  assert.deepEqual(new Set(cards),new Set(animals));
  for (const item of cards) {
    assert.match(explore.image(item),/^<svg/);
    assert.doesNotMatch(explore.image(item),/undefined|NaN|<text/);
  }
  assert.equal(explore.vocabulary.size,502);
  memory.profile().practice.push('snail','apple');
  assert.deepEqual(explore.practiceWords().map(x=>x.name),['snail','apple']);
  assert.deepEqual(memory.child('Other').practice,[]);
});

test('trips lead to a co-play activity and respect hidden places', () => {
  const activities = [...puzzles,...creative,...visits,...tales,...offscreen,gardenGame];
  const p = memory.child('');
  const routes = littleTrips.routes(activities,p);
  assert.equal(routes.length,6);
  for (const route of routes) {
    assert.equal(route.stops.length,3);
    assert.ok(offscreen.includes(route.stops[2].game));
    assert.ok(route.icon && route.stops.every(step=>toyArt(step.prop)));
  }
  p.places = ['garden','farm','kitchen','music'];
  assert.deepEqual(littleTrips.routes(activities,p).map(route=>route.id),['faces','sleep']);
});

test('the wand extends every place, preserves old furnishings and honours motion settings', () => {
  const games = places.map(place=>wonderGame(place.id));
  assert.equal(new Set(games.map(game=>game.name)).size,20);
  for (const game of [...games,...questGames,...keepsakeGames,trailGame,decorations]) {
    assert.match(game.icon,/^<svg/);
    assert.equal(typeof game.play,'function');
  }
  const p = memory.child('One');
  p.furnishings = {bedroom:[1,2,5]};
  assert.deepEqual(roomFurniture.layout(p),['lamp','balloon','bed',null,null,null]);
  assert.deepEqual(p.furnishings.bedroom,[1,2,5]);
  assert.ok(!memory.child('Two').haptics);
  assert.ok(roomFurniture.layout(memory.child('Two')).every(item=>!item));
  const player = memory.profile();
  const before = player.motion;
  try {
    player.motion = false;
    assert.doesNotMatch(pal('Pip',true),/animateTransform/);
  } finally { player.motion = before; }
});

test('a drawing from an old quest follows only its owner, and respects hiding and deletion', () => {
  const p = memory.child('One'), src = 'data:image/jpeg;base64,YWJj';
  p.pictures = [src];
  const picture = [...src].reduce((key,c)=>(Math.imul(31,key)+c.charCodeAt(0))|0,0);
  p.quests = {drawing:{step:2,move:'wings',picture}};
  assert.ok(doodleFriend(p).includes(src));
  const original = doodleIdentity(p);
  p.quests.drawing.friend = {move:'boots',picture:null};
  assert.ok(doodleFriend(p,original).includes(src));
  assert.ok(!doodleFriend(p).includes(src));
  assert.equal(doodleFriend(memory.child('Two'),original),'');
  delete p.quests.drawing.friend;
  assert.equal(doodleFriend(memory.child('Two')),'');
  p.places.push('garden');
  assert.equal(doodleFriend(p),'');
  p.places = []; p.pictures = [];
  assert.equal(doodleFriend(p),'');
  assert.equal(doodleFriend(p,original),'');
});

test('automatic demonstrations neither raise nor lower confidence', () => {
  const {learn,profile} = memory;
  learn('under','correct',100);
  learn('under','guided',1700);
  const word = profile().words.under;
  assert.equal(word.helped,1);
  assert.equal(word.correct,1);
  assert.equal(word.confidence,1);
  learn('under','miss',3100);
  learn('under','helped',3300);
  assert.equal(word.helped,2);
  assert.equal(word.confidence,0);
});

test('a run of taps cannot count as repeated recognition; profiles stay separate', () => {
  const {state,learn,level,profile,stage} = memory;
  for (let i=0;i<20;i++) learn('apple','correct',i*30);
  assert.equal(profile().words.apple.correct,1);
  learn('apple','helped',2000);
  for (let i=1;i<=3;i++) learn('apple','correct',2000+i*2000);
  assert.equal(level('apple'),2);
  learn('apple','miss',12000);
  learn('apple','helped',12400);
  assert.equal(profile().words.apple.helped,2);
  assert.equal(profile().words.apple.confidence,2);
  assert.equal(level('apple'),1);
  for (let i=0;i<30;i++) learn('apple','seen');
  assert.equal(level('apple'),1);
  state.profiles.push(memory.child('Two'));
  state.selected=1;
  assert.deepEqual(profile().words,{});
  assert.equal(stage(),1);
  profile().stage=4;
  assert.equal(level('apple'),4);
  assert.equal(stage(),4);
  assert.ok(memory.save());
  assert.equal(JSON.parse(saved).selected,1);
});
