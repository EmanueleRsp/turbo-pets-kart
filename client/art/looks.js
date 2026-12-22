// L'aspetto a scelta: cappelli e occhi come accessori di solidi, uguali per tutti i pets.
// Ogni testa dice dove si appoggia il cappello (vedi `hat` in pilots.js) e su quale curva stanno gli occhi.
import { mat, Model, rot } from './solid.js';
import { HATS, EYES } from '/shared/constants.js';

const known = (list, id, none) => (list.some((e) => e.id === id) ? id : none);
/** Valori mancanti o sconosciuti: nessun cappello e occhi normali. */
export const hatOf = (id) => known(HATS, id, '');
export const eyesOf = (id) => known(EYES, id, 'dot');

const INK = () => mat('#1b1d2a', { shiny: 1 });
const SPARK = () => mat('#ffffff', { glow: 4 });
const GOLD = '#ffcf33', RED = '#e63946', BLUE = '#3d7be0', PURPLE = '#8a4fd8', TEAL = '#2fb3a0', ORANGE = '#f08a24';

/** Cappelli attorno all'origine: z = 0 è il piano d'appoggio, raggio della calotta circa 4. */
const HAT = {
  crown(m) {
    const g = mat(GOLD, { shiny: 1 }), gem = mat(RED, { shiny: 1, glow: 2 });
    m.cyl(g, 0, 0, 1.6, 4.1, 3.6, { r2: 4.5 });
    m.cyl(mat('#a86c14'), 0, 0, 3.4, 3.7, 0.5);
    for (let i = 0; i < 6; i++) {
      const a = (i + 0.5) * Math.PI / 3, x = Math.cos(a), y = Math.sin(a);
      m.cone(g, x * 3.9, y * 3.9, 4.8, 1.75, 3.6, { r2: 0.3 });
      m.ball(gem, x * 4.2, y * 4.2, 1.7, 0.9);
    }
  },
  tophat(m) {
    const k = mat('#34364a', { shiny: 1 });
    m.cyl(k, 0, 0, 0.4, 5.6, 0.9);
    m.cyl(mat(RED), 0, 0, 1.7, 3.75, 1.9);
    m.cyl(k, 0, 0, 5, 3.6, 5.4, { r2: 4.1 });
  },
  propeller(m) {
    const c = mat(TEAL), k = mat('#34364a', { shiny: 1 });
    m.ball(c, 0, 0, 0, 4.7, 4.7, 4.3, { cut: [[0, 0, -1, 0]], tex: (x, y) => (Math.abs(Math.sin(Math.atan2(y, x) * 3)) < 0.2 ? -1 : 0) });
    m.cyl(mat('#1f8576'), 0, 0, 0.3, 4.9, 1.1);
    m.cyl(k, 0, 0, 5, 0.6, 2.4);
    for (const [s, col] of [[-1, RED], [1, BLUE]]) m.box(mat(col, { shiny: 1 }), s * 3.1, s * 1.1, 6.2, 5.6, 2.2, 0.8, { b: 0.3, rot: [s * 18, 0, 20] });
    m.ball(k, 0, 0, 6.5, 0.95);
  },
  halo(m) {
    const g = mat(GOLD, { glow: 3 }), pts = [];
    for (let i = 0; i <= 12; i++) { const a = i * Math.PI / 6; pts.push([Math.cos(a) * 4.6, Math.sin(a) * 4.6, 4.4, 0.8]); }
    m.chain(g, pts);
  },
  wizard(m) {
    const p = mat(PURPLE), y = mat(GOLD, { glow: 3 });
    m.cyl(p, 0, 0, 0.4, 5.9, 0.9);
    m.cyl(y, 0, 0, 1.3, 4.05, 1.1);
    m.cyl(p, 0, 0, 4.6, 3.9, 6, { r2: 2 });
    m.chain(p, [[0, 0, 7.6, 2], [0.7, -0.7, 10, 1.2], [2.3, -1.6, 11.8, 0.55]]);
    for (const [a, z] of [[-90, 4], [30, 5], [150, 3.8]]) m.ball(y, Math.cos(a * Math.PI / 180) * 2.9, Math.sin(a * Math.PI / 180) * 2.9, z, 0.95);
  },
  beanie(m) {
    const knit = (x, y) => (Math.abs(Math.sin(Math.atan2(y, x) * 7)) < 0.36 ? -1 : 0);
    m.ball(mat(RED), 0, 0, 0.6, 4.8, 4.8, 5.4, { cut: [[0, 0, -1, 0]], tex: knit });
    m.cyl(mat('#fbf8f0'), 0, 0, 0.7, 5.1, 2);
    m.ball(mat('#fbf8f0'), 0, 0, 6.7, 1.9);
  },
  tinyduck(m) {
    const y = mat(GOLD), o = mat(ORANGE, { shiny: 1 });
    m.ball(y, 0, -0.3, 2, 2.9, 3.7, 2.4);
    m.cone(y, 0, -3.8, 3.4, 1.4, 2.8, { rot: [48, 0, 0], flat: 0.7 });
    m.ball(y, 0, 1.6, 5.4, 2.5);
    m.ball(o, 0, 4.4, 4.9, 1.3, 1.5, 0.65);
    m.pair((s) => { m.ball(INK(), s * 1.4, 3.3, 6, 0.6); m.ball(mat('#d9a514'), s * 2.6, -0.6, 2.3, 0.7, 2.1, 1.3); });
  },
};
/**
 * Mette il cappello su un modello, nel gruppo corrente. at = [x, y, z] del piano d'appoggio, k = grandezza, tilt = [x, y] in gradi,
 * halo = quanto l'aureola galleggia più su, sopra orecchie e corna. */
