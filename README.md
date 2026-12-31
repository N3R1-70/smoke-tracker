# Smoke Tracker 0.8

Diario personale delle sigarette rollate. È una pagina web installabile (PWA): nessun account, nessun server, dati solo nel browser del telefono e, se collegato, nel proprio Google Drive.

## Cosa fa
- Registra una sigaretta con un tocco, anche tenendo premuta l'icona dell'app e scegliendo "Registra sigaretta".
- Permette di annullare, correggere l'orario, eliminare e aggiungere sigarette dimenticate.
- Per ogni sigaretta puoi indicare momento (caffè, guida, stress...), percentuale fumata e nota.
- Indicatore ad arco: sigarette del giorno rispetto alla media degli ultimi 30 giorni conclusi (almeno 3), con spazio per lo sforamento fino al 150%.
- "Poco fa" registra in due tocchi una rollata fumata prima, per esempio durante una telefonata.
- Un adesivo NFC con l'indirizzo `?registra=1` registra all'apertura; una seconda lettura entro un minuto chiede conferma.
- Segnala le pause insolite, che possono nascondere una dimenticanza, e chiede conferma.
- Distingue sigarette rollate, dal pacchetto e offerte.
- Statistiche: media, andamento, orari, giorni della settimana, intervalli, momenti, confronto con il periodo precedente.
- Scorte di tabacco, cartine e filtri, con durata prevista e costo per sigaretta, mese e anno.
- Limite giornaliero facoltativo.
- Backup giornaliero facoltativo su Google Drive, tramite uno script nel proprio account Google.
- Backup JSON (unione o sostituzione) ed esportazione CSV.

## Come calcola
- **Giornata**: inizia alle 05:00 (modificabile). Una sigaretta alle 00:30 appartiene al giorno prima.
- **Media al giorno**: solo giorni conclusi e con dati. Oggi, i giorni vuoti e quelli segnati incompleti sono esclusi; i giorni segnati "Non ho fumato" valgono zero.
- **Intervalli**: solo tra sigarette della stessa giornata.
- **Tabacco usato**: sigarette × grammi per sigaretta (0,5 g finché non lo cambi). La percentuale fumata non riduce le scorte, perché il tabacco rollato è comunque consumato: serve a stimare quanto ne resta non fumato.
- **Tipi**: tutte contano nel totale e nel limite. Solo le rollate consumano tabacco, cartine e filtri; quelle del pacchetto scalano le sigarette pronte; le offerte costano zero.
- **Pause insolite**: durano almeno il doppio della pausa tipica e più del 95% delle altre, in una fascia oraria in cui almeno 9 giorni su 10 c'è una sigaretta. Servono 7 giorni validi. Non modificano mai le statistiche.
- **Scorte**: ultimo conteggio (o quantità iniziale) + acquisti − consumo.
- **Costo**: prezzo medio degli acquisti registrati.

## Pubblicazione
Settings → Pages → Deploy from a branch → `main`, cartella `/(root)`.

## Backup su Google Drive
1. Nell'app, sezione Dati: "Copia script" o "Condividi script". Lo script contiene una chiave segreta generata sul telefono: non metterlo nel repository.
2. Su script.google.com crea un progetto, sostituisci tutto il codice con lo script e salva.
3. Distribuisci → Nuova distribuzione → App web. Esegui come: te stesso. Accesso: Chiunque. Autorizza.
4. Copia l'indirizzo che finisce con `/exec` e incollalo nell'app.

La copia parte alla prima apertura di ogni giornata con internet: ad app chiusa non può partire. I file vanno nella cartella "Smoke Tracker", uno al giorno.

## Dati
Le registrazioni della 0.1 e 0.2 vengono lette senza conversioni. Cancellare i dati del browser le elimina: esporta regolarmente un backup e non caricarlo nel repository, che è pubblico.

## Carattere
Barlow Condensed, © The Barlow Project Authors, licenza SIL Open Font License 1.1, incorporato in `index.html`.
