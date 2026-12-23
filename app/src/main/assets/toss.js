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

  // The draggable picture becomes the ball; its original toy button never moves.
  window.ballToss = (screen, cleanup, toss) => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let cancel;
    cleanup(() => cancel?.());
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
      let animation;
      const stop = () => {
        listeners.abort();
        animation?.cancel();
        ball.remove();
        if (cancel === stop) cancel = null;
      };
      cancel = stop;
      const accepted = toss(...landing,(targetX,targetY,ms) => {
        if (cancel !== stop) return;
        // First hit the floor near the line of travel, then hop up to Mochi's paw.
        const [bx,by] = land(x+(targetX-x)*.66,targetY) || landing;
        const frames = [];
        const spin = targetX < x ? -285 : 285;
        const touch = .68;
        function frame(px,py,offset,scale,squash = 1,opacity = 1) {
          const top = Math.max(bounds.top + size*scale/2,py);
          return {
            offset, opacity,
            transform:`translate(${px-x}px,${top-y}px) translate(-50%,-50%) rotate(${spin*offset}deg) scale(${scale},${scale*squash})`
          };
        }
        for (let i = 0; i <= 8; i++) {
          const t = i/8;
          frames.push(frame(x+(bx-x)*t,y+(by-y)*t-bounds.height*.14*4*t*(1-t),
            touch*t,1.08-.56*t,i === 8 ? .82 : 1));
        }
        for (let i = 1; i <= 6; i++) {
          const t = i/6;
          frames.push(frame(bx+(targetX-bx)*t,by+(targetY-by)*t-bounds.height*.043*4*t*(1-t),
            touch+(1-touch)*t,.52-.15*t,1,i === 6 ? 0 : 1));
        }
        ball.classList.add('toss-ball');
        ball.style.left = `${x-bounds.left}px`;
        ball.style.top = `${y-bounds.top}px`;
        ball.style.transformOrigin = 'center';
        ball.style.zIndex = '1';
        screen.append(ball);
        animation = ball.animate(frames,{duration:ms});
        animation.onfinish = stop;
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
