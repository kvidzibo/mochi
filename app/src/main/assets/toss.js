(() => {
  'use strict';

  function floorSpot(bounds, controls, x, y, radius) {
    let nearest, distance = Infinity;
    // Sample the floor above the dock. Leave room for the whole ball, not just its centre.
    for (let row = 64; row <= 80; row += 2) {
      const cy = bounds.top + bounds.height*row/100;
      for (let col = 1; col < 24; col++) {
        const cx = bounds.left + bounds.width*col/24;
        if (cx-radius < bounds.left || cx+radius > bounds.right ||
            cy-radius < bounds.top || cy+radius > bounds.bottom ||
            controls.some(b => cx+radius > b.left && cx-radius < b.right &&
              cy+radius > b.top && cy-radius < b.bottom)) continue;
        const d = Math.hypot(cx-x,cy-y);
        if (d < distance) { nearest = [cx,cy]; distance = d; }
      }
    }
    return nearest;
  }

  function cubic(a,b,c,d,t) {
    const u = 1-t;
    return a*u**3 + 3*b*u*u*t + 3*c*u*t*t + d*t**3;
  }

  // The draggable picture becomes the ball; its original toy button never moves.
  window.ballToss = (screen, cleanup, toss) => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    // The drag hands us only the release point. Sample its last few milliseconds
    // in capture phase, before the toy's pointerup handler starts the toss.
    const tracking = new AbortController();
    const capture = {capture:true,signal:tracking.signal};
    let cancel, pointer, samples = [];
    screen.addEventListener('pointerdown',e => {
      samples = [];
      pointer = e.target.closest('.toy[data-item="ball"]') ? e.pointerId : null;
      sample(e);
    },capture);
    function sample(e) {
      if (pointer !== e.pointerId) return;
      samples.push({x:e.clientX,y:e.clientY,time:e.timeStamp});
      while (e.timeStamp-samples[0].time > 100) samples.shift();
      if (e.type === 'pointerup') pointer = null;
    }
    screen.addEventListener('pointermove',sample,capture);
    screen.addEventListener('pointerup',sample,capture);
    screen.addEventListener('pointercancel',() => { pointer = null; samples = []; },capture);
    cleanup(() => { tracking.abort(); cancel?.(); });
    return (ball, x, y) => {
      if (cancel || document.body.classList.contains('quiet') || motion.matches) return false;
      const bounds = screen.getBoundingClientRect();
      const controls = [...screen.querySelectorAll('button,[role="button"],nav')]
        .map(el => el.getBoundingClientRect()).filter(b => b.width && b.height);
      const size = Math.min(bounds.height*.20,bounds.width*.15);
      const radius = size*.26 + 2;
      const land = (x,y) => floorSpot(bounds,controls,x,y,radius);
      const landing = land(x,bounds.top+bounds.height*.73);
      if (!landing) return false;

      const listeners = new AbortController();
      let animation, shadowAnimation, shadow;
      const stop = () => {
        if (cancel !== stop) return;
        listeners.abort();
        animation?.cancel();
        shadowAnimation?.cancel();
        shadow?.remove();
        ball.remove();
        cancel = null;
      };
      cancel = stop;
      const accepted = toss(...landing,(targetX,targetY,ms) => {
        if (cancel !== stop) return;
        const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
        const first = samples[0], last = samples[samples.length-1];
        const dt = first ? Math.max(24,last.time-first.time) : 1;
        const vx = first ? clamp((x-first.x)/dt,-2,2) : 0;
        const vy = first ? clamp((y-first.y)/dt,-2,2) : 0;
        samples = [];
        const h = bounds.height, steps = 50, hit = 34, touch = hit/steps;
        const [bx,by] = land(x+(targetX-x)*touch+vx*h*.055,targetY) || landing;
        // Join the horizontal cubics with the same velocity at impact. Brake
        // there if obstacle avoidance requires turning back towards the paw.
        const incoming = (bx-x)/touch, outgoing = (targetX-bx)/(1-touch);
        const drift = incoming*outgoing > 0 ? Math.sign(incoming)*Math.min(Math.abs(incoming),Math.abs(outgoing)) : 0;
        const lead = clamp(x+(bx-x)/3+vx*h*.09,bounds.left+radius,bounds.right-radius);
        const direction = Math.sign(vx+.4*(targetX-x)/h) || 1;
        const spin = direction*(170+Math.min(310,Math.abs(vx)*100+Math.abs(targetX-x)/size*50));
        // Limit the parabola itself near the ceiling rather than clipping its apex.
        const minY = bounds.top+size*.54, launchY = Math.max(y,minY);
        const ceiling = (Math.sqrt(launchY-minY)+Math.sqrt(by-bounds.top-size*.26))**2;
        const lift = Math.min(ceiling,h*(.52-vy*.14+Math.abs(vx)*.055));
        const rebound = Math.max(h*.12,lift*((1-touch)/touch)**2,Math.abs(targetY-by)+h*.045);
        const frames = [], shadows = [];
        for (let i = 0; i <= steps; i++) {
          const bouncing = i > hit, offset = i/steps;
          const t = bouncing ? (i-hit)/(steps-hit) : i/hit, u = 1-t;
          const px = bouncing ? cubic(bx,bx+drift*(1-touch)/3,targetX,targetX,t)
            : cubic(x,lead,bx-drift*touch/3,bx,t);
          const py = bouncing ? by*u+targetY*t-rebound*t*u : launchY*u+by*t-lift*t*u;
          const scale = .37+.71*(1-offset)**1.4;
          // Compress along the floor normal, not the rotating artwork's axes.
          const squash = .18*Math.max(0,1-Math.abs(i-hit)/2);
          const angle = spin*offset*(1.35-.35*offset);
          const opacity = Math.min(1,(1-offset)*16);
          const r = size*.46*scale;
          const shift = cy => `translate(${px-x}px,${cy-y}px) translate(-50%,-50%)`;
          frames.push({offset,opacity,
            transform:`${shift(py+r*squash)} scale(${scale*(1+squash*.45)},${scale*(1-squash)}) rotate(${angle}deg)`});

          const floor = by+(bouncing ? Math.max(0,targetY-by)*t : Math.max(0,y-by)*u);
          const height = clamp((floor-py)/size,0,1);
          shadows.push({offset,opacity:opacity*(.32-.25*height),
            transform:`${shift(floor+r)} scale(${scale*(1+.55*height)})`});
        }
        shadow = document.createElement('span');
        shadow.className = 'toss-shadow';
        shadow.setAttribute('aria-hidden','true');
        shadow.style.cssText = `position:absolute;pointer-events:none;width:${size}px;height:${size*.22}px;
          left:${x-bounds.left}px;top:${y-bounds.top}px;background:radial-gradient(ellipse closest-side,#69391f,transparent)`;
        ball.classList.add('toss-ball');
        ball.style.left = `${x-bounds.left}px`;
        ball.style.top = `${y-bounds.top}px`;
        ball.style.transformOrigin = 'center';
        ball.style.zIndex = '1';
        screen.append(shadow,ball);
        const timing = {duration:ms,fill:'forwards'};
        shadowAnimation = shadow.animate(shadows,timing);
        animation = ball.animate(frames,timing);
        animation.onfinish = animation.oncancel = shadowAnimation.oncancel = stop;
      });
      if (!accepted) { stop(); return false; }
      const options = {signal:listeners.signal};
      screen.addEventListener('pointerdown',stop,{...options,capture:true});
      screen.addEventListener('click',e => { if (!e.detail) stop(); },{...options,capture:true});
      window.addEventListener('resize',stop,options);
      window.addEventListener('blur',stop,options);
      document.addEventListener('visibilitychange',stop,options);
      motion.addEventListener('change',stop,options);
      return true;
    };
  };
})();
