// Le tane dei boss: rimessa sullo stagno, fucina nella roccia, scafo rovesciato, castello. Ognuna si riconosce dal profilo e parla del suo mondo e del suo kart.
// Ciò che hanno in comune sta in dens.js.
import { Model, mat } from './solid.js';
import { hash2 } from './pix.js';
import { grain, rock } from './scenery-nature.js';
import { ring } from './objects.js';
import { GOLD, steel, dark, wood, every, boards, inside } from './dens.js';

/** Valle Verde: capanna di assi col tetto di paglia, sullo stagno. */
function rimessa({ open, won }) {
  const m = new Model(), straw = mat('#e0b354'), reed = grain(2, 0.28, 0.7, 3), plank = wood(), beam = wood('#6e4630'), water = mat('#4aa6dc', { shiny: 1 });
  m.box(plank, 0, 16, 27, 112, 34, 54, { tex: boards(8) }); m.prism(plank, 0, 0, 50, [[-58, 0], [58, 0], [0, 61]], 3, { tex: boards(7, 'z') });
  const run = Math.hypot(66, 71), tilt = Math.atan2(71, 66) * 180 / Math.PI;
  m.pair((s) => {
    m.box(straw, s * 33, 12, 77.5, run, 50, 13, { b: 2, rot: [0, s * tilt, 0], tex: (x, y, z) => (every(x * s + 200, 18, 1.6) ? -2 : reed(z * 2, y, x)) });
    m.box(beam, s * 36, -3, 24, 5, 4, 48); m.cyl(beam, s * 53, -4, 24, 3, 48);
  });
  m.box(beam, 0, -4, 49, 112, 4, 5, { b: 0.6 });
  // Il nido in cima, con le uova: una d'oro quando il boss è battuto.
  m.ball(mat('#8a5a34'), 0, -6, 119, 17, 12, 9, { cut: [[0, 0, 1, 1.4]], tex: (x, y, z) => (Math.sin(x * 1.9 + z * 2.6) > 0.5 ? 1 : Math.sin(x * 1.3 - z * 3) > 0.6 ? -2 : 0) });
  for (const [x, c] of [[-6, '#fbf4e2'], [5.4, won ? GOLD : '#f2e6cc']]) m.ball(mat(c, { shiny: won ? 1 : 0 }), x, -5, 122.4, 4.6, 4.6, 6);
  inside(m, [[-33, 0], [33, 0], [33, 46], [-33, 46]], open, '#ffd98a');
  if (open) {
    m.pair((s) => m.box(plank, s * 38, -8, 23, 9, 2, 44, { tex: boards(4) }));
    m.pair((s) => { m.chain(wood('#c89458'), [[s * 20, -5, 3, 1.1], [s * 27, -5, 32, 1.1]]); m.ball(mat('#e8503c'), s * 28, -5, 36, 3, 1, 6); });
    m.ball(mat('#5aa0d8', { shiny: 1 }), 0, -6, 12, 17, 4, 11, { cut: [[0, 0, 1, 0]] }); m.box(mat('#fbf8f0'), 0, -6, 12.6, 36, 8, 2.6, { b: 1 }); for (let i = 0; i < 5; i++) m.ball(mat('#ffffff', { contrast: 0.5 }), i * 6 - 12, -7, 15 + (i % 2) * 3, 4);
  } else {
    const planks = boards(8); m.box(wood('#8c5c3a'), 0, -5, 23, 64, 2, 46, { tex: (x, y, z, f) => (Math.abs(x) < 0.8 ? -3 : planks(x, y, z, f)) });
    m.pair((s) => m.box(wood('#c89458'), 0, s < 0 ? -8 : -7, 23, 70, 2, 7, { rot: [0, s * 30, 0], tex: (x) => (Math.abs(Math.abs(x) - 31) < 1.2 ? -3 : 0) }));
  }
  // Ai lati il salvagente e la tinozza appesa; ai piedi l'acqua, con canne e ninfee.
  for (let i = 0; i < 12; i++) ring(m, mat(i % 3 ? '#fbf8f0' : '#e8483a', { shiny: 1 }), -47, -7, 29, 7, 2.8, { n: 1, a0: i * Math.PI / 6, a1: (i + 1) * Math.PI / 6 });
  m.chain(beam, [[47, -7, 46, 0.8], [47, -7, 34, 0.8]]); m.ball(mat('#5aa0d8', { shiny: 1 }), 47, -8, 31, 10, 4, 11, { cut: [[0, 0, 1, 0]] }); m.box(mat('#fbf8f0', { shiny: 1 }), 47, -8, 31.6, 22, 9, 2.6, { b: 1 }); m.pair((s) => m.ball(mat(GOLD, { shiny: 1 }), 47 + s * 6, -9, 21.4, 2, 2, 2.6));
  m.pair((s) => {
    m.ball(water, s * 51, -14, 0, 18, 9, 5.4, { tex: (x, y, z) => (every(z + x * 0.1 + 40, 2.4, 0.7) ? 1 : 0) });
    m.ball(mat('#5cb848'), s * 47, -21, 3, 6, 3, 1.4); m.ball(mat('#ff9ac0'), s * 47, -21, 5.6, 2.8, 2, 2.4); m.ball(mat('#ffe27a'), s * 47, -22, 7, 1.2);
    for (let i = 0; i < 6; i++) { const x = s * (56 + i * 2), h = 18 + hash2(i, s + 4) * 18; m.chain(mat(i % 2 ? '#7a9c3c' : '#96b048'), [[x, -11 - i % 3, 0, 1.2], [x + s * 1.2, -11 - i % 3, h, 0.8]]); if (i % 2) m.chain(mat('#7a4c30'), [[x + s * 1.5, -11, h - 2, 2], [x + s * 1.9, -11, h + 5, 1.8]]); }
  });
  m.box(mat(won ? GOLD : '#c89458', { shiny: +!!won }), 0, -17, 75, 50, 5, 50, { b: 2, tex: won ? null : boards(8.4, 'z') }); m.box(dark(), 0, -20, 75, 43, 2, 43);
  return { m, z: 75, size: 40, sign: { x: 30, z: 101, q: 5, lock: 25 } };
}

