# Attivazione sedi Milano — 2026-12-01

Le pagine mostrano il modulo solo quando `/api/local-leads/` risponde con `upstreamReady: true` e versione 2026-12-01. In caso contrario i contatti diretti restano disponibili.

1. Accedere al progetto Google Apps Script già utilizzato per i moduli manager/estero (account del titolare), fare un backup del Code.gs attualmente distribuito e confrontarlo con scripts/apps-script-contatti.gs.
2. Aggiornare Code.gs con scripts/apps-script-contatti.gs, preservando eventuali modifiche non presenti nel repository; salvare. Lo script risponde solo dopo aver rilasciato il lock: un return col lock ancora tenuto fa rispondere 502 all’echo anche se l’email è già partita.
3. Deploy > Manage deployments > modifica il deployment esistente > nuova versione > Deploy. Mantenere lo stesso URL /exec e le impostazioni di accesso/autorizzazioni.
4. Verificare https://project-30hc5.vercel.app/api/local-leads/ : upstreamReady deve essere true.
5. Inviare da entrambe le pagine un test con recapiti propri e nome TEST. Verificare la conferma in pagina e due email con oggetto distinto Marcona / Monti Sabini. Controllare anche manager e estero per regressioni. Questo modulo Apps Script non invia eventi a Google. Il modulo di contatto separato (assets/contact-config.js) può registrare una conversione sulla pagina /grazie/, solo con consenso e senza i campi compilati: vedi scripts/contact-form-README.md.
6. Eliminare i test dalla casella. Verificare privacy, condizioni dei fornitori, quote MailApp e protezione antiabuso prima delle campagne. Non usare dati di pazienti per test.

