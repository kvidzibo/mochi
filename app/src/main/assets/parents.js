(() => {
  const {state, profile, save} = memory;
  const el = (root,tag,text,cls) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    root.append(node);
    return node;
  };
  function btn(root,text,click,cls) {
    const b = el(root,'button',text,cls);
    b.onclick = click;
    return b;
  }
  function field(root,title) {
    const row = el(root,'label',null,'field');
    el(row,'span',title);
    return row;
  }
  function check(root,title,value,apply) {
    const input = el(field(root,title),'input');
    input.type = 'checkbox'; input.checked = value;
    input.onchange = () => { apply(input.checked); save(); };
  }
  function select(root,title,options,value,apply) {
    const input = el(field(root,title),'select');
    for (const [key,name] of options) el(input,'option',name).value = key;
    input.value = value;
    input.onchange = () => { apply(+input.value); save(); };
  }
  function volume(root,title,value,apply,preview) {
    const input = el(field(root,title),'input');
    input.type = 'range'; input.min = '0'; input.max = '100'; input.step = '5';
    input.value = Math.round(value*100);
    input.onchange = ()=>{apply(+input.value / 100); save(); preview();};
  }
  function observations(root) {
    const p = profile();
    const words = Object.entries(p.words).sort((a,b)=>b[1].last-a[1].last);
    const visits = Object.entries(p.visits).sort((a,b)=>b[1]-a[1]);
    const practiced = words.filter(([,w])=>w.confidence >= 3);
    const stats = el(root,'div',null,'stats');
    for (const [key,value] of [['Explored',words.length],['Repeated matches',practiced.length],['Discoveries',p.combinations.length]]) {
      const box = el(stats,'div'); el(box,'strong',value); el(box,'span',key);
    }
    el(root,'h2','Playing together');
    const topic = words.find(([,w])=>w.confidence<3)?.[0] || p.favorite || 'ball';
    el(root,'p',`Try “${topic}” away from the screen. Find an example, point, and wait for a word or gesture. Take turns.`);
    if (p.favorite) el(root,'p',`Most tapped: ${p.favorite}. Favorite stop: ${places.find(place=>place.id===visits[0]?.[0])?.name || 'Bedroom'}.`);
    if (p.friends.length) {
      const row = el(root,'div',null,'friends-met');
      for (const name of p.friends) {
        const portrait = el(row,'div');
        portrait.innerHTML = pal(name);
        el(portrait,'small',name);
      }
      const finished = Object.keys(p.visitsPlayed || {}).length;
      el(root,'p',`${p.friends.length} friends met · ${finished} visits played through`);
    }
    el(root,'small','These are play observations, not a developmental assessment. Repeated matches means a confidence count of three or more after hints and misses. Picture matching does not imply spoken-word recognition.');
    if (!words.length) return;
    el(root,'h2','Recent concepts & games');
    for (const [name,w] of words) {
      const line = el(root,'div',null,'field');
      el(line,'span',name);
      el(line,'small',`${w.seen} seen · ${w.correct} unaided · ${w.helped} helped · ${w.miss} retries`);
    }
  }
  function narration(root,p) {
    let hear;
    function updatePreview() {
      if (hear) hear.disabled = !p.voice || p.voiceVolume === 0;
    }
    check(root,'Narration',p.voice,v=>{p.voice=v; sounds.stop(); updatePreview();});
    const preview = () => sounds.say('Hi, I’m Mochi! Let’s play together.');
    volume(root,'Voice volume',p.voiceVolume,v=>{p.voiceVolume=v; updatePreview();},preview);
    const english = window.MochiVoice ? JSON.parse(MochiVoice.englishVoices()) : [];
    if (english.length > 1) {
      // Save the engine's stable ID, not a position in the device's current voice list.
      const counts = new Map();
      const options = [[0,'Automatic']];
      english.forEach(([,country],i)=>{
        const n = (counts.get(country) || 0) + 1;
        counts.set(country,n);
        options.push([i+1,`${country || 'English'} ${n}`]);
      });
      select(root,'English voice',options,english.findIndex(([id])=>id===p.englishVoice)+1,i=>{
        p.englishVoice = english[i-1]?.[0] || '';
        preview();
      });
    }
    if (english.length || !window.MochiVoice) {
      select(root,'Voice style',sounds.styles.map(({name},i)=>[i,name]),p.voiceStyle,i=>{
        p.voiceStyle = i;
        preview();
      });
      hear = btn(root,'Hear Mochi',preview,'hear-mochi');
      updatePreview();
    }
  }
  function settings(root,refresh) {
    const p = profile();
    select(root,'Player',state.profiles.map((player,i)=>[i,player.name || `Player ${i+1}`]),state.selected,i=>{
      state.selected = i; refresh();
    });
    const name = el(field(root,'Name for greetings'),'input');
    name.type = 'text'; name.maxLength = 20; name.value = p.name; name.autocomplete = 'off';
    name.oninput = () => { p.name = name.value.trim(); save(); };
    if (state.profiles.length < 4) btn(root,'+ Add player',()=>{
      state.selected = state.profiles.push(memory.child(''))-1; save(); refresh();
    });
    select(root,'Play session',[0,3,5,10,15].map(n=>[n,n ? n+' minutes':'No reminder']),p.minutes,v=>p.minutes=v);
    select(root,'Learning stage', ['Automatic','1 · Explorer','2 · Discoverer','3 · Learner','4 · Thinker','5 · Adventurer'].map((n,i)=>[i,n]),p.stage,v=>p.stage=v);
    const choices = ['',...Object.keys(memory.focus)];
    select(root,'Show first in Games',choices.map((s,i)=>[i,s||'Original order']),choices.indexOf(p.focus),i=>p.focus=choices[i]);
    narration(root,p);
    check(root,'Music and sound effects',p.effects,v=>p.effects=v);
    check(root,'Gentle room sounds',p.ambience,v=>p.ambience=v);
    volume(root,'Sounds volume',p.soundVolume,v=>p.soundVolume=v,()=>sounds.sound('bell'));
    check(root,'Animations',p.motion,v=>p.motion=v);
    check(root,'Gentle taps (haptics)',!!p.haptics,v=>p.haptics=v);
    check(root,'Spanish names on a second tap',p.spanish,v=>p.spanish=v);
    const voices = ['English','Spanish'].filter((n,i)=>window.MochiVoice?.available(i===1));
    el(root,'p',voices.length ? `Offline speech: ${voices.join(', ')}. Use Android’s text-to-speech settings to add voices.` : 'No offline voice detected. Install an English voice in Android’s text-to-speech settings and reopen Mochi for spoken directions.');
    select(root,'Seasonal colors',['Spring','Summer','Autumn','Winter'].map((s,i)=>[i,s]),p.season,v=>p.season=v);
    workshop.artPanel(root);
    const areas = el(root,'details');
    el(areas,'summary','Places on the map');
    for (const place of places.slice(1)) check(areas,place.name,!p.places.includes(place.id),enable=>{
      p.places = p.places.filter(id=>id!==place.id);
      if (!enable) {
        p.places.push(place.id);
        if (p.room === place.id) p.room = 'bedroom';
      }
    });
    el(root,'p','No account, advertising, analytics, or network access. Profiles, progress, pictures and recordings stay on this device.');
    btn(root,'Delete this player',e=>{
      e.target.textContent = 'Confirm deletion, including family photos and recordings';
      e.target.onclick = () => {
        const oldProfiles = state.profiles, oldIndex = state.selected;
        state.profiles = oldProfiles.filter((_,i)=>i!==oldIndex);
        if (!state.profiles.length) state.profiles.push(memory.child(''));
        state.selected = 0;
        if (!save()) {
          state.profiles = oldProfiles; state.selected = oldIndex;
          e.target.textContent = 'Not deleted. Check storage and tap to retry.';
          return;
        }
        refresh();
      };
    },'danger');
  }
  const gateKey = 'mochi.gate.1';
  let retryAt = 0;
  try { retryAt = Number(localStorage.getItem(gateKey)) || 0; } catch (_) {}
  function open({show,cleanup,close,resume,onBreak}) {
    function challenge() {
      const gate = show('gate',close);
      const a = 6 + Math.floor(Math.random()*7), b = 3 + Math.floor(Math.random()*6);
      el(gate,'h1','For grown-ups');
      const wait = retryAt - Date.now();
      if (wait > 0 && wait <= 15000) {
        el(gate,'p',`Try again in ${Math.ceil(wait/1000)} seconds.`);
        const timer = setTimeout(challenge, wait);
        cleanup(()=>clearTimeout(timer));
      } else {
        let input = '';
        const prompt = el(gate,'p',`${a} × ${b} = __`);
        const choices = el(gate,'div');
        for (let i=0;i<10;i++) btn(choices,i,()=>{
          input += i;
          if (input.length === 1) { prompt.textContent = `${a} × ${b} = ${input}_`; return; }
          if (+input === a*b) return panel(0);
          retryAt = Date.now()+15000;
          try { localStorage.setItem(gateKey, String(retryAt)); } catch (_) {}
          close();
        });
      }
      btn(gate,'Go back',close);
    }
    function panel(tab) {
      const main = show('parents',resume), head = el(main,'header');
      ['Overview','Settings','Family','Words'].forEach((text,i)=>btn(head,text,()=>panel(i),i===tab?'active':''));
      btn(head,onBreak ? 'New session':'Done',resume,'primary');
      const root = el(main,'section');
      if (tab === 0) observations(root);
      if (tab === 1) settings(root,()=>panel(1));
      if (tab === 2) family.edit(root,cleanup);
      if (tab === 3) workshop.wordsPanel(root);
    }
    challenge();
  }
  window.parents = {open};
})();
