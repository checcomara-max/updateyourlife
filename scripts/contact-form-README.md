# Modulo di contatto e conversione Google Ads

Il modulo è in homepage e su `/psicologo-online-milano/`. Su Via Marcona resta il modulo `local-call-v1`. WhatsApp, telefono ed email restano. Non c’è un campo di testo libero.

L’invio va alla web app Google Apps Script già usata da manager, estero e sedi. L’URL `/exec` sta solo in `assets/contact-config.js`. Il browser fa un POST con `Content-Type: text/plain` e un JSON. La conferma in pagina arriva solo se la risposta è `{ "success": true }`. Altrimenti resta il pulsante WhatsApp.

Il tipo è `contact-v1`. Finché lo script pubblicato non contiene questo ramo, la risposta è `{ "success": false }` e il modulo non dice di aver ricevuto la richiesta.

## Aggiornare lo script, senza cambiare l’URL

1. Aprire https://script.google.com/ con francescomaragliulo@gmail.com, nel progetto già collegato all’URL in `assets/contact-config.js`.
2. Fare una copia di Code.gs prima di sostituirlo.
3. Incollare tutto `scripts/apps-script-contatti.gs` al posto di Code.gs e salvare. I rami `manager-call-v1`, `expat-call-v1` e `local-call-v1` restano. Si aggiunge `contact-v1`.
4. Deploy > Manage deployments > modificare il deployment esistente > New version > Deploy. Tenere Esegui come: Me e Accesso: Chiunque. Non creare un deployment nuovo: l’URL `/exec` deve restare quello già nel sito.
5. Inviare un test con nome TEST, un proprio recapito e la preferenza. Controllare l’email con oggetto `Nuova richiesta di contatto — Sito`, la pagina `/grazie/` e che manager, estero e sedi rispondano ancora. Cancellare il test. Non usare dati di persone in carico.
6. Rileggere il punto 16 della Privacy Policy con il consulente. L’email arriva su Gmail: Google può trattare i dati anche fuori dall’UE.
7. In GA4: Amministrazione → Eventi → `generate_lead` → Segna come evento chiave.

## Se l’email arriva ma la pagina dice HTTP 502

Il POST alla web app risponde subito con un redirect verso `script.googleusercontent.com/macros/echo`. È quel GET che porta il JSON. Se `doPost` è impegnato (MailApp, lock) l’echo può rispondere 502 anche se l’email è già partita. Il proxy Vercel, prima, trasformava quel 502 e anche un `{ "success": false }` in HTTP 502 verso il browser.

Lo script ora aspetta il lock al massimo 1,5 secondi e restituisce il JSON solo dopo `releaseLock`. Va pubblicato così:

1. Incollare di nuovo `scripts/apps-script-contatti.gs` in Code.gs.
2. Deploy > Manage deployments > modificare il deployment esistente > New version > Deploy. Stesso URL `/exec`. Non creare un deployment nuovo.

Finché questa versione non è online, il sito non dice più che la richiesta è fallita se la risposta è 5xx o cade la rete: mostra «Richiesta inviata, ti ricontatto su WhatsApp; se non hai notizie entro 24 ore scrivimi». La pagina `/grazie/` e la conversione partono solo con `{ "success": true }`.

## Misurazione

- GA4 `G-ZEHNGYS0Z9`: dopo un invio confermato, `/grazie/` invia `generate_lead` solo se le statistiche sono accettate.
- Google Ads `AW-795587147`, conversione «Invio modulo contatto», `send_to` `AW-795587147/FUH8CPriwMQdEMvkrvsC`. Parte una sola volta su `/grazie/`, solo con il consenso alla misurazione pubblicitaria. Non contiene i campi del modulo.
- Perché la conversione si colleghi al clic, la persona deve accettare la misurazione pubblicitaria sulla pagina dell’annuncio mentre l’indirizzo contiene ancora `gclid`. Il tag non viene caricato prima del consenso (Consent Mode v2 in modalità base). Se il consenso arriva solo su `/grazie/`, l’evento può partire ma Google può non attribuirlo all’annuncio.
- Sull’URL dell’annuncio conviene aggiungere `utm_source=google&utm_medium=cpc&utm_campaign=nome_senza_dati_personali`. Non mettere termini di ricerca nell’URL: non li inviamo a GA4.
- Le anteprime Vercel e `localhost` non caricano il tag reale, per non sporcare la proprietà di produzione.
- Pagine manager e italiani all’estero: niente tag Google Ads e niente evento `contact_click`, come già scritto in informativa. Sulle pagine di sede `contact_click` c’è, e registra solo il canale (WhatsApp, telefono, email) e la posizione del pulsante.

## Testi da rivedere

Privacy Policy, punto 16, e Cookie Policy (paragrafi su Consent Mode e Google Ads) descrivono il flusso tecnico. Vanno riletti con il consulente prima di considerarli definitivi, soprattutto basi giuridiche, conservazione e trasferimento verso Gmail. Il commento HTML `REVISIONE TITOLARE` segna i punti.

## Cosa non inviare a Google Analytics e Google Ads

Nome, cognome, email, telefono, preferenza e honeypot restano nella richiesta ad Apps Script. `dataLayer` riceve solo consenso, `generate_lead` con `form_id: contatto` e la conversione con `send_to`.
