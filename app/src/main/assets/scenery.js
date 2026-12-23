(() => {
  'use strict';

  const cream = '#fff6da', white = '#fffdf1', berry = '#ed726c', gold = '#ffc962';
  const jade = '#4cae93', teal = '#24565b', brown = '#995c43', lilac = '#b599db';
  const palette = [berry, gold, jade, '#75badd', '#f7a28c', lilac];
  const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
  const path = (d, fill, attrs = '') => `<path d="${d}" fill="${fill}" ${attrs}/>`;
  const line = (d, stroke, width = 3, opacity = 1) => path(d, 'none', `stroke="${stroke}" stroke-width="${width}" opacity="${opacity}"`);
  const oval = (x, y, rx, ry, fill, opacity = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${opacity}"/>`;
  const box = (x, y, w, h, r, fill, opacity = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" opacity="${opacity}"/>`;
  const at = (x, y, art, scale = 1, angle = 0) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${art}</g>`;
  const fade = (opacity, art) => `<g opacity="${opacity}">${art}</g>`;
  const motion = (name, art, opacity = 1) => `<g class="scene-${name}" opacity="${opacity}">${art}</g>`;
  const star = (x, y, size, color = gold) => at(x,y,path('M-3-8 Q0-16 3-8 L5-5 10-4 Q16-3 10 2 L7 5 8 10 Q9 15 3 12 L0 10 -5 13 Q-10 15-8 9 L-7 5 -11 1 Q-16-4-9-4 L-5-5Z',color),size/13,-9);
  const flower = (x,y,s,color) => at(x,y,repeat(5,i => at(0,0,oval(0,-6,4.5,6,color),1,i*72)) + oval(0,0,4,4,gold),s);
  const cloud = (x,y,s) => at(x,y,path('M-56 0 C-78 0-68-25-46-22 C-42-49-14-54 0-37 C19-70 55-44 50-25 C79-29 92 0 66 0Z',white),s);
  const hill = (x,y,w,h,color) => path(`M${x-w} ${y}q${w} ${-2*h} ${2*w} 0Z`,color);
  const crescent = (x,y,s) => at(x,y,path('M8-26 A27 27 0 1 0 26 9 Q-9 12 8-26Z','#fff1ae'),s);
  const stars = (n,h) => '<g class="scene-stars">'+repeat(n,i => star((i*257+32)%1000,(i*i*17+83*i+25)%h,i%5?2.5:6,cream))+'</g>';
  const rainbow = (x,y,r) => at(x,y,repeat(5,i => {
    const size = 155-18*i;
    return line(`M${-size} 0a${size} ${size} 0 0 1 ${size*2} 0`,palette[i],18);
  }),r/155);

  // Inert in previews and photos. The live room briefly activates one of these groups.
  const surprise = (kind, x, y, art, scale = 1) => at(x,y,
    `<g class="scene-surprise" data-surprise="${kind}" opacity="0" pointer-events="none">${art}</g>`,scale);
  const meteor = path('M0 0Q-33-6-96-49Q-42-12 0-3Z','#dedafd','opacity=".46"') +
    path('M0 0Q-18-3-56-28Q-15-8 0-3Z','#fff3cf','opacity=".84"') +
    path('M0-7Q1-2 7 0Q1 1 0 7Q-1 1-7 0Q-1-2 0-7Z',white);
  const songbird = path('M-8 2L-25-2Q-29 0-23 7L-9 10Z','#3d7b84') +
    path('M-17 5Q-6-7 1-4Q3-14 14-13Q24-11 22-1Q21 12 8 15Q-8 18-17 5Z','#68b6ae','stroke="#3d7b84" stroke-width="2"') +
    path('M22-7L29-3L22 0Z',gold) + oval(12,6,8,5,'#ffe4ae') + oval(16,-7,2,2,teal) +
    `<g class="scene-surprise-wing">${path('M9 1Q-2-1-15-14Q-18-14-18-10Q-18 9-3 10Q5 10 9 1Z','#569591','stroke="#3d7b84" stroke-width="1.5"')}</g>`;
  const rabbit = path('M-10-21Q-21-46-15-49Q-8-51-3-24Q-7-53 0-53Q7-53 6-24Z','#d6a785','stroke="#99664f" stroke-width="2"') +
    line('M-11-41l4 12M0-44l2 13','#e68f89',2.3) + oval(-27,-12,8,8,cream) +
    path('M-20-16Q-12-26-4-21Q0-29 12-27Q22-25 22-16Q29-9 21-6Q19-3 11-4Q10 1 3 1H-16Q-27 0-24-8Z','#d6a785','stroke="#99664f" stroke-width="2"') +
    path('M2-10Q9-16 22-13Q27-8 21-6Q12-2 2-10Z',cream) + oval(14,-19,2.3,2.6,'#634635') + oval(23,-12,2.5,2.2,'#ab655a') + line('M-14 0Q-7-7-3-2','#99664f',1.6);
  const fish = path('M15 0Q29-15 33-14L31 0L34 13Q25 12 15 4Z','#efa487','stroke="#bb746f" stroke-width="2"') +
    path('M-7-10Q1-22 12-13L17-7Z','#f7bc8b') +
    path('M-23 0Q-14-15 2-12Q12-11 20 1Q7 15-9 11Q-19 8-23 0Z','#ffc38d','stroke="#bb746f" stroke-width="2"') +
    line('M2-10Q-4 1 1 10M10-7Q5 0 9 7','#fff0bd',3) + oval(-13,-2,2.3,2.7,teal) + oval(-10,4,3.7,1.8,'#eb9186');

  let serial = 0;
  window.scenery = function scenery(id, night = false, weather = 'sun', style = {}) {
    const prefix = `scene${++serial}-`;
    const paint = name => `url(#${prefix}${name})`;
    const ocean = id === 'ocean', space = id === 'space', dreams = id === 'dreams';
    const dark = night || space || dreams;
    const indoor = ['bedroom','kitchen','bathroom','lounge','playroom','hospital','bakery','music'].includes(id);
    const rainy = weather === 'rain', snowy = weather === 'snow';
    const walls = {kitchen:'#ffe3a9', bathroom:'#b6e7ee', lounge:'#fdd0b6', playroom:'#b7dff3', hospital:'#c2ebe2', bakery:'#ffd3c9', music:'#e3ceee'};
    const quilt = [['#ff9c89','#e9565f'],['#88cdfa','#547dc9'],['#ffd971','#f5a338'],['#be9cea','#865abb']];
    const rugs = [['#9eddd1','#51b8b0'],['#ffb8c3','#ec7193'],['#c2aff4','#897cda'],['#fbd07d','#e59949']];
    if (id === 'bedroom') walls.bedroom = ['#afe3d3','#ffd6bb','#d4cdf5','#bae6ff'][style.wall];
    const gradient = (name,a,b) => `<linearGradient id="${prefix}${name}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    const defs = gradient('sky',dark?'#354875':rainy?'#95bfd6':'#76d2ef',dark?'#9686b8':'#fff9d5') +
      gradient('wall',walls[id] || '#afe3d3',cream) + gradient('floor','#eeb783','#ffe6b5') +
      gradient('wood','#f8c484','#da8956') + gradient('honey','#ffc987','#ef9e66') +
      gradient('paper',white,'#ffe8bb') + gradient('coral',...(quilt[id === 'bedroom' ? style.quilt : 0] || quilt[0])) +
      gradient('green','#badd79','#6bb884') + gradient('grass','#80c887','#d9eb8d') +
      gradient('lagoon','#5ec8d9','#a4efdf') + gradient('deep','#82e5df','#237da6') +
      gradient('sand','#ffe6a7','#fac282') + gradient('space','#282f63','#8568ac') +
      gradient('dream','#7464af','#f5adcd') + gradient('velvet',...(rugs[id === 'bedroom' ? style.rug : 0] || rugs[0])) +
      `<radialGradient id="${prefix}light"><stop stop-color="#fff7bc" stop-opacity=".95"/><stop offset="1" stop-color="#fff4ab" stop-opacity="0"/></radialGradient>`;
    const wood = paint('wood'), paper = paint('paper'), coral = paint('coral'), velvet = paint('velvet');
    const shadow = (x,y,w,h) => oval(x,y,w,h,'#985135',.09) + oval(x,y,w*.88,h*.68,'#985135',.12);
    const ledge = (x,y,w) => box(x+3,y+5,w,16,7,brown,.14) + box(x,y,w,15,7,'#c67e50') + box(x,y,w,11,6,wood) + box(x+5,y+1,w-10,3,2,'#ffe1aa');
    const sunbreak = (x,y,r) => surprise('rainbow',x,y,
      oval(56,-r*.78,r*1.2,r,paint('light'),.49) + fade(.77,rainbow(0,0,r)));
    const sky = () => box(0,0,1000,540,0,paint('sky')) + (dark ? stars(38,185)+crescent(826,74,1.4) +
      surprise('meteor',539,82,meteor) :
      (rainy ? sunbreak(625,259,195) : snowy ? '' : oval(823,81,118,118,paint('light')) + oval(823,81,40,40,'#ffe081')) +
      fade(rainy?.61:.86,cloud(126,98,1.23)+cloud(333,130,.63)+cloud(729,106,.87)+cloud(963,65,.83)));
    const drops = () => snowy ? repeat(96,i => oval((143*i+63)%1000,(i*i*13+i*67+29)%367,2+i%3,2+i%3,white,.85)) :
      rainy ? repeat(80,i => at((i*151+31)%1000,(i*i*11+i*89+4)%331,line('M0 0l-4 11',white,2.5,.65))) : '';

    const precipitation = () => snowy || rainy ? `<g class="${snowy ? 'scene-snow' : 'scene-rain'}">${drops()}</g>` : '';

    function plant(x,y,s=1,pot=berry,breeze=false) {
      const leaves = repeat(5,i => at(0,-19,
        path('M0 0C-5-19-26-35-6-59Q0-65 7-57C23-29 4-19 0 0Z', ['#479578','#8bc671',jade,'#68b579','#317f6c'][i]) +
        line('M0 0Q-2-24 0-46','#e4efa3',2,.54),[.82,1,1.17,1,.76][i],(i-2)*31));
      return at(x,y,oval(0,-1,32,5,brown,.14) + (breeze ? motion('leaves',leaves) : leaves) +
        path('M-26-32L-21-6Q-20 0-13 0H13Q20 0 21-6L26-32Z',pot) + box(-29,-38,58,11,5,pot) +
        line('M-23-34H22',white,3,.47) + line('M-16-22L-14-8',white,4,.29),s);
    }
    function books(x,y,s=1) {
      return at(x,y,repeat(5,i => {
        const h = [48,57,46,51,44][i];
        return at(i*14,0,box(0,-h,14,h,3,palette[(i+2)%6]) + box(2,8-h,10,4,1,cream,.86) + box(2,-10,10,2,1,cream,.84),1,i===4?13:0);
      }),s);
    }
    function picture(x,y,s=1) {
      return at(x,y,box(-45,-53,96,112,8,brown,.13)+box(-48,-56,96,112,8,wood)+box(-41,-49,82,98,4,white)+
        box(-34,-41,68,82,3,'#aee3e3')+oval(13,-20,11,11,gold)+path('M-34 8Q-9-25 34 20V41H-34Z',jade)+path('M-34 23Q8-2 34 11V41H-34Z','#b6d776')+flower(-12,20,.67,cream),s);
    }
    function flags(x,y,w,drop) {
      const point = t => y+4*drop*t*(1-t);
      return line(`M${x} ${y}q${w/2} ${2*drop} ${w} 0`,'#b58260',3) + repeat(8,i => {
        const t=(i+.5)/8;
        return at(x+w*t,point(t),path('M-20 1H20L4 33Q0 39-4 33Z',palette[i%6])+line('M-16 4H16',white,2,.43),w/392,Math.atan(4*drop*(1-2*t)/w)*57.3);
      });
    }
    function windowBirds() {
      const bird = motion('bird-wings',line('M-9-4Q-4-5 0 0Q4-5 9-4','#396072',2.3));
      return motion('window-birds',at(-129,98,bird + at(-23,-10,bird,.74)),0);
    }
    function windowArt(x,y,s=1) {
      const arch = 'M-107 194V102C-107-7 107-7 107 102V194Z';
      let curtain = path('M-117 15Q-92 8-58 14Q-62 77-103 122Q-78 150-83 199Q-92 211-104 202Q-115 215-125 203Q-141 213-142 198Q-140 154-119 121Q-144 58-117 15Z',paint('honey')) +
        line('M-93 20Q-103 89-111 110M-110 135Q-99 177-103 199','#ffe0a2',6,.85) +
        line('M-113 22Q-130 81-116 114M-118 132Q-131 175-125 199','#d8834d',4,.59) + box(-126,114,29,13,6,berry) + oval(-102,121,5,5,gold);
      if (id === 'bedroom') curtain = motion('curtain',curtain);
      return at(x,y,oval(0,88,210,202,paint('light'),dark?.17:.85) + at(3,7,line(arch,brown,30,.13)) +
        line(arch,white,26) + line(arch,'#e6b780',9) + `<clipPath id="${prefix}arch">${path(arch,white)}</clipPath><g clip-path="${paint('arch')}">` +
        box(-110,-10,220,210,0,paint('sky')) + (dark ? crescent(-37,57,.9)+at(-110,5,stars(100,119)) :
          (rainy ? sunbreak(10,143,64) : snowy ? '' : oval(-38,56,51,51,paint('light')) + oval(-38,56,23,23,gold)) + cloud(44,79,.58) + cloud(-72,102,.42)) +
        hill(-62,196,168,82,'#78bbb0')+hill(79,196,152,73,'#9acc78') + hill(-60,196,171,43,'#c7dd81') +
        (dark ? box(-110,0,220,200,0,'#293764',.46) : '') + at(-115,0,precipitation()) +
        (dark ? surprise('meteor',-44,62,meteor,.43) : rainy || snowy ? '' :
          surprise('bird',-73,126,songbird,.62) + (id === 'bedroom' ? windowBirds() : '')) +
        box(-5,9,10,188,3,white) + box(-110,105,220,10,3,white) + '</g>' +
        box(-143,4,286,7,3,brown) + oval(-145,7,9,9,wood)+oval(145,7,9,9,wood)+ledge(-132,190,264) + curtain + `<g transform="scale(-1 1)">${curtain}</g>`,s);
    }
    function room() {
      const tiled = id === 'bathroom' || id === 'hospital' || id === 'kitchen';
      return box(0,0,1000,540,0,paint('wall')) +
        (tiled ? repeat(16,i => line(`M${i*69} 0V315`,white,4,.49))+repeat(5,i => line(`M0 ${42+i*64}H1000`,white,4,.52)) :
          repeat(17,i => box(i*62,0,2,310,0,white,.25)) + box(0,215,1000,102,0,'#65b3a5',.27) +
          repeat(26,i => box(i*40,217,3,95,1,teal,.08)+box(i*40+3,217,3,95,1,white,.56)) + box(0,209,1000,12,4,white)+box(0,219,1000,5,2,brown,.13)) +
        box(0,296,1000,20,4,paper) + box(0,314,1000,226,0,tiled?paper:paint('floor')) +
        repeat(14,i => {
          if (tiled) return line(`M${i*85-10} 314L${(i*85-510)*1.91+500} 540`,'#be804f',2,.24);
          return repeat(4,j => {
            if ((i+j)%3) return '';
            const point = k => {
              const dy = 25*k+6*k*k;
              return `${500+(i*85-510)*(1+dy/248)} ${315+dy}`;
            };
            return line(`M${point(j)}L${point(j+1)}`,'#be804f',2,.24);
          });
        }) +
        repeat(5,i => {
          const y = 315+25*i+6*i*i;
          return line(`M0 ${y}H1000`,'#c28150',2,.27) + line(`M0 ${y+2}H1000`,cream,2,.55) +
            (tiled ? '' : repeat(4,k=>oval((k*279+i*147)%1000,y+15+3*i,29+11*k,2,cream,.33)));
        }) + box(0,314,1000,6,2,brown,.09) +
        (night ? '' : path('M240 319H413L760 540H322Z',cream,'opacity=".38"'));
    }
    function rug(x,y,s=1,color=velvet) {
      return at(x,y,shadow(0,9,310,94)+oval(0,4,302,91,'#438e89') + oval(0,0,302,91,color) +
        repeat(3,i => `<ellipse rx="${291-i*12}" ry="${85-i*4}" fill="none" stroke="${cream}" stroke-width="${i===1?4:2}" ${i===1?'stroke-dasharray="6 7"':''} opacity=".85"/>`) +
        oval(0,0,251,70,'#fff6c6',.31) + repeat(14,i => {
          const a = i*Math.PI/7;
          return oval(232*Math.cos(a),60*Math.sin(a),6,3,cream,.69);
        }),s);
    }
    function bed() {
      const pillow = path('M0 5Q0-5 13-2Q53-11 100-2Q118-6 115 9Q124 30 114 50Q117 62 102 59Q58 65 14 58Q-3 64 0 48Q-9 22 0 5',paper) +
        line('M5 8Q50-5 106 6',white,5) + star(54,26,20);
      return shadow(149,340,208,25) + box(-18,160,121,180,14,'#be7349') +
        path('M-20 307V181C-18 119 97 121 98 180V307Z',wood) + line('M-5 158Q42 116 86 164','#ffdc9d',6) +
        oval(43,183,22,22,'#d08b54') + star(43,181,16,cream) +
        box(6,296,27,51,8,wood)+box(291,296,26,51,8,wood)+box(4,282,322,43,13,'#b96e47') + box(3,280,323,36,11,wood) +
        box(6,234,320,62,25,paper) + at(46,195,pillow,1,-10) +
        at(33,215,box(0,0,73,57,19,velvet) + line('M7 13Q8 6 16 6H57',white,3,.55) + flower(37,29,1.6,cream),.95,8) +
        path('M128 238Q132 214 170 217H283Q327 218 332 253L339 304Q338 317 317 316Q249 310 185 319Q155 321 142 311Z',coral) +
        path('M158 263Q235 252 331 257L337 302Q297 292 242 305L169 307Z','#da5354','opacity=".24"') +
        repeat(4,j => repeat(5,i => oval(179+i*32+13*(j%2),231+j*22,5.6,j===0?3:5,cream,.86))) +
        path('M107 221Q137 211 175 216Q155 226 164 260L176 314Q157 325 133 316L120 261Q116 231 107 221Z',paper) +
        line('M145 221Q131 241 156 316','#ffb488',5) + line('M177 220H281Q312 220 321 237','#ffc2a3',5) +
        line('M173 311Q210 305 296 308Q331 311 332 304','#ffc9b4',3,.79) +
        box(-14,211,37,131,13,wood)+oval(5,216,22,22,wood)+oval(0,207,10,6,'#ffe6ae');
    }
    function cabinet(x,y,w) {
      const unit=(w-22)/3;
      return shadow(x+w/2,y+121,w*.62,20) + box(x+13,y+85,20,37,6,wood) + box(x+w-34,y+85,20,37,6,wood) +
        box(x,y,w,105,10,wood) + repeat(3,i => box(x+7+i*(unit+4),y+13,unit,82,6,'#b46a45') + box(x+7+i*(unit+4),y+12,unit,80,6,paper) + oval(x+7+i*(unit+4)+unit/2,y+39,7,7,wood)) + ledge(x-8,y-4,w+16);
    }
    function shelf() {
      return box(749,133,12,29,5,wood) + box(932,133,12,29,5,wood) + ledge(709,126,271) +
        plant(755,127,.83,white) + picture(841,84,.76) + books(894,127,.85);
    }
    function bedroom() {
      return `<g${style.flip ? ' transform="translate(1000 0) scale(-1 1)"' : ''}>` +
        flags(434,-14,333,80) + windowArt(305,23) + bed() + shelf() + cabinet(727,209,259) +
        rainbow(797,202,44) + (night ?
          box(925,166,12,36,4,wood) + box(904,198,54,7,3,wood) + path('M899 183L911 151H951L963 183Z',gold) :
          plant(931,205,.69,gold) + flower(916,161,.87,berry) + flower(945,172,.94,white)) +
        rug(503,411) + '</g>';
    }
    function sofa() {
      return shadow(152,336,197,20) + box(-30,166,360,148,42,coral) + box(-32,249,372,80,27,'#cd5d58') +
        box(19,245,272,49,22,'#ffb39c') + box(-21,216,69,106,30,coral) + box(269,216,69,106,30,coral) +
        at(79,195,box(0,0,72,70,18,paper)+flower(37,35,1.85,gold),1,-11) + at(196,188,box(0,0,64,66,14,velvet)+star(32,30,19,cream),1,13);
    }
    function piano() {
      return shadow(147,339,185,21) + box(-12,130,326,168,15,'#925341') + box(-5,145,310,79,10,wood) +
        box(2,275,28,70,7,brown)+box(270,275,28,70,7,brown)+ledge(-17,127,340) + ledge(-12,263,334) +
        repeat(20,i=>box(-4+15.5*i,224,14.5,39,3,white)) + repeat(19,i=>i%7===2||i%7===6?'':box(6+15.5*i,224,10,23,2,teal)) +
        star(152,181,23,cream) + plant(51,123,.79,cream) + picture(248,91,.58);
    }
    function interiors() {
      switch(id) {
        case 'bathroom': return windowArt(761,20,.86) + ledge(29,139,235)+plant(76,137,.8,white)+
          repeat(3,i=>box(132,124-i*17,102,17,8,palette[i])) + shadow(175,331,204,19) +
          path('M-12 218H371Q348 328 292 328H59Q5 328-12 218',velvet) +
          line('M42 222V183Q42 151 75 166V179','#669ba5',12) + repeat(11,i=>{
            const foam = oval(20+i*31,216-i*19%25,25,21,white);
            return i%3===1 ? motion('bath-foam',foam) : foam;
          }) +
          box(-19,211,399,31,15,paper) + cabinet(746,219,242) + plant(937,216,1.07) + rug(506,420,.83);
        case 'kitchen': return windowArt(303,20,.84) + shelf() + cabinet(-25,212,407) + cabinet(689,212,355) +
          box(35,223,146,94,10,'#80b7b4') + box(45,251,125,56,10,teal) + line('M63 259H151',cream,6) +
          repeat(4,i=>oval(66+i*28,237,7,7,cream)) + box(55,168,104,40,12,coral) + box(47,161,120,10,5,berry) + box(94,151,24,12,5,brown) +
          repeat(2,i=>at(85+i*37,151+i*4,motion('steam',line('M0 0Q-9-10-1-17T1-33',white,3.5),0))) +
          line('M784 209V181Q784 143 824 169V181','#709eac',11) + plant(936,208,.72,cream) + rug(510,423,.72);
        case 'lounge': return windowArt(734,18,1.07) + picture(158,93,1.05) + sofa() + cabinet(718,235,264) + plant(920,232,1.45,cream,true) + books(750,231) + rug(492,407,1.04);
        case 'playroom': return flags(0,10,400,60) + windowArt(638,24,.87) +
          box(28,142,268,193,14,wood) + repeat(6,i=>at(39+i%3*86,153+Math.floor(i/3)*89,box(0,0,77,80,6,'#ac6344') +
            (i%2?books(5,79,.84):box(1,27,75,53,8,palette[i])+box(25,35,26,9,4,cream)))) +
          picture(870,103,1.23) + cabinet(780,228,201) + plant(933,223,.62,gold) + rug(506,412,1.15,coral);
        case 'music': return flags(287,-20,432,78) + piano() + shelf() + cabinet(730,212,255) + books(785,207) + rug(510,413,1,coral);
        case 'hospital': return windowArt(260,27,.82) + shadow(192,339,178,16) +
          box(53,249,279,80,13,white) + box(29,207,323,57,22,velvet) + box(29,193,114,34,15,white) +
          repeat(2,i => oval(79+227*i,329,13,13,teal)+oval(79+227*i,329,7,7,white)) +
          line('M72 211V103Q72 82 93 82H118','#6ebdb1',7) + box(95,86,30,51,9,white) + box(99,104,22,28,5,'#acead9') +
          line('M110 136Q139 177 93 192','#6ebdb1',3) +
          cabinet(688,219,298) + box(742,37,186,149,16,white)+box(754,49,162,125,12,'#a4dcd4') + box(815,68,40,87,8,white) + box(792,92,86,40,8,white) + plant(958,216,.8,cream);
        case 'bakery': return windowArt(297,19,.82) + shop(680,32,false) + cabinet(-18,218,387) +
          repeat(4,i=>loaf(49+i*84,211,.9)) + ledge(18,146,123) + plant(75,144,.86,cream);
        default: return bedroom();
      }
    }

    function loaf(x,y,s) {
      return at(x,y,oval(0,-15,39,22,wood) + repeat(3,i=>line(`M${-18+15*i}-28l-6 14`,cream,5,.81)),s);
    }
    function shop(x,y,fruit) {
      return at(x,y,box(13,41,22,236,6,wood)+box(270,41,22,236,6,wood)+box(32,73,243,161,3,'#995e43') +
        repeat(2,j=>at(0,139+j*65,repeat(4,i=> fruit ? repeat(3,k=>oval(54+i*56+k*15,-13-k%2*17,15,16,[berry,'#add567',gold,'#fe905e'][i])) : loaf(65+i*58,-1,.73)) + ledge(21,0,263))) +
        box(3,216,298,84,10,wood) + ledge(-4,207,312) + repeat(9,i=>at(i*34,0,path('M0 20Q0 8 10 8H26Q34 8 34 20V69A17 17 0 0 1 0 69Z',i%2?cream:coral))) +
        box(0,5,306,14,7,berry) + flower(152,257,2.15,cream));
    }
    function tree(x,y,s=1,fruit=false) {
      return at(x,y,oval(0,1,84,13,teal,.14) + path('M-24 0Q-9-49-18-156H19Q7-38 25 0Z',wood) +
        line('M0-71L-45-124M-2-104L45-157','#d38e57',12) +
        path('M-57-99C-119-92-132-182-84-206C-94-286 18-317 55-244C118-254 143-143 79-118C65-87 19-73-14-96Q-37-86-57-99',paint('green'))+
        path('M-95-184Q-71-211-57-193Q-54-260 19-262Q-65-294-84-206Z',cream,'opacity=".27"') +
        repeat(11,i=>at((i*47)%144-72,(i*73)%83-209,oval(0,0,6,12,'#479b75',.34),1,i%2?36:-39)) +
        (fruit?repeat(6,i=>at((i*47)%149-76,-135-(i*61)%85,oval(0,0,11,12,berry)+oval(-4,-4,3,3,cream)+line('M1-10l3-7',brown))):''),s);
    }
    const pine = (x,y,s) => at(x,y,box(-9,-45,18,45,3,brown) + repeat(3,i=>at(0,-24-i*44,path('M-53 0Q-60-4-48-18L-5-94Q0-102 5-94L51-14Q62 0 51 0Q0 14-53 0',i===0?'#348875':i===1?'#4aa283':'#66b690'),1-i*.16)),s);
    function meadow() {
      const river = id === 'mountains' || id === 'forest';
      return sky() + hill(278,323,558,158,'#87c9aa') + hill(845,329,518,188,'#93c884') +
        path('M0 247Q163 200 468 256T1000 215V540H0Z',paint('grass')) +
        (river ? path('M0 283Q277 265 490 291T1000 281V371Q690 345 345 394T0 392Z',paint('lagoon')) +
          motion('water-glints',repeat(23,i=>box((i*283)%1000,308+(i*31)%65,27+i%3*19,4,2,white,.48))) +
          path('M0 353Q127 389 335 367T1000 350V540H0Z',paint('grass')) +
          repeat(10,i => oval((i*113)%1000,361+13*Math.sin(i*.71),19+i%3*9,9+i%3*4,'#84ad94')) :
          path('M569 262C747 300 371 317 370 381Q369 450 193 540H872C774 469 487 445 528 378C565 317 749 304 593 262Z',paint('sand')));
    }
    function border() {
      return repeat(2,i=>at(i*1000,0,`<g transform="scale(${i?-1:1} 1)">`+
        repeat(6,j=>oval(41*j,525+j*7,74,75-j*4,paint('green')))+repeat(6,j=>flower(18+44*j,467+(j*29)%62,j%2?1.2:.87,palette[(i+j)%5]))+'</g>')) +
        repeat(20,i=>at((i*177)%1000,333+(i*91)%132,line('M-6-5L0 0 4-8','#559d64',3,.55)));
    }
    const fence = (x,y,w) => at(x,y,box(0,-54,w,14,5,paper) + box(0,-25,w,14,5,paper) + repeat(Math.floor(w/45),i=>box(7+i*45,-72,22,74,10,paper)));
    function land() {
      switch(id) {
        case 'farm': return tree(901,284,.91,true) + box(47,125,254,153,3,coral) + path('M19 134L169 43L328 134Z',berry) +
          line('M15 135L169 39L331 135',brown,18) + box(109,165,125,113,3,'#c6514a') + line('M110 277V165H233V277M110 165L233 277M233 165L110 277',cream,9) + box(146,94,50,43,4,cream) + box(153,101,36,29,2,teal) + fence(0,322,378)+fence(714,299,286);
        case 'forest': return repeat(10,i=>pine(i*108,257-i%2*23,.75+i%3*.2)) + tree(78,304,1.32)+pine(899,312,1.71) + tree(984,317,.86)+
          repeat(4,i=>at(i%2?935-i*25:72+i*43,356+i*17,box(-8,-28,16,28,7,cream)+hill(0,-15,29,29,berry)+oval(-9,-26,5,4,white)));
        case 'mountains': return repeat(4,i=>at(107+270*i,258-i%2*15,path('M-212 0L-14-208Q0-225 14-208L212 0Z','#719bb6')+path('M-80-139L-14-208Q0-225 14-208L79-139L35-151L9-128L-32-161Z',white),i%2?.8:1)) + hill(184,305,425,88,'#79ba8b') + hill(901,298,395,110,'#7abc93') + repeat(4,i=>pine([33,194,849,975][i],318,1+i%2*.32));
        case 'market': return tree(77,224,.94)+tree(969,255)+shop(23,53,true)+shop(678,39,false)+flags(303,50,395,55);
        case 'park': return tree(71,300,1.14) + tree(949,280,.93) + line('M669 304L713 124H925L969 304',berry,16) +
          repeat(2,i=>at(755+116*i,128,line('M-24 0V111M24 0V111',brown,5)+box(-37,106,74,15,6,gold))) +
          box(74,225,241,68,10,wood)+box(92,310,16,44,4,brown)+box(276,310,16,44,4,brown)+ledge(60,302,265);
        case 'station': return line('M0 289H1000M0 312H1000','#877068',9)+repeat(4,i=>at(29+i*244,125,box(0,0,239,147,19,i%2?berry:jade)+box(-1,-6,241,22,11,teal)+
          repeat(3,j=>box(18+j*72,32,58,65,11,cream)+box(23+j*72,37,48,55,9,'#afe5ed')) + box(0,107,239,11,4,gold) + repeat(2,j=>oval(43+j*147,153,25,25,teal)+oval(43+j*147,153,13,13,wood)))) + box(0,312,1000,228,0,paint('sand')) + line('M0 326H1000',white,6);
        case 'zoo': return tree(3,287)+tree(997,299) + repeat(2,i=>at(100+714*i,315,box(-35,-166,70,166,8,wood)+box(-48,-179,96,29,9,brown))) +
          line('M97 145Q456-89 815 145',brown,40) + repeat(7,i=>at(157+i*100,110-76*Math.sin(Math.PI*i/6),oval(0,0,11,9,cream)+repeat(3,j=>oval(j*9-9,-13+(j===1?-3:0),4,5,cream)))) + fence(0,332,360)+fence(682,332,318);
        default: return tree(64,292,1.14,true) + tree(932,281,.87,true) + fence(0,290,373)+fence(722,292,278) +
          repeat(10,i=>at(i<5?24+68*i:707+(i-5)*70,351+i%2*20,line('M0 0V-71',jade,7)+oval(-10,-26,15,7,jade)+flower(0,-74,1.96,palette[i%5])));
      }
    }
    function landVisitor() {
      if (dark || rainy || snowy) return '';
      if (['garden','farm','forest','park'].includes(id)) {
        return surprise('rabbit',id === 'forest' ? 144 : 192,369,rabbit,.78);
      }
      return surprise('bird',299,141,songbird,.8);
    }
    function coast() {
      const palm = path('M-32 0Q22-149 2-239Q52-164 3 0Z',wood) + repeat(7,i=>at(8,-218,path('M0 0Q-82-88-157 8Q-120-8-108 0L-91-12L-92-2Q-39-9 0 0',i%2?jade:'#7dbf71'),.92,26*i-35));
      return sky() + box(0,174,1000,260,0,paint('lagoon')) +
        motion('water-glints',repeat(28,i=>box((i*159)%1000,186+(i*29)%154,32+i%4*18,4,2,white,.61))) +
        path('M0 296Q151 264 355 322T702 320T1000 309V540H0Z',paint('sand'),'stroke="#fffced" stroke-width="11"') +
        at(47,338,palm,1.08) + at(936,375,palm,.81)+at(710,210,path('M-53 0H53L31 22H-32Z',berry)+path('M0-84V-6H-53Z',white)+path('M6-61V-7H48Z',gold)) + repeat(27,i=>oval((i*177)%1000,362+i*39%163,5,2,brown,.22));
    }
    function underwater() {
      return box(0,0,1000,540,0,paint('deep')) + repeat(5,i=>at(i*240,0,path('M0 0H60L-89 365H-270Z',white,'opacity=".11"'))) +
        repeat(33,i=>{
          const bubble = `<circle cx="${(i*139+45)%1000}" cy="${(i*31+12)%364}" r="${4+i%6*2}" fill="none" stroke="white" stroke-width="2.5" opacity=".45"/>`;
          return i%7===2 ? motion('sea-bubble',bubble) : bubble;
        }) +
        (night ? '' : surprise('fish',658,128,fish,.87)) +
        path('M0 302Q251 378 478 339T1000 337V540H0Z',paint('sand')) + repeat(10,i=>at(i<5?i*45:800+45*(i-5),371+i%3*12,line('M0 0Q41-42 8-82T19-165',i%2?jade:'#2a9c95',26),.7+i%4*.25,i%2?-8:6)) +
        repeat(2,i=>at(i?896:82,380,line('M0 0V-103M0-34Q-45-31-41-76M0-60Q38-61 35-103',berry,19)+oval(1,0,69,22,'#8696bf')));
    }
    function beyond() {
      return box(0,0,1000,540,0,paint(space?'space':'dream'))+stars(91,413) + surprise('meteor',539,82,meteor) + (space ?
        at(173,150,oval(0,0,82,82,coral)+line('M-70-10C-186 5-95 30 0 28S187 2 72-9',gold,13)+line('M-45-42Q0-20 56-41','#ffb495',13),1,-18) +
        oval(842,113,64,64,velvet)+oval(823,83,20,13,white,.27)+hill(501,563,743,237,'#b6abe1')+repeat(8,i=>oval((i*143+26)%1000,402+i*47%133,42,11,'#7162ac',.26)) :
        crescent(164,127,2.48)+rainbow(836,258,155)+repeat(7,i=>cloud(173*i,367+i%2*20,2.4))+box(0,360,1000,180,0,paper)+rug(500,410,1.04));
    }
    let scene;
    if (indoor) scene = room() + interiors();
    else if (space || dreams) scene = beyond();
    else if (ocean) scene = underwater();
    else scene = (id === 'beach' ? coast() : meadow() + land() + (id === 'station' ? '' : border())) + landVisitor() + precipitation();
    if (night && !space && !dreams) {
      scene += box(0,0,1000,540,0,'#272864',.39) + oval(500,333,430,311,paint('light'),.23);
      if (id === 'bedroom') scene += oval(931,175,152,135,paint('light'),.76) + oval(931,175,58,51,paint('light'));
    }
    // The live backdrop survives screen changes; weather and decorating can redraw the same room.
    // Put the arrival wash in the new backdrop only, never over the controls or actors.
    const roomKey = encodeURIComponent(id);
    const previousRoom = window.document?.querySelector('#screen.room') &&
      window.document.querySelector('#scene > svg')?.dataset.room;
    if (previousRoom && previousRoom !== roomKey) {
      scene += motion('arrival-wash',box(0,0,1000,540,0,dark?'#42476f':cream),0);
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 540" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true" data-room="${roomKey}" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs>${scene}</svg>`;
  };
})();
