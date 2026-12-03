/*
 * QuickTools privacy-first Google Analytics consent.
 * Analytics is not loaded until the visitor explicitly accepts it.
 * This is a basic analytics choice, not a Google-certified CMP for AdSense.
 */
(function () {
  "use strict";

  var MEASUREMENT_ID = "G-KEBEMYK6TE";
  var STORAGE_KEY = "qt-analytics-consent-v1";
  var choice = "";
  var locale = String(document.documentElement.lang || "en").toLowerCase().split("-")[0];
  var isArabic = locale === "ar";
  var copyByLocale = {
    ar: {
      title: "إعدادات الخصوصية",
      body: "نستخدم Google Analytics لفهم استخدام الموقع وتحسين الأدوات. لا نفعّل التحليلات إلا بموافقتك. لا نرسل النصوص أو الملفات التي تعالجها داخل الأدوات.",
      accept: "موافقة على التحليلات",
      reject: "رفض",
      settings: "إعدادات الخصوصية",
      saved: "تم حفظ اختيارك."
    },
    es: {
      title: "Preferencias de privacidad",
      body: "Usamos Google Analytics para comprender el uso del sitio y mejorar nuestras herramientas. Las analíticas permanecen desactivadas salvo que des tu consentimiento. El texto y los archivos que procesas en las herramientas no se nos envían.",
      accept: "Aceptar analíticas",
      reject: "Rechazar",
      settings: "Configuración de privacidad",
      saved: "Tu elección se ha guardado."
    },
    hi: {
      title: "गोपनीयता विकल्प",
      body: "हम साइट के उपयोग को समझने और टूल बेहतर बनाने के लिए Google Analytics का उपयोग करते हैं। आपकी सहमति के बिना Analytics बंद रहता है। टूल में प्रोसेस किया गया टेक्स्ट और फ़ाइलें हमें नहीं भेजी जातीं।",
      accept: "Analytics की अनुमति दें",
      reject: "अस्वीकार करें",
      settings: "गोपनीयता सेटिंग",
      saved: "आपका विकल्प सहेज लिया गया है।"
    },
    en: {
      title: "Privacy choices",
      body: "We use Google Analytics to understand site usage and improve our tools. Analytics stays off unless you agree. Text and files processed in the tools are not sent to us.",
      accept: "Accept analytics",
      reject: "Reject",
      settings: "Privacy settings",
      saved: "Your choice has been saved."
    }
  };
  var copy = copyByLocale[locale] || copyByLocale.en;

  function readChoice() {
    try { return localStorage.getItem(STORAGE_KEY) || ""; } catch (err) { return ""; }
  }

  function setConsent(value) {
    choice = value;
    try { localStorage.setItem(STORAGE_KEY, value); } catch (err) { /* storage may be unavailable */ }
    if (value === "accepted") {
      if (window.__qtAnalyticsLoaded) updateAnalyticsConsent(true);
      else loadAnalytics();
    } else {
      updateAnalyticsConsent(false);
      clearAnalyticsCookies();
    }
    closeBanner();
    showStatus(copy.saved);
  }

  function updateAnalyticsConsent(accepted) {
    if (typeof window.gtag !== "function") return;
    window.gtag("consent", "update", {
      analytics_storage: accepted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
  }

  function clearAnalyticsCookies() {
    var names = [];
    try {
      names = document.cookie.split(";").map(function (part) {
        return part.split("=")[0].trim();
      }).filter(function (name) {
        return /^_(?:ga(?:_|$)|gid$|gat(?:_|$)|utma$|utmb$|utmc$|utmz$)/i.test(name);
      });
    } catch (err) { return; }

    var host = window.location && window.location.hostname;
    names.forEach(function (name) {
      var expired = name + "=; Max-Age=0; path=/; SameSite=Lax";
      document.cookie = expired;
      if (host) {
        document.cookie = expired + "; domain=" + host;
        if (host.indexOf(".") !== -1) document.cookie = expired + "; domain=." + host;
      }
    });
  }

  function loadAnalytics() {
    if (window.__qtAnalyticsLoaded) {
      updateAnalyticsConsent(true);
      return;
    }
    window.__qtAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("consent", "default", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      functionality_storage: "granted",
      security_storage: "granted"
    });
    updateAnalyticsConsent(true);
    gtag("js", new Date());
    gtag("config", MEASUREMENT_ID, { anonymize_ip: true });
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(MEASUREMENT_ID);
    script.onload = function () { window.__qtAnalyticsReady = true; };
    script.onerror = function () {
      window.__qtAnalyticsLoaded = false;
      window.__qtAnalyticsReady = false;
    };
    document.head.appendChild(script);
  }

  var banner;
  function closeBanner() {
    if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
    banner = null;
  }

  function showStatus(message) {
    var node = document.getElementById("qt-consent-status");
    if (!node) {
      node = document.createElement("div");
      node.id = "qt-consent-status";
      node.setAttribute("role", "status");
      node.style.cssText = "position:fixed;bottom:12px;left:12px;z-index:10000;background:#172033;color:#fff;padding:9px 13px;border-radius:8px;font:13px/1.4 system-ui;opacity:.96";
      document.body.appendChild(node);
    }
    node.textContent = message;
    window.setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 2600);
  }

  function openSettings() {
    if (banner) return;
    renderBanner();
  }

  function renderBanner() {
    if (banner || !document.body) return;
    banner = document.createElement("section");
    banner.setAttribute("aria-label", copy.title);
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.style.cssText = "position:fixed;z-index:9999;left:16px;right:16px;bottom:16px;max-width:720px;margin:auto;padding:18px;background:#fff;color:#172033;border:1px solid #d8deea;border-radius:14px;box-shadow:0 8px 36px rgba(0,0,0,.2);font:14px/1.55 system-ui,sans-serif;direction:" + (isArabic ? "rtl" : "ltr");
    var title = document.createElement("strong");
    title.textContent = copy.title;
    title.style.cssText = "display:block;font-size:16px;margin-bottom:5px";
    var body = document.createElement("p");
    body.textContent = copy.body;
    body.style.margin = "0 0 13px";
    var actions = document.createElement("div");
    actions.style.cssText = "display:flex;gap:9px;flex-wrap:wrap";
    function button(label, primary, handler) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = "padding:9px 14px;border-radius:8px;border:1px solid " + (primary ? "#2457d6" : "#aeb8ca") + ";background:" + (primary ? "#2457d6" : "#fff") + ";color:" + (primary ? "#fff" : "#172033") + ";font:600 14px system-ui;cursor:pointer";
      b.addEventListener("click", handler);
      return b;
    }
    actions.appendChild(button(copy.accept, true, function () { setConsent("accepted"); }));
    actions.appendChild(button(copy.reject, false, function () { setConsent("rejected"); }));
    banner.appendChild(title);
    banner.appendChild(body);
    banner.appendChild(actions);
    document.body.appendChild(banner);
  }

  function addSettingsLink() {
    if (document.getElementById("qt-privacy-settings")) return;
    var link = document.createElement("button");
    link.id = "qt-privacy-settings";
    link.type = "button";
    link.textContent = copy.settings;
    link.style.cssText = "position:fixed;z-index:9000;bottom:12px;" + (isArabic ? "left" : "right") + ":12px;padding:7px 10px;border:1px solid #aeb8ca;border-radius:8px;background:#fff;color:#172033;font:12px system-ui;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.12)";
    link.addEventListener("click", openSettings);
    document.body.appendChild(link);
  }

  window.QT_CONSENT = {
    status: function () { return choice || readChoice() || "pending"; },
    openSettings: openSettings,
    reset: function () {
      try { localStorage.removeItem(STORAGE_KEY); } catch (err) {}
      choice = "";
      updateAnalyticsConsent(false);
      clearAnalyticsCookies();
      openSettings();
    }
  };

  function init() {
    choice = readChoice();
    addSettingsLink();
    if (choice === "accepted") loadAnalytics();
    else if (choice === "rejected") clearAnalyticsCookies();
    else renderBanner();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
