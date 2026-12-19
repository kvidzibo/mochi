// Pocket-sized illustrations for the last five rooms.
(() => {
  'use strict';
  const ink = '#693f38', dark = '#49313a', navy = '#41516b', milk = '#fff9e8', snow = '#fff',
    pink = '#ff90a9', red = '#fc6664', orange = '#ff9943', gold = '#ffca43', lemon = '#fff18c',
    mint = '#61d9b3', leaf = '#99df64', sky = '#95eafa', blue = '#57a8ed', lilac = '#b09afa',
    ice = '#c6dceb', tan = '#d48a54', none = 'none';
  const path = (d,fill,stroke=ink,w=3) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const patch = (d,f) => path(d,f,none);
  const line = (d,s=ink,w=3) => path(d,none,s,w);
  const tube = (d,s,w) => line(d,ink,w+6) + line(d,s,w);
  const oval = (x,y,a,b,f,s=none) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="3"/>`;
  const dot = (x,y,r,f,s) => oval(x,y,r,r,f,s);
  const rect = (x,y,w,h,r,f,s=ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="3"/>`;
  const group = (transform,art) => `<g transform="${transform}">${art}</g>`;
  // Keep the ends of long, tilted silhouettes inside the viewport.
  const tilt = (angle,art,scale=1,x=50,y=50) => group(`translate(${x} ${y}) rotate(${angle}) scale(${scale}) translate(-50 -50)`,art);
  const at = (x,y,k,art) => group(`translate(${x} ${y}) scale(${k})`,art);
  const pair = art => art + group('translate(100 0) scale(-1 1)',art);
  const each = (values,fn) => values.map(fn).join('');
  const glint = (x,y,k=1) => at(x,y,k,path('M0-11Q2-2 9 0Q2 2 0 11Q-2 2-9 0Q-2-2 0-11Z',gold,'#c97932',2));
  const star = (x,y,k=1) => at(x,y,k,path('M-3-20Q0-26 3-20L9-9L21-7Q27-6 22-1L13 8L15 20Q16 25 10 22L0 17L-10 22Q-16 25-15 20L-13 8L-22-1Q-27-6-21-7L-9-9Z',gold)+line('M-15-3L-6-5L-1-14',lemon,4));
  const eye = (x,y,r=4.5) => oval(x,y,r,r*1.22,dark)+dot(x-1,y-2,r*.38,snow);
  const eyes = (x,y) => pair(eye(x,y)+oval(x-5,y+8,6,3,'#ff9387'));
  const smile = (x,y) => at(x,y,1,line('M-6 0Q0 8 6 0'));
  const wheel = (x,y,r=10) => dot(x,y,r,navy,ink)+dot(x,y,r*.52,ice)+dot(x-1,y-1,r*.23,snow);
  const pane = (x,y,w,h) => rect(x,y,w,h,4,sky)+line(`M${x+5} ${y+h-6}l${w-10} ${12-h}`,snow,3);
  const bus = rect(5,19,90,55,12,gold)+line('M9 60H91',red,7)+line('M17 24H81',lemon,4)+
    each([12,32,52],x=>pane(x,31,16,20))+rect(73,31,16,38,4,mint)+pane(73,31,16,20)+
    rect(6,61,9,7,3,milk)+pair(wheel(25,73));
  const pin = path('M50 58Q30 39 30 26A20 20 0 1 1 70 26Q70 39 50 58Z',red)+dot(50,26,9,milk,ink)+line('M36 23Q38 15 46 12','#ffbfa5',4);
  const carStride = each([0,1,2,3,4],i=>rect(31+i*8,54+i%2*7,8,7,0,navy,none));
  const muzzle = oval(50,69,22,14,milk)+oval(50,63,7,5,dark)+line('M50 66V71Q44 78 39 71M50 71Q56 78 61 71',ink,2.5);
  const horse = (mane,coat,lip) => path('M49 22Q80 8 86 39Q98 56 86 68Q98 84 82 92L49 86Z',mane)+
    path('M54 28Q55 12 72 10Q76 25 66 34',coat)+patch('M60 27L68 17L65 30',pink)+
    path('M40 25Q24 21 19 12Q11 33 29 41L13 61Q3 80 23 87Q36 92 51 75L52 89Q66 95 80 85Q71 71 73 51Q76 25 40 25Z',coat)+
    path('M13 61Q30 57 41 82Q22 98 11 78Q7 70 13 61Z',lip)+oval(21,70,3,4,ink)+line('M19 81Q24 83 27 79',ink,2)+
    eye(44,51,5)+oval(48,61,7,3.5,pink)+path('M28 43Q19 25 41 21Q63 18 70 39Q54 39 49 31Q45 42 28 43Z',mane);
  const puff = (width=3) => path('M24 81C-1 79-1 45 22 43C23 11 70 7 74 40C101 40 104 80 77 81Z',milk,ink,width)+
    patch('M8 62Q16 78 35 69Q55 82 67 67Q86 73 93 56Q94 79 75 79H23Q9 77 8 62','#cee4fb');
  const globeShine = line('M18 39Q22 22 39 17',snow,5)+dot(47,15,2.5,snow);
  const visor = oval(50,34,27,19,navy,ink)+patch('M26 35Q28 14 55 17Q72 18 74 31Q47 23 26 35',blue)+line('M32 30Q37 22 48 22',sky,4);
  const peg = pair(dot(40,10,4,gold,ink)+dot(40,21,4,gold,ink));
  const maraca = (body,band) => tube('M50 48V90',tan,10)+oval(50,31,20,26,body,ink)+
    path('M31 22L40 30L50 22L60 30L69 22Q71 30 69 39L60 46L50 38L40 46L31 39Q29 31 31 22Z',band,ink,2)+line('M39 19Q42 13 48 12',milk,4);

  const items = {
    // Station
    train: path('M26 36L21 18H42L38 36Z',navy)+rect(17,12,29,10,4,red)+
      rect(52,17,36,52,4,red)+rect(47,11,46,10,5,gold)+pane(59,28,22,22)+
      rect(14,36,42,30,7,mint)+line('M21 42H50','#b6ffda',4)+rect(11,35,11,31,5,gold)+
      path('M16 62H91V73H24L18 83H5Z',red)+wheel(32,75,12)+wheel(71,72,17)+dot(71,72,10,red)+tube('M32 75L71 72',gold,4),
    ticket: tilt(-18,path('M9 23H91Q95 23 95 27V40A10 10 0 0 0 95 60V73Q95 77 91 77H9Q5 77 5 73V60A10 10 0 0 0 5 40V27Q5 23 9 23Z',red)+
      rect(18,30,43,40,7,milk)+star(39,50,.72)+line('M68 26V32M68 40V46M68 54V60M68 68V74')+line('M78 34V66',lemon,5),.91),
    tracks: each([16,31,51,76],(y,i)=>rect(27-i*7,y,46+i*14,8+i*2,3,tan)+line(`M${31-i*7} ${y+3}h${38+i*14}`,'#ffc482',2))+
      pair(path('M36 7H43L23 94H11Z',ice)+line('M38 12L16 89',snow,2)),
    suitcase: rect(35,6,30,26,7,navy)+rect(41,12,18,14,3,milk)+pair(wheel(26,88,6))+
      rect(11,21,78,64,12,red)+line('M15 69Q15 81 28 81H75Q85 81 85 70','#dc4b55',5)+line('M20 28H78','#ffb29a',4)+
      pair(rect(24,21,10,64,3,gold)+rect(22,45,14,12,3,milk))+tilt(-15,star(48,55,.6))+tilt(22,rect(52,24,17,24,4,mint)+dot(60,30,2,ink)),
    bus,
    'bus stop': rect(45,40,10,50,3,ice)+rect(29,85,42,9,4,navy)+rect(14,6,72,57,12,blue)+rect(20,12,60,45,8,milk,none)+at(21,2,.58,bus),
    taxi: rect(38,15,24,13,5,gold)+path('M9 49L19 44L28 28Q31 24 39 24H64Q71 24 83 45Q95 47 95 59V70Q95 74 89 74H11Q5 74 5 68V56Z',gold)+
      path('M26 45L35 30H48V45ZM55 30H64L75 45H55Z',sky)+line('M33 41L39 34M60 39L63 35',snow)+rect(30,53,42,16,2,milk,none)+carStride+
      rect(6,54,11,9,4,red)+rect(84,53,11,10,4,milk)+pair(wheel(23,73)),
    'traffic light': pair(each([15,42,69],y=>path(`M31 ${y}H14Q16 ${y+16} 31 ${y+20}Z`,navy)))+
      rect(25,5,50,90,12,navy)+each([red,gold,mint],(f,i)=>dot(50,23+i*27,12,f,dark)+oval(46,19+i*27,4,3,milk)),
    map: path('M6 28L35 16L65 27L94 15V78L65 90L35 79L6 91Z',lemon)+patch('M35 18L65 29V88L35 77Z',mint)+
      patch('M8 49Q28 37 44 55T92 45V58Q64 82 41 65T8 62',sky)+line('M35 18V77M65 29V87','#bc985a',2)+
      line('M16 75Q21 56 31 62T55 63Q70 53 70 41',red,4)+dot(16,75,5,milk,ink)+at(30,1,.8,pin),
    compass: dot(50,14,10,gold,ink)+dot(50,14,4,milk,ink)+dot(50,54,41,gold,ink)+dot(50,54,34,milk,ink)+
      each([0,45,90,135,180,225,270,315],a=>group(`rotate(${a} 50 54)`,line('M50 23V28',tan)))+
      group('rotate(32 50 54)',path('M50 23L61 54L50 85L39 54Z',blue)+path('M50 23L61 54H39Z',red)+dot(50,54,5,gold,ink)),

    // Zoo
    elephant: pair(oval(23,45,19,31,'#a9b3ee',ink)+oval(22,46,13,23,'#f7aec3'))+
      oval(50,45,30,33,'#bdcafa',ink)+line('M33 24Q40 17 52 18','#e1ecff',5)+eyes(34,47)+
      pair(path('M31 64Q32 82 43 70',milk))+path('M41 60C38 94 61 102 77 82Q83 73 74 70Q69 68 65 75Q58 81 59 60','#bdcafa')+line('M42 66H50M44 74H51','#7e87c5'),
    giraffe: path('M42 45L34 93Q48 96 66 93L59 45Z',gold)+patch('M40 64Q55 62 51 73Q46 80 38 75M63 79Q49 80 54 93L64 92',tan)+
      pair(tube('M36 26L33 11',gold,6)+dot(33,11,6,tan,ink)+path('M25 31Q16 19 6 24Q8 42 26 42Z',gold)+line('M14 30L21 35',orange,4))+
      oval(50,43,29,26,gold,ink)+patch('M39 21Q46 36 55 20Q46 18 39 21M25 30Q38 28 30 35L24 36M69 29Q58 29 68 36L76 37L72 29',tan)+eyes(35,40)+oval(50,60,24,15,'#ffe3ad',ink)+pair(oval(40,56,3,4,ink))+smile(50,64),
    monkey: pair(dot(20,52,16,tan,ink)+dot(19,52,10,'#ffb794'))+
      path('M17 55Q12 23 43 17L38 9Q53 5 62 19Q87 26 83 55C86 96 14 96 17 55Z','#b96d42')+
      path('M50 37C33 20 16 45 28 57C13 84 87 84 72 57C84 45 67 20 50 37Z','#ffe0ac',none)+eyes(36,49)+oval(50,57,4,3,ink)+path('M40 63Q50 68 60 63Q50 82 40 63Z',pink,ink,2),
    zebra: horse(navy,milk,'#c6c2ce')+patch('M69 43L54 45L70 51M71 55L55 59L72 63M73 68L57 73L76 77M24 51L36 53L20 57',navy)+line('M31 34L37 26M48 25L54 31',milk,4),
    lion: path('M35 13Q50-4 65 13Q87 8 87 33Q104 50 87 65Q89 87 66 87Q50 104 34 87Q10 89 13 65Q-4 50 13 33Q10 10 35 13Z','#e87739')+
      pair(dot(28,31,11,gold,ink)+dot(28,31,6,orange))+oval(50,52,31,30,gold,ink)+line('M36 31Q42 27 50 27',lemon,4)+eyes(35,49)+muzzle,
    tiger: pair(dot(22,26,15,orange,ink)+dot(22,26,9,pink,ink))+oval(50,53,41,36,orange,ink)+
      patch('M12 59Q17 65 31 60Q49 52 69 60Q83 65 88 59Q82 87 50 87Q18 87 12 59',milk)+
      pair(patch('M14 41L28 48L11 47M11 54L24 57L12 62M29 24L39 38L37 21',dark))+patch('M44 19L50 40L56 19',dark)+eyes(34,49)+muzzle,
    flamingo: line('M53 60V92H43M45 61L34 75L52 82',ink,6)+line('M53 60V92H43M45 61L34 75L52 82',orange,2.5)+
      tube('M39 57C66 48 26 36 29 21Q32 10 49 18',pink,10)+dot(33,18,13,pink,ink)+path('M22 15Q4 16 10 35L23 24Z',milk)+patch('M10 22L17 28L10 35Z',dark)+eye(31,17,3.4)+
      path('M38 47Q57 30 75 49L91 55Q78 66 60 69Q28 72 38 47Z',pink)+path('M49 49Q59 40 79 56Q62 68 48 57','#ff668a','#ba485c',2)+line('M53 46L62 46','#ffdfdb',3),
    penguin: pair(oval(34,86,15,8,orange,ink)+path('M22 42Q-4 69 14 71L27 62Z',navy))+
      path('M18 59Q14 6 50 6Q86 6 82 59Q85 87 50 87Q15 87 18 59Z',navy)+
      patch('M50 29C32 10 16 39 31 50C11 93 89 93 69 50C84 39 68 10 50 29',milk)+eyes(36,38)+path('M40 47Q50 39 60 47L50 54Z',gold,ink,2)+oval(50,74,14,6,'#ffe8bd'),
    panda: pair(dot(23,23,17,navy,ink))+oval(50,53,41,36,milk,ink)+
      pair(group('rotate(30 32 49)',oval(32,49,12,16,navy))+eye(34,48,5)+oval(22,62,7,4,pink))+muzzle+line('M44 24L54 23',snow,4),
    bamboo: tilt(10,each([9,36,63],y=>rect(39,y,19,29,4,leaf)+line(`M45 ${y+5}v17`,'#e4fb96',4)+rect(37,y,23,6,3,mint)))+
      path('M53 35Q63 9 91 12Q83 34 53 35ZM46 61Q15 59 8 33Q37 33 46 61Z',mint)+
      path('M47 67Q61 41 92 53Q74 76 47 67ZM55 27Q31 27 24 7Q49 5 55 27Z',leaf)+line('M47 67L76 57M45 60L22 42M54 34L77 20','#418e58',2),

    // Dreamland
    unicorn: horse(lilac,milk,'#ffc5cd')+patch('M73 28Q96 48 79 67Q81 48 73 28M29 39Q27 24 43 25Q33 29 29 39',pink)+
      path('M31 28L29 6Q30 3 34 6L48 23Z',gold)+line('M33 20L40 16',lemon)+glint(14,48,.7)+glint(84,17,.8),
    rainbow: line('M9 69A41 41 0 0 1 91 69',ink,12)+line('M33 69A17 17 0 0 1 67 69',ink,12)+
      each([red,orange,gold,mint,blue,lilac],(f,i)=>line(`M${9+5*i} 69a${41-5*i} ${41-5*i} 0 0 1 ${82-10*i} 0`,f,6))+
      pair(at(3,48,.38,puff(6))+glint(14,27,.72)),
    cloud: puff()+line('M30 39Q34 24 50 25',snow,6)+eyes(34,54)+smile(50,59),
    wand: tube('M13 87L66 34',lilac,11)+line('M14 84L52 46','#eedcff',3)+tube('M12 88L20 80',gold,11)+
      tilt(14,star(61,30,1.21))+glint(22,29)+glint(73,76,.87)+glint(90,58,.56),
    crown: path('M8 33L34 49L50 17L66 49L92 33L82 80Q50 91 18 80Z',gold)+
      path('M16 68Q50 75 84 68L82 80Q50 91 18 80Z',orange)+pair(dot(10,32,6,red,ink)+dot(29,59,5,mint,ink)+line('M17 46L21 61',lemon,4))+
      dot(50,16,7,red,ink)+path('M50 39L61 53L50 67L39 53Z',pink)+line('M46 53L50 48',milk)+line('M24 75Q49 81 76 75',lemon,4),
    frog: pair(oval(23,71,17,14,leaf,ink)+oval(20,83,14,6,mint,ink))+oval(50,67,26,23,leaf,ink)+oval(50,72,18,16,lemon)+
      path('M14 38C6 14 34 2 44 22H56C66 2 94 14 86 38Q107 69 50 69Q-7 69 14 38Z',leaf)+
      pair(dot(28,31,11,milk)+eye(29,31,6)+oval(23,49,7,4,pink)+oval(34,85,9,6,leaf,ink))+path('M36 49Q50 55 64 49Q50 71 36 49Z',red,ink,2),
    dragon: path('M56 50Q63 20 92 22L81 34L93 45Q78 43 74 58Z',lilac)+line('M62 46L81 34')+
      path('M46 44C77 43 58 91 91 57C98 92 49 99 29 82Q17 67 36 48Z',mint)+oval(41,69,14,17,lemon)+
      path('M21 29L17 8L34 21M43 21L57 7L55 33',gold)+path('M54 38L75 31Q76 49 53 50',mint)+
      path('M15 36Q13 17 34 17Q60 14 60 42Q57 62 25 59C3 61-2 39 15 36Z',mint)+eye(37,34)+oval(40,44,7,3,pink)+dot(15,44,2.5,ink)+smile(24,49)+
      oval(28,83,12,7,mint,ink)+oval(55,85,12,7,mint,ink)+path('M54 61Q39 61 44 72Q55 78 61 65',mint),
    fairy: pair(path('M48 56C21 2-18 38 22 54C-5 70 30 85 48 56Z',sky)+line('M16 37L39 53L23 64',snow,4)+tube('M47 73L39 90','#ffd1a4',6)+tube('M46 51L25 59','#ffd1a4',6))+
      path('M41 46H59Q60 61 72 72Q50 85 28 72Q40 59 41 46Z',pink)+star(50,64,.32)+dot(50,15,11,gold,ink)+
      oval(50,32,24,21,gold,ink)+oval(50,36,19,16,'#ffdbaf',ink)+path('M29 33Q26 13 49 13Q70 12 72 31Q59 31 52 21Q44 33 29 33Z',gold)+
      pair(eye(41,36,3)+oval(37,42,4,2,pink))+at(50,41,.63,smile(0,0))+glint(69,17,.75),
    key: tilt(43,rect(44,39,13,65,4,gold)+rect(50,79,20,10,2,gold)+rect(50,94,24,10,2,gold)+line('M51 80V102',gold,5)+
      dot(50,21,25,gold,ink)+dot(50,21,11,milk,ink)+line('M31 21Q32 4 48 2M48 52V96',lemon,4)+rect(39,45,23,8,4,orange),.89,48,46),
    door: path('M14 92V40A36 36 0 0 1 86 40V92Z',tan)+path('M23 91V40A27 27 0 0 1 77 40V91Z',mint)+
      line('M36 23V89M50 16V89M64 23V89','#39a497',2)+line('M19 42Q19 15 44 10','#ffd08b',4)+dot(50,36,16,milk,ink)+star(50,35,.52)+
      rect(19,50,13,7,2,gold)+rect(19,73,13,7,2,gold)+dot(66,63,7,gold,ink)+dot(64,61,2,milk)+rect(9,88,82,7,3,tan),

    // Space
    rocket: tilt(35,path('M39 76Q24 100 50 110Q74 100 61 76Z',orange)+patch('M50 104Q36 88 50 82Q64 88 50 104',lemon)+
      pair(path('M37 43Q12 55 21 87L39 72Z',red))+rect(36,69,28,13,4,navy)+
      path('M50-6Q17 22 34 73H66Q83 22 50-6Z',milk)+path('M50-6Q36 5 32 21Q50 27 68 21Q64 5 50-6Z',red)+
      line('M63 57L60 66H40',ice,5)+dot(50,42,13,blue,ink)+dot(50,42,9,sky)+line('M45 42L50 37',snow,4),.94,55,48),
    planet: tilt(-24,oval(50,50,49,13,gold,ink)+oval(50,50,41,7,milk,ink)+dot(50,50,34,lilac,ink)+
      patch('M20 38Q46 45 80 36L83 46Q53 55 17 46M24 69Q51 76 76 69Q54 97 24 69',pink)+line('M28 31Q36 23 47 22','#f4dbff',5)+
      path('M1 50C2 68 98 68 99 50L91 50C88 60 12 60 9 50Z',gold)+line('M18 57Q45 65 79 58',lemon,2))+glint(16,18,.75)+glint(84,82,.7),
    astronaut: rect(19,36,62,42,9,orange)+pair(tube('M39 71L33 87',milk,15)+tube('M29 88L37 90',blue,8))+
      tube('M33 53L19 65',milk,12)+dot(15,68,9,milk,ink)+tube('M68 56Q86 57 87 35',milk,12)+dot(87,30,9,milk,ink)+
      rect(29,39,42,39,12,milk)+rect(37,58,26,14,3,ice)+dot(44,65,4,red)+line('M52 65H58',blue,4)+oval(50,31,33,27,milk,ink)+visor+glint(64,38,.55),
    earth: dot(50,50,44,blue,ink)+path('M13 30Q22 15 40 10L52 15L42 24L48 32L30 40L25 50L16 45Z',leaf,'#367c70',2)+
      path('M23 48L42 51L50 62L38 72L36 84L29 78L30 68L20 59Z',mint,'#367c70',2)+
      path('M82 22L71 23L63 33L69 41L60 43L55 58L68 62L72 79L83 70L84 55L92 50Q91 34 82 22Z',leaf,'#367c70',2)+
      line('M12 52Q13 68 25 77M54 87L64 84',sky,4)+globeShine,
    telescope: tube('M24 91L48 51L75 90M48 54V86',tan,5)+dot(48,52,10,red,ink)+
      tilt(-26,rect(5,28,32,13,4,ice)+rect(2,24,10,21,4,navy)+rect(21,23,37,23,4,gold)+
        rect(43,18,45,33,4,blue)+line('M49 25H80',sky,5)+rect(79,14,12,41,4,gold)+oval(91,34,5,19,sky,ink),.93,56,52),
    comet: path('M14 49Q31 24 94 6L74 30L92 26L69 49L80 47Q59 80 47 87Z',red)+
      patch('M19 56L77 18L53 45L76 36L39 82Z',gold)+line('M34 59L58 41',lemon,6)+dot(31,68,25,gold,ink)+
      dot(31,68,20,lemon)+oval(22,59,6,4,milk)+eye(24,68,3)+eye(39,68,3)+at(31,73,.7,smile(0,0))+glint(17,22,.75)+glint(80,77),
    alien: pair(tube('M33 32L23 12',mint,4)+dot(22,12,7,lilac,ink)+dot(20,10,2,snow))+
      path('M50 93C25 90-11 37 26 23Q50 13 74 23C111 37 75 90 50 93Z',mint)+
      pair(group('rotate(-38 31 52)',oval(31,52,10,16,navy,ink))+dot(29,46,4,snow)+dot(35,56,2,sky)+oval(34,69,6,3,pink))+
      line('M35 28Q44 24 55 25','#c1ffda',4)+smile(50,71),
    spaceship: oval(50,65,32,18,lilac,ink)+oval(50,73,16,7,gold,ink)+oval(50,47,29,30,sky,ink)+
      line('M29 37Q34 25 46 23',snow,5)+oval(50,47,16,13,leaf,ink)+pair(eye(43,45,3))+oval(50,59,46,14,lilac,ink)+
      line('M14 56Q45 44 85 55','#efdafa',4)+each([18,34,50,66,82],x=>dot(x,64-Math.abs(50-x)*.15,4,gold,ink)),
    satellite: tilt(-32,tube('M12 50H88',gold,7)+pair(rect(0,29,32,42,3,blue)+line('M11 31V69M21 31V69M2 43H30M2 57H30',sky,2))+
      rect(36,29,28,44,5,gold)+rect(39,67,22,10,3,navy)+line('M42 35V58',lemon,4)+dot(51,51,6,mint,ink)+tube('M50 30V7',ice,4)+
      path('M30 13Q50 49 70 13Z',milk)+dot(50,6,5,red,ink),.88),
    dish: path('M23 87L40 48L59 58L68 87Z',navy)+rect(14,82,68,11,5,ice)+
      path('M11 11C-5 66 42 94 80 67Z',ice)+path('M11 11C31 8 82 48 80 67C58 72 11 34 11 11Z',milk)+
      tube('M44 42L65 22',navy,5)+dot(66,21,7,orange,ink)+line('M69 8Q84 10 83 26M80 5Q95 10 94 24',blue,4)+line('M16 40Q21 56 37 63',snow,4),

    // Music Room
    drum: path('M11 37H89V75C89 98 11 98 11 75Z',red)+path('M11 68Q48 92 89 68V78Q51 105 11 78Z',gold)+
      line('M13 46L23 74L34 51L50 80L65 51L77 74L87 46',lemon,4)+oval(50,38,39,15,gold,ink)+oval(50,36,34,11,milk,ink)+
      pair(tube('M9 9L39 36',tan,4)+dot(39,36,6,orange,ink)),
    guitar: tilt(43,path('M50 40C33 33 25 43 27 55C32 70 17 63 17 85C17 118 83 118 83 85C83 63 68 70 73 55C75 43 67 33 50 40Z',orange)+
      patch('M50 46C36 36 27 54 35 63Q9 91 46 103Q23 89 44 73Z',gold)+line('M26 80Q22 88 29 95',lemon,4)+
      dot(50,63,13,milk,ink)+dot(50,63,10,dark)+rect(42,10,16,46,3,tan)+line('M44 24H56M44 34H56M44 44H56',milk,2)+
      group('translate(0 -12)',peg+rect(41,4,18,26,5,red))+rect(36,82,28,8,3,navy)+line('M48 10V86M52 10V86',milk,1.5),.84,53,47),
    piano: rect(5,16,90,68,9,navy)+rect(5,16,90,22,8,red)+line('M14 23H60','#ffc299',4)+dot(83,27,5,gold,ink)+
      each([0,1,2,3,4,5,6],i=>rect(8+12*i,37,12,43,3,milk,dark)+rect(10+12*i,72,8,5,1,ice,none))+
      each([20,32,56,68,80],x=>rect(x-4,37,8,26,2,navy,dark)+line(`M${x} 40v14`,'#8292b6',2)),
    trumpet: tilt(-17,tube('M13 42H66M55 43Q72 44 72 60Q72 74 58 74H33C12 74 12 49 33 49',gold,8)+
      rect(5,32,9,20,4,orange)+each([31,43,55],x=>rect(x-3,28,6,36,2,orange)+rect(x-5,24,10,6,2,milk))+
      path('M61 35Q77 32 86 13V69Q77 51 61 49Z',gold)+line('M66 39L81 31',lemon,4)+oval(86,41,7,28,orange,ink),1,52,54),
    violin: tilt(28,path('M50 35C34 26 23 40 28 51Q41 51 33 63Q16 63 26 86Q50 106 74 86Q84 63 67 63Q59 51 72 51C77 40 66 26 50 35Z','#dc7541')+
      line('M35 41L32 46M31 70Q27 81 42 87',orange,5)+line('M40 52C33 53 44 65 36 66M60 52C67 53 56 65 64 66',dark,3)+
      peg+rect(44,5,12,45,3,navy)+dot(50,4,6,tan,ink)+path('M44 74H56L53 93H47Z',navy)+line('M48 21V76M52 21V76',milk,1.5)+line('M42 65H58',gold,3),1,50,51)+
      tube('M11 22L87 81',tan,3)+line('M10 27L84 85',milk,2),
    flute: tilt(45,rect(39,-6,22,112,7,ice)+line('M45 4V101',snow,4)+rect(37,-6,26,10,3,gold)+rect(38,24,24,7,2,gold)+
      oval(50,14,6,4,navy,ink)+each([39,51,63,75,87],y=>dot(52,y,4,navy,ink))+rect(37,96,26,10,3,gold),.96)+glint(22,28,.75)+glint(79,72,.75),
    maracas: group('rotate(-27 34 50) translate(-16 0)',maraca(red,gold))+group('rotate(27 66 50) translate(16 0)',maraca(mint,lemon)),
    bell: tilt(14,dot(50,14,9,orange,ink)+dot(50,81,12,orange,ink)+path('M14 74C37 57 11 19 50 19C89 19 63 57 86 74Z',gold)+
      patch('M61 25Q74 36 71 49Q69 62 80 71H62Q70 47 61 25',orange)+line('M34 49Q34 31 46 29',lemon,6)+rect(11,68,78,13,6,gold)+line('M20 73H66',lemon,3))+
      line('M9 33L15 39M13 20L22 26M89 34L95 29',orange,4),
    headphones: tube('M13 65V49A37 37 0 1 1 87 49V65',lilac,12)+line('M17 31Q29 8 55 10','#eadcff',4)+
      pair(rect(5,51,24,34,11,blue)+rect(18,45,18,46,8,lilac)+line('M24 53V78','#efdfff',4)+dot(12,67,4,gold)),
    'music note': path('M28 69V26Q28 21 34 20L82 8Q89 6 89 13V68C89 85 57 90 57 73Q57 60 77 61V32L40 41V77C40 94 7 99 7 82Q7 68 28 69Z',red)+
      line('M35 34V26L82 14','#ffbe99',5)+line('M14 81Q16 75 24 75M64 72Q66 67 74 67','#ffc4aa',4)+glint(15,40,.8)
  };
  window.dreamArt = Object.fromEntries(Object.entries(items).map(([name,art]) => [name,`<g>${art}</g>`]));
})();
