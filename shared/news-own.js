// Le novità di ogni versione di questo gioco, dalla più recente: le mostra il gioco la prima volta che si apre e da Extra.
// L'elenco è JSON puro: così il server di chi ha una versione vecchia lo legge dal repository come testo, senza eseguirlo.
// `figure`: il disegno della scheda, tra quelli di client/ui/news-art.js e client/ui/news-own.js. Come si prepara un'uscita: docs/USCITE.md.
export const NEWS = [
  {
    "version": "2.0.0",
    "date": "2026-12-30",
    "title": "L'Avventura",
    "cards": [
      { "figure": "giro", "title": "Nuova modalità: l'Avventura", "text": "Tre mondi e quattro boss da affrontare da soli, alla cilindrata che scegli: da 50cc a 200cc. Se batti un boss vinci il suo kart." },
      { "figure": "garage", "title": "Il Garage", "text": "Con le monete vinte in gara compri cappelli, tinte, livree e clacson per i tuoi pets. Puoi provare tutto prima di comprare." },
      { "figure": "rarita", "title": "Rarità e pets shiny", "text": "Le rarità si comprano nel Garage: Epica e Leggendaria danno un'aura. Un pet diventa shiny se vinci con lui a 150cc su tutte e 12 le piste." },
      { "figure": "passaporto", "title": "Il Profilo", "text": "Le tue vittorie, le medaglie, i premi e dodici obiettivi, ognuno con un titolo. In LAN apri la scheda di un altro giocatore per vedere il suo." },
      { "figure": "piste:rovine,laguna,scalo,crinale", "title": "Piste che cambiano a ogni giro", "text": "Ora le piste sono dodici, con strade più larghe, e cambiano a ogni giro. I muri non ti bloccano più. I record ripartono da zero." },
      { "figure": "oggetti:cassa,scudo,ampolla,velo", "title": "Oggetti nuovi e potenziati", "text": "Arrivano Cassa TNT, Scudo, Pozione e, in battaglia, l'Invisibilità. Con dieci monete addosso gli oggetti sono più forti." },
      { "figure": "serata", "title": "Tre nuove modalità", "text": "Eliminazione, battaglia a squadre e Torneo a sorpresa: quattro prove di fila su piste a sorpresa, coi punti sommati." },
      { "figure": "lezioni", "title": "Impara a guidare", "text": "Dieci lezioni brevi in pista, una alla volta e senza gara: se sbagli riprovi subito. Si aprono da Come si gioca." },
      { "figure": "moviola", "title": "Replay finale", "text": "Dopo la gara rivedi il colpo più crudele, il sorpasso decisivo e l'arrivo. Poi la classifica si completa man mano che gli altri tagliano il traguardo." },
      { "figure": "account", "title": "Account multipli", "text": "Fino a otto account sullo stesso computer, ognuno con i suoi trofei, le sue monete e i suoi pets vestiti come vuole." },
      { "figure": "rete", "title": "Lobby in LAN", "text": "Trovi le lobby aperte nella tua rete, inviti gli altri giocatori e decidi chi può entrare. Ognuno gioca col proprio account." },
      { "figure": "voce", "title": "Chat vocale", "text": "In LAN ci si parla: nella lobby senti tutti, in gara chi ti è vicino. Un simbolo accanto al nome dice chi puoi sentire. Usa le cuffie." },
      { "figure": "telefono", "title": "Multigiocatore da telefono", "text": "Inquadra il codice QR della lobby. Con i comandi di movimento inclini per sterzare e scuoti per saltare; se preferisci, ci sono i comandi touch." }
    ]
  },
  {
    "version": "1.0.0",
    "date": "2026-12-22",
    "title": "La prima versione",
    "cards": [
      { "figure": "piloti", "title": "Diciotto pets al volante", "text": "Vengono da Herdr Pets, coi loro occhi, i loro cappelli e le loro battute. Ognuno guida a modo suo." },
      { "figure": "piste:prato,vulcano,ghiaccio,stelle", "title": "Otto piste in due coppe", "text": "Prati, vulcani, ghiaccio e un'autostrada tra le stelle, con scorciatoie, salti e tratti in antigravità." },
      { "figure": "oggetti:corona,peperoneoro,razzo", "title": "Oggetti e colpi bassi", "text": "Chi è indietro trova gli oggetti più forti. La Corona invece insegue sempre chi è primo." },
      { "figure": "rete", "title": "Da soli o in compagnia", "text": "Fino a quattro sullo stesso schermo e fino a dodici in LAN, con coppe e battaglia a palloncini." }
    ]
  }
];
