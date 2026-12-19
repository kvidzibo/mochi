// Little collectibles for the mountains and town. Coordinates are in a 100-unit square.
(() => {
  'use strict';
  const ink = '#704039', dark = '#453044', white = '#fffefa', cream = '#fff1cd';
  const red = '#ff5962', ruby = '#db3353', pink = '#ff95ac', gold = '#ffc145', lemon = '#ffe879';
  const mint = '#5bd5ae', green = '#72c94e', teal = '#249c91', aqua = '#75dcf6', blue = '#488ece';
  const ice = '#d6f6ff', plum = '#8062be', lilac = '#bc99fb', tan = '#f4ad5b', toast = '#ce7341';
  const path = (d, fill = 'none', stroke = ink, w = 3) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const paint = (d, color) => path(d, color, 'none');
  const line = (d, color = ink, w = 3) => path(d, 'none', color, w);
  const tube = (d, color, w) => line(d, ink, w + 5) + line(d, color, w);
  const oval = (x,y,a,b,fill,stroke = 'none') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
  const dot = (x,y,r,fill,stroke) => oval(x,y,r,r,fill,stroke);
  const box = (x,y,w,h,r,fill,stroke = ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>`;
  const group = (transform, art) => `<g transform="${transform}">${art}</g>`;
  const tilt = (angle, art) => group(`rotate(${angle} 50 50)`, art);
  const each = (values, draw) => values.map(draw).join('');
  const pair = art => art + group('translate(100 0) scale(-1 1)', art);
  const shine = d => line(d, white, 4);
  const eye = (x,y) => oval(x,y,3.6,4.6,dark) + dot(x-1,y-1.6,1.35,white);
  const smile = (x,y) => group(`translate(${x} ${y})`, eye(-12,0) + eye(12,0) + line('M-5 4Q0 10 5 4',dark,2.5) + oval(-19,6,5,3,'#ff9586') + oval(19,6,5,3,'#ff9586'));
  const star = (x,y,s) => group(`translate(${x} ${y}) scale(${s})`, path('M0-15 5-6 16-4 8 4 10 15 0 10-10 15-8 4-16-4-5-6Z',lemon,'#c36c30',2.5));
  const leaf = (x,y,angle) => group(`translate(${x} ${y}) rotate(${angle})`, path('M0 0Q1-22 32-16Q28 6 0 0Z',green) + line('M3-2 19-10','#438d4d',2.5));
  const cross = (x,y,s) => group(`translate(${x} ${y}) scale(${s})`, paint('M-5-15H5V-5H15V5H5V15H-5V5H-15V-5H-5Z',ruby));
  const wheel = x => dot(x,78,10,dark,ink) + dot(x,78,5,ice);
  const flake = 'M50 50V9M38 16 50 27 62 16';
  const glove = path('M19 73Q7 62 8 44V31Q12 24 16 30V40L15 20Q18 12 23 18L24 36V12Q29 4 33 13V36L34 19Q39 12 42 20L41 48Q49 33 54 42Q57 46 46 61L37 74Z',red) +
    paint('M11 49Q16 65 39 58L45 51Q39 69 34 74H22Q12 63 11 49',ruby) + star(27,51,.59) + box(13,69,30,17,6,cream) + line('M21 75V81M28 75V81M35 75V81',tan,2);
  const mountain = path('M8 79 42 16Q50 2 58 16L92 79Q97 89 86 89H14Q3 89 8 79Z','#8698d4') +
    paint('M50 16 89 81Q91 87 84 87H40L59 54Z','#6265ab') + path('M24 49 42 16Q50 2 58 16L76 49 64 45 57 57 46 43 35 54Z',white) + paint('M51 15 72 46 63 42 57 53 53 46 58 39Z',ice);
  const pan = group('rotate(-8 50 19)', line('M23 19H77',ink,8) + line('M23 19H77',gold,4) + pair(dot(23,19,5,gold,ink) + line('M7 57 23 23 39 57',ink,2.5) + path('M4 56H42C41 80 5 80 4 56Z',gold) + shine('M11 61H31')));
  const berry = (x,y) => dot(x,y,21,red,ink) + paint(`M${x-17} ${y+3}q24 15 35-8q2 21-18 23q-14 0-17-15`,ruby) + oval(x-8,y-7,5,3.5,white);
  const chips = [[31,24],[68,29],[20,54],[50,40],[39,75],[74,64]];
  const sprinkles = each([[31,24],[56,17],[75,33],[21,45],[68,74],[43,80],[23,66],[80,54]], ([x,y],i) => line(`M${x} ${y}l5 ${i%2?5:-5}`,[lemon,white,aqua][i%3],4));
  const twist = 'M29 77C67 65 60 7 82 22C108 42 75 83 50 83S-8 42 18 22C40 7 33 65 71 77';

  const drawings = {
    // Mountains
    snowflake: each(['#395777',aqua],(color,i) => each([0,60,120,180,240,300],a => tilt(a,line(flake,color,i?7:12)))) +
      path('M50 30 68 40V60L50 70 32 60V40Z',ice,'#395777') + paint('M50 34 52 47 64 50 52 53 50 66 47 53 36 50 47 47Z',blue),
    snowman: line('M35 69 9 48M16 54 6 56M65 68 91 47M85 53 95 55',ink,4) +
      oval(50,71,32,24,white,ink) + paint('M22 75Q53 98 78 66Q82 91 51 93Q29 93 22 75',ice) +
      dot(50,69,3.5,dark) + dot(50,81,3.5,dark) + oval(50,37,25,22,white,ink) +
      path('M62 52Q81 53 78 77L65 79 56 56Z',red) + box(24,48,52,12,6,red) +
      eye(39,36) + eye(60,36) + path('M50 38 69 43 50 46Q43 43 50 38Z','#ff912d',ink,2) +
      path('M28 24Q28 5 51 8Q71 8 72 24Z',teal) + dot(50,9,6,lemon,ink) + box(22,19,56,10,5,mint),
    carrot: path('M57 35Q39 8 54 6Q62 5 65 22Q74 1 83 10Q90 16 74 27Q96 22 94 33Q93 43 63 43Z',green) +
      line('M63 36 76 19M68 36 83 33','#42834c',3) + path('M9 85Q24 31 46 27C66 23 82 41 70 59Q57 78 16 93Q6 96 9 85Z','#ff9128') +
      paint('M13 90Q70 53 65 36Q87 61 15 91Z','#ee631f') + shine('M31 49Q38 36 49 35') + line('M41 30 48 38M28 52 36 59M51 72 44 65M18 74 23 78','#ae5027'),
    sled: tilt(-13, tube('M15 70H76Q91 70 91 55M25 56V69M69 56V69',red,6) + tube('M11 56H72Q88 56 88 43',ruby,5) +
      path('M11 31H75L87 48V56H18L7 39V34Z',toast) + path('M9 31H76L87 48H18Z',tan) + line('M14 39H80M30 32 39 47M60 32 69 47',ink,2) + shine('M17 35H27M37 35H55') + dot(23,52,2,lemon) + dot(77,52,2,lemon)),
    gloves: pair(group('translate(-2 2) rotate(-10 29 50) scale(.87 1)', glove)),
    coat: path('M30 27Q20 2 50 5Q80 2 70 27L80 33 96 69 80 77 72 60 74 92Q50 97 26 92L28 60 20 77 4 69 20 33Z',gold) +
      path('M31 18Q50 7 69 18L50 37Z',toast) + pair(path('M50 35Q22 33 26 15Q33 25 50 25Z',cream) + line('M27 58 30 42M9 60 22 66M28 84H49',ink,2.5) + path('M32 62H44V73Q38 81 32 73Z','#ff8941') + shine('M24 37 17 51')) + line('M50 32V93') + box(47,34,6,10,3,white),
    tent: line('M25 10 71 87M42 10 6 84',ink,5) + path('M34 22 69 17 96 75 62 85 5 83Z',gold) + path('M34 22 69 17 96 75 62 85Z',red) + paint('M60 69 89 63 94 74 63 83Z',ruby) + path('M34 39 49 84 18 83Z','#5a4159') + path('M34 39Q34 64 18 72L18 83Z',cream) + line('M42 29 64 26','#ffb398',4) + star(67,47,.75),
    backpack: box(35,6,30,25,11,gold) + box(7,46,86,39,10,teal) + box(15,17,70,77,21,red) +
      box(22,50,56,37,11,gold) + line('M23 62H77') + box(63,62,6,10,2,cream) + path('M16 37Q16 16 38 16H62Q84 16 84 37Q51 55 16 37Z',mint) + star(50,35,.8) + shine('M24 31Q27 23 38 23M29 71V76'),
    mountain: group('translate(39 30) scale(.64)',mountain) + group('translate(-2 1) scale(.88 1)',mountain) + paint('M9 82 18 68 23 75 31 71 39 86H12Z',mint),
    'cable car': tube('M6 24 94 7',teal,4) + box(34,10,31,11,5,gold) + line('M50 21V35',ink,6) +
      box(14,32,72,61,17,red) + box(19,40,62,30,8,ice) + paint('M22 60 37 42H48L27 68Q22 67 22 60M52 68 72 42Q78 42 79 49L62 68Z',aqua) + line('M50 41V69M26 85H74',ink,3) + pair(dot(29,78,3,lemon)),

    // Market
    basket: tube('M17 53C17-5 83-5 83 53',tan,8) + line('M21 30Q28 13 47 13',cream,3) + path('M9 44H91L82 82Q80 90 70 90H30Q20 90 18 82Z',tan) +
      line('M15 61H85M18 76H82M29 46 35 88M50 46V89M71 46 65 88',toast,5) + line('M20 67H29M39 67H46M55 67H62M72 67H80',cream,3) + box(5,37,90,14,7,gold) + pair(dot(19,44,4,toast,ink)),
    orange: line('M50 31Q48 18 37 10',ink,5) + oval(50,56,42,38,'#ff9d19',ink) + paint('M11 56Q46 111 89 44Q97 89 52 92Q15 92 11 56','#f57a20') + leaf(49,23,5) + shine('M21 45Q24 34 36 31') + smile(48,59) + line('M68 77h1M74 70h1M59 81h1','#b35224',3),
    grapes: line('M51 37Q57 14 39 6',ink,6) + leaf(51,24,5) + each([[50,81],[35,64],[65,64],[24,43],[76,43],[43,35],[61,36],[50,56]], ([x,y],i) => dot(x,y,14,i%3?plum:'#ab76e5',ink) + oval(x-4,y-5,5,3,lilac) + dot(x-6,y-6,2,white)),
    cart: tube('M8 13H22L36 72H84',mint,5) + path('M25 25H94L85 58 33 61Z',aqua) + line('M30 41H89M41 26 46 59M60 26V59M78 26 75 58','#386f88',3) + box(4,8,19,10,5,red) + wheel(40) + wheel(78),
    scale: path('M45 20H55L59 78 77 85V92H23V85L41 78Z',mint) + line('M31 86H69',teal,3) + pan + dot(50,19,10,gold,ink) + dot(47,16,3,white),
    watermelon: tilt(-15,path('M5 25H95C95 108 5 108 5 25Z',green) + paint('M10 27H90C89 97 11 97 10 27Z',cream) + paint('M9 27H91C85 85 15 85 9 27Z',red) + each([[26,39],[48,38],[72,39],[37,54],[60,54]],([x,y]) => oval(x,y,2.8,5,dark)) + shine('M18 31H39') + line('M9 47 14 46M23 74 28 69M50 79V85M72 69 77 74M86 46 91 47',teal,4)),
    coin: dot(50,50,44,gold,ink) + dot(50,50,34,lemon,'#c4742a') + line('M15 40Q21 18 46 14',white,5) + line('M62 87Q82 81 88 60','#f4882a',5) + star(50,48,1.68) + paint('M50 28 56 43 70 45 59 55 61 67 50 60Z',gold),
    purse: path('M24 33Q-16 91 34 92H66Q116 91 76 33Z',pink) + paint('M12 69Q49 91 84 49Q105 92 60 90H31Q14 89 12 69',ruby) + tube('M15 48Q24 16 50 23Q76 16 85 48',gold,7) + pair(dot(41,15,9,gold,ink) + dot(38,12,3,white)) + shine('M23 57 28 48') + star(50,60,1),
    tomato: path('M50 24C-6 7-12 94 45 92H55C112 94 106 7 50 24Z',red) + paint('M12 60Q36 95 77 66Q86 56 88 43Q100 88 55 90Q17 93 12 60',ruby) + path('M48 21 44 7H53L54 21 78 15 65 27 79 34 57 32 50 44 43 32 20 36 35 25 24 15Z',green) + shine('M19 50Q20 43 28 41') + smile(50,60),
    cucumber: tilt(43, path('M33 16C37-7 72-2 68 24Q64 49 70 79C72 101 39 105 34 84Q26 48 33 16Z','#469e53') + line('M45 14Q36 49 46 85','#a9e657',7) + line('M59 17Q53 52 62 81','#286d50',4) + shine('M44 15 42 24')) + dot(75,74,20,green,ink) + dot(75,74,15,'#e5f99a') + each([0,120,240],a => group(`rotate(${a} 75 74)`,oval(75,67,2.4,4.5,'#98c858'))),

    // Hospital
    stethoscope: tube('M31 50V66C31 105 81 101 81 64V55',teal,7) + tube('M19 12H11Q1 52 31 52Q60 52 51 12H43',ice,6) + box(16,6,10,16,5,mint) + box(36,6,10,16,5,mint) + dot(80,41,15,aqua,ink) + dot(80,41,8,white,ink) + shine('M37 83Q42 89 51 89'),
    heart: path('M50 90C44 90 5 61 5 34C5 8 35 1 50 24C65 1 95 8 95 34C95 61 56 90 50 90Z',red) + paint('M14 53Q56 89 92 27Q98 51 50 88Q30 75 14 53',ruby) + shine('M15 34Q16 20 29 20') + line('M19 48H36L44 34 53 62 61 44 67 48H81',white,4),
    bandage: tilt(-43, box(-1,31,102,38,18,'#ffb579') + line('M7 54Q10 63 20 63H82Q91 62 94 54','#e78a5f',4) + box(32,32,36,36,7,cream) + cross(50,50,.7) + pair(each([13,23],x=>each([44,55],y=>dot(x,y,2.5,'#a95c46')))) + shine('M11 39 17 37')),
    knee: path('M54 6H84L83 48Q84 65 66 65L38 63 35 84H17L18 45Q19 34 32 35L53 36Z','#ffc294') + paint('M24 81 30 57 65 56Q76 56 81 46Q84 66 56 63L37 61 34 81Z','#ed936c') + path('M15 69H39L37 91Q36 95 30 95H9C0 94 4 82 15 82Z',white) + line('M17 75H36',red,4) + path('M52 5H86V27H51Z',aqua) + line('M54 20H83',blue) + oval(69,48,11,10,'#ff8b75') + shine('M62 46Q64 41 69 41') + line('M72 73 74 82M82 68 89 74M60 73 56 81',ruby,4),
    thermometer: tilt(35, path('M37 62V11C37-5 63-5 63 11V62A20 20 0 1 1 37 62Z',ice) + dot(50,77,14,red) + line('M50 41V73',red,9) + line('M55 14H61M56 24H61M55 34H61M56 44H61M55 54H61',ink,2.6) + shine('M43 71 42 75M43 14V53')),
    doctor: path('M11 93V82Q13 62 38 60H62Q87 62 89 82V93Z',white) + path('M32 62 50 92 68 62Z',mint) + line('M24 92V83M76 92V83M30 63 26 76Q25 84 32 84M68 64 72 77',teal,3) + dot(71,80,5,ice,ink) + cross(43,81,.35) +
      oval(50,33,35,29,'#75443d',dark) + pair(dot(19,43,7,'#ffbf91',ink)) + path('M20 36Q43 32 54 20Q64 32 80 34C86 80 14 80 20 36Z','#ffca97') + smile(50,43) + path('M31 22 28 9Q50 0 72 9L69 22Z',white) + cross(50,13,.47),
    bone: tilt(43, path('M36 26C10 18 29-14 50 4C71-14 90 18 64 26V74C90 82 71 114 50 96C29 114 10 82 36 74Z',cream) + paint('M60 20Q75 19 73 9Q80 19 62 25V76Q81 80 70 94L59 82 48 79 55 73V25Z','#f0c389') + shine('M31 14Q30 7 39 6M42 30V67')),
    'x-ray': tilt(-7,box(13,7,74,86,7,'#325078') + box(18,12,64,76,5,'#223555','none') + line('M50 17V77',aqua,6) + pair(each([27,39,51],y => line(`M48 ${y}Q26 ${y-6} 26 ${y+4}Q26 ${y+10} 43 ${y+10}`,ice,4)) + path('M29 70Q34 65 48 74L45 84Q29 84 29 70Z',aqua,'none'))),
    ambulance: box(27,15,18,14,6,red) + path('M5 78V32Q5 25 12 25H59V35H76L94 56V78Z',white) + paint('M7 60H92V71H7Z',red) + path('M65 42H73L86 56H65Z',aqua) + cross(32,43,.86) + wheel(24) + wheel(76) + line('M15 13 21 17M36 5V9M51 17 57 13',gold,4),
    hospital: box(5,32,90,59,4,ice) + box(26,10,48,82,3,white) + box(35,62,30,30,2,mint) + line('M50 62V91') + cross(50,31,1) + pair(each([40,58,76],y=>box(11,y,10,10,2,aqua,'#477398'))) + box(30,53,40,9,4,red) + box(23,6,54,9,4,red),

    // Bakery
    cake: oval(50,81,46,13,ice,ink) + path('M12 35H88V77Q50 96 12 77Z',tan) + path('M12 54Q50 69 88 54V65Q50 81 12 65Z',pink) + path('M12 68Q50 82 88 68', 'none',cream,4) + path('M10 36C10 16 90 16 90 36V47Q86 58 77 47Q68 65 56 49Q45 65 35 50Q23 62 20 46Q10 54 10 36Z',white) + oval(50,34,33,7,'#ffd1d1') + each([30,50,70],x=>dot(x,x===50?17:23,10,red,ink)+dot(x-3,x===50?14:20,3,white)),
    candle: oval(50,85,34,9,gold,ink) + box(31,36,38,51,6,pink) + line('M34 67 66 52M34 81 66 66',cream,7) + path('M30 42Q29 33 50 33T70 42V57Q63 67 59 54V48Q48 56 43 48V58Q30 67 30 54Z',white) + line('M50 29V40') + path('M49 4C48 15 29 19 41 31C59 42 75 22 49 4Z','#ff8d32') + path('M51 16Q39 31 51 32Q61 31 51 16Z',lemon,'none'),
    strawberry: path('M50 93C34 93-16 25 33 20H67C116 25 66 93 50 93Z',red) + paint('M22 63Q62 92 83 33Q96 52 55 89Q46 99 22 63',ruby) + path('M50 18Q31 4 21 17L38 24 24 34 44 30 50 43 57 30 77 35 64 23 80 14Q65 8 55 16L55 6H47Z',green) + each([[27,49],[42,55],[58,55],[73,48],[38,69],[62,69],[50,80]],([x,y])=>oval(x,y,2.5,4,lemon)) + shine('M20 40 19 46'),
    cupcake: path('M14 50H86L76 90Q50 99 24 90Z',mint) + line('M31 61 36 87M50 62V90M69 61 64 87',teal,5) + path('M17 40Q14 28 30 26Q29 15 52 14Q75 14 71 29Q88 28 84 40C104 56 77 68 68 56Q49 71 34 56C14 70 0 47 17 40Z',pink) + line('M18 40Q44 51 84 40M30 26Q48 33 71 29','#cc526c',3) + dot(50,14,10,red,ink) + dot(47,11,3,white) + shine('M25 34 30 33M18 49 21 52M55 38 64 37'),
    cookie: path('M7 48Q4 28 24 17Q42 0 62 9Q83 10 90 34Q101 50 89 69Q84 89 62 91Q40 101 24 86Q3 80 7 48Z',tan) + paint('M9 50Q31 102 81 69L92 43Q96 86 53 91Q12 93 9 50',toast) + each(chips,([x,y],i)=>group(`translate(${x} ${y}) rotate(${i*41})`,box(-6,-6,12,12,4,'#854529')+line('M-3-2H1','#c78351',2))) + line('M15 39 21 30M42 16 52 15M53 68h1M29 64h1M80 46h1',cream,4),
    chocolate: tilt(29,box(23,4,54,92,4,'#934733') + each([9,34],y=>each([28,52],x=>box(x,y,20,21,3,'#ae6240') + line(`M${x+5} ${y+12}v-7h9`,'#e69968',3))) + path('M21 40 32 48 46 45 55 54 79 43V67H21Z',ice) + path('M21 52 79 58V96H21Z',red) + line('M24 89H76',ruby,5) + star(50,74,.85)),
    pretzel: tube(twist,tan,13) + tube('M42 53Q54 72 71 77',tan,13) + line('M13 39Q12 26 21 24M65 36Q73 18 81 25M36 81Q50 85 60 82','#ffdb85',4) + each([[20,55],[31,36],[46,58],[57,47],[73,66],[86,48],[46,81]],([x,y])=>line(`M${x} ${y}l2 2`,white,4)),
    salt: tilt(13,path('M29 27H71L80 81Q80 94 50 94T20 81Z',ice) + path('M29 57Q45 44 71 54L75 80Q50 93 25 80Z',white,'#88cbe4',2) + box(25,12,50,20,6,aqua) + oval(50,13,25,8,ice,ink) + each([39,50,61],x=>oval(x,13,3,2,ink)) + line('M33 26H67',blue) + shine('M34 39 31 61') + line('M44 68h1M58 73h1M62 61h1M38 76h1','#86bad5',3)),
    doughnut: `<g fill-rule="evenodd">${path('M50 6A44 44 0 1 1 49.9 6ZM50 35A15 15 0 1 0 50.1 35Z',tan)}${path('M8 50Q5 30 20 21Q26 8 46 8Q65 2 78 19Q97 27 92 51Q91 66 81 62Q78 82 66 76Q48 94 37 77Q16 86 18 61Q6 66 8 50ZM50 29C19 29 26 66 50 66S79 29 50 29Z',pink)}</g>` + sprinkles,
    cherries: line('M27 63Q50 41 55 11Q76 31 72 64',ink,7) + line('M27 63Q50 41 55 11Q76 31 72 64',green,3) + leaf(55,12,175) + berry(27,71) + berry(73,66),

    // Park
    dog: path('M64 69Q94 64 82 38Q105 43 90 69Q83 79 67 79Z',tan) + box(27,50,53,39,17,tan) + pair(box(24,74,19,19,8,cream)) + box(22,51,39,14,6,teal) + dot(43,64,6,gold,ink) + oval(42,35,31,27,cream,ink) + path('M17 15Q32 3 25 22L16 44Q6 55 5 38Q4 22 17 15ZM56 13Q75 5 80 35Q79 54 68 44Z',toast) + oval(30,31,10,12,tan) + eye(30,32) + eye(54,32) + path('M35 46H49V51Q42 62 35 51Z',pink) + oval(42,42,7,5,dark),
    frisbee: tilt(-24,oval(50,57,46,18,blue,ink) + oval(50,49,46,20,aqua,ink) + oval(50,49,34,13,teal,'#386084') + oval(50,51,31,10,mint) + group('translate(0 22) scale(1 .55)', star(50,50,1.1)) + shine('M14 42Q28 32 51 33')),
    slide: tube('M8 82 24 17H43V83M16 50H41M12 67H42M21 33H41',mint,6) + path('M25 18H51Q64 18 67 39Q71 70 94 69V84H70Q47 82 43 51Q39 30 25 30Z',gold) + path('M26 19Q46 16 52 48Q57 74 78 74V84H69Q44 84 40 54Q36 31 25 31Z',red) + shine('M48 25Q56 25 60 39M65 57Q69 69 83 73'),
    ladybug: tilt(23,line('M40 25 30 8M60 25 70 8',dark,3) + pair(dot(30,8,4,dark)) + oval(50,32,24,20,dark,ink) + pair(dot(41,24,3,white)) + oval(50,60,39,35,red,ink) + paint('M14 65Q51 110 86 53Q91 90 50 93Q19 91 14 65',ruby) + line('M50 27V93',dark,4) + pair(dot(36,43,6,dark) + dot(24,62,7,dark) + dot(37,78,5,dark)) + shine('M21 48 26 42')),
    bicycle: pair(dot(23,66,19,ice,dark) + line('M23 49V83M6 66H40M11 54 35 78M11 78 35 54','#9acada',2)) + tube('M23 66 37 39 66 39 49 66H23M49 66 33 27M77 66 62 19H77',red,4) + box(20,21,24,8,4,teal) + dot(49,66,6,gold,ink) + line('M49 66 53 77H61M72 19H79',ink,5),
    helmet: tube('M24 56 47 87H61L75 56',teal,5) + box(45,81,18,12,4,gold) + path('M9 60Q1 15 46 9Q81 6 87 43L96 53 91 59H64L55 70H19Z',red) + path('M10 54 94 51 91 59H64L55 70H19L10 63Z',dark) + star(44,39,.78) + line('M59 19 68 27M71 34 73 39',dark,5) + shine('M18 37Q23 21 39 18'),
    sandwich: path('M7 65 50 36 93 65V77L50 92 7 77Z',tan) + path('M8 52H92V69L50 83 8 69Z',red) + path('M7 48H93Q101 65 83 62Q77 76 65 69Q51 82 40 69Q26 78 21 64Q3 70 7 48Z',green) + path('M7 50 53 31 91 53 62 71 45 60 22 66Z',lemon) + path('M6 43 50 14 94 43V53L50 64 6 53Z',tan) + path('M6 43 50 12 94 43 50 55Z',cream) + line('M50 55V63M50 78V91') + line('M37 34h1M53 26h1M63 38h1',tan,4),
    juice: path('M16 30 35 20H80V83L61 94 16 85Z',gold) + path('M16 30 35 20H80L61 39Z',cream) + path('M61 39 80 20V83L61 94Z','#f78e35') + line('M16 30 61 39') + tube('M37 29 48 8H72',mint,5) + oval(39,64,16,15,red,ink) + leaf(37,50,0) + shine('M29 61 32 57M68 46V69'),
    fountain: path('M40 37H60L55 70 69 91H31L45 70Z',blue) + pair(tube('M49 48C48 9 15 12 19 40',aqua,4) + tube('M50 42Q43 13 35 10',aqua,4) + oval(14,52,4,6,aqua,ink)) + path('M24 39H76C74 64 26 64 24 39Z',mint) + path('M5 63H95C91 91 9 91 5 63Z',mint) + oval(50,63,45,6,ice,ink) + pair(path('M34 48Q20 55 25 75Q31 81 31 70Q30 59 41 53Z',aqua,'#407aa5',2)) + shine('M32 45 39 49M37 75 54 76'),
    pigeon: line('M35 73V91H24M55 76V91H44',ink,5) + path('M26 25 5 32 24 39Z',gold) + path('M19 28C18 1 56 3 59 24Q59 44 72 53L95 65 89 78 68 74C44 97 5 75 17 48Q21 40 19 28Z','#9cadde') + paint('M21 36Q30 51 59 34L64 46Q37 67 16 55Z',teal) + path('M40 57Q59 37 87 67Q43 86 40 57Z','#7386bb') + line('M57 52 69 68M67 54 77 67',dark,4) + dot(31,25,7,cream) + eye(30,25) + shine('M25 17 33 14') + oval(27,36,5,3,pink),
  };

  // Leave a little headroom for tilted corners and the outer stroke.
  const inset = { gloves: 3, scale: 4, watermelon: 4, bone: 4, chocolate: 7, pretzel: 3, ladybug: 3 };
  window.townArt = Object.fromEntries(Object.entries(drawings).map(([name, art]) => {
    const pad = inset[name] || 1;
    return [name, group(`translate(${pad} ${pad}) scale(${1 - pad / 50})`, art)];
  }));
})();
