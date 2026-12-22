// Free play with real toy physics: build, splash and drive. One unit is 1% of the screen height; y points down.
(() => {
  const FLOOR = 79, GRAVITY = 170, STEP = 1/180, LIMIT = 24, INK = '#714438';
  const colors = ['#f27569','#ffc658','#5fc6b4','#6fb4e8','#b796df'];
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const box = (w, h) => [[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]];

  // ---- Rigid bodies: circles and convex polygons, solved with warm-started impulses. ----
  function body(shape, x, y, a = 0, density = 0) {
    const b = {x, y, a, vx:0, vy:0, w:0, im:0, ii:0, friction:.65, bounce:.05};
    if (typeof shape === 'number') {
      b.r = b.reach = shape;
      b.m = density*Math.PI*shape*shape;
      if (density) { b.im = 1/b.m; b.ii = 2/(b.m*shape*shape); }
    } else {
      b.local = shape;
      b.reach = Math.max(...shape.map(p => Math.hypot(...p)));
      const area = shape.reduce((s,p,i) => { const q = shape[(i+1)%shape.length]; return s+(p[0]*q[1]-p[1]*q[0])/2; }, 0);
      const spread = shape.reduce((s,p) => s+p[0]*p[0]+p[1]*p[1], 0)/shape.length/3;
      b.m = density*area;
      if (density) { b.im = 1/b.m; b.ii = 1/(b.m*spread); }
    }
    return place(b);
  }
  function place(b) {
    if (!b.local) return b;
    const c = Math.cos(b.a), s = Math.sin(b.a);
    b.v = b.local.map(([x,y]) => [b.x+x*c-y*s, b.y+x*s+y*c]);
    b.n = b.v.map((p,i) => {
      const q = b.v[(i+1)%b.v.length], dx = q[0]-p[0], dy = q[1]-p[1], l = Math.hypot(dx,dy);
      return [dy/l,-dx/l];
    });
    return b;
  }
  // Static shape from absolute corners, listed clockwise on screen.
  function fixed(points) {
    const x = points.reduce((s,p) => s+p[0],0)/points.length, y = points.reduce((s,p) => s+p[1],0)/points.length;
    return body(points.map(p => [p[0]-x,p[1]-y]), x, y);
  }
  function separation(a, b) {
    let best = -Infinity, edge = 0;
    a.n.forEach((n,i) => {
      const p = a.v[i], d = Math.min(...b.v.map(v => n[0]*(v[0]-p[0])+n[1]*(v[1]-p[1])));
      if (d > best) { best = d; edge = i; }
    });
    return [best,edge];
  }
  // Contacts are {x, y, depth, nx, ny}; the normal points from a to b.
  function touch(a, b) {
    if (a.im && b.im && Math.hypot(a.x-b.x,a.y-b.y) > a.reach+b.reach) return [];
    if (a.r && b.r) {
      const dx = b.x-a.x, dy = b.y-a.y, d = Math.hypot(dx,dy) || .01;
      return d < a.r+b.r ? [{nx:dx/d, ny:dy/d, x:a.x+dx/d*a.r, y:a.y+dy/d*a.r, depth:a.r+b.r-d}] : [];
    }
    if (a.r) return touch(b,a).map(c => ({...c, nx:-c.nx, ny:-c.ny}));
    if (b.r) {
      let best = -Infinity, i = 0;
      a.n.forEach((n,k) => { const d = n[0]*(b.x-a.v[k][0])+n[1]*(b.y-a.v[k][1]); if (d > best) { best = d; i = k; } });
      if (best > b.r) return [];
      let [nx,ny] = a.n[i];
      const p = a.v[i], q = a.v[(i+1)%a.v.length], ex = q[0]-p[0], ey = q[1]-p[1];
      const t = ((b.x-p[0])*ex+(b.y-p[1])*ey)/(ex*ex+ey*ey);
      if (best > 0 && (t < 0 || t > 1)) {
        const c = t < 0 ? p : q, d = Math.hypot(b.x-c[0],b.y-c[1]);
        if (d > b.r) return [];
        nx = (b.x-c[0])/d; ny = (b.y-c[1])/d; best = d;
      }
      return [{nx, ny, x:b.x-nx*b.r, y:b.y-ny*b.r, depth:b.r-best}];
    }
    const [da,ea] = separation(a,b); if (da > 0) return [];
    const [db,eb] = separation(b,a); if (db > 0) return [];
    const flip = db > da+.05, r = flip ? b : a, o = flip ? a : b, e = flip ? eb : ea;
    const n = r.n[e], p = r.v[e], q = r.v[(e+1)%r.v.length];
    let k = 0, low = Infinity;
    o.n.forEach((m,i) => { const d = m[0]*n[0]+m[1]*n[1]; if (d < low) { low = d; k = i; } });
    const l = Math.hypot(q[0]-p[0],q[1]-p[1]), tx = (q[0]-p[0])/l, ty = (q[1]-p[1])/l;
    const s = o.v[k], f = o.v[(k+1)%o.v.length], along = v => (v[0]-p[0])*tx+(v[1]-p[1])*ty;
    const s0 = along(s), s1 = along(f);
    return [s0,s1].map(at => {
      const u = clamp(at,0,l), m = Math.abs(s1-s0) < 1e-6 ? 0 : (u-s0)/(s1-s0);
      if (m < -1e-6 || m > 1+1e-6) return null;
      const x = s[0]+(f[0]-s[0])*m, y = s[1]+(f[1]-s[1])*m;
      const depth = -(n[0]*(x-p[0])+n[1]*(y-p[1]));
      return depth < 0 ? null : {x, y, depth, nx:flip ? -n[0] : n[0], ny:flip ? -n[1] : n[1]};
    }).filter(Boolean);
  }
  function push(c, jx, jy) {
    const {a,b} = c;
    a.vx -= jx*a.im; a.vy -= jy*a.im; a.w -= (c.ax*jy-c.ay*jx)*a.ii;
    b.vx += jx*b.im; b.vy += jy*b.im; b.w += (c.bx*jy-c.by*jx)*b.ii;
  }
  function solve(moving, statics, old, hit) {
    const contacts = [], next = new Map();
    const pair = (a,b,key) => touch(a,b).forEach((c,i) => {
      Object.assign(c, {a, b, key:`${key}:${i}`, ax:c.x-a.x, ay:c.y-a.y, bx:c.x-b.x, by:c.y-b.y});
      const mass = (x,y) => a.im+b.im+(c.ax*y-c.ay*x)**2*a.ii+(c.bx*y-c.by*x)**2*b.ii;
      c.mn = 1/mass(c.nx,c.ny); c.mt = 1/mass(-c.ny,c.nx);
      const speed = (b.vx-b.w*c.by-a.vx+a.w*c.ay)*c.nx+(b.vy+b.w*c.bx-a.vy-a.w*c.ax)*c.ny;
      // Wheels roll: a vehicle grips nothing through its underside.
      const under = (v,s) => v.wheels && (c.nx*-Math.sin(v.a)+c.ny*Math.cos(v.a))*s > .7;
      const ua = under(a,1), ub = under(b,-1);
      if (ua) a.ground = true;
      if (ub) b.ground = true;
      c.mu = ua || ub ? 0 : Math.sqrt(a.friction*b.friction);
      c.target = Math.min(12, Math.max(0,c.depth-.12)*18);
      if (speed < -22) c.target = Math.max(c.target, -speed*Math.max(a.bounce,b.bounce));
      const was = old.get(c.key); c.pn = was?.pn || 0; c.pt = was?.pt || 0;
      if (!was && speed < -42) hit(a,b,-speed);
      contacts.push(c); next.set(c.key,c);
    });
    moving.forEach((b,i) => {
      statics.forEach((s,k) => pair(s,b,`s${k}-${b.id}`));
      for (let k=0; k<i; k++) pair(moving[k],b,`${moving[k].id}-${b.id}`);
    });
    for (const c of contacts) push(c, c.nx*c.pn-c.ny*c.pt, c.ny*c.pn+c.nx*c.pt);
    for (let pass=0; pass<10; pass++) for (const c of contacts) {
      const {a,b} = c;
      let vx = b.vx-b.w*c.by-a.vx+a.w*c.ay, vy = b.vy+b.w*c.bx-a.vy-a.w*c.ax;
      const pt = clamp(c.pt-(vy*c.nx-vx*c.ny)*c.mt, -c.mu*c.pn, c.mu*c.pn), dt = pt-c.pt;
      c.pt = pt; push(c, -c.ny*dt, c.nx*dt);
      vx = b.vx-b.w*c.by-a.vx+a.w*c.ay; vy = b.vy+b.w*c.bx-a.vy-a.w*c.ax;
      const pn = Math.max(0, c.pn+(c.target-vx*c.nx-vy*c.ny)*c.mn), dn = pn-c.pn;
      c.pn = pn; push(c, c.nx*dn, c.ny*dn);
    }
    return next;
  }

  // ---- Toys ----
  const rect = (x,y,w,h,r,fill,sw=.8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
  const path = (d,fill,sw=.8,stroke=INK) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const disc = (x,y,r,fill,sw=.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
  const shine = d => path(d,'none',.9,'#ffffff99');
  const wheel = x => `<g transform="translate(${x} 4.6)"><g class="pg-wheel">${disc(0,0,2.9,'#4a5560')}${disc(0,0,1.2,'#fff3d0',.5)}<path d="M0-2.4V2.4" stroke="#fff3d0" stroke-width=".5"/></g></g>`;
  const face = (x,y) => `<g fill="${INK}"><circle cx="${x-1.8}" cy="${y}" r=".6"/><circle cx="${x+1.8}" cy="${y}" r=".6"/></g>${path(`M${x-1} ${y+1}Q${x} ${y+2.1} ${x+1} ${y+1}`,'none',.5)}`;
  const kinds = {
    cube: {label:'Block', shape:box(12,12), art:c => rect(-5.6,-5.6,11.2,11.2,1.6,c)+shine('M-3.6-3.7H2')+face(0,-.3)},
    pillar: {label:'Tall block', shape:box(8,20), art:c => rect(-3.6,-9.6,7.2,19.2,1.4,c)+shine('M-1.6-7.4V4')},
    plank: {label:'Bridge plank', shape:box(36,5), density:.7, art:() => rect(-17.6,-2.1,35.2,4.2,1.2,'#e6ae6c')+path('M-13-.4H-3M2 .7H13','none',.5,'#b97843')},
    roof: {label:'Roof', shape:[[0,-7.4],[12,3.7],[-12,3.7]], art:c => path('M0-6.7L11 3.3H-11Z',c)+disc(0,-.4,1.9,'#fff3d0',.6)},
    fort: {label:'Castle block', shape:box(15,15), art:c => path('M-7.1 7.1V-7.1H-3.6V-4.4H-1.8V-7.1H1.8V-4.4H3.6V-7.1H7.1V7.1Z',c)+path('M-2.6 7.1V2.4A2.6 2.6 0 0 1 2.6 2.4V7.1Z',INK)},
    ball: {label:'Bouncy ball', shape:6, density:.35, bounce:.78, friction:.7, throws:true, sound:'boing',
      art:c => disc(0,0,5.6,'#fff8e6')+path('M0-5.6A5.6 5.6 0 0 1 5.6 0Q2 1 0 0Q1-2 0-5.6ZM0 5.6A5.6 5.6 0 0 1-5.6 0Q-2-1 0 0Q-1 2 0 5.6Z',c,.6)+disc(0,0,1.3,'#ffc658',.5)},
    duck: {label:'Rubber duck', shape:6, density:.3, friction:.5, bounce:.4, upright:true, sound:'duck', art:() => toy('duck',15)},
    boat: {label:'Little boat', shape:[[-11,-1],[11,-1],[7,6],[-7,6]], density:.35, upright:true, sound:'bell',
      art:c => path('M0-1V-14','none',1)+path('M1-13.5L9-3H1Z','#fff8e6')+path('M-1-11L-7-3H-1Z','#ffc658')+path('M-11-1H11L7 5.8H-7Z',c)+shine('M-7 1.4H4')},
    stone: {label:'Heavy stone', shape:5, density:2.6, sound:'bassDrum', art:() => path('M-4.8 1Q-5-4.4 0-4.7Q5-4.4 4.8 1Q4.4 4.7 0 4.7Q-4.6 4.6-4.8 1Z','#a9b4bd')+shine('M-2.5-2.4Q-1-3.3 1-3')},
    bucket: {label:'Pouring bucket', shape:[[-6,-6],[6,-6],[5,6],[-5,6]], density:.6, upright:true, pours:true,
      art:() => path('M-5.5-5Q0-14 5.5-5','none',.9)+path('M-6-5.6H6L4.8 5.6H-4.8Z','#ffc658')+`<path class="pg-fill" d="M-5-3H5L4.1 4.6H-4.1Z" fill="#5bbde8"/>`},
    car: {label:'Zoomy car', shape:[[-6,-7],[6,-7],[10,0],[10,7.5],[-10,7.5],[-10,0]], wheels:true, density:1.2, sound:'pop',
      art:c => path('M-6-6.6H4L7.4-.6H9.6V4.6H-9.6V-.6Z',c)+path('M-4.6-4.9H-.6V-1H-6.4ZM1-4.9H3.2L5.2-1H1Z','#d5f3fb',.5)+disc(9,1.6,.8,'#fff3a8',.4)+wheel(-5.4)+wheel(5.4)},
    bus: {label:'Big bus', shape:box(28,16).map(([x,y]) => [x,y-.5]), wheels:true, density:1.2, sound:'bassDrum',
      art:c => rect(-13.5,-8,27,12.8,2.4,c)+[-11,-5.4,.2].map(x => rect(x,-5.6,4.4,4.6,1,'#d5f3fb',.5)).join('')+rect(6.6,-5.6,5,6,1,'#d5f3fb',.5)+shine('M-11 1.6H4')+wheel(-7.6)+wheel(7.6)}
  };
  function toy(name, size) {
    return window.toyArt(name).replace('<svg ',`<svg x="${-size/2}" y="${-size/2}" width="${size}" height="${size}" `);
  }
  const icon = (art, view='-10 -10 20 20') => `<svg aria-hidden="true" viewBox="${view}" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;
  const kindIcon = (k,i) => { const s = kinds[k].shape, r = typeof s === 'number' ? s+2 : Math.max(...s.map(p => Math.hypot(...p)))+1; return icon(kinds[k].art(colors[i%5]),`${-r} ${-r} ${2*r} ${2*r}`); };
  // Starter toys as [kind, x from centre, y, angle, colour, direction] - the same shape as a saved build.
  const modes = {
    blocks: {label:'Build and tumble', line:'Build a tower, then roll the ball!', icon:'fort', tray:['cube','pillar','plank','roof','fort','ball'],
      start:[['pillar',4,69,0,2],['pillar',30,69,0,3],['plank',17,56.5,0,0],['cube',17,48,0,0],['ball',-40,73,0,3]]},
    water: {label:'Splash and pour', line:'What floats? What sinks?', icon:'boat', tray:['duck','boat','ball','stone','cube','bucket'],
      start:[['duck',-8,40,0,1],['boat',30,45,0,0],['bucket',-999,73,0,1]]},
    road: {label:'Zoom and crash', line:'Tap a car. Zoom!', icon:'car', tray:['car','bus','cube','pillar','plank','ball'],
      start:[['car',-34,71.5,0,0,1],['cube',44,73,0,1],['cube',44,61,0,2],['cube',44,49,0,4]]}
  };
  const art = {
    turn: path('M6-2A6.5 6.5 0 1 0 5.6 3.6','none',2.2,'#2e957f')+path('M7.6-7.4V-1H1.4Z','#2e957f',.6,'#2e957f'),
    away: path('M-8-1H8L6 8H-6Z','#83d8c4',1.2)+path('M0-9V-3M-3-5L0-2L3-5','none',1.8,'#f27569'),
    tidy: path('M6-9L0 0','none',2,'#b97843')+path('M-3-2L4 3L-1 9L-9 4Z','#ffc658',1.1)+path('M-5 1.6L-7 4M-1.6 4.4L-3.6 6.6','none',.8),
    undo: path('M-6-3H2A5 5 0 0 1 2 7H-3','none',2.4,'#2e957f')+path('M-3-8L-8-3L-3 2','none',2.4,'#2e957f'),
    bubbles: `<g fill="#c9f1fb" stroke="#4f9fc4">${[[-3,3,5],[4,-4,4],[5,5,2.2]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>${shine('M-5 1Q-4-.6-2.6-.6')}`
  };

  function play(ctx) {
    const profile = memory.profile();
    const old = profile.playground;
    const data = profile.playground = {mode:Object.hasOwn(modes,old?.mode) ? old.mode : 'blocks', level:clamp(Number(old?.level ?? .65) || 0,0,1), scenes:{...old?.scenes}};
    const calm = !profile.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;
    ctx.root.classList.add('playground');
    ctx.root.innerHTML = `<svg class="pg-back" aria-hidden="true"></svg><div class="pg-mochi" aria-hidden="true"></div>
      <svg class="pg-world" role="group" aria-label="Play space" stroke-linecap="round" stroke-linejoin="round"><g class="pg-props"></g><g class="pg-bodies"></g><g class="pg-front"></g><g class="pg-bits"></g></svg>
      <div class="pg-side pg-modes"></div><div class="pg-side pg-tools"></div><div class="pg-tray"></div>`;
    const $ = s => ctx.root.querySelector(s);
    const [back,mochi,world,props,layer,front,bits,modeBar,tools,tray] = ['back','mochi','world','props','bodies','front','bits','modes','tools','tray'].map(n => $(`.pg-${n}`));
    let half, left, right, tank, bodies = [], statics = [], drops = [], cache = new Map(), serial = 0;
    let selected = null, undo = null, frame = 0, last = 0, debt = 0, still = 0, clock = 0, knock = 0, best = null;
    let faucet = false, plug = false, spin = 0, wheelAngle = 0, warned = false;
    const holds = new Map();

    function button(parent, label, html, act) {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label',label); b.innerHTML = html; b.onclick = act;
      parent.append(b); return b;
    }
    const surface = () => 77-data.level*29;
    const inTank = x => data.mode === 'water' && x > tank[0] && x < tank[1];

    // ---- Saving ----
    const snapshot = () => bodies.map(b => [b.kind, +(b.x).toFixed(2), +(b.y).toFixed(2), +(b.a%(Math.PI*2)).toFixed(3), b.color, b.dir]);
    function keep() {
      data.scenes[data.mode] = snapshot();
      if (!memory.save() && !warned) { warned = true; ctx.say('I can’t keep this right now, but we can still play!'); }
    }
    function load(list) {
      select(null); holds.clear(); cache = new Map(); layer.replaceChildren(); bodies = [];
      for (const t of (Array.isArray(list) ? list : []).slice(0,LIMIT))
        if (Array.isArray(t) && Object.hasOwn(kinds,t[0]) && t.slice(1,4).every(Number.isFinite)) add(...t);
      draw(); wake();
    }

    // ---- Toys ----
    function add(kind, x, y, a = 0, color = serial, dir = 1) {
      if (x === -999) x = left+30; // Starter bucket: beside the tank at any screen width.
      const k = kinds[kind], b = body(k.shape, clamp(x,left+7,right-7), clamp(y,-30,FLOOR-2), a, k.density || .5);
      color = Math.abs(Math.trunc(color) || 0)%5;
      Object.assign(b, {kind, color, dir:dir < 0 ? -1 : 1, id:++serial, density:k.density || .5, friction:k.friction ?? .65, bounce:k.bounce ?? .05,
        wheels:k.wheels, upright:k.upright, full:1, drive:0, stuck:0, pour:0, roll:0});
      const g = b.el = document.createElementNS('http://www.w3.org/2000/svg','g');
      g.setAttribute('class','pg-body'); g.setAttribute('role','button'); g.setAttribute('tabindex','0');
      g.setAttribute('aria-label',`${k.label} ${bodies.filter(o => o.kind === kind).length+1}`);
      g.innerHTML = `<circle class="pg-halo" r="${b.reach+2}"/><circle r="${Math.max(7,b.reach*.7)}" fill="transparent"/><g class="pg-art">${k.art(colors[color])}</g>`;
      b.skin = g.lastElementChild; b.spokes = g.querySelectorAll('.pg-wheel'); b.water = g.querySelector('.pg-fill');
      // Screen readers and switches click without a pointer; real touches are handled below.
      g.addEventListener('click', e => { if (!e.detail) tap(b); });
      g.addEventListener('keydown', e => {
        const go = {ArrowLeft:[-35,-25], ArrowRight:[35,-25], ArrowUp:[0,-85]}[e.key];
        if (go) { b.vx += go[0]; b.vy += go[1]; wake(); }
        else if (e.key === 'Enter' || e.key === ' ') tap(b);
        else return;
        e.preventDefault();
      });
      layer.append(g); bodies.push(b); return b;
    }
    function room() {
      if (bodies.length < LIMIT) return true;
      ctx.say('So many toys! Put one away first.'); ctx.sound('bell'); return false;
    }
    function lift(b, x, y) {
      const blocked = () => bodies.some(o => o !== b && touch(place(b),o).length) || statics.some(s => touch(s,place(b)).length);
      Object.assign(b, {x:clamp(x,left+b.reach,right-b.reach), y:Math.min(y,FLOOR-3), vx:0, vy:0, w:0});
      for (let i=0; i<70 && blocked(); i++) b.y -= 2;
      wake();
    }
    function spawn(kind) {
      if (!room()) return;
      undo = null;
      const x = kind === 'bucket' ? left+30 : data.mode === 'water' ? (tank[0]+tank[1])/2+Math.random()*30-15 : (Math.random()-.5)*(right-left)*.5;
      const b = add(kind,x,30); lift(b,x,30); select(b); ctx.sound('pop');
    }
    function select(b) {
      selected?.el.classList.remove('pg-on');
      selected = b;
      b?.el.classList.add('pg-on');
      refresh();
    }
    function refresh() {
      const [turn,away,tidy] = tools.children;
      if (!tidy) return;
      turn.disabled = !selected; away.disabled = !selected;
      tidy.disabled = !bodies.length && !undo;
      if (tidy.dataset.undo !== String(!!undo)) {
        tidy.dataset.undo = !!undo;
        tidy.innerHTML = icon(undo ? art.undo : art.tidy); tidy.setAttribute('aria-label',undo ? 'Bring toys back' : 'Tidy up');
      }
    }
    function remove(b) {
      b.el.remove(); bodies = bodies.filter(o => o !== b);
      holds.forEach((h,id) => { if (h.b === b) holds.delete(id); });
      if (selected === b) select(null);
      ctx.sound('pop'); wake(); keep();
    }
    function tap(b) {
      const k = kinds[b.kind]; select(b); wake();
      if (k.sound) ctx.sound(k.sound);
      if (k.wheels) { b.drive = 2.2; b.stuck = 0; }
      else if (k.throws) { b.vy = -95; b.vx += (Math.random()-.5)*30; }
      else if (k.pours) { b.pour = 1.5; ctx.sound('water'); }
      else if (b.kind === 'duck' || b.kind === 'boat') { b.vy -= 35; b.vx += b.x > (left+right)/2 ? -18 : 18; }
      else ctx.note(5+b.color);
    }
    // Tap a toy, then a place: balls fly there, cars drive there, everything else is set down there.
    function send(x, y) {
      const b = selected, k = kinds[b.kind];
      if (k.wheels) { b.dir = x < b.x ? -1 : 1; tap(b); }
      else if (k.throws) {
        const t = .55+Math.hypot(x-b.x,y-b.y)/320;
        b.vx = (x-b.x)/t; b.vy = (y-b.y)/t-GRAVITY*t/2; ctx.sound('pop'); wake();
      } else {
        lift(b,x,y); if (!k.pours) b.a = Math.round(b.a/(Math.PI/2))*Math.PI/2;
        ctx.sound('pop'); if (!k.pours) select(null);
      }
    }

    // ---- Water and bubbles ----
    function bit(cls, x, y, r, more) {
      if (drops.length > 90) return null;
      const el = document.createElementNS('http://www.w3.org/2000/svg','circle');
      el.setAttribute('class',cls); el.setAttribute('r',r); bits.append(el);
      const d = {el, x, y, r, vx:0, vy:0, life:9, ...more}; drops.push(d); wake(); return d;
    }
    function splash(x, power) {
      for (let i=0; i<(calm ? 2 : 6); i++) bit('pg-drop',x,surface()-1,.7+Math.random()*.5,{vx:(Math.random()-.5)*50, vy:-20-power*.4*Math.random()});
    }
    function blow() {
      ctx.sound('water');
      const x = (tank[0]+tank[1])/2;
      for (let i=0; i<6; i++) {
        const d = bit('pg-bubble',x+(i-2.5)*9,surface()-4-Math.random()*8,3+Math.random()*3,{bubble:true, vy:-6-Math.random()*5, sway:Math.random()*6});
        if (!d) return;
        d.el.setAttribute('role','button'); d.el.setAttribute('aria-label','Bubble');
        const pop = e => { e.stopPropagation(); if (!d.dead) { d.dead = true; ctx.note(7+i); } };
        d.el.addEventListener('pointerdown',pop); d.el.addEventListener('click',pop);
      }
    }
    function flow(dt) {
      const water = data.mode === 'water';
      if (faucet && (clock%.05) < dt) bit('pg-drop',tank[1]-12+Math.random()*2-1,36,1.1,{vy:30, fill:.007});
      if (faucet && data.level >= 1) prop('faucet',false);
      if (plug) { data.level = Math.max(0,data.level-dt*.14); if (!data.level) prop('plug',false); }
      for (const d of drops) {
        d.life -= dt;
        if (d.bubble) { d.x += calm ? 0 : Math.sin(clock*2+d.sway)*dt*6; if (d.y < 22) d.dead = true; }
        else {
          d.vy += GRAVITY*dt;
          if (water && Math.hypot(d.x-tank[0]+16,d.y-56) < 10) { spin = clamp(spin+(d.x-tank[0]+16 < 0 ? -.35 : .35),-9,9); d.vy *= .6; d.vx += spin*.6; }
          if (inTank(d.x) && d.y > surface() && d.vy > 0) { d.dead = true; if (d.fill) data.level = Math.min(1,data.level+d.fill); }
          if (d.y > FLOOR) d.dead = true;
        }
        d.x += d.vx*dt; d.y += d.vy*dt;
        if (d.dead || d.life < 0) { d.dead = true; d.el.remove(); }
      }
      drops = drops.filter(d => !d.dead);
      spin *= 1-dt*.7; if (Math.abs(spin) < .05) spin = 0;
      wheelAngle += spin*dt;
    }
    function pouring(b, dt) {
      const high = b.y < (inTank(b.x) ? surface()-8 : FLOOR-14);
      const over = b.held && high && (inTank(b.x) || (tank && Math.abs(b.x-tank[0]+24) < 9));
      const active = b.full > 0 && (over || b.pour > 0);
      b.pour = Math.max(0,b.pour-dt);
      b.tilt = active ? 1.9 : 0;
      if (active && Math.sin(b.a) > .75 && (clock%.045) < dt) {
        b.full = Math.max(0,b.full-.04);
        bit('pg-drop',b.x+Math.cos(b.a)*-3+7,b.y+2,1.2,{vx:8, vy:10, fill:.008});
      }
      if (inTank(b.x) && b.y > surface()-1 && b.full < 1 && data.level > .05) { b.full = Math.min(1,b.full+dt*2.5); data.level = Math.max(0,data.level-dt*.5); }
      else if (faucet && Math.abs(b.x-tank[1]+12) < 6 && b.y < surface()) b.full = Math.min(1,b.full+dt);
    }
    function float(b, dt) {
      const top = surface(), points = b.r ? [[b.x,b.y]] : b.v;
      const wet = inTank(b.x) && b.y+b.reach > top;
      if (wet && !b.wet && b.vy > 25) { splash(b.x,b.vy); ctx.sound('water'); }
      b.wet = wet; if (!wet) return;
      const drag = Math.min(1,dt*2.6);
      for (const p of points) {
        const f = clamp(b.r ? (b.y+b.r-top)/(2*b.r) : (p[1]-top)/5+.5,0,1)/points.length;
        const up = -GRAVITY*dt*f/b.density;
        b.vy += up; b.w += (p[0]-b.x)*up*b.m*b.ii;
        b.vx -= b.vx*f*drag; b.vy -= b.vy*f*drag*1.6; b.w -= b.w*f*drag*1.6;
      }
    }

    // ---- The loop sleeps whenever everything is at rest. ----
    function step(dt) {
      clock += dt;
      for (const b of bodies) {
        const h = b.held;
        if (kinds[b.kind].pours) pouring(b,dt);
        if (h) {
          const dx = (h.x-b.x)*16, dy = (h.y-b.y)*16, k = Math.min(1,230/(Math.hypot(dx,dy) || 1));
          b.vx = dx*k; b.vy = dy*k;
        } else b.vy += GRAVITY*dt;
        if (data.mode === 'water') float(b,dt);
        if (b.pour && !h) b.vy = (b.y > 45 ? -30 : 0);
        const quarter = Math.PI/2, aim = b.tilt || (b.upright || b.wheels ? 0 : Math.round(b.a/quarter)*quarter);
        if ((h && !b.r) || b.tilt || (b.upright && (h || b.wet || b.r || b.water))) b.w += (Math.atan2(Math.sin(aim-b.a),Math.cos(aim-b.a))*12-b.w)*Math.min(1,dt*20);
        if (b.wheels) {
          const c = Math.cos(b.a), s = Math.sin(b.a), v = b.vx*c+b.vy*s;
          b.roll += v*dt/2.9*b.dir;
          if (b.ground && !h) {
            const add = b.drive > 0 ? (b.dir*100-v)*Math.min(1,dt*5) : -v*Math.min(1,dt*1.3);
            b.vx += add*c; b.vy += add*s;
          }
          b.stuck = b.drive > 0 && Math.abs(v) < 4 ? b.stuck+dt : 0;
          if (b.stuck > .35) { b.dir *= -1; b.stuck = 0; }
          b.drive = Math.max(0,b.drive-dt); b.ground = false;
        } else if (b.r) b.w *= 1-dt*.5;
      }
      cache = solve(bodies,statics,cache,(a,b,speed) => {
        if (clock-knock < .12) return;
        knock = clock; ctx.sound([a,b].some(o => o.kind === 'ball') ? 'boing' : speed > 80 ? 'bassDrum' : 'drum');
      });
      for (const b of bodies) {
        const v = Math.hypot(b.vx,b.vy); if (v > 260) { b.vx *= 260/v; b.vy *= 260/v; }
        b.w = clamp(b.w,-25,25);
        b.x = clamp(b.x+b.vx*dt,left,right); b.y = clamp(b.y+b.vy*dt,-60,FLOOR); b.a += b.w*dt; place(b);
      }
      flow(dt);
    }
    function wake() { still = 0; if (!frame) { last = 0; frame = requestAnimationFrame(tick); } }
    function tick(now) {
      if (!ctx.root.isConnected) return;
      debt = Math.min(.05,debt+(last ? (now-last)/1000 : STEP)); const dt = last ? (now-last)/1000 : 0; last = now;
      while (debt >= STEP) { step(STEP); debt -= STEP; }
      draw();
      const busy = drops.length || holds.size || faucet || plug || spin || bodies.some(b => b.drive || b.pour || Math.hypot(b.vx,b.vy) > 2.2 || Math.abs(b.w) > .12);
      still = busy ? 0 : still+dt;
      if (still < .6) { frame = requestAnimationFrame(tick); return; }
      frame = 0;
      for (const b of bodies) b.vx = b.vy = b.w = 0;
      keep(); admire();
    }
    function admire() {
      if (data.mode === 'water') return;
      const tall = FLOOR-Math.min(FLOOR,...bodies.filter(b => !b.wheels).map(b => b.r ? b.y-b.r : Math.min(...b.v.map(p => p[1]))));
      if (tall > Math.max(42,best+6) && best !== null) { ctx.sound('yay'); ctx.say('Wow! What a tall tower!'); cheer(); }
      best = tall;
    }
    function cheer() {
      mochi.innerHTML = window.pet('proud',profile.outfit);
      ctx.after(() => { mochi.innerHTML = window.pet('happy',profile.outfit); },2600);
    }
    function draw() {
      for (const b of bodies) {
        b.el.setAttribute('transform',`translate(${b.x.toFixed(2)} ${b.y.toFixed(2)})`);
        b.skin.setAttribute('transform',`rotate(${(b.a*180/Math.PI).toFixed(2)})scale(${b.dir} 1)`);
        b.spokes.forEach(w => w.setAttribute('transform',`rotate(${(b.roll*57.3).toFixed(1)})`));
        if (b.water) b.water.style.opacity = b.full;
      }
      for (const d of drops) { d.el.setAttribute('cx',d.x.toFixed(1)); d.el.setAttribute('cy',d.y.toFixed(1)); }
      if (data.mode !== 'water') return;
      const y = surface(), w = $('.pg-water');
      w.setAttribute('y',y); w.setAttribute('height',FLOOR-1-y);
      $('.pg-shine').setAttribute('transform',`translate(0 ${y})`);
      $('.pg-mill').setAttribute('transform',`translate(${tank[0]-16} 56)rotate(${wheelAngle*57.3})`);
    }

    // ---- Scenery ----
    function prop(name, on) {
      if (name === 'faucet') faucet = on && data.level < 1; else plug = on && data.level > 0;
      const el = $(`.pg-${name}`);
      el.classList.toggle('pg-open',name === 'faucet' ? faucet : plug);
      el.setAttribute('aria-pressed',name === 'faucet' ? faucet : plug);
      if (on) { ctx.sound('water'); wake(); }
    }
    function backdrop() {
      const m = data.mode, hill = (y,c,o) => path(`M${-half} ${y}Q${-half*.5} ${y-22+o} 0 ${y-4}T${half} ${y-8}V100H${-half}Z`,c,0,'none');
      const sky = {blocks:['#a8e2f2','#fff3cf'],water:['#8fd8f0','#e2f8ee'],road:['#b5dcf7','#ffe9d2']}[m], id = `pg-sky-${m}`;
      const ground = m === 'road' ? '#8b98a5' : m === 'water' ? '#f6dca4' : '#a5dc94';
      back.innerHTML = `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset=".8" stop-color="${sky[1]}"/></linearGradient></defs>
        <rect x="${-half}" width="${2*half}" height="100" fill="url(#${id})"/><circle cx="${half*.25}" cy="29" r="8" fill="#ffd968"/><circle cx="${half*.25}" cy="29" r="11" fill="#ffe99a66"/>
        ${[[-.55,30,1],[.1,27,.7],[.8,40,.8]].map(([x,y,s]) => `<path transform="translate(${half*x} ${y})scale(${s})" d="M-12 4A5 5 0 0 1-9-4A7 7 0 0 1 4-6A6 6 0 0 1 12 4Z" fill="#fffdf6d9"/>`).join('')}
        ${hill(64,'#b9e5b0',0)}${hill(72,'#97d49a',9)}
        ${[-.88,-.66,.42,.9].map((x,i) => `<g transform="translate(${half*x} ${67+i%2*3})"><path d="M0 9V-2" stroke="#a96f48" stroke-width="2.4"/><circle cy="-6" r="7.5" fill="#6fbf86"/><circle cx="-2" cy="-8.5" r="3" fill="#8ed39c"/></g>`).join('')}
        <rect x="${-half}" y="${FLOOR}" width="${2*half}" height="22" fill="${ground}"/><path d="M${-half} ${FLOOR}H${half}" stroke="${m === 'road' ? '#66737f' : '#fff8'}" stroke-width="1.4"/>
        ${m === 'road' ? `<path d="M${-half} 82H${half}" stroke="#fff6cf" stroke-width=".9" stroke-dasharray="6 5"/>` : ''}`;
    }
    function scenery() {
      const wall = x => fixed([[x-10,-80],[x+10,-80],[x+10,120],[x-10,120]]);
      statics = [fixed([[-400,FLOOR],[400,FLOOR],[400,FLOOR+40],[-400,FLOOR+40]]),wall(left-10),wall(right+10)];
      props.innerHTML = front.innerHTML = '';
      if (data.mode === 'road') {
        const shapes = [[[left,58],[left+34,FLOOR],[left,FLOOR]],[[0,72],[12,72],[28,FLOOR],[-16,FLOOR]]];
        shapes.forEach(s => statics.push(fixed(s)));
        props.innerHTML = shapes.map(s => path(`M${s.map(p => p.join(' ')).join('L')}Z`,'#f2b36f',1)).join('')+path(`M${left+2} 61L${left+29} 77.6M2 74H10`,'none',1,'#fff3d0');
      }
      if (data.mode === 'water') {
        tank = [left+54,right-6];
        const [a,z] = tank;
        for (const x of [a-3,z]) statics.push(fixed([[x,44],[x+3,44],[x+3,FLOOR],[x,FLOOR]]));
        props.innerHTML = `<path d="M${a-16} 56L${a-24} ${FLOOR}M${a-16} 56L${a-8} ${FLOOR}" stroke="#b97843" stroke-width="2.4"/><g class="pg-mill">${[0,60,120,180,240,300].map((r,i) => `<g transform="rotate(${r})">${rect(-2,-10.5,4,9,1.4,colors[i%5],.7)}</g>`).join('')}${disc(0,0,2.8,'#fff3d0')}</g>
          <rect x="${a}" y="44" width="${z-a}" height="${FLOOR-44}" fill="#e9fbff80"/>
          <g class="pg-prop pg-faucet" role="button" tabindex="0" aria-label="Water tap">${path(`M${z+4} 27H${z-14}V35H${z-10}V32H${z+4}Z`,'#b9c6d0')}${disc(z-5,23.6,3.4,'#f27569')}<rect x="${z-19}" y="18" width="24" height="18" fill="transparent"/></g>`;
        front.innerHTML = `<rect class="pg-water" x="${a}" width="${z-a}"/><path class="pg-shine" d="M${a+1} .6H${z-1}"/>
          ${[a-3,z].map(x => rect(x,43,3,FLOOR-42,1.2,'#e4f8ffcc',.6)).join('')}${rect(a-3,FLOOR-2,z-a+6,3,1.2,'#7fc7e6',.6)}
          <g class="pg-prop pg-plug" role="button" tabindex="0" aria-label="Pull the plug">${path(`M${a+7} ${FLOOR-2}V${FLOOR-7}`,'none',1)}${disc(a+7,FLOOR-8.6,2.4,'#fff3d0')}${rect(a+3.6,FLOOR-3.4,6.8,3,1,'#f27569',.7)}<rect x="${a+1}" y="${FLOOR-14}" width="13" height="15" fill="transparent"/></g>`;
        for (const name of ['faucet','plug']) {
          const flip = () => prop(name,!(name === 'faucet' ? faucet : plug)), el = $(`.pg-${name}`);
          el.addEventListener('click',flip);
          el.addEventListener('keydown',e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
        }
      }
      const seat = {blocks:-31, water:left+11, road:14}[data.mode];
      mochi.style.left = `${(half+seat)/half*50}%`;
      backdrop();
    }
    function measure() {
      const r = ctx.root.getBoundingClientRect(), u = 100/(r.height || 1);
      half = r.width*u/2 || 89;
      left = (modeBar.getBoundingClientRect().right-r.left)*u-half+2;
      right = (tools.getBoundingClientRect().left-r.left)*u-half-2;
      for (const s of [back,world]) s.setAttribute('viewBox',`${-half} 0 ${2*half} 100`);
    }
    function open(mode, speak = true) {
      data.mode = mode; undo = null; faucet = plug = false; spin = 0; best = null;
      drops.forEach(d => d.el.remove()); drops = [];
      [...modeBar.children].forEach((b,i) => b.setAttribute('aria-pressed',Object.keys(modes)[i] === mode));
      const m = modes[mode];
      tray.replaceChildren();
      m.tray.forEach((k,i) => dispenser(k,button(tray,`Add ${kinds[k].label.toLowerCase()}`,kindIcon(k,i),() => spawn(k))));
      if (mode === 'water') button(tray,'Blow bubbles',icon(art.bubbles),blow);
      measure(); scenery(); load(data.scenes[mode] || m.start);
      if (speak) ctx.say(m.line);
    }

    // ---- Touch: several hands can hold several toys at once. ----
    const point = e => { const r = world.getBoundingClientRect(), u = 100/r.height; return {x:(e.clientX-r.left)*u-half, y:(e.clientY-r.top)*u}; };
    function grab(e, b, p) {
      const h = {b, dx:b.x-p.x, dy:b.y-p.y, x:b.x, y:b.y, sx:p.x, sy:p.y, moved:false};
      holds.set(e.pointerId,h); return h;
    }
    function drag(e) {
      const h = holds.get(e.pointerId); if (!h) return;
      const p = point(e);
      if (!h.moved && Math.hypot(p.x-h.sx,p.y-h.sy) < 3) return;
      if (!h.moved) { h.moved = true; undo = null; if (h.b) { select(h.b); h.b.held = h; h.b.drive = h.b.pour = 0; } }
      if (h.b) { h.x = clamp(p.x+h.dx,left+4,right-4); h.y = clamp(p.y+h.dy,4,FLOOR-3); wake(); }
    }
    function drop(e) {
      const h = holds.get(e.pointerId); if (!h) return;
      holds.delete(e.pointerId);
      const b = h.b;
      if (b?.held === h) {
        b.held = null;
        const v = Math.hypot(b.vx,b.vy); if (v > 170) { b.vx *= 170/v; b.vy *= 170/v; }
        wake();
      } else if (!h.moved && e.type === 'pointerup') { if (b) tap(b); else if (selected) send(h.sx,h.sy); }
    }
    world.addEventListener('pointerdown', e => {
      if (e.target.closest('.pg-prop')) return;
      const el = e.target.closest('.pg-body'), b = el && bodies.find(o => o.el === el), p = point(e);
      if (b?.held) return;
      world.setPointerCapture(e.pointerId);
      if (b) grab(e,b,p); else holds.set(e.pointerId,{sx:p.x, sy:p.y, moved:false});
    });
    // Drag straight out of the tray, or just tap it.
    function dispenser(kind, el) {
      let from = null, used = false;
      el.addEventListener('pointerdown', e => { from = point(e); used = false; el.setPointerCapture(e.pointerId); });
      el.addEventListener('pointermove', e => {
        if (holds.has(e.pointerId)) return drag(e);
        if (!from || used) return;
        const p = point(e); if (Math.hypot(p.x-from.x,p.y-from.y) < 5) return;
        used = true; if (!room()) return;
        undo = null;
        const b = add(kind,p.x,Math.min(p.y,FLOOR-10)); lift(b,p.x,Math.min(p.y,FLOOR-10));
        const h = grab(e,b,{x:b.x, y:b.y}); h.moved = true; b.held = h; select(b); ctx.sound('pop');
      });
      const end = e => { from = null; drop(e); };
      el.addEventListener('pointerup',end); el.addEventListener('pointercancel',end);
      el.addEventListener('click', e => { if (used) { used = false; e.stopImmediatePropagation(); } },true);
    }
    world.addEventListener('pointermove',drag);
    world.addEventListener('pointerup',drop);
    world.addEventListener('pointercancel',drop);

    for (const [id,m] of Object.entries(modes)) button(modeBar,m.label,kindIcon(m.icon,0),() => { if (id !== data.mode) { keep(); ctx.sound('pop'); open(id); } });
    button(tools,'Turn toy',icon(art.turn),() => {
      const b = selected; if (!b) return;
      if (b.wheels) b.dir *= -1; else { b.a += Math.PI/(b.kind === 'roof' ? 1 : 2); lift(b,b.x,b.y); }
      ctx.sound('pop'); wake();
    });
    button(tools,'Put toy away',icon(art.away),() => { if (selected) { undo = null; remove(selected); refresh(); } });
    button(tools,'Tidy up',icon(art.tidy),() => {
      if (undo) { const was = undo; undo = null; load(was); ctx.sound('yay'); }
      else { const was = snapshot(); load([]); undo = was; ctx.sound('bell'); ctx.say('All tidy! Tap the arrow to bring it back.'); }
      refresh(); keep();
    });
    mochi.innerHTML = window.pet('happy',profile.outfit);
    const resize = () => { if (ctx.root.isConnected) { const was = snapshot(); measure(); scenery(); load(was); } };
    window.addEventListener('resize',resize);
    const hide = () => { if (document.hidden) keep(); };
    document.addEventListener('visibilitychange',hide);
    ctx.cleanup(() => {
      cancelAnimationFrame(frame); frame = 1; // A non-zero frame keeps late callbacks from restarting the loop.
      window.removeEventListener('resize',resize); document.removeEventListener('visibilitychange',hide);
      data.scenes[data.mode] = snapshot(); memory.save();
    });
    open(data.mode);
  }
  window.playgroundGame = {name:'Mochi’s playground', icon:kindIcon('fort',0), play, physics:{body, fixed, touch, solve, place}};
})();
