// Magic Paint studio and the child's small picture book. Pictures live in profile().pictures:
// white-background JPEG data URLs, newest/selected first (index 0 hangs in the bedroom).
(() => {
  const MAX_PICTURES = 6, MAX_CHARS = 36000, MAX_STAMPS = 60;
  const colors = ['#e8665f', '#f59b4c', '#f7cd4f', '#6cbf7d', '#4fa7c9', '#5b7fd1', '#9b74c9', '#e58bb5', '#7a5a45'];
  const colorNames = ['Red', 'Orange', 'Yellow', 'Green', 'Turquoise', 'Blue', 'Purple', 'Pink', 'Brown', 'Rainbow'];
  const stampKinds = [['flower', '🌷'], ['star', '⭐'], ['fish', '🐟']];

  const pictures = () => {
    const p = memory.profile();
    if (!Array.isArray(p.pictures)) p.pictures = [];
    return p.pictures;
  };
  const el = (parent, tag, cls) => parent.appendChild(Object.assign(document.createElement(tag), {className: cls || ''}));
  function button(parent, label, html, cls, onTap) {
    const b = el(parent, 'button', cls);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.innerHTML = html;
    b.addEventListener('click', onTap);
    return b;
  }

  // Shapes shared by the live overlay and the saved picture. (x, y) is the centre, s the size.
  function drawStamp(g, kind, x, y, s, color) {
    g.save();
    g.translate(x, y);
    g.lineJoin = g.lineCap = 'round';
    if (kind === 'flower') {
      g.strokeStyle = '#4f9a5c'; g.lineWidth = s * .09;
      g.beginPath(); g.moveTo(0, s * .1); g.quadraticCurveTo(s * .08, s * .3, 0, s * .5); g.stroke();
      g.fillStyle = '#6cbf7d';
      g.beginPath(); g.ellipse(s * .12, s * .34, s * .12, s * .05, -.5, 0, 7); g.fill();
      g.translate(0, -s * .08);
      g.fillStyle = color;
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5;
        g.beginPath(); g.arc(Math.cos(a) * s * .17, Math.sin(a) * s * .17, s * .15, 0, 7); g.fill();
      }
      g.fillStyle = '#ffd95a';
      g.beginPath(); g.arc(0, 0, s * .1, 0, 7); g.fill();
    } else if (kind === 'star') {
      g.fillStyle = color; g.strokeStyle = '#fff8'; g.lineWidth = s * .05;
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? s * .2 : s * .45, a = -Math.PI / 2 + i * Math.PI / 5;
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      g.closePath(); g.fill(); g.stroke();
    } else {
      g.fillStyle = color;
      g.beginPath(); g.moveTo(-s * .22, 0); g.lineTo(-s * .45, -s * .17); g.lineTo(-s * .45, s * .17); g.fill();
      g.beginPath(); g.ellipse(s * .02, 0, s * .3, s * .19, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(s * .17, -s * .04, s * .06, 0, 7); g.fill();
      g.fillStyle = '#28565a'; g.beginPath(); g.arc(s * .18, -s * .04, s * .03, 0, 7); g.fill();
    }
    g.restore();
  }

  // Shrinks until the JPEG fits the per-picture budget.
  function compress(paint, stamps) {
    for (const [w, q] of [[360, .72], [320, .62], [280, .55], [240, .5], [200, .45]]) {
      const out = document.createElement('canvas');
      out.width = w; out.height = Math.round(w * paint.height / paint.width);
      const g = out.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, out.width, out.height);
      g.drawImage(paint, 0, 0, out.width, out.height);
      const k = out.width / paint.width;
      stamps.forEach(s => drawStamp(g, s.kind, s.x * out.width, s.y * out.height, s.size * k, s.color));
      const url = out.toDataURL('image/jpeg', q);
      if (url.length <= MAX_CHARS) return url;
    }
    return '';
  }

  function play(ctx) {
    const root = ctx.root;
    root.classList.add('st-board');
    const pad = el(root, 'div', 'st-pad');
    const left = el(pad, 'div', 'st-colors');
    const paper = el(pad, 'div', 'st-paper');
    const right = el(pad, 'div', 'st-tools');
    const canvas = el(paper, 'canvas', 'st-canvas');
    const life = el(paper, 'div', 'st-life');
    const g = canvas.getContext('2d');
    const aspect = paper.clientWidth && paper.clientHeight ? paper.clientWidth / paper.clientHeight : 1.6;
    canvas.width = 1000; canvas.height = Math.round(1000 / aspect);
    const width = 42;

    let color = colors.length, tool = 'brush', hue = 0, saved = false, warned = false;
    const actions = [], live = new Map();
    const full = () => pictures().length >= MAX_PICTURES;

    const swatches = colorNames.map((name, i) => button(left, name,
      '', 'st-swatch' + (i === colors.length ? ' st-rainbow' : ''), () => {
        color = i; ctx.note(i + 3, .25); ctx.say(name);
        mark();
      }));
    colors.forEach((c, i) => swatches[i].style.setProperty('--c', c));
    const brushBtn = button(right, 'Brush', '🖌️', 'st-tool', () => { tool = 'brush'; mark(); ctx.note(7, .2); });
    const stampBtns = stampKinds.map(([kind, icon]) => button(right, kind, icon, 'st-tool', () => {
      tool = kind; mark(); ctx.sound('pop');
    }));
    button(right, 'Undo', '↩️', 'st-tool st-small', undo);
    button(right, 'New paper', '🧽', 'st-tool st-small', () => {
      if (!actions.length) return;
      fingers.clear(); actions.length = 0; redraw(); ctx.sound('water'); update();
    });
    const doneBtn = button(right, 'Done', '✔️', 'st-tool st-done', finish);
    function mark() {
      swatches.forEach((b, i) => b.setAttribute('aria-pressed', i === color));
      brushBtn.setAttribute('aria-pressed', tool === 'brush');
      stampBtns.forEach((b, i) => b.setAttribute('aria-pressed', tool === stampKinds[i][0]));
    }
    function update() { doneBtn.disabled = !actions.length; }
    mark(); update();

    const nextColor = () => {
      if (color < colors.length) return colors[color];
      hue = (hue + 9) % 360;
      return `hsl(${hue},72%,62%)`;
    };
    function line(stroke, from, to) {
      g.strokeStyle = stroke.color; g.lineWidth = width;
      g.lineCap = g.lineJoin = 'round';
      g.beginPath(); g.moveTo(from[0] - .1, from[1]); g.lineTo(to[0], to[1]); g.stroke();
    }
    function strokeColor(stroke, i) { return stroke.rainbow ? stroke.colors[i] : stroke.color; }
    function drawStroke(stroke) {
      stroke.points.forEach((p, i) => {
        line({color: strokeColor(stroke, i)}, stroke.points[Math.max(0, i - 1)], p);
      });
    }
    function redraw() {
      g.clearRect(0, 0, canvas.width, canvas.height);
      const keep = new Set();
      actions.forEach(a => a.stamps ? a.stamps.forEach(s => keep.add(s)) : drawStroke(a));
      live.forEach((node, s) => { if (!keep.has(s)) { node.remove(); live.delete(s); } });
    }
    const stampCount = () => actions.reduce((n, a) => n + (a.stamps ? a.stamps.length : 0), 0);
    function addStamp(action, x, y) {
      if (stampCount() >= MAX_STAMPS) return;
      const size = 120 + Math.random() * 50;
      const s = {kind: action.kind, x: x / canvas.width, y: y / canvas.height, size, color: nextColor()};
      action.stamps.push(s);
      const box = el(life, 'div', 'st-life-' + s.kind);
      const c = el(box, 'canvas');
      c.width = c.height = Math.round(size);
      drawStamp(c.getContext('2d'), s.kind, size / 2, size / 2, size, s.color);
      const scale = 100 / canvas.width;
      Object.assign(box.style, {left: s.x * 100 + '%', top: s.y * 100 + '%', width: size * scale + '%'});
      box.style.setProperty('--d', (Math.random() * 3).toFixed(2) + 's');
      if (Math.random() < .5) box.classList.add('st-flip');
      live.set(s, box);
      ctx.note(Math.floor(Math.random() * 7) + 7, .3);
    }

    const fingers = new Map();
    const pos = e => {
      const b = canvas.getBoundingClientRect();
      return [(e.clientX - b.left) * canvas.width / b.width, (e.clientY - b.top) * canvas.height / b.height];
    };
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      canvas.setPointerCapture?.(e.pointerId);
      const p = pos(e);
      let action;
      if (tool === 'brush') {
        const rainbow = color === colors.length;
        action = {points: [p], rainbow, colors: [], color: rainbow ? '' : colors[color]};
        if (rainbow) action.colors.push(nextColor());
        line({color: strokeColor(action, 0)}, p, p);
      } else {
        action = {kind: tool, stamps: []};
        addStamp(action, ...p);
      }
      actions.push(action);
      fingers.set(e.pointerId, {action, last: p});
      update();
    });
    canvas.addEventListener('pointermove', e => {
      const f = fingers.get(e.pointerId);
      if (!f) return;
      const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of events.length ? events : [e]) {
        const p = pos(ev), a = f.action;
        const gap = Math.hypot(p[0] - f.last[0], p[1] - f.last[1]);
        if (a.points) {
          if (gap < 3) continue;
          a.points.push(p);
          if (a.rainbow) a.colors.push(nextColor());
          line({color: strokeColor(a, a.points.length - 1)}, f.last, p);
          f.last = p;
        } else if (gap > 95) {
          addStamp(a, ...p);
          f.last = p;
        }
      }
    });
    const lift = e => {
      const f = fingers.get(e.pointerId);
      if (!f) return;
      fingers.delete(e.pointerId);
      if (f.action.stamps && !f.action.stamps.length) {
        actions.splice(actions.indexOf(f.action), 1);
        update();
      }
    };
    canvas.addEventListener('pointerup', lift);
    canvas.addEventListener('pointercancel', lift);

    function undo() {
      if (!actions.length) return;
      const last = actions.pop();
      for (const [id,finger] of fingers) if (finger.action === last) fingers.delete(id);
      redraw(); ctx.sound('boing'); update();
    }

    function finish() {
      if (!actions.length || saved) return;
      if (full() || warned) {
        if (warned) { saved = true; ctx.finish('What a lovely picture!'); return; }
        warned = true;
        ctx.say('Book is full. A grown-up can make room.');
        return;
      }
      if (keep()) { ctx.finish('I will keep your picture!'); return; }
      warned = true;
      ctx.say('Could not keep it. Ask a grown-up for space.');
    }
    function keep() {
      const url = compress(canvas, actions.flatMap(a => a.stamps || []));
      if (!url) return false;
      const list = pictures();
      list.unshift(url);
      if (!memory.save()) { list.shift(); return false; }
      saved = true;
      ctx.learn('painting', 'seen');
      return true;
    }

    ctx.say(full() ? 'Let’s paint! The book is full, so ask a grown-up.' : 'Paint with your fingers!');
    if (full()) doneBtn.classList.add('st-full');
    ctx.cleanup(() => {
      // The child did not choose to stop, so a session break keeps the unfinished picture.
      if (ctx.resting() && actions.length && !saved && (full() || !keep())) {
        console.warn('Unfinished picture lost at break:', full() ? 'book is full' : 'could not save');
      }
      fingers.clear(); live.clear();
    });
  }

  function gallery(ctx) {
    const root = ctx.root;
    root.classList.add('st-board');
    const wall = el(root, 'div', 'st-gallery');
    function render() {
      wall.replaceChildren();
      const list = pictures();
      list.forEach((url, i) => {
        const frame = button(wall, i ? 'Picture' : 'Picture on bedroom wall', '', 'st-frame' + (i ? '' : ' st-chosen'), () => choose(i));
        frame.style.setProperty('--tilt', ((i % 3) - 1) * 2 + 'deg');
        el(frame, 'img').src = url;
        if (!i) el(frame, 'span', 'st-badge').textContent = '🛏️';
      });
      if (list.length < MAX_PICTURES) {
        button(wall, 'Paint a picture', '<span>🎨</span>', 'st-frame st-new', paint);
      }
      if (!list.length) wall.classList.add('st-empty');
    }
    function paint() {
      ctx.sound('pop');
      root.replaceChildren();
      root.className = '';
      play(ctx);
    }
    function choose(i) {
      const list = pictures();
      if (!i) { ctx.say('This one is on your bedroom wall!'); ctx.sound('bell'); return; }
      const [url] = list.splice(i, 1);
      list.unshift(url);
      if (!memory.save()) {
        list.shift(); list.splice(i, 0, url);
        ctx.say('Could not change it. Ask a grown-up.');
        return;
      }
      ctx.sound('yay');
      ctx.say('Now it hangs in your bedroom!');
      render();
    }
    render();
    ctx.say(pictures().length ? 'Pick one for your bedroom wall!' : 'No pictures yet. Let’s paint!');
  }

  window.studioGame = {name: 'Magic Paint', icon: '🎨', play};
  window.galleryGame = {name: 'My pictures', icon: '🖼️', play: gallery};
})();
