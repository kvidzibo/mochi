(() => {
  const profile = memory.profile;
  let audio, fx, air, noise, clip, utterance, room, weather, nextPhrase, voiceTimer;
  let touched = false, muted = false, speaking = false;
  let lastTick = -Infinity, tune;
  const effects = new Set(), ambience = new Set();
  const lastTap = new Map();
  const volume = (value, fallback) => Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : fallback;
  const soundLevel = () => volume(profile().soundVolume, .65);
  const voiceLevel = () => volume(profile().voiceVolume, .9);

  function mix() {
    if (!audio) return;
    const level = soundLevel();
    fx.gain.setTargetAtTime(profile().effects ? level * (speaking ? .55 : 1) : 0, audio.currentTime, .015);
    if (room && profile().ambience) air.gain.setTargetAtTime(level * (speaking ? .15 : 1), audio.currentTime, .035);
  }
  function unlock() {
    if (muted || !touched || !window.AudioContext) return;
    if (!audio) {
      audio = new AudioContext();
      fx = audio.createGain();
      air = audio.createGain();
      fx.gain.value = air.gain.value = 0;
      fx.connect(audio.destination);
      air.connect(audio.destination);
      mix();
      schedule();
    }
    if (audio.state === 'suspended') audio.resume().catch(() => {});
  }
  document.addEventListener('pointerdown', event => {
    if (!event.isTrusted) return;
    // Direct play only; never vibrate for ambient events or while a child is resting.
    if (profile().haptics && !muted && event.target.closest('.room button:not(.round,.bubble),#board button') &&
        performance.now() - lastTick > 220) {
      window.MochiVoice?.tap?.();
      lastTick = performance.now();
    }
    touched = true;
    unlock();
  }, {passive:true, capture:true});

  // A shared second of white noise, shaped by each breath's moving bandpass.
  function breath() {
    if (!noise) {
      noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    const source = audio.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    return source;
  }

  // Scores use [start Hz, end Hz, seconds, offset, timbre, peak, attack, bend Hz].
  // Reserve the whole phrase or skip it: rapid taps can't pile up partial chords.
  function play(score, background = false, key = score) {
    if (!audio || muted || !soundLevel() || !(background ? profile().ambience : profile().effects)) return;
    const pool = background ? ambience : effects;
    if (pool.size + score.length > (background ? 8 : 16)) return;
    const now = audio.currentTime;
    if (!background) {
      // Debounce unisons, but let instruments play different notes together.
      if (now - lastTap.get(key) < .065) return;
      lastTap.set(key, now);
    }
    mix();
    for (const [from, to, duration, delay = 0, type = 'sine', peak = .065, attack = .016, bend] of score) {
      const t = now + delay, end = t + duration;
      const gain = audio.createGain();
      const hiss = type === 'noise';
      const source = hiss ? breath() : audio.createOscillator();
      const pitch = hiss ? source.connect(audio.createBiquadFilter()) : source;
      if (hiss) pitch.type = 'bandpass';
      else source.type = type === 'purr' ? 'triangle' : type;
      pitch.frequency.setValueAtTime(from, t);
      if (bend) pitch.frequency.exponentialRampToValueAtTime(bend, t + duration * .38);
      pitch.frequency.exponentialRampToValueAtTime(to, end);
      const envelope = gain.gain;
      envelope.setValueAtTime(0, t);
      if (type === 'purr') {
        for (let i = 0; i < 15; i++) {
          const pulse = t + i * .044;
          envelope.linearRampToValueAtTime(peak, pulse + .012);
          envelope.linearRampToValueAtTime(peak * .15, pulse + .042);
        }
      } else {
        envelope.linearRampToValueAtTime(peak, t + attack);
        if (bend || hiss || background) envelope.linearRampToValueAtTime(peak * .45, t + duration * .72);
      }
      envelope.exponentialRampToValueAtTime(.00001, end);
      pitch.connect(gain).connect(background ? air : fx);
      pool.add(source);
      source.onended = () => {
        pool.delete(source);
        source.disconnect();
        if (hiss) pitch.disconnect();
        gain.disconnect();
      };
      source.start(t);
      source.stop(end);
    }
  }

  const tones = {
    wood: [[320,226,.13,0,'triangle',.059,.005],[675,565,.065,0,'sine',.025,.004]],
    fabric: [[1050,420,.26,0,'noise',.043,.075],[390,330,.22,.08,'sine',.018,.045]],
    leaves: [[1800,3300,.18,0,'noise',.035,.045],[2400,980,.26,.12,'noise',.029,.055]],
    paper: [[3200,1550,.085,0,'noise',.038,.009],[2700,980,.19,.064,'noise',.03,.024]],
    metal: [[880,868,.31,0,'sine',.042,.004],[2156,2130,.15,0,'sine',.013,.003]],
    glass: [[1318,1318,.55,0,'sine',.028,.005],[1976,1976,.3,.015,'sine',.013,.005]],
    rubber: [[178,390,.19,0,'triangle',.048,.01,116],[245,420,.105,.215,'sine',.024,.009,180]],
    pop: [[350,790,.11]], bell: [[784,784,.38],[1175,1175,.42,.05]],
    drum: [[360,164,.23,0,'sine',.085,.005,200],[1700,850,.07,0,'noise',.06,.004]],
    bassDrum: [[265,92,.34,0,'triangle',.076,.005,120],[670,230,.09,0,'noise',.04,.007]],
    shaker: [[2900,4700,.105,0,'noise',.065,.015],[4400,2150,.15,.12,'noise',.055,.025]],
    cat: [[490,800,.13],[800,420,.27,.11]], boing: [[195,570,.16],[570,390,.13,.15]],
    yay: [[523,523,.22],[659,659,.22,.12],[784,784,.4,.24]],
    water: [[510,910,.14],[740,1210,.12,.125],[420,690,.16,.23]],
    purr: [[125,85,.7,0,'purr',.046]],
    sneeze: [[340,610,.27,0,'sine',.04,.15],[2900,650,.36,.26,'noise',.065],[680,190,.22,.27]],
    hug: [[330,392,.69,0,'sine',.052,.23],[494,587,.68,.08,'sine',.04,.22]],
    eat: [[1900,800,.12,0,'noise'],[270,125,.15],[1500,700,.12,.19,'noise'],[315,140,.15,.19]],
    cow: [[145,108,.94,0,'triangle',.062,.14,203],[290,216,.9,.03,'sine',.026,.13,406]],
    hen: [[490,330,.12,0,'triangle'],[550,370,.13,.16,'triangle'],[410,290,.35,.33,'triangle',.05,.025,760]],
    chick: [[1560,2120,.11,0,'sine',.032],[1500,2050,.11,.16,'sine',.032]],
    pig: [[195,118,.21,0,'triangle',.06,.02,330],[720,340,.2,0,'noise'],[180,105,.22,.27,'triangle',.06,.02,300],[660,310,.2,.27,'noise']],
    sheep: Array.from({length:6}, (_,i) => [320-i*12,285-i*12,.16,i*.09,'triangle',.053,.03,370-i*12]),
    goat: [[270,360,.22,0,'triangle',.06,.03,510],[380,290,.18,.19,'triangle',.05,.02,475],[345,220,.25,.34,'triangle',.06,.04,410]],
    dog: [[240,150,.24,0,'triangle',.063,.02,435],[1100,420,.16,0,'noise'],[220,120,.3,.32,'triangle',.063,.02,390]],
    duck: [[470,255,.18,0,'triangle',.06,.02,550],[940,510,.18,0,'triangle',.024,.02,1100],[435,230,.22,.24,'triangle',.06,.02,510],[870,460,.22,.24,'triangle',.024,.02,1020]],
    owl: [[390,350,.31,0,'sine',.058,.06,465],[360,310,.57,.43,'sine',.058,.1,402]],
    bird: [[1150,1980,.13,0,'sine',.03],[1680,1090,.21,.14,'sine',.03,.03,2230]],
    frog: [[145,85,.24,0,'triangle',.062,.03,290],[280,115,.16,.19,'triangle']],
    lion: [[100,69,.91,0,'triangle',.061,.18,170],[350,130,.93,0,'noise',.065,.2,720],[150,76,.83,.08,'triangle',.036,.16,190]],
    monkey: [[570,350,.16,0,'sine',.05,.025,820],[605,390,.16,.2,'sine',.05,.025,865],[590,1110,.29,.4,'triangle',.04,.04,1360]]
  };
  function sound(effect) { play(Object.hasOwn(tones, effect) ? tones[effect] : tones.pop); }
  function material(kind) {
    sound(kind === 'soft' ? 'fabric' : kind === 'leaf' ? 'leaves' : kind);
  }
  function note(index, duration = .4) {
    const steps = [0,2,4,5,7,9,11];
    const f = 261.63 * 2 ** (Math.floor(index / 7) + steps[index % 7] / 12);
    if (!Number.isInteger(index) || index < 0 || index > 35 || !Number.isFinite(duration)) return;
    duration = Math.max(.06, Math.min(5, duration));
    play([[f,f,duration],[f*2,f*2,duration*.35,0,'sine',.033]], false, index);
  }

  const pick = list => list[Math.floor(Math.random() * list.length)];
  function phrase() {
    const pitch = pick([523,659,784,880]);
    const chime = (f, delay) => [f,f,1.8,delay,'sine',.012,.12];
    if (weather === 2) {
      const drops = Array.from({length:6}, () => [820+Math.random()*950,620,.09,Math.random()*3,'sine',.005]);
      return [[1700,1200,4,0,'noise',.043,.9], ...drops];
    }
    if (weather === 3) return [[390,230,4,0,'noise',.038,1.5], chime(pitch*2,1)];
    if (room === 'beach' || room === 'ocean') {
      const crest = room === 'ocean' ? 530 : 1600;
      return [[230,320,5,0,'noise',.06,1.8,crest],[540,220,3.4,1.4,'noise',.04,1.1,crest*.7]];
    }
    if (['forest','garden','park','farm','zoo','mountains','market'].includes(room)) {
      if (weather === 1) return Array.from({length:6}, (_,i) => [2350,2560,.075,(i%3)*.095+(i >= 3 ? .78 : 0),'sine',.006]);
      return [[pitch*2,pitch*3,.16,0,'sine',.011,.035],[pitch*3,pitch*2,.22,.21,'sine',.009,.04,pitch*3.4]];
    }
    if (room === 'bathroom') return [[420,870,.2,0,'sine',.014],[pitch,pitch*2,.17,.51,'sine',.01]];
    const root = weather === 1 || room === 'space' ? pitch/2 : pitch;
    return [chime(root,0),chime(root*pick([.75,1.25,1.5]),.57),chime(root/2,1.1)];
  }
  // Leave quiet gaps between phrases. The next one answers the last room interaction.
  function mood(name) {
    if (!room) return;
    tune = ['sleepy','calm','love'].includes(name) ? 'soft' :
      ['laugh','dance','silly','proud'].includes(name) ? 'bounce' : 'hello';
  }
  // A child's gesture plays a short call. If room music is on, a quieter,
  // harmonised answer follows the last call, leaving space for spoken hints.
  const calls = {
    play:[523,659,784], rest:[392,330,262], travel:[392,523,587,784],
    nature:[784,659,880], party:[523,784,880,1046], duet:[523,392,523,659]
  };
  function accent(kind) {
    const notes = calls[kind];
    const beat = kind === 'rest' ? .28 : .13;
    play(notes.map((f,i)=>[f,f,.38,beat*i,'sine',.034,.025]),false,kind);
    if (!room || !profile().ambience || !profile().effects) return;
    tune = kind;
    clearTimeout(nextPhrase);
    schedule(1850);
  }
  function melody() {
    if (calls[tune]) {
      const notes = calls[tune], calm = weather === 1 || tune === 'rest';
      const beat = calm ? .72 : tune === 'party' ? .24 : weather === 2 ? .48 : .36;
      tune = null;
      return notes.flatMap((f,i) => {
        const pitch = calm ? f/2 : f;
        return [[pitch,pitch,beat*1.6,beat*i,'sine',.019,.06],
          [pitch*.75,pitch*.75,beat,beat*(i+.5),'triangle',.009,.05]];
      });
    }
    const soft = weather === 1 || tune === 'soft', lively = !soft && tune === 'bounce';
    const notes = soft ? [392,330,262] : lively ? [523,659,784,659,880] : [392,523,587,523];
    const beat = soft ? .79 : lively ? .28 : .45;
    tune = null;
    return notes.map((pitch,i) => [pitch,pitch,beat*1.45,i*beat,'sine',.015,.06]);
  }
  function schedule(delay = 650) {
    if (!room || !audio || !profile().ambience || !soundLevel()) return;
    nextPhrase = setTimeout(() => {
      play(tune && profile().effects ? melody() : phrase(), true);
      schedule(8000 + Math.random() * 11000);
    }, delay);
  }
  function quietRoom() {
    clearTimeout(nextPhrase);
    if (!audio) return;
    const now = audio.currentTime;
    air.gain.setTargetAtTime(0, now, .012);
    for (const source of ambience) source.stop(now + .06);
  }
  function environment(id, sky = 0) {
    quietRoom();
    tune = null;
    room = id;
    weather = sky;
    schedule();
  }

  function duck(active) {
    speaking = active;
    mix();
  }
  function stop() {
    clearTimeout(voiceTimer);
    window.MochiVoice?.stop();
    utterance = null;
    window.speechSynthesis?.cancel();
    if (clip) {
      clip.onended = clip.onerror = null;
      clip.pause();
      clip.removeAttribute('src');
      clip.load();
      clip = null;
    }
    duck(false);
  }
  const classic = {name:'Classic', rate:.85, pitch:1};
  const styles = [
    {name:'Gentle', rate:.90, pitch:1.06},
    {name:'Bright', rate:.96, pitch:1.14},
    classic
  ];
  function say(text, es = false) {
    stop();
    const level = voiceLevel();
    if (!touched || muted || !profile().voice || !level || !text) return;
    // Keep Spanish vocabulary at its original teaching pace.
    const {rate, pitch} = es ? classic : styles[profile().voiceStyle] || styles[0];
    if (window.MochiVoice) {
      duck(true);
      // Android's fire-and-forget bridge has no completion callback.
      voiceTimer = setTimeout(() => duck(false), 900 + text.length * 100);
      return MochiVoice.say(text, es, level, profile().englishVoice, rate, pitch);
    }
    // Browser development preview: never fall back to a cloud voice.
    const voice = window.speechSynthesis?.getVoices().find(v => v.localService && v.lang.startsWith(es ? 'es' : 'en'));
    if (!voice) return;
    const line = new SpeechSynthesisUtterance(text);
    line.voice = voice;
    line.volume = level;
    line.rate = rate;
    line.pitch = pitch;
    line.onend = line.onerror = () => {
      if (utterance === line) { utterance = null; duck(false); }
    };
    duck(true);
    utterance = line;
    speechSynthesis.speak(line);
  }
  function recording(src) {
    stop();
    const level = voiceLevel();
    if (!touched || !src || muted || !profile().voice || !level) return;
    const player = clip = new Audio(src);
    player.volume = level;
    duck(true);
    const done = () => { if (clip === player) stop(); };
    player.onended = player.onerror = done;
    player.play().catch(done);
  }
  function pause(value) {
    if (muted === value) return;
    muted = value;
    if (value) {
      stop();
      quietRoom();
      audio?.close();
      audio = fx = air = noise = null;
      lastTap.clear();
      effects.clear();
      ambience.clear();
    } else unlock();
  }
  window.sounds = {sound, material, accent, note, say, styles, recording, pause, stop, environment, mood};
})();
