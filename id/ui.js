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

  var bookmarkButton = document.getElementById("bookmark-toggle");
  if (bookmarkButton) {
    var BOOKMARK_COPY = {
      en: { label:"Save", title:"Add Quicktoolls to your bookmarks", heading:"Keep Quicktoolls close", intro:"Save this website in your browser so you can return to your tools whenever you need them.", desktop:"On a computer: press Ctrl + D (Windows/Linux) or ⌘ + D (Mac), then confirm the bookmark.", mobile:"On a phone or tablet: open your browser menu and choose “Add bookmark” or “Add to bookmarks”.", copy:"Copy website link", copied:"Link copied", close:"Got it" },
      ar: { label:"المفضلة", title:"أضف Quicktoolls إلى المفضلة", heading:"احتفظ بـ Quicktoolls للرجوع إليه", intro:"احفظ الموقع في متصفحك لتعود إلى أدواتك متى احتجت إليها.", desktop:"على الكمبيوتر: اضغط Ctrl + D في ويندوز أو لينكس، أو ⌘ + D في ماك، ثم أكد الحفظ.", mobile:"على الجوال أو الجهاز اللوحي: افتح قائمة المتصفح واختر «إضافة إلى الإشارات المرجعية» أو «إضافة للمفضلة».", copy:"نسخ رابط الموقع", copied:"تم نسخ الرابط", close:"حسنًا" },
      es: { label:"Favoritos", title:"Añadir Quicktoolls a favoritos", heading:"Ten Quicktoolls siempre a mano", intro:"Guarda este sitio en tu navegador para volver a tus herramientas cuando quieras.", desktop:"En un ordenador: pulsa Ctrl + D (Windows/Linux) o ⌘ + D (Mac) y confirma el marcador.", mobile:"En un móvil o tableta: abre el menú del navegador y elige «Añadir a marcadores» o «Añadir a favoritos».", copy:"Copiar enlace del sitio", copied:"Enlace copiado", close:"Entendido" },
      hi: { label:"बुकमार्क", title:"Quicktoolls को बुकमार्क में जोड़ें", heading:"Quicktoolls को पास रखें", intro:"इस वेबसाइट को अपने ब्राउज़र में सेव करें ताकि आप ज़रूरत पड़ने पर वापस आ सकें।", desktop:"कंप्यूटर पर: Ctrl + D (Windows/Linux) या ⌘ + D (Mac) दबाएँ और बुकमार्क सेव करें।", mobile:"फ़ोन या टैबलेट पर: ब्राउज़र मेनू खोलें और “Add bookmark” या “Add to bookmarks” चुनें।", copy:"वेबसाइट लिंक कॉपी करें", copied:"लिंक कॉपी हो गया", close:"ठीक है" }
    };
    var bookmarkText = BOOKMARK_COPY[locale] || BOOKMARK_COPY.en;
    var bookmarkLabel = bookmarkButton.querySelector("[data-bookmark-label]");
    if (bookmarkLabel) bookmarkLabel.textContent = bookmarkText.label;
    bookmarkButton.setAttribute("aria-label", bookmarkText.title);
    bookmarkButton.setAttribute("title", bookmarkText.title);
    bookmarkButton.addEventListener("click", function () {
      var dialog = document.getElementById("bookmark-help-dialog");
      if (!dialog) {
        dialog = document.createElement("dialog");
        dialog.id = "bookmark-help-dialog";
        dialog.className = "bookmark-dialog";
        dialog.innerHTML = '<div class="bookmark-dialog-inner"><button type="button" class="bookmark-dialog-close" data-bookmark-close></button><div class="bookmark-dialog-icon" aria-hidden="true">★</div><h2 data-bookmark-heading></h2><p data-bookmark-intro></p><div class="bookmark-instructions"><p data-bookmark-desktop></p><p data-bookmark-mobile></p></div><div class="bookmark-dialog-actions"><button type="button" class="btn btn-primary" data-bookmark-copy></button><button type="button" class="btn btn-secondary" data-bookmark-done></button></div></div>';
        document.body.appendChild(dialog);
        dialog.querySelector("[data-bookmark-close]").setAttribute("aria-label", bookmarkText.close);
        dialog.querySelector("[data-bookmark-close]").addEventListener("click", function () { dialog.close(); });
        dialog.querySelector("[data-bookmark-done]").addEventListener("click", function () { dialog.close(); });
        dialog.addEventListener("click", function (event) { if (event.target === dialog) dialog.close(); });
        dialog.querySelector("[data-bookmark-copy]").addEventListener("click", function () {
          var button = this;
          var link = window.location.href;
          function copied() { button.textContent = bookmarkText.copied; }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).then(copied).catch(function () { button.textContent = link; });
          } else {
            button.textContent = link;
          }
        });
      }
      dialog.querySelector("[data-bookmark-heading]").textContent = bookmarkText.heading;
      dialog.querySelector("[data-bookmark-intro]").textContent = bookmarkText.intro;
      dialog.querySelector("[data-bookmark-desktop]").textContent = bookmarkText.desktop;
      dialog.querySelector("[data-bookmark-mobile]").textContent = bookmarkText.mobile;
      dialog.querySelector("[data-bookmark-copy]").textContent = bookmarkText.copy;
      dialog.querySelector("[data-bookmark-done]").textContent = bookmarkText.close;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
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
