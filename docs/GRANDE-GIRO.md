# Il Grande Giro: specifica

Progressione per Turbo Pets Kart. Ciò che è comune ai due giochi nasce in Turbo Pixel Kart, dove resta nascosto.
Struttura ispirata ai giochi di kart con avventura a mondi; nomi, mappe, musiche, grafica e testi sono originali.
Non si nominano mai giochi esistenti nel codice, nei testi o nei commit.

## Dipendenze: non si toccano
`node_modules` può essere un collegamento a una cartella condivisa con altre copie del gioco: reinstallare da qui svuota anche quelle.
**Mai `npm ci`, `npm install` o cancellazioni al suo interno.** Le dipendenze sono già pronte e non se ne aggiungono; se ne manca una, ci si ferma e lo si segnala.
Le prove complete si lanciano con `npm test`, che limita i file in parallelo; con `node --test` diretto si aggiunge sempre `--test-concurrency=4`.
Una sola serie completa alla volta, e ogni browser di prova si chiude appena finito: il computer è condiviso.
Per togliere una copia di lavoro si toglie prima il collegamento (`unlink node_modules`), poi la copia.

## Principi
- Chi gioca di più si fa riconoscere, non diventa più forte. Rarità, shiny e articoli del negozio cambiano solo l'aspetto.
- Se perdi non perdi nulla; si riprova con un tasto.
- Il gioco resta giocabile a ogni commit. Tutto ciò che si vede funziona con tastiera e controller, a 1, 2, 3 e 4 giocatori dove ha senso.
- Nessuna funzione a metà: ciò che si raggiunge dai menu è finito, oppure non compare.

## 1. Piste
- Misura di partenza (150cc, 12 bot forti, 3 giri): mediana 72-80 s, giro migliore 18-21 s, lunghezza circa 10.000-10.500.
  Obiettivo: **mediana 95-110 s**, cioè piste più lunghe del 30-45%, con più varietà (dislivelli apparenti, bivi, salti, tratti
  stretti e larghi, scorciatoie con rischio). Mai allungare rallentando i kart o aggiungendo rettilinei vuoti.
- Il mondo resta 4096x4096 se le piste ci stanno senza accavallarsi; altrimenti decide chi progetta il motore, misurando memoria e tempi.
- **Tutte le piste cambiano da un giro all'altro.** Le otto di oggi con cambi leggeri (uno o due per giro: un ponte crolla e si
  apre un passaggio, la marea scende, la lava sale, un cancello devia). Le quattro della Coppa Bussola con cambi forti:
  una che crolla, una con marea e passaggio dal giorno alla notte, una con un bivio che le barriere spostano a ogni giro,
  una discesa in tre tratti senza ripetizioni (o la forma più vicina che il motore regge bene).
- Il cambio scatta quando il primo comincia il giro 2 e il giro 3; oltre il terzo resta lo stato 3 (gare di 1 giro: solo stato 1).
  È uguale per tutti, annunciato circa 10 s prima con un suono e un lampeggio sulla mappa piccola, deterministico. **Nessuna scritta in gara:** dove passare lo
  dicono la strada stessa, con frecce luminose a terra e pannelli, le transenne dove è chiuso e i paletti ai lati dei salti nuovi. Prima di ogni cambio c'è
  almeno una freccia (lo controlla `tools/track-checks.mjs`). Nessuno resta intrappolato:
  chi si trova nel punto che cambia viene accompagnato o rimesso in strada senza penalità.
- Bot, giri, rientri, fantasmi, LAN, specchio e schermo diviso rispettano lo stato corrente.
- Terza arena di battaglia, che serve anche alla terza terra.
- Da chiudere rifacendo le piste: troppe cadute su Autostrada Stellare e Bosco Stregato, terza scintilla irraggiungibile su
  Prato Lucente, kart che ricompaiono sovrapposti, pixel spezzati dove le scorciatoie si uniscono alla strada.

