// Piloti di partenza, aspetto del fantasma del maestro e vecchi salvataggi: ciò che del salvataggio è di questo gioco. Lo riesporta own.js.
import { CHARACTERS } from '/shared/constants.js';
import { cleanLook, plainLook } from '/shared/look.js';

export const DEFAULT_PICKS = Object.freeze([
  { char: 'anatra', body: 'classico' }, { char: 'gatto', body: 'bolla' }, { char: 'robot', body: 'freccia' }, { char: 'coniglio', body: 'moto' },
].map(Object.freeze));

/**
 * Quando l'aspetto stava nelle scelte del pilota, cappelli e occhi erano di tutti: ciò che uno stava usando gli resta, e resta
 * addosso al pilota che lo portava. `picks`: le scelte come sono nel salvataggio. → garage.
 */
export function adoptLooks(garage, picks) {
  let { owned, looks } = garage;
  for (const p of Array.isArray(picks) ? picks : []) {
    if (!CHARACTERS.some((c) => c.id === p?.char)) continue;
    const { hat, eyes } = cleanLook(p), got = [['hat', hat], ['eyes', eyes]].filter(([k, v]) => v !== plainLook(k)).map(([k, v]) => `${k}:${v}`);
    if (!got.length) continue;
    owned = [...new Set([...owned, ...got])];
    if (!looks[p.char]) looks = { ...looks, [p.char]: { hat, eyes } };
  }
  return { ...garage, owned, looks };
}

/** Come si presenta il fantasma del maestro. */
export const MASTER_LOOK = Object.freeze({ hat: 'tocco', eyes: 'round' });
