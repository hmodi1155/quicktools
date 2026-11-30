/* Shared interface behaviour: theme toggle, mobile menu, language selection, footer year. */
(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.querySelector("header.site");
  var currentLocale = root.getAttribute("data-locale") || root.getAttribute("lang") || "en";
  var locale = currentLocale.toLowerCase().split("-")[0];
  var rtl = locale === "ar" || locale === "ur";
  root.setAttribute("dir", rtl ? "rtl" : "ltr");
  root.setAttribute("lang", locale);

  var THEME_LABELS = {
    en:["Switch to light theme","Switch to dark theme"],
    ar:["التبديل إلى الوضع الفاتح","التبديل إلى الوضع الداكن"],
    fr:["Passer au thème clair","Passer au thème sombre"],
    es:["Cambiar al tema claro","Cambiar al tema oscuro"],
    de:["Zum hellen Design wechseln","Zum dunklen Design wechseln"],
    pt:["Mudar para o tema claro","Mudar para o tema escuro"],
    tr:["Açık temaya geç","Koyu temaya geç"],
    hi:["हल्की थीम पर जाएँ","गहरी थीम पर जाएँ"],
    zh:["切换到浅色主题","切换到深色主题"],
    ja:["ライトテーマに切り替え","ダークテーマに切り替え"],
    ko:["밝은 테마로 전환","어두운 테마로 전환"],
    ru:["Переключить на светлую тему","Переключить на тёмную тему"],
    id:["Beralih ke tema terang","Beralih ke tema gelap"],
    bn:["হালকা থিমে পরিবর্তন করুন","গাঢ় থিমে পরিবর্তন করুন"],
    ur:["ہلکی تھیم پر جائیں","گہری تھیم پر جائیں"]
  };
  var themeWords = THEME_LABELS[locale] || THEME_LABELS.en;

  function localeRoot(code) {
    var path = window.location.pathname.replace(/\\/g, "/");
    var known = window.QT_LOCALE_ORDER || [];
    var parts = path.split("/");
    var localeIndex = -1;

    for (var i = 0; i < parts.length; i += 1) {
      if (known.indexOf(parts[i]) !== -1) {
        localeIndex = i;
        break;
      }
    }

    if (localeIndex !== -1) {
      if (code === "en") {
        parts.splice(localeIndex, 1);
      } else {
        parts[localeIndex] = code;
      }
    } else if (code !== "en") {
      var insertAt = window.location.hostname.indexOf("github.io") !== -1 ? 2 : 1;
      parts.splice(insertAt, 0, code);
    }

    return parts.join("/") || "/";
  }

  var localeSelect = document.getElementById("locale-select");

  if (localeSelect) {
    localeSelect.value = currentLocale;

    localeSelect.addEventListener("change", function () {
      var target = localeRoot(localeSelect.value);

      try {
        localStorage.setItem("qt-locale", localeSelect.value);
      } catch (err) {}

      window.location.href = target;
    });
  }

  if (currentLocale === "en") {
    var saved = null;

    try {
      saved = localStorage.getItem("qt-locale");
    } catch (err) {}

    var supported = window.QT_LOCALE_ORDER || [];
    var browser = (
      navigator.languages && navigator.languages[0] ||
      navigator.language ||
      "en"
    ).toLowerCase().split("-")[0];

    var preferred = saved && supported.indexOf(saved) !== -1
      ? saved
      : (supported.indexOf(browser) !== -1 ? browser : "en");

    if (!saved && preferred !== "en") {
      var target = localeRoot(preferred);
      window.location.replace(target);
      return;
    }
  }

  function store(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (err) {}
  }

  function themeLabel(mode) {
    return mode === "dark" ? themeWords[0] : themeWords[1];
  }

  var toggle = document.getElementById("theme-toggle");

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

      root.setAttribute("data-theme", next);
      store("qt-theme", next);

      toggle.setAttribute("aria-label", themeLabel(next));

      var meta = document.querySelector('meta[name="theme-color"]');

      if (meta) {
        meta.setAttribute(
          "content",
          next === "dark" ? "#080b13" : "#f6f7fb"
        );
      }
    });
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
