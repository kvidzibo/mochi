// Small, original toy and navigation illustrations. Everything scales with the room.
(() => {
  const path = (d, fill='none', stroke='#714438', width=3) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const oval = (x,y,r,h,fill,stroke='none',width=3) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const circ = (x,y,r,fill,stroke) => oval(x,y,r,r,fill,stroke);
  const box = (x,y,w,h,r,fill,stroke='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
  const brown = '#79442e', gold = '#ffbf45', berry = '#f87372', ink = '#34515b', cream = '#fff3d6', mint = '#69d5b6';
  const eyes = (x,y) => [x,100-x].map(a=>oval(a,y,3.6,5,'#613728')+circ(a+1,y-2,1.3,'white')).join('');
  const star = path('M44 10Q50-1 56 10L66 30L88 33Q101 35 92 45L76 61L80 83Q82 95 69 89L50 79L31 89Q18 95 20 83L24 61L8 45Q-1 35 12 33L34 30Z','#ffda51','#c97929',3.5)+
    path('M14 40L37 37L47 16','none','#fff49e',5)+path('M25 80L50 69L74 81M77 50L87 40','none','#ffb339',5)+eyes(37,48)+
    oval(29,55,6,3.5,'#f89663')+oval(71,55,6,3.5,'#f89663')+path('M45 55Q50 62 55 55');
  const book = path('M5 23Q28 16 50 27Q72 16 95 23V82Q73 77 50 88Q28 77 5 82Z','#52bfa8',ink,4)+
    path('M10 16Q31 11 50 23Q69 11 90 16V74Q69 69 50 80Q31 69 10 74Z','#fff6ce',ink)+
    path('M50 23V78M60 40Q71 35 82 36M60 49Q71 44 82 45M60 57Q71 53 82 54','none','#c99c68',3)+
    path('M70 12H81V33L75 28L70 33Z',berry,'#a84c41',2)+`<g transform="translate(12 24)scale(.34)">${star}</g>`;
  const art = {
    star, book,
    search: path('M62 61L89 88','none',ink,18)+path('M62 61L89 88','none',berry,10)+
      circ(39,39,32,'#99e3dc',ink)+circ(39,39,26,'#c6f5e6',ink)+path('M22 39Q22 24 38 21','none','white',7)+
      `<g transform="translate(26 25)scale(.31)">${star}</g>`,
    ball: circ(50,50,45,'#fff8df',brown)+path('M49 5Q81 4 93 37Q64 28 44 42Q26 25 49 5Z',berry,'none')+
      path('M6 45Q10 21 37 7Q23 27 36 46Q17 53 20 81Q3 66 6 45',gold,'none')+
      path('M93 42Q102 76 65 92Q78 68 46 49Q56 35 93 42','#55cabb','none')+
      path('M28 89Q15 70 39 51Q68 73 53 94Q39 96 28 89',berry,'none')+
      circ(41,46,11,cream,brown)+circ(50,50,45,'none',brown)+path('M19 32Q25 19 40 15','none','#fffcf1',6),
    'teddy bear': [21,79].map(x=>circ(x,20,15,'#d68a50',brown)+circ(x,20,9,'#ffc99c')).join('')+
      oval(50,67,27,29,'#de9252',brown)+oval(50,74,18,20,'#ffd9a6')+
      [22,78].map(x=>oval(x,62,13,14,'#e6a365',brown)+oval(x,82,15,15,'#e1a15f',brown)+oval(x,84,9,9,'#ffd3a4')).join('')+
      oval(50,34,37,28,'#edac67',brown)+eyes(33,31)+oval(50,43,16,12,'#ffe0b9')+oval(50,39,6,4,brown)+
      path('M50 40V45M44 45Q50 51 56 45','none',brown,2)+path('M49 65Q24 47 33 74Q38 79 49 70Q68 82 68 64Q69 55 49 65Z',berry,brown)+circ(50,67,6,'#ff9992',brown),
    map: path('M7 24L35 12L64 23L93 12V77L65 88L35 77L7 88Z','#ffe79d',ink,5)+
      path('M35 15L64 26V85L35 74Z','#93d7ae','none')+path('M16 70Q31 40 49 62Q62 76 69 47','none','#c98a59',5)+
      path('M75 59Q42 24 62 12Q75 2 88 12Q108 24 75 59',berry,ink,4)+circ(75,24,7,'#fffacd'),
    sound: path('M11 40H27L50 19V82L27 61H11Z',mint,ink,6)+path('M64 35Q79 50 64 65M77 23Q103 50 77 77','none',ink,7),
    back: path('M48 14L12 48L48 84V66Q75 64 89 82Q89 35 48 34Z',mint,ink,5),
    next: path('M36 20L67 50L36 80','none',ink,12),
    lock: path('M30 48V34Q30 8 51 8Q72 8 72 34V48','none',ink,9)+box(16,38,68,53,13,gold,ink)+circ(50,60,8,ink)+path('M50 65V74','none',ink,7),
    games: path('M32 24Q50 28 68 24Q88 19 93 56L96 73Q94 97 75 80L63 67H37L25 80Q6 97 4 73L7 56Q12 19 32 24Z','#a196ed',ink,4)+
      path('M18 47H38M28 37V57','none',ink,8)+circ(65,51,6,gold,ink)+circ(79,40,6,berry,ink)+path('M20 31L30 30','none','#ede3ff',4),
    music: path('M32 72V25L83 11V60H74V32L42 41V73Z',berry,brown,4)+oval(28,76,16,13,berry,brown)+oval(70,61,16,13,berry,brown)+path('M37 29L78 18','none','#ffbeb1',4),
    bag: path('M37 19Q50-3 63 19','none',ink,6)+box(9,50,82,37,10,'#eb7761',brown)+box(16,15,68,78,23,gold,brown)+
      box(24,54,52,33,10,berry,brown)+path('M25 64H75M63 65V72','none',brown,3)+`<g transform="translate(35 21)scale(.30)">${star}</g>`,
    toys: box(6,43,88,43,10,'#68cdbc',ink)+circ(64,30,21,berry,brown)+`<g transform="translate(8 8)scale(.51)">${artlessBall()}</g>`+
      path('M4 41L96 41L88 90H12Z',mint,ink,4)+path('M11 49H89','none','#baf4d2',5)+`<g transform="translate(32 47)scale(.37)">${star}</g>`
  };
  function artlessBall(){return circ(50,50,45,gold,brown)+path('M15 24L78 81','none',cream,16);}
  // Room objects can share a name with a navigation symbol (e.g. a paper map).
  window.art = (name, fallback='') => Object.hasOwn(art,name) ? `<svg aria-hidden="true" viewBox="0 0 100 100" stroke-linecap="round" stroke-linejoin="round">${art[name]}</svg>` : fallback;
  const toys = {...window.homeArt,...window.wildArt,...window.townArt,...window.dreamArt};
  window.toyArt = (name, fallback='') => Object.hasOwn(toys,name)
    ? `<svg aria-hidden="true" viewBox="0 0 100 100" stroke-linecap="round" stroke-linejoin="round">${toys[name]}</svg>`
    : ['ball','star','book','teddy bear'].includes(name) ? window.art(name) : fallback;
})();
