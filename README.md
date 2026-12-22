<p align="center">
  <img src="docs/media/logo.png" alt="Turbo Pets Kart" width="560">
</p>

<p align="center">
  <b>I pets del terminale hanno preso la patente.</b><br>
  Diciotto compagni di lavoro, sei kart, nessun rispetto per le precedenze.
</p>

<p align="center">
  <img src="docs/media/copertina.webp" alt="Cinque spezzoni di gara coi pets: prato, spiaggia, vulcano, bosco e autostrada tra le stelle" width="900">
</p>

<p align="center">
  <b>18</b> pets · <b>7</b> cappelli · <b>6</b> tipi di occhi · <b>8</b> piste · <b>23</b> oggetti · fino a <b>12</b> in LAN
</p>

## Si parte

Serve [Node.js](https://nodejs.org) 20 o più recente.

```sh
git clone https://github.com/EmanueleRsp/turbo-pets-kart
cd turbo-pets-kart
npm install
npm start
```

Apri **<http://localhost:4243>** e premi Invio.

## La griglia di partenza

<p align="center"><img src="docs/media/piloti.webp" alt="I diciotto pets sui loro kart, che ruotano" width="900"></p>

Sono i pets di **[Herdr Pets](https://github.com/giuliocapecchi/herdr-pets)** di **Giulio Capecchi**, ridisegnati in 3D pixel per
pixel. Ognuno ha statistiche, battute e un carattere suo quando lo guida il computer.

> **Anatra**: «Quack. Hai provato a spiegarlo a me?»<br>
> **Polpo**: «Otto braccia, zero conflitti di merge.»<br>
> **Pinguino**: «Tutto sotto controllo. In produzione fa solo freschino.»

Poi li vesti: corona, cilindro, elica, aureola, cappello da mago, berretto o una paperella in testa. Occhi a stella, a croce o a
spirale, secondo come è andato lo sprint.

## In pista

| | | |
|:-:|:-:|:-:|
| ![](docs/media/spiaggia.webp) | ![](docs/media/vulcano.webp) | ![](docs/media/bosco.webp) |
| ![](docs/media/neon.webp) | ![](docs/media/ghiaccio.webp) | ![](docs/media/stelle.webp) |

| | |
|:-:|:-:|
| ![](docs/media/quattro.webp) | ![](docs/media/battaglia.webp) |
| **Fino a 4 sullo stesso schermo** | **Battaglia a palloncini** |

Gran Premio, gara singola, prova a tempo contro il tuo fantasma e battaglia. Da soli, sul divano o in LAN.

<p align="center"><img src="docs/media/oggetti.png" alt="I ventitré oggetti del gioco" width="820"></p>

## Comandi

| | Tastiera | Xbox e simili | PlayStation |
|---|:-:|:-:|:-:|
| Accelera | `W` `↑` | `A` `RT` | `✕` `R2` |
| Freno e retro | `S` `↓` | `B` `LT` | `○` `L2` |
| Sterzo | `A` `D` `←` `→` | stick, croce | stick, croce |
| Salto e derapata | `Spazio` | `RB` `X` | `R1` `□` |
| Oggetto (tenuto: scudo) | `E` | `LB` | `L1` |
| Guarda dietro | `Q` | `Y` | `△` |
| Pausa | `P` `Esc` | `Start` | `Options` |

**Il trucco è la derapata**: tienila in curva, aspetta che le scintille cambino colore, lascia. Il resto è in **Come si gioca**.

## Sfida i colleghi

1. **Uno solo** avvia il server. Il terminale stampa l'indirizzo per gli altri, tipo `http://192.168.1.20:4243`.
2. Gli altri lo aprono nel browser, o inquadrano il codice QR nella stanza. Non devono installare niente.
3. Chi ospita sceglie la gara e dà il via.

Non si collegano? Di solito è il firewall di chi ospita: il terminale suggerisce il comando giusto.

> Il server è pensato per la rete di casa o dell'ufficio, tra persone che si fidano: non esporlo su Internet.

## Da dove viene

```mermaid
flowchart LR
  K["🏁 Turbo Pixel Kart<br/>motore, piste, oggetti, LAN"] --> T["🐾 <b>Turbo Pets Kart</b>"]
  P["🦆 Herdr Pets<br/>i 18 pets, cappelli, occhi"] --> T
```

- **[Turbo Pixel Kart](https://github.com/EmanueleRsp/turbo-pixel-kart)** è il gioco di partenza, con i suoi piloti. Lì è spiegato
  anche com'è fatto sotto il cofano: JavaScript puro, grafica e musica generate dal codice.
- **[Herdr Pets](https://github.com/giuliocapecchi/herdr-pets)** è la casa dei pets: vivono in una finestra di Herdr e reagiscono a
  quello che fanno i tuoi agenti. Grazie a Giulio per averli creati.

## Licenza

[MIT](LICENSE). I pets sono © Giulio Capecchi, licenza MIT: testo e dettagli in [NOTICE](NOTICE). Progetto amatoriale e gratuito.