## 2. Kart
- I sei di oggi si pareggiano: ognuno vince tra 0,85 e 1,15 volte l'atteso nelle gare simulate, sulle piste nuove. Poi non si toccano più.
- Sei nuovi, con la stessa regola: Tinozza (Oca), Fornace (Drago), Gommone (Polpo), Rullo (Chonk), Carrello (coppa di gemme),
  Girevole (30 gare finite in LAN). Bozzetti: karts-bozzetto.js e solid-bozzetto.js nei materiali del progetto.
- I record ripartono (nuova generazione di guida). L'archivio conserva **tutte** le generazioni, non solo l'ultima.

## 3. Account locali
- Il salvataggio di oggi diventa il primo account senza perdere nulla; l'originale resta come riserva. Massimo otto, nome e pet, nessuna password.
  «Chi gioca?» compare solo se ce n'è più di uno. Ogni account ha un codice casuale fisso (senza crypto.randomUUID).
- Sullo stesso schermo ognuno sceglie il suo account o «Ospite», e ognuno guadagna per sé.
- Volume, tasti, tempi e fantasmi restano del computer, col nome di chi li ha fatti; medaglie e coppe sono dell'account.
- «Porta con te»: esporta e importa un account in un file. Importare un account già presente chiede quale tenere, non somma le monete.
- Tutte le letture e scritture dei progressi passano da un modulo solo, così un domani un server facoltativo si aggancia lì. Il server non si fa ora.

## 4. Il Grande Giro (campagna)
- **Tre terre da guidare liberamente**, una mappa 3D ciascuna, con portali che mostrano nome, premio preso e requisito. Dal menu di
  pausa si salta direttamente a una prova già aperta. Le terre sono collegate da porte.
  Terra 1: le quattro piste della Coppa Peperoncino. Terra 2: Coppa Saetta. Terra 3: Coppa Bussola.
- **Si entra guidando, senza tasti.** Chi si ferma o rallenta davanti a un portale aperto, o ci guida dentro, carica un anello di luce: in circa un secondo è
  pieno e il portale lo risucchia (il kart viene tirato dentro, gira e rimpicciolisce, poi il cerchio si chiude). Allontanarsi prima lo annulla.
  Chi passa davanti senza rallentare non viene preso. Il tasto resta, per chi vuole entrare subito.
  Un portale con una sola prova da fare la avvia; con più prove aperte mostra la scelta, già ferma su quella che manca. Un portale chiuso non tira: dice perché.
  Tornando da una prova, o chiudendo la scelta, il portale resta spento finché non ci si allontana: mai risucchiati due volte di fila.
  Le porte tra le terre funzionano allo stesso modo.
  Con «Meno scosse e lampi» niente giravolta: solo il cerchio che si chiude.
- **Il «!» solo dove c'è qualcosa di nuovo.** Su mappa, portali ed elenco delle prove: nuovo e mai vinto (rombo rosso col «!», che si muove), ancora da fare dove si è già
  vinto (cerchio vuoto per una prova, disco d'oro mezzo pieno per un portale o un mondo, fermi), fatto (disco d'oro con la spunta), chiuso (lucchetto grigio). Si distinguono anche senza colori.
- **La campagna si spiega da sola:** la presentazione mostra la storia in una striscia di quattro passi; ogni trofeo dice quanti se ne hanno in quel mondo e che con quattro si sfida il boss,
  ogni pista che si apre quante se ne possono correre adesso; in «Come si gioca» uno schema con la storia e gli extra facoltativi; al primo gettone di un colore a che cosa serve e quanti ne
  mancano; battuto il primo rivale, una volta sola, le prove che si sono aperte.
- **Trofeo:** arrivare primi nella gara. 4 per terra, 12 in tutto. All'inizio della terra i portali si aprono via via.
- **Rivale:** con i 4 trofei della terra si può sfidare: Oca nella sua rimessa, Drago nella fucina, Polpo nel relitto. Battuto dà una chiave (apre la terra dopo) e il suo kart.
- **Dopo il rivale**, in quella terra si aprono per ogni pista:
  - *Reliquia*: da soli, 3 giri, casse che fermano il cronometro per 1, 2 o 3 secondi; romperle tutte toglie 10 secondi. Gradi zaffiro, oro, platino.
    In gara, sotto al cronometro, solo la clessidra e il tempo del prossimo grado: nessuna frase.
  - *Gettone*: gara in cui raccogliere le lettere T, P, K sparse sulla pista **e** arrivare primi. Tre colori, quattro gettoni ciascuno, mescolati tra le terre.
