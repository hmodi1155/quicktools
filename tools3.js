/*!
 * QuickTools — new tools added in the 2026 upgrade.
 * Part 1: text and developer tools.
 */
(function () {
  "use strict";
  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, num = QT.num, nf = QT.nf;
  var row = QT.row, stats = QT.stats, copyButton = QT.copyButton, dl = QT.dl;

  /* ------------------------------------------------------------------ *
   * Lorem ipsum
   * ------------------------------------------------------------------ */
  var LOREM = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    "Nisi ut aliquip ex ea commodo consequat.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
    "Eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.",
    "Sunt in culpa qui officia deserunt mollit anim id est laborum.",
    "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
    "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
    "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
    "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam."
  ];

  QT.add({
    id: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    cat: "text",
    icon: "📄",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "lorem ipsum, placeholder text, dummy text, filler text, mockup copy",
    desc: "Generate lorem ipsum paragraphs, sentences or words for mockups and layouts.",
    intro: "Placeholder text lets you judge a layout before the real copy exists. Choose how many paragraphs, sentences or words you need, optionally wrap each paragraph in HTML tags, and copy the result straight into your design tool.",
    related: ["word-counter", "case-converter", "text-cleaner"],
    render: function (el) {
      var amount = E("input", { type: "number", min: "1", max: "50", value: "3", "aria-label": "Amount" });
      var unit = E("select", { "aria-label": "Unit" },
        E("option", { value: "paragraphs" }, "Paragraphs"),
        E("option", { value: "sentences" }, "Sentences"),
        E("option", { value: "words" }, "Words")
      );
      var html = E("input", { type: "checkbox", class: "checkbox" });
      var classic = E("input", { type: "checkbox", class: "checkbox" });
      classic.checked = true;
      var output = E("textarea", { class: "area tall", readonly: "", "aria-label": "Generated text" });

      function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
      function sentence() { return pick(LOREM); }

      function generate() {
        var count = Math.max(1, Math.min(50, parseInt(amount.value, 10) || 1));
        var result = [];
        if (unit.value === "words") {
          var pool = LOREM.join(" ").replace(/[.,]/g, "").split(" ");
          for (var i = 0; i < count; i++) result.push(pick(pool));
          output.value = result.join(" ");
          return;
        }
        if (unit.value === "sentences") {
          for (var s = 0; s < count; s++) result.push(sentence());
          output.value = result.join(" ");
          return;
        }
        for (var p = 0; p < count; p++) {
          var sentences = [];
          var length = 3 + Math.floor(Math.random() * 3);
          for (var n = 0; n < length; n++) sentences.push(sentence());
          var paragraph = sentences.join(" ");
          if (p === 0 && classic.checked) paragraph = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " + paragraph;
          result.push(html.checked ? "<p>" + paragraph + "</p>" : paragraph);
        }
        output.value = result.join(html.checked ? "\n" : "\n\n");
      }

      [amount, unit, html, classic].forEach(function (node) {
        node.addEventListener("input", generate);
        node.addEventListener("change", generate);
      });

      el.appendChild(row(F("How many", amount), F("Unit", unit)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, classic, E("span", {}, "Start with the classic “Lorem ipsum dolor sit amet”")),
        E("label", { class: "check" }, html, E("span", {}, "Wrap paragraphs in <p> tags"))
      ));
      el.appendChild(F("Generated text", output));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: generate }, "Generate"),
        copyButton(function () { return output.value; }),
        E("button", { type: "button", class: "btn", onclick: function () { if (output.value) QT.downloadText(output.value, "lorem-ipsum.txt"); } }, "Download .txt")
      ));
      generate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Slug generator
   * ------------------------------------------------------------------ */
  QT.add({
    id: "slug-generator",
    name: "URL Slug Generator",
    cat: "text",
    icon: "🔗",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "slug generator, url slug, seo url, permalink, clean url",
    desc: "Turn a title into a clean, readable URL slug for blogs, pages and products.",
    intro: "A good slug is short, lowercase and uses hyphens between words. This generator removes accents and punctuation, optionally drops common filler words, and can limit the length so the URL stays readable in search results.",
    related: ["case-converter", "url-codec", "word-counter"],
    render: function (el) {
      var input = E("input", { placeholder: "e.g. 10 Ways to Speed Up Your Website", "aria-label": "Title" });
      var output = E("input", { class: "input code", readonly: "", "aria-label": "Slug" });
      var separator = E("select", { "aria-label": "Separator" },
        E("option", { value: "-" }, "Hyphen ( - )"),
        E("option", { value: "_" }, "Underscore ( _ )")
      );
      var max = E("input", { type: "number", min: "0", max: "200", value: "0", "aria-label": "Maximum length" });
      var stop = E("input", { type: "checkbox", class: "checkbox" });
      var ascii = E("input", { type: "checkbox", class: "checkbox" });
      var STOP = ("a an the and or but for to of in on at by with from is are was were be this that these those it its as " +
        "how what why when where who which your you my our we i").split(" ");

      function make() {
        var value = input.value;
        if (ascii.checked) {
          value = value.normalize ? value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "") : value;
          value = value.replace(/[^\x00-\x7F]/g, " ");
        }
        var words = QT.slugify(value).split("-").filter(Boolean);
        if (stop.checked) {
          var filtered = words.filter(function (word) { return STOP.indexOf(word) === -1; });
          if (filtered.length) words = filtered;
        }
        var slug = words.join(separator.value);
        var limit = parseInt(max.value, 10) || 0;
        if (limit > 0 && slug.length > limit) {
          slug = slug.slice(0, limit);
          var cut = slug.lastIndexOf(separator.value);
          if (cut > 0) slug = slug.slice(0, cut);
        }
        output.value = slug;
      }

      [input, separator, max, stop, ascii].forEach(function (node) {
        node.addEventListener("input", make);
        node.addEventListener("change", make);
      });

      el.appendChild(F("Title or phrase", input));
      el.appendChild(row(F("Separator", separator), F("Maximum length (0 = no limit)", max)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, stop, E("span", {}, "Remove common filler words")),
        E("label", { class: "check" }, ascii, E("span", {}, "ASCII only (transliterate accents)"))
      ));
      el.appendChild(F("Slug", output));
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return output.value; }, "Copy slug"),
        E("button", { type: "button", class: "btn", onclick: make }, "Regenerate")
      ));
      make();
    }
  });

  /* ------------------------------------------------------------------ *
   * Find and replace
   * ------------------------------------------------------------------ */
  QT.add({
    id: "find-replace",
    name: "Find & Replace",
    cat: "text",
    icon: "🔍",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "find and replace, search replace text, regex replace, bulk replace",
    desc: "Find and replace text with optional regular expressions, case matching and whole words.",
    intro: "Paste your text, enter what to find and what to replace it with. Turn on regular expressions to use patterns and capture groups ($1, $2), or keep it literal for a simple bulk replacement. The match count updates as you type.",
    related: ["text-cleaner", "regex-tester", "line-tools"],
    render: function (el) {
      var text = E("textarea", { class: "area tall", placeholder: "Paste the text to edit…", "aria-label": "Source text" });
      var find = E("input", { placeholder: "Find…", "aria-label": "Find" });
      var replace = E("input", { placeholder: "Replace with…", "aria-label": "Replace with" });
      var regex = E("input", { type: "checkbox", class: "checkbox" });
      var caseSensitive = E("input", { type: "checkbox", class: "checkbox" });
      var whole = E("input", { type: "checkbox", class: "checkbox" });
      var output = E("textarea", { class: "area tall", readonly: "", "aria-label": "Result" });
      var info = E("p", { class: "hint" });

      function escapeRegex(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

      function build() {
        var source = regex.checked ? find.value : escapeRegex(find.value);
        if (whole.checked && !regex.checked) source = "\\b" + source + "\\b";
        var flags = "g" + (caseSensitive.checked ? "" : "i");
        try {
          return new RegExp(source, flags);
        } catch (err) {
          info.textContent = QT.t("Invalid regular expression: ") + err.message;
          info.className = "msg er";
          return null;
        }
      }

      function run() {
        if (!find.value) {
          output.value = text.value;
          info.textContent = QT.t("Enter something to find.");
          info.className = "hint";
          return;
        }
        var pattern = build();
        if (!pattern) return;
        var matches = text.value.match(pattern);
        var count = matches ? matches.length : 0;
        output.value = text.value.replace(pattern, replace.value);
        info.textContent = count + QT.t(" match") + (count === 1 ? "" : QT.t("es")) + QT.t(" replaced.");
        info.className = "hint";
      }

      [text, find, replace, regex, caseSensitive, whole].forEach(function (node) {
        node.addEventListener("input", QT.debounce(run, 150));
        node.addEventListener("change", run);
      });

      el.appendChild(F("Source text", text));
      el.appendChild(E("div", { class: "row" }, F("Find", find), F("Replace with", replace)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, regex, E("span", {}, "Regular expression")),
        E("label", { class: "check" }, caseSensitive, E("span", {}, "Match case")),
        E("label", { class: "check" }, whole, E("span", {}, "Whole words only"))
      ));
      el.appendChild(F("Result", output));
      el.appendChild(info);
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return output.value; }),
        E("button", { type: "button", class: "btn", onclick: function () { text.value = output.value; run(); } }, "Apply to source"),
        E("button", { type: "button", class: "btn", onclick: function () { if (output.value) QT.downloadText(output.value, "replaced.txt"); } }, "Download .txt")
      ));
      run();
    }
  });

  /* ------------------------------------------------------------------ *
   * Markdown preview
   * ------------------------------------------------------------------ */
  QT.add({
    id: "markdown-preview",
    name: "Markdown Preview",
    cat: "text",
    icon: "M↓",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "markdown preview, markdown editor, md to html, markdown converter",
    desc: "Write Markdown and see a live, sanitised HTML preview you can copy.",
    intro: "A small Markdown editor with a live preview. It supports headings, bold, italic, strikethrough, inline code, fenced code blocks, lists, blockquotes, horizontal rules and links. Raw HTML in the source is shown as text, never executed, so pasted content cannot inject scripts.",
    related: ["word-counter", "html-entities", "text-cleaner"],
    render: function (el) {
      var source = E("textarea", { class: "area tall code", spellcheck: "false", "aria-label": "Markdown source" });
      source.value = "# Hello, Markdown\n\nWrite **bold**, *italic* or `code`.\n\n- A list item\n- Another item\n\n> A quote\n\n[Link](https://example.com)";
      var preview = E("div", { class: "markdown-body" });
      var html = E("textarea", { class: "area code", readonly: "", "aria-label": "Generated HTML" });
      var showHtml = E("input", { type: "checkbox", class: "checkbox" });

      function inline(value) {
        var parts = value.split(/(`[^`]+`)/g);
        return parts.map(function (part) {
          if (/^`[^`]+`$/.test(part)) return "<code>" + part.slice(1, -1) + "</code>";
          var text = part;
          text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (all, label, url) {
            var safe = /^(https?:|mailto:|\/|#)/i.test(url) ? url : "#";
            return '<a href="' + safe.replace(/"/g, "&quot;") + '" rel="noopener noreferrer">' + label + "</a>";
          });
          text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
          text = text.replace(/__([^_]+)__/g, "<strong>$1</strong>");
          text = text.replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
          text = text.replace(/(^|[^_])_([^_\n]+)_/g, "$1<em>$2</em>");
          text = text.replace(/~~([^~]+)~~/g, "<del>$1</del>");
          return text;
        }).join("");
      }

      function parse(markdown) {
        var lines = markdown.replace(/\r\n/g, "\n").split("\n");
        var out = [];
        var i = 0;
        var inCode = false;
        var code = [];
        var listType = null;
        var paragraph = [];

        function flushParagraph() {
          if (paragraph.length) {
            out.push("<p>" + inline(paragraph.join(" ")) + "</p>");
            paragraph = [];
          }
        }
        function closeList() {
          if (listType) { out.push("</" + listType + ">"); listType = null; }
        }

        while (i < lines.length) {
          var line = lines[i];
          if (/^```/.test(line)) {
            if (inCode) {
              out.push("<pre><code>" + QT.escapeHtml(code.join("\n")) + "</code></pre>");
              code = [];
              inCode = false;
            } else {
              flushParagraph(); closeList();
              inCode = true;
            }
            i += 1;
            continue;
          }
          if (inCode) { code.push(line); i += 1; continue; }
          if (!line.trim()) { flushParagraph(); closeList(); i += 1; continue; }

          var heading = /^(#{1,6})\s+(.*)$/.exec(line);
          if (heading) {
            flushParagraph(); closeList();
            out.push("<h" + heading[1].length + ">" + inline(QT.escapeHtml(heading[2])) + "</h" + heading[1].length + ">");
            i += 1; continue;
          }
          if (/^(-{3,}|\*{3,}|_{3,})$/.test(line.trim())) {
            flushParagraph(); closeList(); out.push("<hr>"); i += 1; continue;
          }
          var quote = /^>\s?(.*)$/.exec(line);
          if (quote) {
            flushParagraph(); closeList();
            var quoted = [quote[1]];
            while (i + 1 < lines.length && /^>\s?/.test(lines[i + 1])) { i += 1; quoted.push(lines[i].replace(/^>\s?/, "")); }
            out.push("<blockquote><p>" + inline(QT.escapeHtml(quoted.join(" "))) + "</p></blockquote>");
            i += 1; continue;
          }
          var ordered = /^(\d+)[.)]\s+(.*)$/.exec(line);
          var bullet = /^[-*+]\s+(.*)$/.exec(line);
          if (ordered || bullet) {
            flushParagraph();
            var type = ordered ? "ol" : "ul";
            if (listType !== type) { closeList(); out.push("<" + type + ">"); listType = type; }
            out.push("<li>" + inline(QT.escapeHtml(ordered ? ordered[2] : bullet[1])) + "</li>");
            i += 1; continue;
          }
          closeList();
          paragraph.push(QT.escapeHtml(line.trim()));
          i += 1;
        }
        if (inCode && code.length) out.push("<pre><code>" + QT.escapeHtml(code.join("\n")) + "</code></pre>");
        flushParagraph(); closeList();
        return out.join("\n");
      }

      function render() {
        var generated = parse(source.value);
        preview.innerHTML = generated;
        html.value = generated;
        html.parentNode.hidden = !showHtml.checked;
      }

      source.addEventListener("input", QT.debounce(render, 150));
      showHtml.addEventListener("change", render);

      el.appendChild(E("div", { class: "split" },
        E("div", {}, F("Markdown", source)),
        E("div", {}, E("span", { class: "field-label" }, "Preview"), preview)
      ));
      el.appendChild(E("label", { class: "check" }, showHtml, E("span", {}, "Show generated HTML")));
      el.appendChild(F("HTML", html));
      el.appendChild(E("div", { class: "tool-actions" },
        copyButton(function () { return html.value; }, "Copy HTML"),
        copyButton(function () { return preview.textContent; }, "Copy plain text")
      ));
      render();
    }
  });

  /* ------------------------------------------------------------------ *
   * Word frequency
   * ------------------------------------------------------------------ */
  QT.add({
    id: "word-frequency",
    name: "Word Frequency Counter",
    cat: "text",
    icon: "📊",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "word frequency, keyword density, most used words, text analysis, seo keywords",
    desc: "Find the most used words and two-word phrases in a text, with counts and percentages.",
    intro: "Paste an article, a transcript or a page of copy to see which words and two-word phrases appear most often. Stop words can be hidden so the result highlights the terms that carry meaning, which is useful for editing and for checking keyword balance.",
    related: ["word-counter", "find-replace", "text-cleaner"],
    render: function (el) {
      var text = E("textarea", { class: "area tall", placeholder: "Paste text to analyse…", "aria-label": "Text" });
      var minLength = E("input", { type: "number", min: "1", max: "20", value: "3", "aria-label": "Minimum word length" });
      var top = E("input", { type: "number", min: "5", max: "100", value: "25", "aria-label": "How many results" });
      var hideStop = E("input", { type: "checkbox", class: "checkbox" });
      hideStop.checked = true;
      var phrases = E("input", { type: "checkbox", class: "checkbox" });
      var out = E("div", { class: "frequency" });
      var summary = E("p", { class: "hint" });
      var STOP = {};
      ("the a an and or but if in on at to of for with from by as is are was were be been being this that these those it its " +
        "i you he she we they my your our their not no so do does did have has had will would can could should than then there " +
        "here what which who whom when where why how all any both each few more most other some such only own same too very just")
        .split(" ").forEach(function (w) { STOP[w] = true; });

      function analyse() {
        var words = (text.value.match(/[\p{L}\p{N}][\p{L}\p{N}'’\-]*/gu) || []).map(function (w) { return w.toLowerCase(); });
        var min = parseInt(minLength.value, 10) || 1;
        var limit = parseInt(top.value, 10) || 25;
        var counts = {};
        var phraseCounts = {};
        var total = 0;
        words.forEach(function (word, index) {
          if (word.length < min) return;
          if (hideStop.checked && STOP[word]) return;
          counts[word] = (counts[word] || 0) + 1;
          total += 1;
          if (phrases.checked && index + 1 < words.length) {
            var next = words[index + 1];
            if (next.length >= min && !(hideStop.checked && (STOP[word] || STOP[next]))) {
              var key = word + " " + next;
              phraseCounts[key] = (phraseCounts[key] || 0) + 1;
            }
          }
        });
        function table(map, label) {
          var entries = Object.keys(map).map(function (key) { return [key, map[key]]; })
            .sort(function (a, b) { return b[1] - a[1] || a[0].localeCompare(b[0]); })
            .slice(0, limit);
          if (!entries.length) return E("p", { class: "hint" }, "No " + label + " found.");
          return E("div", { class: "table-wrap" },
            E("table", { class: "table" },
              E("thead", {}, E("tr", {}, E("th", {}, label), E("th", {}, "Count"), E("th", {}, "Share"))),
              E("tbody", {}, entries.map(function (entry) {
                return E("tr", {}, E("td", {}, entry[0]), E("td", {}, String(entry[1])), E("td", {}, nf(entry[1] / Math.max(1, total) * 100, 1) + "%"));
              }))
            )
          );
        }
        out.textContent = "";
        summary.textContent = nf(words.length) + QT.t(" words read · ") + nf(total) + QT.t(" counted") + (hideStop.checked ? QT.t(" after hiding common words") : "") + QT.t(".");
        out.appendChild(E("h3", {}, "Most frequent words"));
        out.appendChild(table(counts, "Word"));
        if (phrases.checked) {
          out.appendChild(E("h3", {}, "Most frequent two-word phrases"));
          out.appendChild(table(phraseCounts, "Phrase"));
        }
      }

      [text, minLength, top, hideStop, phrases].forEach(function (node) {
        node.addEventListener("input", QT.debounce(analyse, 200));
        node.addEventListener("change", analyse);
      });

      el.appendChild(F("Text", text));
      el.appendChild(row(F("Minimum word length", minLength), F("Results to show", top)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, hideStop, E("span", {}, "Hide common English words")),
        E("label", { class: "check" }, phrases, E("span", {}, "Include two-word phrases"))
      ));
      el.appendChild(summary);
      el.appendChild(out);
      analyse();
    }
  });

  /* ------------------------------------------------------------------ *
   * Regex tester
   * ------------------------------------------------------------------ */
  QT.add({
    id: "regex-tester",
    name: "Regex Tester",
    cat: "dev",
    icon: ".*",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "regex tester, regular expression tester, regex matches, capture groups, javascript regex",
    desc: "Test a JavaScript regular expression against your text, with highlighted matches and groups.",
    intro: "Type a pattern, choose flags and paste the text to test. Matches are highlighted in place and listed with their capture groups and offsets. Patterns run in your browser with JavaScript's own engine, so the result matches what your code will do.",
    related: ["find-replace", "json-formatter", "url-parser"],
    render: function (el) {
      var pattern = E("input", { class: "input code", placeholder: "e.g. (\\w+)@(\\w+\\.\\w+)", "aria-label": "Regular expression" });
      var flags = { g: true, i: false, m: false, s: false, u: false };
      var flagBoxes = {};
      var text = E("textarea", { class: "area", placeholder: "Test text…", "aria-label": "Test text" });
      var highlight = E("div", { class: "regex-highlight", "aria-live": "polite" });
      var results = E("div");
      var status = E("p", { class: "hint" });

      var flagRow = E("div", { class: "check-row" });
      Object.keys(flags).forEach(function (flag) {
        var box = E("input", { type: "checkbox", class: "checkbox" });
        box.checked = flags[flag];
        flagBoxes[flag] = box;
        flagRow.appendChild(E("label", { class: "check" }, box, E("span", { class: "mono" }, flag)));
      });

      function run() {
        results.textContent = "";
        highlight.textContent = "";
        status.className = "hint";
        if (!pattern.value) { status.textContent = QT.t("Enter a pattern to begin."); return; }
        var activeFlags = Object.keys(flags).filter(function (f) { return flagBoxes[f].checked; }).join("");
        if (activeFlags.indexOf("g") === -1) activeFlags += "g";
        var regex;
        try {
          regex = new RegExp(pattern.value, activeFlags);
        } catch (err) {
          status.className = "msg er";
          status.textContent = QT.t("Invalid pattern: ") + err.message;
          return;
        }
        var source = text.value;
        var matches = [];
        var match;
        var guard = 0;
        while ((match = regex.exec(source)) !== null && guard++ < 2000) {
          matches.push(match);
          if (match[0] === "") regex.lastIndex += 1;
        }
        status.textContent = matches.length + QT.t(" match") + (matches.length === 1 ? "" : QT.t("es")) + (guard >= 2000 ? QT.t(" (stopped at 2,000)") : "");

        var cursor = 0;
        matches.forEach(function (item) {
          if (item.index > cursor) highlight.appendChild(document.createTextNode(source.slice(cursor, item.index)));
          highlight.appendChild(E("mark", {}, item[0] || "(empty)"));
          cursor = item.index + item[0].length;
        });
        if (cursor < source.length) highlight.appendChild(document.createTextNode(source.slice(cursor)));
        if (!source) highlight.textContent = QT.t("The test text will appear here.");

        if (matches.length) {
          var table = E("table", { class: "table" },
            E("thead", {}, E("tr", {}, E("th", {}, "#"), E("th", {}, "Match"), E("th", {}, "Index"), E("th", {}, "Groups"))),
            E("tbody", {}, matches.slice(0, 200).map(function (item, index) {
              var groups = item.slice(1).map(function (group, groupIndex) {
                return "$" + (groupIndex + 1) + " = " + (group === undefined ? "undefined" : JSON.stringify(group));
              }).join(", ");
              return E("tr", {},
                E("td", {}, String(index + 1)),
                E("td", {}, E("code", {}, item[0] || "(empty)")),
                E("td", {}, String(item.index)),
                E("td", {}, groups || "—")
              );
            }))
          );
          results.appendChild(table);
        }
      }

      pattern.addEventListener("input", QT.debounce(run, 150));
      text.addEventListener("input", QT.debounce(run, 150));
      Object.keys(flagBoxes).forEach(function (flag) { flagBoxes[flag].addEventListener("change", run); });

      el.appendChild(F("Pattern", pattern));
      el.appendChild(flagRow);
      el.appendChild(F("Test text", text));
      el.appendChild(status);
      el.appendChild(E("h3", {}, "Highlighted text"));
      el.appendChild(highlight);
      el.appendChild(E("h3", {}, "Matches"));
      el.appendChild(results);
      run();
    }
  });

  /* ------------------------------------------------------------------ *
   * JWT decoder
   * ------------------------------------------------------------------ */
  QT.add({
    id: "jwt-decoder",
    name: "JWT Decoder",
    cat: "dev",
    icon: "🔑",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "jwt decoder, json web token, decode jwt, jwt payload, claims",
    desc: "Decode a JSON Web Token's header and payload, and check its expiry time.",
    intro: "Paste a JWT to read its header and claims. Decoding is not verification: this tool does not check the signature and cannot tell you whether a token is genuine. It runs entirely in your browser, but avoid pasting production tokens into any website, including this one.",
    related: ["base64", "hash-generator", "json-formatter"],
    render: function (el) {
      var input = E("textarea", { class: "area code", placeholder: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9…", "aria-label": "JWT" });
      var out = E("div");
      var status = E("p", { class: "hint" });

      function decodePart(part) {
        var bytes = QT.base64ToBytes(part);
        return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
      }

      function pretty(value) {
        return JSON.stringify(value, null, 2);
      }

      function render() {
        out.textContent = "";
        status.className = "hint";
        var token = input.value.trim().replace(/^Bearer\s+/i, "");
        if (!token) { status.textContent = QT.t("Paste a token to decode it."); return; }
        var parts = token.split(".");
        if (parts.length === 5) {
          status.className = "msg er";
          status.textContent = QT.t("This looks like an encrypted JWT (JWE), which this decoder cannot read.");
          return;
        }
        if (parts.length !== 3) {
          status.className = "msg er";
          status.textContent = QT.t("A JWT must have three parts separated by dots (header.payload.signature).");
          return;
        }
        try {
          var header = decodePart(parts[0]);
          var payload = decodePart(parts[1]);
          out.appendChild(E("h3", {}, "Header"));
          out.appendChild(E("pre", { class: "code-block" }, pretty(header)));
          out.appendChild(E("h3", {}, "Payload"));
          out.appendChild(E("pre", { class: "code-block" }, pretty(payload)));

          var claims = [];
          ["iss", "sub", "aud", "exp", "nbf", "iat", "jti"].forEach(function (key) {
            if (payload[key] === undefined) return;
            var value = payload[key];
            if ((key === "exp" || key === "nbf" || key === "iat") && typeof value === "number") {
              var date = new Date(value * 1000);
              claims.push([key, value + " · " + date.toISOString() + (key === "exp" && date < new Date() ? " (expired)" : "")]);
            } else {
              claims.push([key, typeof value === "object" ? JSON.stringify(value) : String(value)]);
            }
          });
          if (claims.length) {
            out.appendChild(E("h3", {}, "Registered claims"));
            out.appendChild(QT.kv(claims, "compact"));
          }
          out.appendChild(E("p", { class: "msg warn" }, "Signature not verified. Decoding only proves the token is readable, not that it is authentic."));
          status.textContent = QT.t("Decoded locally. The signature is ") + (parts[2] ? QT.t("present") : QT.t("missing")) + QT.t(".");
        } catch (err) {
          status.className = "msg er";
          status.textContent = QT.t("This is not a readable JWT. Header and payload must be Base64URL-encoded JSON.");
        }
      }

      input.addEventListener("input", QT.debounce(render, 200));
      el.appendChild(F("Token", input));
      el.appendChild(status);
      el.appendChild(out);
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () { input.value = ""; render(); } }, "Clear")
      ));
      render();
    }
  });

  /* ------------------------------------------------------------------ *
   * HTML entities
   * ------------------------------------------------------------------ */
  QT.add({
    id: "html-entities",
    name: "HTML Entity Encoder & Decoder",
    cat: "dev",
    icon: "‹›",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "html entities, escape html, encode html, decode entities, special characters",
    desc: "Escape text for HTML or turn entities such as &amp; and &#169; back into characters.",
    intro: "Escaping makes text safe to place in HTML: angle brackets and ampersands become entities instead of being read as markup. Decoding does the reverse, turning named and numeric entities back into the characters they represent.",
    related: ["url-codec", "markdown-preview", "base64"],
    render: function (el) {
      var input = E("textarea", { class: "area", placeholder: "Type or paste text…", "aria-label": "Input" });
      var output = E("textarea", { class: "area code", readonly: "", "aria-label": "Result" });
      var all = E("input", { type: "checkbox", class: "checkbox" });
      var status = E("p", { class: "hint" });

      var NAMED = {
        amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", copy: "©", reg: "®", trade: "™",
        hellip: "…", mdash: "—", ndash: "–", laquo: "«", raquo: "»", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”",
        euro: "€", pound: "£", yen: "¥", cent: "¢", deg: "°", plusmn: "±", times: "×", divide: "÷",
        frac12: "½", frac14: "¼", frac34: "¾", sup2: "²", sup3: "³", micro: "µ", para: "¶", sect: "§",
        middot: "·", bull: "•", dagger: "†", larr: "←", rarr: "→", uarr: "↑", darr: "↓", harr: "↔",
        hearts: "♥", check: "✓", star: "☆", infin: "∞", ne: "≠", le: "≤", ge: "≥", minus: "−"
      };

      function encode() {
        var value = input.value;
        value = value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
        if (all.checked) {
          value = value.replace(/[^\x00-\x7F]/g, function (ch) {
            return "&#" + ch.codePointAt(0) + ";";
          });
        }
        output.value = value;
        status.textContent = QT.t("Encoded ") + input.value.length + QT.t(" characters.");
      }

      function decode() {
        var value = input.value;
        value = value.replace(/&#x([0-9a-f]+);/gi, function (all, hex) {
          var code = parseInt(hex, 16);
          return code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : all;
        });
        value = value.replace(/&#(\d+);/g, function (all, dec) {
          var code = parseInt(dec, 10);
          return code >= 0 && code <= 0x10ffff ? String.fromCodePoint(code) : all;
        });
        value = value.replace(/&([a-z][a-z0-9]+);/gi, function (all, name) {
          return Object.prototype.hasOwnProperty.call(NAMED, name) ? NAMED[name] : all;
        });
        output.value = value;
        status.textContent = QT.t("Decoded entities into text.");
      }

      el.appendChild(F("Input", input));
      el.appendChild(E("label", { class: "check" }, all, E("span", {}, "Also encode every non-ASCII character as a numeric entity")));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: encode }, "Encode"),
        E("button", { type: "button", class: "btn", onclick: decode }, "Decode"),
        copyButton(function () { return output.value; })
      ));
      el.appendChild(F("Result", output));
      el.appendChild(status);
    }
  });

  /* ------------------------------------------------------------------ *
   * Timestamp converter
   * ------------------------------------------------------------------ */
  QT.add({
    id: "timestamp-converter",
    name: "Unix Timestamp Converter",
    cat: "dev",
    icon: "⏳",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "unix timestamp, epoch converter, timestamp to date, date to timestamp, iso 8601",
    desc: "Convert Unix timestamps to dates and back, in UTC and your local time zone.",
    intro: "Paste a Unix timestamp in seconds or milliseconds, or an ISO date, and read the equivalent in every common format. Timestamps are interpreted in your browser's time zone for the local rows and in UTC for the ISO row.",
    related: ["time-zone-converter", "date-calculator", "jwt-decoder"],
    render: function (el) {
      var input = E("input", { class: "input code", placeholder: "1700000000 or 2026-11-30T12:00:00Z", "aria-label": "Timestamp or date" });
      var out = E("div", { class: "result-block" });
      var status = E("p", { class: "hint" });

      function parseInput(value) {
        var text = value.trim();
        if (!text) return null;
        if (/^-?\d+(\.\d+)?$/.test(text)) {
          var number = Number(text);
          if (Math.abs(number) >= 1e12) return new Date(number);
          return new Date(number * 1000);
        }
        var parsed = Date.parse(text);
        return isNaN(parsed) ? null : new Date(parsed);
      }

      function relative(date) {
        var diff = date.getTime() - Date.now();
        var abs = Math.abs(diff);
        var units = [[31557600000, "year"], [2629800000, "month"], [604800000, "week"], [86400000, "day"], [3600000, "hour"], [60000, "minute"], [1000, "second"]];
        var formatter = new Intl.RelativeTimeFormat(QT.dateLocale, { numeric: "auto" });
        for (var i = 0; i < units.length; i++) {
          if (abs >= units[i][0]) return formatter.format(Math.round(diff / units[i][0]), units[i][1]);
        }
        return formatter.format(0, "second");
      }

      function convert() {
        out.textContent = "";
        var date = parseInput(input.value);
        if (!date || isNaN(date.getTime())) {
          status.className = "msg er";
          status.textContent = QT.t("Enter a Unix timestamp (seconds or milliseconds) or a date such as 2026-11-30T12:00:00Z.");
          return;
        }
        status.className = "hint";
        status.textContent = QT.t("Parsed as ") + (Math.abs(Number(input.value)) >= 1e12 ? QT.t("milliseconds") : /^\d+$/.test(input.value.trim()) ? QT.t("seconds") : QT.t("a date string")) + QT.t(".");
        out.appendChild(E("p", { class: "big-result" }, date.toISOString()));
        out.appendChild(QT.kv([
          ["Unix seconds", String(Math.floor(date.getTime() / 1000))],
          ["Unix milliseconds", String(date.getTime())],
          ["ISO 8601 (UTC)", date.toISOString()],
          ["UTC", QT.formatDateTime(date, { timeZone: "UTC", weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", timeZoneName: "short" })],
          ["Local time", QT.formatDateTime(date)],
          ["Local date", QT.formatDate(date, { weekday: "long", year: "numeric", month: "long", day: "numeric" })],
          ["Relative", relative(date)]
        ], "compact"));
      }

      input.addEventListener("input", QT.debounce(convert, 200));
      el.appendChild(F("Timestamp or date", input));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: function () { input.value = String(Math.floor(Date.now() / 1000)); convert(); } }, "Use current time"),
        copyButton(function () { return out.textContent; }, "Copy all")
      ));
      el.appendChild(status);
      el.appendChild(out);
      convert();
    }
  });

  /* ------------------------------------------------------------------ *
   * URL parser
   * ------------------------------------------------------------------ */
  QT.add({
    id: "url-parser",
    name: "URL Parser",
    cat: "dev",
    icon: "🧩",
    added: "2026-11-30",
    updated: "2026-12-07",
    kw: "url parser, parse url online, query string parser, URL components, decode URL parameters",
    desc: "Parse a URL into its protocol, host, port, path, query parameters and fragment.",
    intro: "Paste a URL to inspect its protocol, host, port, origin, path, fragment and decoded query parameters. Copy the query parameters as JSON. If no protocol is present, the parser assumes https://; it does not open the destination or follow redirects.",
    related: ["url-codec", "regex-tester", "json-formatter"],
    render: function (el) {
      var input = E("input", { class: "input code", placeholder: "https://example.com/search?q=hello&page=2#results", "aria-label": "URL" });
      var out = E("div", { class: "result-block" });
      var status = E("p", { class: "hint" });

      function parseUrl() {
        out.textContent = "";
        status.className = "hint";
        var value = input.value.trim();
        if (!value) { status.textContent = QT.t("Paste a URL to break it down."); return; }
        var url;
        try {
          url = new URL(value);
        } catch (err) {
          try {
            url = new URL("https://" + value);
            status.textContent = QT.t("No protocol given, so https:// was assumed.");
          } catch (err2) {
            status.className = "msg er";
            status.textContent = QT.t("That does not look like a valid URL.");
            return;
          }
        }
        out.appendChild(QT.kv([
          ["Protocol", url.protocol.replace(":", "")],
          ["Host", url.hostname],
          ["Port", url.port || "(default)"],
          ["Origin", url.origin],
          ["Path", url.pathname],
          ["Fragment", url.hash ? url.hash.slice(1) : "(none)"],
          ["Username", url.username || "(none)"]
        ], "compact"));

        var params = [];
        url.searchParams.forEach(function (value, key) { params.push([key, value]); });
        if (params.length) {
          out.appendChild(E("h3", {}, "Query parameters (" + params.length + ")"));
          out.appendChild(E("div", { class: "table-wrap" },
            E("table", { class: "table" },
              E("thead", {}, E("tr", {}, E("th", {}, "Key"), E("th", {}, "Value"))),
              E("tbody", {}, params.map(function (pair) {
                return E("tr", {}, E("td", {}, pair[0]), E("td", {}, pair[1] || "(empty)"));
              }))
            )
          ));
        } else {
          out.appendChild(E("p", { class: "hint" }, "No query parameters."));
        }
        out.appendChild(E("div", { class: "tool-actions" },
          copyButton(function () { return JSON.stringify(Object.fromEntries(params), null, 2); }, "Copy parameters as JSON")
        ));
      }

      input.addEventListener("input", QT.debounce(parseUrl, 200));
      el.appendChild(F("URL", input));
      el.appendChild(status);
      el.appendChild(out);
      parseUrl();
    }
  });

  /* ------------------------------------------------------------------ *
   * Number base converter
   * ------------------------------------------------------------------ */
  QT.add({
    id: "number-base-converter",
    name: "Number Base Converter",
    cat: "dev",
    icon: "01",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "binary converter, hex converter, decimal to binary, base converter, octal",
    desc: "Convert integers between binary, octal, decimal, hexadecimal and any base from 2 to 36.",
    intro: "Enter a whole number and choose its base to see the same value in binary, octal, decimal, hexadecimal and any base up to 36. Conversions use arbitrary-precision integers, so very large values keep every digit.",
    related: ["timestamp-converter", "hash-generator", "base64"],
    render: function (el) {
      var value = E("input", { class: "input code", value: "255", "aria-label": "Value" });
      var base = E("select", { "aria-label": "Input base" });
      for (var b = 2; b <= 36; b++) base.appendChild(E("option", { value: String(b), selected: b === 10 }, "Base " + b + (b === 2 ? " (binary)" : b === 8 ? " (octal)" : b === 10 ? " (decimal)" : b === 16 ? " (hex)" : "")));
      var custom = E("input", { type: "number", min: "2", max: "36", value: "7", "aria-label": "Custom base" });
      var out = E("div", { class: "result-block" });
      var status = E("p", { class: "hint" });

      function parseBase(text, radix) {
        var clean = text.trim().toLowerCase().replace(/^0x/, "").replace(/[\s_]/g, "");
        if (!clean) return null;
        var negative = clean[0] === "-";
        if (negative) clean = clean.slice(1);
        var result = 0n;
        var bigBase = BigInt(radix);
        for (var i = 0; i < clean.length; i++) {
          var digit = parseInt(clean[i], 36);
          if (isNaN(digit) || digit >= radix) return null;
          result = result * bigBase + BigInt(digit);
        }
        return negative ? -result : result;
      }

      function convert() {
        out.textContent = "";
        var radix = parseInt(base.value, 10);
        var parsed = parseBase(value.value, radix);
        if (parsed === null) {
          status.className = "msg er";
          status.textContent = QT.t("That is not a valid base-") + radix + QT.t(" integer. Digits must be below ") + radix + QT.t(".");
          return;
        }
        status.className = "hint";
        status.textContent = QT.t("Value: ") + parsed.toString(10) + QT.t(" (arbitrary precision)");
        var rows = [
          ["Binary (2)", parsed.toString(2)],
          ["Octal (8)", parsed.toString(8)],
          ["Decimal (10)", parsed.toString(10)],
          ["Hexadecimal (16)", parsed.toString(16).toUpperCase()],
          ["Base 36", parsed.toString(36).toUpperCase()]
        ];
        var customBase = Math.max(2, Math.min(36, parseInt(custom.value, 10) || 7));
        rows.push(["Base " + customBase, parsed.toString(customBase).toUpperCase()]);
        out.appendChild(QT.kv(rows, "compact"));
        out.appendChild(E("div", { class: "tool-actions" },
          copyButton(function () { return rows.map(function (row) { return row[0] + ": " + row[1]; }).join("\n"); }, "Copy all")
        ));
      }

      [value, base, custom].forEach(function (node) {
        node.addEventListener("input", convert);
        node.addEventListener("change", convert);
      });
      el.appendChild(row(F("Value", value), F("Input base", base), F("Custom base", custom)));
      el.appendChild(status);
      el.appendChild(out);
      convert();
    }
  });

  /* ------------------------------------------------------------------ *
   * QR code generator
   * ------------------------------------------------------------------ */
  QT.add({
    id: "qr-code-generator",
    name: "QR Code Generator",
    cat: "life",
    icon: "▩",
    added: "2026-11-30",
    updated: "2026-12-02",
    kw: "qr code generator, free qr code generator, qr code generator free, online qr code generator, qr code maker, free qr code maker, create a qr code, website url qr code, wifi qr code generator, wifi qr code, static qr code generator, text qr code, email qr code, phone qr code, sms qr code, vcard qr code, qr code png, qr code svg",
    desc: "Create free QR codes for website URLs, Wi-Fi, text, email, phone numbers and contact cards. Customize colors and download PNG or SVG.",
    intro: "Create a free QR code online for a website URL, Wi-Fi network, plain text, email, phone number, SMS message or contact card (vCard). Customize the colors, image size and error-correction level, then download a PNG or SVG. The QR code is generated in your browser; the information you enter is not uploaded to a QR service.",
    related: ["url-parser", "image-tool", "password-generator"],
    render: function (el) {
      var mode = E("select", { "aria-label": "QR code type" },
        E("option", { value: "url" }, QT.t("Website URL")),
        E("option", { value: "text" }, QT.t("Plain text")),
        E("option", { value: "wifi" }, QT.t("Wi-Fi network")),
        E("option", { value: "email" }, QT.t("Email")),
        E("option", { value: "phone" }, QT.t("Phone number")),
        E("option", { value: "sms" }, QT.t("SMS message")),
        E("option", { value: "vcard" }, QT.t("Contact card (vCard)"))
      );
      var primary = E("input", { type: "text", value: "https://example.com", "aria-label": "Main QR value" });
      var secondary = E("input", { type: "text", "aria-label": "Additional QR value" });
      var third = E("input", { type: "text", "aria-label": "Third QR value" });
      var fourth = E("input", { type: "text", "aria-label": "Fourth QR value" });
      var primaryWrap = F(QT.t("Website URL"), primary);
      var secondaryWrap = F(QT.t("Additional detail"), secondary);
      var thirdWrap = F(QT.t("Optional detail"), third);
      var fourthWrap = F(QT.t("Optional detail"), fourth);
      var size = E("input", { type: "number", min: "128", max: "1024", value: "320", "aria-label": "Image size" });
      var level = E("select", { "aria-label": "Error correction" },
        E("option", { value: "L" }, "Low (7%)"),
        E("option", { value: "M", selected: true }, "Medium (15%)"),
        E("option", { value: "Q" }, "Quartile (25%)"),
        E("option", { value: "H" }, "High (30%)")
      );
      var dark = E("input", { type: "color", value: "#111827", "aria-label": "Foreground colour" });
      var light = E("input", { type: "color", value: "#ffffff", "aria-label": "Background colour" });
      var margin = E("input", { type: "number", min: "0", max: "10", value: "2", "aria-label": "Quiet zone" });
      var canvas = E("canvas", { class: "qr-canvas", "aria-label": "QR code preview" });
      var out = OUT();
      var downloads = E("div", { class: "tool-actions" });
      var matrix = null;

      function field(wrap, input, label, placeholder, visible) {
        wrap.style.display = visible ? "" : "none";
        wrap.querySelector(".field-label").textContent = label;
        input.placeholder = placeholder || "";
        input.value = "";
      }
      function updateFields() {
        var type = mode.value;
  
        if (type === "url") {
          field(primaryWrap, primary, QT.t("Website URL"), "https://example.com", true);
          primary.value = "https://example.com";
          field(secondaryWrap, secondary, QT.t("Additional detail"), "", false);
          field(thirdWrap, third, QT.t("Optional detail"), "", false);
          field(fourthWrap, fourth, QT.t("Optional detail"), "", false);
        } else if (type === "text") {
          field(primaryWrap, primary, QT.t("Text to encode"), "Enter any text", true);
          field(secondaryWrap, secondary, QT.t("Additional detail"), "", false);
          field(thirdWrap, third, QT.t("Optional detail"), "", false);
          field(fourthWrap, fourth, QT.t("Optional detail"), "", false);
        } else if (type === "wifi") {
          field(primaryWrap, primary, QT.t("Wi-Fi network name (SSID)"), "Network name", true);
          field(secondaryWrap, secondary, QT.t("Wi-Fi password"), "Password (leave blank for open network)", true);
          field(thirdWrap, third, QT.t("Security (WPA, WEP or nopass)"), "WPA", true);
          field(fourthWrap, fourth, QT.t("Hidden network? Enter true or false"), "false", true);
        } else if (type === "email") {
          field(primaryWrap, primary, QT.t("Email address"), "name@example.com", true);
          field(secondaryWrap, secondary, QT.t("Email subject"), "Subject (optional)", true);
          field(thirdWrap, third, QT.t("Email message"), "Message (optional)", true);
          field(fourthWrap, fourth, QT.t("Optional detail"), "", false);
        } else if (type === "phone") {
          field(primaryWrap, primary, QT.t("Phone number"), "+15551234567", true);
          field(secondaryWrap, secondary, QT.t("Additional detail"), "", false);
          field(thirdWrap, third, QT.t("Optional detail"), "", false);
          field(fourthWrap, fourth, QT.t("Optional detail"), "", false);
        } else if (type === "sms") {
          field(primaryWrap, primary, QT.t("Phone number"), "+15551234567", true);
          field(secondaryWrap, secondary, QT.t("SMS message"), "Message (optional)", true);
          field(thirdWrap, third, QT.t("Optional detail"), "", false);
          field(fourthWrap, fourth, QT.t("Optional detail"), "", false);
        } else {
          field(primaryWrap, primary, QT.t("Contact name"), "Full name", true);
          field(secondaryWrap, secondary, QT.t("Phone number"), "+15551234567", true);
          field(thirdWrap, third, QT.t("Email address"), "name@example.com", true);
          field(fourthWrap, fourth, QT.t("Organisation (optional)"), "Company or organisation", true);
        }
        render();
      }
      function escapeWifi(value) {
        return String(value || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/:/g, "\\:");
      }
      function payload() {
        var a = primary.value.trim(), b = secondary.value.trim(), c = third.value.trim(), d = fourth.value.trim();
        if (!a) return "";
        if (mode.value === "wifi") {
          var security = (c || "WPA").toUpperCase();
          if (!/^(WPA|WEP|NOPASS)$/.test(security)) security = "WPA";
          return "WIFI:T:" + security + ";S:" + escapeWifi(a) + ";P:" + escapeWifi(b) + ";H:" + (/^true$/i.test(d) ? "true" : "false") + ";;";
        }
        if (mode.value === "email") return "mailto:" + a + (b || c ? "?subject=" + encodeURIComponent(b) + (c ? "&body=" + encodeURIComponent(c) : "") : "");
        if (mode.value === "phone") return "tel:" + a;
        if (mode.value === "sms") return "SMSTO:" + a + ":" + b;
        if (mode.value === "vcard") {
          function clean(v) { return String(v || "").replace(/[\r\n;]/g, " ").trim(); }
          return ["BEGIN:VCARD", "VERSION:3.0", "FN:" + clean(a), b ? "TEL:" + clean(b) : "", c ? "EMAIL:" + clean(c) : "", d ? "ORG:" + clean(d) : "", "END:VCARD"].filter(Boolean).join("\r\n");
        }
        return a;
      }
      function render() {
        downloads.textContent = "";
        matrix = null;
        var content = payload();
        if (!content) { M(out, QT.t("Enter the information for your QR code."), "er"); return; }
        if (content.length > 1200) { M(out, QT.t("Keep the content under 1,200 characters so the QR code stays readable."), "er"); return; }
        QT.QRL().then(function (qrcode) {
          try {
            var qr = qrcode(0, level.value);
            qr.addData(content);
            qr.make();
            var count = qr.getModuleCount();
            var quiet = Math.max(0, Math.min(10, parseInt(margin.value, 10) || 0));
            var pixels = Math.max(128, Math.min(1024, parseInt(size.value, 10) || 320));
            var cell = Math.max(1, Math.floor(pixels / (count + quiet * 2)));
            var total = cell * (count + quiet * 2);
            canvas.width = total;
            canvas.height = total;
            var ctx = canvas.getContext("2d");
            ctx.fillStyle = light.value;
            ctx.fillRect(0, 0, total, total);
            ctx.fillStyle = dark.value;
            for (var row = 0; row < count; row++) for (var col = 0; col < count; col++) {
              if (qr.isDark(row, col)) ctx.fillRect((col + quiet) * cell, (row + quiet) * cell, cell, cell);
            }
            matrix = { qr: qr, count: count, quiet: quiet };
            M(out, QT.t("QR code ready") + " · " + count + " × " + count + " · " + total + " px", "ok");
            downloads.appendChild(E("button", { type: "button", class: "btn primary", onclick: function () {
              canvas.toBlob(function (blob) { if (blob) dl(blob, "qr-code.png"); }, "image/png");
            } }, QT.t("Download PNG")));
            downloads.appendChild(E("button", { type: "button", class: "btn", onclick: downloadSvg }, QT.t("Download SVG")));
          } catch (err) {
            M(out, QT.t("This content is too long for this QR setting. Shorten it or choose a lower error-correction level."), "er");
          }
        }).catch(function (err) { M(out, err.message, "er"); });
      }
      function downloadSvg() {
        if (!matrix) return;
        var qr = matrix.qr, count = matrix.count, quiet = matrix.quiet, view = count + quiet * 2;
        var parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + view + " " + view + '" shape-rendering="crispEdges">'];
        parts.push('<rect width="' + view + '" height="' + view + '" fill="' + light.value + '"/>');
        parts.push('<path fill="' + dark.value + '" d="');
        for (var row = 0; row < count; row++) for (var col = 0; col < count; col++) {
          if (qr.isDark(row, col)) parts.push("M" + (col + quiet) + " " + (row + quiet) + "h1v1h-1z");
        }
        parts.push('"/></svg>');
        dl(new Blob([parts.join("")], { type: "image/svg+xml" }), "qr-code.svg");
      }
      mode.addEventListener("change", updateFields);
      [primary, secondary, third, fourth].forEach(function (node) { node.addEventListener("input", QT.debounce(render, 300)); });
      [size, level, dark, light, margin].forEach(function (node) {
        node.addEventListener("input", QT.debounce(render, 200));
        node.addEventListener("change", render);
      });
      el.appendChild(F(QT.t("QR code type"), mode));
      el.appendChild(primaryWrap); el.appendChild(secondaryWrap); el.appendChild(thirdWrap); el.appendChild(fourthWrap);
      el.appendChild(E("div", { class: "row four" }, F(QT.t("Size (px)"), size), F(QT.t("Error correction"), level), F(QT.t("Foreground"), dark), F(QT.t("Background"), light)));
      el.appendChild(row(F(QT.t("Quiet zone (modules)"), margin)));
      el.appendChild(E("div", { class: "tool-actions" }, E("button", { type: "button", class: "btn", onclick: render }, QT.t("Generate QR code"))));
      el.appendChild(out);
      el.appendChild(E("div", { class: "qr-wrap" }, canvas));
      el.appendChild(downloads);
      updateFields();
    }
  });
})();

/*!
 * Part 2: calculators and date/time tools.
 */
(function () {
  "use strict";
  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, num = QT.num, nf = QT.nf;
  var row = QT.row, stats = QT.stats, kv = QT.kv, copyButton = QT.copyButton;

  /* ------------------------------------------------------------------ *
   * BMI
   * ------------------------------------------------------------------ */
  QT.add({
    id: "bmi-calculator",
    name: "BMI Calculator",
    cat: "calc",
    icon: "⚖️",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "bmi calculator, body mass index, healthy weight, weight range",
    desc: "Calculate body mass index from height and weight, with the WHO category and a healthy range.",
    intro: "BMI is a quick screening number: weight in kilograms divided by height in metres squared. It does not measure body fat or fitness, and it is less reliable for athletes, older adults, pregnancy and children. Use it as one signal, not a diagnosis.",
    related: ["percentage-calculator", "unit-converter", "statistics-calculator"],
    render: function (el) {
      var metric = true;
      var heightCm = E("input", { type: "number", min: "50", max: "260", step: "0.1", value: "175", "aria-label": "Height in centimetres" });
      var weightKg = E("input", { type: "number", min: "10", max: "400", step: "0.1", value: "70", "aria-label": "Weight in kilograms" });
      var feet = E("input", { type: "number", min: "1", max: "8", step: "1", value: "5", "aria-label": "Height feet" });
      var inches = E("input", { type: "number", min: "0", max: "11", step: "1", value: "9", "aria-label": "Height inches" });
      var pounds = E("input", { type: "number", min: "20", max: "900", step: "0.1", value: "154", "aria-label": "Weight pounds" });
      var out = E("div", { class: "result-block", "aria-live": "polite" });
      var metricFields = row(F("Height (cm)", heightCm), F("Weight (kg)", weightKg));
      var imperialFields = row(F("Height (ft)", feet), F("Height (in)", inches), F("Weight (lb)", pounds));
      imperialFields.hidden = true;

      var toggle = E("div", { class: "segmented" });
      [["Metric", true], ["Imperial", false]].forEach(function (pair) {
        var button = E("button", { type: "button", class: "segment" + (pair[1] ? " is-active" : ""), onclick: function () {
          metric = pair[1];
          Array.prototype.forEach.call(toggle.children, function (child) { child.classList.remove("is-active"); });
          button.classList.add("is-active");
          metricFields.hidden = !metric;
          imperialFields.hidden = metric;
          calculate();
        } }, pair[0]);
        toggle.appendChild(button);
      });

      function calculate() {
        var kg, metres;
        if (metric) {
          var cm = num(heightCm.value), weight = num(weightKg.value);
          if (cm === null || weight === null || cm <= 0 || weight <= 0) { out.textContent = ""; out.appendChild(E("p", { class: "hint" }, "Enter your height and weight.")); return; }
          metres = cm / 100; kg = weight;
        } else {
          var ft = num(feet.value) || 0, inch = num(inches.value) || 0, lb = num(pounds.value);
          if (!ft || lb === null || lb <= 0) { out.textContent = ""; out.appendChild(E("p", { class: "hint" }, "Enter your height and weight.")); return; }
          metres = (ft * 12 + inch) * 0.0254;
          kg = lb * 0.45359237;
        }
        var bmi = kg / (metres * metres);
        var category = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy weight" : bmi < 30 ? "Overweight" : "Obesity";
        var tone = bmi < 18.5 ? "warn" : bmi < 25 ? "good" : bmi < 30 ? "warn" : "bad";
        var low = 18.5 * metres * metres;
        var high = 24.9 * metres * metres;
        out.textContent = "";
        out.appendChild(E("p", { class: "big-result" }, nf(bmi, 1)));
        out.appendChild(E("p", { class: "pill " + tone }, category + " · WHO adult classification"));
        out.appendChild(kv([
          ["Healthy weight range", (metric ? nf(low, 1) + "–" + nf(high, 1) + " kg" : nf(low / 0.45359237, 1) + "–" + nf(high / 0.45359237, 1) + " lb")],
          ["Height used", nf(metres, 2) + " m"],
          ["Weight used", nf(kg, 1) + " kg"]
        ], "compact"));
      }

      [heightCm, weightKg, feet, inches, pounds].forEach(function (node) { node.addEventListener("input", calculate); });
      el.appendChild(toggle);
      el.appendChild(metricFields);
      el.appendChild(imperialFields);
      el.appendChild(out);
      el.appendChild(E("p", { class: "hint" }, "BMI is a screening tool, not medical advice. Athletes can read as overweight and older adults can read as healthy with low muscle mass. Talk to a clinician about your own health."));
      calculate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Statistics
   * ------------------------------------------------------------------ */
  QT.add({
    id: "statistics-calculator",
    name: "Statistics Calculator",
    cat: "calc",
    icon: "Σ",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "statistics calculator, mean median mode, standard deviation, variance, quartiles",
    desc: "Calculate mean, median, mode, range, variance, standard deviation and quartiles.",
    intro: "Paste a list of numbers separated by commas, spaces or new lines. The calculator reports the centre and spread of the data, including both sample and population standard deviation, and shows the sorted values it used so you can check for typos.",
    related: ["percentage-calculator", "scientific-calculator", "random-number-generator"],
    render: function (el) {
      var input = E("textarea", { class: "area", placeholder: "12, 15, 11, 19, 24, 15", "aria-label": "Numbers" });
      var out = E("div", { class: "result-block" });
      var note = E("p", { class: "hint" });

      function quantile(sorted, q) {
        var position = (sorted.length - 1) * q;
        var base = Math.floor(position);
        var rest = position - base;
        return sorted[base] + (sorted[base + 1] !== undefined ? rest * (sorted[base + 1] - sorted[base]) : 0);
      }

      function calculate() {
        out.textContent = "";
        var raw = input.value.trim()
          .replace(/[٠-٩]/g, function (digit) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)); })
          .replace(/[۰-۹]/g, function (digit) { return String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)); })
          .replace(/[٫]/g, ".").replace(/[٬]/g, "").replace(/[،]/g, ",");
        var tokens = raw ? raw.split(/[;,\s]+/).filter(Boolean) : [];
        var numberPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
        if (!tokens.length) { note.textContent = QT.t("Enter at least one number."); return; }
        if (tokens.some(function (token) { return !numberPattern.test(token) || !isFinite(Number(token)); })) {
          note.textContent = QT.t("Use valid numbers separated by commas, spaces or new lines. Use a dot for decimals.");
          return;
        }
        var numbers = tokens.map(Number);
        var sorted = numbers.slice().sort(function (a, b) { return a - b; });
        var count = numbers.length;
        var sum = numbers.reduce(function (a, b) { return a + b; }, 0);
        var mean = sum / count;
        var median = count % 2 ? sorted[(count - 1) / 2] : (sorted[count / 2 - 1] + sorted[count / 2]) / 2;
        var counts = {};
        numbers.forEach(function (n) { counts[n] = (counts[n] || 0) + 1; });
        var maxCount = Math.max.apply(null, Object.keys(counts).map(function (k) { return counts[k]; }));
        var modes = Object.keys(counts).filter(function (k) { return counts[k] === maxCount; });
        var variancePopulation = numbers.reduce(function (a, b) { return a + Math.pow(b - mean, 2); }, 0) / count;
        var varianceSample = count > 1 ? numbers.reduce(function (a, b) { return a + Math.pow(b - mean, 2); }, 0) / (count - 1) : 0;
        var q1 = quantile(sorted, 0.25);
        var q3 = quantile(sorted, 0.75);
        var iqr = q3 - q1;

        out.appendChild(stats([
          ["Count", nf(count)],
          ["Sum", nf(sum, 6)],
          ["Mean", nf(mean, 6)],
          ["Median", nf(median, 6)],
          ["Mode", maxCount === 1 ? QT.t("none") : modes.map(function (value) { return nf(Number(value), 6); }).join(QT.t(", "))],
          ["Range", nf(sorted[count - 1] - sorted[0], 6)]
        ]));
        out.appendChild(kv([
          ["Minimum", nf(sorted[0], 6)],
          ["Maximum", nf(sorted[count - 1], 6)],
          ["Q1 (25th percentile)", nf(q1, 6)],
          ["Q3 (75th percentile)", nf(q3, 6)],
          ["Interquartile range", nf(iqr, 6)],
          ["Population variance", nf(variancePopulation, 6)],
          ["Sample variance", nf(varianceSample, 6)],
          ["Population standard deviation", nf(Math.sqrt(variancePopulation), 6)],
          ["Sample standard deviation", nf(Math.sqrt(varianceSample), 6)],
          ["Outlier fence (1.5 × IQR)", nf(q1 - 1.5 * iqr, 4) + " to " + nf(q3 + 1.5 * iqr, 4)]
        ], "compact"));
        note.textContent = QT.t("Sorted values: ") + sorted.map(function (value) { return nf(value, 6); }).join(QT.t(", "));
      }

      input.addEventListener("input", QT.debounce(calculate, 200));
      el.appendChild(F("Numbers", input, "Commas, spaces or new lines all work."));
      el.appendChild(note);
      el.appendChild(out);
      el.appendChild(E("div", { class: "tool-actions" }, copyButton(function () { return out.textContent; }, "Copy results")));
      calculate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Fractions
   * ------------------------------------------------------------------ */
  QT.add({
    id: "fraction-calculator",
    name: "Fraction Calculator",
    cat: "calc",
    icon: "½",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "fraction calculator, add fractions, simplify fraction, mixed number, divide fractions",
    desc: "Add, subtract, multiply and divide fractions, then simplify the answer or show it as a mixed number.",
    intro: "Enter the numerator and denominator of two fractions and choose an operation. The answer is reduced to its simplest form, with a mixed number and a decimal alongside so you can check it against your own working.",
    related: ["percentage-calculator", "unit-converter", "statistics-calculator"],
    render: function (el) {
      var a = E("input", { type: "number", value: "1", "aria-label": "First numerator" });
      var b = E("input", { type: "number", value: "2", "aria-label": "First denominator" });
      var op = E("select", { "aria-label": "Operation" },
        E("option", { value: "+" }, "+ add"),
        E("option", { value: "-" }, "− subtract"),
        E("option", { value: "*" }, "× multiply"),
        E("option", { value: "/" }, "÷ divide")
      );
      var c = E("input", { type: "number", value: "1", "aria-label": "Second numerator" });
      var d = E("input", { type: "number", value: "3", "aria-label": "Second denominator" });
      var out = E("div", { class: "result-block" });

      function gcd(x, y) {
        x = Math.abs(x); y = Math.abs(y);
        while (y) { var t = y; y = x % y; x = t; }
        return x || 1;
      }

      function calculate() {
        out.textContent = "";
        var n1 = num(a.value), d1 = num(b.value), n2 = num(c.value), d2 = num(d.value);
        if (n1 === null || d1 === null || n2 === null || d2 === null) { out.appendChild(E("p", { class: "hint" }, "Fill in all four fields.")); return; }
        if (d1 === 0 || d2 === 0) { out.appendChild(E("p", { class: "msg er" }, "A denominator cannot be zero.")); return; }
        if (!Number.isSafeInteger(n1) || !Number.isSafeInteger(d1) || !Number.isSafeInteger(n2) || !Number.isSafeInteger(d2)) {
          out.appendChild(E("p", { class: "hint" }, "Enter whole numbers within the safe integer range."));
          return;
        }
        var numerator, denominator;
        if (op.value === "+") { numerator = n1 * d2 + n2 * d1; denominator = d1 * d2; }
        else if (op.value === "-") { numerator = n1 * d2 - n2 * d1; denominator = d1 * d2; }
        else if (op.value === "*") { numerator = n1 * n2; denominator = d1 * d2; }
        else {
          if (n2 === 0) { out.appendChild(E("p", { class: "msg er" }, "Cannot divide by a fraction whose numerator is zero.")); return; }
          numerator = n1 * d2; denominator = d1 * n2;
        }
        if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator)) {
          out.appendChild(E("p", { class: "msg er" }, "The result is too large to calculate safely."));
          return;
        }
        if (denominator < 0) { numerator = -numerator; denominator = -denominator; }
        var divisor = gcd(numerator, denominator);
        var simpleNum = numerator / divisor;
        var simpleDen = denominator / divisor;
        var decimal = simpleNum / simpleDen;
        var whole = Math.trunc(simpleNum / simpleDen);
        var remainder = Math.abs(simpleNum % simpleDen);
        out.appendChild(E("p", { class: "big-result" }, simpleDen === 1 ? nf(simpleNum, 0) : nf(simpleNum, 0) + "/" + nf(simpleDen, 0)));
        out.appendChild(kv([
          ["Decimal", nf(decimal, 10)],
          ["Mixed number", simpleDen === 1 ? nf(simpleNum, 0) : whole !== 0 ? nf(whole, 0) + " " + nf(remainder, 0) + "/" + nf(simpleDen, 0) : nf(simpleNum, 0) + "/" + nf(simpleDen, 0)],
          ["Percentage", nf(decimal * 100, 4) + "%"]
        ], "compact"));
      }

      [a, b, c, d, op].forEach(function (node) {
        node.addEventListener("input", calculate);
        node.addEventListener("change", calculate);
      });
      el.appendChild(E("div", { class: "fraction-row" },
        E("div", { class: "fraction" }, F("Numerator", a), E("span", { class: "fraction-line" }), F("Denominator", b)),
        F("Operation", op),
        E("div", { class: "fraction" }, F("Numerator", c), E("span", { class: "fraction-line" }), F("Denominator", d))
      ));
      el.appendChild(out);
      calculate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Random numbers
   * ------------------------------------------------------------------ */
  QT.add({
    id: "random-number-generator",
    name: "Random Number Generator",
    cat: "calc",
    icon: "🎲",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "random number generator, random integer, lottery numbers, secure random",
    desc: "Generate random integers in a range, with optional unique values and sorting.",
    intro: "Pick a minimum, a maximum and how many numbers you need. Randomness comes from crypto.getRandomValues rather than Math.random, so the result is suitable for draws and sampling. Choose unique values for lottery-style picks without repeats.",
    related: ["random-picker", "statistics-calculator", "password-generator"],
    render: function (el) {
      var min = E("input", { type: "number", value: "1", "aria-label": "Minimum" });
      var max = E("input", { type: "number", value: "100", "aria-label": "Maximum" });
      var count = E("input", { type: "number", min: "1", max: "1000", value: "6", "aria-label": "How many" });
      var unique = E("input", { type: "checkbox", class: "checkbox" });
      unique.checked = true;
      var sorted = E("input", { type: "checkbox", class: "checkbox" });
      var out = E("div", { class: "number-grid", "aria-live": "polite" });

      function randomInt(low, high) {
        var range = high - low + 1;
        if (!Number.isSafeInteger(low) || !Number.isSafeInteger(high) || !Number.isSafeInteger(range) || range < 1 || range > 4294967296) return null;
        var buffer = new Uint32Array(1);
        var limit = Math.floor(4294967296 / range) * range;
        var value;
        do { crypto.getRandomValues(buffer); value = buffer[0]; } while (value >= limit);
        return low + (value % range);
      }

      function generate() {
        out.textContent = "";
        var rawLow = num(min.value), rawHigh = num(max.value), amount = parseInt(count.value, 10) || 1;
        if (rawLow === null || rawHigh === null) { out.appendChild(E("p", { class: "hint" }, "Enter a minimum and a maximum.")); return; }
        var low = Math.ceil(rawLow), high = Math.floor(rawHigh);
        if (!isFinite(low) || !isFinite(high)) { out.appendChild(E("p", { class: "hint" }, "Enter a minimum and a maximum.")); return; }
        if (high < low) { out.appendChild(E("p", { class: "msg er" }, "The maximum must be at least the minimum.")); return; }
        if (!Number.isSafeInteger(low) || !Number.isSafeInteger(high) || high - low + 1 > 4294967296) {
          out.appendChild(E("p", { class: "msg er" }, "Enter whole numbers within a range no larger than 4,294,967,296."));
          return;
        }
        if (amount < 1 || amount > 1000) { out.appendChild(E("p", { class: "msg er" }, "Choose between 1 and 1,000 numbers.")); return; }
        if (unique.checked && amount > high - low + 1) {
          out.appendChild(E("p", { class: "msg er" }, QT.t("There are only ") + nf(high - low + 1, 0) + QT.t(" different numbers in that range.")));
          return;
        }
        var result = [];
        var seen = {};
        while (result.length < amount) {
          var value = randomInt(low, high);
          if (value === null) { out.appendChild(E("p", { class: "msg er" }, "The result is too large to calculate safely.")); return; }
          if (unique.checked) {
            if (seen[value]) continue;
            seen[value] = true;
          }
          result.push(value);
        }
        if (sorted.checked) result.sort(function (x, y) { return x - y; });
        result.forEach(function (value) { out.appendChild(E("span", { class: "number-chip" }, nf(value, 0))); });
      }

      [min, max, count, unique, sorted].forEach(function (node) {
        node.addEventListener("input", QT.debounce(generate, 150));
        node.addEventListener("change", generate);
      });
      el.appendChild(E("div", { class: "row four" }, F("Minimum", min), F("Maximum", max), F("How many", count)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, unique, E("span", {}, "Unique values")),
        E("label", { class: "check" }, sorted, E("span", {}, "Sort from low to high"))
      ));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: generate }, "Generate"),
        copyButton(function () { return out.textContent; }, "Copy numbers")
      ));
      el.appendChild(out);
      generate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Scientific calculator
   * ------------------------------------------------------------------ */
  QT.add({
    id: "scientific-calculator",
    name: "Scientific Calculator",
    cat: "calc",
    icon: "√",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "scientific calculator, expression calculator, trigonometry, logarithm, square root, factorial",
    desc: "Evaluate mathematical expressions with trigonometry, logarithms, powers and factorials.",
    intro: "Type an expression such as sqrt(2) * sin(30) or 2^10 and press Enter. The parser understands the usual precedence rules, parentheses, constants (pi, e) and functions (sin, cos, tan, asin, acos, atan, sqrt, cbrt, ln, log, log2, exp, abs, round, floor, ceil). Nothing is evaluated with eval, so pasted formulas cannot run code.",
    related: ["percentage-calculator", "statistics-calculator", "unit-converter"],
    render: function (el) {
      var input = E("input", { class: "input code", placeholder: "e.g. 2^10 + sqrt(144)", "aria-label": "Expression" });
      var output = E("p", { class: "big-result", "aria-live": "polite" }, "—");
      var note = E("p", { class: "hint" });
      var degrees = E("input", { type: "checkbox", class: "checkbox" });
      degrees.checked = true;
      var history = E("ol", { class: "history" });
      var historyItems = [];

      var FUNCS = {
        sin: function (x) { return Math.sin(degrees.checked ? x * Math.PI / 180 : x); },
        cos: function (x) { return Math.cos(degrees.checked ? x * Math.PI / 180 : x); },
        tan: function (x) { return Math.tan(degrees.checked ? x * Math.PI / 180 : x); },
        asin: function (x) { return degrees.checked ? Math.asin(x) * 180 / Math.PI : Math.asin(x); },
        acos: function (x) { return degrees.checked ? Math.acos(x) * 180 / Math.PI : Math.acos(x); },
        atan: function (x) { return degrees.checked ? Math.atan(x) * 180 / Math.PI : Math.atan(x); },
        sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
        ln: Math.log, log: Math.log10, log10: Math.log10, log2: Math.log2, exp: Math.exp,
        round: Math.round, floor: Math.floor, ceil: Math.ceil, sign: Math.sign
      };

      function factorial(n) {
        if (n < 0 || !Number.isInteger(n)) throw new Error("Factorial needs a whole number of 0 or more.");
        if (n > 170) throw new Error("Factorial is too large to show (maximum 170!).");
        var result = 1;
        for (var i = 2; i <= n; i++) result *= i;
        return result;
      }

      function tokenize(source) {
        var tokens = [];
        var i = 0;
        while (i < source.length) {
          var ch = source[i];
          if (/\s/.test(ch)) { i += 1; continue; }
          if (/[0-9.]/.test(ch)) {
            var start = i;
            while (i < source.length && /[0-9.]/.test(source[i])) i += 1;
            if ((source[i] === "e" || source[i] === "E") && /[0-9+\-]/.test(source[i + 1] || "")) {
              i += 1;
              if (source[i] === "+" || source[i] === "-") i += 1;
              while (i < source.length && /[0-9]/.test(source[i])) i += 1;
            }
            var literal = source.slice(start, i);
            if ((literal.match(/\./g) || []).length > 1) throw new Error("Malformed number “" + literal + "”.");
            tokens.push({ type: "num", value: parseFloat(literal) });
            continue;
          }
          if (/[a-zA-Z]/.test(ch)) {
            var nameStart = i;
            while (i < source.length && /[a-zA-Z0-9_]/.test(source[i])) i += 1;
            tokens.push({ type: "id", value: source.slice(nameStart, i).toLowerCase() });
            continue;
          }
          if ("+-*/^%!(),".indexOf(ch) !== -1) {
            tokens.push({ type: ch });
            i += 1;
            continue;
          }
          throw new Error("Unexpected character “" + ch + "” at position " + (i + 1) + ".");
        }
        return tokens;
      }

      function evaluate(source) {
        var tokens = tokenize(source);
        var position = 0;
        function peek() { return tokens[position]; }
        function eat(type) { if (peek() && peek().type === type) { position += 1; return true; } return false; }
        function expect(type) { if (!eat(type)) throw new Error("Expected “" + type + "”."); }
        function primary() {
          var token = peek();
          if (!token) throw new Error("The expression ends too early.");
          if (token.type === "num") { position += 1; return token.value; }
          if (token.type === "(") { position += 1; var value = expression(); expect(")"); return value; }
          if (token.type === "id") {
            position += 1;
            if (token.value === "pi") return Math.PI;
            if (token.value === "e") return Math.E;
            if (token.value === "tau") return Math.PI * 2;
            var fn = FUNCS[token.value];
            if (!fn) throw new Error("Unknown name “" + token.value + "”.");
            var argument;
            if (eat("(")) { argument = expression(); expect(")"); }
            else argument = unary();
            var result = fn(argument);
            if (!isFinite(result)) throw new Error("The result is not a finite number.");
            return result;
          }
          throw new Error("Unexpected “" + (token.value || token.type) + "”.");
        }
        function postfix() {
          var value = primary();
          while (true) {
            if (eat("!")) value = factorial(value);
            else if (eat("%")) value = value / 100;
            else break;
          }
          return value;
        }
        function power() {
          var base = postfix();
          if (eat("^")) return Math.pow(base, unary());
          return base;
        }
        function unary() {
          if (eat("-")) return -unary();
          if (eat("+")) return unary();
          return power();
        }
        function term() {
          var value = unary();
          while (peek() && (peek().type === "*" || peek().type === "/" || peek().type === "id" || peek().type === "(")) {
            if (eat("*")) value *= unary();
            else if (eat("/")) {
              var divisor = unary();
              if (divisor === 0) throw new Error("Division by zero.");
              value /= divisor;
            } else value *= unary();
          }
          return value;
        }
        function expression() {
          var value = term();
          while (peek() && (peek().type === "+" || peek().type === "-")) {
            if (eat("+")) value += term();
            else { eat("-"); value -= term(); }
          }
          return value;
        }
        var result = expression();
        if (position < tokens.length) throw new Error("Unexpected “" + (tokens[position].value || tokens[position].type) + "”.");
        return result;
      }

      function calculate() {
        var source = input.value.trim();
        if (!source) { output.textContent = QT.t("—"); note.textContent = ""; return; }
        try {
          var result = evaluate(source);
          if (!isFinite(result)) throw new Error("The result is not a finite number.");
          var pretty = Number(result.toPrecision(12));
          output.textContent = String(pretty);
          note.className = "hint";
          note.textContent = QT.t("= ") + nf(Number(result), 12);
        } catch (err) {
          output.textContent = QT.t("—");
          note.className = "msg er";
          note.textContent = err.message;
        }
      }

      function commit() {
        var source = input.value.trim();
        if (!source) return;
        try {
          var result = evaluate(source);
          if (!isFinite(result)) return;
          historyItems.unshift(source + " = " + Number(result.toPrecision(12)));
          historyItems = historyItems.slice(0, 8);
          history.textContent = "";
          historyItems.forEach(function (item) {
            history.appendChild(E("li", { onclick: function () { input.value = item.split(" = ")[0]; calculate(); } }, item));
          });
        } catch (err) { /* the error is already shown under the input */ }
      }

      input.addEventListener("input", QT.debounce(calculate, 120));
      input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") { event.preventDefault(); calculate(); commit(); }
      });
      degrees.addEventListener("change", calculate);

      el.appendChild(F("Expression", input, "Use * for multiplication, ^ for powers, ! for factorial and % for percent."));
      el.appendChild(E("div", { class: "chips" }, ["sqrt(2)", "sin(30)", "2^10", "log(1000)", "(3+4)*5", "5!"].map(function (example) {
        return E("button", { type: "button", class: "chip", onclick: function () { input.value = example; calculate(); } }, example);
      })));
      el.appendChild(E("label", { class: "check" }, degrees, E("span", {}, "Trigonometry in degrees (uncheck for radians)")));
      el.appendChild(output);
      el.appendChild(note);
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: function () { calculate(); commit(); } }, "Calculate"),
        copyButton(function () { return output.textContent; }, "Copy result"),
        E("button", { type: "button", class: "btn ghost", onclick: function () { input.value = ""; output.textContent = QT.t("—"); note.textContent = ""; history.textContent = ""; historyItems = []; } }, "Clear history")
      ));
      el.appendChild(E("h3", {}, "History"));
      el.appendChild(history);
    }
  });

  /* ------------------------------------------------------------------ *
   * Days until
   * ------------------------------------------------------------------ */
  QT.add({
    id: "days-until",
    name: "Days Until Date",
    cat: "time",
    icon: "⏳",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "days until, countdown to date, days between today and date, event countdown",
    desc: "Count the days, hours and minutes until any date, with a live countdown.",
    intro: "Choose a future date — a holiday, a deadline, a birthday — and see exactly how long is left. The countdown updates every second, and the same page tells you how many weeks and weekdays remain.",
    related: ["age-calculator", "date-calculator", "business-days"],
    render: function (el) {
      var date = E("input", { type: "date", "aria-label": "Target date" });
      var label = E("input", { placeholder: "What are you counting down to? (optional)", maxlength: "80", "aria-label": "Event name" });
      var out = E("div", { class: "countdown" });
      var detail = E("div", { class: "result-block" });
      var timer = 0;

      var nextYear = new Date();
      nextYear.setFullYear(nextYear.getFullYear() + 1);
      date.value = new Date(nextYear.getTime() - nextYear.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

      function targetTime() {
        var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.value);
        if (!match) return null;
        return new Date(+match[1], +match[2] - 1, +match[3], 23, 59, 59, 999).getTime();
      }

      function render() {
        clearInterval(timer);
        out.textContent = "";
        detail.textContent = "";
        var target = targetTime();
        if (target === null) { out.appendChild(E("p", { class: "hint" }, "Choose a date.")); return; }
        var now = Date.now();
        var diff = target - now;
        var past = diff < 0;
        var abs = Math.abs(diff);
        var days = Math.floor(abs / 86400000);
        var hours = Math.floor(abs / 3600000) % 24;
        var minutes = Math.floor(abs / 60000) % 60;
        var seconds = Math.floor(abs / 1000) % 60;

        out.appendChild(E("p", { class: "countdown-label" }, (label.value.trim() || QT.t("Target date")) + (past ? QT.t("was") : QT.t("is in"))));
        out.appendChild(E("div", { class: "countdown-grid" },
          [["Days", days], ["Hours", hours], ["Minutes", minutes], ["Seconds", seconds]].map(function (pair) {
            return E("div", { class: "countdown-cell" }, E("span", { class: "countdown-value" }, nf(pair[1], 0)), E("span", { class: "countdown-unit" }, pair[0]));
          })
        ));
        var weekdays = 0;
        var cursor = new Date(Math.min(now, target));
        cursor.setHours(0, 0, 0, 0);
        var end = new Date(Math.max(now, target));
        end.setHours(0, 0, 0, 0);
        while (cursor < end) {
          cursor.setDate(cursor.getDate() + 1);
          var day = cursor.getDay();
          if (day !== 0 && day !== 6) weekdays += 1;
        }
        detail.appendChild(kv([
          ["Total days", nf(days)],
          ["Total weeks", QT.quantity(Math.floor(days / 7), "week") + " " + QT.quantity(days % 7, "day")],
          ["Weekdays remaining", nf(weekdays)],
          ["Target date", QT.formatDate(new Date(target), { weekday: "long", year: "numeric", month: "long", day: "numeric" })]
        ], "compact"));

        timer = setInterval(function () {
          var remaining = target - Date.now();
          var negative = remaining < 0;
          var value = Math.abs(remaining);
          var cells = out.querySelectorAll(".countdown-value");
          if (cells.length === 4) {
            cells[0].textContent = nf(Math.floor(value / 86400000), 0);
            cells[1].textContent = nf(Math.floor(value / 3600000) % 24, 0);
            cells[2].textContent = nf(Math.floor(value / 60000) % 60, 0);
            cells[3].textContent = nf(Math.floor(value / 1000) % 60, 0);
            var heading = out.querySelector(".countdown-label");
            if (heading) heading.textContent = (label.value.trim() || QT.t("Target date")) + (negative ? QT.t("was") : QT.t("is in"));
          }
        }, 1000);
      }

      date.addEventListener("change", render);
      label.addEventListener("input", render);
      el.appendChild(row(F("Target date", date), F("Event name", label)));
      el.appendChild(out);
      el.appendChild(detail);
      render();
    }
  });

  /* ------------------------------------------------------------------ *
   * Business days
   * ------------------------------------------------------------------ */
  QT.add({
    id: "business-days",
    name: "Business Days Calculator",
    cat: "time",
    icon: "💼",
    added: "2026-11-30",
    updated: "2026-12-07",
    kw: "business days calculator, business days between dates, working days, weekdays between dates, holiday dates",
    desc: "Count business days between two dates, excluding weekends and holiday dates you enter.",
    intro: "Count Monday-through-Friday business days between two dates. Saturdays and Sundays are excluded automatically; enter holiday dates in YYYY-MM-DD format to exclude them, and choose whether the end date counts.",
    related: ["date-calculator", "days-until", "age-calculator"],
    render: function (el) {
      var start = E("input", { type: "date" });
      var end = E("input", { type: "date" });
      var includeEnd = E("input", { type: "checkbox", class: "checkbox" });
      var holidays = E("textarea", { class: "area", placeholder: "2026-12-25\n2027-01-01", "aria-label": "Holidays" });
      var out = E("div", { class: "result-block" });

      var today = new Date();
      start.value = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      var later = new Date(today.getTime() + 14 * 86400000);
      end.value = new Date(later.getTime() - later.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

      function parse(value) {
        var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
        return match ? new Date(Date.UTC(+match[1], +match[2] - 1, +match[3])) : null;
      }

      function calculate() {
        out.textContent = "";
        var a = parse(start.value), b = parse(end.value);
        if (!a || !b) { out.appendChild(E("p", { class: "hint" }, "Choose both dates.")); return; }
        var from = Math.min(a.getTime(), b.getTime());
        var to = Math.max(a.getTime(), b.getTime());
        if ((to - from) / 86400000 > 365 * 60) { out.appendChild(E("p", { class: "msg er" }, "Please use a range shorter than 60 years.")); return; }
        var holidaySet = {};
        holidays.value.split(/\r?\n/).forEach(function (line) {
          var date = parse(line.trim());
          if (date) holidaySet[date.getTime()] = true;
        });
        var business = 0, weekend = 0, holidayCount = 0, total = 0;
        var cursor = new Date(from);
        while (cursor.getTime() < to || (includeEnd.checked && cursor.getTime() === to)) {
          total += 1;
          var day = cursor.getUTCDay();
          if (day === 0 || day === 6) weekend += 1;
          else if (holidaySet[cursor.getTime()]) holidayCount += 1;
          else business += 1;
          cursor.setUTCDate(cursor.getUTCDate() + 1);
        }
        out.appendChild(E("p", { class: "big-result" }, QT.quantity(business, "businessDay")));
        out.appendChild(kv([
          ["Calendar days counted", nf(total)],
          ["Weekend days", nf(weekend)],
          ["Holidays excluded", nf(holidayCount)],
          ["Start", QT.formatDate(new Date(from), { timeZone: "UTC", weekday: "long", year: "numeric", month: "long", day: "numeric" })],
          ["End", QT.formatDate(new Date(to), { timeZone: "UTC", weekday: "long", year: "numeric", month: "long", day: "numeric" })]
        ], "compact"));
      }

      [start, end, includeEnd, holidays].forEach(function (node) {
        node.addEventListener("input", QT.debounce(calculate, 150));
        node.addEventListener("change", calculate);
      });
      el.appendChild(row(F("Start date", start), F("End date", end)));
      el.appendChild(E("label", { class: "check" }, includeEnd, E("span", {}, "Count the end date as well")));
      el.appendChild(F("Holidays to exclude", holidays, "One date per line in YYYY-MM-DD format. Weekends are always excluded."));
      el.appendChild(out);
      calculate();
    }
  });
})();

/*!
 * Part 3: design, image, PDF and everyday tools.
 */
(function () {
  "use strict";
  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, num = QT.num, nf = QT.nf, bytes = QT.bytes;
  var row = QT.row, stats = QT.stats, kv = QT.kv, copyButton = QT.copyButton, dl = QT.dl;

  /* ------------------------------------------------------------------ *
   * Gradient generator
   * ------------------------------------------------------------------ */
  QT.add({
    id: "gradient-generator",
    name: "CSS Gradient Generator",
    cat: "design",
    icon: "🌈",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "css gradient generator, linear gradient, radial gradient, conic gradient, background",
    desc: "Build linear, radial and conic CSS gradients with live preview and copyable code.",
    intro: "Choose a gradient type, add colour stops and drag their positions. The preview updates instantly and the CSS is ready to paste into a stylesheet. Every value is plain CSS, so there is nothing to install.",
    related: ["palette-generator", "box-shadow-generator", "color-converter"],
    render: function (el) {
      var type = E("select", { "aria-label": "Gradient type" },
        E("option", { value: "linear" }, "Linear"),
        E("option", { value: "radial" }, "Radial"),
        E("option", { value: "conic" }, "Conic")
      );
      var angle = E("input", { type: "range", min: "0", max: "360", value: "135", class: "range", "aria-label": "Angle" });
      var angleLabel = E("output", { class: "range-value" }, "135°");
      var preview = E("div", { class: "gradient-preview" });
      var output = E("textarea", { class: "area code", readonly: "", "aria-label": "CSS" });
      var stopsWrap = E("div", { class: "stops" });
      var stops = [
        { color: "#4f46e5", position: 0 },
        { color: "#06b6d4", position: 100 }
      ];

      function css() {
        var list = stops.slice().sort(function (a, b) { return a.position - b.position; })
          .map(function (stop) { return stop.color + " " + stop.position + "%"; }).join(", ");
        if (type.value === "linear") return "linear-gradient(" + angle.value + "deg, " + list + ")";
        if (type.value === "radial") return "radial-gradient(circle at 50% 50%, " + list + ")";
        return "conic-gradient(from " + angle.value + "deg at 50% 50%, " + list + ")";
      }

      function drawStops() {
        stopsWrap.textContent = "";
        stops.forEach(function (stop, index) {
          var color = E("input", { type: "color", value: stop.color, "aria-label": "Stop " + (index + 1) + " colour" });
          var position = E("input", { type: "range", min: "0", max: "100", value: String(stop.position), class: "range", "aria-label": "Stop " + (index + 1) + " position" });
          var positionLabel = E("output", { class: "range-value" }, stop.position + "%");
          color.addEventListener("input", function () { stop.color = color.value; update(); });
          position.addEventListener("input", function () {
            stop.position = parseInt(position.value, 10);
            positionLabel.textContent = stop.position + QT.t("%");
            update();
          });
          stopsWrap.appendChild(E("div", { class: "stop-row" },
            color, position, positionLabel,
            E("button", { type: "button", class: "btn small ghost", disabled: stops.length <= 2, "aria-label": "Remove stop " + (index + 1), onclick: function () {
              stops.splice(index, 1); drawStops(); update();
            } }, "✕")
          ));
        });
      }

      function update() {
        var value = css();
        preview.style.background = value;
        output.value = "background: " + value + ";";
        angleLabel.textContent = angle.value + QT.t("°");
        angle.disabled = type.value === "radial";
      }

      type.addEventListener("change", update);
      angle.addEventListener("input", update);

      el.appendChild(row(F("Type", type)));
      el.appendChild(E("div", { class: "field" }, E("div", { class: "field-head" }, E("span", { class: "field-label" }, "Angle"), angleLabel), angle));
      el.appendChild(stopsWrap);
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          if (stops.length >= 5) { QT.toast("Five stops is the maximum"); return; }
          stops.push({ color: QT.hslToHex(Math.random() * 360, 70, 55), position: 50 });
          drawStops(); update();
        } }, "Add colour stop"),
        E("button", { type: "button", class: "btn", onclick: function () {
          stops = [
            { color: QT.hslToHex(Math.random() * 360, 75, 55), position: 0 },
            { color: QT.hslToHex(Math.random() * 360, 75, 45), position: 100 }
          ];
          drawStops(); update();
        } }, "Random gradient"),
        copyButton(function () { return output.value; }, "Copy CSS")
      ));
      el.appendChild(preview);
      el.appendChild(F("CSS", output));
      drawStops();
      update();
    }
  });

  /* ------------------------------------------------------------------ *
   * Box shadow
   * ------------------------------------------------------------------ */
  QT.add({
    id: "box-shadow-generator",
    name: "CSS Box Shadow Generator",
    cat: "design",
    icon: "🪟",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "box shadow generator, css shadow, drop shadow, inset shadow",
    desc: "Design a CSS box-shadow with sliders and copy the finished rule.",
    intro: "Adjust the offset, blur, spread, colour and opacity to create a soft card shadow or a hard offset shadow. The preview sits on a neutral background so you can judge the result, and the CSS rule is generated as you drag.",
    related: ["gradient-generator", "palette-generator", "contrast-checker"],
    render: function (el) {
      var x = E("input", { type: "range", min: "-50", max: "50", value: "0", class: "range", "aria-label": "Horizontal offset" });
      var y = E("input", { type: "range", min: "-50", max: "50", value: "18", class: "range", "aria-label": "Vertical offset" });
      var blur = E("input", { type: "range", min: "0", max: "100", value: "35", class: "range", "aria-label": "Blur" });
      var spread = E("input", { type: "range", min: "-30", max: "50", value: "-8", class: "range", "aria-label": "Spread" });
      var opacity = E("input", { type: "range", min: "0", max: "100", value: "25", class: "range", "aria-label": "Opacity" });
      var color = E("input", { type: "color", value: "#1e1b4b", "aria-label": "Shadow colour" });
      var inset = E("input", { type: "checkbox", class: "checkbox" });
      var preview = E("div", { class: "shadow-stage" }, E("div", { class: "shadow-box" }, "Preview"));
      var output = E("textarea", { class: "area code", readonly: "", "aria-label": "CSS" });
      var labels = {};
      var sliders = [["x", x, "px"], ["y", y, "px"], ["blur", blur, "px"], ["spread", spread, "px"], ["opacity", opacity, "%"]];

      function update() {
        var rgb = QT.hexToRgb(color.value);
        var rgba = "rgba(" + rgb.r + ", " + rgb.g + ", " + rgb.b + ", " + (parseInt(opacity.value, 10) / 100) + ")";
        var value = (inset.checked ? "inset " : "") + x.value + "px " + y.value + "px " + blur.value + "px " + spread.value + "px " + rgba;
        preview.firstChild.style.boxShadow = value;
        output.value = "box-shadow: " + value + ";";
        sliders.forEach(function (pair) {
          if (labels[pair[0]]) labels[pair[0]].textContent = pair[1].value + pair[2];
        });
      }

      var controls = E("div", { class: "slider-grid" });
      sliders.forEach(function (pair) {
        var label = E("output", { class: "range-value" }, pair[1].value + pair[2]);
        labels[pair[0]] = label;
        controls.appendChild(E("div", { class: "field" },
          E("div", { class: "field-head" }, E("span", { class: "field-label" }, pair[0].charAt(0).toUpperCase() + pair[0].slice(1)), label),
          pair[1]
        ));
      });

      [x, y, blur, spread, opacity, color, inset].forEach(function (node) {
        node.addEventListener("input", update);
        node.addEventListener("change", update);
      });

      el.appendChild(controls);
      el.appendChild(row(F("Shadow colour", color)));
      el.appendChild(E("label", { class: "check" }, inset, E("span", {}, "Inset shadow")));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn", onclick: function () {
          x.value = "0"; y.value = "10"; blur.value = "15"; spread.value = "-3"; opacity.value = "20"; inset.checked = false;
          update();
        } }, "Soft card"),
        E("button", { type: "button", class: "btn", onclick: function () {
          x.value = "8"; y.value = "8"; blur.value = "0"; spread.value = "0"; opacity.value = "100"; color.value = "#111827"; inset.checked = false;
          update();
        } }, "Hard offset"),
        copyButton(function () { return output.value; }, "Copy CSS")
      ));
      el.appendChild(preview);
      el.appendChild(F("CSS", output));
      update();
    }
  });

  /* ------------------------------------------------------------------ *
   * Image filters
   * ------------------------------------------------------------------ */
  QT.add({
    id: "image-filters",
    name: "Image Filters",
    cat: "image",
    icon: "🎛️",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "image filters, photo editor, brightness, contrast, grayscale, sepia, blur, hue rotate",
    desc: "Adjust brightness, contrast, saturation, blur and more, then download the edited image.",
    intro: "Apply CSS-style filters to a photo and watch the preview change in real time. The download bakes the same filter into a new image with the browser canvas. Your photo is never uploaded; all processing happens on this device.",
    related: ["image-tool", "image-crop-rotate", "image-watermark"],
    render: function (el) {
      var out = OUT();
      var preview = E("img", { class: "filter-preview", alt: "Filtered preview" });
      var loader = QT.IMG({
        onload: function (img, file) {
          image = img;
          preview.src = img.src;
          M(out, "Loaded " + img.naturalWidth + " × " + img.naturalHeight + " px (" + bytes(file.size) + ")", "ok");
          update();
        },
        onerror: function (message) { image = null; M(out, message, "er"); }
      });
      var image = null;
      var values = {
        brightness: [100, "%", 0, 200],
        contrast: [100, "%", 0, 200],
        saturate: [100, "%", 0, 200],
        grayscale: [0, "%", 0, 100],
        sepia: [0, "%", 0, 100],
        blur: [0, "px", 0, 20],
        hue: [0, "deg", 0, 360],
        invert: [0, "%", 0, 100]
      };
      var sliders = {};

      function filterString() {
        return "brightness(" + sliders.brightness.value + "%) contrast(" + sliders.contrast.value + "%) saturate(" + sliders.saturate.value + "%) grayscale(" + sliders.grayscale.value + "%) sepia(" + sliders.sepia.value + "%) blur(" + sliders.blur.value + "px) hue-rotate(" + sliders.hue.value + "deg) invert(" + sliders.invert.value + "%)";
      }

      function update() {
        preview.style.filter = filterString();
      }

      var grid = E("div", { class: "slider-grid" });
      Object.keys(values).forEach(function (name) {
        var config = values[name];
        var input = E("input", { type: "range", min: String(config[2]), max: String(config[3]), value: String(config[0]), class: "range", "aria-label": name });
        var label = E("output", { class: "range-value" }, config[0] + config[1]);
        sliders[name] = input;
        input.addEventListener("input", function () {
          label.textContent = input.value + config[1];
          update();
        });
        grid.appendChild(E("div", { class: "field" },
          E("div", { class: "field-head" }, E("span", { class: "field-label" }, name.charAt(0).toUpperCase() + name.slice(1)), label),
          input
        ));
      });

      function download() {
        if (!image) { M(out, "Choose an image first.", "er"); return; }
        var canvas = document.createElement("canvas");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        var ctx = canvas.getContext("2d");
        if (ctx.filter !== undefined) ctx.filter = filterString();
        ctx.drawImage(image, 0, 0);
        canvas.toBlob(function (blob) {
          if (!blob) { M(out, "Your browser could not create the image.", "er"); return; }
          dl(blob, "filtered.png");
          M(out, "Saved a " + canvas.width + " × " + canvas.height + " px PNG (" + bytes(blob.size) + ").", "ok");
        }, "image/png");
      }

      el.appendChild(F("Image file", loader.input));
      el.appendChild(E("div", { class: "filter-stage" }, preview));
      el.appendChild(grid);
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: download }, "Download filtered image"),
        E("button", { type: "button", class: "btn", onclick: function () {
          Object.keys(values).forEach(function (name) { sliders[name].value = String(values[name][0]); });
          Object.keys(values).forEach(function (name) {
            sliders[name].parentNode.querySelector(".range-value").textContent = values[name][0] + values[name][1];
          });
          update();
        } }, "Reset filters"),
        copyButton(function () { return "filter: " + filterString() + ";"; }, "Copy CSS filter")
      ));
      el.appendChild(out);
    }
  });

  /* ------------------------------------------------------------------ *
   * Image to Base64
   * ------------------------------------------------------------------ */
  QT.add({
    id: "image-to-base64",
    name: "Image to Base64 Converter",
    cat: "image",
    icon: "🖇️",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "image to base64, data uri, base64 image, embed image css, inline image",
    desc: "Turn an image into a Base64 data URI, or preview and save an image from a data URI.",
    intro: "A data URI embeds an image directly in HTML or CSS, which avoids one request but makes the file larger and uncacheable. This converter produces the exact string and shows the CSS and HTML snippets, all locally. The second panel goes the other way: paste a data URI to preview and save the image.",
    related: ["base64", "image-tool", "image-filters"],
    render: function (el) {
      var file = E("input", { type: "file", class: "file", accept: "image/*", "aria-label": "Image file" });
      var output = E("textarea", { class: "area code", readonly: "", "aria-label": "Data URI" });
      var info = E("p", { class: "hint" });
      var snippets = E("div", { class: "snippets" });
      var preview = E("img", { class: "preview", alt: "Preview" });

      file.addEventListener("change", function () {
        var selected = file.files && file.files[0];
        if (!selected) return;
        if (selected.size > 10 * 1024 * 1024) { info.textContent = QT.t("Use an image under 10 MB for a data URI."); return; }
        var reader = new FileReader();
        reader.onload = function () {
          output.value = reader.result;
          preview.src = reader.result;
          var base64 = String(reader.result).split(",")[1] || "";
          info.textContent = selected.name + QT.t(" · ") + bytes(selected.size) + QT.t(" → ") + bytes(base64.length) + QT.t(" of Base64 text (about 33% larger than the file).");
          snippets.textContent = "";
          snippets.appendChild(E("div", { class: "snippet" },
            E("span", { class: "snippet-label" }, "CSS"),
            E("code", {}, "background-image: url(\"" + reader.result.slice(0, 40) + "…\");"),
            copyButton(function () { return "background-image: url(\"" + reader.result + "\");"; }, "Copy")
          ));
          snippets.appendChild(E("div", { class: "snippet" },
            E("span", { class: "snippet-label" }, "HTML"),
            E("code", {}, "<img src=\"" + reader.result.slice(0, 40) + "…\" alt=\"\">"),
            copyButton(function () { return "<img src=\"" + reader.result + "\" alt=\"\">"; }, "Copy")
          ));
        };
        reader.readAsDataURL(selected);
      });

      var pasted = E("textarea", { class: "area code", placeholder: "data:image/png;base64,…", "aria-label": "Data URI input" });
      var decoded = E("img", { class: "preview", alt: "Decoded preview" });
      var decodeInfo = E("p", { class: "hint" });
      var decodeButton = E("button", { type: "button", class: "btn", onclick: function () {
        var value = pasted.value.trim();
        if (!/^data:image\/[a-z0-9.+-]+;base64,/i.test(value)) { decodeInfo.textContent = QT.t("Paste a data URI that starts with data:image/…;base64,"); return; }
        decoded.src = value;
        decodeInfo.textContent = QT.t("Decoded ") + bytes(value.length) + QT.t(" of Base64 text.");
        var link = E("a", { class: "btn", href: value, download: "decoded-image" });
        decodeInfo.appendChild(document.createTextNode(" "));
        decodeInfo.appendChild(link);
        link.textContent = QT.t("Download image");
      } }, "Preview & save");

      el.appendChild(F("Image file", file, "Up to 10 MB. The image is read locally with FileReader."));
      el.appendChild(E("div", { class: "preview-wrap" }, preview));
      el.appendChild(info);
      el.appendChild(F("Data URI", output));
      el.appendChild(E("div", { class: "tool-actions" }, copyButton(function () { return output.value; }, "Copy data URI")));
      el.appendChild(snippets);
      el.appendChild(E("h3", {}, "Data URI → image"));
      el.appendChild(F("Paste a data URI", pasted));
      el.appendChild(E("div", { class: "tool-actions" }, decodeButton));
      el.appendChild(decodeInfo);
      el.appendChild(E("div", { class: "preview-wrap" }, decoded));
    }
  });

  /* ------------------------------------------------------------------ *
   * PDF rotate
   * ------------------------------------------------------------------ */
  QT.add({
    id: "pdf-rotate",
    name: "Rotate PDF Pages",
    cat: "pdf",
    icon: "🔄",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "rotate pdf, turn pdf pages, fix scanned pdf orientation, pdf rotate 90",
    desc: "Rotate all or selected PDF pages by 90°, 180° or 270° and download the result.",
    intro: "Scanned documents often arrive sideways. Choose an angle and either rotate every page or only the pages you list, then download a corrected copy. The PDF is processed on your device by the bundled engine.",
    related: ["pdf-merge", "pdf-extract-pages", "images-to-pdf"],
    render: function (el) {
      var file = QT.pdfFile(false);
      var pages = E("input", { placeholder: "All pages, or e.g. 1-3,7", "aria-label": "Pages" });
      var angle = E("select", { "aria-label": "Rotation" },
        E("option", { value: "90" }, "90° clockwise"),
        E("option", { value: "180" }, "180°"),
        E("option", { value: "270" }, "90° anticlockwise")
      );
      var out = OUT();

      async function run() {
        var selected = file.files && file.files[0];
        if (!selected) { M(out, "Choose a PDF file first.", "er"); return; }
        try {
          M(out, "Loading the PDF engine…");
          var PDFLib = await QT.PDFL();
          var doc;
          try {
            doc = await PDFLib.PDFDocument.load(await selected.arrayBuffer());
          } catch (err) {
            throw new Error("This PDF could not be read. It may be damaged or password-protected.");
          }
          var total = doc.getPageCount();
          var indices = pages.value.trim() ? QT.parseRanges(pages.value, total) : doc.getPageIndices();
          if (!indices) throw new Error("Enter pages such as 1-3,7. This PDF has " + total + " pages.");
          var rotation = parseInt(angle.value, 10);
          indices.forEach(function (index) {
            var page = doc.getPage(index);
            var current = page.getRotation().angle || 0;
            page.setRotation(PDFLib.degrees((current + rotation) % 360));
          });
          var result = await doc.save();
          dl(new Blob([result], { type: "application/pdf" }), "rotated.pdf");
          M(out, "Rotated " + indices.length + " page" + (indices.length === 1 ? "" : "s") + " by " + rotation + "° (" + bytes(result.byteLength) + ").", "ok");
        } catch (err) {
          M(out, err.message || "The PDF could not be rotated.", "er");
        }
      }

      el.appendChild(F("PDF file", file));
      el.appendChild(row(F("Pages", pages, "Leave empty to rotate every page."), F("Rotation", angle)));
      el.appendChild(E("div", { class: "tool-actions" }, E("button", { type: "button", class: "btn primary", onclick: run }, "Rotate & download")));
      el.appendChild(out);
    }
  });

  /* ------------------------------------------------------------------ *
   * Password strength
   * ------------------------------------------------------------------ */
  QT.add({
    id: "password-strength",
    name: "Password Strength Checker",
    cat: "life",
    icon: "🛡️",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "password strength, password checker, entropy, crack time, secure password test",
    desc: "Estimate a password's strength, entropy and crack time without sending it anywhere.",
    intro: "This checker estimates how many guesses an attacker would need, based on length and the character types used, and turns that into an approximate cracking time. It also flags obvious patterns such as repeated characters, sequences and well-known passwords. Everything is calculated in your browser.",
    related: ["password-generator", "hash-generator", "uuid-generator"],
    render: function (el) {
      var input = E("input", { type: "password", class: "input", autocomplete: "off", "aria-label": "Password" });
      var show = E("input", { type: "checkbox", class: "checkbox" });
      var out = E("div", { class: "result-block" });
      var meter = E("div", { class: "meter" });
      var COMMON = ["password", "123456", "123456789", "qwerty", "abc123", "password1", "111111", "123123", "letmein", "welcome", "admin", "iloveyou", "monkey", "dragon", "football", "master", "sunshine", "princess", "login", "passw0rd", "qwerty123", "1q2w3e4r", "000000", "654321", "superman", "batman"];

      function humanTime(seconds) {
        if (!isFinite(seconds)) return "practically forever";
        if (seconds < 1) return "less than a second";
        var units = [[31557600, "year"], [2629800, "month"], [86400, "day"], [3600, "hour"], [60, "minute"], [1, "second"]];
        for (var i = 0; i < units.length; i++) {
          if (seconds >= units[i][0]) {
            var value = seconds / units[i][0];
            var rounded = value >= 100 ? nf(Math.round(value), 0) : value >= 10 ? nf(value, 1) : nf(value, 2);
            return rounded + " " + units[i][1] + (Number(rounded) === 1 ? "" : "s");
          }
        }
        return "less than a second";
      }

      function evaluate() {
        var value = input.value;
        out.textContent = "";
        meter.textContent = "";
        if (!value) {
          out.appendChild(E("p", { class: "hint" }, "Type a password to see how strong it is. It never leaves this page."));
          return;
        }
        var pool = 0;
        if (/[a-z]/.test(value)) pool += 26;
        if (/[A-Z]/.test(value)) pool += 26;
        if (/[0-9]/.test(value)) pool += 10;
        if (/[^A-Za-z0-9]/.test(value)) pool += 33;
        if (/[^\x00-\x7F]/.test(value)) pool += 100;
        var entropy = value.length * Math.log2(Math.max(pool, 1));
        var common = COMMON.indexOf(value.toLowerCase()) !== -1;
        var repeated = /(.)\1{2,}/.test(value);
        var sequence = /(012|123|234|345|456|567|678|789|abc|bcd|cde|def|qwe|wer|ert|asd|sdf)/i.test(value);
        var penalty = (common ? 40 : 0) + (repeated ? 8 : 0) + (sequence ? 8 : 0);
        entropy = Math.max(0, entropy - penalty);
        var guesses = Math.pow(2, entropy);
        var seconds = guesses / 2 / 1e10; // 10 billion guesses per second, offline attack
        var label = entropy < 30 ? "Very weak" : entropy < 50 ? "Weak" : entropy < 70 ? "Fair" : entropy < 90 ? "Strong" : "Very strong";
        var tone = entropy < 50 ? "bad" : entropy < 70 ? "warn" : "good";

        meter.appendChild(E("span", { class: "meter-bar " + tone, style: "width:" + Math.min(100, entropy) + "%" }));
        out.appendChild(E("p", { class: "big-result" }, label));
        out.appendChild(kv([
          ["Estimated entropy", Math.round(entropy) + " bits"],
          ["Character pool", String(pool) + " possible characters"],
          ["Length", value.length + " characters"],
          ["Offline crack time", humanTime(seconds)],
          ["Online crack time (100 guesses/hour)", humanTime(seconds * 1e8)]
        ], "compact"));

        var advice = [];
        if (value.length < 12) advice.push("Use at least 12 characters — length matters more than symbols.");
        if (pool < 60) advice.push("Mix upper and lower case, numbers and symbols.");
        if (common) advice.push("This is one of the most common passwords in the world. Change it immediately.");
        if (repeated) advice.push("Avoid repeating the same character three or more times.");
        if (sequence) advice.push("Avoid keyboard runs and sequences such as 1234 or qwerty.");
        if (!advice.length) advice.push("Good length and variety. Use a unique password for every account and a password manager.");
        out.appendChild(E("ul", { class: "advice" }, advice.map(function (text) { return E("li", {}, text); })));
      }

      input.addEventListener("input", QT.debounce(evaluate, 120));
      show.addEventListener("change", function () { input.type = show.checked ? "text" : "password"; });

      el.appendChild(F("Password", input));
      el.appendChild(E("label", { class: "check" }, show, E("span", {}, "Show password")));
      el.appendChild(meter);
      el.appendChild(out);
      evaluate();
    }
  });

  /* ------------------------------------------------------------------ *
   * Random picker
   * ------------------------------------------------------------------ */
  QT.add({
    id: "random-picker",
    name: "Random Name Picker & Dice",
    cat: "life",
    icon: "🎯",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "random name picker, random picker, raffle, dice roller, coin flip, random choice",
    desc: "Pick random names from a list, roll dice or flip a coin, all with secure randomness.",
    intro: "Paste one name or item per line, choose how many to pick and draw a winner. Winners can be removed from the list so the next draw is different. The dice and coin sections use the same cryptographic random source, which is better than a quick Math.random for a public draw.",
    related: ["random-number-generator", "password-generator", "qr-code-generator"],
    render: function (el) {
      var list = E("textarea", { class: "area", placeholder: "Alice\nBob\nCharlie\nDiana", "aria-label": "Names" });
      var count = E("input", { type: "number", min: "1", max: "100", value: "1", "aria-label": "How many to pick" });
      var unique = E("input", { type: "checkbox", class: "checkbox" });
      unique.checked = true;
      var removeWinners = E("input", { type: "checkbox", class: "checkbox" });
      var result = E("div", { class: "picker-result", "aria-live": "polite" });
      var remaining = E("p", { class: "hint" });

      function randomInt(max) {
        var buffer = new Uint32Array(1);
        var limit = Math.floor(4294967296 / max) * max;
        var value;
        do { crypto.getRandomValues(buffer); value = buffer[0]; } while (value >= limit);
        return value % max;
      }

      function names() {
        return list.value.split(/\r?\n/).map(function (line) { return line.trim(); }).filter(Boolean);
      }

      function pick() {
        var pool = names();
        result.textContent = "";
        if (!pool.length) { result.appendChild(E("p", { class: "hint" }, "Add at least one name.")); return; }
        var amount = Math.max(1, Math.min(100, parseInt(count.value, 10) || 1));
        if (unique.checked && amount > pool.length) { result.appendChild(E("p", { class: "msg er" }, "There are only " + pool.length + " names in the list.")); return; }
        var chosen = [];
        var working = pool.slice();
        for (var i = 0; i < amount && working.length; i++) {
          var index = randomInt(working.length);
          chosen.push(working[index]);
          if (unique.checked) working.splice(index, 1);
        }
        chosen.forEach(function (name, index) {
          result.appendChild(E("div", { class: "winner" + (index === 0 ? " first" : "") }, name));
        });
        if (removeWinners.checked) {
          var winners = {};
          chosen.forEach(function (name) { winners[name] = true; });
          list.value = pool.filter(function (name) { return !winners[name]; }).join("\n");
        }
        remaining.textContent = names().length + QT.t(" name") + (names().length === 1 ? "" : QT.t("s")) + QT.t(" left in the list.");
      }

      /* Dice */
      var diceCount = E("select", { "aria-label": "Number of dice" }, [1, 2, 3, 4, 5, 6].map(function (n) { return E("option", { value: String(n), selected: n === 2 }, String(n) + " dice"); }));
      var sides = E("select", { "aria-label": "Sides" }, [4, 6, 8, 10, 12, 20].map(function (n) { return E("option", { value: String(n), selected: n === 6 }, "d" + n); }));
      var diceOut = E("div", { class: "dice-result" });
      var coinOut = E("div", { class: "dice-result" });

      function roll() {
        diceOut.textContent = "";
        var total = 0;
        for (var i = 0; i < parseInt(diceCount.value, 10); i++) {
          var value = randomInt(parseInt(sides.value, 10)) + 1;
          total += value;
          diceOut.appendChild(E("span", { class: "die" }, String(value)));
        }
        diceOut.appendChild(E("span", { class: "die-total" }, "Total " + total));
      }
      function flip() {
        coinOut.textContent = "";
        coinOut.appendChild(E("span", { class: "coin" }, randomInt(2) ? "Heads" : "Tails"));
      }

      el.appendChild(F("Names or items (one per line)", list));
      el.appendChild(row(F("How many to pick", count)));
      el.appendChild(E("div", { class: "check-row" },
        E("label", { class: "check" }, unique, E("span", {}, "No repeats in one draw")),
        E("label", { class: "check" }, removeWinners, E("span", {}, "Remove winners from the list"))
      ));
      el.appendChild(E("div", { class: "tool-actions" }, E("button", { type: "button", class: "btn primary", onclick: pick }, "Pick at random")));
      el.appendChild(result);
      el.appendChild(remaining);
      el.appendChild(E("h3", {}, "Dice"));
      el.appendChild(E("div", { class: "row" }, F("Dice", diceCount), F("Sides", sides)));
      el.appendChild(E("div", { class: "tool-actions" }, E("button", { type: "button", class: "btn", onclick: roll }, "Roll dice")));
      el.appendChild(diceOut);
      el.appendChild(E("h3", {}, "Coin"));
      el.appendChild(E("div", { class: "tool-actions" }, E("button", { type: "button", class: "btn", onclick: flip }, "Flip a coin")));
      el.appendChild(coinOut);
      remaining.textContent = QT.t("0 names in the list.");
    }
  });

  /* ------------------------------------------------------------------ *
   * Text to speech
   * ------------------------------------------------------------------ */
  QT.add({
    id: "text-to-speech",
    name: "Text to Speech",
    cat: "productivity",
    icon: "🔊",
    added: "2026-11-30",
    updated: "2026-11-30",
    kw: "text to speech, read aloud, tts, speech synthesis, voice reader",
    desc: "Read text aloud with your browser's built-in voices, at your chosen speed and pitch.",
    intro: "Uses the speech synthesis voices installed on your device, so the text is not sent to a cloud service by this page. Voice availability and quality depend on your operating system and browser; some browsers offer only a few voices until more are installed.",
    related: ["word-counter", "text-cleaner", "stopwatch-timer"],
    render: function (el) {
      var text = E("textarea", { class: "area tall", placeholder: "Paste the text you want to hear…", "aria-label": "Text to read" });
      var voice = E("select", { "aria-label": "Voice" });
      var rate = E("input", { type: "range", min: "0.5", max: "2", step: "0.1", value: "1", class: "range", "aria-label": "Speed" });
      var rateLabel = E("output", { class: "range-value" }, "1×");
      var pitch = E("input", { type: "range", min: "0", max: "2", step: "0.1", value: "1", class: "range", "aria-label": "Pitch" });
      var pitchLabel = E("output", { class: "range-value" }, "1");
      var status = E("p", { class: "hint" });
      var supported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
      var voices = [];
      var utterance = null;

      function loadVoices() {
        if (!supported) return;
        voices = window.speechSynthesis.getVoices();
        voice.textContent = "";
        if (!voices.length) {
          voice.appendChild(E("option", { value: "" }, "No voices available"));
          return;
        }
        voices.forEach(function (item, index) {
          voice.appendChild(E("option", { value: String(index) }, item.name + " — " + item.lang + (item.default ? " (default)" : "")));
        });
        var preferred = voices.findIndex(function (item) { return /^en/i.test(item.lang) && item.default; });
        voice.selectedIndex = preferred >= 0 ? preferred : 0;
      }

      function speak() {
        if (!supported) { status.textContent = QT.t("This browser does not support speech synthesis."); return; }
        if (!text.value.trim()) { status.textContent = QT.t("Enter some text first."); return; }
        window.speechSynthesis.cancel();
        utterance = new SpeechSynthesisUtterance(text.value.slice(0, 20000));
        var chosen = voices[parseInt(voice.value, 10)];
        if (chosen) utterance.voice = chosen;
        utterance.rate = parseFloat(rate.value);
        utterance.pitch = parseFloat(pitch.value);
        utterance.onstart = function () { status.textContent = QT.t("Speaking…"); };
        utterance.onend = function () { status.textContent = QT.t("Finished."); };
        utterance.onerror = function (event) { status.textContent = QT.t("Speech stopped (") + event.error + QT.t(")."); };
        window.speechSynthesis.speak(utterance);
      }

      if (!supported) {
        status.textContent = QT.t("This browser does not support the Web Speech API. Try a recent Chrome, Edge or Safari.");
        el.appendChild(status);
        return;
      }

      loadVoices();
      if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
      rate.addEventListener("input", function () { rateLabel.textContent = rate.value + QT.t("×"); });
      pitch.addEventListener("input", function () { pitchLabel.textContent = pitch.value; });

      el.appendChild(F("Text to read", text, "Up to 20,000 characters are sent to the voice engine on your device."));
      el.appendChild(F("Voice", voice));
      el.appendChild(E("div", { class: "row" },
        E("div", { class: "field" }, E("div", { class: "field-head" }, E("span", { class: "field-label" }, "Speed"), rateLabel), rate),
        E("div", { class: "field" }, E("div", { class: "field-head" }, E("span", { class: "field-label" }, "Pitch"), pitchLabel), pitch)
      ));
      el.appendChild(E("div", { class: "tool-actions" },
        E("button", { type: "button", class: "btn primary", onclick: speak }, "Speak"),
        E("button", { type: "button", class: "btn", onclick: function () { window.speechSynthesis.pause(); status.textContent = QT.t("Paused."); } }, "Pause"),
        E("button", { type: "button", class: "btn", onclick: function () { window.speechSynthesis.resume(); status.textContent = QT.t("Resumed."); } }, "Resume"),
        E("button", { type: "button", class: "btn", onclick: function () { window.speechSynthesis.cancel(); status.textContent = QT.t("Stopped."); } }, "Stop")
      ));
      el.appendChild(status);
    }
  });
})();
