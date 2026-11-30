/* Mount the tool named by <body data-tool="…"> into #tool-mount. */
(function () {
  "use strict";

  var mount = document.getElementById("tool-mount");
  if (!mount) return;

  var docEl = document.documentElement;
  var langAttr = (docEl.getAttribute("data-locale") || docEl.getAttribute("lang") || "en").toLowerCase();
  var isAr = langAttr.indexOf("ar") === 0;

  var MESSAGES = isAr
    ? {
        notFound: "تعذر العثور على هذه الأداة. أعد تحميل الصفحة أو ارجع إلى دليل الأدوات.",
        failedPrefix: "تعذر تشغيل هذه الأداة: ",
        unknownError: "خطأ غير معروف",
        failedSuffix: ". أعد تحميل الصفحة وحاول مرة أخرى."
      }
    : {
        notFound: "This tool could not be found. Reload the page, or return to the tool directory.",
        failedPrefix: "This tool failed to start: ",
        unknownError: "unknown error",
        failedSuffix: ". Reload the page and try again."
      };

  var id = document.body.getAttribute("data-tool");
  var tools = (window.QT && window.QT.tools) || [];
  var tool = tools.filter(function (item) { return item.id === id; })[0];

  function fail(message) {
    mount.textContent = "";
    var box = document.createElement("div");
    box.className = "msg er";
    box.textContent = message;
    mount.appendChild(box);
  }

  if (!tool) {
    fail(MESSAGES.notFound);
    return;
  }

  mount.textContent = "";
  try {
    tool.render(mount);
    mount.setAttribute("data-ready", "true");
  } catch (err) {
    var reason = err && err.message ? err.message : MESSAGES.unknownError;
    fail(MESSAGES.failedPrefix + reason + MESSAGES.failedSuffix);
    if (window.console && console.error) console.error(err);
  }
})();
