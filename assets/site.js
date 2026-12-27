// Update Your Life — consenso, misurazione, menu e contatti.
(function () {
  var ANALYTICS_KEY = 'uyl_cookie_consent';
  var MARKETING_KEY = 'uyl_marketing_consent';
  var GA_ID = 'G-ZEHNGYS0Z9';
  function get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  var ADS_ID = 'AW-795587147';
  var ADS_SEND_TO = 'AW-795587147/FUH8CPriwMQdEMvkrvsC';
  var LEAD_KEY = 'uyl_contact_conversion';
  var TX_KEY = 'uyl_contact_tx';
  var isLocalLanding = document.body.classList.contains('milano') || document.body.hasAttribute('data-local-contact');
  var isManagerLanding = document.body.classList.contains('manager-landing');
  var isExpatLanding = /^\/psicologo-online-italiani-estero(?:\/|$)/.test(location.pathname);
  var isThanksPage = /^\/grazie\/?$/.test(location.pathname);
  var isProductionDomain = /^(?:www\.)?updateyourlife\.it$/.test(location.hostname);

  // Pagine la cui informativa esclude Google Ads: la scelta pubblicitaria resta salvata e vale sulle altre pagine.
  function adsMeasurementAllowed() {
    return !isExpatLanding && !isManagerLanding;
  }

  // Consent Mode v2 in modalità base: prima della scelta tutto è denied e i tag non partono.
  // La scelta «misurazione pubblicitaria» concede o nega ad_storage, ad_user_data e ad_personalization.
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  function googleConsent(analytics, marketing) {
    var ads = marketing && adsMeasurementAllowed() ? 'granted' : 'denied';
    return {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: ads,
      ad_user_data: ads,
      ad_personalization: ads
    };
  }
  gtag('set', 'ads_data_redaction', true);
  gtag('consent', 'default', googleConsent(false, false));

  // Sulla landing manager usiamo solo statistiche del traffico, non dettagli dei moduli.
  // Le anteprime Vercel non devono inquinare la proprietà GA4 di produzione.
  function reducedReferrer() {
    try {
      if (!document.referrer) return '';
      var ref = new URL(document.referrer);
      if (ref.protocol === 'https:' || ref.protocol === 'http:') return ref.origin + '/';
    } catch (_) {}
    return '';
  }
  function managerGAConfig() {
    var config = {
      page_location: 'https://www.updateyourlife.it/psicologo-per-manager/',
      page_title: 'Psicologo per manager | Update Your Life',
      // Mai inoltrare a GA4 un referrer completo, che potrebbe contenere query o identificativi.
      page_referrer: reducedReferrer()
    };
    var query = new URLSearchParams(location.search);
    // Solo etichette neutre, non identificativi personali o query arbitrarie.
    var source = query.get('utm_source') || '';
    var medium = query.get('utm_medium') || '';
    var campaign = query.get('utm_campaign') || '';
    var content = query.get('utm_content') || '';
    var campaignId = query.get('utm_id') || '';
    var sources = ['meta', 'facebook', 'instagram', 'google', 'newsletter'];
    var media = ['paid_social', 'cpc', 'social', 'organic', 'email'];
    if (sources.indexOf(source) !== -1 && media.indexOf(medium) !== -1) {
      config.campaign_source = source;
      config.campaign_medium = medium;
      if (/^[a-z0-9_-]{1,48}$/.test(campaign)) config.campaign_name = campaign;
      if (/^[a-z0-9_-]{1,48}$/.test(content)) config.campaign_content = content;
      if (/^\d{1,30}$/.test(campaignId)) config.campaign_id = campaignId;
    }
    return config;
  }
  // Sede e pagina di conferma: niente query (gclid, termini di ricerca) e niente referrer completo verso GA4.
  function sensitivePageConfig() {
    var config = {
      page_location: location.origin + location.pathname,
      page_referrer: reducedReferrer()
    };
    if (!isLocalLanding) return config;
    var query = new URLSearchParams(location.search);
    var campaign = query.get('utm_campaign') || '';
    var content = query.get('utm_content') || '';
    var google = query.get('utm_source') === 'google';
    // Con il tagging automatico basta riconoscere il canale, senza inoltrare l'identificativo a GA4.
    var autoTagged = marketingAllowed && ['gclid', 'gbraid', 'wbraid'].some(function (key) {
      return !!query.get(key);
    });
    if (google && query.get('utm_medium') === 'cpc') {
      config.campaign_source = 'google';
      config.campaign_medium = 'cpc';
      if (/^[a-z0-9_-]{1,48}$/.test(campaign)) config.campaign_name = campaign;
      if (/^[a-z0-9_-]{1,48}$/.test(content)) config.campaign_content = content;
    } else if (autoTagged) {
      config.campaign_source = 'google';
      config.campaign_medium = 'cpc';
    } else if (google && query.get('utm_medium') === 'organic' && campaign === 'scheda') {
      config.campaign_source = 'google';
      config.campaign_medium = 'organic';
      config.campaign_name = 'scheda';
    }
    return config;
  }
  function gaConfig() {
    var config = {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    };
    if (isManagerLanding) Object.assign(config, managerGAConfig());
    if (isExpatLanding) {
      // Solo statistiche di traffico con consenso. Nessun evento di contatto e nessun tag Ads.
      config.page_location = location.origin + location.pathname;
      config.page_title = 'Informazioni | Update Your Life';
      config.page_referrer = '';
      var expatQuery = new URLSearchParams(location.search);
      if (expatQuery.get('utm_source') === 'google' &&
          expatQuery.get('utm_medium') === 'cpc' &&
          expatQuery.get('utm_campaign') === 'search_exp_01') {
        config.campaign_source = 'google';
        config.campaign_medium = 'cpc';
        config.campaign_name = 'search_exp_01';
        var expatContent = expatQuery.get('utm_content');
        if (['de_rsa', 'fr_rsa', 'es_rsa'].indexOf(expatContent) !== -1) {
          config.campaign_content = expatContent;
        }
      }
    }
    if (isLocalLanding || isThanksPage) Object.assign(config, sensitivePageConfig());
    return config;
  }
  function loadGoogleTags() {
    // Il tag reale parte solo sul dominio di produzione, dopo il consenso. In locale resta la coda dataLayer.
    if (!isProductionDomain) return;
    var needGA = analyticsAllowed && !window._gaLoaded;
    var needAds = marketingAllowed && adsMeasurementAllowed() && !window._adsLoaded;
    if (!needGA && !needAds) return;
    gtag('set', 'ads_data_redaction', !(needAds || window._adsLoaded));
    gtag('js', new Date());
    if (needGA) {
      gtag('config', GA_ID, gaConfig());
      window._gaLoaded = true;
    }
    if (needAds) {
      gtag('config', ADS_ID, { allow_enhanced_conversions: false });
      window._adsLoaded = true;
    }
    if (window._gtagScript) return;
    window._gtagScript = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + (needGA ? GA_ID : ADS_ID);
    if (isExpatLanding) s.referrerPolicy = 'no-referrer';
    document.head.appendChild(s);
  }
  function fireLeadIfNeeded() {
    if (!isThanksPage) return;
    var state;
    try { state = sessionStorage.getItem(LEAD_KEY); } catch (e) { return; }
    if (!state || state === 'done') return;
    var needGa = state === 'pending' || state === 'ga';
    var needAds = state === 'pending' || state === 'ads';
    var gaDone = !needGa;
    var adsDone = !needAds;
    var analyticsChoice = get(ANALYTICS_KEY);
    var marketingChoice = get(MARKETING_KEY);
    var gaReady = analyticsAllowed && (window._gaLoaded || !isProductionDomain);
    var adsReady = marketingAllowed && adsMeasurementAllowed() && (window._adsLoaded || !isProductionDomain);
    var tx;
    try { tx = sessionStorage.getItem(TX_KEY) || undefined; } catch (e) { tx = undefined; }
    if (needGa && gaReady) {
      gtag('event', 'generate_lead', { form_id: 'contatto', lead_source: 'modulo_contatto' });
      gaDone = true;
    } else if (needGa && analyticsChoice === 'necessary') gaDone = true;
    if (needAds && adsReady) {
      var conversion = { send_to: ADS_SEND_TO };
      if (tx) conversion.transaction_id = tx;
      gtag('event', 'conversion', conversion);
      adsDone = true;
    } else if (needAds && (marketingChoice === 'denied' || !adsMeasurementAllowed())) adsDone = true;
    try {
      if (gaDone && adsDone) {
        sessionStorage.removeItem(LEAD_KEY);
        sessionStorage.removeItem(TX_KEY);
      } else if (gaDone) sessionStorage.setItem(LEAD_KEY, 'ads');
      else if (adsDone) sessionStorage.setItem(LEAD_KEY, 'ga');
    } catch (e) {}
  }

  var pixelId = document.body.getAttribute('data-meta-pixel');
  window.uylMetaDebug = window.uylMetaDebug || { pixelId: pixelId || '', consent: false, scriptLoaded: false, pageViewCalled: false, leadCalled: false };
  var pixelLoading = false, pixelReady = false, pixelInitialized = false;
  var marketingAllowed = false, analyticsAllowed = false;

  function canLoadPixel() {
    var url = new URL(window.location.href);
    var allowedPixelPath = url.pathname === '/' || url.pathname === '/decisioni-manager/';
    if (!pixelId || url.origin !== 'https://www.updateyourlife.it' || !allowedPixelPath || url.hash) return false;

    // Il Pixel può includere URL e referrer nelle richieste. Limita il caricamento alle pagine abilitate e a parametri pubblicitari neutri.
    if (document.referrer &&
        !/^https:\/\/(?:[a-z0-9-]+\.)?(?:facebook\.com|instagram\.com)\/?$/.test(document.referrer)) return false;

    var allowed = new Map([
      ['fbclid', /^[A-Za-z0-9_-]+$/],
      ['utm_source', /^(meta|facebook|instagram|fb|ig|msg|an|th|messenger|audience_network|threads)$/i],
      ['utm_medium', /^(cpc|paid|paid_social|social)$/i],
      ['utm_id', /^\d+$/],
      ['utm_campaign', /^[a-z0-9_-]{1,48}$/i],
      ['utm_content', /^(?:[a-z0-9_-]{1,48}|static_[ab]_[a-z0-9_-]{1,72})$/i],
      ['utm_term', /^\d+$/],
      ['debug_pixel', /^1$/]
    ]);
    return Array.from(url.searchParams).every(function (entry) {
      var pattern = allowed.get(entry[0]);
      return !!pattern && pattern.test(entry[1]);
    });
  }

  function applyPixelConsent() {
    if (!pixelReady) return;
    window.fbq('consent', marketingAllowed ? 'grant' : 'revoke');
    window.uylMetaDebug.consent = !!marketingAllowed;
    if (!marketingAllowed || pixelInitialized || !canLoadPixel()) return;

    pixelInitialized = true;
    window.fbq('set', 'autoConfig', false, pixelId);
    window.fbq.disablePushState = true;
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
    window.uylMetaDebug.pageViewCalled = true;
    window.dispatchEvent(new CustomEvent('uyl-meta-debug-update'));
  }

  function loadPixel() {
    if (pixelLoading || pixelReady || !canLoadPixel()) return;
    pixelLoading = true;
    var fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
      else fbq.queue.push(arguments);
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
    window.fbq = window._fbq = fbq;

    var script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    script.onload = function () {
      pixelLoading = false;
      pixelReady = true;
      window.uylMetaDebug.scriptLoaded = true;
      window.dispatchEvent(new CustomEvent('uyl-meta-debug-update'));
      applyPixelConsent();
    };
    script.onerror = function () {
      pixelLoading = false;
      script.remove();
    };
    document.head.appendChild(script);
  }

  function clearFirstPartyCookies(names) {
    names.forEach(function (name) {
      var expired = name + '=; Max-Age=0; Path=/; Secure';
      document.cookie = expired;
      document.cookie = expired + '; Domain=' + window.location.hostname;
      document.cookie = expired + '; Domain=updateyourlife.it';
    });
  }

  var banner = document.getElementById('cookie');
  var form = document.getElementById('cookie-options');
  var analyticsOption = document.getElementById('cookie-analytics');
  var marketingOption = document.getElementById('cookie-marketing');
  var ok = document.getElementById('cookie-ok'), no = document.getElementById('cookie-no');
  var status = document.getElementById('cookie-status');

  function applyPreferences(analytics, marketing) {
    var hadAnalytics = analyticsAllowed;
    var hadMarketing = marketingAllowed;
    analyticsAllowed = analytics === 'all';
    marketingAllowed = marketing === 'granted';
    window['ga-disable-' + GA_ID] = !analyticsAllowed;
    if (analytics || marketing || hadAnalytics || hadMarketing) {
      gtag('consent', 'update', googleConsent(analyticsAllowed, marketingAllowed));
    }
    if (analyticsAllowed || (marketingAllowed && adsMeasurementAllowed())) loadGoogleTags();
    if (marketingAllowed) loadPixel();
    applyPixelConsent();
    fireLeadIfNeeded();
  }

  function syncPreferences() {
    var analytics = get(ANALYTICS_KEY);
    var marketing = get(MARKETING_KEY);
    applyPreferences(analytics, marketing);
    if (banner) {
      // Un vecchio consenso alle sole statistiche non autorizza Meta.
      var needsChoice = !analytics || (pixelId && analytics === 'all' && !marketing);
      banner.hidden = !needsChoice || (form && window.location.hash === '#preferenze-cookie');
    }
    if (form) {
      analyticsOption.checked = analyticsAllowed;
      marketingOption.checked = marketingAllowed;
      form.hidden = false;
    }
  }

  function savePreferences(analytics, marketing) {
    set(ANALYTICS_KEY, analytics);
    set(MARKETING_KEY, marketing);
    applyPreferences(analytics, marketing);
    if (analytics === 'necessary') clearFirstPartyCookies(['_ga', '_ga_' + GA_ID.slice(2)]);
    if (marketing === 'denied') clearFirstPartyCookies(['_fbp', '_fbc', '_gcl_aw', '_gcl_au', '_gcl_dc', '_gcl_gs']);
    if (banner) banner.hidden = true;
    if (form) {
      analyticsOption.checked = analyticsAllowed;
      marketingOption.checked = marketingAllowed;
      status.textContent = 'Preferenze salvate.';
    }
  }

  syncPreferences();
  if (ok) ok.onclick = function () { savePreferences('all', 'granted'); };
  function refuseOptional() { savePreferences('necessary', 'denied'); }
  if (no) no.onclick = refuseOptional;
  if (form) {
    window.addEventListener('hashchange', syncPreferences);
    form.addEventListener('change', function () { status.textContent = ''; });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      savePreferences(analyticsOption.checked ? 'all' : 'necessary', marketingOption.checked ? 'granted' : 'denied');
    });
  }
  window.addEventListener('storage', function (event) {
    if (event.key === ANALYTICS_KEY || event.key === MARKETING_KEY || event.key === null) syncPreferences();
  });
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) syncPreferences();
  });

  // Indica la provenienza nel contatto che il visitatore può modificare prima dell’invio.
  if (document.body.hasAttribute('data-campaign-contact')) {
    var campaign = new URLSearchParams(window.location.search);
    var source = campaign.get('utm_source');
    var platform = source === 'google' ? 'Google' : '';
    if ((source === 'chatgpt' || source === 'chatgpt_ads') && document.body.getAttribute('data-campaign-contact') === 'chatgpt') {
      platform = 'ChatGPT';
    }
    if (!isLocalLanding && platform && campaign.get('utm_medium') === 'cpc') {
      document.querySelectorAll('a[data-contatto^="whatsapp-"][href^="https://wa.me/"]').forEach(function (link) {
        var url = new URL(link.href);
        var message = url.searchParams.get('text');
        if (!message) return;
        url.searchParams.set('text', message + ' Ho visto il tuo annuncio su ' + platform + '.');
        link.href = url.href;
      });
      if (platform === 'ChatGPT') {
        var email = document.querySelector('a[data-contatto^="email-"][href^="mailto:"]');
        if (email) {
          var mailUrl = new URL(email.href);
          var subject = mailUrl.searchParams.get('subject');
          if (subject) {
            // I client di posta si aspettano spazi percent-encoded nel mailto.
            email.href = 'mailto:' + mailUrl.pathname + '?subject=' + encodeURIComponent(subject + ' (ChatGPT Ads)');
          }
        }
      }
    }
  }

  // Contatti: traccia solo il clic, non una richiesta realmente ricevuta e non i campi dei moduli.
  // L'evento viene inviato solo dopo il consenso ai cookie analitici.
  // Manager e italiani all'estero restano esclusi: l'informativa di quelle pagine non prevede eventi di contatto.
  // Le pagine di sede sì: il clic non contiene recapiti né testo.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-contatto]'); if (!a || !analyticsAllowed || !isProductionDomain || !window._gaLoaded || !window.gtag || isManagerLanding || isExpatLanding) return;
    var m = a.getAttribute('data-contatto');
    gtag('event', 'contact_click', { metodo: m.split('-')[0], posizione: m });
  });

  // Menu mobile
  var top = document.querySelector('.top'), burger = document.getElementById('burger');
  if (top && burger) {
    burger.onclick = function () {
      var open = top.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    };
    top.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () { top.classList.remove('open'); burger.setAttribute('aria-expanded', false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && top.classList.contains('open')) { top.classList.remove('open'); burger.setAttribute('aria-expanded', false); burger.focus(); }
    });
  }

  // Con i contatti già visibili in apertura o a fondo pagina non sovrapporre il pulsante flottante.
  var sticky = document.getElementById('sticky'), hero = document.querySelector('[data-hero]'), contact = document.querySelector('[data-contact]');
  if (sticky && (sticky.classList.contains('auto-hide') || !sticky.classList.contains('whatsapp-float')) && hero && 'IntersectionObserver' in window) {
    var heroOut = false, contactIn = false;
    var upd = function () { sticky.classList.toggle('on', heroOut && !contactIn); };
    new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting; upd(); }).observe(hero);
    if (contact) new IntersectionObserver(function (e) { contactIn = e[0].isIntersecting; upd(); }).observe(contact);
  }
})();
