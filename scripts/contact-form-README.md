# Modulo di contatto e conversione Google Ads

Il modulo è in homepage, su `/psicologo-online-milano/` e su `/psicologo-porta-vittoria-milano/`. WhatsApp, telefono ed email restano. L'endpoint sta solo in `assets/contact-config.js`. Finché l'URL contiene `SOSTITUISCI`, in produzione il modulo non invia nulla e invita a usare WhatsApp. In locale (`localhost` o `127.0.0.1`) un invio valido simula il successo, così si può provare il percorso senza un account.

## Cosa creare

1. Aprire un account su [formward.eu](https://formward.eu). È il backend scelto perché dichiara di conservare gli invii in Svezia (UE): Hostup AB per applicazione e database, email di notifica tramite Mailjet nell'UE. Formspree e Web3Forms conservano i dati negli Stati Uniti; Formspark li tiene in AWS Irlanda. Se preferisci un altro fornitore HTTPS, sostituisci l'URL in `assets/contact-config.js`: il sito accetta una risposta 2xx il cui JSON non abbia `ok: false`.
2. Creare un modulo e copiare l'ID, il tratto dopo `/f/`.
3. In `assets/contact-config.js` sostituire `SOSTITUISCI` in `https://forms.formward.eu/f/SOSTITUISCI`.
4. Nelle origini consentite del modulo inserire `https://www.updateyourlife.it` e `https://updateyourlife.it`.
5. Impostare la notifica email su francescomaragliulo@gmail.com. Gmail è Google: una copia del messaggio può uscire dall'UE. È già descritto nell'informativa, da confermare con il consulente.
6. Non attivare Cloudflare Turnstile: è un fornitore extra-UE. Il modulo ha già il campo honeypot `_gotcha`.
7. Non attivare le funzioni di intelligenza artificiale del piano a pagamento.
8. Accettare il DPA nel pannello.
9. Impostare la cancellazione automatica degli invii. L'informativa indica un orientamento di 90 giorni: è una scelta operativa da confermare, non un termine già vincolato dal fornitore.
10. Pubblicare il sito, inviare un test con nome TEST e un proprio recapito, controllare l'email e cancellare il test. Non usare dati di persone in carico.

## Misurazione

- GA4 `G-ZEHNGYS0Z9`: dopo un invio confermato, `/grazie/` invia `generate_lead` solo se le statistiche sono accettate. In GA4: Amministrazione → Eventi → `generate_lead` → Segna come evento chiave.
- Google Ads `AW-795587147`, conversione «Invio modulo contatto», `send_to` `AW-795587147/FUH8CPriwMQdEMvkrvsC`. Parte una sola volta su `/grazie/`, solo con il consenso alla misurazione pubblicitaria. Non contiene i campi del modulo.
- Perché la conversione si colleghi al clic, la persona deve accettare la misurazione pubblicitaria sulla pagina dell'annuncio mentre l'indirizzo contiene ancora `gclid`. Il tag non viene caricato prima del consenso (Consent Mode v2 in modalità base). Se il consenso arriva solo su `/grazie/`, l'evento può partire ma Google può non attribuirlo all'annuncio.
- Sull'URL dell'annuncio conviene aggiungere `utm_source=google&utm_medium=cpc&utm_campaign=nome_senza_dati_personali`. Non mettere termini di ricerca nell'URL: non li inviamo a GA4.
- Le anteprime Vercel e `localhost` non caricano il tag reale, per non sporcare la proprietà di produzione.
- Pagine manager e italiani all'estero: niente tag Google Ads e niente evento `contact_click`, come già scritto in informativa. Sulle pagine di sede `contact_click` c'è, e registra solo il canale (WhatsApp, telefono, email) e la posizione del pulsante.

## Testi da rivedere

Privacy Policy, punto 16, e Cookie Policy (paragrafi su Consent Mode e Google Ads) descrivono il flusso tecnico. Vanno riletti con il consulente prima di considerarli definitivi, soprattutto basi giuridiche, conservazione e trasferimento verso Gmail. Il commento HTML `REVISIONE TITOLARE` segna i punti.

## Cosa non inviare a Google

Nome, email, telefono, preferenza, messaggio e honeypot restano nella richiesta al backend del modulo. `dataLayer` riceve solo consenso, `generate_lead` con `form_id: contatto` e la conversione con `send_to`.
