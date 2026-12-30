// Le parole dei rivali di questo gioco, per id di RIVALS: battute, saluti del finale, consigli e nomi delle mosse. Le legge lines.js.
// Battute di al massimo 90 lettere l'una: stanno in due righe e si leggono in tre secondi.
export const LINES = {
  oca: {
    prima: [
      ['Sei sul mio prato. A fine gara mi rimetti a posto le aiuole.', 'Se senti «Honk!», scansati. Se non lo senti, scansati lo stesso.'],
      ['Di nuovo tu? Ho starnazzato tutta la notte per prepararmi.'],
    ],
    vinto: ['Honk… Tieni la chiave. Ma le aiuole restano mie!', 'Honk, un\'altra volta! Domani chiudo il prato per lavori.'],
    perso: ['Honk! Honk! Honk! Traduco: ho vinto io.', 'Hai frenato tu o ti ho spaventato io?'],
  },
  drago: {
    prima: [
      ['Benvenuto nel mio vulcano. Il riscaldamento è compreso.', 'Tre palle di fuoco, una scia e poi… un attimo che riprendo fiato.'],
      ['Ho fatto i gargarismi con la lava. Stavolta non mi fermo.'],
    ],
    vinto: ['Fiuuu… sono spento. La chiave è tua, attento che scotta.', 'Di nuovo senza fiato. Mi sa che devo smettere di fumare.'],
    perso: ['Ben cotto! La prossima volta ti faccio al sangue.', 'Senti odore di bruciato? È il tuo paraurti.'],
  },
  polpo: {
    prima: [
      ['Blub! Guido con un braccio solo, le altre sette le tengo fuori dal finestrino.', 'Occhio alle bolle: se le tocchi rimbalzi, e io rido.'],
      ['Blub blub. Ho cambiato l\'inchiostro: adesso è indelebile.'],
    ],
    vinto: ['Blub… all\'asciutto non vale! Prendi la chiave e vai.', 'Ho finito l\'inchiostro sul più bello. La rifacciamo?'],
    perso: ['Ti saluto con tutte e otto le braccia!', 'Hai una macchia sul parabrezza. No, più a destra.'],
  },
  chonk: {
    prima: [
      ['Di solito a quest\'ora dormo. Sbrighiamoci, sono solo tre giri.', 'Quando mi gonfio stai largo: non vedo più neanche il volante.'],
      ['Mi hai svegliato dal pisolino. Te ne pentirai all\'ultimo giro.'],
    ],
    vinto: ['Mi sono seduto un attimo e hai vinto. Campione… per ora.', 'Va bene. Il divano, però, resta mio.'],
    perso: ['Te l\'avevo detto di stare largo.', 'Ho vinto. Adesso torno a dormire.'],
  },
};

/** Che cosa dicono tutti e quattro nel finale vero, battuto Chonk per la seconda volta. */
export const FAREWELL = Object.freeze([
  ['oca', 'Honk! Detto col cuore. Le aiuole te le presto, ma solo la domenica.'],
  ['drago', 'Al vulcano hai un posto in prima fila. Porta le salsicce, al fuoco penso io.'],
  ['polpo', 'Blub! Questo rumore di ventose sono io che applaudo.'],
  ['chonk', 'Facevo sul serio e hai vinto lo stesso. Sul divano ti faccio posto, ma poco.'],
]);

/** Che cosa dire a chi ha perso, per rivale. */
export const ADVICE = {
  oca: 'Finite le mosse riprende fiato e nelle curve strette va larghissima: resta all\'interno e la passi.',
  drago: 'Finite le mosse resta senza turbo: è il momento di usare il tuo. Se fuma, cambia corsia.',
  polpo: 'Finite le mosse, sull\'asciutto scivola largo: passalo all\'interno. Un oggetto dietro para le bolle.',
  chonk: 'Se schivi tutte le mosse di fila resta senza fiato: passalo in quel momento. Un oggetto dietro para i cuscini. Al tonfo, salta.',
};
/** Come si chiamano le mosse nel riepilogo, per rivale. */
export const NAMES = {
  oca: { megafono: 'lo starnazzo', carica: 'la carica', buccia: 'la banana' },
  drago: { fuoco: 'le palle di fuoco', scia: 'la scia di fuoco' },
  polpo: { bolla: 'le bolle', inchiostro: 'l\'inchiostro' },
  chonk: { gonfio: 'la spinta', cuscino: 'i cuscini', onda: 'il tonfo' },
};
