// These coordinates follow the 1000 × 540 room backdrops in scenery.js.
(() => {
  'use strict';
  const toy = name => toyArt(name);
  const excluded = p => p.places?.includes(p.room);
  const picture = (width,height,body) => `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">${body}</svg>`;
  const sparkle = '<path d="M15 2Q17 13 28 15Q17 17 15 28Q13 17 2 15Q13 13 15 2Z" fill="#fff4b6" stroke="#d39155" stroke-width="1.5"/>';
  const wink = picture(30,30,sparkle);
  const position = (el,[x,y,w,h],flip = false) => {
    el.style.left = (flip ? 1000-x-w : x)/10 + '%';
    el.style.top = y/5.4 + '%';
    el.style.width = w/10 + '%';
    el.style.height = h/5.4 + '%';
  };
  const shape = (d,fill) => `<path d="${d}" fill="${fill}"/>`;
  function spotButton(parent,cls,label,html,tap) {
    const el = document.createElement('button');
    el.type = 'button'; el.className = cls; el.setAttribute('aria-label',label);
    el.innerHTML = html; el.onclick = tap; parent.append(el);
    return el;
  }

  // Read old numbered slots without changing a save just by visiting a room.
  const legacy = [['lamp','plant pot','tree','sunflower','palm tree'],['sofa','bed','television','radio','tent'],['basket','robot','teddy bear','train','balloon']];
  const tray = [['sofa','lamp','plant pot','teddy bear'],['bed','television','radio','robot'],['tent','basket','train','balloon'],['tree','sunflower','palm tree','butterfly']];
  const props = new Set(tray.flat());
  // Back corners, rug edges, and foreground. Pieces sit behind Mochi, toys and navigation.
  const seats = [[249,344],[751,344],[91,386],[909,386],[165,443],[835,443]];
  const large = new Set(['sofa','bed','television','tent','tree','palm tree']);
  function layout(p) {
    const row = p.furnishings?.[p.room];
    const oldSlot = [0,2,1];
    return seats.map((_,i) => {
      const j = oldSlot.indexOf(i);
      const item = Array.isArray(row) ? legacy[j]?.[row[j]-1] : row?.spots?.[i];
      return props.has(item) ? item : null;
    });
  }
  function seat(el,p,i) {
    const [x,y] = seats[i];
    el.style.left = (p.room === 'bedroom' && p.bedroom?.flip ? 1000-x : x)/10+'%';
    el.style.top = y/5.4+'%';
  }
  // Album recipes keep only the six validated prop names, never rendered markup.
  window.roomFurniture = {layout, furnish};
  function furnish(parent,p,items = layout(p)) {
    return items.slice(0,seats.length).flatMap((item,i) => {
      if (!props.has(item)) return [];
      const el = document.createElement('span');
      el.className = 'furnishing scenery-furniture'+(large.has(item) ? ' scenery-wide' : '');
      el.setAttribute('aria-hidden','true');
      el.innerHTML = toy(item); seat(el,p,i); parent.append(el);
      return [{item,i,el}];
    });
  }

  window.decorations = {name:'Dress the room',icon:toy('sofa'),play({root,say,sound,home,cleanup}) {
    const p = memory.profile(), room = p.room;
    if (excluded(p)) return home();
    const row = layout(p);
    let shelf = 0, chosen = null, drag = null, ignoreClick = null;
    root.classList.add('scenery-layout');
    const work = document.createElement('div'), tools = document.createElement('div');
    work.className = 'scenery-work'; tools.className = 'scenery-tools'; root.append(work,tools);
    const live = () => root.isConnected && memory.profile() === p && p.room === room && !excluded(p);
    const store = () => {
      p.furnishings ??= {};
      p.furnishings[room] = {spots:row.slice()};
      memory.save();
    };
    function put(source,i) {
      if (!live() || !source || source.from === i) return;
      if (source.from != null) row[source.from] = row[i];
      row[i] = source.item; chosen = null; store(); draw(); sound('pop');
    }
    function clear(source) {
      if (!live() || source?.from == null) return;
      row[source.from] = null; chosen = null; store(); draw(); sound('pop');
    }
    function chip(parent,cls,label,html,tap,get) {
      const el = spotButton(parent,cls,label,html,ev => {
        if (ev.detail && ignoreClick === el) { ignoreClick = null; return; }
        if (live()) tap();
      });
      el.onpointerdown = ev => {
        if (drag || ev.button !== 0 || !ev.isPrimary || !live()) return;
        ignoreClick = null;
        const source = get?.();
        if (source) drag = {source,el,tap,id:ev.pointerId,x:ev.clientX,y:ev.clientY};
      };
      return el;
    }
    function tidy(release = false) {
      const d = drag; drag = null;
      d?.ghost?.remove(); d?.target?.classList.remove('scenery-over');
      if (release && d?.el.hasPointerCapture(d.id)) d.el.releasePointerCapture(d.id);
    }
    function target(ev) {
      const el = document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-seat],.scenery-put-away');
      return root.contains(el) ? el : null;
    }
    root.onpointermove = ev => {
      if (drag?.id !== ev.pointerId) return;
      if (!drag.ghost) {
        if (Math.hypot(ev.clientX-drag.x,ev.clientY-drag.y) < 8) return;
        drag.el.setPointerCapture(ev.pointerId);
        drag.ghost = document.createElement('span'); drag.ghost.className = 'scenery-drag';
        drag.ghost.innerHTML = toy(drag.source.item); drag.ghost.setAttribute('aria-hidden','true'); root.append(drag.ghost);
      }
      const r = root.getBoundingClientRect();
      drag.ghost.style.left = ev.clientX-r.left+'px'; drag.ghost.style.top = ev.clientY-r.top+'px';
      drag.target?.classList.remove('scenery-over'); drag.target = target(ev);
      drag.target?.classList.add('scenery-over');
    };
    root.onpointerup = ev => {
      if (drag?.id !== ev.pointerId) return;
      const {source,el,ghost,tap} = drag, drop = ghost && target(ev);
      tidy();
      ignoreClick = el;
      if (!ghost) {
        if (live() && el.contains(document.elementFromPoint(ev.clientX,ev.clientY))) tap();
        return;
      }
      if (drop?.dataset.seat != null) put(source,+drop.dataset.seat);
      else if (drop === basket) clear(source);
    };
    root.onpointercancel = root.onlostpointercapture = ev => { if (drag?.id === ev.pointerId) tidy(); };
    cleanup(() => {
      tidy(true); chosen = ignoreClick = null;
      root.onpointermove = root.onpointerup = root.onpointercancel = root.onlostpointercapture = null;
    });
    const pads = seats.map((_,i) => {
      const pad = chip(work,'scenery-pad','', '', () => {
        if (chosen?.from === i) chosen = null;
        else if (chosen) return put(chosen,i);
        else if (row[i]) chosen = {item:row[i],from:i};
        else return sound('pop');
        draw(); sound('pop');
      }, () => row[i] && {item:row[i],from:i});
      pad.dataset.seat = i; seat(pad,p,i); return pad;
    });
    const samples = tray[0].map((_,i) => chip(tools,'scenery-sample','', '', () => {
      const item = tray[shelf][i];
      chosen = chosen?.item === item && chosen.from == null ? null : {item};
      draw(); sound('pop');
    }, () => ({item:tray[shelf][i]})));
    chip(tools,'scenery-more','More furniture',picture(100,100,'<path d="M78 37a31 31 0 1 0 1 25M78 17v22H56" stroke="#357b72" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),() => {
      shelf = (shelf+1)%tray.length; if (chosen?.from == null) chosen = null;
      draw(); sound('pop');
    });
    const basket = chip(tools,'scenery-put-away','Put selected furniture away',toy('basket'),() => clear(chosen));
    chip(tools,'scenery-done','Done',picture(100,100,'<path d="M22 52L42 73L79 31" stroke="#30786b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),() => home('Just the way we like it!'));
    function draw() {
      pads.forEach((el,i) => {
        const item = row[i];
        el.innerHTML = item ? toy(item) : '';
        el.setAttribute('aria-label',`${item ? item+', ' : 'Empty ' }${['back','middle','front'][i>>1]} ${(i%2 !== Number(p.room === 'bedroom' && !!p.bedroom?.flip)) ? 'right' : 'left'} spot`);
        el.classList.toggle('scenery-wide',large.has(item));
        el.classList.toggle('scenery-empty',!item);
        el.setAttribute('aria-pressed',chosen?.from === i);
      });
      samples.forEach((el,i) => {
        const item = tray[shelf][i];
        el.innerHTML = toy(item); el.setAttribute('aria-label',`Choose ${item}`);
        el.setAttribute('aria-pressed',chosen?.item === item && chosen.from == null);
      });
      work.classList.toggle('scenery-placing',!!chosen);
      basket.setAttribute('aria-disabled',chosen?.from == null);
    }
    draw(); say('Pick a piece, then tap a spot. Or drag it there!');
  }};

  // Room-only play. These are surface sounds (a soft cushion and a glass screen,
  // for example), not the sounds of the room's identically named loose toys.
  const surfaces = {
    sofa:'soft', bed:'soft', 'teddy bear':'soft', tent:'soft', lamp:'metal',
    television:'glass', radio:'metal', robot:'metal', train:'wood', basket:'wood',
    balloon:'rubber', tree:'leaf', 'palm tree':'leaf', sunflower:'leaf',
    'plant pot':'glass', butterfly:'paper'
  };
  const gardenProps = new Set(['tree','palm tree','sunflower','plant pot']);
  // Pairs work in either order; the second tap resolves the little scene at the receiving prop.
  function pair(a,b) {
    const has = name => a === name || b === name;
    if (has('lamp') && (has('tent') || has('bed'))) return has('tent') ? 'tent' : 'bed';
    if (has('radio') && has('robot')) return 'robot';
    if (has('train') && (has('teddy bear') || has('basket'))) return 'train';
    if (has('butterfly')) return gardenProps.has(a) ? a : gardenProps.has(b) ? b : null;
    return null;
  }
  const droplets = picture(100,100,'<path d="M29 8Q5 39 29 39Q53 39 29 8ZM69 30Q44 63 69 63Q94 63 69 30ZM40 59Q14 93 40 93Q66 93 40 59Z" fill="#90e1ed" stroke="#edffff" stroke-width="4"/>');
  const tracks = picture(100,30,'<path d="M0 8H100M0 24H100" stroke="#8b6754" stroke-width="4"/><path d="M11 2V30M31 2V30M51 2V30M71 2V30M91 2V30" stroke="#9a744e" stroke-width="5"/>');
  const wagon = picture(100,72,'<path d="M8 31H92L84 57H16Z" fill="#ffc97b" stroke="#a76746" stroke-width="4" stroke-linejoin="round"/><path d="M17 38H83" stroke="#fff1ae" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="58" r="9" fill="#446277" stroke="#364052" stroke-width="3"/><circle cx="72" cy="58" r="9" fill="#446277" stroke="#364052" stroke-width="3"/>');
  function furniturePlay(ctx,layer,pieces,active) {
    const {screen,button,cleanup,after} = ctx;
    const relative = b => { const r = layer.getBoundingClientRect(); return [b.left-r.left,b.top-r.top,b.width,b.height]; };
    let armed, unarm, clearAction;
    function arm(piece) {
      unarm?.(); armed = piece;
      for (const p of pieces) p.hit.classList.toggle('prop-ready',!!piece && pair(piece.item,p.item) != null);
      if (piece) unarm = after(() => arm(null),4500);
    }
    const outside = e => { if (!e.target.closest('.prop-play')) arm(null); };
    screen.addEventListener('click',outside,true);
    function perform(piece,guest,partner) {
      clearAction?.();
      const {item,el} = piece;
      const lights = partner?.item === 'lamp';
      const duet = partner?.item === 'radio';
      const mobilePartner = partner && !lights && !duet;
      const source = guest?.el || (mobilePartner ? partner.el : null);
      const name = guest?.item?.name || (mobilePartner ? partner.item : null);
      const carried = name && toyArt(name,guest?.item?.icon || '');
      const [x,y,w,h] = relative(el.getBoundingClientRect());
      const dir = x + w/2 < layer.clientWidth/2 ? 1 : -1;
      const span = (parent,box,html,kind = '') => {
        const node = document.createElement('span');
        node.className = `prop-sprite ${kind}`;
        ['left','top','width','height'].forEach((key,i) => node.style[key] = box[i]+'%');
        node.innerHTML = html; parent.append(node); return node;
      };
      const scene = document.createElement('div'); scene.className = 'prop-action';
      scene.dataset.prop = item;
      if (guest && name) scene.dataset.toy = name;
      if (partner) scene.dataset.propCombo = partner.item;
      scene.setAttribute('aria-hidden','true');
      Object.assign(scene.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
      scene.style.setProperty('--prop-dir',dir); layer.prepend(scene);
      const show = (box,html,kind) => span(scene,box,html,kind);
      const board = show([0,0,100,100],'','prop-board');
      const on = (box,html,kind) => span(board,box,html,kind);
      const put = ([cx,cy,size],fallback,kind = '') => {
        const cargo = on([cx-size/2,cy-size/2,size,size],carried || fallback,kind);
        if (!source?.isConnected || !carried) return;
        const [sx,sy,sw,sh] = relative(source.getBoundingClientRect());
        cargo.classList.add('prop-arrive');
        cargo.style.setProperty('--prop-from-x',`${sx+sw/2-x-w*cx/100}px`);
        cargo.style.setProperty('--prop-from-y',`${sy+sh/2-y-h*cy/100}px`);
      };
      const cover = kind => {
        el.classList.add('prop-performing');
        on([0,0,100,100],toy(item),kind);
      };
      const music = () => {
        on([52,-19,30,30],art('music'),'prop-note');
        on([74,-34,23,23],art('music'),'prop-note prop-note-high');
      };
      const glow = (box = [-17,-15,134,122]) => on(box,'','prop-glow');
      if (lights) partner.el.classList.add('prop-lit-pair');
      let second;
      switch (item) {
        case 'lamp':
          if (!carried) {
            if (el.classList.toggle('prop-lit')) on([63,37,34,34],wink,'prop-note');
            piece.hit.setAttribute('aria-pressed',el.classList.contains('prop-lit'));
          } else { glow([-33,24,166,80]); put([50,75,49],''); }
          break;
        case 'sofa':
          cover('prop-tap-cushion'); put([50,52,43],toy('star'),'prop-bounce-toy');
          on([0,0,100,100],toy(item),'prop-sofa-arms');
          if (name === 'ball') second = 'rubber';
          break;
        case 'bed':
          if (partner) glow();
          put([47,49,46],toy('teddy bear'),'prop-settle');
          on([13,49,74,25],picture(100,30,'<path d="M2 13Q26 2 50 9T98 8V25Q80 31 52 27T2 28Z" fill="#9b9de3" stroke="#746aab" stroke-width="3"/><path d="M12 15Q37 10 53 14T91 14" fill="none" stroke="#dedcff" stroke-width="4" stroke-linecap="round"/>'),'prop-fold');
          on([68,0,26,26],toy('moon'),'prop-note');
          break;
        case 'teddy bear':
          cover('prop-squeeze'); put([55,74,39],toy('heart')); break;
        case 'tent':
          glow([13,31,42,63]); put([34,69,36],toy('teddy bear'));
          on([0,0,100,100],toy(item),'prop-tent-flap'); break;
        case 'basket':
          put([51,49,49],toy(['apple','yarn','orange'][piece.turn%3]));
          on([0,0,100,100],toy(item),'prop-basket-front'); break;
        case 'television': {
          const display = ['fish','rocket','butterfly'][piece.turn%3];
          on([13,27,56,45],'','prop-channel');
          // The screen stays clipped until the incoming toy is in place.
          put([41,49,44],toy(display),'prop-tv-guest'); break;
        }
        case 'radio':
          cover('prop-squeeze'); music(); if (carried) put([67,72,47],'');
          second = 'tune'; break;
        case 'robot':
          cover('prop-robot-step');
          if (duet) {
            const [rx,ry,rw,rh] = relative(partner.el.getBoundingClientRect());
            show([(rx+rw*.68-x)/w*100,(ry-rh*.2-y)/h*100,32,32],art('music'),'prop-note');
            music();
          } else on([33,-13,34,32],wink,'prop-note');
          if (guest) put([67,69,40],'');
          second = duet ? 'tune' : 'metal'; break;
        case 'train': {
          const cab = dir > 0 ? 93 : 7;
          show([dir > 0 ? -8 : -72,76,180,23],tracks);
          cover(dir > 0 ? '' : 'prop-mirror'); board.classList.add('prop-roll');
          put([cab,40,41],toy('teddy bear'));
          on([cab-27,38,54,56],wagon); on([dir > 0 ? -3 : 75,-8,28,28],toy('cloud'),'prop-note');
          second = 'wood'; break;
        }
        case 'balloon':
          cover(''); board.classList.add('prop-float');
          if (carried) put([49,109,41],''); else on([62,22,35,35],wink,'prop-note');
          break;
        case 'butterfly':
          if (carried) put([52,73,64],'');
          cover('prop-flutter');
          on([80,9,22,22],wink,'prop-note'); break;
        default: // The four living plants.
          cover('prop-sway');
          if (partner) put([57,24,43],'','prop-perch');
          else if (carried) {
            const wet = /water|rain|wash|splash/.test(`${name} ${guest?.item?.effect}`);
            put([item === 'sunflower' ? 75 : 55,wet ? 25 : 81,42],'');
            if (wet) { on([42,8,51,55],droplets,'prop-drip'); second = 'water'; }
            else on([66,4,30,30],wink,'prop-note');
          } else {
            const fallen = {tree:'apple','palm tree':'leaf',sunflower:'butterfly','plant pot':'leaf'}[item];
            on([61,51,37,39],toy(fallen),item === 'sunflower' ? 'prop-perch':'prop-drop');
          }
      }
      piece.turn++;
      const animatedArrival = carried && !document.body.classList.contains('quiet') &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches;
      const impact = () => { if (active()) sounds.material(surfaces[item]); };
      let contact;
      if (animatedArrival) contact = after(impact,390); else impact();
      const cancel = after(() => clearAction?.(),1750);
      const quietCue = second && after(() => {
        if (!active()) return;
        if (second === 'tune') sounds.accent('play');
        else sounds.material(second);
      },animatedArrival ? 530 : 190);
      clearAction = () => {
        cancel?.(); contact?.(); quietCue?.(); scene.remove(); el.classList.remove('prop-performing');
        if (lights) partner.el.classList.remove('prop-lit-pair');
        clearAction = null;
      };
    }
    for (const piece of pieces) {
      const {item,i} = piece;
      piece.turn = 0;
      piece.hit = button(layer,'prop-play',`Play with the placed ${item}`,
        `<span class="prop-token" aria-hidden="true">${toy(item)}</span><span class="prop-glint" aria-hidden="true">${wink}</span>`,() => {
          if (!active() || document.hidden) return;
          const guest = ctx.takeToy();
          const previous = armed;
          const recipient = !guest && previous && pair(previous.item,item);
          arm(null);
          if (recipient) perform(item === recipient ? piece : previous,null,item === recipient ? previous : piece);
          else { perform(piece,guest); if (!guest) arm(piece); }
        });
      piece.hit.dataset.prop = item;
      piece.hit.dataset.propSlot = i;
      piece.el.id = 'room-prop-'+i;
      piece.hit.setAttribute('aria-controls',piece.el.id);
      if (item === 'lamp') piece.hit.setAttribute('aria-pressed','false');
    }

    // Keep the actual furniture at its saved anchor. Put its little play mark directly
    // on the art where possible, or beside it if a toy or an existing control is there.
    function arrange() {
      if (!layer.isConnected) return;
      const w = layer.clientWidth, h = layer.clientHeight;
      const size = Math.max(44,Math.min(48,h*.098));
      const occupied = [...screen.querySelectorAll('button:not(.prop-play)')].flatMap(el => {
        // Reserve the actors' home spots, not their animated positions. Otherwise
        // peekaboo displaces the hidden marker and it jumps on the very next tap.
        const box = el.matches('.hero,.sidekick') ? [el.offsetLeft,el.offsetTop,el.offsetWidth,el.offsetHeight] :
          relative(el.getBoundingClientRect());
        return box[2] && box[3] && getComputedStyle(el).visibility === 'visible' ? [box] : [];
      });
      const gap = 2, edge = size/2+gap;
      const overlap = (x,y,[bx,by,bw,bh]) => Math.max(0,Math.min(x+edge,bx+bw)-Math.max(x-edge,bx))*
        Math.max(0,Math.min(y+edge,by+bh)-Math.max(y-edge,by));
      const point = (x,y) => ({x,y,penalty:occupied.reduce((sum,box) => sum+100*overlap(x,y,box),0)});
      const grid = [], step = size/4;
      for (let y=edge; y<=h-edge; y+=step) for (let x=edge; x<=w-edge; x+=step) grid.push(point(x,y));
      const anchors = pieces.map(({el,hit}) => {
        const [x,y,sw,sh] = relative(el.getBoundingClientRect());
        const ax = x+sw/2, ay = y+sh*.45;
        const choices = [...grid];
        function add(cx,cy) {
          if (cx >= edge && cx <= w-edge && cy >= edge && cy <= h-edge) choices.push(point(cx,cy));
        }
        add(ax,ay);
        // Edge-aligned candidates can fit into gaps that a sampled grid misses.
        for (const [x,y,bw,bh] of occupied) {
          add(ax,y-edge); add(ax,y+bh+edge); add(x-edge,ay); add(x+bw+edge,ay);
        }
        if (!choices.length) choices.push(point(ax,ay));
        return {hit,ax,ay,sw,choices:choices.map(({x,y,penalty}) => ({x,y,score:penalty+Math.hypot(x-ax,(y-ay)*1.12)}))
          .sort((a,b)=>a.score-b.score)};
      });
      const nearest = anchors.slice().sort((a,b)=>a.choices[0].score-b.choices[0].score);
      // Try each piece first, so a less constrained piece doesn't claim the only nearby
      // gap for its neighbor. Prefer a few short offsets over one long detour.
      let best = Infinity, placements = [];
      for (const first of nearest) {
        const placed = [];
        let score = 0;
        for (const a of [first,...nearest.filter(other => other !== first)]) {
          const found = a.choices.find(q => placed.every(p => Math.abs(p.x-q.x) >= size+gap || Math.abs(p.y-q.y) >= size+gap));
          const q = found || a.choices[0];
          score += (q.score + (found ? 0 : 10000))**2;
          placed.push({...q,...a});
        }
        if (score < best) { best = score; placements = placed; }
      }
      for (const {hit,ax,ay,sw,x,y} of placements) {
        hit.style.left = x+'px'; hit.style.top = y+'px'; hit.style.width = hit.style.height = size+'px';
        hit.classList.toggle('prop-near',Math.hypot(ax-x,ay-y) < Math.max(13,sw*.26));
      }
    }
    let frame = 0;
    function schedule() { if (!frame) frame = requestAnimationFrame(() => { frame = 0; arrange(); }); }
    // Other room modules (including the trail clue and dock) can mount after scenery.
    // Don't jump to fill a gap when a temporary control leaves, possibly on pointerdown.
    const observer = new MutationObserver(records => {
      if (records.some(r => r.type === 'attributes' ? r.target.matches('button:not(.prop-play):not([hidden])') :
        [...r.addedNodes].some(el => el.nodeType === 1 && el.matches('button:not(.prop-play),nav')))) schedule();
    });
    const resize = () => { clearAction?.(); schedule(); };
    const caption = new ResizeObserver(schedule);
    caption.observe(screen.querySelector('.bubble'));
    observer.observe(screen,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
    window.addEventListener('resize',resize);
    arrange(); schedule();
    cleanup(() => {
      observer.disconnect(); caption.disconnect();
      window.removeEventListener('resize',resize); cancelAnimationFrame(frame);
      screen.removeEventListener('click',outside,true); unarm?.(); clearAction?.();
    });
  }

  const surpriseLengths = {rainbow:7400,meteor:1450,bird:4600,rabbit:5100,fish:6800};
  function ambientSurprises({after,cleanup},p,active) {
    const backdrop = document.getElementById('scene');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let effect, cancel;
    const enabled = () => p.motion && !motion.matches && !document.body.classList.contains('quiet');
    function clear() {
      cancel?.(); cancel = null;
      effect?.removeAttribute('data-arriving');
      effect?.style.removeProperty('--surprise-length');
      effect = null;
    }
    function schedule(first = false) {
      const next = backdrop.querySelector(':scope > svg .scene-surprise');
      if (!next || !enabled()) return;
      const length = surpriseLengths[next.dataset.surprise];
      const delay = first ? 22000 + Math.random()*20000 : 56000 + Math.random()*40000;
      cancel = after(() => {
        if (enabled() && active() && next.isConnected) {
          effect = next;
          next.style.setProperty('--surprise-length',`${length}ms`);
          next.setAttribute('data-arriving','');
          cancel = after(() => { clear(); schedule(); },length);
        } else schedule();
      },delay);
    }
    // Weather can replace the SVG without remounting the room. Never carry over a cue.
    const reset = () => { clear(); schedule(true); };
    const observer = new MutationObserver(reset);
    observer.observe(backdrop,{childList:true});
    motion.addEventListener('change',reset);
    cleanup(() => { observer.disconnect(); motion.removeEventListener('change',reset); clear(); });
    reset();
  }

  // The tap targets sit over the scenery itself; images and effects never take over the room UI.
  window.sceneryPlay = ctx => {
    const {screen,button,after,cleanup,sound,busy} = ctx;
    const p = memory.profile(), room = p.room;
    if (excluded(p)) return;
    const pieces = furnish(screen,p);
    const layer = document.createElement('div'); layer.className = 'scenery-play'; screen.append(layer);
    const flip = room === 'bedroom' && !!p.bedroom?.flip;
    const active = () => layer.isConnected && !busy?.() && memory.profile() === p && p.room === room && !excluded(p);
    ambientSurprises(ctx,p,active);
    const place = (el,box) => position(el,box,flip);
    const fx = (box,html,kind = '') => {
      const el = document.createElement('span'); el.className = 'scenery-effect '+kind;
      el.setAttribute('aria-hidden','true'); el.innerHTML = html; place(el,box); layer.append(el); return el;
    };
    function touch(box,label,fn,html = '') {
      const el = button(layer,'scenery-touch',label,html,ev => { if (active()) fn(el,ev); });
      place(el,box); return el;
    }
    const hint = `<span class="scenery-wink" aria-hidden="true">${wink}</span>`;
    function moment(box,html,kind,ms = 1250) {
      const el = fx(box,html,kind); after(() => el.remove(),ms); return el;
    }
    cleanup(() => layer.remove());

    function curtain(x,y,s) {
      let cloth;
      const handle = touch([x-142*s,y+(flip ? 53 : 65)*s,82*s,74*s],'Close the curtains',el => {
        if (cloth) { cloth.remove(); cloth = null; }
        else cloth = fx([x-119*s,y+14*s,238*s,190*s],picture(238,190,
          shape('M0 1Q59 -2 119 1Q179 -2 238 1L235 182Q215 195 196 184Q177 196 157 184Q136 194 119 184Q100 194 81 184Q60 196 40 184Q21 195 3 182Z','#f2ac6e')+
          '<path d="M23 5Q27 85 17 183M68 5Q75 87 62 183M109 4Q101 88 109 182M137 4Q146 87 135 182M173 5Q164 93 176 183M215 5Q207 93 221 182" stroke="#ffda99" stroke-width="8" fill="none"/><path d="M119 3V184" stroke="#d88754" stroke-width="3"/><path d="M4 3H234" stroke="#b37a58" stroke-width="5" stroke-linecap="round"/>'), 'scenery-cloth'+(p.weather === 1 ? ' scenery-dim' : ''));
        el.setAttribute('aria-label',cloth ? 'Open the curtains' : 'Close the curtains');
        el.setAttribute('aria-pressed',!!cloth); sound('fabric');
      },hint);
      handle.setAttribute('aria-pressed','false');
    }
    function cupboard(x,y,w,items,i=2) {
      const unit = (w-22)/3, left = x+7+i*(unit+4);
      let opened, next = 0, gift;
      const door = touch([left,Math.min(y+9,226),unit,55],'Open the cupboard',el => {
        if (!opened) {
          gift = items[next++%items.length];
          opened = fx([left,y+12,unit,82],picture(80,82,
            '<rect x="1" y="1" width="78" height="80" rx="6" fill="#92563d" stroke="#c88356" stroke-width="3"/><path d="M4 73H75L78 80H2Z" fill="#dfab74"/><path d="M4 2Q16 4 25 12L23 73Q15 79 3 78Z" fill="#ffdba1" stroke="#af704c" stroke-width="2"/><circle cx="18" cy="40" r="3" fill="#bf7f53"/>')+
            `<span class="scenery-cupboard-gift">${toy(gift)}</span>`,'scenery-cupboard');
          el.setAttribute('aria-label',`Take the ${gift} from the cupboard`); sound('wood');
        } else {
          opened.remove(); opened = null;
          moment([left-6,y-67,unit+12,84],toy(gift),'scenery-lift');
          el.setAttribute('aria-label','Open the cupboard'); sound('bell');
        }
        el.setAttribute('aria-expanded',!!opened);
      },hint);
      door.classList.add('scenery-door');
      door.setAttribute('aria-expanded','false');
    }
    function tree(box,landing,items) {
      let fruit, i = 0, label;
      const catchIt = touch(landing,'Catch it',() => {
        fruit?.remove(); fruit = null; catchIt.hidden = true;
        moment(landing,wink,'scenery-lift'); sound('bell');
      });
      catchIt.hidden = true;
      touch(box,'Shake the tree',() => {
        fruit?.remove(); label = items[i++%items.length];
        fruit = fx(landing,toy(label),'scenery-fall');
        catchIt.setAttribute('aria-label',`Catch the ${label}`); catchIt.hidden = false;
        moment(box,picture(100,100,'<g fill="#e6f4b5" stroke="#648e58" stroke-width="1.5"><path d="M18 30q-7-20 15-23 4 20-15 23Z"/><path d="M86 65q-22 1-20-20 19 0 20 20Z"/><path d="M44 93q-12-16 3-24 14 13-3 24Z"/></g>'),'scenery-leaves');
        sound('leaves');
      },hint);
    }
    function water(box,creatures) {
      let swimmer, bubbles, i = 0;
      touch(box,'Splash in the water', (el,ev) => {
        const b = el.getBoundingClientRect();
        const rel = ev.detail ? Math.max(.2,Math.min(.8,(ev.clientX-b.left)/b.width)) : .5;
        const x = box[0]+box[2]*rel;
        bubbles?.remove(); swimmer?.remove();
        bubbles = moment([x-64,box[1]+box[3]*.20,128,box[3]*.72],picture(120,48,
          '<g fill="none" stroke="#fffcef" stroke-width="3"><ellipse cx="60" cy="32" rx="57" ry="13"/><ellipse cx="60" cy="32" rx="38" ry="8"/><circle cx="37" cy="11" r="4"/><circle cx="65" cy="6" r="4"/><circle cx="80" cy="18" r="3"/></g>'),'scenery-ripples',900);
        if (creatures.length) swimmer = moment([x-39,box[1]-46,78,78],toy(creatures[i++%creatures.length]),'scenery-lift',1500);
        sound('water');
      },hint);
    }
    function faucet() {
      let pour, fruit, i = 0;
      touch([812,173,91,69],'Turn on the kitchen tap',el => {
        if (pour) {
          pour.remove(); fruit?.remove(); pour = null;
        } else {
          pour = fx([805,178,59,72],picture(59,72,
            '<path d="M17 1Q17 22 28 45" fill="none" stroke="#79ccde" stroke-width="8" stroke-linecap="round"/><path d="M16 2Q16 25 26 43" fill="none" stroke="#e2fcff" stroke-width="2" stroke-dasharray="5 4"/><ellipse cx="32" cy="51" rx="21" ry="7" fill="#8dc8c4" stroke="#edfffb" stroke-width="2"/>'), 'scenery-stream');
          fruit = fx([814,202,43,43],toy(['apple','strawberry','carrot'][i++%3]),'scenery-bounce');
        }
        el.setAttribute('aria-label',pour ? 'Turn off the kitchen tap' : 'Turn on the kitchen tap');
        el.setAttribute('aria-pressed',!!pour); sound('water');
      },hint).setAttribute('aria-pressed','false');
    }
    function settle(box,label,items) {
      let i = 0, prop;
      touch(box,label,() => {
        prop?.remove();
        prop = moment([box[0]+box[2]*.18,box[1]-34,box[2]*.64,91],toy(items[i++%items.length]),'scenery-bounce',2200);
        sound('boing');
      },hint);
    }
    function build(box,beach) {
      let i = 0, model;
      const phases = ['Make a foundation','Build a tower','Put a flag on top','Build it again'];
      touch(box,phases[0],el => {
        model?.remove();
        if (i === 3) { i = 0; el.setAttribute('aria-label',phases[0]); sound('pop'); return; }
        const pieces = beach ? ['#ffdb95','#f2c37e','#dc9d69'] : ['#9ad8c8','#fabb80','#e98987'];
        const base = `<ellipse cx="80" cy="98" rx="75" ry="10" fill="#9d6d49" opacity=".24"/><rect x="13" y="73" width="134" height="25" rx="7" fill="${pieces[0]}" stroke="#af7758" stroke-width="3"/>`;
        const wall = `<path d="M26 75V46H41V55H57V46H71V73M91 73V44H105V53H122V44H135V75Z" fill="${pieces[1]}" stroke="#af7758" stroke-width="3" stroke-linejoin="round"/>`;
        const top = `<path d="M52 73V37H64V46H74V37H86V46H97V37H108V73Z" fill="${pieces[2]}" stroke="#af7758" stroke-width="3" stroke-linejoin="round"/><path d="M81 37V6L110 16L81 26" fill="#ffdf83" stroke="#a06450" stroke-width="3"/>`;
        model = fx(box,picture(160,110,base+(i>0 ? wall : '')+(i>1 ? top : '')),'scenery-built');
        i++; el.setAttribute('aria-label',phases[i]); sound(i === 3 ? 'bell' : 'wood');
      },hint);
    }

    switch (room) {
      case 'bedroom': curtain(305,23,1); cupboard(727,209,259,['teddy bear','star','moon']); break;
      case 'kitchen':
        curtain(303,20,.84); cupboard(689,212,355,['apple','cookie','bread']);
        faucet(); break;
      case 'bathroom':
        curtain(761,20,.86); water([70,216,173,70],['duck','bubbles']);
        cupboard(746,219,242,['soap','bubbles'],1); break;
      case 'lounge':
        curtain(734,18,1.07); settle([118,210,131,69],'Bounce the sofa cushions',['teddy bear','yarn','ball']);
        cupboard(718,235,264,['yarn','book','teddy bear'],0); break;
      case 'playroom':
        cupboard(780,228,201,['robot','train','balloon']);
        build([146,274,157,107],false); break;
      case 'hospital': cupboard(688,219,298,['teddy bear','star'],1); break;
      case 'bakery':
        curtain(297,19,.82); settle([182,221,132,72],'Peek at the bakery shelf',['bread','cookie','cake']); break;
      case 'music': {
        let key = 0, tune;
        touch([44,217,243,70],'Play the piano',(el,ev) => {
          const b = el.getBoundingClientRect();
          const index = ev.detail ? Math.max(0,Math.min(6,Math.floor((ev.clientX-b.left)/b.width*7))) : key++%7;
          tune?.remove(); tune = moment([34+index*34,143,68,72],art('music'),'scenery-lift');
          sounds.note(7+index,.32);
        },hint); break;
      }
      case 'farm': tree([842,111,145,92],[847,209,87,69],['apple','orange']); break;
      case 'garden': tree([82,99,128,87],[48,202,84,67],['apple','butterfly','leaf']); break;
      case 'forest':
        tree([79,105,132,94],[50,199,87,74],['owl','squirrel','leaf']);
        water([167,288,166,71],['fish','frog']); break;
      case 'mountains': water([173,289,165,79],['fish','frog']); break;
      case 'beach':
        water([96,207,170,69],['fish','shell']); build([130,276,155,108],true); break;
      case 'ocean': water([738,211,129,88],['fish','jellyfish','shell']); break;
      case 'park':
        tree([81,100,134,90],[54,194,86,70],['leaf','butterfly']);
        settle([850,210,94,65],'Push the swing',['teddy bear','ball']); break;
      case 'market': settle([91,154,126,75],'Peek at the fruit stand',['apple','strawberry','orange']); break;
      case 'station': settle([198,157,72,66],'Wave at the train window',['teddy bear','star']); break;
      case 'zoo': tree([90,102,98,94],[43,208,88,71],['butterfly','owl','leaf']); break;
      case 'dreams': settle([155,297,142,77],'Pat the clouds',['moon','star','cloud']); break;
      case 'space': settle([128,142,139,93],'Knock on the planet',['star','moon','rocket']); break;
    }
    if (pieces.length) furniturePlay(ctx,layer,pieces,active);
  };
})();
