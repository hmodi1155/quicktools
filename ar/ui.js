/* Shared interface behaviour: theme toggle, mobile menu, language selection, footer year. */
(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.querySelector("header.site");

  function localeRoot(code) {
    var path = window.location.pathname.replace(/\\/g, "/");
    var known = window.QT_LOCALE_ORDER || [];
    var parts = path.split("/");
    var localeIndex = -1;
    for (var i = 0; i < parts.length; i += 1) if (known.indexOf(parts[i]) !== -1) { localeIndex = i; break; }
    var current = localeIndex !== -1 ? parts[localeIndex] : "en";
    if (current === code) return null;
    if (localeIndex !== -1) parts[localeIndex] = code;
    else {
      var insertAt = window.location.hostname.indexOf("github.io") !== -1 ? 1 : 1;
      parts.splice(insertAt, 0, code);
    }
    return parts.join("/");
  }

  var localeSelect = document.getElementById("locale-select");
  var currentLocale = root.getAttribute("data-locale") || "en";
  if (localeSelect) {
    localeSelect.value = currentLocale;
    localeSelect.addEventListener("change", function () {
      var target = localeRoot(localeSelect.value);
      try { localStorage.setItem("qt-locale", localeSelect.value); } catch (err) { /* private mode */ }
      if (target) window.location.href = target;
    });
  }
  if (currentLocale === "en") {
    var saved = null;
    try { saved = localStorage.getItem("qt-locale"); } catch (err) { /* private mode */ }
    var supported = window.QT_LOCALE_ORDER || [];
    var browser = (navigator.languages && navigator.languages[0] || navigator.language || "en").toLowerCase().split("-")[0];
    var firstVisit = !saved;
    var preferred = saved && supported.indexOf(saved) !== -1 ? saved : (supported.indexOf(browser) !== -1 ? browser : "en");
    if (firstVisit && preferred !== "en" && window.location.pathname.indexOf("/" + preferred + "/") !== 0) {
      var target = localeRoot(preferred);
      if (target) window.location.replace(target);
    }
  }

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (err) { /* private mode */ }
  }

  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      store("qt-theme", next);
      toggle.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", next === "dark" ? "#080b13" : "#f6f7fb");
    });
    toggle.setAttribute("aria-label", root.getAttribute("data-theme") === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  var menuButton = document.getElementById("menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  if (menuButton && header && mobileMenu) {
    menuButton.addEventListener("click", function () {
      var open = header.getAttribute("data-open") === "true";
      header.setAttribute("data-open", open ? "false" : "true");
      menuButton.setAttribute("aria-expanded", open ? "false" : "true");
    });
    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        header.setAttribute("data-open", "false");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && header.getAttribute("data-open") === "true") {
        header.setAttribute("data-open", "false");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
})();