export function addHat(m, id, { at, k = 1, tilt = [0, 0], halo = 0 }) {
  if (!HAT[id]) return;
  if (id === 'halo') at = [at[0], at[1], at[2] + halo];
  const h = new Model(), R = rot(tilt[0], tilt[1], 0), mul3 = (a, b, i, j) => a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  HAT[id](h);
  for (const p of h.prims) {
    const A = p.A, { tex } = p;
    m.prims.push({ ...p, g: m.g, half: p.half.map((v) => v * k), planes: p.planes.map(([a, b, c, d]) => [a, b, c, d * k]), r1: p.r1 * k,
      A: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => mul3(R, A, Math.floor(i / 3), i % 3)),
      c: [0, 1, 2].map((i) => (R[i * 3] * p.c[0] + R[i * 3 + 1] * p.c[1] + R[i * 3 + 2] * p.c[2]) * k + at[i] + m.off[i]),
      tex: tex && ((x, y, z, f) => tex(x / k, y / k, z / k, f)) });
  }
}

/** Disegni degli occhi speciali su una piastrina di raggio 1: null = si vede il muso. ink, white, gold: materiali. */
const DRAWN = {
  star(x, z, c) { const a = Math.abs(x), b = Math.abs(z), d = Math.sqrt(a) + Math.sqrt(b); return d > 1.2 ? null : d > 0.96 || a + b > 0.98 ? c.dark : a + b < 0.26 ? c.white : c.gold; },
  cross(x, z, c) { return Math.abs(Math.abs(x) - Math.abs(z)) < 0.3 && Math.abs(x) + Math.abs(z) < 1.5 ? c.ink : null; },
  ring(x, z, c) { const d = Math.hypot(x, z); return d > 0.96 ? null : d > 0.46 ? c.ink : c.white; },
  swirl(x, z, c) {
    const d = Math.hypot(x, z), a = Math.atan2(z, x) / (2 * Math.PI) + 0.5;
    if (d > 1) return null;
    return d > 0.82 || Math.abs(((d / 0.5 - a) % 1 + 1) % 1 - 0.5) < 0.24 ? c.ink : c.white;
  },
};
/**
 * Coppia di occhi appoggiati a un ellissoide: on = [cx, cy, cz, rx, ry, rz], (x, z) = distanza dal centro, r = raggio dell'occhio normale.
 * ink = colore del tratto (lo schermo del robot vuole l'azzurro), tall = allungamento, flat = piastrina rivolta in avanti e non lungo la curva.
 */
export function addEyes(m, style, { on, x, z, r = 1.35, tall = 1.25, ink = null, flat = false, big = 1 }) {
  const [cx, cy, cz, rx, ry, rz] = on, u = x / rx, w = z / rz, y = ry * Math.sqrt(Math.max(0.02, 1 - u * u - w * w));
  let n = flat ? [0, 1, 0] : [x / rx / rx, y / ry / ry, z / rz / rz];
  const l = Math.hypot(...n); n = n.map((v) => v / l);
  const pen = ink ? mat(ink, { glow: 3 }) : INK(), flatInk = ink ? pen : mat('#1b1d2a'), c = { ink: flatInk, white: mat('#ffffff', { glow: 3 }), gold: mat(GOLD, { glow: 3 }), dark: mat('#1b1d2a') };
  m.pair((s) => {
    const tilt = [Math.asin(n[2]) * 180 / Math.PI, 0, -s * Math.atan2(n[0], n[1]) * 180 / Math.PI];
    const at = (k) => [cx + s * (x + n[0] * k), cy + y + n[1] * k, cz + z + n[2] * k];
    const draw = DRAWN[style];
    if (draw) {
      const R = r * (style === 'star' ? 1.95 : 1.6) * big;
      m.box(pen, ...at(-0.1), R * 2, 1, R * 2, { rot: tilt, lum: -2, tex: (px, py, pz) => draw(px / R, pz / R, c) });
      return;
    }
    const sweet = style === 'round' ? 1.42 * big : 1, a = r * sweet, b = r * (style === 'round' ? 1.42 * big : tall);
    m.ball(pen, ...at(-0.2), a, 0.7, b, { rot: tilt });
    const [X, Y, Z] = at(0.35);
    if (!ink || style === 'round') m.ball(SPARK(), X - a * 0.36, Y, Z + b * 0.4, a * 0.36, 0.4, a * 0.36);
    if (style === 'round') m.ball(SPARK(), X + a * 0.36, Y, Z - b * 0.36, a * 0.22, 0.4, a * 0.22);
  });
}
