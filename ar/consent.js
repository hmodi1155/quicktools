/*
 * Optional consent shell for a future advertising deployment.
 * It deliberately does not load AdSense, set cookies, or claim Google CMP certification.
 * Enable only after configuring a certified CMP and the site's legal details.
 */
(function () {
  "use strict";
  var api = {
    enabled: false,
    status: function () {
      try { return localStorage.getItem("qt-consent-status") || "not-required"; } catch (err) { return "not-required"; }
    },
    reset: function () {
      try { localStorage.removeItem("qt-consent-status"); } catch (err) { /* private mode */ }
    }
  };
  window.QT_CONSENT = api;
})();