/** Isole Estreme: testa di drago scavata nella roccia nera, col fuoco in gola. */
function fucina({ open, won }) {
  const m = new Model(), bone = mat('#efe3c6'), stone = '#5a4c5c', hot = open ? mat('#ff8a2a', { glow: 3 }) : mat('#a03c2a', { glow: 1 }), rough = grain(3, 0.1, 1.4);
  const veins = (x, y, z, f) => (f >= 0 && Math.abs(Math.sin(x * 0.2 + Math.sin(z * 0.23) * 1.5)) < 0.13 ? hot : rough(x, y, z));
  rock(m, stone, 0, 18, 42, 60, 26, 60, { seed: 4, n: 22, tex: veins }); m.pair((s) => { rock(m, '#4c4050', s * 46, 6, 14, 24, 20, 34, { seed: 7 + s, n: 16, tex: veins }); rock(m, '#6a5a6a', s * 31, 2, 62, 15, 14, 13, { seed: 3 + s, tex: rough }); });
  // Camino di mattoni e fumo.
  m.box(mat('#7a4c48'), -39, 22, 90, 17, 16, 40, { b: 0.8, tex: (x, y, z) => (every(z + 60, 6, 1) || every(x + (Math.floor((z + 60) / 6) & 1) * 4 + 60, 8, 1) ? -2 : 0) }); m.box(mat('#4c4050'), -39, 22, 109, 22, 20, 5, { b: 1 });
  if (open) for (const [x, z, r] of [[-41, 114, 6.4], [-34, 117, 5], [-44, 121, 4.6], [-36, 124, 3]]) m.ball(mat('#a89cae', { contrast: 0.7 }), x, 22, z, r);
  m.pair((s) => {
    m.chain((t) => (t > 0.3 && t < 0.5 ? mat(won ? GOLD : '#6e5a50', { shiny: +!!won }) : bone), [[s * 40, 4, 74, 8.4], [s * 53, 2, 83, 7.6], [s * 62, 0, 97, 6], [s * 64, -2, 112, 4], [s * 58, -3, 126, 1]]);
    m.ball(mat('#1c1420'), s * 37, -10, 63, 9, 4, 6, { rot: [0, s * -20, 0] }); m.ball(open ? mat('#ffb02e', { glow: 3 }) : mat('#5c3a3c'), s * 36, -13, 62, 6, 2, 3.6, { rot: [0, s * -20, 0], tex: (x) => (Math.abs(x) < 1.1 ? mat('#1c1420') : 0) });
  });
  const jaw = [[-35, 0], [35, 0], [37, 24], [24, 46], [-24, 46], [-37, 24]];
  inside(m, jaw, open, '#f0641e', -13);
  m.chain(mat('#6a5a6a'), [[-39, -13, 0, 6], [-41, -13, 24, 6], [-26, -13, 49, 6], [0, -14, 53, 6.4], [26, -13, 49, 6], [41, -13, 24, 6], [39, -13, 0, 6]], { tex: rough });
  for (const [x, h] of [[-26, 15], [-15, 11], [-5, 8], [5, 8], [15, 11], [26, 15]]) m.cone(bone, x, -19, 49 - Math.abs(x) * 0.14 - h / 2, 4.6, h, { rot: [180, 0, 0] });
  m.pair((s) => m.cone(bone, s * 33, -19, 8, 5, 17));
  if (open) { // il focolare: fiamme e, davanti, brace
    for (const [x, h, r] of [[-19, 19, 7], [-7, 30, 8], [8, 25, 8], [20, 17, 6]]) for (const [k, y, c] of [[1, -15, '#ffb52e'], [0.58, -18, '#fff0a8']]) m.chain(mat(c, { glow: 3, contrast: 0.5 }), [[x, y, 2, r * k], [x + 2, y, h * k * 0.4, r * k * 0.8], [x - 1, y, h * k * 0.72, r * k * 0.42], [x + 1.6, y, h * k, 0.4]]);
    m.ball(mat('#ff6a1e', { glow: 3 }), 0, -18, 0, 25, 5, 4, { tex: grain(2.4, 0.3) });
  } else {
    for (let i = -3; i <= 3; i++) m.cyl(steel(), i * 9.6, -16, 21, 2, 42); for (const z of [10, 32]) m.box(dark(), 0, -18.4, z, 70, 2.4, 5, { b: 0.6, tex: (x) => (every(x + 204.8, 9.6, 2.4) ? 2 : 0) });
  }
  // Incudine sul ceppo e secchio delle braci.
  m.cyl(wood('#7a5038'), 56, -22, 6, 8, 12, { tex: (x, y, z, f) => (f >= 0 ? 1 : 0) }); m.box(steel(), 56, -22, 15, 9, 7, 6, { tx: 1.4 }); m.box(steel(), 55, -22, 20, 22, 8, 5, { b: 1 }); m.cone(steel(), 41, -22, 20.4, 2.6, 8, { rot: [0, -90, 0] });
  m.cyl(dark(), -55, -20, 7, 7, 14, { r2: 9 }); for (const [x, z] of [[-59, 14], [-52, 14.6], [-55.4, 16.4]]) m.ball(hot, x, -21, z, 4.4, 4, 3.4);
  m.box(mat(won ? GOLD : '#4a4658', { shiny: 1 }), 0, -16, 86, 51, 5, 51, { b: 2 }); m.box(dark(), 0, -19, 86, 43, 2, 43); for (const s of [-1, 1]) for (const z of [64, 108]) m.ball(won ? mat('#fff3b0', { shiny: 1 }) : hot, s * 21, -19, z, 1.7);
  return { m, z: 86, size: 40, sign: { x: 30, z: 112, q: 5, lock: 22 } };
}

