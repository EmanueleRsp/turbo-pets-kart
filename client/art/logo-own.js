// La parte del marchio propria di questo gioco: la seconda parola e l'ornamento (facoltativo) fra le due.
import { ellipse } from './pix.js';

export const WORD = 'PETS';

/** Impronta di zampa centrata in (x, y): cuscinetto e quattro dita, con contorno scuro e filo di luce. */
function paw(b, x, y, k, col, light) {
  const pads = [[0, 3.2, 5, 4], [-2.6, 4.6, 2.8, 2.6], [2.6, 4.6, 2.8, 2.6], [-6.4, -1.6, 2.1, 2.7], [-2.4, -4.8, 2.1, 2.9], [2.4, -4.8, 2.1, 2.9], [6.4, -1.6, 2.1, 2.7]];
  for (const [u, v, rx, ry] of pads) ellipse(b, x + u * k, y + v * k + 1, rx * k + 2.4, ry * k + 2.6, '#150f2b');
  for (const [u, v, rx, ry] of pads) ellipse(b, x + u * k, y + v * k, rx * k, ry * k, col);
  for (const [u, v, rx, ry] of [pads[0], ...pads.slice(3)]) ellipse(b, x + (u - rx * 0.25) * k, y + (v - ry * 0.35) * k, rx * k * 0.45, ry * k * 0.35, light);
}
export const ornament = (b) => paw(b, 146, 101, 1.25, '#ffd83a', '#fffbe0');