- **Cristalli:** una prova per terra, in arena: 20 cristalli entro il tempo, tra Casse TNT, casse instabili (dal secondo mondo) e cristalli in aria da prendere saltando dalle rampe.
  Le scatole danno solo turbo e bombe. Tutto sta sempre nello stesso posto: il giro si impara. Dà un gettone viola.
- **Gemme:** quattro gettoni di un colore (o i tre viola) aprono la coppa di quel colore: quattro piste di fila, vinta se si è primi.
  La rossa dà il Carrello, le altre tre un oggetto esclusivo ciascuna, mai in vendita.
- **Finale:** con tre chiavi si sfida Chonk, che dà il Rullo, il podio e il titolo di Campione. Con 12 reliquie si apre la
  rivincita, più dura, col finale vero. Percentuale di completamento in vista; oltre il 100% con tutte le reliquie d'oro.
- **Tutte le reliquie:** dodici almeno d'oro danno la tinta «Oro puro», dodici di platino la tinta «Platino» e il titolo «Imprendibile». Vale la reliquia migliore di ogni pista, a qualunque cilindrata.
  Niente si compra e la percentuale resta a 101: da lì in poi l'Avventura conta quelle di platino.
- **Duelli:** uno contro uno, partenza al verde per entrambi. Il boss attacca a serie di tre mosse, annunciate un secondo prima, la terza più grossa;
  poi riprende fiato. Chi le schiva tutte lo trova sfinito e lo passa, e da lì il boss va un po' più piano per il resto della gara. Se resta indietro recupera, ma piano, con un tetto, e mai nell'ultima parte
  dell'ultimo giro; se scappa rallenta, così resta dove le sue mosse arrivano. Ciò che tira in avanti va nella corsia in cui eri: basta cambiarla.
  Chi è colpito ha qualche secondo di tregua, più lunga a ogni colpo. In gara nessuna scritta lo spiega: si impara guardando il boss, che ha un allarme sulla testa
  prima della mossa e gocce di sudore quando è vulnerabile, ascoltandolo e, se è alle spalle, dal suo ritratto in basso dalla parte da cui
  arriva, che lampeggia prima della mossa e resta acceso finché può colpire.
  Oca: bucce, poi «Honk!» col ventaglio; carica; larghissima in curva quando riprende fiato. Drago: scia di fuoco, poi una che taglia la strada; palle di fuoco
  col naso che fuma; nella pausa è senza turbo. Polpo: bolle, poi inchiostro; nella pausa è largo e scivoloso sull'asciutto. Chonk: si gonfia e semina cuscini,
  rotola addosso o li tira; si ferma solo se si schiva tutta la serie, si riprende in fretta dai colpi e all'ultimo giro ha più fretta. È il più duro a ogni cilindrata.
  Nella rivincita spicca un salto: l'onda del tonfo si evita saltellando.
- **Quanto è duro un boss** (`strengthOf` in `shared/sim/duel/setup.js`). Salendo di cilindrata attacca più spesso, da 150cc con una mossa in più per serie, e all'ultimo giro quasi smette di
  aspettare chi è indietro; a 200cc è anche più veloce. Il preavviso non cambia mai. A ogni sconfitta di fila cala un po' in tutto, poco all'inizio e poi di più, fino alla decima; una vittoria
  azzera il conto. Il gioco non lo dice. Attesi al primo tentativo, con piloti simulati: a 50cc chi comincia vince due volte su tre (la rivincita una su due); a 100cc chi guida così così una su quattro (la rivincita una su sei), chi guida
  bene più di una su due; a 150cc e 200cc chi guida bene circa una su due, un po' meno contro Chonk, e sempre più spesso dopo le sconfitte.