/** Terre Mutanti: uno scafo rovesciato sulla sabbia, con chi lo abita che esce dalle falle. */
function relitto({ open, won }) {
  const m = new Model(), red = mat('#c8483c'), teal = mat('#2f8c96'), cream = mat('#f0e6cc'), skin = mat('#e276b4', { shiny: 1 }), cup = mat('#ffd0e6'), weed = mat('#4c9a4a'), brass = mat(GOLD, { shiny: 2 }), worn = grain(3, 0.12, 2.4);
  // Chiglia in alto: carena rossa, riga di galleggiamento, e il bordo verde a terra.
  m.ball(red, 3, 16, 6, 66, 28, 66, { cut: [[-1, 0, 0, 57], [0, 0, -1, 6], [0, -1, 0, 19]], tex: (x, y, z) => { const h = z + x * 0.05; return h > 22 && h < 28 ? cream : every(h + 200, 8, 1) ? (h < 22 ? mat('#1f6672') : -2) : h < 22 ? teal : worn(x, y, z); } });
  m.chain(wood('#7a5038'), [[-54, 8, 58, 3], [-30, 8, 71, 3], [6, 8, 74, 3], [36, 8, 64, 3], [56, 8, 42, 3], [68, 6, 6, 3]]);
  m.box(wood('#7a5038'), -59, 10, 74, 15, 4, 30, { b: 1.4, tex: boards(7, 'z') }); m.cyl(steel(), -47, 6, 80, 1.6, 12, { axis: 'x' }); m.ball(brass, -43, 2, 80, 3); for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3 + 0.5; m.ball(brass, -43 + Math.cos(a) * 6.4, 2, 80 + Math.sin(a) * 6.4, 5.6, 1.6, 3.2, { rot: [0, -a * 180 / Math.PI, 0] }); }
  const tentacle = (pts) => { m.chain(skin, pts); pts.forEach(([x, y, z, r], i) => { const n = pts[i + 1]; if (n) for (const k of [0.2, 0.7]) m.ball(cup, x + (n[0] - x) * k, y - r * 0.82, z + (n[2] - z) * k, r * 0.42, r * 0.4, r * 0.42); }); };
  tentacle([[54, -10, 0, 7.4], [62, -11, 14, 6.6], [61, -11, 32, 5.8], [52, -10, 46, 5], [56, -10, 62, 4.2], [64, -10, 66, 3.2], [66, -10, 57, 2.4], [61, -10, 55, 1.6]]);
  tentacle([[-54, -10, 0, 7], [-62, -11, 10, 6.2], [-63, -11, 26, 5.4], [-56, -10, 37, 4.4], [-59, -10, 49, 3.4], [-65, -10, 48, 2.4], [-64, -10, 42, 1.6]]);
  tentacle([[42, 20, 48, 6], [50, 18, 74, 5.2], [44, 16, 92, 4.4], [51, 16, 106, 3.4], [59, 16, 104, 2.6], [57, 16, 97, 1.8]]);
  const gash = [[-32, 0], [32, 0], [34, 26], [21, 43], [-17, 45], [-34, 30]];
  inside(m, gash, open, '#ffd98a', -7);
  for (const [x, z, a, l] of [[-35, 16, 86, 36], [35, 13, 94, 30], [-27, 38, -44, 26], [29, 35, 50, 25], [1, 46, 3, 42]]) m.box(wood('#8c6a4e'), x, -9, z, l, 3, 6, { b: 0.8, rot: [0, a, 0], tex: boards(5, 'z') });
  if (open) { // la cambusa: lanterna, forziere e un galleggiante
    m.chain(dark(), [[0, -9, 44, 0.7], [0, -9, 36, 0.7]]); m.ball(mat('#fff3b0', { glow: 5 }), 0, -9, 32, 5); m.box(brass, 0, -9, 37.6, 8, 4, 2);
    m.box(wood('#a8683c'), -14, -9, 7, 24, 4, 14, { b: 1, tex: (x) => (Math.abs(Math.abs(x) - 7) < 1.4 ? brass : 0) }); m.ball(brass, -14, -9, 15, 10, 2, 4); m.ball(mat('#e8483a', { shiny: 1 }), 18, -9, 8, 8, 3, 8, { tex: (x, y, z) => (Math.abs(z) < 2 ? cream : 0) });
  } else {
    const worn = grain(3, 0.12, 3);
    for (const [z, a, c] of [[8, 3, '#a88462'], [20, -4, '#94714f'], [33, 2, '#a88462']]) m.box(wood(c), 0, -11, z, 68, 2.4, 10, { b: 0.6, rot: [0, a, 0], tex: (x) => (Math.abs(Math.abs(x) - 32) < 1.2 ? -3 : worn(x, 0, 0)) });
    m.pair((s) => tentacle([[s * 46, -15, 2, 6], [s * 30, -17, 11, 5.4], [s * 8, -17, 25, 4.6], [s * -10, -17, 37, 3.8], [s * -22, -17, 40, 2.8], [s * -26, -17, 34, 1.8]]));
  }
  m.pair((s) => { ring(m, brass, s * 47, -8, 30, 7, 1.9, { n: 12 }); m.cyl(open ? mat('#ffe9a0', { glow: 4 }) : mat('#28405a', { shiny: 1 }), s * 47, -6, 30, 6.4, 2, { axis: 'y' }); });
  // Alghe che colano dalla chiglia, denti di cane, boe e una stella di mare.
  for (const [x, z, h] of [[-38, 64, 18], [-31, 68, 11], [34, 63, 15], [26, 68, 9]]) m.chain(weed, [[x, -4, z, 2.2], [x + 1.6, -7, z - h * 0.5, 2], [x - 0.6, -9, z - h, 1]]);
  for (const [x, z] of [[-48, 43], [-43, 46], [44, 45], [-41, 14], [40, 12]]) m.ball(cream, x, -5, z, 2.2, 3, 2);
  m.ball(mat('#ecd49a'), 0, -10, 0, 66, 13, 3.4, { tex: grain(3, 0.12, 2) });
  m.ball(mat('#ff8a3a', { shiny: 1 }), -47, -22, 7, 8, 8, 8, { tex: (x, y, z) => (Math.abs(z) < 2 ? cream : 0) }); m.cyl(dark(), -47, -22, 16, 1.6, 4);
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 + 0.3; m.chain(mat('#ffb03a'), [[47, -24, 6, 2.6], [47 + Math.cos(a) * 7, -24, 6 + Math.sin(a) * 6, 1.2]]); }
  // L'insegna è la ruota del timone.
  const rim = won ? mat(GOLD, { shiny: 1 }) : wood('#9a6238');
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + Math.PI / 8, c = Math.cos(a), s = Math.sin(a); m.chain(rim, [[c * 22, -10, 93 + s * 22, 2], [c * 31, -10, 93 + s * 31, 2], [c * 35, -10, 93 + s * 35, 2.6]]); }
  ring(m, rim, 0, -11, 93, 27.5, 3.4, { n: 20 }); m.box(rim, 0, -12, 93, 43, 5, 43, { b: 1.4 }); m.box(dark(), 0, -15, 93, 38, 2, 38);
  return { m, z: 93, size: 36, sign: { x: 32, z: 111, q: 5, lock: 22 } };
}

