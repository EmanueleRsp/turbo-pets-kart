// Il carattere con cui guida ciascun pilota di questo gioco. Lo legge persona.js.

// aggr: cerca il contatto e spara presto · drift: ama derapare · greed: devia per monete e scatole ·
// cuts: tenta le scorciatoie · calm: conserva gli oggetti come scudo · lane: corsia preferita (−1 sinistra, 1 destra)
export const PILOTS = {
  anatra:    { aggr: 0.4,  drift: 0.6, greed: 0.8, cuts: 0.5,  calm: 0.5, lane: -0.2 },
  oca:       { aggr: 1,    drift: 0.5, greed: 0.5, cuts: 0.5,  calm: 0.2, lane: 0.4 },  // attacca briga con chiunque
  blob:      { aggr: 0.3,  drift: 0.3, greed: 0.9, cuts: 0.4,  calm: 0.6, lane: 0 },    // ingloba tutto quello che trova
  gatto:     { aggr: 0.8,  drift: 0.6, greed: 0.5, cuts: 0.7,  calm: 0.3, lane: 0.1 },  // dispetti appena può
  drago:     { aggr: 0.8,  drift: 0.8, greed: 0.3, cuts: 0.7,  calm: 0.2, lane: 0 },
  polpo:     { aggr: 0.6,  drift: 0.6, greed: 0.8, cuts: 0.8,  calm: 0.4, lane: -0.3 },
  gufo:      { aggr: 0.15, drift: 0.7, greed: 0.4, cuts: 0.2,  calm: 0.8, lane: 0 },    // guida pulita, niente azzardi
  pinguino:  { aggr: 0.25, drift: 0.7, greed: 0.7, cuts: 0.5,  calm: 0.9, lane: -0.1 },
  tartaruga: { aggr: 0.3,  drift: 0.2, greed: 0.4, cuts: 0.15, calm: 1,   lane: 0.5 },  // tiene la sua corsia e lo scudo dietro
  lumaca:    { aggr: 0.2,  drift: 0.4, greed: 0.6, cuts: 0.3,  calm: 0.9, lane: -0.6 },
  spettro:   { aggr: 0.4,  drift: 0.7, greed: 0.3, cuts: 0.9,  calm: 0.5, lane: 0.6 },  // passa da dove non si passa
  axolotl:   { aggr: 0.2,  drift: 0.8, greed: 1,   cuts: 0.6,  calm: 0.7, lane: -0.4 },
  capibara:  { aggr: 0.1,  drift: 0.4, greed: 0.5, cuts: 0.3,  calm: 1,   lane: 0.1 },  // calma: conserva tutto, non litiga
  cactus:    { aggr: 0.7,  drift: 1,   greed: 0.3, cuts: 0.4,  calm: 0.6, lane: 0.3 },  // sempre di traverso, meglio stargli lontano
  robot:     { aggr: 0.6,  drift: 0.4, greed: 0.4, cuts: 0.4,  calm: 0.8, lane: 0.2 },
  coniglio:  { aggr: 0.3,  drift: 0.9, greed: 0.6, cuts: 1,    calm: 0.3, lane: -0.5 }, // ogni scorciatoia è una tana
  fungo:     { aggr: 0.3,  drift: 0.5, greed: 0.9, cuts: 0.8,  calm: 0.7, lane: -0.7 },
  chonk:     { aggr: 0.95, drift: 0.2, greed: 0.7, cuts: 0.2,  calm: 0.4, lane: 0.2 },  // si appoggia e sposta tutti
};