- **Quanto sono bravi gli avversari** (`fieldOf` in `shared/giro/events.js`). Crescono coi trofei vinti: a 100cc dalle prime gare, facili, fin quasi a quelli difficili; a 50cc si muovono appena, a 150cc e
  a 200cc partono già bravi e alla fine lo sono tutti, e calando non scendono mai sotto un vero avversario Difficile (`least`): le caselle shiny restano guadagnate. A 100cc il limite è 0,5: chi guida ormai da medio vince circa sei volte su dieci, chi è alle prime armi quasi mai, e gli conviene scendere a 50cc. Le prove di un mondo già passato non diventano più dure della sua ultima gara. A ogni sconfitta di fila sulla stessa prova calano un po', come i boss; una
  Coppa Gemma persa vale due sconfitte. Il gioco non lo dice. Trofei vinti al primo tentativo, media dei tre mondi, con piloti simulati:
  a 50cc chi comincia 78%, a 100cc chi guida così così 28%, a 150cc chi guida bene 55%.
- **Cilindrata**, la sola cosa che si sceglie: 50cc, 100cc, 150cc o 200cc, aperte da subito e cambiabili quando si vuole. Vale in tutte le terre, per boss, coppe, reliquie e cristalli, e decide
  la bravura degli avversari come nelle coppe: 50 facili, 100 normali, 150 e 200 difficili. Una vittoria vale uguale a ogni cilindrata. Dopo tre sconfitte di fila su una prova mai vinta
  il gioco propone di scendere di una; contro un rivale, dalla terza di fila si può anche chiedere un consiglio, che resta nascosto finché non lo si apre.
  Condizione: un principiante simulato a 50cc vince almeno il 60% delle gare e il 50% dei duelli; uno medio a 100cc vince al primo tentativo tra il 15 e il 40% delle gare; uno bravo a 150cc e 200cc tra il 35 e il 70% dei duelli.
- **Un'Avventura sola.** Non si azzera e non si ricomincia. La prima schermata dice a che punto si è e che cosa resta; le prove si scelgono guidando nel mondo.
- **Due premi:** il titolo «Fuoriclasse» a chi vince la rivincita col boss finale, la tinta «Cangiante», che cambia colore mentre si corre e non si compra, a chi vince tutte le prove.
- **Una persona sola:** l'Avventura è dell'account attivo. Chi vuole giocare in compagnia sullo stesso schermo ha coppe, gare e battaglie.
- Battute brevi dei rivali prima e dopo, saltabili. Le loro mosse si vedono solo nei duelli: fuori dall'Avventura i pets corrono tutti allo stesso modo.

## 5. Monete e Garage
- In pista contano le monete raccolte, massimo 20 in tre giri, anche se poi si perdono; all'arrivo da 10 (primo) a 5. Conta ogni modalità con avversari, LAN compresa.
  Una pista vuota rende meno della metà. Una volta sola: 5 per trofeo, gettone e grado di reliquia, 10 per gemma, niente per i rivali.
- Coppe: 20 oro, 10 argento, 5 bronzo, pagate anche per quelle già vinte al primo avvio; migliorando si riceve la differenza.
- Tutti i prezzi in una tabella sola: tinta 50, Non comune 80, occhi e clacson 100, cappello 150, Rara 200, livrea e metallizzata 250,
  portafortuna 300, Epica e cappello elaborato 400, festa d'arrivo 600, Leggendaria 900. Le rarità si comprano in ordine.
- Gli oggetti estetici già disponibili oggi (cappelli e occhi) che un giocatore **sta usando** restano suoi.
- Si vede e si prova tutto addosso prima di pagare; ciò che non si vende mostra come si conquista.
- Rarità, da dietro: niente, sciarpa verde, mantellina blu, mantello viola con spilla, mantello d'oro con scintille.
  In più, crescendo: **Epica** ha un'aura viola che respira piano attorno al pet; **Leggendaria** un'aura d'oro, scintille e una piccola scia di polvere dorata
  dietro al kart quando corre. Aura piena in Garage, scelta del pilota, targhetta, risultati, podio e Passaporto; in gara più discreta, ma si riconosce da chi insegue.
  Chi le ha comprate deve accorgersene subito, anche guardando il proprio kart da dietro.
  I colori della guida vengono prima: durante derapata, turbo, scia, tregua, stella e altri effetti degli oggetti la scia dorata si spegne e l'aura si attenua.
  Lo shiny resta distinto e si somma. Con «Meno scosse e lampi» l'aura sta ferma e la scia non c'è. Solo aspetto: nessun effetto sulla gara.
