# Avvio

1. Serve Node.js 20 o più recente (`node --version`). Se manca, installalo da <https://nodejs.org> o col gestore di pacchetti.
2. Nella cartella del progetto: `npm install`
3. In background, lasciandolo acceso: `npm start`
4. Aspetta che il terminale stampi l'indirizzo, poi apri <http://localhost:4243> nel browser predefinito
   (`xdg-open` su Linux, `open` su macOS, `start` su Windows).

Porta occupata: `npm start -- --port 5000`, e apri quella. Per spegnere: `Ctrl+C`, o chiudi il processo.

Per chi avvia tutto questo per conto di qualcun altro: non anticipare cosa sta per aprirsi. È una sorpresa.
