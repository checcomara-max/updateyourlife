# Ricontatti Milano — verifica prima delle campagne

- `/psicologo-porta-vittoria-milano/` usa `local-form.js` e il proxy Vercel. Se il servizio non è pronto, il pulsante porta comunque ai contatti diretti. `/psicologo-online-milano/` usa invece `contact-form.js` e Apps Script (vedi `contact-form-README.md`).
- La preferenza in studio del modulo generale usa ancora il codice `studio_mercoledi` richiesto dal backend. L'eventuale giorno nell'email interna deriva da quel codice, non da una scelta del visitatore. Concordare sempre l'appuntamento.
- In una sessione nuova, verificare a 360, 820 e 1280 px: scelte cookie raggiungibili con Tab, nessuna sovrapposizione alle azioni iniziali o al modulo, anche prima della scelta. Il pulsante WhatsApp flottante compare tra apertura e contatti. Provare anche il rifiuto, la tastiera e il consenso privacy obbligatorio.
- Simulare la risposta dei due endpoint e intercettare gli script Google localmente, senza inviare dati veri. Un errore o il solo clic su WhatsApp non devono registrare conversioni. Dopo `success: true`, `/grazie/` registra `generate_lead` solo con consenso statistico e `conversion` solo con quello pubblicitario. Verificare entrambi, ciascuno separatamente, rifiuto e scelta differita; ricaricare la conferma non deve duplicare gli eventi.
- Sulle due pagine GA4 riceve il percorso senza query. Per il sito web della scheda Google usare `https://www.updateyourlife.it/psicologo-porta-vittoria-milano/?utm_source=google&utm_medium=organic&utm_campaign=scheda`. Per gli annunci distinguere `google / cpc` (UTM espliciti o tagging automatico con consenso pubblicitario). Non aggiungere dati personali, motivi del colloquio o parole chiave ai parametri.

## Solo in caso di aggiornamento del backend

La pagina di Via Marcona mostra il modulo solo quando `/api/local-leads/` risponde con `upstreamReady: true` e versione 2026-12-01.

1. Accedere al progetto Google Apps Script già utilizzato per i moduli manager/estero (account del titolare), fare un backup del Code.gs attualmente distribuito e confrontarlo con scripts/apps-script-contatti.gs.
2. Aggiornare Code.gs con scripts/apps-script-contatti.gs, preservando eventuali modifiche non presenti nel repository; salvare. Lo script risponde solo dopo aver rilasciato il lock: un return col lock ancora tenuto fa rispondere 502 all’echo anche se l’email è già partita.
3. Deploy > Manage deployments > modifica il deployment esistente > nuova versione > Deploy. Mantenere lo stesso URL /exec e le impostazioni di accesso/autorizzazioni.
4. Verificare https://project-30hc5.vercel.app/api/local-leads/ : upstreamReady deve essere true.
5. Per una verifica reale autorizzata, usare solo recapiti propri e nome TEST, rifiutando i cookie facoltativi. Verificare la conferma e la ricezione della mail per ciascuno dei due moduli. Controllare anche manager e estero per regressioni.
6. Eliminare i test dalla casella. Verificare privacy, condizioni dei fornitori, quote MailApp e protezione antiabuso prima delle campagne. Non usare dati di pazienti per test.

