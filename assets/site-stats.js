/* PetScore anonymous website traffic counter (2026-12-25).
 * Sends only: date, page path, referring site hostname.
 * No cookies, no identifiers, nothing stored in the browser. */
(function () {
  try {
    var refHost = '';
    if (document.referrer) {
      try { refHost = new URL(document.referrer).hostname; } catch (e) { refHost = ''; }
    }
    var body = JSON.stringify({
      date: new Date().toISOString().slice(0, 10),
      path: location.pathname,
      ref_host: refHost
    });
    fetch('https://petscore-referral.urbanmoonlightcorp.workers.dev/site/view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body,
      keepalive: true
    }).catch(function () {});
  } catch (e) { /* counting must never break the page */ }
})();
