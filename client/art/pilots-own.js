// I 18 pets di Herdr Pets (© 2026 Giulio Capecchi, licenza MIT) come solidi: ognuno si riconosce dalla sagoma anche visto da dietro.
// Origine del pilota = seduta; y avanti. Gruppi: 'pilot' (busto e braccia) e 'head' (testa e ciò che le sta attaccato).
// Ogni pet: z = altezza della testa sulla seduta, hat = appoggio del cappello, body e head = costruttori. Le tinte oltre a
// CHARACTERS.colors vengono dalla tavolozza dello sprite originale.
// neck = collo sulla seduta [z, raggio, spessore della schiena (guscio e ali compresi), larghezza del mantello]; shine = tinte shiny:
// turn = gradi di rotazione; grey = [croma, tinta in gradi, scarto di luce] per i pets bianchi e grigi, che ruotando non cambierebbero.
// portraitBody: nel ritratto piccolo entra anche il busto.
import { mat } from './solid.js';
import { shade, hex } from './pix.js';
import { addEyes } from './looks.js';

const INK = () => mat('#1b1d2a', { shiny: 1 });
const WHITE = () => mat('#ffffff');
const PINK = '#f08a9a';
const dim = (c, d = -0.12) => mat(shade(hex(c), d));

/** Braccia dalla spalla al volante, con le mani. */
const arms = (m, col, glove, { w = 4.6, r = 1.5, grip = [3.3, 7.6, 5.2], z = 6 } = {}) => m.pair((s) => {
  m.chain(col, [[s * w, 0.6, z, r * 1.1], [s * (w + 1.3), 3.4, z - 1.8, r], [s * grip[0], grip[1] - 1, grip[2], r * 0.95]]);
  m.ball(glove, s * grip[0], grip[1], grip[2], r * 1.25);
});
/** Ali piegate fino al volante; band = colore delle penne lungo il bordo basso. */
const wings = (m, col, band, { w = 5.6, r = 1.7, h = 2.7, l = 5.2, z = 4.8 } = {}) => m.pair((s) => {
  m.ball(col, s * w, 2.6, z, r, l, h, { rot: [4, 0, s * 20], tex: (x, y, q) => (q < -h * 0.12 - y * 0.12 ? band : 0) });
});
const feet = (m, col, x = 3, y = 6, z = 0.6) => m.pair((s) => m.ball(col, s * x, y, z, 1.9, 2.5, 0.9));
/** Bocca piccola e scura, come i due pixel dello sprite. */
const mouth = (m, y, z, w = 1.3, h = 0.6, col = '#1b1d2a') => m.ball(mat(col), 0, y, z, w, 0.6, h);

/** Pelo ispido sul dorso: ciocche corte e dritte, più scure, dietro a y e sotto a z. */
const fur = (back, up) => (x, y, z) => {
  if (y > back || z > up) return 0;
  const col = Math.floor((x + 40) / 1.3), row = (z + 40 + (col % 3) * 1.5) / 4.4;
  return col & 1 && row % 1 < 0.52 ? -1 : 0;
};

