// node --test tests/content.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
let saved;
global.localStorage = {getItem: () => saved, setItem: (_, v) => { saved = v; }};
global.window = global;
for (const script of ['world','words','scenery','pet','puzzles','creative','tales','learning']) {
  require(path.resolve(__dirname, '../app/src/main/assets', script+'.js'));
}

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
  for (const game of all) assert.equal(typeof game.play,'function');
});

test('a run of taps cannot count as repeated recognition; profiles stay separate', () => {
  const {state,learn,level,profile,stage} = memory;
  for (let i=0;i<20;i++) learn('apple','correct',i*30);
  assert.equal(profile().words.apple.correct,1);
  learn('apple','helped',2000);
  for (let i=1;i<=3;i++) learn('apple','correct',2000+i*2000);
  assert.equal(level('apple'),2);
  learn('apple','miss',12000);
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
