<p align="center">
  <img src="docs/media/logo.png" alt="Turbo Pets Kart" width="560">
</p>

<p align="center">
  <b>Corse di kart in pixel art con i pets di Herdr.</b><br>
  Si gioca da soli, fino a quattro sullo stesso schermo o fino a dodici in LAN.
</p>

<p align="center">
  <img src="docs/media/copertina.webp" alt="Cinque spezzoni di gara coi pets: prato, spiaggia, vulcano, bosco e autostrada tra le stelle" width="900">
</p>

<p align="center">
  <b>18</b> pets · <b>12</b> kart, sei da vincere · <b>15</b> cappelli · <b>6</b> tipi di occhi · <b>12</b> piste · <b>27</b> oggetti · fino a <b>12</b> in LAN
</p>

## Come si avvia

Serve [Node.js](https://nodejs.org) 20 o più recente.

```sh
git clone https://github.com/EmanueleRsp/turbo-pets-kart
cd turbo-pets-kart
npm install
npm start
```

Apri **<http://localhost:4243>** e premi Invio.

### Aggiornarlo

Quando esce una versione nuova lo dice il gioco, in **Extra → Versione e aggiornamenti**: dal computer che ospita si preme **Aggiorna adesso** e dopo qualche
secondo la pagina si ricarica da sola. I salvataggi non si toccano, e se qualcosa va storto resta la versione di prima.

A mano, col gioco spento: `git pull --ff-only`, `npm install`, `npm start`.

Per saperlo il server legge due file da questo repository, all'avvio e poi una volta al giorno, senza mandare nulla su chi gioca. Il
controllo si può spegnere in **Versione e aggiornamenti**.

## L'Avventura

<p align="center"><img src="docs/media/terre.webp" alt="Un kart attraversa Valle Verde, il Mondo 1, e un portale lo risucchia dentro la pista" width="720"></p>

Una storia da giocare da soli. Si guida in tre mondi e si entra nelle prove dai portali: basta fermarsi davanti.

- **Trofei**: arriva primo. Quando ne hai quattro, puoi sfidare il boss di quel mondo.
- **Boss**: una gara uno contro uno sulla loro pista, dove usano mosse speciali. Chi li batte vince il loro kart e la chiave per andare avanti.
- **Corse reliquia**: tre giri contro il tempo, che si ferma quando rompi le casse. Si vincono zaffiro, oro o platino.
- **Sfide TPK e Sfide cristalli**: nelle prime raccogli le lettere T, P e K e vinci la gara, nelle seconde raccogli 20
  cristalli prima che scada il tempo. Coi gettoni vinti si aprono le quattro Coppe Gemma.

Nell'Avventura si sceglie solo la **cilindrata**: 50cc, 100cc, 150cc o 200cc, tutte aperte da subito. Vale in tutti i mondi e decide anche quanto
sono bravi gli avversari, come nelle coppe: 50cc facili, 100cc normali, 150cc e 200cc difficili. Si cambia quando si vuole, dalla prima schermata o
dalla pausa, e una vittoria vale uguale a ogni cilindrata. Dopo tre sconfitte di fila su una prova mai vinta il gioco propone di scendere di una.
Le chiavi dei tre boss aprono il castello del boss finale.

Chi vince la rivincita col boss finale prende il titolo «Fuoriclasse»; chi vince tutte le prove dell'Avventura, la tinta Cangiante, che cambia colore
mentre corri. Altre due tinte e un titolo vanno a chi porta tutte e 12 le reliquie a oro e poi a platino. Queste tinte e questi titoli non si comprano.

## I pets, il Garage e il Profilo

<p align="center"><img src="docs/media/piloti.webp" alt="I diciotto pets sui loro kart, che ruotano" width="900"></p>

Sono i pets di **[Herdr Pets](https://github.com/giuliocapecchi/herdr-pets)** di **Giulio Capecchi**, ridisegnati in 3D pixel per
pixel. Ognuno ha statistiche, battute e un carattere suo quando lo guida il computer.

> **Anatra**: «Quack. Hai provato a spiegarlo a me?»<br>
> **Polpo**: «Otto braccia, zero conflitti di merge.»<br>
> **Pinguino**: «Tutto sotto controllo. In produzione fa solo freschino.»

Nel **Garage** li vesti con le monete guadagnate in gara: cappelli, occhi, tinte, livree, portafortuna, clacson, feste d'arrivo e rarità.
Tutto si può provare prima di comprarlo, anche in pista. L'aspetto non cambia le prestazioni.

Il **Profilo** raccoglie vittorie, sfide con gli altri giocatori, dodici obiettivi che danno un titolo da mettere accanto al nome, quattro
medaglie a tempo per pista (per l'ultima si batte il fantasma del maestro) e una bacheca coi premi vinti e quelli che mancano. In LAN
scegli il nome di un altro giocatore per vedere il suo profilo e il conto delle sfide tra voi due.

## In pista

| | | |
|:-:|:-:|:-:|
| ![](docs/media/spiaggia.webp) | ![](docs/media/vulcano.webp) | ![](docs/media/bosco.webp) |
| ![](docs/media/neon.webp) | ![](docs/media/ghiaccio.webp) | ![](docs/media/stelle.webp) |
| ![](docs/media/rovine.webp) | ![](docs/media/laguna.webp) | ![](docs/media/crinale.webp) |

Le piste sono dodici, in tre coppe, con strade larghe circa nove kart. Cambiano a ogni giro: un avviso compare poco prima. In alcune cambia anche la
strada, soprattutto nella **Coppa Bussola**: l'acquedotto crolla, la laguna si svuota, lo scalo apre ogni volta una via diversa e dalla montagna si scende per tre versanti.
I cartelli con la freccia indicano dove passare, le transenne dove è chiuso.

Con **dieci monete** la casella diventa d'oro e gli oggetti partono **potenziati**: la Cassa TNT scoppia al contatto, lo Scudo dura finché non
para un colpo, il Disco può colpirne due, il Disco a ricerca sfonda una difesa, la Corona travolge anche chi incontra per strada. Se ti colpiscono
perdi monete, e sotto le dieci gli oggetti tornano normali. Le monete perse restano in pista per gli altri. Il potenziamento si toglie dalle Opzioni
e, in LAN, dalle regole della lobby.

| | |
|:-:|:-:|
| ![](docs/media/quattro.webp) | ![](docs/media/battaglia.webp) |
| **Fino a 4 sullo stesso schermo** | **Battaglia a palloncini** in tre arene |

Gran Premio, gara singola, prova a tempo contro il tuo fantasma, battaglia, anche a squadre fino a sei contro sei,
e un Torneo a sorpresa di quattro prove con un solo podio alla fine. In LAN ci sono tutte tranne la prova a tempo.
A fine gara il replay mostra al rallentatore il colpo più crudele, il sorpasso decisivo e l'arrivo. Si salta con un tasto e si spegne dalle Opzioni.
Chi non ha mai corso trova l'invito a **Impara a guidare**: dieci lezioni brevi in pista, una alla volta e senza gara. Il gioco si ferma, mostra il tasto e riparte quando lo premi. Si riaprono da «Come si gioca».
Se al computer sono collegati più schermi, chi gioca in locale può averne uno a testa: si accende da «Giocatori».

<p align="center"><img src="docs/media/oggetti.png" alt="I ventisette oggetti del gioco" width="820"></p>

## Comandi

| | Tastiera | Xbox e simili | PlayStation | Telefono |
|---|:-:|:-:|:-:|:-:|
| Accelera | `W` `↑` | `A` `RT` | `✕` `R2` | automatico |
| Freno e retro | `S` `↓` | `B` `LT` | `○` `L2` | FRENO |
| Sterzo | `A` `D` `←` `→` | stick, croce | stick, croce | appoggia e trascina |
| Salto e derapata | `Spazio` | `RB` `X` | `R1` `□` | SALTO |
| Oggetto (tenuto: difesa) | `E` | `LB` | `L1` | OGG (trascina: mira) |
| Guarda dietro | `Q` | `Y` | `△` | DIETRO |
| Microfono (in LAN) | `V` | `VIEW` | `VIEW` | pulsante in gara |
| Pausa | `P` `Esc` | `Start` | `Options` | ‖ in alto |

**La derapata dà un turbo**: tieni premuto il tasto in curva, aspetta che le scintille cambino colore (azzurre, arancio, viola: il turbo dura di più) e lascialo.

Tutto il resto è in **Come si gioca**: tecniche, la scheda di ogni oggetto, che cosa fanno le barre, le modalità e l'Avventura. Si apre anche dalla pausa. Nei menu il «?» in alto a destra (`H`, `Y` sul gamepad) spiega la schermata in cui sei, e l'ingranaggio accanto (`O`, `X` sul gamepad) regola musica, effetti, chat vocale e microfono senza uscirne.

### Da un telefono

Il gioco si apre dal browser del telefono, in orizzontale, con tutte le modalità: il computer che lo ospita resta acceso e il telefono sta sulla stessa rete. L'indirizzo e il codice QR sono in **Partita in LAN**, alla voce **Invita**. Grandezza dei comandi e lato dello sterzo si cambiano in Opzioni, **Comandi del telefono**. Lì c'è anche **Sterza col telefono**: lo inclini per sterzare e gli dai uno scossone per saltare. I browser danno i sensori solo alle pagine sicure, quindi il gioco si riapre in `https` con un certificato creato dal computer che ospita: compare un avviso, che si accetta una volta. Account e tempi passano da soli. Su iPhone, aggiungere la pagina alla schermata Home (Condividi → Aggiungi alla schermata Home) la apre a tutto schermo.

## Partita in LAN

1. Avvia il gioco e apri **Partita in LAN**: trovi le lobby aperte nella tua rete, con chi c'è e che cosa si corre. **Unisciti** entra subito, **Richiedi** aspetta la risposta dell'host.
2. Oppure scegli **Crea lobby** e, se vuoi, dalle un nome. Da **Invita** mandi un invito a chi ha il gioco aperto, copi il link per gli altri o mostri il codice QR a chi gioca dal telefono: per entrare con il link basta il browser, non si installa niente.
3. L'host sceglie la gara e dà il via. Decide anche chi può entrare (lobby aperta, su richiesta o solo su invito), e dalla scheda di un giocatore può nominarlo host o espellerlo.

Nella lobby c'è la **chat vocale**: premi `V` per accendere il microfono. In gara si sente solo chi è vicino, più acuto se si avvicina e più grave se si allontana; nella battaglia a squadre i compagni si sentono ovunque, e chi è rimpicciolito dal fulmine ha la voce acuta. L'altoparlante accanto al nome, sopra al kart e nella classifica, dice chi si può sentire: più onde vuol dire più forte, verde che sta parlando, una croce che l'hai silenziato. Mentre qualcuno parla la musica si abbassa (si spegne dall'ingranaggio); l'host può cambiare la regola o spegnere la chat. Il link d'invito è di due tipi: **Normale**, che apre subito il gioco e fa solo ascoltare, e **Con voce e movimento**, che porta alla pagina `https`, dove funzionano il microfono e i sensori del telefono. Lì il browser mostra prima un avviso, spiegato dal gioco. Chi è entrato con il primo può passare all'altra pagina premendo `V`, senza lasciare la lobby.

Chi ha il gioco sul proprio computer entra sempre con il suo account: anche aprendo il link di un altro, il gioco propone di usare il profilo che c'è già. Chi perde la rete ha 20 secondi per rientrare, col kart fermo in pista; poi è fuori, ultimo e senza punti. Quando arriva il primo, gli altri hanno 30 secondi.

**Sempre accesa.** Su un computer che resta acceso, `npm start -- --lobby "Sala giochi"` tiene in rete una lobby con quel nome, anche quando è vuota.

**La lobby non compare?** Di solito è il firewall del computer che ospita: il terminale suggerisce il comando giusto. Alcune reti Wi-Fi, soprattutto quelle per gli ospiti, non lasciano che i dispositivi si vedano tra loro: lì non funziona nemmeno il link.

> Il server è pensato per la rete di casa o dell'ufficio, tra persone che si fidano: non esporlo su Internet.

## Da dove viene

```mermaid
flowchart LR
  K["🏁 Turbo Pixel Kart<br/>motore, piste, oggetti, LAN"] --> T["🐾 <b>Turbo Pets Kart</b>"]
  P["🦆 Herdr Pets<br/>i 18 pets, cappelli, occhi"] --> T
```

- **[Turbo Pixel Kart](https://github.com/EmanueleRsp/turbo-pixel-kart)** è il gioco di partenza, con i suoi piloti. Nella sua pagina
  è spiegato anche come è fatto: JavaScript puro, grafica e musica generate dal codice.
- **[Herdr Pets](https://github.com/giuliocapecchi/herdr-pets)** è il progetto da cui vengono i pets: stanno in una finestra di Herdr e
  reagiscono a quello che fanno i tuoi agenti. Grazie a Giulio per averli creati.

## Licenza

[MIT](LICENSE). I pets sono © Giulio Capecchi, licenza MIT: testo e dettagli in [NOTICE](NOTICE). Progetto amatoriale e gratuito.
