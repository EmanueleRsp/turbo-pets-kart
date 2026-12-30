// Chi ha fatto questo gioco e da che cosa parte. Solo ciò che risulta da LICENSE, NOTICE, README e package.json: nessun nome in più.
const REPO = 'https://github.com/EmanueleRsp/turbo-pets-kart';

export const LINKS = Object.freeze({ repo: REPO, issues: `${REPO}/issues` });

export const CREDITS = Object.freeze([
  { title: 'Un gioco di', lines: ['Emanuele Respino'] },
  { title: 'I pets sono di', lines: ['Giulio Capecchi', 'I diciotto pets, i cappelli, gli occhi e le battute derivano dal suo Herdr Pets, ridisegnati qui in 3D pixel per pixel. Grazie per averli creati.', 'github.com/giuliocapecchi/herdr-pets', 'Licenza MIT, © 2026 Giulio Capecchi'] },
  { title: 'Il gioco di partenza', lines: ['Turbo Pixel Kart, da cui vengono motore, piste, oggetti e LAN. Licenza MIT.', 'github.com/EmanueleRsp/turbo-pixel-kart'] },
  { title: 'Con l\'aiuto di', lines: ['Node.js, che lo avvia', 'ws, per giocare in LAN', 'playwright-core, per le prove nel browser'] },
  { title: 'Licenza', lines: ['MIT, © 2026 Emanuele Respino', 'Progetto amatoriale e gratuito. Le licenze per intero sono in LICENSE e NOTICE.'] },
]);
