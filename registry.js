/*!
 * QuickTools core runtime
 * Shared helpers used by every tool. No dependencies, no network requests.
 * Loaded before the tool modules on tool pages; not loaded on the homepage.
 */
(function () {
  "use strict";

  var QT = (window.QT = window.QT || {});
  QT.version = "3.0.0";

  /* ------------------------------------------------------------------ *
   * Categories
   * ------------------------------------------------------------------ */
  var CATS = {
    text: {
      name: "Text tools",
      short: "Text",
      blurb: "Count, clean, convert, compare and analyse text without sending it anywhere."
    },
    dev: {
      name: "Developer tools",
      short: "Developer",
      blurb: "JSON, Base64, hashes, regex, URLs, timestamps and other everyday developer chores."
    },
    calc: {
      name: "Calculators",
      short: "Calculators",
      blurb: "Percentages, money, health and statistics calculators that show their working."
    },
    conv: {
      name: "Unit converters",
      short: "Converters",
      blurb: "Length, mass, temperature, data, energy and many more units, converted exactly."
    },
    time: {
      name: "Date & time tools",
      short: "Date & time",
      blurb: "Ages, date differences, time zones, working days and countdowns."
    },
    design: {
      name: "Color & design tools",
      short: "Design",
      blurb: "Colour conversion, palettes, contrast, gradients and CSS shadows."
    },
    image: {
      name: "Image tools",
      short: "Images",
      blurb: "Compress, resize, crop, filter and convert images entirely on your device."
    },
    pdf: {
      name: "PDF tools",
      short: "PDF",
      blurb: "Merge, split, rotate and build PDF files in the browser."
    },
    data: {
      name: "Data & CSV tools",
      short: "Data",
      blurb: "Inspect CSV files and convert between CSV and JSON."
    },
    life: {
      name: "Everyday tools",
      short: "Everyday",
      blurb: "Passwords, QR codes, random picks and browser speech."
    },
    productivity: {
      name: "Productivity tools",
      short: "Productivity",
      blurb: "Timers and checklists that keep working while you stay focused."
    }
  };

  QT.cats = CATS;
  window.QT_CATS = Object.keys(CATS).reduce(function (out, key) {
    out[key] = CATS[key].name;
    return out;
  }, {});

  /* ------------------------------------------------------------------ *
   * Registry
   * ------------------------------------------------------------------ */
  QT.tools = QT.tools || [];
  QT.add = function (tool) {
    QT.tools.push(tool);
    return tool;
  };
  window.QT_TOOLS = QT.tools;

  /* ------------------------------------------------------------------ *
   * Small utilities
   * ------------------------------------------------------------------ */
  var uid = 0;
  function nextId(prefix) {
    uid += 1;
    return (prefix || "qt") + "-" + uid;
  }

  function isNode(value) {
    return !!value && typeof value === "object" && typeof value.appendChild === "function";
  }

  function appendChildren(parent, children) {
    for (var i = 0; i < children.length; i++) {
      var child = children[i];
      if (child === null || child === undefined || child === false || child === true) continue;
      if (Array.isArray(child)) {
        appendChildren(parent, child);
      } else if (isNode(child)) {
        parent.appendChild(child);
      } else {
        parent.appendChild(document.createTextNode(String(child)));
      }
    }
  }

  /**
   * Create an element.
   * E("div", { class: "card", onclick: fn }, "text", childNode)
   */
  function E(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var value = attrs[key];
        if (value === null || value === undefined || value === false) return;
        if (key === "class") {
          el.className = value;
        } else if (key === "text") {
          el.textContent = value;
        } else if (key === "dataset") {
          Object.keys(value).forEach(function (dataKey) {
            el.dataset[dataKey] = value[dataKey];
          });
        } else if (key === "style" && typeof value === "object") {
          Object.keys(value).forEach(function (prop) {
            el.style[prop] = value[prop];
          });
        } else if (key.slice(0, 2) === "on" && typeof value === "function") {
          el.addEventListener(key.slice(2).toLowerCase(), value);
        } else if (value === true) {
          el.setAttribute(key, "");
        } else {
          el.setAttribute(key, value);
        }
      });
    }
    appendChildren(el, Array.prototype.slice.call(arguments, 2));
    return el;
  }

  function $q(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function clear(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
    return el;
  }

  function on(el, event, handler, options) {
    el.addEventListener(event, handler, options);
    return el;
  }

  function debounce(fn, wait) {
    var timer = 0;
    return function () {
      var args = arguments;
      var self = this;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(self, args);
      }, wait || 120);
    };
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function slugify(value) {
    var text = String(value);
    if (text.normalize) text = text.normalize("NFKD");
    return text
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’"]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase();
  }

  function safeFileName(name, fallback) {
    var cleaned = String(name || "")
      .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "-")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^[-.]+|[-.]+$/g, "")
      .slice(0, 120);
    return cleaned || fallback || "download";
  }

  /* ------------------------------------------------------------------ *
   * Numbers
   * ------------------------------------------------------------------ */
  function num(value) {
    if (typeof value === "number") return isFinite(value) ? value : null;
    if (value === null || value === undefined) return null;
    var text = String(value).trim();
    if (!text) return null;
    // Accept "1,000" and "1 000" but not "1,5" (which is a decimal comma).
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(text)) text = text.replace(/,/g, "");
    text = text.replace(/\s+/g, "");
    if (!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(text)) return null;
    var n = Number(text);
    return isFinite(n) ? n : null;
  }

  function round(value, digits) {
    var factor = Math.pow(10, digits === undefined ? 2 : digits);
    return Math.round((value + Number.EPSILON) * factor) / factor;
  }

  function nf(value, digits) {
    if (!isFinite(value)) return "—";
    return Number(value).toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: digits === undefined ? 4 : digits
    });
  }

  function mny(value) {
    if (!isFinite(value)) return "—";
    return Number(value).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function bytes(value) {
    if (!isFinite(value) || value < 0) return "—";
    var units = ["B", "KB", "MB", "GB", "TB"];
    var i = 0;
    var n = value;
    while (n >= 1024 && i < units.length - 1) {
      n /= 1024;
      i += 1;
    }
    return (i === 0 ? Math.round(n) : n.toFixed(n >= 100 ? 0 : n >= 10 ? 1 : 2)) + " " + units[i];
  }

  /* ------------------------------------------------------------------ *
   * Form building blocks
   * ------------------------------------------------------------------ */
  function F(label, input, hint) {
    if (!input.id) input.id = nextId("field");
    var wrap = E("label", { class: "field", for: input.id });
    wrap.appendChild(E("span", { class: "field-label" }, label));
    wrap.appendChild(input);
    if (hint) wrap.appendChild(E("small", { class: "hint" }, hint));
    return wrap;
  }

  function row() {
    var el = E("div", { class: "row" });
    appendChildren(el, Array.prototype.slice.call(arguments));
    return el;
  }

  function col() {
    var el = E("div", { class: "col" });
    appendChildren(el, Array.prototype.slice.call(arguments));
    return el;
  }

  function btn(label, onclick, variant) {
    return E("button", {
      type: "button",
      class: variant === "primary" || variant === "p" ? "btn primary" : "btn",
      onclick: onclick
    }, label);
  }

  function OUT(extraClass) {
    return E("div", { class: "out" + (extraClass ? " " + extraClass : ""), "aria-live": "polite" });
  }

  function M(out, text, kind) {
    out.className = "out" + (kind ? " msg " + kind : "");
    out.textContent = text;
    return out;
  }

  function kv(pairs, className) {
    var dl = E("dl", { class: "kv" + (className ? " " + className : "") });
    pairs.forEach(function (pair) {
      if (!pair) return;
      dl.appendChild(E("dt", {}, pair[0]));
      dl.appendChild(E("dd", {}, pair[1]));
    });
    return dl;
  }

  function stats(pairs) {
    var wrap = E("div", { class: "stats" });
    pairs.forEach(function (pair) {
      wrap.appendChild(E("div", { class: "stat" },
        E("span", { class: "stat-value" }, String(pair[1])),
        E("span", { class: "stat-label" }, String(pair[0]))
      ));
    });
    return wrap;
  }

  function ck(label, checked) {
    var input = E("input", { type: "checkbox", class: "checkbox" });
    input.checked = !!checked;
    var lab = E("label", { class: "check" });
    lab.appendChild(input);
    lab.appendChild(E("span", {}, label));
    return [input, lab];
  }

  function radioGroup(name, options, value) {
    var wrap = E("div", { class: "segmented", role: "radiogroup" });
    options.forEach(function (option) {
      var input = E("input", { type: "radio", name: name, value: option[0], class: "sr" });
      input.checked = option[0] === value;
      var lab = E("label", { class: "segment" });
      lab.appendChild(input);
      lab.appendChild(E("span", {}, option[1]));
      wrap.appendChild(lab);
    });
    return wrap;
  }

  /* ------------------------------------------------------------------ *
   * Clipboard, downloads, toasts
   * ------------------------------------------------------------------ */
  var toastEl = null;
  var toastTimer = 0;
  function toast(message) {
    if (!document.body) return;
    if (!toastEl) {
      toastEl = E("div", { class: "toast", role: "status", "aria-live": "polite" });
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2400);
  }

  function copy(text, message) {
    var value = String(text == null ? "" : text);
    var done = function () {
      toast(message || "Copied to clipboard");
      return true;
    };
    if (navigator.clipboard && window.isSecureContext !== false) {
      return navigator.clipboard.writeText(value).then(done).catch(function () {
        return legacyCopy(value) ? done() : (toast("Copy failed — select the text manually"), false);
      });
    }
    return Promise.resolve(legacyCopy(value) ? done() : false);
  }

  function legacyCopy(value) {
    var area = E("textarea", { class: "sr", "aria-hidden": "true" });
    area.value = value;
    document.body.appendChild(area);
    area.focus();
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyButton(getText, label) {
    return E("button", {
      type: "button",
      class: "btn small",
      onclick: function () {
        var value = typeof getText === "function" ? getText() : getText;
        if (!value) {
          toast("Nothing to copy yet");
          return;
        }
        copy(value);
      }
    }, label || "Copy");
  }

  function dl(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = E("a", { href: url, download: safeFileName(name, "download") });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 60000);
  }

  function downloadText(text, name, mime) {
    dl(new Blob([text], { type: (mime || "text/plain") + ";charset=utf-8" }), name);
  }

  /* ------------------------------------------------------------------ *
   * Asset loading (vendored libraries only — no third-party requests)
   * ------------------------------------------------------------------ */
  function rootPath() {
    var root = document.documentElement && document.documentElement.dataset
      ? document.documentElement.dataset.root
      : "";
    return root || "";
  }

  function asset(path) {
    return rootPath() + "assets/" + path;
  }

  function loadScript(src, globalName, label) {
    if (window[globalName]) return Promise.resolve(window[globalName]);
    return new Promise(function (resolve, reject) {
      var script = E("script", { src: src, defer: "" });
      script.onload = function () {
        if (window[globalName]) resolve(window[globalName]);
        else reject(new Error(label + " could not start."));
      };
      script.onerror = function () {
        reject(new Error(label + " could not be loaded."));
      };
      document.head.appendChild(script);
    });
  }

  var pdfPromise = null;
  function PDFL() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    if (!pdfPromise) {
      pdfPromise = loadScript(asset("vendor/pdf-lib.min.js"), "PDFLib", "The PDF engine").catch(function (err) {
        pdfPromise = null;
        throw err;
      });
    }
    return pdfPromise;
  }

  var qrPromise = null;
  function QRL() {
    if (window.qrcode) return Promise.resolve(window.qrcode);
    if (!qrPromise) {
      qrPromise = loadScript(asset("vendor/qrcode.js"), "qrcode", "The QR encoder").catch(function (err) {
        qrPromise = null;
        throw err;
      });
    }
    return qrPromise;
  }

  /* ------------------------------------------------------------------ *
   * Images
   * ------------------------------------------------------------------ */
  function IMG(options) {
    options = options || {};
    var maxMB = options.maxMB || 50;
    var maxMP = options.maxMP || 100;
    var input = E("input", {
      type: "file",
      class: "file",
      accept: options.accept || "image/png,image/jpeg,image/webp,image/gif,image/bmp"
    });
    var image = null;
    var fileName = "";
    var fileSize = 0;

    input.addEventListener("change", function () {
      image = null;
      fileName = "";
      fileSize = 0;
      var file = input.files && input.files[0];
      if (!file) return;
      if (file.size > maxMB * 1e6) {
        if (options.onerror) options.onerror("That file is larger than " + maxMB + " MB.");
        return;
      }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        if (img.naturalWidth * img.naturalHeight > maxMP * 1e6) {
          if (options.onerror) options.onerror("That image is over " + maxMP + " megapixels.");
          return;
        }
        image = img;
        fileName = file.name;
        fileSize = file.size;
        if (options.onload) options.onload(img, file);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        if (options.onerror) options.onerror("That image could not be read. Try a PNG, JPEG or WebP file.");
      };
      img.src = url;
    });

    return {
      input: input,
      get: function () { return image; },
      name: function () { return fileName; },
      size: function () { return fileSize; },
      reset: function () { image = null; fileName = ""; fileSize = 0; input.value = ""; }
    };
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise(function (resolve) {
      canvas.toBlob(function (blob) { resolve(blob); }, type, quality);
    });
  }

  function showImage(blob, out, preview, name, extra) {
    var url = URL.createObjectURL(blob);
    preview.textContent = "";
    var img = E("img", { class: "preview", alt: "Preview of the generated image", src: url });
    img.addEventListener("load", function () { URL.revokeObjectURL(url); });
    preview.appendChild(img);
    if (out) M(out, "Ready: " + bytes(blob.size) + (extra ? " · " + extra : ""), "ok");
    if (name) dl(blob, name);
    return img;
  }

  function drawToCanvas(image, width, height, background) {
    var canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width));
    canvas.height = Math.max(1, Math.round(height));
    var ctx = canvas.getContext("2d");
    if (background) {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas;
  }

  /* ------------------------------------------------------------------ *
   * CSV
   * ------------------------------------------------------------------ */
  function detectDelimiter(text) {
    var line = String(text).split(/\r?\n/).filter(function (l) { return l.trim(); })[0] || "";
    var candidates = [",", ";", "\t", "|"];
    var best = ",";
    var bestCount = 0;
    candidates.forEach(function (delim) {
      var count = line.split(delim).length;
      if (count > bestCount) {
        bestCount = count;
        best = delim;
      }
    });
    return bestCount > 1 ? best : ",";
  }

  function csvParse(text, delimiter) {
    var src = String(text).replace(/^\uFEFF/, "");
    var delim = delimiter || detectDelimiter(src);
    var rows = [];
    var row = [];
    var field = "";
    var quoted = false;
    for (var i = 0; i < src.length; i++) {
      var ch = src[i];
      if (quoted) {
        if (ch === '"') {
          if (src[i + 1] === '"') {
            field += '"';
            i += 1;
          } else {
            quoted = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"' && field === "") {
        quoted = true;
      } else if (ch === delim) {
        row.push(field);
        field = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && src[i + 1] === "\n") i += 1;
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
    if (field !== "" || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows.filter(function (r) {
      return r.length > 1 || (r[0] !== "" && r[0] !== undefined);
    });
  }

  function csvOut(rows, options) {
    options = options || {};
    var protect = options.protectFormulas !== false;
    return rows.map(function (row) {
      return row.map(function (cell) {
        var value = cell === null || cell === undefined ? "" : typeof cell === "object" ? JSON.stringify(cell) : String(cell);
        if (protect && /^[=+\-@\t\r]/.test(value)) value = "'" + value;
        return /[",\n\r]/.test(value) ? '"' + value.replace(/"/g, '""') + '"' : value;
      }).join(options.delimiter || ",");
    }).join("\n");
  }

  /* ------------------------------------------------------------------ *
   * Colour
   * ------------------------------------------------------------------ */
  function normalizeHex(value) {
    var hex = String(value || "").trim().replace(/^#/, "");
    if (/^[0-9a-f]{3}$/i.test(hex)) {
      hex = hex.split("").map(function (c) { return c + c; }).join("");
    }
    return /^[0-9a-f]{6}$/i.test(hex) ? "#" + hex.toLowerCase() : null;
  }

  function hexToRgb(hex) {
    var value = normalizeHex(hex);
    if (!value) return null;
    return {
      r: parseInt(value.slice(1, 3), 16),
      g: parseInt(value.slice(3, 5), 16),
      b: parseInt(value.slice(5, 7), 16)
    };
  }

  function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(function (v) {
      var n = Math.max(0, Math.min(255, Math.round(v)));
      return n.toString(16).padStart(2, "0");
    }).join("");
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var h = 0;
    var s = 0;
    var l = (max + min) / 2;
    var d = max - min;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (max === r) h = ((g - b) / d) % 6;
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h = (h * 60 + 360) % 360;
    }
    return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
  }

  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;
    var a = s * Math.min(l, 1 - l);
    function f(n) {
      var k = (n + h / 30) % 12;
      return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
    }
    return rgbToHex(f(0), f(8), f(4));
  }

  function relativeLuminance(hex) {
    var rgb = hexToRgb(hex);
    if (!rgb) return 0;
    var channels = [rgb.r, rgb.g, rgb.b].map(function (v) {
      var c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function contrastRatio(a, b) {
    var la = relativeLuminance(a);
    var lb = relativeLuminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }

  function readableOn(hex) {
    return contrastRatio(hex, "#ffffff") >= contrastRatio(hex, "#000000") ? "#ffffff" : "#000000";
  }

  /* ------------------------------------------------------------------ *
   * Base64 / ranges / misc
   * ------------------------------------------------------------------ */
  function bytesToBase64(bytesArray) {
    var binary = "";
    for (var i = 0; i < bytesArray.length; i += 0x8000) {
      binary += String.fromCharCode.apply(null, bytesArray.subarray(i, i + 0x8000));
    }
    return btoa(binary);
  }

  function base64ToBytes(text) {
    var value = String(text).replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
    var pad = value.length % 4;
    if (pad === 2) value += "==";
    else if (pad === 3) value += "=";
    else if (pad === 1) throw new Error("Invalid Base64 length");
    var binary = atob(value);
    var out = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  }

  function parseRanges(text, max) {
    var value = String(text || "").trim();
    if (!value) return null;
    var seen = [];
    var parts = value.split(",");
    for (var i = 0; i < parts.length; i++) {
      var match = parts[i].trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
      if (!match) return null;
      var start = parseInt(match[1], 10);
      var end = parseInt(match[2] || match[1], 10);
      if (start < 1 || end < start || end > max) return null;
      for (var p = start; p <= end; p++) {
        if (seen.indexOf(p - 1) === -1) seen.push(p - 1);
      }
    }
    return seen.length ? seen : null;
  }

  function pdfFile(multiple) {
    var attrs = { type: "file", accept: "application/pdf,.pdf", class: "file" };
    if (multiple) attrs.multiple = true;
    return E("input", attrs);
  }

  function readFile(file, mode) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function () { reject(new Error("The file could not be read.")); };
      if (mode === "buffer") reader.readAsArrayBuffer(file);
      else if (mode === "dataurl") reader.readAsDataURL(file);
      else reader.readAsText(file);
    });
  }

  function isSecure() {
    return typeof window.isSecureContext === "boolean" ? window.isSecureContext : location.protocol === "https:";
  }

  function downloadName(base, ext) {
    return safeFileName(base, "quicktools") + "." + ext;
  }

  function today() {
    var now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  /* ------------------------------------------------------------------ *
   * Export
   * ------------------------------------------------------------------ */
  QT.E = E;
  QT.$q = $q;
  QT.$all = $all;
  QT.clear = clear;
  QT.on = on;
  QT.F = F;
  QT.row = row;
  QT.col = col;
  QT.btn = btn;
  QT.OUT = OUT;
  QT.M = M;
  QT.kv = kv;
  QT.stats = stats;
  QT.ck = ck;
  QT.radioGroup = radioGroup;
  QT.num = num;
  QT.round = round;
  QT.nf = nf;
  QT.mny = mny;
  QT.bytes = bytes;
  QT.debounce = debounce;
  QT.escapeHtml = escapeHtml;
  QT.slugify = slugify;
  QT.safeFileName = safeFileName;
  QT.copy = copy;
  QT.copyButton = copyButton;
  QT.toast = toast;
  QT.dl = dl;
  QT.downloadText = downloadText;
  QT.asset = asset;
  QT.rootPath = rootPath;
  QT.PDFL = PDFL;
  QT.QRL = QRL;
  QT.IMG = IMG;
  QT.canvasToBlob = canvasToBlob;
  QT.showImage = showImage;
  QT.drawToCanvas = drawToCanvas;
  QT.csvParse = csvParse;
  QT.csvOut = csvOut;
  QT.detectDelimiter = detectDelimiter;
  QT.normalizeHex = normalizeHex;
  QT.hexToRgb = hexToRgb;
  QT.rgbToHex = rgbToHex;
  QT.rgbToHsl = rgbToHsl;
  QT.hslToHex = hslToHex;
  QT.relativeLuminance = relativeLuminance;
  QT.contrastRatio = contrastRatio;
  QT.readableOn = readableOn;
  QT.bytesToBase64 = bytesToBase64;
  QT.base64ToBytes = base64ToBytes;
  QT.parseRanges = parseRanges;
  QT.pdfFile = pdfFile;
  QT.readFile = readFile;
  QT.isSecure = isSecure;
  QT.downloadName = downloadName;
  QT.today = today;
})();
