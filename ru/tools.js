/*!
 * QuickTools — core tools (the original set, rebuilt and extended).
 * Every tool runs locally in the browser.
 */
(function () {
  "use strict";

  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, num = QT.num, dl = QT.dl;
  var row = QT.row, stats = QT.stats, kv = QT.kv, ck = QT.ck, copy = QT.copy;
  var copyButton = QT.copyButton, nf = QT.nf, mny = QT.mny, bytes = QT.bytes;

  /* ------------------------------------------------------------------ *
   * Compress an image to a 50 KB target. Quality is reduced first, then
   * dimensions are stepped down until the target is met or best effort ends.
   * ------------------------------------------------------------------ */
  function renderImageTarget50KB(el) {
    var out = OUT();
    var preview = E("div", { class: "preview-wrap" });
    var download = E("div", { class: "tool-actions" });
    var image = null;
    var fileName = "";
    var originalSize = 0;
    var loader = QT.IMG({
      onload: function (img, file) {
        image = img;
        fileName = file.name;
        originalSize = file.size;
        M(out, QT.t("Loaded") + " " + img.naturalWidth + " × " + img.naturalHeight + " px · " + bytes(file.size), "ok");
      },
      onerror: function (message) { image = null; M(out, message, "er"); }
    });

    async function compress() {
      if (!image) { M(out, QT.t("Choose an image first."), "er"); return; }
      var targetBytes = 50000;
      var originalFile = loader.input.files && loader.input.files[0];
      if (originalFile && originalFile.size <= targetBytes) {
        M(out, QT.t("This image is already 50 KB or smaller. The original file is kept unchanged.") + " " + bytes(originalFile.size), "ok");
        download.textContent = "";
        preview.textContent = "";
        download.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () { dl(originalFile, originalFile.name); } }, QT.t("Download original image")));
        return;
      }
      M(out, QT.t("Finding the best image quality under 50 KB…"));
      download.textContent = "";
      preview.textContent = "";
      var best = null;
      var scale = Math.min(1, 2400 / Math.max(image.naturalWidth, image.naturalHeight));
      var canvas = document.createElement("canvas");
      var ctx = canvas.getContext("2d");
      if (!ctx) { M(out, QT.t("JPEG export is not supported by this browser."), "er"); return; }

      async function encode(currentScale, quality) {
        var w = Math.max(1, Math.round(image.naturalWidth * currentScale));
        var h = Math.max(1, Math.round(image.naturalHeight * currentScale));
        canvas.width = w;
        canvas.height = h;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(image, 0, 0, w, h);
        var blob = await QT.canvasToBlob(canvas, "image/jpeg", quality);
        return blob ? { blob: blob, width: w, height: h, quality: quality } : null;
      }

      try {
        for (var pass = 0; pass < 8; pass++) {
          var low = 0.28, high = 0.92, passBest = null;
          var lowest = await encode(scale, low);
          if (!lowest) throw new Error(QT.t("JPEG export is not supported by this browser."));
          if (lowest.blob.size <= targetBytes) passBest = lowest;

          for (var step = 0; step < 7; step++) {
            var mid = (low + high) / 2;
            var candidate = await encode(scale, mid);
            if (!candidate) break;
            if (candidate.blob.size <= targetBytes) {
              passBest = candidate;
              low = mid;
            } else {
              high = mid;
            }
          }

          if (passBest) { best = passBest; break; }
          if (!best || lowest.blob.size < best.blob.size) best = lowest;
          scale *= 0.82;
          if (scale < 0.12) break;
        }
        canvas.width = 1;
        canvas.height = 1;
        if (!best) throw new Error(QT.t("The image could not be compressed."));
        var reached = best.blob.size <= targetBytes;
        var reduction = Math.round((1 - best.blob.size / originalSize) * 100);
        var message = best.width + " × " + best.height + " px · " + bytes(best.blob.size) +
          " · " + reduction + "% " + QT.t("smaller than the original");
        M(out, (reached ? QT.t("50 KB target reached.") : QT.t("The image could not reach 50 KB. The smallest result is shown; try a smaller crop.")) + " " + message, reached ? "ok" : "er");
        var name = QT.downloadName(fileName.replace(/\.[^.]+$/, "") + "-50kb", "jpg");
        download.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () { dl(best.blob, name); } }, QT.t("Download JPG")));
        var url = URL.createObjectURL(best.blob);
        var resultImage = E("img", { class: "preview", alt: "Compressed image preview", src: url });
        resultImage.addEventListener("load", function () { URL.revokeObjectURL(url); });
        preview.appendChild(resultImage);
      } catch (err) {
        canvas.width = 1;
        canvas.height = 1;
        M(out, err && err.message ? err.message : QT.t("Image compression failed."), "er");
      }
    }

    el.appendChild(F(QT.t("Image file"), loader.input, QT.t("JPG, PNG, WebP, GIF or BMP · processed on this device.")));
    el.appendChild(E("div", { class: "result-block" },
      E("strong", {}, QT.t("Target size") + ": 50 KB"),
      E("p", { class: "hint" }, QT.t("The tool reduces JPG quality first, then resizes the image while keeping its proportions. Transparent areas become white in the JPG output. The target is 50,000 bytes."))
    ));
    el.appendChild(E("div", { class: "tool-actions" },
      E("button", { type: "button", class: "btn primary", onclick: compress }, QT.t("Compress image to 50 KB"))
    ));
    el.appendChild(out);
    el.appendChild(download);
    el.appendChild(preview);
  }

  function renderAvifToJpg(el) {
    var out = OUT();
    var preview = E("div", { class: "preview-wrap" });
    var download = E("div", { class: "tool-actions" });
    var image = null;
    var fileName = "";
    var loader = QT.IMG({
      accept: "image/avif,.avif",
      maxMB: 50,
      onload: function (img, file) {
        image = img;
        fileName = file.name;
        download.textContent = "";
        preview.textContent = "";
        M(out, QT.t("Loaded") + " " + img.naturalWidth + " × " + img.naturalHeight + " px · " + bytes(file.size), "ok");
      },
      onerror: function () {
        image = null;
        download.textContent = "";
        preview.textContent = "";
        M(out, QT.t("Your browser could not read this AVIF file. Try a modern browser with AVIF support."), "er");
      }
    });
    var quality = E("input", { type: "range", min: "10", max: "100", value: "88", class: "range", "aria-label": QT.t("Quality") });
    var qualityLabel = E("output", { class: "range-value" }, "88%");
    var background = E("input", { type: "color", value: "#ffffff", "aria-label": QT.t("Background for transparency") });

    function convert() {
      if (!image) { M(out, QT.t("Choose an image first."), "er"); return; }
      var canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      var ctx = canvas.getContext("2d");
      if (!ctx) { M(out, QT.t("Your browser could not create an image canvas."), "er"); return; }
      ctx.fillStyle = background.value;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(image, 0, 0);
      M(out, QT.t("Processing…"));
      QT.canvasToBlob(canvas, "image/jpeg", parseInt(quality.value, 10) / 100).then(function (blob) {
        if (!blob) { M(out, QT.t("JPEG export is not supported by this browser."), "er"); return; }
        var name = QT.downloadName(fileName.replace(/\.[^.]+$/, "") + "-jpg", "jpg");
        download.textContent = "";
        download.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () { dl(blob, name); } }, QT.t("Download JPG")));
        preview.textContent = "";
        var url = URL.createObjectURL(blob);
        var result = E("img", { class: "preview", alt: QT.t("Processed image preview"), src: url });
        result.addEventListener("load", function () { URL.revokeObjectURL(url); });
        preview.appendChild(result);
        M(out, QT.t("Ready:") + " " + image.naturalWidth + " × " + image.naturalHeight + " px · " + bytes(blob.size), "ok");
      }).catch(function (err) {
        M(out, QT.t("Processing failed:") + " " + err.message, "er");
      });
    }

    quality.addEventListener("input", function () { qualityLabel.textContent = quality.value + "%"; });
    el.appendChild(F(QT.t("Image file"), loader.input));
    el.appendChild(E("div", { class: "row two" },
      F(QT.t("Quality"), quality, qualityLabel),
      F(QT.t("Background for transparency"), background)
    ));
    el.appendChild(E("div", { class: "tool-actions" },
      E("button", { type: "button", class: "btn primary", onclick: convert }, QT.t("Convert to JPG"))
    ));
    el.appendChild(out);
    el.appendChild(download);
    el.appendChild(preview);
  }

  QT.add({
    id: "compress-image-to-50kb",
    name: "Compress Image to 50KB",
    cat: "image",
    icon: "🖼️",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "compress image to 50kb, image under 50kb, reduce image size to 50kb, jpg 50kb, photo compressor 50kb",
    desc: "Compress an image to 50 KB online for forms and websites. Resize and adjust JPG quality in your browser. Free, private and no upload or sign-up required.",
    intro: "Choose a JPG, PNG or WebP image and compress it toward a 50 KB limit. The tool first adjusts JPEG quality, then reduces image dimensions only when needed. It works in your browser without uploading the original image. Transparent areas are converted to a white background in the JPG output, and very detailed images may need a smaller crop to fit.",
    related: ["image-tool", "image-crop-rotate", "image-filters"],
    render: renderImageTarget50KB
  });

  /* ================================================================== *
   * 1. Word & character counter
   * ================================================================== */
  QT.add({
    id: "word-counter",
    name: "Word & Character Counter",
    cat: "text",
    icon: "🔤",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "word counter, character count, sentence counter, paragraph counter, reading time, letter count",
    desc: "Count words, characters, sentences and paragraphs, with reading time and keyword density.",
    intro: "Paste or type your text to see live word, character, sentence and paragraph counts. Reading time assumes about 200 words per minute and speaking time about 130 words per minute, the usual planning averages.",
    related: ["case-converter", "text-diff", "word-frequency"],
    render: function (el) {
      var input = E("textarea", {
        class: "area tall",
        placeholder: "Type or paste your text here…",
        "aria-label": "Text to analyse"
      });
      var grid = E("div", { class: "stats-grid" });
      var density = E("div", { class: "density" });
      var exclude = E("input", { type: "checkbox", class: "checkbox" });
      exclude.checked = true;
      var excludeLabel = E("label", { class: "check" }, exclude, E("span", {}, "Hide common English words in the keyword list"));
      var summary = "";

      var STOP = {};
      ("the a an and or but if in on at to of for with from by as is are was were be been being this that these those it its " +
        "i you he she we they my your our their not no so do does did have has had will would can could should than then there " +
        "here what which who whom when where why how all any both each few more most other some such only own same too very just")
        .split(" ").forEach(function (w) { STOP[w] = true; });

      function analyse(text) {
        var words = text.match(/[\p{L}\p{N}][\p{L}\p{N}'’\-]*/gu) || [];
        var compact = text.replace(/\s+/g, " ").trim();
        var sentences = compact ? compact.split(/(?<=[.!?…])\s+/).filter(function (s) { return /\S/.test(s); }) : [];
        var paragraphs = text.split(/\n\s*\n/).filter(function (p) { return p.trim(); });
        var lines = text ? text.split(/\r?\n/) : [];
        var lower = words.map(function (w) { return w.toLowerCase(); });
        var unique = {};
        lower.forEach(function (w) { unique[w] = (unique[w] || 0) + 1; });
        var totalLength = words.reduce(function (sum, w) { return sum + w.length; }, 0);
        return {
          words: words.length,
          chars: text.length,
          charsNoSpace: text.replace(/\s/g, "").length,
          sentences: sentences.length,
          paragraphs: paragraphs.length,
          lines: lines.length,
          unique: Object.keys(unique).length,
          avg: words.length ? totalLength / words.length : 0,
          longest: words.reduce(function (a, b) { return b.length > a.length ? b : a; }, ""),
          counts: unique,
          reading: words.length / 200,
          speaking: words.length / 130
        };
      }

      function minutes(value) {
        if (!value) return QT.quantity(0, "minute");
        if (value < 1) return QT.quantity(Math.max(1, Math.round(value * 60)), "second");
        var amount = value < 10 ? Math.round(value * 10) / 10 : Math.round(value);
        return QT.quantity(amount, "minute");
      }

      function renderDensity(result) {
        var entries = Object.keys(result.counts)
          .filter(function (w) { return !exclude.checked || !STOP[w]; })
          .map(function (w) { return [w, result.counts[w]]; })
          .sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0]); })
          .slice(0, 10);
        density.textContent = "";
        if (!entries.length) {
          density.appendChild(E("p", { class: "hint" }, "Keyword density appears here once you type something."));
          return;
        }
        var table = E("table", { class: "table" },
          E("thead", {}, E("tr", {}, E("th", {}, "Word"), E("th", {}, "Count"), E("th", {}, "Share"))),
          E("tbody", {}, entries.map(function (entry) {
            var share = result.words ? (entry[1] / result.words) * 100 : 0;
            return E("tr", {}, E("td", {}, entry[0]), E("td", {}, String(entry[1])), E("td", {}, nf(share, 1) + "%"));
          }))
        );
        density.appendChild(table);
      }

      function update() {
        var result = analyse(input.value);
        grid.textContent = "";
        grid.appendChild(stats([
          ["Words", nf(result.words)],
          ["Characters", nf(result.chars)],
          ["Without spaces", nf(result.charsNoSpace)],
          ["Sentences", nf(result.sentences)],
          ["Paragraphs", nf(result.paragraphs)],
          ["Unique words", nf(result.unique)],
          ["Reading time", minutes(result.reading)],
          ["Speaking time", minutes(result.speaking)]
        ]));
        renderDensity(result);
        summary = [
          "Words: " + result.words,
          "Characters: " + result.chars,
          "Characters without spaces: " + result.charsNoSpace,
          "Sentences: " + result.sentences,
          "Paragraphs: " + result.paragraphs,
          "Unique words: " + result.unique,
          "Average word length: " + nf(result.avg, 1) + " characters",
          "Reading time: " + minutes(result.reading),
          "Speaking time: " + minutes(result.speaking)
        ].join("\n");
      }

      input.addEventListener("input", QT.debounce(update, 80));
      exclude.addEventListener("change", update);

      el.appendChild(F("Your text", input));
      el.appendChild(grid);
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return summary; }, "Copy statistics"),
        E("button", { type: "button", class: "btn", onclick: function () {
          var text = input.value;
          if (!text) { M(density, QT.t("Enter some text first."), "er"); return; }
          dl(new Blob([text], { type: "text/plain;charset=utf-8" }), "word-counter-text.txt");
        } }, QT.t("Download .txt"))
      ));
      el.appendChild(E("h3", {}, "Keyword density"));
      el.appendChild(excludeLabel);
      el.appendChild(density);
      update();
    }
  });

  /* ================================================================== *
   * 2. Case converter
   * ================================================================== */
  QT.add({
    id: "case-converter",
    name: "Text Case Converter",
    cat: "text",
    icon: "Aa",
    added: "2026-11-30",
    updated: "2026-12-07",
    kw: "text case converter, case converter online, make text capitals, uppercase text, lowercase text, camelCase, snake_case, kebab-case",
    desc: "Convert text to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase and other built-in styles.",
    intro: "Paste text to convert it to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case and other built-in styles. Copy the result or download it as a .txt file; conversion runs in your browser.",
    related: ["word-counter", "text-cleaner", "slug-generator"],
    render: function (el) {
      var input = E("textarea", { class: "area", placeholder: "Type or paste your text…", "aria-label": "Text to convert" });
      var output = E("textarea", { class: "area", readonly: "", "aria-label": "Converted text" });

      function words(text) {
        return text
          .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
          .split(/[^\p{L}\p{N}]+/u)
          .filter(Boolean);
      }
      function capitalise(word) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
      var modes = {
        "UPPERCASE": function (s) { return s.toUpperCase(); },
        "lowercase": function (s) { return s.toLowerCase(); },
        "Title Case": function (s) {
          return s.replace(/(^|[\s\-–—/(])(\p{L})/gu, function (all, before, letter) {
            return before + letter.toUpperCase();
          });
        },
        "Sentence case": function (s) {
          return s.toLowerCase().replace(/(^\s*|[.!?…]\s+|\n\s*)(\p{L})/gu, function (all, before, letter) {
            return before + letter.toUpperCase();
          });
        },
        "camelCase": function (s) {
          return words(s).map(function (w, i) {
            var lower = w.toLowerCase();
            return i === 0 ? lower : capitalise(lower);
          }).join("");
        },
        "PascalCase": function (s) {
          return words(s).map(function (w) { return capitalise(w.toLowerCase()); }).join("");
        },
        "snake_case": function (s) {
          return words(s).map(function (w) { return w.toLowerCase(); }).join("_");
        },
        "kebab-case": function (s) {
          return words(s).map(function (w) { return w.toLowerCase(); }).join("-");
        },
        "CONSTANT_CASE": function (s) {
          return words(s).map(function (w) { return w.toUpperCase(); }).join("_");
        },
        "aLtErNaTiNg": function (s) {
          var letter = 0;
          return s.replace(/\p{L}/gu, function (ch) {
            var out = letter % 2 ? ch.toUpperCase() : ch.toLowerCase();
            letter += 1;
            return out;
          });
        },
        "Invert case": function (s) {
          return s.replace(/\p{L}/gu, function (ch) {
            return ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase();
          });
        }
      };

      var buttons = E("div", { class: "chips", role: "group", "aria-label": "Case styles" });
      var active = null;
      function apply(name) {
        output.value = modes[name](input.value);
        if (active) active.classList.remove("is-active");
        active = buttons.querySelector('[data-mode="' + name.replace(/"/g, "") + '"]');
        if (active) active.classList.add("is-active");
      }
      Object.keys(modes).forEach(function (name) {
        var b = E("button", {
          type: "button",
          class: "chip",
          "data-mode": name,
          onclick: function () { apply(name); }
        }, name);
        buttons.appendChild(b);
      });

      input.addEventListener("input", function () {
        if (active) apply(active.getAttribute("data-mode"));
      });

      el.appendChild(F("Input", input));
      el.appendChild(buttons);
      el.appendChild(F("Result", output));
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return output.value; }),
        E("button", {
          type: "button", class: "btn", onclick: function () {
            if (output.value) dl(new Blob([output.value], { type: "text/plain;charset=utf-8" }), "converted-text.txt");
          }
        }, "Download .txt")
      ));
      apply("UPPERCASE");
    }
  });

  /* ================================================================== *
   * 3. Text comparison
   * ================================================================== */
  QT.add({
    id: "text-diff",
    name: "Text Diff Checker – Compare Text Online",
    cat: "text",
    icon: "⇄",
    added: "2026-11-30",
    updated: "2026-12-03",
    kw: "text difference, text differences, text compare, compare two texts, compare text online, text diff checker, diff checker, line by line text comparison, find text changes",
    desc: "Compare two texts online with a line-by-line diff checker. Find additions, deletions and unchanged lines privately in your browser.",
    intro: "Paste an original version and an edited version to compare them line by line. Green rows show added text, red rows show removed text, and unchanged rows help you keep the context. Ignore letter case or extra spaces when those details do not matter, or show only changed lines. The comparison runs locally in your browser, so your text stays on your device.",
    related: ["word-counter", "find-replace", "text-cleaner"],
    render: function (el) {
      var original = E("textarea", { class: "area", placeholder: "Original text…", "aria-label": "Original text" });
      var changed = E("textarea", { class: "area", placeholder: "Changed text…", "aria-label": "Changed text" });
      var out = E("div", { class: "diff", "aria-live": "polite" });
      var summary = E("p", { class: "hint" });
      var ignoreCase = E("input", { type: "checkbox", class: "checkbox" });
      var ignoreSpace = E("input", { type: "checkbox", class: "checkbox" });
      var onlyChanges = E("input", { type: "checkbox", class: "checkbox" });
      var limit = 4e6;

      function normalise(line) {
        var value = line;
        if (ignoreSpace.checked) value = value.replace(/\s+/g, " ").trim();
        if (ignoreCase.checked) value = value.toLowerCase();
        return value;
      }

      function compare() {
        out.textContent = "";
        var a = original.value.split(/\r?\n/);
        var b = changed.value.split(/\r?\n/);
        if (a.length * b.length > limit) {
          M(out, "These texts are too long to compare. Use fewer than about 2,000 lines on each side.", "er");
          summary.textContent = "";
          return;
        }
        var x = a.map(normalise);
        var y = b.map(normalise);
        var n = x.length;
        var m = y.length;
        var table = [];
        for (var i = 0; i <= n; i++) table.push(new Uint32Array(m + 1));
        for (i = n - 1; i >= 0; i--) {
          for (var j = m - 1; j >= 0; j--) {
            table[i][j] = x[i] === y[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
          }
        }
        var added = 0, removed = 0, same = 0;
        var fragment = document.createDocumentFragment();
        function line(kind, sign, text, number) {
          if (onlyChanges.checked && kind === "same") return;
          fragment.appendChild(E("div", { class: "diff-row diff-" + kind },
            E("span", { class: "diff-n", "aria-hidden": "true" }, number == null ? "" : String(number)),
            E("span", { class: "diff-sign", "aria-hidden": "true" }, sign),
            E("span", { class: "diff-text" }, text === "" ? " " : text)
          ));
        }
        i = 0;
        j = 0;
        while (i < n && j < m) {
          if (x[i] === y[j]) {
            line("same", " ", a[i], i + 1);
            same += 1; i += 1; j += 1;
          } else if (table[i + 1][j] >= table[i][j + 1]) {
            line("del", "−", a[i], i + 1);
            removed += 1; i += 1;
          } else {
            line("add", "+", b[j], j + 1);
            added += 1; j += 1;
          }
        }
        while (i < n) { line("del", "−", a[i], i + 1); removed += 1; i += 1; }
        while (j < m) { line("add", "+", b[j], j + 1); added += 1; j += 1; }
        out.appendChild(fragment);
        summary.textContent = added + QT.t(" added · ") + removed + QT.t(" removed · ") + same + QT.t(" unchanged");
      }

      [original, changed, ignoreCase, ignoreSpace, onlyChanges].forEach(function (node) {
        node.addEventListener("input", QT.debounce(compare, 200));
        node.addEventListener("change", compare);
      });

      el.appendChild(E("div", { class: "grid-2" }, F("Original", original), F("Changed", changed)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, ignoreCase, E("span", {}, "Ignore letter case")),
        E("label", { class: "check" }, ignoreSpace, E("span", {}, "Ignore extra spaces")),
        E("label", { class: "check" }, onlyChanges, E("span", {}, "Show only changed lines"))
      ));
      el.appendChild(E("div", { class: "tool-actions" }, E("button", { type: "button", class: "btn primary", onclick: compare }, "Compare texts")));
      el.appendChild(summary);
      el.appendChild(out);
    }
  });

  /* ================================================================== *
   * 4. JSON formatter
   * ================================================================== */
  QT.add({
    id: "json-formatter",
    name: "JSON Formatter & Validator",
    cat: "dev",
    icon: "{ }",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "json formatter, json formatter online, online json formatter, json validator, json beautifier, json pretty print, pretty print json, json minify, sort json keys, free json formatter",
    desc: "Format and pretty-print JSON online, validate syntax, minify data and sort keys with clear error locations.",
    intro: "Paste JSON to check that it is valid, then beautify it, minify it or sort its keys alphabetically. Errors come from the browser's own parser and are translated into a line and column you can jump to.",
    related: ["base64", "csv-json-converter", "url-codec"],
    render: function (el) {
      var input = E("textarea", { class: "area code", placeholder: '{"name":"QuickTools","tools":60}', "aria-label": "JSON input", spellcheck: "false" });
      var out = OUT("code");
      var info = E("p", { class: "hint" });
      var indent = E("select", { "aria-label": "Indentation" },
        E("option", { value: "2" }, "2 spaces"),
        E("option", { value: "4" }, "4 spaces"),
        E("option", { value: "\t" }, "Tab")
      );

      function positionOf(text, message) {
        var match = message.match(/position\s+(\d+)/i);
        if (!match) return "";
        var pos = Math.min(parseInt(match[1], 10), text.length);
        var before = text.slice(0, pos).split("\n");
        return " (line " + before.length + ", column " + (before[before.length - 1].length + 1) + ")";
      }

      function parse() {
        try {
          return { value: JSON.parse(input.value), error: null };
        } catch (err) {
          return { value: null, error: err.message + positionOf(input.value, err.message) };
        }
      }

      function describe(value) {
        if (Array.isArray(value)) return "array with " + value.length + " item" + (value.length === 1 ? "" : "s");
        if (value && typeof value === "object") return "object with " + Object.keys(value).length + " key" + (Object.keys(value).length === 1 ? "" : "s");
        return typeof value;
      }

      function sortKeys(value) {
        if (Array.isArray(value)) return value.map(sortKeys);
        if (value && typeof value === "object") {
          var outObject = {};
          Object.keys(value).sort().forEach(function (key) { outObject[key] = sortKeys(value[key]); });
          return outObject;
        }
        return value;
      }

      function run(action) {
        if (!input.value.trim()) {
          M(out, "Paste some JSON first.", "er");
          info.textContent = "";
          return;
        }
        var result = parse();
        if (result.error) {
          M(out, "✖ " + result.error, "er");
          info.textContent = "";
          return;
        }
        var value = action === "sort" ? sortKeys(result.value) : result.value;
        var text = action === "minify" ? JSON.stringify(value) : JSON.stringify(value, null, indent.value === "\t" ? "\t" : parseInt(indent.value, 10));
        input.value = text;
        M(out, text, "ok");
        info.textContent = QT.t("Valid JSON · ") + describe(result.value) + QT.t(" · ") + bytes(new Blob([text]).size);
      }

      function validate() {
        if (!input.value.trim()) { M(out, "Paste some JSON first.", "er"); return; }
        var result = parse();
        if (result.error) M(out, "✖ " + result.error, "er");
        else M(out, "✔ Valid JSON · " + describe(result.value), "ok");
      }

      el.appendChild(F("JSON", input, "Nothing is uploaded — validation happens in this tab."));
      el.appendChild(row(F("Indentation", indent)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: function () { run("format"); } }, "Format"),
        E("button", { type: "button", class: "btn", onclick: function () { run("minify"); } }, "Minify"),
        E("button", { type: "button", class: "btn", onclick: function () { run("sort"); } }, "Sort keys"),
        E("button", { type: "button", class: "btn", onclick: validate }, "Validate"),
        copyButton(function () { return out.textContent; })
      ));
      el.appendChild(info);
      el.appendChild(out);
      validate();
    }
  });

  /* ================================================================== *
   * 5. Base64
   * ================================================================== */
  QT.add({
    id: "base64",
    name: "Base64 Encoder & Decoder",
    cat: "dev",
    icon: "64",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "base64 encode, base64 decode, base64url, utf-8",
    desc: "Encode text to Base64 or decode it back, with full Unicode and URL-safe support.",
    intro: "Base64 turns text or binary data into plain ASCII. This encoder works on UTF-8, so emoji, Arabic, Chinese and other non-Latin scripts survive a round trip, and the URL-safe variant replaces + and / so the result can go in a query string.",
    related: ["url-codec", "json-formatter", "image-to-base64"],
    render: function (el) {
      var input = E("textarea", { class: "area", placeholder: "Type text or paste Base64…", "aria-label": "Input" });
      var output = E("textarea", { class: "area code", readonly: "", "aria-label": "Result" });
      var mode = "encode";
      var urlSafe = E("input", { type: "checkbox", class: "checkbox" });
      var message = E("p", { class: "hint" });

      var buttons = E("div", { class: "segmented" });
      [["encode", "Text → Base64"], ["decode", "Base64 → Text"]].forEach(function (pair) {
        var b = E("button", { type: "button", class: "segment" + (pair[0] === mode ? " is-active" : ""), onclick: function () {
          mode = pair[0];
          Array.prototype.forEach.call(buttons.children, function (child) { child.classList.remove("is-active"); });
          b.classList.add("is-active");
          run();
        } }, pair[1]);
        buttons.appendChild(b);
      });

      function run() {
        var value = input.value;
        message.textContent = "";
        if (!value) { output.value = ""; return; }
        try {
          if (mode === "encode") {
            var encoded = QT.bytesToBase64(new TextEncoder().encode(value));
            if (urlSafe.checked) encoded = encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
            output.value = encoded;
            message.textContent = QT.t("Encoded ") + value.length + QT.t(" characters into ") + encoded.length + QT.t(" Base64 characters.");
          } else {
            var bytesArray = QT.base64ToBytes(value);
            output.value = new TextDecoder("utf-8", { fatal: true }).decode(bytesArray);
            message.textContent = QT.t("Decoded ") + bytesArray.length + QT.t(" bytes.");
          }
        } catch (err) {
          output.value = "";
          message.textContent = QT.t("That is not valid Base64 for this mode. Check for missing characters or padding.");
        }
      }

      input.addEventListener("input", QT.debounce(run, 120));
      urlSafe.addEventListener("change", run);

      el.appendChild(F("Input", input));
      el.appendChild(buttons);
      el.appendChild(E("label", { class: "check" }, urlSafe, E("span", {}, "URL-safe alphabet (− and _ instead of + and /)")));
      el.appendChild(F("Result", output));
      el.appendChild(message);
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return output.value; }),
        E("button", { type: "button", class: "btn", onclick: function () {
          input.value = output.value;
          output.value = "";
          mode = mode === "encode" ? "decode" : "encode";
          Array.prototype.forEach.call(buttons.children, function (child, i) {
            child.classList.toggle("is-active", (mode === "encode" && i === 0) || (mode === "decode" && i === 1));
          });
          run();
        } }, "Swap")
      ));
      run();
    }
  });

  /* ================================================================== *
   * 6. URL encoder / decoder
   * ================================================================== */
  QT.add({
    id: "url-codec",
    name: "URL Encoder & Decoder",
    cat: "dev",
    icon: "🔗",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "url encode, url decode, percent encoding, query string escape",
    desc: "Percent-encode or decode URLs, query strings and individual parameters.",
    intro: "Encodes special characters so text is safe inside a URL, or decodes it back. Use component mode for a single parameter and full URL mode when you want to keep :, /, ? and # meaningful.",
    related: ["base64", "url-parser", "json-formatter"],
    render: function (el) {
      var input = E("textarea", { class: "area", placeholder: "https://example.com/search?q=hello world", "aria-label": "Input" });
      var output = E("textarea", { class: "area code", readonly: "", "aria-label": "Result" });
      var full = E("input", { type: "checkbox", class: "checkbox" });
      var message = E("p", { class: "hint" });
      var last = "encode";

      function run(action) {
        last = action;
        message.textContent = "";
        try {
          if (action === "encode") {
            output.value = full.checked ? encodeURI(input.value) : encodeURIComponent(input.value);
            message.textContent = full.checked ? QT.t("Full URL mode keeps : / ? # & = intact.") : QT.t("Component mode escapes every reserved character.");
          } else {
            output.value = decodeURIComponent(input.value.replace(/\+/g, " "));
            message.textContent = QT.t("Decoded. A plus sign is treated as a space, as in form data.");
          }
        } catch (err) {
          output.value = "";
          message.textContent = QT.t("That text contains malformed percent-encoding (for example a lone % or an incomplete %XX).");
        }
      }

      input.addEventListener("input", QT.debounce(function () { if (output.value) run(last); }, 150));

      el.appendChild(F("Input", input));
      el.appendChild(E("label", { class: "check" }, full, E("span", {}, "Full URL mode (keep : / ? # & =)")));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: function () { run("encode"); } }, "Encode"),
        E("button", { type: "button", class: "btn", onclick: function () { run("decode"); } }, "Decode"),
        copyButton(function () { return output.value; }),
        E("button", { type: "button", class: "btn", onclick: function () {
          input.value = output.value;
          output.value = "";
          run(last === "encode" ? "decode" : "encode");
        } }, "Swap")
      ));
      el.appendChild(F("Result", output));
      el.appendChild(message);
    }
  });

  /* ================================================================== *
   * 7. Password generator
   * ================================================================== */
  QT.add({
    id: "password-generator",
    name: "Password Generator",
    cat: "life",
    icon: "🔐",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "password generator, strong password, random password, secure password",
    desc: "Generate strong random passwords locally with the browser's cryptographic random source.",
    intro: "Passwords are created on your device with crypto.getRandomValues and never sent anywhere. Every selected character class is guaranteed to appear, and the strength meter shows the entropy of the result in bits.",
    related: ["password-strength", "hash-generator", "uuid-generator"],
    render: function (el) {
      var length = E("input", { type: "range", min: "8", max: "128", value: "20", class: "range", "aria-label": "Password length" });
      var lengthLabel = E("output", { class: "range-value", for: length.id }, "20");
      var count = E("input", { type: "number", min: "1", max: "20", value: "3", class: "input small", "aria-label": "How many passwords" });
      var sets = {
        "Lowercase (a–z)": "abcdefghijklmnopqrstuvwxyz",
        "Uppercase (A–Z)": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        "Numbers (0–9)": "0123456789",
        "Symbols (!@#$…)": "!@#$%^&*()-_=+[]{};:,.?/~"
      };
      var boxes = {};
      var list = E("div", { class: "password-list" });
      var meter = E("div", { class: "meter" });
      var meterText = E("p", { class: "hint" });
      var ambiguous = E("input", { type: "checkbox", class: "checkbox" });

      Object.keys(sets).forEach(function (label, index) {
        var box = E("input", { type: "checkbox", class: "checkbox" });
        box.checked = index < 3 || index === 3;
        boxes[label] = box;
      });

      function randomInt(max) {
        var buffer = new Uint32Array(1);
        var limit = Math.floor(4294967296 / max) * max;
        var value;
        do {
          crypto.getRandomValues(buffer);
          value = buffer[0];
        } while (value >= limit);
        return value % max;
      }

      function generate() {
        var selected = Object.keys(sets).filter(function (label) { return boxes[label].checked; });
        list.textContent = "";
        meter.textContent = "";
        if (!selected.length) {
          meterText.textContent = QT.t("Select at least one character type.");
          return;
        }
        var pools = selected.map(function (label) {
          var pool = sets[label];
          if (ambiguous.checked) pool = pool.replace(/[Il1O0o]/g, "");
          return pool;
        }).filter(Boolean);
        if (!pools.length) {
          meterText.textContent = QT.t("Select at least one character type.");
          return;
        }
        var all = pools.join("");
        var size = Math.max(8, Math.min(128, parseInt(length.value, 10) || 20));
        var howMany = Math.max(1, Math.min(20, parseInt(count.value, 10) || 1));
        var bits = Math.round(size * Math.log2(all.length));

        for (var n = 0; n < howMany; n++) {
          var chars = pools.map(function (pool) { return pool[randomInt(pool.length)]; });
          while (chars.length < size) chars.push(all[randomInt(all.length)]);
          for (var i = chars.length - 1; i > 0; i--) {
            var j = randomInt(i + 1);
            var tmp = chars[i]; chars[i] = chars[j]; chars[j] = tmp;
          }
          var value = chars.join("");
          var item = E("div", { class: "password-item" },
            E("code", { class: "password" }, value),
            E("button", { type: "button", class: "btn small", onclick: function () { copy(this.parentNode.querySelector("code").textContent); } }, "Copy")
          );
          list.appendChild(item);
        }

        var label = bits < 50 ? "Weak" : bits < 80 ? "Fair" : bits < 112 ? "Strong" : "Very strong";
        var tone = bits < 50 ? "bad" : bits < 80 ? "warn" : "good";
        meter.appendChild(E("span", { class: "meter-bar " + tone, style: "width:" + Math.min(100, (bits / 128) * 100) + "%" }));
        meterText.textContent = QT.t("About ") + bits + QT.t(" bits of entropy · ") + label + QT.t(" · ") + all.length + QT.t(" possible characters per position.");
      }

      length.addEventListener("input", function () {
        lengthLabel.textContent = length.value;
        generate();
      });
      count.addEventListener("change", generate);
      ambiguous.addEventListener("change", generate);
      Object.keys(boxes).forEach(function (label) { boxes[label].addEventListener("change", generate); });

      el.appendChild(E("div", { class: "field" },
        E("div", { class: "field-head" }, E("span", { class: "field-label" }, "Length"), lengthLabel),
        length
      ));
      el.appendChild(E("div", { class: "check-grid" }, Object.keys(boxes).map(function (label) {
        return E("label", { class: "check" }, boxes[label], E("span", {}, label));
      })));
      el.appendChild(E("label", { class: "check" }, ambiguous, E("span", {}, "Exclude look-alike characters (I, l, 1, O, 0, o)")));
      el.appendChild(row(F("How many passwords", count)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: generate }, "Generate new passwords"),
        copyButton(function () {
          return Array.prototype.map.call(list.querySelectorAll("code"), function (c) { return c.textContent; }).join("\n");
        }, "Copy all")
      ));
      el.appendChild(meter);
      el.appendChild(meterText);
      el.appendChild(list);
      generate();
    }
  });

  /* ================================================================== *
   * 8. Percentage calculator
   * ================================================================== */
  QT.add({
    id: "percentage-calculator",
    name: "Percentage Calculator",
    cat: "calc",
    icon: "%",
    added: "2026-11-30",
    updated: "2026-12-07",
    kw: "percentage calculator, online percentage calculator, percent of a number, percent change, increase decrease",
    desc: "Find a percentage of a number, what percent one number is of another, and percent change.",
    intro: "Solve four common percentage problems: find a percent of a number, compare two values, calculate percent change, or increase or decrease a value by a percentage. Results update as you type, with the formula shown for each calculation.",
    related: ["discount-calculator", "sales-tax-calculator", "statistics-calculator"],
    render: function (el) {
      var grid = E("div", { class: "calc-grid" });

      function card(title, aLabel, bLabel, formula, compute) {
        var a = E("input", { type: "number", step: "any", inputmode: "decimal", placeholder: "0" });
        var b = E("input", { type: "number", step: "any", inputmode: "decimal", placeholder: "0" });
        var result = E("p", { class: "result", "aria-live": "polite" }, "—");
        function update() {
          var x = num(a.value), y = num(b.value);
          if (x === null || y === null) { result.textContent = QT.t("Enter both numbers"); result.className = "result muted"; return; }
          var output = compute(x, y);
          result.textContent = output;
          result.className = "result";
        }
        a.addEventListener("input", update);
        b.addEventListener("input", update);
        var box = E("div", { class: "calc-card" },
          E("h3", {}, title),
          E("div", { class: "row" }, F(aLabel, a), F(bLabel, b)),
          result,
          E("p", { class: "formula" }, formula)
        );
        grid.appendChild(box);
      }

      card("What is A% of B?", "A — percent", "B — number", "A ÷ 100 × B", function (a, b) {
        return QT.nf(a / 100 * b, 6);
      });
      card("A is what percent of B?", "A — part", "B — whole", "A ÷ B × 100", function (a, b) {
        if (b === 0) return "B cannot be zero";
        return QT.nf(a / b * 100, 4) + "%";
      });
      card("Percentage change from A to B", "A — old value", "B — new value", "(B − A) ÷ |A| × 100", function (a, b) {
        if (a === 0) return "A cannot be zero";
        var change = (b - a) / Math.abs(a) * 100;
        return (change >= 0 ? "+" : "") + QT.nf(change, 4) + "%";
      });
      card("Increase or decrease A by B%", "A — number", "B — percent (negative to decrease)", "A × (1 + B ÷ 100)", function (a, b) {
        return QT.nf(a * (1 + b / 100), 6);
      });

      el.appendChild(grid);
    }
  });

  /* ================================================================== *
   * 9. Age calculator
   * ================================================================== */
  QT.add({
    id: "age-calculator",
    name: "Age Calculator",
    cat: "time",
    icon: "🎂",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "age calculator, birthday calculator, exact age, days old, next birthday",
    desc: "Calculate exact age in years, months and days, plus total days and the next birthday.",
    intro: "Enter a date of birth to see the exact age on any date, the total number of days lived, the weekday you were born on and how long until the next birthday. Dates are handled in UTC so daylight saving never shifts the result.",
    related: ["date-calculator", "days-until", "time-zone-converter"],
    render: function (el) {
      var birth = E("input", { type: "date", "aria-label": "Date of birth" });
      var asOf = E("input", { type: "date", "aria-label": "Calculate age on" });
      asOf.value = QT.today();
      var out = E("div", { class: "age-result", "aria-live": "polite" });

      function parseDate(value) {
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
        if (!m) return null;
        var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
        if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
        return d;
      }
      function daysInMonth(year, month) {
        return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
      }
      function format(d) {
        return QT.formatDate(d, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      }

      function calculate() {
        out.textContent = "";
        var b = parseDate(birth.value);
        var n = parseDate(asOf.value);
        if (!b || !n) {
          out.appendChild(E("p", { class: "hint" }, "Choose a date of birth and the date to measure against."));
          return;
        }
        if (b > n) {
          out.appendChild(E("p", { class: "msg er" }, "The date of birth is after the measurement date."));
          return;
        }
        var years = n.getUTCFullYear() - b.getUTCFullYear();
        var months = n.getUTCMonth() - b.getUTCMonth();
        var days = n.getUTCDate() - b.getUTCDate();
        if (days < 0) {
          months -= 1;
          days += daysInMonth(n.getUTCFullYear(), n.getUTCMonth() - 1);
        }
        if (months < 0) {
          years -= 1;
          months += 12;
        }
        var totalDays = Math.round((n - b) / 86400000);
        var next = Date.UTC(n.getUTCFullYear(), b.getUTCMonth(), Math.min(b.getUTCDate(), daysInMonth(n.getUTCFullYear(), b.getUTCMonth())));
        if (next <= n.getTime()) {
          next = Date.UTC(n.getUTCFullYear() + 1, b.getUTCMonth(), Math.min(b.getUTCDate(), daysInMonth(n.getUTCFullYear() + 1, b.getUTCMonth())));
        }
        var untilBirthday = Math.round((next - n.getTime()) / 86400000);

        out.appendChild(E("p", { class: "big-result" }, QT.quantity(years, "year") + ", " + QT.quantity(months, "month") + ", " + QT.quantity(days, "day")));
        out.appendChild(stats([
          ["Total days", nf(totalDays)],
          ["Total weeks", nf(Math.floor(totalDays / 7))],
          ["Total months", nf(years * 12 + months)],
          ["Total hours", nf(totalDays * 24)],
          ["Next birthday", untilBirthday === 0 ? QT.t("Today 🎉") : QT.futureQuantity(untilBirthday, "day")],
          ["Born on a", QT.formatDate(b, { weekday: "long", timeZone: "UTC" })]
        ]));
        out.appendChild(kv([
          ["Date of birth", format(b)],
          ["Measured on", format(n)],
          ["Next birthday", format(new Date(next))]
        ], "compact"));
      }

      birth.addEventListener("change", calculate);
      asOf.addEventListener("change", calculate);

      el.appendChild(row(F("Date of birth", birth), F("Calculate age on", asOf)));
      el.appendChild(out);
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: calculate }, "Calculate"),
        E("button", { type: "button", class: "btn", onclick: function () { asOf.value = QT.today(); calculate(); } }, "Use today")
      ));
      calculate();
    }
  });

  /* ================================================================== *
   * 10. Date calculator
   * ================================================================== */
  QT.add({
    id: "date-calculator",
    name: "Date Calculator",
    cat: "time",
    icon: "📅",
    added: "2026-11-30",
    updated: "2026-12-07",
    kw: "date calculator, online date calculator, days between dates, add days to a date",
    desc: "Find the days between two dates, or add and subtract years, months, weeks and days.",
    intro: "Compare two dates in calendar days, with an option to include both endpoints, or add and subtract years, months, weeks, and days. Results include the weekday and ISO date. For weekday counts that exclude weekends, use the Business Days Calculator.",
    related: ["age-calculator", "business-days", "days-until"],
    render: function (el) {
      var from = E("input", { type: "date" });
      var to = E("input", { type: "date" });
      var inclusive = E("input", { type: "checkbox", class: "checkbox" });
      var gap = E("div", { class: "result-block", "aria-live": "polite" });

      var start = E("input", { type: "date" });
      var years = E("input", { type: "number", value: "0", step: "1" });
      var months = E("input", { type: "number", value: "0", step: "1" });
      var weeks = E("input", { type: "number", value: "0", step: "1" });
      var days = E("input", { type: "number", value: "30", step: "1" });
      var moved = E("div", { class: "result-block", "aria-live": "polite" });

      function parse(value) {
        var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
        return m ? new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])) : null;
      }
      function long(d) {
        return QT.formatDate(d, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      }
      function iso(d) {
        return d.toISOString().slice(0, 10);
      }
      function addMonths(date, amount) {
        var result = new Date(date.getTime());
        var day = result.getUTCDate();
        result.setUTCDate(1);
        result.setUTCMonth(result.getUTCMonth() + amount);
        var max = new Date(Date.UTC(result.getUTCFullYear(), result.getUTCMonth() + 1, 0)).getUTCDate();
        result.setUTCDate(Math.min(day, max));
        return result;
      }

      function difference() {
        gap.textContent = "";
        var a = parse(from.value), b = parse(to.value);
        if (!a || !b) { gap.appendChild(E("p", { class: "hint" }, "Choose both dates.")); return; }
        var direction = b < a ? -1 : 1;
        var total = Math.round((b - a) / 86400000);
        var count = Math.abs(total) + (inclusive.checked ? 1 : 0);
        var early = direction > 0 ? a : b;
        var late = direction > 0 ? b : a;
        var y = late.getUTCFullYear() - early.getUTCFullYear();
        var m = late.getUTCMonth() - early.getUTCMonth();
        var d = late.getUTCDate() - early.getUTCDate();
        if (d < 0) { m -= 1; d += new Date(Date.UTC(late.getUTCFullYear(), late.getUTCMonth(), 0)).getUTCDate(); }
        if (m < 0) { y -= 1; m += 12; }
        gap.appendChild(E("p", { class: "big-result" }, nf(count) + (inclusive.checked ? " calendar days (inclusive)" : " days")));
        gap.appendChild(stats([
          ["Weeks", nf(Math.floor(Math.abs(total) / 7)) + " w " + (Math.abs(total) % 7) + " d"],
          ["Months", y + " y " + m + " m " + d + " d"],
          ["Hours", nf(Math.abs(total) * 24)],
          ["Direction", total === 0 ? "Same day" : direction > 0 ? "Later" : "Earlier"]
        ]));
      }

      function move() {
        moved.textContent = "";
        var s = parse(start.value);
        if (!s) { moved.appendChild(E("p", { class: "hint" }, "Choose a start date.")); return; }
        var y = parseInt(years.value, 10) || 0;
        var m = parseInt(months.value, 10) || 0;
        var w = parseInt(weeks.value, 10) || 0;
        var d = parseInt(days.value, 10) || 0;
        var result = addMonths(s, y * 12 + m);
        result.setUTCDate(result.getUTCDate() + w * 7 + d);
        moved.appendChild(E("p", { class: "big-result" }, long(result)));
        moved.appendChild(kv([["ISO date", iso(result)], ["Week number", String(weekNumber(result))]], "compact"));
      }

      function weekNumber(date) {
        var d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
        var day = d.getUTCDay() || 7;
        d.setUTCDate(d.getUTCDate() + 4 - day);
        var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
        return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
      }

      [from, to, inclusive].forEach(function (node) {
        node.addEventListener("change", difference);
        node.addEventListener("input", difference);
      });
      [start, years, months, weeks, days].forEach(function (node) {
        node.addEventListener("change", move);
        node.addEventListener("input", QT.debounce(move, 150));
      });

      el.appendChild(E("section", { class: "subtool" },
        E("h3", {}, "Days between two dates"),
        row(F("From", from), F("To", to)),
        E("label", { class: "check" }, inclusive, E("span", {}, "Include both the start and end day")),
        gap
      ));
      el.appendChild(E("section", { class: "subtool" },
        E("h3", {}, "Add or subtract time"),
        F("Start date", start),
        E("div", { class: "row four" },
          F("Years", years), F("Months", months), F("Weeks", weeks), F("Days", days)
        ),
        moved
      ));
      var today = new Date();
      start.value = iso(new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())));
      from.value = start.value;
      to.value = start.value;
      difference();
      move();
    }
  });

  /* ================================================================== *
   * 11. Unit converter
   * ================================================================== */
  QT.add({
    id: "unit-converter",
    name: "Unit Converter",
    cat: "conv",
    icon: "📏",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "unit converter, length converter, weight converter, temperature converter, data storage, pressure, energy",
    desc: "Convert length, mass, temperature, area, volume, speed, data, pressure and more.",
    intro: "Pick a category, enter a value and choose units. Conversions use exact standard definitions (for example 1 inch = 25.4 mm and 1 lb = 0.45359237 kg), and the full table shows the same value in every unit of the category.",
    related: ["percentage-calculator", "time-zone-converter", "color-converter"],
    render: function (el) {
      var UNITS = {
        Length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, "µm": 1e-6, mile: 1609.344, yard: 0.9144, foot: 0.3048, inch: 0.0254, "nautical mile": 1852 },
        Mass: { kg: 1, g: 0.001, mg: 1e-6, tonne: 1000, lb: 0.45359237, oz: 0.028349523125, stone: 6.35029318 },
        Temperature: { "°C": 1, "°F": 1, K: 1, "°R": 1 },
        Area: { "m²": 1, "km²": 1e6, "cm²": 1e-4, "mm²": 1e-6, hectare: 1e4, acre: 4046.8564224, "ft²": 0.09290304, "in²": 0.00064516, "yd²": 0.83612736, "mile²": 2589988.110336 },
        Volume: { L: 1, mL: 0.001, "m³": 1000, "cm³": 0.001, "gal (US)": 3.785411784, "qt (US)": 0.946352946, "pt (US)": 0.473176473, "cup (US)": 0.2365882365, "fl oz (US)": 0.0295735295625, "tbsp (US)": 0.01478676478125, "tsp (US)": 0.00492892159375, "gal (UK)": 4.54609 },
        Speed: { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, knot: 0.514444444, "ft/s": 0.3048 },
        Time: { second: 1, millisecond: 0.001, minute: 60, hour: 3600, day: 86400, week: 604800, month: 2629800, year: 31557600 },
        "Digital storage": { bit: 0.125, byte: 1, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12, KiB: 1024, MiB: 1048576, GiB: 1073741824, TiB: 1099511627776 },
        Pressure: { Pa: 1, kPa: 1000, MPa: 1e6, bar: 1e5, mbar: 100, atm: 101325, psi: 6894.757293168, torr: 133.322368421, mmHg: 133.322387415 },
        Energy: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, Wh: 3600, kWh: 3.6e6, BTU: 1055.05585262, eV: 1.602176634e-19, "ft·lb": 1.3558179483314 },
        Power: { W: 1, kW: 1000, MW: 1e6, hp: 745.6998715823, PS: 735.49875, "BTU/h": 0.2930710701722 },
        Angle: { degree: 1, radian: 57.29577951308232, gradian: 0.9, turn: 360, arcminute: 1 / 60, arcsecond: 1 / 3600 },
        Frequency: { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9, rpm: 1 / 60 },
        "Fuel economy": { "L/100 km": 1, "km/L": 1, "mpg (US)": 1, "mpg (UK)": 1 }
      };

      var category = E("select", { "aria-label": "Conversion category" });
      Object.keys(UNITS).forEach(function (name) { category.appendChild(E("option", { value: name }, name)); });
      var value = E("input", { type: "number", step: "any", value: "1", inputmode: "decimal", "aria-label": "Value" });
      var from = E("select", { "aria-label": "From unit" });
      var to = E("select", { "aria-label": "To unit" });
      var result = E("p", { class: "big-result", "aria-live": "polite" }, "—");
      var table = E("div", { class: "unit-table" });
      var message = E("p", { class: "hint" });

      function toCelsius(unit, v) {
        if (unit === "°C") return v;
        if (unit === "°F") return (v - 32) * 5 / 9;
        if (unit === "K") return v - 273.15;
        return (v - 491.67) * 5 / 9;
      }
      function fromCelsius(unit, v) {
        if (unit === "°C") return v;
        if (unit === "°F") return v * 9 / 5 + 32;
        if (unit === "K") return v + 273.15;
        return (v + 273.15) * 9 / 5;
      }
      function toKmPerL(unit, v) {
        if (unit === "L/100 km") return v === 0 ? Infinity : 100 / v;
        if (unit === "km/L") return v;
        if (unit === "mpg (US)") return v / 2.352145833;
        return v / 2.824809;
      }
      function fromKmPerL(unit, v) {
        if (unit === "L/100 km") return v === 0 ? Infinity : 100 / v;
        if (unit === "km/L") return v;
        if (unit === "mpg (US)") return v * 2.352145833;
        return v * 2.824809;
      }
      function format(n) {
        if (!isFinite(n)) return "—";
        if (n === 0) return "0";
        var abs = Math.abs(n);
        if (abs < 1e-6 || abs >= 1e12) return n.toExponential(6);
        return nf(Number(n.toPrecision(12)), 10);
      }
      function convert(cat, unitFrom, unitTo, v) {
        if (cat === "Temperature") return fromCelsius(unitTo, toCelsius(unitFrom, v));
        if (cat === "Fuel economy") return fromKmPerL(unitTo, toKmPerL(unitFrom, v));
        return v * UNITS[cat][unitFrom] / UNITS[cat][unitTo];
      }

      function fillUnits() {
        var names = Object.keys(UNITS[category.value]);
        [from, to].forEach(function (select, index) {
          select.textContent = "";
          names.forEach(function (name) { select.appendChild(E("option", { value: name }, name)); });
          select.selectedIndex = index === 0 ? 0 : Math.min(1, names.length - 1);
        });
      }

      function update() {
        var v = num(value.value);
        var cat = category.value;
        message.textContent = "";
        if (v === null) {
          result.textContent = QT.t("Enter a number");
          table.textContent = "";
          return;
        }
        if (cat === "Fuel economy" && from.value === "L/100 km" && v === 0) {
          result.textContent = QT.t("0 L/100 km means no fuel used");
          table.textContent = "";
          return;
        }
        var converted = convert(cat, from.value, to.value, v);
        result.textContent = format(v) + QT.t(" ") + from.value + QT.t(" = ") + format(converted) + QT.t(" ") + to.value;
        table.textContent = "";
        var rows = Object.keys(UNITS[cat]).map(function (unit) {
          return E("tr", {}, E("td", {}, unit), E("td", {}, format(convert(cat, from.value, unit, v))));
        });
        table.appendChild(E("table", { class: "table" },
          E("thead", {}, E("tr", {}, E("th", {}, "Unit"), E("th", {}, "Value"))),
          E("tbody", {}, rows)
        ));
      }

      category.addEventListener("change", function () { fillUnits(); update(); });
      [value, from, to].forEach(function (node) {
        node.addEventListener("input", update);
        node.addEventListener("change", update);
      });

      el.appendChild(row(F("Category", category)));
      el.appendChild(row(F("Value", value), F("From", from), F("To", to)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          var tmp = from.value; from.value = to.value; to.value = tmp; update();
        } }, "Swap units"),
        copyButton(function () { return result.textContent; }, "Copy result")
      ));
      el.appendChild(result);
      el.appendChild(message);
      el.appendChild(E("h3", {}, "All units"));
      el.appendChild(table);
      fillUnits();
      update();
    }
  });

  /* ================================================================== *
   * 12. Colour converter
   * ================================================================== */
  QT.add({
    id: "color-converter",
    name: "Color Picker & Converter",
    cat: "design",
    icon: "🎨",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "color converter, hex to rgb, rgb to hsl, colour picker, cmyk, hsv",
    desc: "Pick a colour and get HEX, RGB, HSL, HSV and CMYK values, plus tints, shades and contrast.",
    intro: "Choose a colour or type a HEX value to see it in every format a stylesheet might need. Tints and shades give you a ready-made scale, and the contrast readout tells you whether white or black text is more readable on top.",
    related: ["contrast-checker", "palette-generator", "gradient-generator"],
    render: function (el) {
      var picker = E("input", { type: "color", value: "#4f46e5", class: "color-input", "aria-label": "Pick a colour" });
      var hex = E("input", { value: "#4f46e5", class: "input code", maxlength: "7", "aria-label": "HEX value", spellcheck: "false" });
      var formats = E("div", { class: "format-list" });
      var scale = E("div", { class: "swatch-row" });
      var contrast = E("div", { class: "contrast-row" });
      var preview = E("div", { class: "color-preview", style: "background:#4f46e5" }, E("span", { class: "color-preview-text" }, "Sample text"));

      function rgbString(rgb) { return "rgb(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ")"; }
      function hslString(hsl) { return "hsl(" + hsl[0] + ", " + hsl[1] + "%, " + hsl[2] + "%)"; }
      function hsv(hexValue) {
        var rgb = QT.hexToRgb(hexValue);
        var r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255;
        var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
        var h = 0;
        if (d) {
          if (max === r) h = ((g - b) / d) % 6;
          else if (max === g) h = (b - r) / d + 2;
          else h = (r - g) / d + 4;
          h = (h * 60 + 360) % 360;
        }
        return [Math.round(h), Math.round((max ? d / max : 0) * 100), Math.round(max * 100)];
      }
      function cmyk(hexValue) {
        var rgb = QT.hexToRgb(hexValue);
        var r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255;
        var k = 1 - Math.max(r, g, b);
        if (k === 1) return [0, 0, 0, 100];
        return [
          Math.round((1 - r - k) / (1 - k) * 100),
          Math.round((1 - g - k) / (1 - k) * 100),
          Math.round((1 - b - k) / (1 - k) * 100),
          Math.round(k * 100)
        ];
      }

      function render(value) {
        var normal = QT.normalizeHex(value);
        if (!normal) {
          hex.classList.add("invalid");
          return;
        }
        hex.classList.remove("invalid");
        picker.value = normal;
        if (document.activeElement !== hex) hex.value = normal;
        var rgb = QT.hexToRgb(normal);
        var hsl = QT.rgbToHsl(rgb.r, rgb.g, rgb.b);
        var hsvValue = hsv(normal);
        var cmykValue = cmyk(normal);
        preview.style.background = normal;
        preview.style.color = QT.readableOn(normal);
        formats.textContent = "";
        [
          ["HEX", normal],
          ["RGB", rgbString(rgb)],
          ["HSL", hslString(hsl)],
          ["HSV", "hsv(" + hsvValue[0] + ", " + hsvValue[1] + "%, " + hsvValue[2] + "%)"],
          ["CMYK", "cmyk(" + cmykValue.join("%, ") + "%)"]
        ].forEach(function (pair) {
          formats.appendChild(E("div", { class: "format-row" },
            E("span", { class: "format-key" }, pair[0]),
            E("code", {}, pair[1]),
            copyButton(function () { return pair[1]; }, "Copy")
          ));
        });

        scale.textContent = "";
        [95, 85, 70, 55, 40, 25, 15].forEach(function (lightness) {
          var tint = QT.hslToHex(hsl[0], hsl[1], lightness);
          scale.appendChild(E("button", {
            type: "button",
            class: "swatch",
            style: "background:" + tint + ";color:" + QT.readableOn(tint),
            title: tint,
            onclick: function () { render(tint); }
          }, tint));
        });

        contrast.textContent = "";
        [["White text", "#ffffff"], ["Black text", "#000000"]].forEach(function (pair) {
          var ratio = QT.contrastRatio(normal, pair[1]);
          contrast.appendChild(E("div", { class: "contrast-item" },
            E("span", { class: "dot", style: "background:" + normal + ";border-color:" + pair[1] }),
            E("span", {}, pair[0] + ": " + nf(ratio, 2) + ":1 " + (ratio >= 4.5 ? "✓ AA" : ratio >= 3 ? "✓ AA large" : "✗ fails AA"))
          ));
        });
      }

      picker.addEventListener("input", function () { render(picker.value); });
      hex.addEventListener("input", function () { render(hex.value); });

      var actions = E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          render("#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0"));
        } }, "Random colour")
      );
      if (window.EyeDropper) {
        actions.appendChild(E("button", { type: "button", class: "btn", onclick: function () {
          new window.EyeDropper().open().then(function (result) { render(result.sRGBHex); }).catch(function () {});
        } }, "Pick from screen"));
      }

      el.appendChild(row(F("Colour picker", picker), F("HEX value", hex)));
      el.appendChild(actions);
      el.appendChild(preview);
      el.appendChild(formats);
      el.appendChild(E("h3", {}, "Tints and shades"));
      el.appendChild(scale);
      el.appendChild(E("h3", {}, "Contrast"));
      el.appendChild(contrast);
      render(hex.value);
    }
  });

  /* ================================================================== *
   * 13. Image compressor, resizer and converter
   * ================================================================== */
  QT.add({
    id: "image-tool",
    name: "Image Compressor, Resizer & Converter",
    cat: "image",
    icon: "🖼️",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "image compressor, resize image, convert image, jpg to webp, png to jpg, compress photo",
    desc: "Open AVIF, JPG, PNG and WebP images in your browser, then compress, resize or convert them without uploading files.",
    intro: "Open JPG, PNG, WebP, GIF, BMP or AVIF images (AVIF requires browser support), then resize, set a target file size or convert to JPG, PNG, WebP or AVIF. Processing stays in your browser and the original image is never uploaded.",
    related: ["compress-image-to-50kb", "avif-to-jpg", "image-crop-rotate", "image-filters", "image-watermark"],
    render: function (el) {
      var out = OUT();
      var preview = E("div", { class: "preview-wrap" });
      var image = null;
      var fileName = "";
      var originalSize = 0;
      var loader = QT.IMG({
        accept: "image/png,image/jpeg,image/webp,image/gif,image/bmp,image/avif,.avif",
        onload: function (img, file) {
          image = img;
          fileName = file.name;
          originalSize = file.size;
          M(out, QT.t("Loaded") + " " + img.naturalWidth + " × " + img.naturalHeight + " px · " + bytes(file.size), "ok");
          width.value = String(img.naturalWidth);
          height.value = String(img.naturalHeight);
        },
        onerror: function (message) { image = null; M(out, message, "er"); }
      });

      var width = E("input", { type: "number", min: "1", max: "16000", placeholder: QT.t("Auto"), "aria-label": QT.t("Maximum width") });
      var height = E("input", { type: "number", min: "1", max: "16000", placeholder: QT.t("Auto"), "aria-label": QT.t("Maximum height") });
      var format = E("select", { "aria-label": QT.t("Output format") },
        E("option", { value: "image/jpeg" }, QT.t("JPG — smallest photos")),
        E("option", { value: "image/webp" }, QT.t("WebP — small and sharp")),
        E("option", { value: "image/png" }, QT.t("PNG — lossless")),
        E("option", { value: "image/avif" }, QT.t("AVIF — smallest (if supported)"))
      );
      var quality = E("input", { type: "range", min: "10", max: "100", value: "80", class: "range", "aria-label": QT.t("Quality") });
      var qualityLabel = E("output", { class: "range-value" }, "80%");
      var target = E("input", { type: "number", min: "5", max: "20000", placeholder: QT.t("e.g. 200"), "aria-label": QT.t("Target size in kilobytes") });
      var background = E("input", { type: "color", value: "#ffffff", "aria-label": QT.t("Background colour for transparent images") });
      var download = E("div", { class: "tool-actions" });

      function process() {
        if (!image) { M(out, QT.t("Choose an image first."), "er"); return; }
        var maxW = parseInt(width.value, 10) || image.naturalWidth;
        var maxH = parseInt(height.value, 10) || image.naturalHeight;
        var scale = Math.min(1, maxW / image.naturalWidth, maxH / image.naturalHeight);
        var w = Math.max(1, Math.round(image.naturalWidth * scale));
        var h = Math.max(1, Math.round(image.naturalHeight * scale));
        if (w * h > 1e8) { M(out, QT.t("That output would be over 100 megapixels. Choose a smaller size."), "er"); return; }

        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        var ctx = canvas.getContext("2d");
        if (format.value === "image/jpeg" || format.value === "image/avif") {
          ctx.fillStyle = background.value;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(image, 0, 0, w, h);

        var targetKB = num(target.value);
        var qualityValue = parseInt(quality.value, 10) / 100;

        function encode(q) {
          return QT.canvasToBlob(canvas, format.value, q);
        }

        M(out, QT.t("Processing…"));
        encode(qualityValue).then(function (blob) {
          if (!blob) {
            M(out, QT.t("Your browser cannot write") + " " + format.value.split("/")[1].toUpperCase() + ". " + QT.t("Try JPG, WebP or PNG."), "er");
            return null;
          }
          if (!targetKB) return blob;
          // Binary search for the highest quality that still fits the target size.
          var low = 0.05, high = qualityValue, best = null;
          var steps = 0;
          function next() {
            if (steps++ >= 7 || high - low < 0.02) return Promise.resolve(best || blob);
            var mid = (low + high) / 2;
            return encode(mid).then(function (candidate) {
              if (!candidate) return best || blob;
              if (candidate.size / 1024 <= targetKB) { best = candidate; low = mid; }
              else high = mid;
              return next();
            });
          }
          return next();
        }).then(function (blob) {
          if (!blob) return;
          if (targetKB && blob.size / 1024 > targetKB * 1.02) {
            M(out, QT.t("The image is larger than the target size even at the lowest quality.") + " " + bytes(blob.size) + " > " + targetKB + " KB. " + QT.t("Try resizing it first."), "er");
          } else {
            M(out, QT.t("Ready:") + " " + w + " × " + h + " px · " + bytes(blob.size) +
              (originalSize ? " · " + Math.round((1 - blob.size / originalSize) * 100) + QT.t("% smaller than the original") : ""), "ok");
          }
          var ext = format.value.split("/")[1].replace("jpeg", "jpg");
          var name = QT.downloadName(fileName.replace(/\.[^.]+$/, "") + "-quicktools", ext);
          download.textContent = "";
          download.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () { dl(blob, name); } }, QT.t("Download") + " " + ext.toUpperCase()));
          preview.textContent = "";
          var url = URL.createObjectURL(blob);
          var img = E("img", { class: "preview", alt: QT.t("Processed image preview"), src: url });
          img.addEventListener("load", function () { URL.revokeObjectURL(url); });
          preview.appendChild(img);
        }).catch(function (err) {
          M(out, QT.t("Processing failed:") + " " + err.message, "er");
        });
      }

      quality.addEventListener("input", function () { qualityLabel.textContent = quality.value + QT.t("%"); });
      format.addEventListener("change", function () {
        var lossy = format.value !== "image/png";
        quality.disabled = !lossy;
        target.disabled = !lossy;
      });

      el.appendChild(F(QT.t("Image file"), loader.input, QT.t("PNG, JPG, WebP, GIF, BMP or AVIF · up to 50 MB · stays on your device")));
      el.appendChild(E("div", { class: "row four" },
        F(QT.t("Max width (px)"), width), F(QT.t("Max height (px)"), height), F(QT.t("Format"), format),
        E("div", { class: "field" }, E("div", { class: "field-head" }, E("span", { class: "field-label" }, QT.t("Quality")), qualityLabel), quality)
      ));
      el.appendChild(row(F(QT.t("Target size (KB, optional)"), target, QT.t("Leave empty to use the quality slider.")), F(QT.t("Background for transparency"), background)));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: process }, QT.t("Compress & convert")),
        E("button", { type: "button", class: "btn", onclick: function () {
          loader.reset(); image = null; preview.textContent = ""; download.textContent = ""; M(out, "");
        } }, QT.t("Reset"))
      ));
      el.appendChild(out);
      el.appendChild(download);
      el.appendChild(preview);
      format.dispatchEvent(new Event("change"));
    }
  });

  QT.add({
    id: "avif-to-jpg",
    name: "AVIF to JPG Converter",
    cat: "image",
    icon: "🖼️",
    added: "2026-12-03",
    updated: "2026-12-03",
    kw: "avif to jpg, convert avif to jpg, avif to jpeg, avif image converter, avif to jpg online",
    desc: "Convert AVIF to JPG online. Adjust quality and download privately in your browser.",
    intro: "Choose an AVIF image, preview its dimensions, adjust JPG quality and download a JPEG copy. Conversion happens locally in your browser. AVIF decoding requires a browser with AVIF support; transparent areas are filled with the selected background color (white by default).",
    related: ["image-tool", "heic-to-jpg", "compress-image-to-50kb"],
    render: renderAvifToJpg
  });
})();
