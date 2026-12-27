/* Modulo di contatto per GitHub Pages.
   Invia solo a UYL_CONTACT.endpoint (Apps Script), con text/plain per evitare il preflight.
   Non chiama gtag e non mette i campi in dataLayer. */
(function () {
  var cfg = window.UYL_CONTACT || {};
  var endpoint = typeof cfg.endpoint === 'string' ? cfg.endpoint : '';
  var thanks = typeof cfg.thanksPath === 'string' && cfg.thanksPath.charAt(0) === '/' ? cfg.thanksPath : '/grazie/';
  var privacyVersion = typeof cfg.privacyVersion === 'string' ? cfg.privacyVersion : '2026-12-03';
  var PAGES = ['/', '/psicologo-online-milano/', '/psicologo-porta-vittoria-milano/'];
  var PREFS = ['studio_mercoledi', 'online'];
  var MIN_MS = 1200;
  var LEAD_KEY = 'uyl_contact_conversion';
  var TX_KEY = 'uyl_contact_tx';

  function ready() {
    return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint);
  }
  function pagePath() {
    var path = String(location.pathname || '/').split('?')[0].split('#')[0];
    if (path.charAt(0) !== '/' || path.length > 120) return '/';
    return path;
  }
  function phone(raw) {
    var s = raw.replace(/[\s().-]/g, '');
    if (/^00/.test(s)) s = '+' + s.slice(2);
    if (/^3\d{8,9}$/.test(s)) s = '+39' + s;
    return s;
  }

  document.querySelectorAll('[data-contact-form]').forEach(function (f) {
    var err = f.querySelector('.uyl-form-error');
    var btn = f.querySelector('button[type="submit"]');
    var label = btn ? btn.querySelector('span') : null;
    var started = Date.now();
    var fields = f.elements;

    function val(name) {
      var el = fields.namedItem(name);
      return el ? String(el.value || '').trim() : '';
    }
    function fail(msg, el) {
      if (err) {
        err.textContent = msg;
        err.hidden = false;
        err.scrollIntoView({ block: 'center' });
      }
      if (el) {
        el.setAttribute('aria-invalid', 'true');
        if (el.focus) el.focus({ preventScroll: true });
      }
    }
    function clearInvalid(e) {
      if (err) err.hidden = true;
      var t = e && e.target;
      if (t && t.removeAttribute) t.removeAttribute('aria-invalid');
    }
    function markSent() {
      try {
        sessionStorage.setItem(LEAD_KEY, 'pending');
        sessionStorage.setItem(TX_KEY, Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
      } catch (e) {}
      location.assign(thanks);
    }
    function markBot() {
      try {
        sessionStorage.removeItem(LEAD_KEY);
        sessionStorage.removeItem(TX_KEY);
      } catch (e) {}
      location.assign(thanks);
    }

    f.addEventListener('input', clearInvalid);
    f.addEventListener('change', clearInvalid);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (btn && btn.disabled) return;
      if (err) err.hidden = true;
      var nome = val('nome');
      var cognome = val('cognome');
      var email = val('email');
      var tel = phone(val('cellulare'));
      var pref = val('preferenza');
      var pagina = pagePath();
      var nomeEl = fields.namedItem('nome');
      var cognomeEl = fields.namedItem('cognome');
      var emailEl = fields.namedItem('email');
      var telEl = fields.namedItem('cellulare');
      var prefEl = f.querySelector('input[name="preferenza"]');
      var privacyEl = fields.namedItem('privacy');

      if (val('honey')) return markBot();
      if (Date.now() - started < MIN_MS) return fail('Attendi un attimo e riprova.', btn);
      if (!nome || nome.length > 90) return fail('Inserisci il nome.', nomeEl);
      if (!cognome || cognome.length > 90) return fail('Inserisci il cognome.', cognomeEl);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) return fail('Controlla l’indirizzo email.', emailEl);
      if (!/^\+[1-9]\d{8,14}$/.test(tel)) return fail('Inserisci un telefono con prefisso internazionale (es. +39).', telEl);
      if (PREFS.indexOf(pref) === -1) return fail('Scegli se preferisci lo studio o il colloquio online.', prefEl);
      if (PAGES.indexOf(pagina) === -1) return fail('Non riesco a inviare da questa pagina. Puoi scrivermi su WhatsApp.', btn);
      if (!privacyEl || !privacyEl.checked) return fail('Per inviare la richiesta, leggi l’informativa e spunta il consenso.', privacyEl);
      if (!ready()) return fail('Il modulo non è ancora attivo. Puoi scrivermi su WhatsApp.', btn);

      var payload = {
        formType: 'contact-v1',
        nome: nome,
        cognome: cognome,
        email: email,
        cellulare: tel,
        preferenza: pref,
        pagina: pagina,
        privacyVersion: privacyVersion,
        contactRequested: true,
        sensitiveConsent: true,
        startedAt: started,
        honey: ''
      };
      if (btn) btn.disabled = true;
      if (label) label.textContent = 'Invio in corso…';
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(payload),
        redirect: 'follow'
      }).then(function (r) {
        if (r.status >= 500 || r.status === 0 || r.type === 'opaque') {
          var lost = Error('upstream');
          lost.uncertain = true;
          throw lost;
        }
        if (!r.ok) throw Error('rejected');
        return r.json();
      }).then(function (reply) {
        if (!reply || reply.success !== true) throw Error('rejected');
        markSent();
      }).catch(function (error) {
        var lost = error && (error.uncertain || error.name === 'TypeError' || error.name === 'SyntaxError');
        fail(lost
          ? 'Non ho ricevuto conferma dell’invio. Per evitare una doppia richiesta, puoi scrivermi su WhatsApp.'
          : 'Non riesco a confermare l’invio. Puoi scrivermi su WhatsApp o riprovare tra poco.', btn);
        if (btn) btn.disabled = false;
        if (label) label.textContent = 'Invia la richiesta';
      });
    });
  });
})();
