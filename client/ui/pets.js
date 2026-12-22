// Pezzi comuni alle due scelte del pilota (qui e in LAN): griglia e nastro dei pets, fumetto, cappello e occhi, verso.
import { CHARACTERS, HATS, EYES } from '/shared/constants.js';
import { C, rect, chip, plate, face, wrapText } from './kit.js';

const COLS = 6;
/** Dai kart in fondo a destra si passa a cappello e occhi: il più vicino sarebbe un pet, e lo cambierebbe. */
export const SIDE = { 2: { right: 'hat' }, 5: { right: 'eyes' } };
export const STATS = [['speed', 'Velocità'], ['accel', 'Scatto'], ['weight', 'Peso'], ['handling', 'Sterzo'], ['traction', 'Tenuta']];
export const petOf = (id) => CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
export const cycle = (list, id, d) => list[(((list.findIndex((e) => e.id === id) + d) % list.length) + list.length) % list.length].id;

/** Le due voci dell'aspetto: campo della scelta, etichetta, elenco. */
export const LOOKS = [['hat', 'Cappello', HATS], ['eyes', 'Occhi', EYES]];
export const lookName = (who, n) => { const [field, , list] = LOOKS[n]; return (list.find((e) => e.id === who[field]) || list[0]).name; };
/** Riga `id` ('hat' o 'eyes') spostata di `d`; false se la riga non è una di queste. */
export function turnLook(who, id, d) {
  const look = LOOKS.find(([field]) => field === id);
  if (look) who[id] = cycle(look[2], who[id], d);
  return !!look;
}
export function lookRows(ctx, chrome, nav, who, x, y, w) {
  LOOKS.forEach(([field, label], n) => chrome.row(ctx, nav, field, label, lookName(who, n), x, y + n * 18, w, { h: 16, valueW: 110 }));
}

/** Il verso: due note corte, acute per i pets leggeri e gravi per quelli pesanti. */
export function petVoice(audio, char) {
  const n = CHARACTERS.findIndex((c) => c.id === char), rate = 1.75 - petOf(char).stats.weight * 0.24 + (n % 5) * 0.04;
  audio.sfx('salto', { rate }); audio.sfx('salto', { rate: rate * (n % 2 ? 0.8 : 1.25), when: 0.1 });
}

/** Statistiche in una riga sola: `w` larghezza di ciascuna, `values` da 2 a 10. */
export function statRow(ctx, art, values, x, y, w, color, short = w < 40) {
  STATS.forEach(([id, label], k) => {
    const cx = x + k * w, seg = Math.floor((w - 4) / 10 * 2) / 2;
    art.text(ctx, short ? label.slice(0, 3) : label, cx + seg * 5, y, { color: C.sand, shadow: C.ink, align: 'center', font: 'small' });
    rect(ctx, cx - 1, y + 10, seg * 10 + 1, 6, C.ink);
    for (let n = 0; n < 10; n++) rect(ctx, cx + n * seg, y + 11, Math.ceil(seg) - 1, 4, n < Math.round(values[id]) ? color : C.violet);
  });
}

/** Tutti i pets, sei per riga; quello scelto porta già cappello e occhi. */
export function petGrid(ctx, art, nav, who, x0, y0, color, pitch = 36) {
  // Il pet scelto per ultimo: la sua cornice copre i vicini.
  const cells = CHARACTERS.map((c, i) => ({ c, x: x0 + (i % COLS) * 34, y: y0 + Math.floor(i / COLS) * pitch, on: who.char === c.id }));
  for (const e of cells) e.foc = nav.zone(`c:${e.c.id}`, e.x, e.y, 34, pitch);
  for (const { c, x, y, on, foc } of cells.sort((a, b) => a.foc * 2 + a.on - b.foc * 2 - b.on)) {
    chip(ctx, x - 1, y - 1, 34, 34, C.ink, 2);
    if (on || foc) { chip(ctx, x - 4, y - 4, 40, 40, C.ink, 3); chip(ctx, x - 3, y - 3, 38, 38, foc ? C.yellow : color, 2); }
    ctx.drawImage(on ? face(art, who, 32) : art.portrait(c.id, 32), x, y);
  }
}

/** Nastro per chi sceglie con sinistra e destra: il pet scelto sta al centro. `slide`: scorrimento residuo, in posti. */
export function petStrip(ctx, art, who, b, size, { sel, slide = 0 }) {
  const n = CHARACTERS.findIndex((c) => c.id === who.char), mid = b.x + b.w / 2, pitch = size + 3, side = Math.ceil(b.w / pitch / 2) + 1;
  plate(ctx, b.x, b.y, b.w, b.h, { sel, screws: false });
  ctx.save(); ctx.beginPath(); ctx.rect(b.x + 12, b.y + 1, b.w - 24, b.h - 3); ctx.clip();
  rect(ctx, b.x + 12, b.y + 1, b.w - 24, b.h - 3, C.ink);
  chip(ctx, mid - size / 2 - 2, b.y + 1, size + 4, b.h - 3, sel ? C.amber : C.violet, 2);
  for (let k = -side; k <= side; k++) {
    const c = CHARACTERS[(((n + k) % CHARACTERS.length) + CHARACTERS.length) % CHARACTERS.length];
    ctx.globalAlpha = k ? 0.6 : 1;
    ctx.drawImage(k ? art.portrait(c.id, size) : face(art, who, size), Math.round(mid - size / 2 + (k + slide) * pitch), b.y + Math.floor((b.h - 2 - size) / 2), size, size);
  }
  ctx.restore();
  const ty = b.y + Math.floor(b.h / 2) - 5, color = sel ? C.wine : C.lilac;
  art.text(ctx, '←', b.x + 3, ty, { color, shadow: null, font: 'small' });
  art.text(ctx, '→', b.x + b.w - 3, ty, { color, shadow: null, align: 'right', font: 'small' });
}
/** Di quanti posti si sposta il nastro toccandolo in `px`; toccare il pet al centro non cambia nulla. */
export const stripStep = (b, size, px) => Math.round((px - b.x - b.w / 2) / (size + 3));

/** Fumetto alto quanto serve a partire da `y`; la codina esce dal lato `side` verso chi parla, ad altezza `tail`. Ritorna l'altezza. */
export function bubble(ctx, art, text, x, y, w, { side = 'left', tail = y + 12, minH = 0 } = {}) {
  const lines = wrapText(art, text, w - 12, { font: 'small' }), h = Math.max(minH, lines.length * 10 + 9), left = side === 'left';
  chip(ctx, x - 1, y - 1, w + 2, h + 2, C.ink, 3);
  // La codina si fonde col fumetto: prima il contorno, poi il pieno.
  for (let i = 0; i < 6; i++) rect(ctx, left ? x - 2 - i : x + w + 1 + i, tail - 1, 1, 8 - i, C.ink);
  chip(ctx, x, y, w, h, C.cream, 3);
  for (let i = 0; i < 6; i++) rect(ctx, left ? x - 1 - i : x + w + i, tail, 1, 6 - i, C.cream);
  const y0 = y + ((h - lines.length * 10) >> 1) + 1;
  lines.forEach((l, i) => art.text(ctx, l, x + w / 2, y0 + i * 10, { color: C.ink, shadow: null, align: 'center', font: 'small' }));
  return h;
}
