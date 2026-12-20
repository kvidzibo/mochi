// Illustrated island map: window.islandMap(root, entries, currentId, open).
// Units are 1% of the map height, so a map is W x 100 with W following the aspect ratio.
(() => {
  'use strict';

  const INK = '#6b4636';
  const R = (x, y, w, h, fill, rx = 0, extra = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
  const C = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const E = (x, y, rx, ry, fill, extra = '') =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
  const P = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const L = (d, color = INK, width = .6) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  const FLAT = 'stroke="none"';

  function house(x, w, h, wall, roof, roofH) {
    return R(x, -h, w, h, wall, .6) +
      P(`M${x - 1.6},${-h}L${x + w / 2},${-h - roofH}L${x + w + 1.6},${-h}z`, roof);
  }
  const door = (x, fill) => P(`M${x},0v-4a1.8,1.8 0 0 1 3.6,0v4z`, fill);
  const windowPane = (x, y, fill = '#bfe6f7') => R(x, y, 3.2, 3.2, fill, .5) + L(`M${x + 1.6},${y}v3.2M${x},${y + 1.6}h3.2`, INK, .3);
  const star = (x, y, s, fill = '#ffd451') =>
    P(`M${x},${y - s}l${.29 * s},${.6 * s}l${.66 * s},${.09 * s}l${-.48 * s},${.46 * s}l${.12 * s},${.66 * s}l${-.59 * s},${-.31 * s}l${-.59 * s},${.31 * s}l${.12 * s},${-.66 * s}l${-.48 * s},${-.46 * s}l${.66 * s},${-.09 * s}z`, fill, 'stroke-width=".3"');
  const pine = (x, y, s, fill = '#2f9a6c') =>
    R(x - .7 * s, y - 2.4 * s, 1.4 * s, 2.4 * s, '#a8744f') +
    P(`M${x},${y - 14 * s}l${3.2 * s},${4.6 * s}h${-1.3 * s}l${3.1 * s},${4.2 * s}h${-1.3 * s}l${2.6 * s},${3.4 * s}h${-12.6 * s}l${2.6 * s},${-3.4 * s}h${-1.3 * s}l${3.1 * s},${-4.2 * s}h${-1.3 * s}z`, fill);
  const roundTree = (x, y, s, fill = '#58b86b') =>
    R(x - .7 * s, y - 4 * s, 1.4 * s, 4 * s, '#a8744f') + C(x, y - 6.5 * s, 3.8 * s, fill) +
    C(x - 1.2 * s, y - 7.6 * s, 1.1 * s, '#ffffff44', FLAT);
  const flower = (x, y, fill) =>
    L(`M${x},${y}v-2`, '#3f9a5c', .45) + C(x, y - 2.6, 1.1, fill, 'stroke-width=".25"') + C(x, y - 2.6, .4, '#fff6c9', FLAT);
  const note = (x, y, fill) =>
    E(x, y, 1.15, .9, fill, 'stroke-width=".3"') + L(`M${x + 1},${y}v-4.2l2.2,-.6`, fill, .7);

  // One original landmark per destination; ground line is y=0, art fits x -13..13, y -23..1.
  const landmarks = {
    bedroom: () => house(-9, 18, 9, '#fff3dc', '#9c8be0', 8) + door(-6.5, '#7c6bd0') +
      C(4, -5, 2.4, '#ffe27a') + L('M4,-7.4v4.8M1.6,-5h4.8', INK, .3) +
      P('M-1.6,-22.6a3.7,3.7 0 1 0 4.4,5a4.4,4.4 0 0 1-4.4,-5z', '#ffd451') +
      star(7.5, -16.5, 1.7) + star(-8.5, -15, 1.2) +
      P('M-3,-9.5q3,-4 6,0z', '#fff', 'stroke-width=".3"') + L('M9.5,-12.5h2l-2,2h2M11.5,-17h1.4l-1.4,1.4h1.4', '#7c6bd0', .45),
    kitchen: () => R(3.6, -15.5, 3, 6, '#e0a868', .4) +
      C(5.6, -18, 1.5, '#fff', 'stroke-width=".3"') + C(7.3, -20.6, 1.9, '#fff', 'stroke-width=".3"') +
      house(-9, 18, 9, '#fff3dc', '#f27569', 6) + door(3.6, '#39a892') +
      R(-7.4, -6.6, 7.6, 4, '#bfe6f7', .5) +
      P('M-8.4,-8.2h9.6v1.5a1.2,1.2 0 0 1-2.4,0a1.2,1.2 0 0 1-2.4,0a1.2,1.2 0 0 1-2.4,0a1.2,1.2 0 0 1-2.4,0z', '#fff') +
      R(-6.4, -4.6, 5.6, 2.2, '#f2a03d', 1) + L('M-7.2,-4.6h7.2M-3.6,-5.8v-.8', INK, .5) +
      C(0, -11.6, 2.7, '#fffbeb') + L('M-1,-13.2v3.2M-1.6,-13.2v1.2h1.2v-1.2', INK, .35) +
      E(1, -12.5, .6, .9, '#fffbeb', 'stroke-width=".35"') + L('M1,-11.6v1.6', INK, .35),
    bathroom: () => E(0, .3, 12, 2.6, '#d7f1f7') + L('M-9.5,-7v-11q0,-3.2 3.2,-3.2h1.5', '#8a98a8', .9) +
      P('M-6.4,-21.4h3.6l1,2h-5.6z', '#c9d4de') + L('M-5.6,-18v1M-4,-18v1.4M-2.4,-18v1', '#6cc7e6', .4) +
      C(-4, -12, 2.2, '#f1fbff') + C(-.4, -13.4, 2.9, '#f1fbff') + C(3.4, -11.8, 2, '#f1fbff') +
      C(1.6, -17.6, 1.2, '#f1fbff', 'stroke-width=".3"') + C(-2.6, -16.4, .8, '#f1fbff', 'stroke-width=".3"') +
      E(7, -10.6, 2.5, 1.9, '#ffd451') + C(8.5, -12.8, 1.5, '#ffd451') + P('M9.7,-13.1l1.7,.5l-1.7,.6z', '#f2853d', 'stroke-width=".25"') +
      C(8.8, -13.2, .28, INK, FLAT) +
      P('M-10,-8.6h20v3.4a5.2,5.2 0 0 1-5.2,5.2h-9.6a5.2,5.2 0 0 1-5.2,-5.2z', '#fff') +
      R(-11, -9.8, 22, 2.2, '#7fd0e6', 1.1) + C(-6.4, .2, 1.1, '#f2c14e') + C(6.4, .2, 1.1, '#f2c14e'),
    lounge: () => house(-10, 17, 9.5, '#ffe9c9', '#39a892', 6.5) + R(-7.6, -7.6, 6, 4.6, '#ffe6a3', .6) +
      L('M-4.6,-7.6v4.6', INK, .3) + door(1.6, '#c9764a') + C(-1.5, -12.6, 1.4, '#fffbeb') +
      L('M9.6,0v-10', '#8a6a4f', .7) + P('M7.2,-10l1.2,-4h2.4l1.2,4z', '#ffd451') + E(9.6, .1, 1.6, .5, '#8a6a4f', FLAT) +
      R(-8.6, -4.6, 13, 3.6, '#f27569', 1.2) + R(-9.6, -3.4, 2.8, 3.6, '#e45b4f', 1.2) + R(2.8, -3.4, 2.8, 3.6, '#e45b4f', 1.2) +
      R(-7, -2.4, 10, 2.2, '#ff9a8c', .8) + R(-5.6, -4, 3, 2.2, '#ffd451', .7),
    playroom: () => R(-10, -6, 6.4, 6, '#f27569', .9) + R(-3.6, -6, 6.4, 6, '#ffc658', .9) + R(2.8, -6, 6.4, 6, '#6fb7f0', .9) +
      R(-6.8, -12, 6.4, 6, '#7ed0a0', .9) + R(-.4, -12, 6.4, 6, '#b79cf0', .9) +
      P('M-5.2,-12l4.8,-6.4l4.8,6.4z', '#f27569') + C(-6.8, -3, 1.5, '#fffbeb', 'stroke-width=".3"') +
      star(-.4, -2.2, 1.9, '#fffbeb') + P('M4.4,-1.6l1.6,-3l1.6,3z', '#fffbeb', 'stroke-width=".3"') +
      R(-5, -10.2, 2.8, 2.6, '#fffbeb', .3, 'stroke-width=".3"') + C(2.8, -9, 1.4, '#fffbeb', 'stroke-width=".3"') +
      L('M-.4,-18.4v-4') + P('M-.4,-22.6l4.2,1.3l-4.2,1.5z', '#ffc658', 'stroke-width=".35"') +
      C(11, -2.4, 2.5, '#fff') + P('M11,-4.9a2.5,2.5 0 0 1 2.5,2.5h-2.5z', '#f27569', 'stroke-width=".3"') +
      P('M11,.1a2.5,2.5 0 0 1-2.5,-2.5h2.5z', '#6fb7f0', 'stroke-width=".3"'),
    garden: () => P('M-8,0v-8.5a8,8.5 0 0 1 16,0v8.5z', '#d9f5ef') +
      L('M0,-17v17M-8,-8.5h16M-4.4,-15.6v15.6M4.4,-15.6v15.6', '#4aa58c', .55) + L('M-8,0v-8.5a8,8.5 0 0 1 16,0v8.5', '#4aa58c', .9) +
      C(-2.2, -4, 1.3, '#f27569', 'stroke-width=".3"') + C(2.2, -3.4, 1.3, '#ffc658', 'stroke-width=".3"') + C(2.4, -11.6, 1.2, '#f29ac0', 'stroke-width=".3"') +
      L('M-11,0v-11', '#3f9a5c', .8) + P('M-11,-5q-2.4,-.4 -2.6,-2.6q2.4,.2 2.6,2.6z', '#58b86b', 'stroke-width=".3"') +
      C(-11, -12.6, 3, '#ffc93d') + C(-11, -12.6, 1.4, '#8a5a35', FLAT) +
      L('M11.4,0v-8', '#3f9a5c', .8) + C(11.4, -9.4, 2.5, '#ffc93d') + C(11.4, -9.4, 1.1, '#8a5a35', FLAT) +
      E(-5.4, -.4, 2.6, 1.5, '#58b86b') + E(6, -.4, 2.8, 1.5, '#58b86b') + C(-5.8, -1.2, .6, '#f29ac0', FLAT) + C(6.6, -1.1, .6, '#fff', FLAT),
    farm: () => R(5.6, -14.5, 5.4, 14.5, '#e3eaf0', .5) + P('M5.6,-14.5a2.7,2.9 0 0 1 5.4,0z', '#9fb3c4') +
      L('M5.6,-10h5.4M5.6,-5.4h5.4', '#9fb3c4', .4) +
      P('M-10,0v-9l3.4,-6h8.2l3.4,6v9z', '#e45b4f') + P('M-11.2,-8.4l4,-7.4h9.4l4,7.4l-1.6,.9l-3.2,-6h-7.8l-3.2,6z', '#a8433b') +
      R(-5.6, -6.4, 6.2, 6.4, '#fff3dc', .4) + L('M-5.6,-6.4l6.2,6.4M.6,-6.4l-6.2,6.4', '#e45b4f', .5) + R(-4, -12.6, 3, 2.6, '#fff3dc', .4) +
      E(-11, -1.6, 2.2, 1.7, '#f2c14e') + L('M-12.4,-1.6h2.8', '#c9953a', .35) +
      L('M5,.4h8M6,1.4v-3M9,1.4v-3M12,1.4v-3M5,-1h8', '#fffbeb', .8),
    forest: () => pine(-7.6, -.6, 1.2, '#278a63') + pine(7.4, -1, 1.05, '#2f9a6c') + pine(0, 0, 1.55, '#37a874') +
      R(-9.4, -3, 3.4, 3, '#fff3dc', .8) + P('M-11.8,-2.8a4.1,3.6 0 0 1 8.2,0z', '#e45b4f') +
      C(-9, -4.6, .6, '#fff', FLAT) + C(-6.6, -3.9, .5, '#fff', FLAT) + C(-7.6, -5.6, .4, '#fff', FLAT) +
      E(9.6, -.6, 2.6, 1.6, '#58b86b') + C(0, -8.2, 1.5, '#8a5a35') + C(-.5, -8.4, .3, '#ffd451', FLAT) + C(.5, -8.4, .3, '#ffd451', FLAT),
    beach: () => E(0, .2, 13, 3, '#ffe2a0') + R(-10.6, -1.4, 9, 1.6, '#6fb7f0', .5) + L('M-8.4,-1.4v1.6M-6,-1.4v1.6M-3.6,-1.4v1.6', '#fff', .5) +
      L('M-5,0v-16', '#8a6a4f', .7) + P('M-13,-10.5a8,8 0 0 1 16,0z', '#f27569') +
      P('M-7.7,-10.5a2.7,8 0 0 1 5.4,0z', '#fffbeb', 'stroke-width=".3"') + C(-5, -18.6, .7, '#ffc658', 'stroke-width=".3"') +
      R(3.4, -8.4, 2.8, 8.4, '#f3c46b', .3) + R(9.2, -8.4, 2.8, 8.4, '#f3c46b', .3) + R(5, -5.4, 5.4, 5.4, '#f7d283', .3) +
      P('M3,-8.4v-1.5h1.1v.8h1v-.8h1.1v1.5z', '#f3c46b', 'stroke-width=".3"') + P('M8.8,-8.4v-1.5h1.1v.8h1v-.8h1.1v1.5z', '#f3c46b', 'stroke-width=".3"') +
      door(6.3, '#c9953a').replace('3.6', '2.8').replace('1.8,1.8', '1.4,1.4') + L('M7.7,-5.4v-5') + P('M7.7,-10.6l3,1l-3,1.1z', '#f27569', 'stroke-width=".3"') +
      star(-.6, -.4, 1.7, '#ff9a8c') + C(12, .4, 1, '#fff', 'stroke-width=".3"'),
    ocean: () => E(0, .6, 13.5, 3.2, '#5fc3e6') + E(-4, -.4, 6, 2.2, '#9aa7b8') + E(-7.4, .2, 2.6, 1.5, '#b3bfcd') +
      P('M-7.2,-1l1.3,-14h4.2l1.3,14z', '#fff') + P('M-6.9,-4.4h6.2l-.3,-3.2h-5.6z', '#e45b4f', 'stroke-width=".3"') +
      P('M-6.3,-10.8h5l-.3,-3.2h-4.4z', '#e45b4f', 'stroke-width=".3"') +
      R(-6.6, -18.2, 5.6, 3.4, '#ffe27a', .4) + P('M-7.4,-18.2l3.6,-3.6l3.6,3.6z', '#e45b4f') + R(-7.4, -15.4, 7.2, 1, '#8a98a8', .4) +
      P('M-1,-17.6l5,-1.6v3.6l-5,-.6z', '#fff3a8', 'stroke="none" opacity=".8"') +
      P('M2,-1q.4,-5.6 5.4,-5.6q4.4,0 5,4.4q.2,1.4 -1,1.4z', '#4f92c6') + P('M11.6,-3.4q1.6,-.6 1.8,-2.6q-1.8,.2 -2.6,1.4z', '#4f92c6', 'stroke-width=".3"') +
      C(4.6, -3.4, .35, INK, FLAT) + L('M6.6,-7.4q-.4,-2 -2,-2.4M6.6,-7.4q.4,-2 2,-2.4', '#fff', .5) +
      L('M-12,.8q1.4,-1.2 2.8,0t2.8,0M1,1.6q1.4,-1.2 2.8,0t2.8,0t2.8,0', '#fff', .5),
    mountains: () => P('M-2,0L7,-14L14,0z', '#aab6d6') + P('M7,-14L4.8,-10.6l1.6,-.8l1.1,1.2l1.3,-1.4l1.2,.7z', '#fff', 'stroke-width=".3"') +
      P('M-14,0L-4,-20L6,0z', '#8f9dc4') + P('M-4,-20L-7.2,-13.6l2.2,-1.2l1.6,1.7l1.7,-2l1.6,1.3L-.9,-13.8z', '#fff', 'stroke-width=".3"') +
      L('M-4,-20v-3') + P('M-4,-23.2l3.4,1l-3.4,1.2z', '#f27569', 'stroke-width=".3"') +
      house(3.4, 6.4, 3.6, '#c98a5a', '#e45b4f', 3) + R(5.6, -2.6, 2, 2.6, '#fff3dc', .3, 'stroke-width=".3"') +
      pine(-10.6, 0, .5) + pine(-7.6, .4, .42, '#278a63') + pine(12, .4, .45),
    market: () => L('M-10.4,0v-13M10.4,0v-13', '#a8744f', 1) + R(-11, -5.4, 22, 5.4, '#e0a868', .6) + L('M-11,-2.8h22', '#c98a5a', .4) +
      [0, 1, 2, 3, 4, 5].map(i => P(`M${-12 + i * 4},-17h4v4.4a2,2 0 0 1-4,0z`, i % 2 ? '#fffbeb' : '#f27569')).join('') +
      C(-7.6, -6.6, 1.5, '#e45b4f') + C(-4.8, -6.6, 1.5, '#e45b4f') + C(-6.2, -8.6, 1.5, '#e45b4f') +
      C(-.6, -6.6, 1.5, '#f2a03d') + C(2.2, -6.6, 1.5, '#f2a03d') + C(.8, -8.6, 1.5, '#f2a03d') +
      E(6.8, -6.6, 2.6, 1.5, '#58b86b') + L('M5,-6.6q1.8,-1 3.6,0', '#2f8a4c', .35) +
      L('M-10,-12.4q3.4,2 6.6,0q3.4,2 6.8,0q3.4,2 6.6,0', INK, .3) +
      P('M-6.6,-11.6l1,1.8l1,-1.8z', '#ffc658', 'stroke-width=".25"') + P('M.2,-11.6l1,1.8l1,-1.8z', '#6fb7f0', 'stroke-width=".25"') + P('M6.6,-11.4l1,1.8l1,-1.8z', '#7ed0a0', 'stroke-width=".25"'),
    hospital: () => R(-5.4, -19, 10.8, 8, '#fff', .8) + R(-11, -12, 22, 12, '#fff', .8) + R(-11.8, -13, 23.6, 1.8, '#58c0c4', .9) +
      R(-6.2, -20, 12.4, 1.6, '#58c0c4', .8) + P('M-1.1,-18h2.2v1.5h1.5v2.2h-1.5v1.5h-2.2v-1.5h-1.5v-2.2h1.5z', '#f2546b', 'stroke-width=".35"') +
      windowPane(-9.2, -9.8) + windowPane(-9.2, -5) + windowPane(6, -9.8) + windowPane(6, -5) +
      P('M-3,0v-5.6a3,3 0 0 1 6,0v5.6z', '#58c0c4') + L('M0,-8.4v8.4', INK, .35) +
      P('M0,-9.4q-1.6,-1.6 -.8,-2.5q.6,-.5 .8,.2q.2,-.7 .8,-.2q.8,.9 -.8,2.5z', '#f2546b', FLAT),
    bakery: () => house(-9.5, 19, 8.5, '#ffe9c9', '#f29ac0', 4.6) +
      P('M-3.6,-15.4l1,4.8h5.2l1,-4.8z', '#e9a35d') + L('M-1.5,-15v4M0,-15v4M1.5,-15v4', '#c9813a', .3) +
      C(-2.1, -16.4, 2.1, '#fff0f6') + C(2.1, -16.4, 2.1, '#fff0f6') + C(0, -18.4, 2.3, '#fff0f6') + C(0, -21.3, 1.1, '#e45b4f') +
      R(-7.8, -5.6, 8.6, 4, '#bfe6f7', .5) + E(-5.4, -2.6, 1.7, 1, '#d99a4e', 'stroke-width=".3"') + E(-1.6, -2.6, 1.7, 1, '#d99a4e', 'stroke-width=".3"') +
      [0, 1, 2, 3, 4].map(i => P(`M${-8.8 + i * 2.1},-8.4h2.1v2.2a1.05,1.05 0 0 1-2.1,0z`, i % 2 ? '#fffbeb' : '#f27ea9', 'stroke-width=".3"')).join('') +
      door(3.4, '#c9764a') + C(5.2, -6.6, 1.5, '#d99a4e', 'stroke-width=".35"') + C(5.2, -6.6, .5, '#ffe9c9', 'stroke-width=".25"'),
    park: () => E(4.5, .3, 8.5, 1.8, '#f3dfa6') + roundTree(-8.2, 0, 1.45) + C(-10, -8, .7, '#f27569', FLAT) + C(-6.4, -10.6, .7, '#f27569', FLAT) + C(-7.4, -7, .7, '#f27569', FLAT) +
      L('M-1,0l2.6,-12.4h8.8l2.6,12.4', '#f27569', 1.1) + L('M4,-12.4v7.4M8,-12.4v7.4', '#8a6a4f', .4) + R(3.2, -5.4, 5.6, 1.3, '#ffc658', .5) +
      L('M-5.4,-2.6l8,1.6', '#6fb7f0', 1) + P('M-2.4,0l1,-1.9l1,1.9z', '#8a6a4f', 'stroke-width=".3"') +
      flower(11.8, 1, '#f29ac0') + flower(-12.2, 1, '#ffc658'),
    station: () => R(-12, -8.4, 13.6, 8.4, '#ffe9c9', .5) + P('M-13.4,-8.4l2,-4.4h14.4l2,4.4z', '#4f92c6') +
      R(-7.6, -18.4, 4.8, 6, '#ffe9c9', .4) + P('M-8.6,-18.4l3.4,-3.4l3.4,3.4z', '#4f92c6') + C(-5.2, -15.4, 1.8, '#fff') + L('M-5.2,-15.4v-1.1M-5.2,-15.4h.8', INK, .35) +
      door(-7, '#39a892') + windowPane(-2.4, -6.2) + L('M-13.5,.6h27', '#8a6a4f', .6) + L('M-12,1.2h24', '#8a6a4f', 1.2).replace('stroke-linecap', 'stroke-dasharray="1 1.6" stroke-linecap') +
      C(4.6, -11.4, 1.3, '#fff', 'stroke-width=".3"') + C(6.2, -13.6, 1.7, '#fff', 'stroke-width=".3"') +
      R(3.6, -9.4, 2, 3, '#28565a', .3) + R(2.6, -6.6, 10.4, 5, '#e45b4f', 1.2) + R(8.4, -10.4, 4.6, 5, '#e45b4f', .8) + R(9.4, -9.2, 2.6, 2.4, '#bfe6f7', .4) +
      R(2.6, -3.4, 10.4, 1, '#ffc658', 0, FLAT) + C(5, -1, 1.5, '#28565a') + C(10.4, -1, 1.5, '#28565a') + C(5, -1, .5, '#ffc658', FLAT) + C(10.4, -1, .5, '#ffc658', FLAT),
    zoo: () => P('M1.4,0l.7,-17h2.8l.7,17z', '#ffd166') + C(3.4, -5, .8, '#c9813a', FLAT) + C(3.6, -9.4, .8, '#c9813a', FLAT) + C(3.3, -13.6, .7, '#c9813a', FLAT) +
      L('M2.8,-21.4v-1.8M4.6,-21.4v-1.8', '#c9813a', .5) + P('M1,-20.4l-1.8,-.8l1.6,1.9z', '#ffd166', 'stroke-width=".3"') +
      E(4.2, -19.4, 3.2, 2.2, '#ffd166') + E(6.2, -18.8, 1.3, 1.2, '#f2b45a', 'stroke-width=".3"') + C(3.6, -20, .38, INK, FLAT) +
      L('M-13.4,-4.6h4M10,-4.6h3.6M-13,0v-6M13.2,0v-6', '#fffbeb', .8) +
      R(-11.6, -10.6, 3.8, 10.6, '#ffc658', .6) + R(7.8, -10.6, 3.8, 10.6, '#ffc658', .6) +
      P('M-12.4,-10a12.4,7 0 0 1 24.8,0h-4a8.4,4.2 0 0 0-16.8,0z', '#f27569') +
      C(-7, -13.6, .7, '#fffbeb', FLAT) + C(-3.6, -15.3, .7, '#fffbeb', FLAT) + C(-.2, -15.6, .7, '#fffbeb', FLAT) + C(7, -13.6, .7, '#fffbeb', FLAT) +
      C(-9.7, -5.4, 1.1, '#7a5a3a', FLAT) + C(-10.6, -7.2, .45, '#7a5a3a', FLAT) + C(-9.7, -7.6, .45, '#7a5a3a', FLAT) + C(-8.8, -7.2, .45, '#7a5a3a', FLAT) +
      E(-3.2, -1.6, 2.6, 1.7, '#58b86b') + E(-3, -.2, 3.4, .5, '#3f9a5c', FLAT),
    dreams: () => L('M-12,-4a12,12.4 0 0 1 24,0', '#f27569', 1.3) + L('M-10.7,-4a10.7,11 0 0 1 21.4,0', '#ffc658', 1.3) + L('M-9.4,-4a9.4,9.6 0 0 1 18.8,0', '#7ed0a0', 1.3) +
      R(-7.6, -14, 3.6, 11, '#fbd9ee', .4) + R(4, -14, 3.6, 11, '#fbd9ee', .4) + R(-4.4, -11, 8.8, 8, '#f6c6e6', .4) +
      P('M-8.6,-14l2.8,-5l2.8,5z', '#9c8be0') + P('M3,-14l2.8,-5l2.8,5z', '#9c8be0') + P('M-3,-11l3,-6.4l3,6.4z', '#b79cf0') +
      P('M-1.6,-3v-3a1.6,1.6 0 0 1 3.2,0v3z', '#7c6bd0') + star(0, -18.6, 1.6) +
      C(-9, -2.4, 3.8, '#fff') + C(8.6, -2.2, 3.6, '#fff') + C(-3.4, -1.6, 4, '#fff') + C(3, -1.4, 4, '#fff') +
      E(0, -.2, 11.6, 2.4, '#fff', FLAT) + star(-11.6, -14, 1.3) + star(11.8, -16, 1.1),
    space: () => E(-4, .2, 6, 1.5, '#9fb3c4') + P('M-7.6,-7.4l-3,6h3.6z', '#f27569') + P('M-.4,-7.4l3,6h-3.6z', '#f27569') +
      P('M-5.8,-2l1.8,3.4l1.8,-3.4z', '#ffc658', 'stroke-width=".3"') +
      P('M-4,-21.6c3.6,3.4 4.4,9.6 3.4,18h-6.8c-1,-8.4 -.2,-14.6 3.4,-18z', '#fff') +
      P('M-4,-21.6c1.6,1.5 2.6,3.4 3.1,5.4h-6.2c.5,-2 1.5,-3.9 3.1,-5.4z', '#f27569') + C(-4, -11.6, 1.8, '#6fb7f0') + R(-7.2, -6.4, 6.4, 1.2, '#ffc658', 0, 'stroke-width=".3"') +
      R(3.6, -5, 8.6, 5, '#e3eaf0', .5) + P('M3.6,-5a4.3,4.6 0 0 1 8.6,0z', '#9c8be0') + P('M7,-9.4l1.6,.2l1.2,4.2h-2.6z', '#28565a', 'stroke-width=".3"') +
      door(6.2, '#7c6bd0').replace('3.6', '2.6').replace('1.8,1.8', '1.3,1.3').replace('v-4', 'v-2.4').replace('v4', 'v2.4') +
      L('M5.6,-14.6q4,-3.4 8,0', '#f29ac0', .7) + C(9.6, -16, 2.7, '#ffc658') + L('M5.6,-14.6q4,3 8,0', '#f29ac0', .7) +
      star(2.8, -19.6, 1.3) + star(12, -21, 1) + star(-11, -16, 1.1),
    music: () => R(-11.4, -2, 22.8, 2, '#e0a868', .6) + L('M-9.4,-2v-8.6M9.4,-2v-8.6M-3.2,-2v-8.6M3.2,-2v-8.6', '#fffbeb', 1) +
      R(-7, -6, 14, 4, '#fff', .4) + L('M-5,-6v4M-3,-6v4M-1,-6v4M1,-6v4M3,-6v4M5,-6v4', INK, .25) +
      [-4, -2, 2, 4].map(x => R(x - .5, -6, 1, 2.4, '#28565a', 0, FLAT)).join('') +
      P('M-12.4,-10.4q12.4,-10.6 24.8,0z', '#f27569') + L('M-12.4,-10.4q2,1.6 4.1,0q2,1.6 4.1,0q2,1.6 4.2,0q2,1.6 4.2,0q2,1.6 4.1,0q2,1.6 4.1,0', '#ffc658', .9) +
      E(-.9, -17.2, 1.7, 1.3, '#28565a', 'stroke-width=".3"') + L('M.5,-17.2v-5.6l3.4,-.8v5', '#28565a', .9) + E(2.5, -18.6, 1.7, 1.3, '#28565a', 'stroke-width=".3"') +
      note(-10.6, -15.6, '#7c6bd0') + note(8.6, -15, '#39a892'),
  };
  const fallback = () => house(-8, 16, 9, '#fff3dc', '#ffc658', 7) + door(-1.8, '#39a892');

  const mochi = `<g class="island-mochi" transform="translate(15.2 .6)" stroke="${INK}" stroke-width=".4" stroke-linejoin="round">` +
    E(0, .1, 3.6, .8, '#28565a33', FLAT) + P('M2,-1.4q3.4,.4 2.6,-3', 'none', 'stroke="#f2a03d" stroke-width="1.3" stroke-linecap="round"') +
    E(0, -2.2, 2.5, 2.3, '#fff') + P('M-3,-7.6l.3,-3.4l2.5,1.9z', '#f2a03d') + P('M3,-7.6l-.3,-3.4l-2.5,1.9z', '#f2a03d') +
    C(0, -6.2, 3.3, '#fff') + P('M-1.6,-9.1q1.6,-.9 3.2,0l-.9,1.8h-1.4z', '#f2a03d', FLAT) +
    C(-1.3, -6.2, .55, '#28565a', FLAT) + C(1.3, -6.2, .55, '#28565a', FLAT) + C(-2.1, -5.1, .5, '#ffb3ae', FLAT) + C(2.1, -5.1, .5, '#ffb3ae', FLAT) +
    P('M-.4,-5.5h.8l-.4,.5z', '#f27569', FLAT) + L('M-2.2,-3.5q2.2,1 4.4,0', '#39a892', .8) + C(0, -3, .5, '#ffd451', 'stroke-width=".25"') + '</g>';

  function random(seedText) {
    let a = 2166136261;
    for (const ch of seedText) a = Math.imul(a ^ ch.charCodeAt(0), 16777619);
    return () => {
      a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  const layouts = {
    1: [[.5, 62]],
    2: [[.32, 60], [.68, 64]],
    3: [[.29, 45], [.67, 47], [.5, 78]],
    4: [[.29, 45], [.66, 45], [.36, 79], [.71, 78]],
  };
  const BEND = .72;
  const bent = v => Math.sign(v) * Math.abs(v) ** BEND;

  function coast(W, seed) {
    const cx = W / 2, cy = 59, rx = W * .405, ry = 31, points = [];
    for (let i = 0; i < 30; i++) {
      const t = i / 30 * Math.PI * 2;
      const wobble = 1 + .035 * Math.sin(3 * t + seed) + .028 * Math.sin(5 * t + seed * 2.3);
      points.push([cx + rx * bent(Math.cos(t)) * wobble, cy + ry * bent(Math.sin(t)) * wobble]);
    }
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const f = n => n.toFixed(1);
    let d = 'M' + mid(points[29], points[0]).map(f);
    points.forEach((p, i) => { d += `Q${p.map(f)} ${mid(p, points[(i + 1) % 30]).map(f)}`; });
    return { d: d + 'z', cx, cy, rx, ry };
  }

  function backdrop(W, spots, seedText) {
    const rand = random(seedText), land = coast(W, rand() * 6);
    const scaled = s => `transform="translate(${land.cx} ${land.cy}) scale(${s}) translate(${-land.cx} ${-land.cy})"`;
    const inside = (x, y, s) => Math.abs((x - land.cx) / land.rx / s) ** (2 / BEND) + Math.abs((y - land.cy) / land.ry / s) ** (2 / BEND) < 1;
    let out = '';

    // Open sea: wave marks, a sailboat and a little palm islet, all kept off the coast.
    for (let i = 0, made = 0; i < 160 && made < 26; i++) {
      const x = 3 + rand() * (W - 12), y = 21 + rand() * 72;
      if (inside(x, y, 1.16)) continue;
      out += `<path class="island-wave${made++ % 3 ? '' : ' island-drift'}" d="M${x.toFixed(1)},${y.toFixed(1)}q1.4,-1.3 2.8,0t2.8,0"/>`;
    }
    const bx = W * .075, ix = W * .93;
    out += `<g class="island-bob" stroke="${INK}" stroke-width=".4" stroke-linejoin="round">` +
      P(`M${bx - 4},87h8l-1.5,2.6h-5z`, '#f27569') + L(`M${bx},87v-7.5`) + P(`M${bx + .5},86.2v-6.4l4,6.4z`, '#fffbeb') + P(`M${bx - .5},86.2v-5l-3,5z`, '#ffc658') + '</g>' +
      `<g stroke="${INK}" stroke-width=".4" stroke-linejoin="round">` + E(ix, 86.4, 5.2, 2, '#bfeef0', FLAT) + E(ix, 86, 3.8, 1.4, '#ffe2a0') +
      L(`M${ix},86q-.4,-3 .8,-5.6`, '#a8744f', .8) + P(`M${ix + .8},-0q-3.4,-1.6 -4.6,1q2.6,-.8 4.6,-1q3.2,-1.6 4.8,.8q-2.6,-.6 -4.8,-.8z`, '#3faa63', `transform="translate(0 80.4)"`) + '</g>';

    out += `<path class="island-foam" d="${land.d}" ${scaled(1.075)}/>` +
      `<path d="${land.d}" fill="#bfeef0" ${scaled(1.055)}/><path d="${land.d}" fill="#ffe6ac"/>` +
      `<path d="${land.d}" fill="#86d58a" ${scaled(.945)}/><path d="${land.d}" fill="#9be08f" ${scaled(.9)} opacity=".75"/>`;

    // Sandy trail linking the landmarks in walking order.
    const order = spots.length === 4 ? [0, 1, 3, 2] : spots.map((_, i) => i);
    const stops = order.map(i => [spots[i].x, spots[i].y + 3]), trail = [];
    let d = '';
    stops.forEach((b, i) => {
      if (!i) { d = `M${b}`; return; }
      const a = stops[i - 1], flip = i % 2 ? 1 : -1;
      const ctrl = [(a[0] + b[0]) / 2 + flip * (a[1] - b[1]) * .25, (a[1] + b[1]) / 2 + flip * Math.abs(a[0] - b[0]) * .16];
      d += `Q${ctrl.map(n => n.toFixed(1))} ${b}`;
      for (let t = 0; t <= 1; t += .05) {
        trail.push([(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * ctrl[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * ctrl[1] + t * t * b[1]]);
      }
    });
    if (d) out += `<path d="${d}" class="island-trail"/><path d="${d}" class="island-steps"/>`;

    // Foliage on free grass, drawn back to front.
    const plants = [];
    for (let i = 0; i < 420 && plants.length < 34; i++) {
      const x = land.cx + (rand() * 2 - 1) * land.rx, y = land.cy + (rand() * 2 - 1) * land.ry;
      if (!inside(x, y - 1, .84) || y < 31) continue;
      if (spots.some(s => Math.abs(x - s.x) < 20.5 && y > s.y - 20 && y < s.y + 15)) continue;
      if (trail.some(p => Math.hypot(p[0] - x, p[1] - y) < 4.6) || plants.some(p => Math.hypot(p.x - x, (p.y - y) * 1.6) < 5.4)) continue;
      plants.push({ x: +x.toFixed(1), y: +y.toFixed(1), kind: rand(), size: .62 + rand() * .3 });
    }
    plants.sort((a, b) => a.y - b.y);
    out += `<g stroke="${INK}" stroke-width=".35" stroke-linejoin="round">`;
    for (const p of plants) {
      out += E(p.x, p.y, 3.2 * p.size, .9 * p.size, '#3f8a5c33', FLAT);
      if (p.kind < .34) out += roundTree(p.x, p.y, p.size, p.kind < .17 ? '#58b86b' : '#46a877');
      else if (p.kind < .58) out += pine(p.x, p.y, p.size * .62);
      else if (p.kind < .76) out += E(p.x, p.y - 1.2, 2.8 * p.size, 1.9 * p.size, '#4fb06a') + C(p.x - .8, p.y - 1.6, .5, '#fff3a8', FLAT) + C(p.x + 1, p.y - 1, .5, '#ffb3c8', FLAT);
      else if (p.kind < .93) out += flower(p.x - 1.6, p.y, '#f29ac0') + flower(p.x + .2, p.y + .6, '#ffc658') + flower(p.x + 1.9, p.y - .2, '#fff');
      else out += E(p.x, p.y - .9, 2.2 * p.size, 1.4 * p.size, '#b3bfcd') + E(p.x + 1.6, p.y - .4, 1.2 * p.size, .9 * p.size, '#c9d4de');
    }
    return out + '</g>';
  }

  function spotArt(place, here) {
    const name = String(place.name).replace(/[&<>"]/g, ch => `&#${ch.charCodeAt(0)};`);
    const width = Math.max(15, name.length * 2.5 + 6);
    return `<svg viewBox="-19 -24 38 32" aria-hidden="true">` +
      (here ? E(0, .4, 17.6, 4.4, '#fff3a8', 'class="island-glow"') : '') + E(0, .4, 15, 3.2, '#74c97b') +
      `<g stroke="${INK}" stroke-width=".45" stroke-linejoin="round">${(landmarks[place.id] || fallback)()}</g>` +
      (here ? mochi : '') +
      `<rect class="island-plate" x="${-width / 2}" y="1.7" width="${width}" height="6" rx="3"/>` +
      `<text class="island-name" y="6.15">${name}</text></svg>`;
  }

  window.islandMap = (root, entries, currentId, open) => {
    const list = entries.slice(0, 4);
    root.classList.add('island-map');
    root.textContent = '';
    const sea = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    sea.setAttribute('class', 'island-sea');
    sea.setAttribute('aria-hidden', 'true');
    root.append(sea);
    const buttons = list.map(place => {
      const el = document.createElement('button');
      el.className = 'island-spot' + (place.id === currentId ? ' island-here' : '');
      el.setAttribute('aria-label', place.name);
      el.innerHTML = spotArt(place, place.id === currentId);
      el.onclick = () => open(place);
      root.append(el);
      return el;
    });
    let drawn = 0;
    const layout = () => {
      const box = root.getBoundingClientRect();
      if (!box.height || !list.length) return;
      const W = Math.round(Math.min(240, Math.max(125, 100 * box.width / box.height)));
      if (W === drawn) return;
      drawn = W;
      const spots = layouts[list.length].map(([x, y]) => ({ x: Math.round(W * x), y }));
      sea.setAttribute('viewBox', `0 0 ${W} 100`);
      sea.setAttribute('preserveAspectRatio', 'xMidYMid slice');
      sea.innerHTML = backdrop(W, spots, list.map(place => place.id).join());
      buttons.forEach((el, i) => {
        el.style.left = (spots[i].x - 19) / W * 100 + '%';
        el.style.top = spots[i].y - 24 + '%';
        el.style.width = 38 / W * 100 + '%';
      });
    };
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(root);
    return ()=>observer.disconnect();
  };
})();
