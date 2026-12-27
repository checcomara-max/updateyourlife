/* Modulo sedi Milano: non inviare dati personali a servizi analitici o URL. */
(function () {
  'use strict';
  var f = document.getElementById('manager-lead-form');
  if (!f) return;
  // Invio attraverso la funzione Vercel: questa conferma che Google Apps Script abbia risposto.
  // Le pagine GitHub Pages usano il dominio di produzione Vercel per la sola API.
  // Vercel usa trailingSlash:true: usare direttamente la rotta canonica con / finale.
  // Sull'anteprima Vercel chiamiamo la stessa origin; sul dominio pubblico l'API Vercel.
  var ENDPOINT = /\.vercel\.app$/.test(location.hostname) ? '/api/local-leads/' : 'https://project-30hc5.vercel.app/api/local-leads/';
  var panel = document.getElementById('local-form-panel');
  var sede = document.body.getAttribute('data-local-contact');
  var pagina = '/psicologo-porta-vittoria-milano/';
  if (!panel || sede !== 'marcona') return;
  // Non mostrare un modulo non operativo. I recapiti diretti rimangono visibili.
  fetch(ENDPOINT, {cache:'no-store'}).then(function(r){if(!r.ok) throw Error('status'); return r.json();}).then(function(d){if(d.upstreamReady === true && d.version === '2026-12-01') panel.hidden=false;}).catch(function(){});
  var err = document.getElementById('manager-form-error');
  var btn = document.getElementById('manager-form-submit');
  var label = btn.querySelector('span');
  var startedAt = Date.now();
  var fields = f.elements;

  function val(name) { return String(fields.namedItem(name).value || '').trim(); }
  function fail(msg, el) {
    err.textContent = msg; err.hidden = false;
    if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); }
  }
  function clear(e) {
    err.hidden = true;
    if (e.target && e.target.removeAttribute) e.target.removeAttribute('aria-invalid');
  }
  function phone(raw) {
    var s = raw.replace(/[\s().-]/g, '');
    if (/^00/.test(s)) s = '+' + s.slice(2);
    if (/^3\d{8,9}$/.test(s)) s = '+39' + s;
    return s;
  }
  f.addEventListener('input', clear);
  f.addEventListener('change', clear);
  f.addEventListener('submit', function(e) {
    e.preventDefault(); clear(e);
    if (btn.disabled) return;
    var nome = val('nome'), cognome = val('cognome'), email = val('email');
    var tel = phone(val('cellulare'));
    if (!nome || nome.length > 90) return fail('Inserisci un nome valido.', fields.namedItem('nome'));
    if (!cognome || cognome.length > 90) return fail('Inserisci un cognome valido.', fields.namedItem('cognome'));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) return fail("Controlla l'indirizzo email.", fields.namedItem('email'));
    if (!/^\+[1-9]\d{8,14}$/.test(tel)) return fail('Inserisci un numero WhatsApp valido con prefisso internazionale (es. +39).', fields.namedItem('cellulare'));
    if (!fields.namedItem('privacy').checked) return fail("Per inviare la richiesta, leggi l'informativa ed esprimi il consenso al trattamento dei dati per il ricontatto.", fields.namedItem('privacy'));
    if (!ENDPOINT) return fail('Il modulo non è ancora attivo. Usa il pulsante WhatsApp subito sotto per organizzare la call.');

    var payload = {
      formType: 'local-call-v1',
      nome: nome, cognome: cognome, email: email, cellulare: tel,
      pagina: pagina,
      sede: sede,
      privacyVersion: '2026-12-01',
      contactRequested: true,
      sensitiveConsent: true,
      startedAt: startedAt,
      honey: val('website')
    };
    btn.disabled = true; label.textContent = 'Invio in corso…';
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload),
      redirect: 'follow'
    })
    .then(function(r) {
      if (r.status >= 500 || r.status === 0 || r.type === 'opaque') {
        var lost = Error('upstream');
        lost.uncertain = true;
        throw lost;
      }
      if (!r.ok) throw Error('rejected');
      return r.json();
    })
    .then(function(reply) {
      if (!reply || reply.success !== true) throw Error('rejected');
      // Stesso segno della pagina /grazie/: lì partono generate_lead e la conversione, solo col consenso. Nessun campo del modulo.
      try {
        sessionStorage.setItem('uyl_contact_conversion', 'pending');
        sessionStorage.setItem('uyl_contact_tx', Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
      } catch (e) {}
      location.assign('/grazie/');
    })
    .catch(function(error) {
      var lost = error && (error.uncertain || error.name === 'TypeError' || error.name === 'SyntaxError');
      fail(lost
        ? 'Non ho ricevuto conferma dell’invio. Per evitare una doppia richiesta, puoi scrivermi su WhatsApp.'
        : "Non posso confermare che la richiesta sia stata ricevuta. Puoi scrivermi direttamente su WhatsApp usando il pulsante qui sotto.");
      btn.disabled = false; label.textContent = 'Invia la richiesta';
    });
  });
})();