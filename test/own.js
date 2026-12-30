// Ciò che le prove sanno di questo gioco: chiave del salvataggio, piloti per ruolo, rivali e un vestito di esempio. Le altre prove leggono da qui e sono uguali nei due giochi.
import { CHARACTERS, RIVALS } from '../shared/constants.js';

export const SAVE_BASE = 'turbo-pets-kart';
/** Il primo pilota dell'elenco: quello di chi arriva con un nome che non esiste. */
export const PRIMO = 'anatra';
/** Piloti per ruolo, tutti diversi tra loro: `IO` è quello di sempre, `LEGGERO` scatta, `PESANTE` sposta. */
export const IO = 'gatto', ALTRO = 'oca', TERZO = 'coniglio', QUARTO = 'fungo', QUINTO = 'capibara', LEGGERO = 'axolotl', PESANTE = 'chonk';
/** Otto piloti diversi, per riempire le griglie di prova. */
export const PILOTI = Object.freeze([IO, TERZO, 'robot', QUARTO, 'polpo', QUINTO, 'drago', 'pinguino']);
/** Quelli che arrivano più in alto sul kart. */
export const ALTI = Object.freeze([ALTRO, TERZO, PESANTE, 'polpo', LEGGERO, 'cactus']);
/** I quattro rivali, nell'ordine di RIVALS: tre delle terre e quello del finale. */
export const BOSS = Object.freeze(['oca', 'drago', 'polpo', 'chonk']);
/** Un vestito comprato e indossato, con pezzi che il gioco ha. */
export const VESTITO = Object.freeze({ hat: 'crown', eyes: 'swirl' });
/** L'aspetto che un salvataggio di prima teneva nelle scelte del pilota, e gli articoli che ne restano a chi lo usava. */
export const VECCHIO = Object.freeze({ hat: 'crown', eyes: 'star' });
export const ADOTTATI = Object.freeze(['hat:crown', 'eyes:star']);
/** Il nome di un pilota o di un boss, come lo legge chi gioca. */
export const nomeDi = (id) => CHARACTERS.find((c) => c.id === (RIVALS.find((r) => r.id === id)?.char ?? id)).name;
/** Quanto può essere larga la tana di un boss, in unità, perché lasci posto ai cartellini. */
export const TANA = 142;
