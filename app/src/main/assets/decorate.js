(() => {
  // Four easy-to-hit controls, with the same actions directly on the furniture.
  const palettes = {
    wall: [['Mint green','#afe3d3'],['Peach','#ffd6bb'],['Lilac','#d4cdf5'],['Sky blue','#bae6ff']],
    quilt: [['Red','#ef7275'],['Blue','#75a7ec'],['Yellow','#ffcb5c'],['Purple','#a07bce']],
    rug: [['Green','#67cabb'],['Pink','#f982a4'],['Purple','#a59aed'],['Orange','#f3ad5a']]
  };
  const labels = {wall:'walls', quilt:'blanket', rug:'rug', flip:'move the bed'};
  function play(ctx) {
    const p = memory.profile();
    const style = p.bedroom ??= {wall:0, quilt:0, rug:0, flip:false};
    const root = ctx.root;
    root.classList.add('decorator');
    root.innerHTML = '<div class="preview"></div><div class="decor-controls"></div>';
    const preview = root.firstChild, controls = root.lastChild;
    function paint() {
      preview.innerHTML = scenery('bedroom',false,'sun',style);
      root.classList.toggle('reversed',style.flip);
      for (const key of Object.keys(palettes)) {
        const color = palettes[key][style[key]][1];
        const button = controls.querySelector('.'+key);
        button.style.setProperty('--fabric',color);
        button.setAttribute('aria-label',`Change ${labels[key]}`);
      }
    }
    function change(key) {
      if (key === 'flip') {
        style.flip = !style.flip;
        ctx.say(`The bed is on the ${style.flip ? 'right' : 'left'}.`);
        ctx.sound('boing');
      } else {
        style[key] = (style[key]+1) % palettes[key].length;
        const [color] = palettes[key][style[key]];
        ctx.say(`${color} ${labels[key]}!`);
        ctx.learn(color,'seen');
        ctx.note(3+style[key]);
      }
      paint(); memory.save();
    }
    function control(key, action, html) {
      const el = document.createElement('button');
      el.className = key;
      el.setAttribute('aria-label',labels[key] || 'All done');
      el.innerHTML = html;
      el.onclick = action;
      controls.append(el);
    }
    const shape = d=>`<svg viewBox="0 0 100 100" fill="var(--fabric)" stroke="#754638" stroke-width="5" stroke-linejoin="round">${d}</svg>`;
    control('wall',()=>change('wall'),shape('<rect x="8" y="12" width="74" height="35" rx="11"/><path d="M83 30H92V56H46V73" fill="none"/><rect x="35" y="62" width="22" height="32" rx="6" fill="#f8c37c"/>'));
    control('quilt',()=>change('quilt'),shape('<rect x="7" y="20" width="86" height="63" rx="8" fill="#e7b977"/><rect x="16" y="24" width="29" height="18" rx="9" fill="#fff9ec"/><rect x="10" y="36" width="80" height="40" rx="10"/><path d="M20 46H80M20 65H80" stroke="#fff7dc" stroke-dasharray="6 6"/>'));
    control('rug',()=>change('rug'),shape('<ellipse cx="50" cy="50" rx="46" ry="31"/><ellipse cx="50" cy="50" rx="35" ry="21" stroke="#fff7e3" stroke-dasharray="6 4"/>'));
    control('flip',()=>change('flip'),shape('<path d="M6 50L32 23V40H68V23L94 50L68 77V60H32V77Z" fill="#73d5bd"/>'));
    control('done',()=>ctx.finish('My very own cozy room!'),'✓');
    for (const key of Object.keys(palettes)) {
      const target = document.createElement('button');
      target.className = 'fabric '+key;
      target.setAttribute('aria-label',labels[key]);
      target.onclick = ()=>change(key);
      root.append(target);
    }
    paint(); ctx.say('Tap the bed, the rug or the walls!');
  }
  window.decorateGame = {name:'My bedroom',icon:'🛏️',play};
})();
