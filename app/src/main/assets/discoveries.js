// Mini puppet scenes use the same recognizable toy silhouettes as the rooms.
(() => {
  // Each row follows the six pairs authored in world.js. A leading - puts the second item behind.
  const directions = {
    bedroom:  'read bounce catch sky tuck wake',
    kitchen:  '-mix top -top -drop mix top',
    bathroom: 'wash -drop -wash -brush -drop sky',
    lounge:   'watch dance sing glow weave flash',
    playroom: '-ride -sky dance -brush sky -drop',
    garden:   'rain buzz -rain -buzz sky -peek',
    farm:     'eat peek duet tow -drop duet',
    forest:   'climb -eat shade -peek -peek trail',
    beach:    '-top -wash -climb shade -top -trail',
    ocean:    'hug -peek -peek -bounce top eat',
    mountains:'-rain nose -ride -tuck tuck glide',
    market:   'drop -drop duet top -drop duet',
    hospital: 'beat -patch patch -brush glow -ride',
    bakery:   'top -top top patch rain top',
    park:     'catch slide ride sky duet splash',
    station:  '-ride -tuck tuck -ride -ride glide',
    zoo:      'duet -ride duet duet dance eat',
    dreams:   '-bounce glow -ride -crown buzz -tuck',
    space:    'ride orbit -bounce sky -peek glow',
    music:    'dance sing beat duet dance sky'
  };
  const controls = {};
  for (const [id, row] of Object.entries(directions)) {
    const pairs = discoveries.filter(d=>d.place===id);
    row.split(' ').forEach((direction,i)=>{
      const {a,b} = pairs[i];
      controls[`${a}/${b}`] = direction;
    });
  }
  function illustration(d) {
    const direction = controls[`${d.a}/${d.b}`];
    const [a,b] = direction.startsWith('-') ? [d.b,d.a] : [d.a,d.b];
    return `<span class="puppets ${direction.replace('-','')}" aria-hidden="true"><i>${toyArt(a)}</i><i>${toyArt(b)}</i></span>`;
  }
  function cards(profile) {
    const allowed = d=>d && !profile.places.includes(d.place);
    // Empty books still have one interactive example. All pairs remain available in room play.
    const played = profile.combinations.map(i=>discoveries[i]).filter(allowed).reverse();
    const list = played.length ? played : [discoveries.find(d=>d.place===profile.room)];
    return list.map(d=>({
      name: `${d.a} & ${d.b}`, icon:illustration(d),
      play(ctx) {
        const stage = ctx.root;
        stage.classList.add('puppet-show');
        const scene = document.createElement('button');
        scene.setAttribute('aria-label','Play the discovery');
        const again = ()=>{
          scene.innerHTML = illustration(d);
          ctx.say(d.line);
          ctx.sound(d.mood==='love'?'hug':'bell');
        };
        scene.onclick = again;
        stage.append(scene);
        again();
      }
    }));
  }
  window.discoveryBook = {illustration,cards};
})();
