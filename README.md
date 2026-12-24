# Smoke Tracker — versione 0.1

Applicazione web installabile (PWA) per il diario personale del consumo di sigarette rollate.

## Funzioni
- Registrazione rapida con data e ora automatiche.
- Dettagli facoltativi per percentuale fumata e nota.
- Statistiche: consumo giornaliero, medie, intervalli e fasce orarie.
- Registro acquisti di tabacco, cartine e filtri.
- Stime indicative di consumo, scorte e costo.
- Backup/ripristino JSON ed esportazione CSV.
- Dati conservati localmente nel browser; nessun account e nessun server applicativo.

## Pubblicazione con GitHub Pages
1. Aprire **Settings → Pages** nel repository.
2. In **Build and deployment**, selezionare **Deploy from a branch**.
3. Scegliere branch **main** e cartella **/(root)**, quindi salvare.
4. Attendere la pubblicazione HTTPS.

## Installazione su Android
Aprire l'indirizzo GitHub Pages con Chrome, quindi menu ⋮ → **Installa app** oppure **Aggiungi a schermata Home**. Dopo il primo caricamento, la cache del service worker consente l'uso offline.

## Stime e limiti
La versione 0.1 usa una stima media basata sul tabacco acquistato e sul tempo trascorso. Non misura direttamente i grammi effettivamente fumati. La percentuale fumata è facoltativa e manuale; l'analisi fotografica non è implementata.

## Privacy e backup
Le registrazioni sono salvate nel localStorage del browser sul dispositivo. Non inserire dati personali nel repository. Esportare regolarmente un backup JSON: cancellare i dati del browser o disinstallare l'app può eliminare lo storico.