- **Shiny**, mai in vendita: con quel pet, una vittoria su ognuna delle dodici piste, 150cc o più, almeno 3 giri e sette
  avversari Difficili (una persona conta come avversario). Le caselle restano per sempre.

## 6. Passaporto
- Statistiche dell'account da ogni gara (da soli, stesso schermo, LAN): vittorie, coi colleghi, pet e kart preferiti, pista migliore e peggiore,
  rimonta più bella, scontri diretti per codice account, monete guadagnate, percentuale del Giro.
- Dodici imprese, ognuna con un titolo da portare accanto al nome; nessuna segreta, nessuna dovuta al caso o alla ripetizione.
- Medaglie a tempo, quattro per pista; l'ultima batte il fantasma del maestro (generato da un guidatore simulato).
- Bacheca con i vuoti in vista.

## 7. In LAN
- Il server resta l'autorità della gara. Protocollo nuovo; versioni o giochi diversi ricevono un messaggio chiaro.
- Kart da vincere: chi ospita decide se prestarli a tutti.
- Le lobby in rete si trovano da sole; si entra, si chiede di entrare o si viene invitati (`docs/CONTRATTI.md`, sezione 29).
- Eliminazione (anche da soli e sullo stesso schermo): due fuori a ogni giro; chi è fuori guarda la regia dei duelli.
- Classifica laterale: persone con colore e nome, bot spenti; riga rossa del taglio nell'eliminazione.
- Passaporto degli altri in sala d'attesa e tra le gare di coppa: solo vanti, più «Tra voi due». Il server ricostruisce la scheda da campi noti e limitati.
- Battaglia a squadre, fino a 6 contro 6, con colore e simbolo. Serata del Giro: gara, eliminazione, senza oggetti, squadre, punti sommati e podio per tutti.

## 8. Spettacolo
- Arrivo al rallentatore dopo ogni gara, 3 s, sulla persona meglio piazzata e su chi le è più vicino; fotofinish sotto un decimo, col distacco
  (si registra anche chi taglia dopo la bandiera, senza cambiare la classifica). Prima, il colpo più crudele, 5 s, se c'è stato.
  Meno di 10 s in tutto, ognuno salta sul proprio schermo, si spegne in Opzioni.
- **Più schermi:** in compagnia, con due o più schermi collegati, ognuno può avere il suo. La gara resta una sola: ogni schermo in più è una finestra disegnata
  dalla pagina del gioco. Si accende da «Chi gioca?»; chiudere una finestra in gara mette in pausa e riporta allo schermo diviso.
- Targhetta spiritosa all'arrivo, vibrazione del controller, versi dei pets in gara (senza fumetti, che coprirebbero la strada), temi delle feste con opzione per spegnerli.