export const PILOTS = {
  anatra: {
    z: 12.6, hat: { at: [0, -0.4, 5.3], halo: 1.4 },
    neck: [7.8, 5.2, 5.2], shine: { turn: 150 },
    body(m, [a, b, c]) {
      const f = mat(a, { contrast: 0.72 }), gold = mat('#e0ac1c', { contrast: 0.72 });
      m.ball(f, 0, -0.2, 3.6, 5.8, 4.7, 5); m.ball(mat(b), 0, 1.6, 3.4, 4, 3.6, 4);
      wings(m, f, gold);
      m.cone(f, 0, -5.4, 5, 3.2, 6.4, { rot: [38, 0, 0], flat: 0.55 });
      feet(m, mat(c, { shiny: 1 }));
    },
    head(m, [a, b, c], look) {
      const f = mat(a, { contrast: 0.72 }), o = mat(c, { shiny: 1 });
      m.ball(f, 0, 0, 0, 6.6, 6.3, 6.3);
      m.pair((s) => m.ball(mat(b), s * 3.8, 3.6, -2.4, 1.9, 1.6, 1.4));
      m.ball(dim(c), 0, 6.6, -2.2, 2.5, 3, 0.9);
      m.ball(o, 0, 7, -1.3, 3.1, 3.9, 1.1); m.ball(o, 0, 5.6, -0.7, 2, 2.4, 1.5);
      if (!look.hat || look.hat === 'halo') m.chain(f, [[0, -1, 5.6, 1.5], [0, -2.6, 7.4, 1.1], [0, -4.2, 7.6, 0.5]]);
      addEyes(m, look.eyes, { on: [0, 0, 0, 6.6, 6.3, 6.3], x: 3.3, z: 1.6 });
    },
  },
  oca: {
    z: 18, hat: { at: [0, 0.4, 3.5], k: 0.84 },
    neck: [7.6, 3.9, 5.2], shine: { turn: -45, grey: [0.105, 5, -0.12] },
    body(m, [a, b, c]) {
      const f = mat(a), g = mat(b);
      m.ball(f, 0, -0.4, 3.4, 6, 4.8, 4.6);
      wings(m, f, g, { w: 6, h: 2.9 });
      m.cone(f, 0, -5.6, 4.6, 3.4, 6, { rot: [52, 0, 0], flat: 0.5 }); m.cone(g, 0, -5.4, 3.8, 3, 5, { rot: [60, 0, 0], flat: 0.4 });
      feet(m, mat(c, { shiny: 1 }));
    },
    head(m, [a, b, c], look) {
      const f = mat(a), o = mat(c, { shiny: 1 });
      m.chain(f, [[0, -0.6, -12, 3.3], [0, -1.6, -7.6, 2.5], [0, -1.2, -3, 2.3], [0, 0, 0, 2.6]]);
      m.ball(f, 0, 0.6, 0.2, 4.5, 5.2, 4.2);
      m.ball(dim(c), 0, 6.8, -1.3, 1.7, 2.7, 0.7); m.ball(o, 0, 7, -0.5, 2.1, 3.7, 1); m.ball(o, 0, 5.4, 0.5, 1.5, 2, 1.5);
      addEyes(m, look.eyes, { on: [0, 0.6, 0.2, 4.5, 5.2, 4.2], x: 2.8, z: 1, r: 1.15, big: 0.96 });
    },
  },
  blob: {
    z: 7.6, hat: { at: [0, -0.4, 7.2], k: 1.05 },
    neck: [4.2, 9.2, 7.4, 13], shine: { turn: 200 },
    body(m, [a, b]) {
      const f = mat(a, { shiny: 1 });
      m.ball(f, 0, 0, 0.8, 9.8, 7, 2);
      m.pair((s) => m.chain((t) => (t > 0.8 ? mat(b, { shiny: 1 }) : f), [[s * 6, 2.4, 5, 2], [s * 5.6, 5, 4.6, 1.8], [s * 3.4, 7.2, 5.2, 1.6]]));
    },
    head(m, [a, b], look) {
      const f = mat(a, { shiny: 1 }), lt = mat(b, { shiny: 1 });
      const shine = (x, y, z) => { const u = x + 4, w = z - 4.6; return (u * 0.75 - w * 0.66) ** 2 / 1.5 + (u * 0.66 + w * 0.75) ** 2 / 6 < 1 || (x - 3.4) ** 2 + (z - 5.4) ** 2 < 0.9 || (y < 0 && (x - 4.8) ** 2 + (z - 1.2) ** 2 < 1.5) ? lt : 0; };
      m.ball(f, 0, 0, 0, 8.7, 6.9, 8, { tex: shine }); m.cyl(f, 0, 0, -3, 9, 6.4, { r2: 8.6, flat: 0.79 });
      mouth(m, 6.7, -0.4, 1.4, 0.8);
      addEyes(m, look.eyes, { on: [0, 0, 0, 8.7, 6.9, 8], x: 3.1, z: 2.4, r: 1.4 });
    },
  },
  gatto: {
    z: 13, hat: { at: [0, 0.6, 4.9], k: 0.82, halo: 3.4 },
    neck: [7.6, 4.8, 4.6], shine: { turn: 150 },
    body(m, [a, b, c]) {
      const f = mat(a), cream = mat(b);
      m.ball(f, 0, 0, 3.6, 4.9, 4.2, 4.8); m.ball(cream, 0, 1.6, 3.4, 3.3, 3.2, 4);
      arms(m, f, cream);
      m.pair((s) => m.ball(cream, s * 3.6, 6, 0.8, 1.7, 2.2, 1.2));
      m.chain((t) => (Math.abs(((t * 3.2) % 1) - 0.5) < 0.17 ? mat(c) : f), [[0.6, -3.6, 1.6, 1.4], [3.4, -7, 1.6, 1.5], [7, -8, 4, 1.6], [8.8, -7.8, 8.4, 1.6], [8, -7.6, 12, 1.6], [9.4, -7.6, 14.2, 1.3]]);
    },
    head(m, [a, b, c], look) {
      const f = mat(a), cream = mat(b), dark = mat(c), pink = mat(PINK);
      // Le tre righe sulla fronte e quelle sulla nuca.
      const stripes = (x, y, z) => (z > 1.8 && y > -1 && (Math.abs(x) < 0.75 || (z > 3.4 && Math.abs(Math.abs(x) - 2.1) < 0.55)) || (y < -1 && z > -2.5 && Math.abs(Math.sin(z * 1.25 + Math.abs(x) * 0.4)) > 0.84 && Math.abs(x) < 4.6) ? dark : 0);
      m.ball(f, 0, 0, 0, 7, 6.2, 5.8, { tex: stripes });
      m.pair((s) => {
        m.cone(f, s * 4.7, -0.2, 6.2, 2.9, 7, { flat: 0.62, rot: [0, s * 13, 0] });
        m.cone(pink, s * 4.6, 0.75, 5.8, 1.7, 5, { flat: 0.5, rot: [0, s * 13, 0] });
        m.ball(cream, s * 1.6, 5.3, -2.3, 2.1, 1.5, 1.5);
        for (const k of [0, 1]) m.box(WHITE(), s * 5.6, 4.9, -1.6 - k * 1.5, 4, 0.35, 0.42, { rot: [0, s * (k * 14 - 8), s * -14] });
      });
      m.ball(pink, 0, 6.9, -1.3, 1, 0.7, 0.75);
      addEyes(m, look.eyes, { on: [0, 0, 0, 7, 6.2, 5.8], x: 3.1, z: 0.8 });
    },
  },
  drago: {
    z: 12.8, hat: { at: [0, 0.8, 5.2], k: 0.8, halo: 3.6 },
    neck: [8.2, 4.8, 5.4], shine: { turn: 150 },
    body(m, [a, b, c]) {
      const f = mat(a), y = mat(b), dk = mat(c);
      m.ball(f, 0, 0, 3.4, 4.9, 4.2, 4.8);
      m.ball(y, 0, 1.7, 3.2, 3.5, 3.1, 4.2, { tex: (x, yy, z) => (Math.abs((z + 20) % 1.8) < 0.5 ? -1 : 0) });
      m.pair((s) => { // ali: una membrana sola con le nervature
        const wing = (x, y, z) => (Math.abs(x - z * 0.32) < 0.45 || Math.abs(x - z * 0.95) < 0.55 ? 1 : 0);
        const pts = [[0, 0], [4.6, -1.4], [9.4, 1.6], [8.6, 7.4], [3.4, 10.6]].map(([x, z]) => [s * x, z]);
        m.prism(dk, s * 1.8, -4.4, 5, pts, 0.9, { rot: [8, 0, s * 12], tex: (x, yy, z) => wing(s * x, yy, z) });
        m.chain(f, [[s * 2, -4.4, 5.2, 0.9], [s * 5.4, -5.6, 15.2, 0.6]]);
        m.ball(dk, s * 3.6, 6.2, 0.8, 1.6, 2.2, 1.2);
      });
      arms(m, f, f, { r: 1.4 });
      m.chain(f, [[0.4, -3.6, 0.6, 2.2], [3.6, -7.6, 0.2, 1.9], [7.8, -9, 1.6, 1.5], [10.4, -9.2, 5, 1.1], [11, -9, 8, 0.5]]);
    },
    head(m, [a, b, c], look) {
      const f = mat(a), horn = mat('#f3e6c4'), dk = mat(c);
      m.ball(f, 0, 0, 0.3, 6.5, 6.2, 5.8);
      m.ball(f, 0, 5.6, -1.7, 4.2, 4.6, 3);
      m.ball(mat(b), 0, 5, -3, 3.8, 4.4, 2.1);
      m.pair((s) => {
        m.ball(INK(), s * 1.5, 9.5, -0.7, 0.6, 0.5, 0.5);
        m.chain(horn, [[s * 3.8, -1.2, 5, 1.6], [s * 5, -2, 8, 1.15], [s * 5, -2.6, 10.8, 0.45]]);
        m.cone(dk, s * 7.4, -0.8, 0.4, 2.3, 4, { flat: 0.4, rot: [-14, s * 72, 0] });
      });
      for (const [yy, z, r] of [[-3.2, 6.4, 1.9], [-5.9, 3.4, 2], [-7, -0.4, 1.7]].slice(look.hat ? 1 : 0)) m.prism(dk, 0, yy, z, [[-r * 1.3, -1.6], [r * 1.3, -1.6], [0, 2.6]], 2, { rot: [0, 0, 90] });
      addEyes(m, look.eyes, { on: [0, 0, 0.3, 6.5, 6.2, 5.8], x: 3, z: 1.9 });
    },
  },
  polpo: {
    z: 12, hat: { at: [0, -0.8, 8.1], k: 1.05 },
    neck: [5.4, 8.4, 7.6, 13], shine: { turn: 170 },
    body(m, [a, b]) {
      const f = mat(a);
      m.ball(f, 0, 0, 3.4, 4.8, 4.2, 4.2);
      m.pair((s) => m.chain((t) => (t > 0.85 ? mat(b) : f), [[s * 4, 1, 4.6, 1.8], [s * 6.4, 4, 4.2, 1.6], [s * 3.6, 7.4, 5.4, 1.4]]));
    },
    head(m, [a, b, c], look) {
      const f = mat(a), lt = mat(b), dk = mat(c);
      const dots = (x, y, z) => (y > 0 ? (x + 3.6) ** 2 + (z - 3.8) ** 2 < 2.4 || (x - 2.6) ** 2 + (z - 4.8) ** 2 < 1.3 : (x - 3.2) ** 2 + (z - 3) ** 2 < 2.6 || (x + 3.4) ** 2 + (z - 2.2) ** 2 < 1.7 || (x + 0.2) ** 2 + (z - 5) ** 2 < 1.4) ? lt : 0;
      m.ball(f, 0, -0.8, 1.8, 7.5, 7, 7.2, { tex: dots });
      m.ball(f, 0, -0.4, -2, 6.9, 6, 4);
      // Tentacoli a frangia tutto attorno, con la punta arricciata in fuori.
      for (const ang of [10, 48, 132, 170, 208, 245, 295, 332]) {
        const p = ang * Math.PI / 180, x = Math.cos(p), y = Math.sin(p);
        m.chain((t) => (t > 0.86 ? dk : f), [[x * 5.2, y * 4.6 - 0.4, -3.4, 1.9], [x * 6.8, y * 6 - 0.4, -6.8, 1.6], [x * 7.4, y * 6.8 - 0.4, -9.6, 1.35], [x * 9.2, y * 8.4 - 0.4, -10.4, 1]]);
      }
      mouth(m, 6, -1.8, 1.4, 0.8, c);
      addEyes(m, look.eyes, { on: [0, -0.8, 1.8, 7.5, 7, 7.2], x: 3, z: -0.8, r: 1.4 });
    },
  },
  gufo: {
    z: 12.6, hat: { at: [0, 0.2, 5.1], k: 0.9, halo: 2.4 },
    neck: [7.6, 6, 5.2, 13], shine: { turn: 195, boost: 1.3 },
    body(m, [a, b, c]) {
      const f = mat(a), dk = mat('#6f4b2e');
      m.ball(f, 0, 0, 3.8, 6, 4.8, 5.4);
      m.ball(mat(b), 0, 1.8, 3.8, 4.2, 3.6, 4.6, { tex: (x, y, z) => (y > 0 && Math.abs(((z + 20) % 2.6) - 1.3) < 0.5 && Math.abs((((x + (Math.floor((z + 20) / 2.6) & 1) * 1.3) + 20) % 2.6) - 1.3) < 0.55 ? dk : 0) });
      m.pair((s) => m.ball(dk, s * 6.6, 1.6, 4.8, 1.9, 5.8, 4.2, { rot: [8, s * -10, s * 18], tex: (x, y, z) => (Math.abs(((y - z * 0.5 + 20) % 2.4) - 1.2) < 0.3 && z < 1.4 ? -2 : 0) }));
      m.prism(dk, 0, -5.2, 2, [[-2.6, 2], [2.6, 2], [3.4, -2.6], [-3.4, -2.6]], 1, { rot: [-24, 0, 0] });
      feet(m, mat(c, { shiny: 1 }), 2.6);
    },
    head(m, [a, b, c], look) {
      const f = mat(a), dk = mat('#6f4b2e');
      m.ball(f, 0, 0, 0, 7.1, 6, 5.8, { tex: (x, y, z) => (y < 0 && Math.abs(((z + 20 + Math.abs(x) * 0.3) % 2.8) - 1.4) < 0.42 && Math.abs(((x + 20.7 + (Math.floor((z + 20 + Math.abs(x) * 0.3) / 2.8) & 1) * 1.4) % 2.8) - 1.4) < 0.8 ? dk : 0) });
      m.pair((s) => {
        m.cone(f, s * 5.8, -0.4, 5.4, 1.9, 8.6, { flat: 0.7, rot: [-6, s * 38, 0], tex: (x, y, z) => (z > 0.6 ? dk : 0) });
        m.ball(mat(b), s * 2.9, 3.2, 0.2, 3.7, 3, 3.7);
        m.ball(mat('#ffffff', { glow: 3 }), s * 2.8, 4.2, 0.3, 3, 2.5, 3);
      });
      m.cone(mat(c, { shiny: 1 }), 0, 6.6, -1.8, 1.5, 3.2, { rot: [-152, 0, 0], flat: 0.8 });
      addEyes(m, look.eyes, { on: [0, 4.2, 0.3, 5.8, 2.6, 3], x: 2.6, z: 0, r: 1.5, tall: 1.1, flat: true, big: 0.95 });
    },
  },
  pinguino: {
    z: 12, hat: { at: [0, -0.2, 5.1] },
    neck: [7.4, 6.2, 5.4, 12.6], shine: { turn: 105, boost: 2, lift: 0.08 },
    body(m, [a, b, c]) {
      const f = mat(a), dk = mat('#1d2438');
      m.ball(f, 0, 0, 4, 6.2, 4.9, 5.8); m.ball(mat(b), 0, 1.6, 3.8, 4.8, 3.9, 5.2);
      m.pair((s) => m.chain(dk, [[s * 5.6, 0, 7.4, 1.9], [s * 8.8, 1, 4.6, 1.8], [s * 7.2, 5, 4.4, 1.6], [s * 3.8, 7.6, 5.2, 1.4]]));
      m.cone(dk, 0, -5.2, 1, 2.4, 4, { rot: [104, 0, 0], flat: 0.5 });
      feet(m, mat(c, { shiny: 1 }), 3.2);
    },
    head(m, [a, b, c], look) {
      const f = mat(a), w = mat(b), o = mat(c, { shiny: 1 });
      m.ball(f, 0, 0, 0, 6.5, 6, 5.9); m.ball(f, 0, 0, -3.6, 6.2, 5.2, 4);
      m.pair((s) => m.ball(w, s * 2.5, 2.3, 0, 3.2, 4, 3.6));
      m.ball(w, 0, 2, -2.6, 4.8, 4.3, 3.4); m.ball(w, 0, 2.7, 0.7, 3.4, 4, 3.4);
      m.cone(o, 0, 7.2, -1.5, 2, 3.8, { axis: 'y', flat: 0.62 });
      addEyes(m, look.eyes, { on: [0, 0.5, 0, 6.2, 6.4, 5.6], x: 2.6, z: 0.2, r: 1.25 });
    },
  },
  tartaruga: {
    z: 13.4, hat: { at: [0, 0.6, 4.1], k: 0.9 },
    neck: [8, 4.8, 9.2, 13], shine: { turn: 262, boost: 1.35 },
    body(m, [a, b, c]) {
      const f = mat(a), rim = mat(b), dk = mat(c, { shiny: 1 }), lt = mat('#6fae55', { shiny: 1 });
      m.ball(f, 0, 0.4, 3.4, 4.8, 4, 4.4); m.ball(rim, 0, 1.6, 3.2, 3.9, 3.3, 4.2, { tex: (x, y, z) => (Math.abs(((z + 20) % 2.6) - 1.3) < 0.3 || Math.abs(x) < 0.3 ? -1 : 0) });
      // Guscio sulla schiena: scudi chiari separati da solchi, bordo color sabbia.
      const plates = [[0, 0.6], [0, 6.3], [0, -5.4], [5.2, 3.4], [-5.2, 3.4], [5.2, -2.6], [-5.2, -2.6]];
      const scutes = (x, y, z) => { let d = 9e9, e = 9e9; for (const [u, w] of plates) { const q = Math.hypot(x - u, z - w); if (q < d) { e = d; d = q; } else if (q < e) e = q; } return e - d < 1 ? 0 : lt; };
      m.ball(dk, 0, -2.4, 6, 8.6, 6.4, 8.4, { cut: [[0, 1, 0, 0.4]], tex: scutes });
      m.cyl(rim, 0, -1.8, 6, 9.2, 1.7, { axis: 'y', flat: 0.97 });
      arms(m, f, f, { r: 1.6, w: 5 });
      m.pair((s) => m.ball(f, s * 4, 5.6, 0.8, 2, 2.6, 1.5));
    },
    head(m, [a], look) {
      const f = mat(a);
      m.chain(f, [[0, 0, -6, 2.8], [0, 0.6, -2, 2.8]]);
      m.ball(f, 0, 1, 0, 5.8, 5.8, 5); m.ball(f, 0, 4, -1.4, 4, 4, 3);
      m.pair((s) => m.ball(mat('#f0a0a0'), s * 4.1, 4.4, -1.4, 1.1, 0.8, 0.8));
      m.box(mat('#4f7a34'), 0, 7.6, -2.2, 3.4, 0.9, 0.55, { b: 0.2 });
      addEyes(m, look.eyes, { on: [0, 1, 0, 5.8, 5.8, 5], x: 3, z: 1.4 });
    },
  },
  lumaca: {
    z: 12, hat: { at: [0, -0.4, 4.3], k: 0.74, halo: 5.2 },
    neck: [6.6, 4.6, 10.8, 12.6], shine: { turn: 100 }, portraitBody: true,
    body(m, [a, b, c]) {
      const f = mat(a), sh = mat(b), dk = mat(c);
      m.chain(f, [[0, 0.4, 2, 4.4], [0, 1, 6, 3.6]]);
      m.ball(f, 0, -5, 0.8, 5.4, 6, 1.9);
      // La chiocciola: la spirale guarda indietro, perché in gara la si vede da lì.
      const curl = (x, y, z) => { const d = Math.hypot(x, z), t = Math.atan2(z, x) / (2 * Math.PI); return Math.abs((((d / 3.1 - t) % 1) + 1) % 1 - 0.5) < 0.17 ? dk : 0; };
      m.ball(sh, 0, -4.2, 7.6, 8.2, 5.8, 8.2, { cut: [[0, 1, 0, 2.6]], tex: curl });
      m.ball(sh, 0, -7.6, 7.6, 4.6, 3.6, 4.6, { tex: curl });
      m.pair((s) => m.chain(f, [[s * 3.4, 1.8, 5, 1.7], [s * 5.2, 4.4, 4.4, 1.5], [s * 3.3, 7.4, 5.2, 1.6]]));
    },
    head(m, [a], look) {
      const f = mat(a), lt = mat('#dfe8b4');
      m.chain(f, [[0, 0.4, -6, 3.6], [0, 0.8, 0, 4.4]]);
      m.ball(f, 0, 1.2, 0, 5.4, 5.2, 4.8); m.ball(lt, 0, 2.8, -2.4, 3.8, 3.7, 2.6);
      m.pair((s) => { m.chain(f, [[s * 3, 1.6, 3, 1.4], [s * 4.2, 2, 6.4, 1.15], [s * 4.6, 2.2, 8.8, 1.1]]); m.ball(f, s * 4.6, 2.3, 10, 2.2); });
      m.pair((s) => m.ball(mat('#eeb0a0'), s * 3.7, 4.6, -0.8, 1, 0.7, 0.7));
      mouth(m, 6.4, -1.4, 1.2, 0.5, '#5c6b34');
      addEyes(m, look.eyes, { on: [0, 2.3, 10, 6, 3, 3], x: 4.6, z: 0.6, r: 1.35, tall: 1.15, flat: true });
    },
  },
  spettro: {
    z: 11.6, hat: { at: [0, -0.4, 6.9] },
    neck: [6, 7.2, 7, 13], shine: { turn: 0, grey: [0.1, 165, -0.05] },
    body(m, [a]) {
      const f = mat(a, { glow: 1 });
      m.cyl(f, 0, -0.1, 4, 7, 8, { r2: 6.6, flat: 0.96 });
      // L'orlo a onde del lenzuolo, più lungo dietro.
      for (let i = 0; i < 10; i++) { const p = i * Math.PI / 5, y = Math.sin(p), k = y < -0.2 ? 1.2 : 1; m.ball(f, Math.cos(p) * 6.2, y * 6 * k - 0.4, 0.4, 2.3, 2.1, 2.6); }
      m.pair((s) => m.chain(f, [[s * 5.8, 1.4, 6.4, 1.9], [s * 6.2, 4.4, 5.4, 1.7], [s * 3.6, 7.4, 5.6, 1.4]]));
    },
    head(m, [a, , c], look) {
      const f = mat(a, { glow: 1 });
      m.ball(f, 0, -0.4, 0, 6.9, 6.8, 7.6); m.cyl(f, 0, -0.4, -2.6, 6.9, 5.2, { flat: 0.985 });
      m.pair((s) => m.ball(mat(c), s * 4.8, 4.3, -2, 1.4, 0.8, 0.8));
      m.ball(mat('#1b1d2a'), 0, 6.3, -3, 1.4, 0.7, 1.7);
      addEyes(m, look.eyes, { on: [0, -0.4, 0, 6.9, 6.8, 7.6], x: 2.9, z: 1, r: 1.35, tall: 1.4 });
    },
  },
  axolotl: {
    z: 12.4, hat: { at: [0, -0.2, 4.5] },
    neck: [7.4, 4.8, 4.8], shine: { turn: 95 },
    body(m, [a, b, c]) {
      const f = mat(a);
      m.ball(f, 0, 0, 3.4, 4.7, 4.1, 4.8); m.ball(mat(b), 0, 1.6, 3.2, 3.4, 3.1, 4.2);
      arms(m, f, f, { r: 1.35 });
      m.pair((s) => m.ball(f, s * 3.6, 6, 0.8, 1.6, 2.2, 1.1));
      // Coda a pinna, tirata su di lato.
      m.chain(f, [[0.4, -3.6, 1.6, 2.2], [4, -7.4, 2, 1.8], [7.8, -8.6, 5, 1.4], [9.6, -8.6, 9.4, 0.8]]);
      m.prism(mat(c), 9, -8.8, 7, [[-4.4, -3.6], [1, -4.4], [3.4, 1], [1.6, 6.4], [-1, 2.6]], 0.8);
    },
    head(m, [a, b, c], look) {
      const f = mat(a), dk = mat(c);
      m.ball(f, 0, 0, 0, 7.8, 6, 5.2); m.ball(f, 0, 1.4, -1.6, 7.2, 5.4, 3.8);
      m.pair((s) => {
        for (const [z, up, l] of [[2.6, 34, 6.4], [0.2, 6, 7], [-2.2, -20, 6]]) {
          const u = up * Math.PI / 180, X = Math.cos(u), Z = Math.sin(u), at = (k, r) => [s * (6 + X * k), -1.2 - k * 0.16, z + Z * k, r];
          m.chain(dk, [at(0, 1.25), at(l * 0.6, 1.1), at(l, 0.75)]);
          for (const k of [0.45, 0.75]) m.chain(dk, [at(l * k, 0.7), [s * (6 + X * l * k + 0.9), -1.4 - k, z + Z * l * k + 1.9, 0.45]]);
        }
        m.ball(mat(b), s * 4.9, 4.2, -1.6, 1.4, 1, 0.9);
      });
      m.box(dk, 0, 6.6, -1.5, 2.8, 0.9, 0.7, { b: 0.2 });
      m.chain(dk, [[0, -3.4, 4.2, 0.9], [0, -5.4, 2.2, 1.1], [0, -6, -1, 0.9]]);
      addEyes(m, look.eyes, { on: [0, 0, 0, 7.8, 6, 5.2], x: 3.9, z: 0.9 });
    },
  },
  capibara: {
    z: 13, hat: { at: [0, -1.4, 5.1], k: 0.88, halo: 1 },
    neck: [7.8, 6.9, 5.4, 14], shine: { turn: 265, boost: 1.25, lift: 0.08 },
    body(m, [a, b, c]) {
      const f = mat(a);
      m.ball(f, 0, -0.2, 4, 8, 5, 5.8, { tex: fur(-2, 3.4) }); m.ball(mat(b), 0, 1.8, 3.2, 4.8, 3.9, 4.4);
      arms(m, f, mat(c), { w: 6.2, r: 1.9, z: 5.6 });
      m.pair((s) => m.ball(mat(c), s * 4, 6, 0.8, 1.9, 2.4, 1.2));
    },
    head(m, [a, b, c], look) {
      const f = mat(a), dk = mat(c), lt = mat(b);
      // Testa lunga e squadrata, col muso alto e tronco. Da dietro la tradiscono la nuca piatta, il pelo ispido e le orecchie minuscole.
      m.box(f, 0, -1.2, 0.2, 13, 11, 10.8, { b: 3.4, tx: 0.86, ty: 0.86, tex: fur(-2.4, 6) }); m.box(f, 0, 2.6, -1.8, 10.2, 9.4, 6.6, { b: 2.4 });
      m.box(lt, 0, 7.2, -2, 9, 5.6, 6.2, { b: 2 });
      m.pair((s) => {
        m.ball(dk, s * 5.5, -2.6, 4.9, 1.3, 0.9, 1.5, { rot: [0, s * 30, 0] }); m.ball(dim(c), s * 5.6, -1.9, 4.9, 0.7, 0.6, 0.9, { rot: [0, s * 30, 0] });
        m.ball(INK(), s * 2.6, 10.1, -0.4, 0.8, 0.5, 0.6);
      });
      m.box(dk, 0, 10, -3.4, 5, 0.8, 0.6, { b: 0.2 });
      addEyes(m, look.eyes, { on: [0, -0.8, 0.2, 6.3, 6.2, 5.8], x: 3.6, z: 2.3, r: 1.15, tall: 1.1 });
    },
  },
  cactus: {
    z: 12.6, hat: { at: [0, 0, 6.6], k: 1.02, halo: 1.6 },
    neck: [5.6, 6, 6, 12.6], shine: { turn: 75 },
    body(m, [a, , c]) {
      const f = mat(a), pot = mat(c), rim = mat('#a5512d');
      m.cyl(pot, 0, 0, 1.4, 4.6, 5.2, { r2: 6 }); m.cyl(rim, 0, 0, 4.2, 6.7, 1.9);
      m.cyl(mat('#5a3a28'), 0, 0, 5.2, 5.6, 0.6);
      m.pair((s) => m.chain(f, [[s * 3.6, 2.6, 6.8, 1.5], [s * 5, 5.2, 6, 1.4], [s * 3.3, 7.6, 5.4, 1.5]]));
    },
    head(m, [a, b], look) {
      const f = mat(a), dk = mat('#3d7d4c'), thorn = mat('#e6f2c8');
      const ribs = (x, y, z) => { const p = Math.atan2(x, y), k = Math.abs(Math.sin(p * 4.5)); return Math.abs(p) > 0.62 && k < 0.24 ? dk : Math.abs(p) > 0.62 && k > 0.93 && Math.abs((((z + 20) % 3) - 1.5)) < 0.42 ? thorn : 0; };
      m.cyl(f, 0, 0, -2.4, 5.4, 10, { tex: ribs }); m.ball(f, 0, 0, 2.4, 5.4, 5.4, 4.6, { tex: ribs });
      // Le due braccia alzate, una più in alto dell'altra.
      for (const [s, z, h] of [[-1, -3, 5], [1, -1, 6]]) {
        m.chain(f, [[s * 4.6, -0.4, z, 1.9], [s * 9, -0.4, z, 2.05], [s * 9.2, -0.4, z + h, 2.05]]);
        m.box(dk, s * 9.2, -2.3, z + h / 2, 0.6, 0.6, h); m.box(dk, s * 9.2, 1.5, z + h / 2, 0.6, 0.6, h);
      }
      // Il fiore: in testa, oppure su un braccio quando c'è un cappello.
      const bare = !look.hat || look.hat === 'halo', [fx, fy, fz, r] = bare ? [0, 0, 7.4, 1] : [9.2, -0.4, 7.4, 0.72], p = mat(b);
      for (let i = 0; i < 5; i++) { const q = i * Math.PI * 0.4 + 0.3; m.ball(p, fx + Math.cos(q) * 2 * r, fy + Math.sin(q) * 2 * r, fz + 0.3, 1.6 * r, 1.6 * r, 1.2 * r); }
      m.ball(mat('#ffd76a'), fx, fy, fz + 0.9 * r, 1.2 * r);
      mouth(m, 5.2, -1.2, 1.3, 0.75);
      addEyes(m, look.eyes, { on: [0, 0, 0, 5.4, 5.4, 9], x: 2.5, z: 1.8, r: 1.25 });
    },
  },
  robot: {
    z: 14, hat: { at: [-1.6, -0.6, 5.3], k: 0.95, halo: 1.6 },
    neck: [7.7, 4.6, 5, 12.6], shine: { turn: 200, grey: [0.13, 85, 0.02] },
    body(m, [a, b, c]) {
      const f = mat(a, { shiny: 2 }), dk = mat('#6c7889', { shiny: 2 }), cy = mat(b, { glow: 3 }), r = mat(c, { shiny: 1, glow: 2 });
      m.box(f, 0, 0, 3.2, 10.4, 7.8, 7.8, { b: 1.2 });
      m.box(dk, 0, 3.8, 3.4, 5, 0.9, 4, { b: 0.3 }); m.box(cy, -1.1, 4.3, 3.6, 1.6, 0.6, 1.6); m.box(r, 1.1, 4.3, 3.6, 1.6, 0.6, 1.6);
      m.cyl(dk, 0, 0, 7.4, 2.6, 1.6);
      m.pair((s) => { m.box(dk, s * 6.3, 0, 5.2, 2.8, 4, 3.8, { b: 0.8 }); m.box(dk, s * 3, 6, 0.8, 3, 4, 2, { b: 0.5 }); });
      arms(m, dk, f, { w: 6, r: 1.4, z: 5 });
    },
    head(m, [a, b, c], look) {
      const f = mat(a, { shiny: 2 }), scr = mat('#23324a', { shiny: 1 }), dk = mat('#6c7889', { shiny: 2 });
      const back = (x, y, z) => (y < -5 && ((Math.abs(x) - 5) ** 2 + (Math.abs(z) - 3.8) ** 2 < 0.8) ? -2 : y < -5 && Math.abs(x) < 3.2 && Math.abs(z) < 2.4 && Math.abs((z * 0.8) % 1) > 0.52 ? dk : 0);
      m.box(f, 0, 0, 0, 13.6, 11.4, 10.6, { b: 1.4, tex: back });
      m.box(scr, 0, 5.6, 0.4, 11.2, 1.4, 6, { b: 0.7 });
      m.pair((s) => m.box(dk, s * 7.4, 0, 0, 1.8, 4.4, 4.6, { b: 0.6 }));
      const x = look.hat ? 5 : 0; // col cappello l'antenna si fa da parte, come nello sprite
      m.box(dk, x, -0.6, 5.6, 3.4, 3.4, 1.2, { b: 0.4 }); m.cyl(dk, x, -0.6, 7.6, 0.8, 4); m.box(mat(c, { shiny: 1, glow: 2 }), x, -0.6, 10.2, 2.8, 2.8, 2.2, { b: 0.7 });
      addEyes(m, look.eyes, { on: [0, 6, 0.4, 60, 0.7, 60], x: 2.9, z: 0, r: 1.35, tall: 1.35, ink: b, flat: true });
    },
  },
  coniglio: {
    z: 12.4, hat: { at: [0, 0, 4.7], k: 0.86, halo: 10.6 },
    neck: [7.2, 4.8, 4.8], shine: { turn: 215, grey: [0.085, 300, -0.12] },
    body(m, [a, b, c]) {
      const f = mat(a);
      m.ball(f, 0, 0, 3.4, 5, 4.2, 4.6); m.ball(WHITE(), 0, 1.6, 3.4, 3.4, 3.2, 3.8);
      arms(m, f, f, { r: 1.4 });
      m.pair((s) => { m.ball(f, s * 3.8, 6, 1, 1.8, 3, 1.4); m.ball(mat(c), s * 3.8, 8.4, 1.4, 0.9, 0.8, 0.8); });
      m.ball(WHITE(), 0, -6, 3, 2.8);
    },
    head(m, [a, b, c], look) {
      const f = mat(a), pink = mat(c);
      m.ball(f, 0, 0, 0, 6.6, 6, 5.6);
      m.pair((s) => {
        const [x, lean] = look.hat && look.hat !== 'halo' ? [5.8, 24] : [3.4, 9]; // col cappello le orecchie si allargano: da dietro lo coprirebbero
        m.ball(f, s * x, -1.4, 10 - lean * 0.04, 2.3, 1.4, 7, { rot: [6, s * lean, 0] });
        m.ball(pink, s * x, -0.5, 10 - lean * 0.04, 1.25, 1, 5.4, { rot: [6, s * lean, 0] });
        m.ball(WHITE(), s * 1.7, 4.8, -2.2, 2.2, 1.7, 1.6);
        m.ball(mat('#fbd0d6'), s * 4.5, 3.9, -1.6, 1.2, 0.8, 0.8);
      });
      m.ball(pink, 0, 6.6, -1.1, 1.1, 0.7, 0.75);
      m.box(WHITE(), 0, 6, -4, 1.7, 0.7, 1.6, { b: 0.2 });
      addEyes(m, look.eyes, { on: [0, 0, 0, 6.6, 6, 5.6], x: 3, z: 1 });
    },
  },
  fungo: {
    z: 14.4, hat: { at: [0, 0, 8.6] },
    neck: [8.2, 5.2, 5], shine: { turn: 235 },
    body(m, [a, b]) {
      const s1 = mat(b);
      m.ball(s1, 0, 0, 2.6, 5.4, 4.6, 3.8); m.cyl(s1, 0, 0.7, 6, 4.8, 7, { flat: 0.92 });
      arms(m, s1, s1, { r: 1.35, w: 4.4 });
      m.pair((s) => m.ball(mat('#c9b48f'), s * 3, 5.8, 0.7, 1.8, 2.3, 1.1));
    },
    head(m, [a, b, c], look) {
      const cap = mat(a, { shiny: 1 }), dot = mat(c), stem = mat(b);
      m.cyl(stem, 0, 0.2, -2.6, 5.2, 8, { flat: 0.94 });
      // Cappella a pois: i pois sono coni attorno al centro della cupola.
      const spots = [[0, -0.86, 0.5, 0.955], [0.62, -0.52, 0.6, 0.965], [-0.7, -0.45, 0.55, 0.95], [0.95, -0.1, 0.3, 0.965], [-0.95, 0.1, 0.3, 0.96], [0.5, 0.62, 0.6, 0.955], [-0.42, 0.75, 0.5, 0.965], [0.1, 0.05, 1, 0.955], [0.42, -0.9, 0.12, 0.98], [-0.5, -0.86, 0.1, 0.975], [0.1, 0.99, 0.1, 0.975]];
      const N = spots.map(([x, y, z, k]) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l, k]; });
      const pois = (x, y, z, face) => { if (face >= 0) return mat('#c9b48f'); const u = x / 9.8, v = y / 8.8, w = z / 8.4; for (const [i, j, k, t] of N) if (u * i + v * j + w * k > t) return dot; return 0; };
      m.ball(cap, 0, 0, 1.2, 9.8, 8.8, 8.4, { cut: [[0, 0, -1, 0.6]], tex: pois });
      m.cyl(mat('#c9b48f'), 0, 0, 0.6, 7.6, 1.2, { r2: 9, flat: 0.9 });
      mouth(m, 5.1, -4.8, 1.3, 0.75);
      addEyes(m, look.eyes, { on: [0, 0.2, -2, 5.2, 5, 9], x: 2.3, z: -0.6, r: 1.25, big: 0.86 });
    },
  },
  chonk: {
    z: 11.8, hat: { at: [0, 0.2, 5], k: 0.98, halo: 1.4 },
    neck: [7.4, 8, 6.8, 15.5], shine: { turn: 180, boost: 2 },
    body(m, [a, b, c]) {
      const f = mat(a), dk = mat(c);
      m.ball(f, 0, -0.4, 4.2, 9.6, 6.6, 6); m.ball(mat(b), 0, 2, 3.4, 7, 5.2, 4.8);
      arms(m, f, mat(b), { w: 7.2, r: 2, z: 5.4 });
      m.pair((s) => m.ball(dk, s * 4.6, 6.6, 0.8, 2, 2.2, 1.2));
      m.chain((t) => (Math.abs(((t * 2.6) % 1) - 0.5) < 0.2 ? dk : f), [[1, -5.8, 2.6, 2.2], [5.4, -8.4, 2.6, 2.3], [9.4, -8.4, 5.4, 2.3], [10.4, -8, 8.6, 1.9]]);
    },
    head(m, [a, b, c], look) {
      const f = mat(a), dk = mat(c), cream = mat(b), pink = mat(PINK);
      const marks = (x, y, z) => (z > 1.4 && y > -2.4 && (Math.abs(x) < 0.9 || (z > 3 && Math.abs(Math.abs(x) - 2.6) < 0.6)) || (y < 0 && Math.abs(x) < 6 && z > -2 && Math.abs(Math.sin(z * 1.15 + Math.abs(x) * 0.25)) > 0.86) ? dk : 0);
      m.ball(f, 0, 0, 0, 9.2, 6.8, 5.9, { tex: marks }); m.ball(f, 0, 0.6, -2.4, 9.6, 6.6, 4.4);
      m.pair((s) => {
        m.cone(f, s * 6, -0.2, 5.2, 2.9, 5, { flat: 0.6, rot: [0, s * 22, 0] });
        m.cone(pink, s * 5.9, 0.8, 4.8, 1.6, 3.4, { flat: 0.5, rot: [0, s * 22, 0] });
        m.ball(cream, s * 2, 6, -2.4, 2.7, 1.7, 1.8);
        for (const k of [0, 1]) m.box(WHITE(), s * 7.4, 5, -1.6 - k * 1.5, 4.2, 0.35, 0.42, { rot: [0, s * (k * 14 - 8), s * -20] });
      });
      m.ball(cream, 0, 5, -4.4, 4.4, 2.4, 2);
      m.ball(pink, 0, 7.6, -1.4, 1.1, 0.7, 0.75);
      addEyes(m, look.eyes, { on: [0, 0, 0, 9.2, 6.8, 5.9], x: 3.6, z: 0.7 });
    },
  },
};

/** Fin dove arriva, sopra al punto d'appoggio, il pet più alto col cappello più alto su ogni kart: i menu ne ricavano una scala uguale per tutti (client/ui/kart-stand.js). */
export const TALLEST = {
  classico: 96, freccia: 93, bolla: 98, carro: 101, moto: 111, fuoristrada: 103, tinozza: 106, fornace: 116, gommone: 106, rullo: 131, carrello: 108, girevole: 112,
};
