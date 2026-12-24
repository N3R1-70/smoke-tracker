# Smoke Tracker 0.3

Diario personale delle sigarette rollate. È una pagina web installabile (PWA): nessun account, nessun server, dati solo nel browser del telefono.

## Cosa fa
- Registra una sigaretta con un tocco, anche tenendo premuta l'icona dell'app e scegliendo "Registra sigaretta".
- Permette di annullare, correggere l'orario, eliminare e aggiungere sigarette dimenticate.
- Per ogni sigaretta puoi indicare momento (caffè, guida, stress...), percentuale fumata e nota.
- Statistiche: media, andamento, orari, giorni della settimana, intervalli, momenti, confronto con il periodo precedente.
- Scorte di tabacco, cartine e filtri, con durata prevista e costo per sigaretta, mese e anno.
- Limite giornaliero facoltativo.
- Backup JSON (unione o sostituzione) ed esportazione CSV.

## Come calcola
- **Giornata**: inizia alle 05:00 (modificabile). Una sigaretta alle 00:30 appartiene al giorno prima.
- **Media al giorno**: solo giorni conclusi e con dati. Oggi, i giorni vuoti e quelli segnati incompleti sono esclusi; i giorni segnati "Non ho fumato" valgono zero.
- **Intervalli**: solo tra sigarette della stessa giornata.
- **Tabacco usato**: sigarette × grammi per sigaretta (0,5 g finché non lo cambi). La percentuale fumata non riduce le scorte, perché il tabacco rollato è comunque consumato: serve a stimare quanto ne resta non fumato.
- **Scorte**: ultimo conteggio (o quantità iniziale) + acquisti − consumo.
- **Costo**: prezzo medio degli acquisti registrati.

## Pubblicazione
Settings → Pages → Deploy from a branch → `main`, cartella `/(root)`.

## Dati
Le registrazioni della 0.1 e 0.2 vengono lette senza conversioni. Cancellare i dati del browser le elimina: esporta regolarmente un backup e non caricarlo nel repository, che è pubblico.

## Carattere
Barlow Condensed, © The Barlow Project Authors, licenza SIL Open Font License 1.1, incorporato in `index.html`.
