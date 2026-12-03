/* Modulo di contatto per GitHub Pages.
   Invia solo a UYL_CONTACT.endpoint. Non chiama gtag e non mette i campi in dataLayer. */
(function () {
  var cfg = window.UYL_CONTACT || {};
  var endpoint = typeof cfg.endpoint === 'string' ? cfg.endpoint : '';
  var thanks = typeof cfg.thanksPath === 'string' && cfg.thanksPath.charAt(0) === '/' ? cfg.thanksPath : '/grazie/';
  var PREFS = ['In studio a Milano il mercoledì', 'Online'];
  var MIN_MS = 1200;
  var LEAD_KEY = 'uyl_contact_conversion';
  var TX_KEY = 'uyl_contact_tx';

  function ready() {
    return /^https:\/\//.test(endpoint) && endpoint.indexOf('SOSTITUISCI') === -1;
  }
  function localPreview() {
    return /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  }
  function pagePath() {
    var path = String(location.pathname || '/').split('?')[0].split('#')[0];
    if (path.charAt(0) !== '/' || path.length > 120) return '/';
    return path;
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
    function phoneOk(raw) {
      var digits = raw.replace(/\D/g, '');
      return digits.length >= 8 && digits.length <= 15 && /^[+0-9][0-9\s().-]{7,22}$/.test(raw);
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
      if (err) err.hidden = true;
      var nome = val('nome');
      var email = val('email');
      var tel = val('telefono');
      var pref = val('preferenza');
      var msg = val('messaggio');
      var nomeEl = fields.namedItem('nome');
      var emailEl = fields.namedItem('email');
      var telEl = fields.namedItem('telefono');
      var prefEl = f.querySelector('input[name="preferenza"]');
      var privacyEl = fields.namedItem('privacy');

      if (val('_gotcha')) return markBot();
      if (Date.now() - started < MIN_MS) return fail('Attendi un attimo e riprova.', btn);
      if (!nome || nome.length > 80) return fail('Inserisci il nome.', nomeEl);
      if (!email && !tel) return fail('Indica un’email o un telefono, così posso risponderti.', emailEl);
      if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180)) return fail('Controlla l’indirizzo email.', emailEl);
      if (tel && !phoneOk(tel)) return fail('Controlla il numero di telefono.', telEl);
      if (PREFS.indexOf(pref) === -1) return fail('Scegli se preferisci lo studio o il colloquio online.', prefEl);
      if (msg.length > 500) return fail('Il messaggio è troppo lungo. Puoi lasciare i dettagli per la call.', fields.namedItem('messaggio'));
      if (!privacyEl || !privacyEl.checked) return fail('Per inviare il messaggio, leggi l’informativa e spunta il consenso.', privacyEl);

      var payload = {
        nome: nome,
        preferenza: pref,
        pagina: pagePath(),
        consenso: 'acconsento',
        _subject: 'Messaggio dal sito',
        _gotcha: ''
      };
      if (email) {
        payload.email = email;
        payload._replyto = email;
      }
      if (tel) payload.telefono = tel;
      if (msg) payload.messaggio = msg;

      if (!ready()) {
        if (localPreview()) return markSent();
        return fail('Il modulo non è ancora attivo. Puoi scrivermi su WhatsApp.', btn);
      }

      if (btn) btn.disabled = true;
      if (label) label.textContent = 'Invio in corso…';
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
        mode: 'cors',
        credentials: 'omit'
      }).then(function (r) {
        if (!r.ok) throw Error('HTTP ' + r.status);
        return r.json().catch(function () { return { ok: true }; });
      }).then(function (body) {
        if (body && body.ok === false) throw Error('server');
        markSent();
      }).catch(function () {
        fail('Non riesco a confermare l’invio. Puoi scrivermi su WhatsApp o riprovare tra poco.', btn);
        if (btn) btn.disabled = false;
        if (label) label.textContent = 'Invia il messaggio';
      });
    });
  });
})();
