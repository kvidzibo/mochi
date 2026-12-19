(() => {
  'use strict';
  const stickers = ['🌻', '🦋', '🍓', '🌈', '🐳', '⭐'];
  const mime = 'audio/webm;codecs=opus';

  function add(parent, tag, cls, text = '') {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    parent.append(node);
    return node;
  }
  function button(parent, label, tap, cls = '') {
    const b = add(parent, 'button', 'fm-btn ' + cls, label);
    b.type = 'button';
    b.onclick = tap;
    return b;
  }
  function portrait(parent, photo, sticker) {
    const frame = add(parent, 'span', 'fm-face', sticker);
    if (photo?.startsWith('data:image/jpeg;base64,')) {
      const img = add(frame, 'img', '');
      img.alt = '';
      img.onerror = () => img.remove();
      img.src = photo;
    }
  }
  function listen(person) {
    if (person.audio?.startsWith('data:audio/webm;')) sounds.recording(person.audio);
    else sounds.say(person.name);
  }

  // Re-encode only the visible square; never keep the original or its metadata.
  async function thumbnail(file) {
    if (!file.type.startsWith('image/') || file.size > 25000000) throw Error();
    const image = await createImageBitmap(file);
    try {
      const side = Math.min(image.width, image.height);
      const canvas = document.createElement('canvas');
      for (const size of [256, 192, 128]) {
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff9e9';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(image, (image.width - side) / 2, (image.height - side) / 2,
          side, side, 0, 0, size, size);
        const jpeg = canvas.toDataURL('image/jpeg', .78);
        if (jpeg.startsWith('data:image/jpeg;') && jpeg.length <= 26000) return jpeg;
      }
      throw Error();
    } finally { image.close(); }
  }
  function dataURL(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reader.onabort = reject;
      reader.readAsDataURL(blob);
    });
  }

  function edit(root, cleanup) {
    const profile = memory.profile();
    const people = profile.family;
    const panel = add(root, 'div', 'fm-editor');
    const heading = add(panel, 'div', 'fm-heading');
    add(panel, 'div', 'fm-copy', 'Saved on this device for this child. Photos and voices are optional.');
    const draft = add(panel, 'div', 'fm-draft');
    const fields = add(draft, 'div', 'fm-row');
    const preview = add(fields, 'div', 'fm-preview');
    const name = add(fields, 'input', 'fm-name');
    name.placeholder = 'Name';
    name.setAttribute('aria-label', 'Family member’s name');
    name.maxLength = 24;
    name.autocomplete = 'off';
    const picker = add(fields, 'input', '');
    picker.type = 'file';
    picker.accept = 'image/*';
    picker.hidden = true;
    const choose = button(fields, 'Photo', () => picker.click());
    const removePhoto = button(fields, '×', () => { photo = ''; update(); });
    removePhoto.setAttribute('aria-label', 'Remove photo');
    const controls = add(draft, 'div', 'fm-row');
    const record = button(controls, '', () => session ? stopRecording() : startRecording(), 'fm-record');
    function previewAudio(src) {
      if (!profile.voice) return update('Turn on voice in settings to hear recordings.');
      if (profile.voiceVolume === 0) return update('Increase voice volume in Settings to hear recordings.');
      sounds.recording(src);
    }
    const play = button(controls, '▶ Listen', () => previewAudio(audio));
    const removeAudio = button(controls, '×', () => { sounds.stop(); audio = ''; update(); });
    removeAudio.setAttribute('aria-label', 'Remove recording');
    const save = button(controls, 'Add ♥', savePerson, 'fm-primary');
    const status = add(panel, 'div', 'fm-status');
    status.setAttribute('role', 'status');
    const list = add(panel, 'div', 'fm-list');
    let photo = '', audio = '', loading = false, closed = false, session = null;
    const active = () => !closed && memory.profile() === profile;

    // Keep each familiar sticker in place even when another entry is deleted.
    const nextSticker = () => stickers.find(icon => !people.some(p => p.sticker === icon));
    function update(message = '') {
      status.textContent = message;
      draft.hidden = people.length >= 6;
      heading.textContent = `Family album · ${people.length} of 6`;
      preview.replaceChildren();
      portrait(preview, photo, nextSticker());
      record.textContent = session ? '■ Stop' : audio ? '🎙 Again' : '🎙 Record · 4s';
      record.classList.toggle('fm-live', !!session);
      choose.textContent = photo ? 'Change' : 'Photo';
      removePhoto.hidden = !photo;
      play.hidden = removeAudio.hidden = !audio;
      const busy = loading || !!session;
      record.disabled = loading || !!session?.finishing;
      choose.disabled = removePhoto.disabled = removeAudio.disabled = save.disabled = play.disabled = busy;
      list.inert = busy;
    }
    picker.onchange = async () => {
      const file = picker.files[0];
      picker.value = '';
      if (!active() || !file || loading || session) return;
      loading = true;
      update('Making a little photo…');
      let message = '';
      try { photo = await thumbnail(file); }
      catch { message = 'Could not read that photo. Try a smaller JPEG or PNG.'; }
      loading = false;
      if (active()) update(message);
    };

    // The session identity also invalidates late permission and FileReader callbacks.
    function release(s) {
      clearTimeout(s.timer);
      if (s.recorder?.state === 'recording') s.recorder.stop();
      s.stream?.getTracks().forEach(track => track.stop());
    }
    function cancel(message) {
      const s = session;
      if (!s) return;
      session = null;
      release(s);
      if (active()) update(message);
    }
    function stopRecording() {
      if (!session?.recorder) return cancel('Recording canceled.');
      session.finishing = true;
      release(session);
      update('Preparing recording…');
    }
    async function startRecording() {
      if (!active() || document.hidden || loading) return;
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder?.isTypeSupported?.(mime)) {
        return update('Recording is unavailable here. You can still add a name or photo.');
      }
      sounds.stop();
      const s = session = {};
      update('Waiting for microphone access…');
      const fail = () => {
        if (session === s) cancel('Could not record. Check microphone access or add without a voice.');
      };
      try {
        s.stream = await navigator.mediaDevices.getUserMedia({audio: true});
        if (session !== s) return release(s);
        if (document.hidden || !active()) return cancel('Recording canceled.');
        const recorder = s.recorder = new MediaRecorder(s.stream, {mimeType: mime, audioBitsPerSecond: 24000});
        const chunks = [];
        recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
        recorder.onerror = fail;
        recorder.onstop = async () => {
          if (session !== s) return;
          release(s);
          try {
            const clip = new Blob(chunks, {type: 'audio/webm'});
            if (!clip.size || clip.size > 16900) return cancel('Try recording a shorter greeting.');
            const src = await dataURL(clip);
            if (session !== s) return;
            audio = src;
            session = null;
            update('Voice ready. Tap Add to save.');
          } catch { fail(); }
        };
        recorder.start();
        s.timer = setTimeout(stopRecording, 4000);
        update('Recording… Say a little hello!');
      } catch { fail(); }
    }
    function background() {
      cancel('Recording canceled.');
      sounds.stop();
    }
    function visibility() { if (document.hidden) background(); }
    // A permission sheet can take focus before a recorder exists.
    function blur() { if (session?.recorder) background(); }
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('blur', blur);
    window.addEventListener('pagehide', background);
    cleanup(() => {
      closed = true;
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('blur', blur);
      window.removeEventListener('pagehide', background);
      background();
    });

    function savePerson() {
      if (!active() || session || loading || people.length >= 6) return;
      const person = {name: name.value.trim(), photo, audio, sticker: nextSticker()};
      if (!person.name) { name.focus(); return update('Please add a name.'); }
      // Count even ASCII data URLs as UTF-16, including JSON overhead.
      if (JSON.stringify(person).length * 2 > 100000) return update('Try a smaller photo or shorter greeting.');
      people.push(person);
      if (!memory.save()) {
        people.pop();
        return update('Not saved. Free up space or try without media.');
      }
      sounds.stop();
      name.value = photo = audio = '';
      renderList();
      update(people.length === 6 ? 'Album full. Delete someone to add another person.' : 'Added to the album.');
    }
    function renderList() {
      list.replaceChildren();
      people.forEach((person, i) => {
        const row = add(list, 'div', 'fm-row');
        portrait(row, person.photo, person.sticker || stickers[i]);
        add(row, 'bdi', 'fm-label', person.name);
        if (person.audio) button(row, '▶ Listen', () => previewAudio(person.audio));
        const del = button(row, 'Delete', () => {
          if (!active() || loading || session) return;
          if (back.hidden) {
            back.hidden = false;
            del.textContent = 'Delete now';
            return;
          }
          sounds.stop();
          people.splice(i, 1);
          const saved = memory.save();
          if (!saved) people.splice(i, 0, person);
          renderList();
          update(saved ? 'Removed from the album.' : 'Could not delete. Please try again.');
        }, 'fm-delete');
        const back = button(row, 'Keep', renderList);
        back.hidden = true;
      });
    }
    renderList();
    update();
  }

  const game = {name: 'My Family', icon: '💌', play(ctx) {
    const people = memory.profile().family.slice(0, 6);
    if (!people.length) return ctx.finish('Let’s play again soon!');
    const album = add(ctx.root, 'div', 'fm-album');
    const grid = add(album, 'div', 'fm-grid');
    grid.style.setProperty('--cols', Math.min(3, people.length));
    if (people.length <= 3) grid.classList.add('fm-large');
    const cards = people.map((person, i) => {
      const card = button(grid, '', () => tap(i), 'fm-card');
      portrait(card, person.photo, person.sticker || stickers[i]);
      add(card, 'bdi', 'fm-label', person.name);
      return card;
    });
    const actions = add(album, 'div', 'fm-row');
    const find = button(actions, '🔎 Listen & find', round, 'fm-primary');
    const replay = button(actions, '🔊 Listen again', playCue);
    replay.hidden = true;
    const deck = people.map((_, i) => i);
    let target = -1, busy = false, helped = false, heard = false;
    ctx.say('Tap a picture to say hello!');
    ctx.cleanup(() => sounds.stop());

    function highlight(index) {
      cards.forEach((card, i) => card.classList.toggle('fm-picked', index === i));
    }
    function playCue() {
      if (busy) return;
      heard = true;
      listen(people[target]);
    }
    function round() {
      busy = helped = heard = false;
      find.hidden = true;
      replay.hidden = false;
      highlight(-1);
      target = deck.splice(Math.floor(Math.random() * deck.length), 1)[0];
      const current = target;
      const p = memory.profile();
      const audible = p.voice && p.voiceVolume > 0 && (people[target].audio || ctx.canHear());
      helped = !audible;
      replay.hidden = !audible;
      ctx.say(audible ? 'Who is it?' : 'Tap the glowing picture!');
      if (audible) ctx.after(() => { if (!heard && current === target) playCue(); }, 1150);
      ctx.after(() => {
        if (!busy && current === target) { helped = true; highlight(target); }
      }, audible ? 6200 : 300);
    }
    function tap(i) {
      if (busy) return;
      if (target < 0) {
        highlight(i);
        listen(people[i]);
        ctx.sound('pop');
        ctx.learn('My Family', 'seen');
      } else if (i !== target) {
        helped = true;
        highlight(target);
        playCue();
      } else {
        busy = true;
        highlight(i);
        ctx.sound('yay');
        ctx.learn('My Family', helped || !heard ? 'helped' : 'correct');
        ctx.after(() => {
          if (deck.length && people.length - deck.length < 3) round();
          else ctx.finish('Big hugs for your family!');
        }, 1500);
      }
    }
  }};
  window.family = {edit, game};
})();
