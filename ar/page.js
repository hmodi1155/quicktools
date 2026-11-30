/* Mount the tool named by <body data-tool="…"> into #tool-mount. */
(function () {
  "use strict";

  var mount = document.getElementById("tool-mount");
  if (!mount) return;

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
    fail("This tool could not be found. Reload the page, or return to the tool directory.");
    return;
  }

  mount.textContent = "";
  try {
    tool.render(mount);
    mount.setAttribute("data-ready", "true");
  } catch (err) {
    fail("This tool failed to start: " + (err && err.message ? err.message : "unknown error") + ". Reload the page and try again.");
    if (window.console && console.error) console.error(err);
  }
})();