## 9. Oggetti e rimonta
- Chi è indietro riceve oggetti da rimonta: contano insieme posizione e distacco dal primo, com'è già. Va resa più generosa e più netta.
  Misura di partenza (150cc, 12 bot, 18 gare): oggetti forti (stella, razzo, fulmine, peperoncino d'oro o triplo) al 4° nel 4-5% delle scatole,
  al 6° nel 9-14%, all'8° nel 26-30%, al 12° nel 56-67%; il 4° trova ancora monete e bucce una volta su cinque. L'ultimo è di solito a 10 s
  dal primo, ma la scala arriva in fondo solo oltre i 15.
  Obiettivo: 4° 10-15%, 6° 25-30%, 8° 40-50%, ultimi due 75-85%; monete e bucce quasi sparite dal 5° in giù; al primo mai oggetti da rimonta.
  Chi rimonta deve sentirlo, ma chi guida meglio continua a vincere più spesso: si verifica con guidatori simulati di bravura diversa.
- Tre oggetti nuovi, solo con un uso che oggi manca (niente doppioni di quelli presenti):
  - **Cassa a tempo**: lasciata in pista; chi la prende se la ritrova sulla testa, tre secondi di conto alla rovescia, poi scoppia. Si scrolla via saltellando più volte.
  - **Bolla scudo**: para un colpo solo, da qualunque parte, e dura pochi secondi; toccando un avversario lo fa sbandare e si consuma.
  - **Ampolla**: a terra o lanciata in avanti; chi la prende ha per qualche secondo una nuvola sulla testa che lo rallenta e gli cambia l'oggetto in mano.
- **Invisibilità**, solo in battaglia: per 6 secondi gli avversari non vedono il kart, né il suo punto sulla mappa, né ciò che porta; solo da vicinissimo un tremolio.
  Non è invulnerabile: un colpo ricevuto o dato, anche per contatto, fa riapparire. Dischi a ricerca e bot perdono il bersaglio. Potenziata dura 9 secondi e il primo
  attacco non tradisce.
- **Oggetti potenziati**: chi usa un oggetto con 10 monete addosso (il massimo) ne ottiene la versione potente. Le monete non si spendono, ma si perdono
  quando si viene colpiti: cadono dietro e ai lati, e chi le ha perse non può riprenderle. Si vede prima di usarlo (casella dorata e un suono quando si arriva a 10) e mentre agisce (colore diverso).
  Cassa: scoppia al contatto. Bolla: non scade finché non para. Ampolla: nuvola più lunga. Bomba: raggio più largo. Dischetto: più veloce, e dopo un colpo a segno
  ne cerca un secondo. Cercatore: più veloce, e sfonda una difesa. Buccia: sbandata più lunga e 6 monete perse invece di 3. Peperoncino, stella e razzo: durano un
  po' di più. Fulmine: effetto più lungo. Calamaio: effetto più lungo, e la strada scivola. Megafono: raggio più ampio.
  Corona: colpisce anche chi incontra per strada. Gli altri restano uguali. Vale anche per i bot e in LAN; in battaglia pure.
  Il vantaggio va a chi è già davanti, quindi si compensa: chi è nella seconda metà del gruppo trova più facilmente le monete che gli mancano, e la
  rimonta misurata sopra deve restare negli obiettivi anche coi potenziamenti accesi. Una voce in Opzioni e nella stanza LAN li spegne.
- Dopo l'arrivo la tabella è viva: i tempi compaiono man mano che gli altri tagliano il traguardo.

## 10. Meno botte a catena
- Misura di partenza, 150cc, 3 giri, chi corre nel gruppo di 12: 5 colpi e 8-10 urti forti a gara, cioè un guaio ogni 7 secondi circa; 6 guai su 10
  arrivano entro 5 secondi dal precedente; 6% della gara passato fermi. Con 8 kart cambia poco (4,5 colpi): non è il numero di kart.
  Senza oggetti restano 0,5 colpi e 3 urti forti: li causano gli oggetti, e chi è fermo viene poi tamponato.
- Obiettivo nel gruppo di 12: circa 4 colpi a gara (tra 3,5 e 4,5: meno non è meglio), urti forti non oltre 4-5, guai entro 5 secondi dal precedente
  sotto 3 su 10. Oggetti nuovi, potenziamenti e rimonta della sezione 9 compresi. Il distacco finale non cresce più del 15%.
- Leve: tregua di 4 secondi dopo un colpo, valida anche contro gli urti, e urti tra kart un po' meno violenti. Sono queste a togliere le catene.
- I bot restano aggressivi: usano le armi quando hanno un buon tiro, con un'attesa di pochi secondi al massimo (un po' di più in Facile); risparmiano solo
  chi è ancora in tregua; i loro scudi feriscono chi li tocca, come quelli delle persone. Le stesse regole valgono per tutti.
- Resta divertente: i colpi si sentono, difendersi serve, le gare restano combattute. In battaglia e nei duelli non cambia nulla.

## 11. Mai intrappolati dietro un muro
- Difetto: chi esce di strada poco prima di un muro se lo ritrova tra sé e la pista, e deve tornare indietro o proseguire fuori finché il muro finisce.
  Misura di partenza: su 11 piste su 12 c'è terreno percorribile oltre il muro, in media lungo un terzo dei bordi; il rientro arriva a migliaia di unità.
