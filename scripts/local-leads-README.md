# Attivazione sedi Milano — 2026-12-01

Le pagine mostrano il modulo solo quando `/api/local-leads/` risponde con `upstreamReady: true` e versione 2026-12-01. In caso contrario i contatti diretti restano disponibili.

1. Accedere al progetto Google Apps Script già utilizzato per i moduli manager/estero (account del titolare), fare un backup del Code.gs attualmente distribuito e confrontarlo con scripts/manager-leads.gs.
2. Aggiornare Code.gs con il sorgente aggiornato preservando eventuali modifiche non presenti nel repository; salvare.
3. Deploy > Manage deployments > modifica il deployment esistente > nuova versione > Deploy. Mantenere lo stesso URL /exec e le impostazioni di accesso/autorizzazioni.
4. Verificare https://project-30hc5.vercel.app/api/local-leads/ : upstreamReady deve essere true.
5. Inviare da entrambe le pagine un test con recapiti propri e nome TEST. Verificare la conferma in pagina e due email con oggetto distinto Marcona / Monti Sabini. Controllare anche manager e estero per regressioni. Nessun evento pubblicitario viene inviato dalle pagine locali.
6. Eliminare i test dalla casella. Verificare privacy, condizioni dei fornitori, quote MailApp e protezione antiabuso prima delle campagne. Non usare dati di pazienti per test.