/** Valle Verde, in fondo alla stanza delle gemme: il castello di Chonk. Il mastio ha le orecchie, le torri sono tiragraffi, davanti ci sono i cuscini. `keys`: quante delle tre serrature sono accese. */
function castello({ open, won, keys = 0 }) {
  const m = new Model(), stone = mat('#8d83a0'), low = mat('#776d8c'), gold = mat(GOLD, { shiny: 2 }), roof = mat('#a83a68'), rope = mat('#d9b27c'), silk = mat('#6a3fa8'), worn = grain(4, 0.12);
  const brick = (x, y, z, f) => (f < 2 ? worn(x, y, z) : every(z + 200, 10, 1.2) || every(x + (Math.floor((z + 200) / 10) & 1) * 8 + 200, 16, 1.2) ? -2 : worn(x, y, z));
  const round = (x, y, z) => (every(z + 200, 10, 1.2) || every(Math.atan2(y, x) * 19 + (Math.floor((z + 200) / 10) & 1) * 8 + 200, 16, 1.4) ? -2 : worn(x, y, z));
  // Il mastio: largo, con due orecchie e la corona.
  m.box(stone, 0, 20, 52, 92, 30, 104, { b: 2, tex: brick }); m.box(low, 0, 20, 104, 98, 34, 6, { b: 1.4 });
  m.pair((s) => { m.prism(stone, s * 32, 18, 107, [[-15, 0], [15, 0], [s * 7, 21]], 12, { tex: worn }); m.prism(mat('#f0a0b4'), s * 32.6, 11, 108, [[-8, 0], [8, 0], [s * 4.4, 13]], 3); });
  m.box(gold, 0, 14, 110, 32, 12, 7, { b: 1 }); for (const x of [-13, -4.4, 4.4, 13]) { m.cone(gold, x, 14, 118, 4, 11); m.ball(mat('#ff5a7a', { shiny: 2 }), x, 7.6, 110, 1.7); }
  // Le mura, con i merli.
  m.box(stone, 0, 4, 31, 124, 16, 62, { b: 1.4, tex: brick }); m.pair((s) => { for (const x of [39, 52]) m.box(stone, s * x, 4, 66, 8, 16, 9, { b: 1.2 }); m.box(stone, s * 98, 8, 20, 26, 16, 40, { b: 1.4, tex: brick }); for (const x of [98, 108]) m.box(stone, s * x, 8, 43, 6.6, 16, 8, { b: 1.2 }); });
  // Le torri: corda da graffiare in basso, lo stendardo con la zampa, una finestra e il tetto a punta.
  m.pair((s) => {
    m.cyl(stone, s * 76, 2, 45, 19, 90, { tex: round }); m.cyl(rope, s * 76, 2, 17, 20.6, 30, { tex: (x, y, z) => (every(z + Math.atan2(y, x) * 0.6 + 60, 3.4, 1) ? -2 : 0) }); m.cyl(low, s * 76, 2, 3, 23, 6);
    m.cyl(low, s * 76, 2, 90, 23, 7, { r2: 24 }); m.cone(roof, s * 76, 2, 109, 24, 32, { tex: (x, y, z) => (every(z + 60, 6, 1.1) ? -2 : 0) }); m.ball(gold, s * 76, 2, 126, 3);
    m.prism(silk, s * 76, -18.4, 58, [[-10, 16], [10, 16], [10, -12], [0, -19], [-10, -12]], 2); m.box(gold, s * 76, -19, 74, 24, 3, 3, { b: 0.6 });
    m.ball(gold, s * 76, -20, 53, 5, 1.4, 4.2); for (const [x, z] of [[-5.6, 59.4], [0, 62], [5.6, 59.4]]) m.ball(gold, s * 76 + x, -20, z, 2.2, 1.4, 2.6);
    m.box(open ? mat('#ffe08a', { glow: 4 }) : mat('#28233a'), s * 76, -17.4, 82, 7, 3, 8, { b: 1 });
  });
  // L'ingresso: fuori è buio con la grata, dentro c'è il suo divano.
  const arch = [[-33, 0], [33, 0], [33, 34], [24, 46], [0, 51], [-24, 46], [-33, 34]], way = [[-37, -10, 0, 5], [-37, -10, 35, 5], [-26, -10, 50, 5], [0, -10, 55, 5.4], [26, -10, 50, 5], [37, -10, 35, 5], [37, -10, 0, 5]];
  inside(m, arch, open, '#ffcf7a', -7); m.chain(low, way, { tex: worn });
  if (open) {
    const sofa = mat('#c8406a', { shiny: 1 }), seat = mat('#e8628a', { shiny: 1 });
    m.box(sofa, 0, -9, 19, 46, 3, 22, { b: 3 }); m.box(seat, 0, -11, 11, 40, 4, 9, { b: 2 }); m.pair((s) => { m.ball(sofa, s * 23, -12, 14, 5, 4, 8); m.box(sofa, s * 23, -12, 6, 9, 5, 12, { b: 1.4 }); m.ball(gold, s * 10, -11, 24, 1.3); });
    m.box(mat('#d8402e'), 0, -13, 3, 60, 4, 6, { tex: (x, y, z) => (z > 1.4 ? mat(GOLD) : 0) });
  } else {
    for (let i = -3; i <= 3; i++) m.cyl(steel(), i * 9.4, -11, 24, 1.8, 48 - Math.abs(i) * 2.6); for (const z of [12, 34]) m.box(dark(), 0, -12.6, z, 66, 2, 4, { b: 0.6 });
  }
  // Tre serrature sopra all'arco: una chiave, una luce.
  for (let i = -1; i <= 1; i++) { const on = i + 1 < keys, x = i * 21, z = 61 - Math.abs(i) * 6; m.cyl(on ? gold : mat('#5c5670', { shiny: 1 }), x, -13, z, 7, 5, { axis: 'y' }); const hole = on ? mat('#fff3b0', { glow: 4 }) : mat('#1c1828'); m.ball(hole, x, -16, z + 1.4, 2.4, 1.2, 2.4); m.box(hole, x, -16, z - 2, 2.2, 1.6, 5); }
  // Ai lati i cuscini in pila, un gomitolo, e la coda di chi dorme sulle mura.
  const pillow = (x, z, c, w = 13) => { m.box(mat(c), x, -22, z, w * 2, 14, 8, { b: 3.4 }); m.pair((s) => m.ball(gold, x + s * w, -25, z, 1.8)); };
  pillow(-54, 4.4, '#4a8ad8', 14); pillow(-53, 12, '#f0b23c', 12); pillow(-55, 19, '#e8628a', 10);
  m.ball(mat('#5ac0a0'), 53, -24, 9, 10, 9, 9.4, { tex: (x, y, z) => (every(x + z * 0.7 + 60, 3.6, 1) ? -2 : every(z - x * 0.4 + 60, 7, 1) ? 1 : 0) }); m.chain(mat('#5ac0a0'), [[58, -27, 2, 1.1], [68, -28, 1.4, 1.1], [73, -29, 2.4, 1.1], [80, -28, 1.2, 1.1]]);
  m.chain((t) => mat(Math.floor(t * 11) % 2 ? '#8a7258' : '#cdb594'), [[40, 2, 69, 4.4], [45, -7, 69, 4.6], [47.5, -12, 63, 4.8], [48, -14, 56, 4.8], [47, -14, 49, 4.7], [46, -14, 42, 4.6], [47.5, -14, 35, 4.4], [52, -14, 30.5, 4], [57.5, -14, 31.5, 3.6], [59, -14, 36, 3]]);
  m.box(won ? gold : low, 0, -2, 84, 47, 5, 47, { b: 2 }); m.box(dark(), 0, -5, 84, 41, 2, 41);
  return { m, z: 84, size: 38, sign: { x: 28, z: 104, q: 5, lock: 24 } };
}

/** Le tane per id del rivale: ({open, won, keys}) → { m: il modello, z, size: altezza del centro e lato del ritratto, sign: dove va il segno dello stato {x, z, q: pixel per punto, lock: altezza del lucchetto} }. */
export const DENS = { oca: rimessa, drago: fucina, polpo: relitto, chonk: castello };
