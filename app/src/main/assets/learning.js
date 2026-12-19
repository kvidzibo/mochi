// Deliberately local. These are observations, not developmental assessments.
(() => {
  const key = 'mochi.world.1';
  function child(name) {
    return {
      name, room: 'bedroom', outfit: '', bag: [], combinations: [], interests: {},
      words: {}, stage: 0, visits: {}, garden: 0, journey: 0, favorite: '',
      voice: true, effects: true, spanish: false, motion: true, minutes: 5,
      places: [], friends: [], weather: 0, season: 0, family: []
    };
  }
  const fresh = () => ({ selected: 0, profiles: [child('')] });
  let state;
  try { state = JSON.parse(localStorage.getItem(key)); } catch (_) { /* fresh install */ }
  if (!state?.profiles?.[state.selected]) state = fresh();
  const profile = () => state.profiles[state.selected];
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      return true;
    } catch (_) { return false; }
  }
  function learn(concept, result, now = Date.now()) {
    if (!concept || !['seen', 'correct', 'helped', 'miss'].includes(result)) return;
    const words = profile().words;
    const k = String(concept).toLowerCase();
    if (!Object.hasOwn(words, k)) words[k] = {seen: 0, correct: 0, helped: 0, miss: 0, confidence: 0};
    const record = words[k];
    // A flurry of taps is one observation. Hints and repeated exposure never count as mastery.
    if (result === 'seen' || now - record.lastTry < 1200) {
      record.seen++;
    } else {
      record[result]++;
      record.lastTry = now;
      record.confidence = Math.max(0, Math.min(12, record.confidence + (result === 'correct' ? 1 : -1)));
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
  window.memory = {state, child, profile, save, learn, level, stage, pick};
})();
