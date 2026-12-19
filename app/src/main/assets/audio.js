(() => {
  const profile = memory.profile;
  let audio, clip, muted = false;
  const tones = {
    pop: [[350, 790, .11]], bell: [[784, 784, .38], [1175,1175,.42,.05]],
    cat: [[490,800,.13], [800,420,.27,.11]], boing: [[195,570,.16], [570,390,.13,.15]],
    yay: [[523,523,.22],[659,659,.22,.12],[784,784,.4,.24]],
    water: [[510,910,.14],[740,1210,.12,.125],[420,690,.16,.23]]
  };
  function unlock() {
    if (muted || !window.AudioContext) return;
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
  }
  document.addEventListener('pointerdown', unlock, {passive:true});
  function tone(frequency, end, duration, delay = 0) {
    if (!profile().effects || muted || !audio) return;
    const osc = audio.createOscillator(), gain = audio.createGain();
    const t = audio.currentTime + delay;
    osc.frequency.setValueAtTime(frequency, t);
    osc.frequency.exponentialRampToValueAtTime(end, t + duration);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(.115, t + .016);
    gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + duration + .01);
  }
  function sound(effect) { (tones[effect] || tones.pop).forEach(t => tone(...t)); }
  function note(index, duration = .4) {
    const steps = [0,2,4,5,7,9,11];
    const f = 261.63 * 2 ** (Math.floor(index / 7) + steps[index % 7] / 12);
    tone(f, f, duration);
    tone(f * 2, f * 2, duration * .35);
  }
  function stop() {
    window.MochiVoice?.stop();
    window.speechSynthesis?.cancel();
    clip?.pause();
    clip = null;
  }
  function say(text, es = false) {
    stop();
    if (!profile().voice || muted || !text) return;
    if (window.MochiVoice) return MochiVoice.say(text, es);
    // Browser development preview: never fall back to a cloud voice.
    const voice = window.speechSynthesis?.getVoices().find(v => v.localService && v.lang.startsWith(es ? 'es' : 'en'));
    if (!voice) return;
    const line = new SpeechSynthesisUtterance(text);
    line.voice = voice;
    line.rate = .86;
    speechSynthesis.speak(line);
  }
  function recording(src) {
    stop();
    if (!src || muted || !profile().voice) return;
    clip = new Audio(src);
    clip.play().catch(() => {});
  }
  function pause(value) {
    if (muted === value) return;
    muted = value;
    if (value) { stop(); audio?.close(); audio = null; }
  }
  window.sounds = {sound, note, say, recording, pause, stop};
})();
