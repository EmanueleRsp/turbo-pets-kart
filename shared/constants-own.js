// Ciò che è di questo gioco e non dell'altro: porta, nome, piloti, aspetto in più e rivali dell'Avventura. Lo riesporta constants.js: il resto del codice importa di lì.

export const PORT = 4243;          // Turbo Pixel Kart usa 4242: i due giochi possono stare accesi insieme
/** Quale gioco è: in LAN due giochi diversi non si collegano, e da qui vengono le chiavi del salvataggio. */
export const GAME = 'pets';

// Statistiche da 1 a 5; quella del pilota e quella del kart si sommano (2..10, media 6).
// I 18 pets di Herdr Pets (© 2026 Giulio Capecchi, licenza MIT: vedi NOTICE). `species` è l'id nel progetto originale.
// colors: corpo, chiaro, accento. La somma delle statistiche è 15 per tutti.
export const CHARACTERS = Object.freeze([
  { id: 'anatra', species: 'duck', name: "Anatra", desc: "Allegra, buona in tutto", quip: "Quack. Hai provato a spiegarlo a me?",
    stats: { speed: 3, accel: 4, weight: 2, handling: 3, traction: 3 }, colors: ['#f6cf45', '#fbe58c', '#f08a24'] },
  { id: 'oca', species: 'goose', name: "Oca", desc: "Prepotente, non cede il passo", quip: "Honk! Chi ha toccato il mio ramo?",
    stats: { speed: 4, accel: 2, weight: 4, handling: 3, traction: 2 }, colors: ['#f4f1ea', '#d9d3c4', '#f08a24'] },
  { id: 'blob', species: 'blob', name: "Blob", desc: "Gommoso, incollato alla strada", quip: "Sono fatto al 90% di caffè e stack trace.",
    stats: { speed: 2, accel: 5, weight: 2, handling: 1, traction: 5 }, colors: ['#7bd389', '#c4f3cb', '#3f9e5a'] },
  { id: 'gatto', species: 'cat', name: "Gatto", desc: "Equilibrato, fa finta di niente", quip: "Ti ho buttato il commit giù dal tavolo. Apposta.",
    stats: { speed: 3, accel: 3, weight: 3, handling: 3, traction: 3 }, colors: ['#f0a35a', '#fbd3a3', '#c9762f'] },
  { id: 'drago', species: 'dragon', name: "Drago", desc: "Veloce e agile, poco scatto", quip: "Sputo fuoco solo sui test ballerini.",
    stats: { speed: 4, accel: 2, weight: 3, handling: 4, traction: 2 }, colors: ['#5bbf6a', '#f1e3a8', '#3c8d4a'] },
  { id: 'polpo', species: 'octopus', name: "Polpo", desc: "Otto braccia, tiene ovunque", quip: "Otto braccia, zero conflitti di merge.",
    stats: { speed: 3, accel: 2, weight: 2, handling: 3, traction: 5 }, colors: ['#e57bb0', '#f7b9d7', '#b84d86'] },
  { id: 'gufo', species: 'owl', name: "Gufo", desc: "Preciso in ogni curva", quip: "Uh… hai letto la documentazione? No? Uh.",
    stats: { speed: 3, accel: 2, weight: 2, handling: 5, traction: 3 }, colors: ['#a0724a', '#e9d6b4', '#f0a830'] },
  { id: 'pinguino', species: 'penguin', name: "Pinguino", desc: "Buono scatto e buona tenuta", quip: "Tutto sotto controllo. In produzione fa solo freschino.",
    stats: { speed: 2, accel: 4, weight: 2, handling: 3, traction: 4 }, colors: ['#2c3550', '#ffffff', '#f5a623'] },
  { id: 'tartaruga', species: 'turtle', name: "Tartaruga", desc: "Un carro armato col guscio", quip: "Chi va piano va sano. Tanto la CI è lenta comunque.",
    stats: { speed: 3, accel: 1, weight: 5, handling: 2, traction: 4 }, colors: ['#9ccf6a', '#d8c27a', '#4f8a3c'] },
  { id: 'lumaca', species: 'snail', name: "Lumaca", desc: "Lenta a partire, poi velocissima", quip: "Arrivo, arrivo. Sto ancora facendo il checkout.",
    stats: { speed: 5, accel: 1, weight: 2, handling: 3, traction: 4 }, colors: ['#c7d48f', '#d98b4a', '#9c5a28'] },
  { id: 'spettro', species: 'ghost', name: "Fantasma", desc: "Leggerissimo, sfugge a tutti", quip: "Bu! Ah no, era solo un segfault.",
    stats: { speed: 3, accel: 4, weight: 1, handling: 4, traction: 3 }, colors: ['#ecebf7', '#ffffff', '#f5b0c8'] },
  { id: 'axolotl', species: 'axolotl', name: "Axolotl", desc: "Scatta subito e pesa poco", quip: "Rigenero il codice perduto. Quasi sempre.",
    stats: { speed: 2, accel: 5, weight: 1, handling: 4, traction: 3 }, colors: ['#f7a9c4', '#fcd5e3', '#e0628f'] },
  { id: 'capibara', species: 'capybara', name: "Capibara", desc: "Calmo e pesante, ma veloce", quip: "Rilassati. Passa tutto, anche questo bug.",
    stats: { speed: 4, accel: 2, weight: 4, handling: 2, traction: 3 }, colors: ['#b07a4e', '#c99a6e', '#7a5233'] },
  { id: 'cactus', species: 'cactus', name: "Cactus", desc: "Veloce, ma scivola fuori strada", quip: "Abbracciami. Anzi, meglio di no.",
    stats: { speed: 4, accel: 3, weight: 4, handling: 3, traction: 1 }, colors: ['#57a86a', '#ff7aa8', '#c8693f'] },
  { id: 'robot', species: 'robot', name: "Robot", desc: "Pesante e velocissimo", quip: "BIP. Ho lanciato i test. Erano zero. Tutti verdi.",
    stats: { speed: 5, accel: 1, weight: 5, handling: 2, traction: 2 }, colors: ['#a9b4c2', '#59e3ff', '#ff5a5a'] },
  { id: 'coniglio', species: 'rabbit', name: "Coniglio", desc: "Scatto e sterzo al massimo", quip: "Ho già scavato tre tunnel nel tuo monorepo.",
    stats: { speed: 2, accel: 5, weight: 1, handling: 5, traction: 2 }, colors: ['#f2ede4', '#d8d0c2', '#f5a9b8'] },
  { id: 'fungo', species: 'mushroom', name: "Fungo", desc: "Tranquillo su ogni terreno", quip: "Cresco bene al buio, come i tuoi TODO.",
    stats: { speed: 3, accel: 3, weight: 2, handling: 3, traction: 4 }, colors: ['#d9473f', '#f1e2c4', '#ffffff'] },
  { id: 'chonk', species: 'chonk', name: "Chonk", desc: "Enorme. Spostati.", quip: "Non sono grasso. Ho solo tante dipendenze.",
    stats: { speed: 4, accel: 1, weight: 5, handling: 1, traction: 4 }, colors: ['#c9b39a', '#efe3d2', '#8f7a63'] },
]);
/** Aspetto a scelta del giocatore: non cambia la guida. '' = niente cappello; 'dot' = occhi normali del pet. `fancy`: cappello elaborato, costa di più. */
export const HATS = Object.freeze([
  { id: '', name: 'Niente' }, { id: 'crown', name: 'Corona' }, { id: 'tophat', name: 'Cilindro' }, { id: 'propeller', name: 'Elica' }, { id: 'halo', name: 'Aureola' },
  { id: 'wizard', name: 'Mago' }, { id: 'beanie', name: 'Berretto' }, { id: 'tinyduck', name: 'Paperella' },
  { id: 'paglia', name: 'Paglia' }, { id: 'cuoco', name: 'Cuoco' }, { id: 'festa', name: 'Festa' }, { id: 'tocco', name: 'Laurea' },
  { id: 'pirata', name: 'Pirata', fancy: true }, { id: 'vichingo', name: 'Vichingo', fancy: true }, { id: 'torta', name: 'Torta', fancy: true }, { id: 'veliero', name: 'Veliero', fancy: true },
]);
export const EYES = Object.freeze([
  { id: 'dot', name: 'Normali' }, { id: 'star', name: 'Stelle' }, { id: 'cross', name: 'Croci' }, { id: 'ring', name: 'Tondi' }, { id: 'swirl', name: 'Spirali' }, { id: 'round', name: 'Dolci' },
]);
/** Il pilota che si usa quando quello scritto non esiste. */
/** Il campo del biglietto da visita in rete che dice il pilota preferito. */
export const CARD_CHAR = 'pet';
export const PLAIN_CHAR = 'gatto';
/** Secondo nome dei bot quando lo stesso pilota corre due volte: {pilota: nome}. Qui i piloti bastano per tutti. */
export const BOT_NAMES = Object.freeze({});

