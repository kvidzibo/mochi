// Deliberately local. These are observations, not developmental assessments.
(() => {
  const key = 'mochi.world.1';
  // Stable indexes in the original puzzle + creative catalogue. Focus changes order, not access.
  const focus = {
    'Words & listening':[0,1,2,3,4,5],
    'Numbers & shapes':[6,7,8,9,10,11],
    'Memory & puzzles':[12,13,14,15,16,17],
    'Everyday care':[20,21,22,23,24,25],
    'Art & music':[27,41,28,29,30,33],
    'First phrases':[38,39,40,3,5,2],
    'Feelings & kindness':[35,36,37,24,25,26],
    'Nature & discovery':[18,31,32,33,1,9]
  };
  function child(name) {
    return {
      name, room: 'bedroom', outfit: '', bag: [], combinations: [], interests: {},
      words: {}, stage: 0, visits: {}, garden: 0, journey: 0, favorite: '',
      voice: true, effects: true, spanish: false, motion: true, minutes: 5,
      voiceStyle: 0, englishVoice: '', soundVolume: .65, voiceVolume: .9, ambience: false, haptics: false, focus: '',
      places: [], friends: [], weather: 0, season: 0, family: [], pictures: [], practice: [], trips: {}, melody: [], storyHistory: []
    };
  }
  const fresh = () => ({ selected: 0, profiles: [child('')] });
  let state;
  try { state = JSON.parse(localStorage.getItem(key)); } catch (_) { /* fresh install */ }
  if (!state?.profiles?.[state.selected]) state = fresh();
  // Fill new preferences for existing children without replacing any saved progress.
  state.profiles = state.profiles.map(p=>({...child(''),...p}));
  const profile = () => state.profiles[state.selected];
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      return true;
    } catch (_) { return false; }
  }
  function learn(concept, result, now = Date.now()) {
    // A built-in demonstration (early stages or no narration) is not evidence
    // of difficulty. Count it as helped without moving confidence either way.
    const guided = result === 'guided';
    if (guided) result = 'helped';
    if (!concept || !['seen', 'correct', 'helped', 'miss'].includes(result)) return;
    const words = profile().words;
    const k = String(concept).toLowerCase();
    if (!Object.hasOwn(words, k)) words[k] = {seen: 0, correct: 0, helped: 0, miss: 0, confidence: 0};
    const record = words[k];
    // A flurry of taps is one observation. Hints and repeated exposure never count as mastery.
    if (result === 'helped' && record.lastResult === 'miss') {
      // A retry in the same round is assisted, not a second loss of confidence.
      record.helped++;
      record.lastTry = now;
      record.lastResult = result;
    } else if (result === 'seen' || now - record.lastTry < 1200) {
      record.seen++;
    } else {
      record[result]++;
      record.lastResult = result;
      record.lastTry = now;
      if (!guided) record.confidence = Math.max(0, Math.min(12, record.confidence + (result === 'correct' ? 1 : -1)));
    }
    record.last = now;
    save();
  }
  function level(concept) {
    const p = profile();
    if (p.stage) return p.stage;
    const record = p.words[String(concept).toLowerCase()];
    return 1 + Math.min(4, Math.floor((record?.confidence || 0) / 3));
  }
  function stage() {
    if (profile().stage) return profile().stage;
    const practiced = Object.values(profile().words).filter(r => r.confidence >= 3).length;
    return 1 + [5, 15, 35, 60].filter(n => practiced >= n).length;
  }
  // Revisit words across different scenes, weighting familiar choices over novelty.
  function pick(items, random = Math.random) {
    const words = profile().words;
    const roll = random();
    const group = items.filter(({ name }) => {
      const w = words[name];
      return roll < .6 ? w?.confidence >= 3 : roll < .85 ? w && w.confidence < 3 : !w;
    });
    const pool = group.length ? group : items;
    return pool[Math.floor(random() * pool.length)];
  }
  window.memory = {state, child, profile, save, learn, level, stage, pick, focus};
})();