- Regola: uscire di strada costa tempo, ma non intrappola. Si rientra sempre **andando avanti**: di solito in 2-3 secondi, fino a 5 nei prati larghi.
  Conta dove un kart finisce davvero, non ogni punto della mappa: qualche residuo irraggiungibile o rarissimo va bene.
- Le piste tengono il loro carattere: non diventano corridoi. Prati, spiagge e nevai restano larghi dove lo erano accanto alla strada (il muro, se serve,
  sta in fondo), i tagli rischiosi restano, e non si aggiungono muri a ridosso della strada dove oggi il bordo è aperto.
- L'inizio e la fine dei muri accompagnano in pista chi arriva largo.
- Rete di sicurezza: riporta in pista solo chi ha un muro tra sé e la strada da circa 4 secondi, all'altezza raggiunta, senza perdere monete e senza
  guadagnare strada. Non scatta mai su chi sta rientrando da solo o sta usando un taglio.
- Tre tipi di bordo, da scegliere tratto per tratto, come si usa nel genere:
  1. **chiuso**: muro continuo sul bordo, dietro non si arriva mai (la barriera deve vedersi, niente muri invisibili a sorpresa);
  2. **aperto**: fascia di terreno lento accanto alla strada, senza muro in mezzo; l'eventuale muro sta sul lato esterno della fascia;
  3. **vuoto**: si cade e si viene riportati in pista subito.
  Il caso da eliminare è il quarto: strada, muro, terreno percorribile.
- Il punto in cui si viene riportati sta al centro della strada, lontano da muri, strettoie e burroni, e rivolto nel verso di marcia.
- Un test per ogni pista e per ogni stato, specchio compreso, controlla che nessuno dei punti di uscita provati diventi una trappola.

## 12. Versione, novità, aggiornamenti, crediti
Comune ai due giochi; testi, repository e crediti di ciascun gioco stanno nei suoi dati. Una sola voce nuova nel menu principale, **Extra**, con dentro
Novità, Versione e aggiornamenti, Crediti. La versione si legge anche, piccola, nella schermata del titolo.
- **Versione**: una fonte sola, `package.json`. Questa uscita è la 2.0.0. Un test controlla che le novità abbiano una voce per la versione corrente.
- **Novità** (`shared/news.js`): per ogni versione numero, data, titolo e da 4 a 12 schede, ciascuna con una figura presa dalla grafica del gioco e due righe di
  testo. Dopo la schermata del titolo, la prima volta che si apre una versione nuova, compaiono le schede: si scorrono con tastiera, controller, mouse e tocco,
  si saltano con un tasto e non tornano da sole. Chi ha saltato più versioni vede le schede di tutte, dalla più recente. Chi gioca per la prima volta
  non le vede. Si rileggono da Extra. Non coprono mai un invito in LAN: chi arriva da un collegamento alla stanza le trova la volta dopo.
- **Controllo**: il server, all'avvio e poi al massimo una volta al giorno o a richiesta, legge versione e novità dal ramo pubblico del repository, senza inviare
  dati su chi gioca. Senza rete, o con una risposta strana, tace e il gioco parte lo stesso. Si spegne da Extra. Se c'è una versione nuova, un
  segno su Extra e una scheda con le sue novità.
- **Aggiorna adesso**: solo con un gesto esplicito, e solo dal computer che ospita. Il server accetta la richiesta soltanto dal computer stesso (indirizzo locale,
  intestazioni Host e Origin giuste, gettone usa e getta): da un altro dispositivo o da un altro sito è rifiutata. Mai con una stanza o una gara in corso.
  Si procede solo se la cartella è un clone del repository giusto, sul ramo principale, senza modifiche locali; si va solo in avanti, senza forzare nulla.
  Le dipendenze si reinstallano solo se sono cambiate, mai attraverso un collegamento a un'altra cartella. Se un passo fallisce si torna alla versione di prima, che
  deve ripartire. Alla fine il server si riavvia sulla stessa porta e la pagina si ricarica da sola. I salvataggi non si toccano.
  In ogni altro caso niente pulsante: si spiega perché e si mostrano i comandi da copiare.