/**
 * I quattro rivali dell'Avventura: uno per terra, nell'ordine delle terre, e per ultimo quello del finale (`land` null). `char` è il pilota, `body` il suo kart, `track` dove si fa
 * il duello, `voice` il repertorio di mosse e suoni (shared/sim/duel/cast.js), `fx` gli effetti (client/render/rival-fx.js), `dress` il vestito con cui si presenta, `den` il nome della sua tana;
 * `she` se il boss è una femmina.
 */
export const RIVALS = Object.freeze([
  { id: 'oca',   char: 'oca',   body: 'tinozza', land: 'terracasa',    track: 'prato',   cry: 'Honk!',     voice: 'banane', fx: 'clacson', dress: { hat: 'tophat', eyes: 'dot' },   den: 'Rimessa' },
  { id: 'drago', char: 'drago', body: 'fornace', land: 'terraestrema', track: 'vulcano', cry: 'Fiuuu…',    voice: 'fuoco',  fx: 'fuoco',   dress: { hat: 'vichingo', eyes: 'dot' }, den: 'Fucina' },
  { id: 'polpo', char: 'polpo', body: 'gommone', land: 'terramobile',  track: 'laguna',  cry: 'Blub!',     voice: 'bolle',  fx: 'acqua',   dress: { hat: 'pirata', eyes: 'dot' },   den: 'Relitto' },
  { id: 'chonk', char: 'chonk', body: 'rullo',   land: null,           track: 'crinale', cry: 'Spostati.', voice: 'rullo',  fx: 'stazza',  dress: { hat: 'crown', eyes: 'dot' },    den: 'Castello' },
].map((r) => Object.freeze({ ...r, dress: Object.freeze(r.dress) })));
/** Andatura in più di ogni boss a ciascuna cilindrata: i tre dei mondi, quello del finale e il finale nella rivincita. Si tara con tools/duelli.mjs, che si rilancia se cambiano i boss. */
export const DUEL_PUSH = Object.freeze({ 50: [0, 0.02, 0.03, 0.045, 0.05], 100: [0.01, 0.015, -0.035, 0, -0.05], 150: [-0.06, -0.01, -0.1, -0.06, -0.1], 200: [0.025, 0.025, 0.01, 0.025, 0.02] });
