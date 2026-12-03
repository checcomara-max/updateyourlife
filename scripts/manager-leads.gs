/**
 * Copia precedente. La versione da incollare in Code.gs, con anche contact-v1, è scripts/apps-script-contatti.gs.
 * Backend separato per le richieste manager, da distribuire come Web App.
 * Google Apps Script -> Esegui come ME -> accesso CHIUNQUE.
 * Nessun foglio Google. Nessun dato clinico chiesto.
 */
const DESTINATARIO = 'francescomaragliulo@gmail.com';
const VERSIONE_PRIVACY = '2026-11-20';
const EXPAT_PRIVACY = '2026-11-25';
const LOCAL_PRIVACY = '2026-12-01';
const EXPAT_PAGES = ["/psicologo-online-italiani-estero/","/psicologo-online-italiani-estero/spagna/","/psicologo-online-italiani-estero/germania/","/psicologo-online-italiani-estero/parigi/"];

function doGet() {
  return jsonResponse({ ready: true, expatVersion: EXPAT_PRIVACY, localVersion: LOCAL_PRIVACY });
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '';
    if (!raw || raw.length > 6000) return jsonResponse({ success: false });
    const d = JSON.parse(raw);
    if (d.honey) return jsonResponse({ success: true }); // honeypot antispam
    const expat = d.formType === 'expat-call-v1';
    const validManager = d.formType === 'manager-call-v1' && d.privacyVersion === VERSIONE_PRIVACY && ['/psicologo-per-manager/','/decisioni-manager/'].includes(d.pagina);
    const validExpat = expat && d.privacyVersion === EXPAT_PRIVACY && EXPAT_PAGES.includes(d.pagina) && ['Spagna','Germania','Francia','Altro'].includes(d.paese) && ['google_ads','non_specificata'].includes(d.provenienza);
    const local = d.formType === 'local-call-v1';
    const validLocal = local && d.privacyVersion === LOCAL_PRIVACY && ((d.sede === 'marcona' && d.pagina === '/psicologo-porta-vittoria-milano/') || (d.sede === 'monti_sabini' && d.pagina === '/psicologo-ripamonti-vigentino-milano/'));
    if ((!validManager && !validExpat && !validLocal) || d.contactRequested !== true || d.sensitiveConsent !== true) return jsonResponse({ success: false });

    const first = clean(d.nome, 90), last = clean(d.cognome, 90);
    const email = clean(d.email, 180), tel = clean(d.cellulare, 20);
    if (!first || !last ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        !/^\+[1-9]\d{8,14}$/.test(tel)) return jsonResponse({ success: false });
    if (!Number.isFinite(Number(d.startedAt)) || Date.now() - Number(d.startedAt) < 1000) return jsonResponse({ success: false });

    const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, (d.pagina + '|' + email + '|' + tel).toLowerCase());
    const key = (local ? 'local-' : expat ? 'expat-' : 'manager-') + digest.map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('').slice(0, 40);
    const cache = CacheService.getScriptCache();
    const lock = LockService.getScriptLock();
    let sent = false;
    // La risposta esce solo dopo releaseLock. Un return dentro il lock fa rispondere 502 all'echo, con l'email già inviata.
    lock.waitLock(1500);
    try {
      if (cache.get(key)) {
        sent = true;
      } else {
      const received = Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyy-MM-dd HH:mm:ss');
      const body = [
        local ? 'Nuova richiesta: informazioni colloqui in studio a Milano.' : expat ? 'Nuova richiesta: call conoscitiva italiani all’estero (20 minuti).' : 'Nuova richiesta: call conoscitiva manager (20 minuti).', '',
        'Nome: ' + first,
        'Cognome: ' + last,
        'Email: ' + email,
        'Numero WhatsApp: ' + tel, '',
        'Ricontattare personalmente via WhatsApp per concordare la call.',
        'Ricevuta il: ' + received + ' (Europe/Rome)',
        'Origine: ' + d.pagina,
        ...(local ? ['Sede: ' + (d.sede === 'marcona' ? 'Via Marcona 24' : 'Via Monti Sabini 26')] : []),
        ...(expat ? ['Paese dichiarato: ' + d.paese, 'Provenienza dichiarata dalla landing: ' + d.provenienza] : []),
        'Versione informativa: ' + (local ? LOCAL_PRIVACY : expat ? EXPAT_PRIVACY : VERSIONE_PRIVACY),
        'Richiesta espressa di ricontatto WhatsApp: sì',
        'Consenso esplicito per eventuali dati indirettamente sensibili: sì'
      ].join('\n');
      MailApp.sendEmail({
        to: DESTINATARIO, subject: local ? 'Nuova richiesta di contatto — ' + (d.sede === 'marcona' ? 'Marcona' : 'Monti Sabini') : expat ? 'Nuova richiesta di contatto — Italiani all’estero' : 'Nuova richiesta di contatto dal sito',
        body: body, replyTo: email, name: 'Update Your Life – Modulo web'
      });
      sent = true;
      cache.put(key, '1', 90);
      }
    } catch (lockErr) {
      // Se l'email è già partita, sent resta true.
    } finally {
      try { lock.releaseLock(); } catch (ignore) {}
    }
    return jsonResponse({ success: sent });
  } catch (ex) {
    // Non scrivere payload o dati personali nei log.
    return jsonResponse({ success: false });
  }
}
function clean(value, max) {
  return String(value || '').replace(/[\r\n\t\u0000-\u001f]/g, ' ').trim().slice(0, max);
}
function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}