- **Chi è ospite in LAN** vede la versione di chi ospita e non può aggiornare.
  Chi ospita ma ha aperto il gioco dal proprio indirizzo di rete invece che da localhost (`code` uguale a `address`) non è un ospite: legge `reason`.
- **Crediti**: autori, opere di partenza con le loro licenze, librerie, collegamento al repository e alla segnalazione dei problemi. Solo ciò che risulta da `LICENSE`,
  `NOTICE` e `README`: nessun nome aggiunto. Scorrono da soli, si accelerano e si chiudono; nei Pets sfilano i piloti.
- `docs/USCITE.md` spiega in mezza pagina come si prepara un'uscita: numero, novità, etichetta.
- Il contratto tra server e pagina sta in `docs/CONTRATTI.md`, sezione «Aggiornamenti» (arriva col ramo giro/aggiornamenti), e prevale su ogni versione
  precedente. Le schermate usano `followUpdate({ onStep })` di `client/net/restart.js` per seguire l'aggiornamento, attendere il riavvio e ricaricare
  la pagina: non lo rifanno.

## 13. Nomi per chi gioca
Decisi dall'utente: parole che si capiscono senza spiegazioni. Valgono in tutti e due i giochi e **solo per ciò che si legge**: scritte, aiuto, consigli, battute,
novità, README. Identificatori, nomi di file, campi dei salvataggi, messaggi di rete ed eventi restano quelli di oggi, e così le parole usate nel resto di questa specifica.

| Prima | Adesso |
|---|---|
| Il Grande Giro, il Giro | Avventura |
| Cilindrata dell'Avventura | 50cc, 100cc, 150cc, 200cc |
| Terre di Casa | Mondo 1, Valle Verde |
| Terre Estreme | Mondo 2, Isole Estreme |
| Terre che Cambiano | Mondo 3, Terre Mutanti |
| Rivale | Boss (Chonk è il boss finale) |
| Prova reliquia | Corsa reliquia |
| Gettone (la prova) | Sfida TPK; ciò che si vince è il gettone TPK |
| Cristalli (la prova) | Sfida cristalli |
| Coppe delle gemme | Coppa Gemma, col suo colore |
| Serata del Giro | Torneo a sorpresa |
| Passaporto | Profilo |
| Imprese | Obiettivi |
| Buccia | Banana |
| Dischetto | Disco |
| Cercatore | Disco a ricerca |
| Calamaio | Inchiostro |
| Razzo pilota | Super razzo |
| Acchiappamosche | Pianta carnivora |
| Cassa a tempo (l'oggetto) | Cassa TNT |
| Bolla scudo | Scudo |
| Ampolla | Pozione |
| Jolly | Otto in uno |

Restano come sono: Garage, trofei, reliquie, chiavi, gemme, Gran Premio, Gara singola, Prova a tempo, Battaglia, Eliminazione, piste, coppe, kart e gli altri oggetti.
Le casse che fermano il tempo nella Corsa reliquia non sono la Cassa TNT e non si confondono con lei nei testi.
La sostituzione non è meccanica: articoli, accordi, plurali e frasi si riscrivono perché suonino naturali, e nessuna scritta esce dal suo riquadro.

## 14. Pet grandi uguali nei menu
Il menu si adatta al pet, mai il contrario: nessun pet si ridisegna per farcelo stare. A parità di kart tutti i pet si mostrano alla stessa scala, in ogni schermata che
li fa vedere interi (scelta, Garage, Profilo, premi, shiny). Orecchie, corna e cappelli alti possono sporgere dal riquadro, senza coprire scritte né uscire dallo schermo.

## Fuori, per scelta
Server centrale, casse a sorpresa, premi giornalieri, livelli di esperienza, easter egg. In Turbo Pixel Kart il Giro e il Garage restano nascosti
da una sola costante finché non hanno contenuti propri; piste, kart pareggiati, archivio dei record e motore valgono da subito in entrambi.
