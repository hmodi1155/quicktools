/*!
 * Quicktoolls — US Real Estate Tools Runtime & UI Engine
 * 100% client-side, zero external dependencies, strict CSP compliant.
 */
(function () {
  "use strict";

  var CHART_COLORS = [
    "#4f46e5",
    "#0891b2",
    "#047857",
    "#d97706",
    "#7c3aed",
    "#dc2626",
    "#2563eb"
  ];

  function safeNum(v, fallback) {
    var n = typeof v === "number" ? v : parseFloat(String(v == null ? "" : v).replace(/[$,%\s,]/g, ""));
    if (!Number.isFinite(n)) return fallback == null ? 0 : fallback;
    return n;
  }

  function clampNum(n, min, max) {
    if (!Number.isFinite(n)) return min;
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  }

  function fmtUSD(n, decimals) {
    var val = Number.isFinite(n) ? n : 0;
    var d = decimals == null ? 0 : decimals;
    var sign = val < 0 ? "-" : "";
    var abs = Math.abs(val);
    return sign + "$" + abs.toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d
    });
  }

  function fmtUSD2(n) {
    return fmtUSD(n, 2);
  }

  function fmtPct(n, decimals) {
    var val = Number.isFinite(n) ? n : 0;
    var d = decimals == null ? 2 : decimals;
    return val.toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d
    }) + "%";
  }

  function fmtNum(n, decimals) {
    var val = Number.isFinite(n) ? n : 0;
    var d = decimals == null ? 2 : decimals;
    return val.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: d
    });
  }

  function fmtFixed(n, decimals) {
    var val = Number.isFinite(n) ? n : 0;
    var d = decimals == null ? 2 : decimals;
    return val.toLocaleString("en-US", {
      minimumFractionDigits: d,
      maximumFractionDigits: d
    });
  }

  function fmtMonths(months) {
    if (!Number.isFinite(months) || months <= 0) return "0 months";
    if (months > 1200) return "100+ years";
    var total = Math.round(months);
    var yrs = Math.floor(total / 12);
    var rem = total % 12;
    if (yrs === 0) return rem + (rem === 1 ? " month" : " months");
    if (rem === 0) return yrs + (yrs === 1 ? " year" : " years");
    return yrs + (yrs === 1 ? " yr " : " yrs ") + rem + (rem === 1 ? " mo" : " mos");
  }

  /**
   * Standard US fixed-rate monthly principal & interest payment formula.
   * Handles 0% interest rate and <= 0 loan/term gracefully.
   */
  function monthlyPI(principal, annualRatePct, termYears) {
    var P = Math.max(0, safeNum(principal, 0));
    var n = Math.max(1, Math.round(safeNum(termYears, 30) * 12));
    var r = Math.max(0, safeNum(annualRatePct, 0)) / 100 / 12;
    if (P <= 0) return 0;
    if (r === 0) return P / n;
    var factor = Math.pow(1 + r, n);
    return (P * r * factor) / (factor - 1);
  }

  /**
   * Max loan principal supported by a target monthly P&I payment.
   */
  function maxLoanFromPI(monthlyPayment, annualRatePct, termYears) {
    var M = Math.max(0, safeNum(monthlyPayment, 0));
    var n = Math.max(1, Math.round(safeNum(termYears, 30) * 12));
    var r = Math.max(0, safeNum(annualRatePct, 0)) / 100 / 12;
    if (M <= 0) return 0;
    if (r === 0) return M * n;
    var factor = Math.pow(1 + r, n);
    return M * (factor - 1) / (r * factor);
  }

  /**
   * Generates full monthly & annual amortization schedule with optional
   * extra monthly, annual, and one-time payments.
   */
  function buildAmortization(principal, annualRatePct, termYears, extraMonthly, extraAnnual, oneTimeExtra) {
    var P = Math.max(0, safeNum(principal, 0));
    var r = Math.max(0, safeNum(annualRatePct, 0)) / 100 / 12;
    var maxMonths = Math.max(1, Math.round(safeNum(termYears, 30) * 12));
    var basePayment = monthlyPI(P, annualRatePct, termYears);
    var extraM = Math.max(0, safeNum(extraMonthly, 0));
    var extraA = Math.max(0, safeNum(extraAnnual, 0));
    var extra1 = Math.max(0, safeNum(oneTimeExtra, 0));

    var balance = P;
    var totalInterest = 0;
    var totalPaid = 0;
    var months = [];
    var years = [];
    var yrPrincipal = 0;
    var yrInterest = 0;
    var yrPayment = 0;

    if (P <= 0) {
      return { basePayment: 0, monthsCount: 0, totalInterest: 0, totalPaid: 0, months: [], years: [] };
    }

    for (var m = 1; m <= maxMonths && balance > 0.005; m++) {
      var interest = balance * r;
      var scheduledPrincipal = basePayment - interest;
      if (scheduledPrincipal < 0) scheduledPrincipal = 0;
      var extra = extraM + (m === 1 ? extra1 : 0) + (m % 12 === 0 ? extraA : 0);
      var principalPay = scheduledPrincipal + extra;
      if (principalPay > balance) principalPay = balance;
      var payment = principalPay + interest;
      balance = Math.max(0, balance - principalPay);
      totalInterest += interest;
      totalPaid += payment;
      yrPrincipal += principalPay;
      yrInterest += interest;
      yrPayment += payment;

      months.push({
        month: m,
        payment: payment,
        principal: principalPay,
        interest: interest,
        balance: balance
      });

      if (m % 12 === 0 || balance <= 0.005 || m === maxMonths) {
        years.push({
          year: Math.ceil(m / 12),
          payment: yrPayment,
          principal: yrPrincipal,
          interest: yrInterest,
          balance: balance
        });
        yrPrincipal = 0;
        yrInterest = 0;
        yrPayment = 0;
      }
    }

    return {
      basePayment: basePayment,
      monthsCount: months.length,
      totalInterest: totalInterest,
      totalPaid: totalPaid,
      months: months,
      years: years
    };
  }

  /**
   * Remaining loan balance after k months of regular payments.
   */
  function remainingBalance(principal, annualRatePct, termYears, monthsElapsed) {
    var P = Math.max(0, safeNum(principal, 0));
    var n = Math.max(1, Math.round(safeNum(termYears, 30) * 12));
    var k = clampNum(Math.round(safeNum(monthsElapsed, 0)), 0, n);
    var r = Math.max(0, safeNum(annualRatePct, 0)) / 100 / 12;
    if (P <= 0 || k >= n) return 0;
    if (k === 0) return P;
    if (r === 0) return P * (1 - k / n);
    var fn = Math.pow(1 + r, n);
    var fk = Math.pow(1 + r, k);
    return P * (fn - fk) / (fn - 1);
  }

  function escHtml(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderStackedBarHtml(chart) {
    if (!chart || !Array.isArray(chart.segments)) return "";
    var valid = chart.segments.filter(function (s) { return s.value > 0; });
    var total = valid.reduce(function (sum, s) { return sum + s.value; }, 0);
    if (total <= 0) return "";
    var bars = valid.map(function (s, idx) {
      var pct = (s.value / total) * 100;
      var color = s.color || CHART_COLORS[idx % CHART_COLORS.length];
      return '<div class="re-bar-seg" style="width:' + pct.toFixed(2) + '%;background:' + color + '" title="' + escHtml(s.label + ": " + s.display) + '"></div>';
    }).join("");
    var legend = valid.map(function (s, idx) {
      var pct = (s.value / total) * 100;
      var color = s.color || CHART_COLORS[idx % CHART_COLORS.length];
      return '<span class="re-legend-item"><span class="re-legend-dot" style="background:' + color + '"></span>' +
        escHtml(s.label) + ": <b>" + escHtml(s.display) + "</b> (" + pct.toFixed(1) + "%)</span>";
    }).join("");
    return '<div class="re-chart-card"><p class="re-chart-title">' + escHtml(chart.title || "Cost Breakdown") + '</p>' +
      '<div class="re-bar-stack" role="img" aria-label="' + escHtml(chart.title || "Breakdown chart") + '">' + bars + '</div>' +
      '<div class="re-legend">' + legend + '</div></div>';
  }

  function renderBarComparisonHtml(chart) {
    if (!chart || !Array.isArray(chart.bars) || !chart.bars.length) return "";
    var maxVal = chart.bars.reduce(function (m, b) { return Math.max(m, Math.abs(b.value || 0)); }, 1);
    var rows = chart.bars.map(function (b, idx) {
      var pct = Math.min(100, Math.max(2, (Math.abs(b.value || 0) / maxVal) * 100));
      var color = b.color || CHART_COLORS[idx % CHART_COLORS.length];
      return '<div style="margin-bottom:10px">' +
        '<div style="display:flex;justify-content:space-between;font-size:.84rem;margin-bottom:4px">' +
        '<span>' + escHtml(b.label) + '</span><b>' + escHtml(b.display) + '</b></div>' +
        '<div style="height:12px;border-radius:999px;background:var(--border);overflow:hidden">' +
        '<div style="height:100%;width:' + pct.toFixed(1) + '%;background:' + color + ';border-radius:999px"></div></div></div>';
    }).join("");
    return '<div class="re-chart-card"><p class="re-chart-title">' + escHtml(chart.title || "Comparison") + '</p>' + rows + '</div>';
  }

  function renderLineChartHtml(chart) {
    if (!chart || !Array.isArray(chart.series) || !chart.series.length) return "";
    var width = 560, height = 210, padL = 62, padR = 16, padT = 16, padB = 30;
    var plotW = width - padL - padR;
    var plotH = height - padT - padB;
    var maxY = 0;
    var maxX = 1;
    chart.series.forEach(function (ser) {
      if (ser.points.length > maxX) maxX = ser.points.length;
      ser.points.forEach(function (pt) { if (pt.y > maxY) maxY = pt.y; });
    });
    if (maxY <= 0) maxY = 1;
    var gridLines = "";
    for (var i = 0; i <= 4; i++) {
      var gy = padT + (plotH * i) / 4;
      var val = maxY * (1 - i / 4);
      var lbl = val >= 1000000 ? "$" + (val / 1000000).toFixed(1) + "M" : (val >= 1000 ? "$" + Math.round(val / 1000) + "k" : fmtUSD(val));
      gridLines += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (width - padR) + '" y2="' + gy.toFixed(1) + '" stroke="currentColor" opacity="0.14" stroke-dasharray="3 3"/>';
      gridLines += '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" fill="currentColor" opacity="0.7">' + escHtml(lbl) + '</text>';
    }
    var paths = chart.series.map(function (ser, idx) {
      var color = ser.color || CHART_COLORS[idx % CHART_COLORS.length];
      var pts = ser.points.map(function (pt, pi) {
        var x = padL + (ser.points.length <= 1 ? plotW : (pi / (ser.points.length - 1)) * plotW);
        var y = padT + plotH - (Math.max(0, pt.y) / maxY) * plotH;
        return x.toFixed(1) + "," + y.toFixed(1);
      }).join(" ");
      return '<polyline fill="none" stroke="' + color + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" points="' + pts + '"/>';
    }).join("");
    var xLabels = "";
    var firstSeries = chart.series[0].points;
    if (firstSeries.length > 1) {
      var steps = Math.min(5, firstSeries.length - 1);
      for (var s = 0; s <= steps; s++) {
        var idx = Math.round((s / steps) * (firstSeries.length - 1));
        var xl = padL + (idx / (firstSeries.length - 1)) * plotW;
        xLabels += '<text x="' + xl.toFixed(1) + '" y="' + (height - 8) + '" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.7">' + escHtml(firstSeries[idx].x) + '</text>';
      }
    }
    var legend = chart.series.map(function (ser, idx) {
      var color = ser.color || CHART_COLORS[idx % CHART_COLORS.length];
      return '<span class="re-legend-item"><span class="re-legend-dot" style="background:' + color + '"></span>' + escHtml(ser.label) + '</span>';
    }).join("");
    return '<div class="re-chart-card"><p class="re-chart-title">' + escHtml(chart.title || "Projection") + '</p>' +
      '<svg class="re-svg-chart" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + escHtml(chart.title || "Chart") + '">' +
      gridLines + paths + xLabels + '</svg><div class="re-legend" style="margin-top:8px">' + legend + '</div></div>';
  }

  function renderChartHtml(chart) {
    if (!chart) return "";
    if (chart.type === "stacked") return renderStackedBarHtml(chart);
    if (chart.type === "bars") return renderBarComparisonHtml(chart);
    if (chart.type === "line") return renderLineChartHtml(chart);
    return "";
  }

  function renderTableHtml(table) {
    if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows) || !table.rows.length) return "";
    var head = "<tr>" + table.headers.map(function (h) { return "<th>" + escHtml(h) + "</th>"; }).join("") + "</tr>";
    var body = table.rows.map(function (r) {
      return "<tr>" + r.map(function (c) { return "<td>" + escHtml(c) + "</td>"; }).join("") + "</tr>";
    }).join("");
    return '<div class="re-table-section"><p class="re-chart-title">' + escHtml(table.title || "Schedule") + '</p>' +
      '<div class="re-table-wrap"><table class="re-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div></div>';
  }

  function buildCopyText(calcName, result) {
    var lines = [calcName + " — Quicktoolls US Real Estate Estimate", "=============================================="];
    if (result.hero) {
      lines.push(result.hero.label + ": " + result.hero.value + (result.hero.sub ? " (" + result.hero.sub + ")" : ""));
    }
    if (Array.isArray(result.kpis) && result.kpis.length) {
      lines.push("");
      result.kpis.forEach(function (k) { lines.push("- " + k.label + ": " + k.value); });
    }
    if (Array.isArray(result.breakdown) && result.breakdown.length) {
      lines.push("");
      lines.push("Breakdown:");
      result.breakdown.forEach(function (b) { lines.push("  " + b.label + ": " + b.value); });
    }
    lines.push("");
    lines.push("Note: Estimate for informational and educational purposes only. Actual figures vary by US state, county, lender, and property.");
    return lines.join("\n");
  }

  function copyToClipboard(text, statusEl) {
    function done() {
      if (statusEl) {
        statusEl.textContent = "Results copied to clipboard.";
        setTimeout(function () { if (statusEl) statusEl.textContent = ""; }, 2600);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {
        fallbackCopy(text, done);
      });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    if (cb) cb();
  }

  function mountCalculator(mountEl, slug) {
    var registry = window.QT_RE_CALCS || {};
    var def = registry[slug];
    if (!def) {
      mountEl.innerHTML = '<div class="msg er">Calculator configuration not found for ' + escHtml(slug) + '.</div>';
      return;
    }

    var state = {};
    var modeValue = def.modes && def.modes.length ? def.modes[0].id : null;
    if (modeValue != null) state.mode = modeValue;

    (def.fields || []).forEach(function (f) {
      state[f.id] = f.type === "checkbox" ? !!f.default : f.default;
    });

    // Custom room list state for property-area-calculator
    var rooms = def.defaultRooms ? def.defaultRooms.map(function (r) { return Object.assign({}, r); }) : null;
    if (rooms) state.rooms = rooms;

    // Schedule view toggle for amortization
    var scheduleView = "annual";

    mountEl.innerHTML =
      '<div class="re-calc-app">' +
        '<section class="re-panel" aria-label="Calculator Inputs">' +
          '<div class="re-panel-title"><h2>Enter Your Numbers</h2><span class="re-panel-tag">USD · US Units</span></div>' +
          '<div class="re-mode-host"></div>' +
          '<div class="re-fields"></div>' +
          '<div class="re-custom-host"></div>' +
          '<div class="re-actions">' +
            '<button type="button" class="btn primary" data-re-copy>Copy Results</button>' +
            '<button type="button" class="btn" data-re-reset>Reset Defaults</button>' +
            '<span class="re-copy-status" aria-live="polite" data-re-status></span>' +
          '</div>' +
        '</section>' +
        '<section class="re-panel" aria-label="Estimated Results" aria-live="polite">' +
          '<div class="re-panel-title"><h2>Estimated Results</h2><span class="re-panel-tag">Instant Estimate</span></div>' +
          '<div class="re-results-host"></div>' +
        '</section>' +
      '</div>' +
      '<div class="re-below-host"></div>';

    var modeHost = mountEl.querySelector(".re-mode-host");
    var fieldsHost = mountEl.querySelector(".re-fields");
    var customHost = mountEl.querySelector(".re-custom-host");
    var resultsHost = mountEl.querySelector(".re-results-host");
    var belowHost = mountEl.querySelector(".re-below-host");
    var statusEl = mountEl.querySelector("[data-re-status]");
    var lastCopyText = "";

    function renderModes() {
      if (!def.modes || !def.modes.length) { modeHost.innerHTML = ""; return; }
      var group = document.createElement("div");
      group.className = "re-toggle-group";
      group.setAttribute("role", "tablist");
      def.modes.forEach(function (m) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "re-toggle-btn" + (state.mode === m.id ? " is-active" : "");
        b.textContent = m.label;
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", state.mode === m.id ? "true" : "false");
        b.addEventListener("click", function () {
          state.mode = m.id;
          renderModes();
          renderFields();
          computeAndRender();
        });
        group.appendChild(b);
      });
      modeHost.innerHTML = "";
      modeHost.appendChild(group);
    }

    function renderFields() {
      fieldsHost.innerHTML = "";
      (def.fields || []).forEach(function (f) {
        if (f.whenMode && state.mode !== f.whenMode) return;
        var wrap = document.createElement("div");
        wrap.className = "re-field" + (f.full ? " re-field-full" : "");
        var inputId = "re-in-" + f.id;

        if (f.type === "checkbox") {
          var lbl = document.createElement("label");
          lbl.className = "re-check-field";
          lbl.setAttribute("for", inputId);
          var cb = document.createElement("input");
          cb.type = "checkbox";
          cb.id = inputId;
          cb.checked = !!state[f.id];
          cb.addEventListener("change", function () {
            state[f.id] = cb.checked;
            computeAndRender();
          });
          var sp = document.createElement("span");
          sp.textContent = f.label;
          lbl.appendChild(cb);
          lbl.appendChild(sp);
          wrap.appendChild(lbl);
          if (f.hint) {
            var hc = document.createElement("span");
            hc.className = "re-field-hint";
            hc.textContent = f.hint;
            wrap.appendChild(hc);
          }
          fieldsHost.appendChild(wrap);
          return;
        }

        var label = document.createElement("label");
        label.setAttribute("for", inputId);
        label.textContent = f.label;
        wrap.appendChild(label);

        if (f.type === "select") {
          var sel = document.createElement("select");
          sel.id = inputId;
          (f.options || []).forEach(function (opt) {
            var o = document.createElement("option");
            o.value = opt.value;
            o.textContent = opt.label;
            if (String(state[f.id]) === String(opt.value)) o.selected = true;
            sel.appendChild(o);
          });
          sel.addEventListener("change", function () {
            state[f.id] = sel.value;
            if (typeof def.onFieldChange === "function") {
              def.onFieldChange(f.id, state, renderFields);
            }
            computeAndRender();
          });
          wrap.appendChild(sel);
        } else {
          var box = document.createElement("div");
          box.className = "re-input-box";
          if (f.prefix) {
            var p = document.createElement("span");
            p.className = "re-prefix";
            p.textContent = f.prefix;
            box.appendChild(p);
          }
          var inp = document.createElement("input");
          inp.type = "number";
          inp.id = inputId;
          inp.value = state[f.id];
          if (f.min != null) inp.min = String(f.min);
          if (f.max != null) inp.max = String(f.max);
          inp.step = f.step != null ? String(f.step) : "any";
          inp.inputMode = "decimal";
          var cls = [];
          if (f.prefix) cls.push("has-prefix");
          if (f.suffix) cls.push(f.suffix.length > 3 ? "has-suffix-wide" : "has-suffix");
          if (cls.length) inp.className = cls.join(" ");
          inp.addEventListener("input", function () {
            state[f.id] = inp.value === "" ? 0 : safeNum(inp.value, 0);
            if (typeof def.onFieldChange === "function") {
              def.onFieldChange(f.id, state, null, mountEl);
            }
            computeAndRender();
          });
          box.appendChild(inp);
          if (f.suffix) {
            var s = document.createElement("span");
            s.className = "re-suffix";
            s.textContent = f.suffix;
            box.appendChild(s);
          }
          wrap.appendChild(box);
        }

        if (f.hint) {
          var h = document.createElement("span");
          h.className = "re-field-hint";
          h.textContent = f.hint;
          wrap.appendChild(h);
        }
        fieldsHost.appendChild(wrap);
      });
    }

    function renderCustomRooms() {
      if (!rooms) { customHost.innerHTML = ""; return; }
      customHost.innerHTML = "";
      var list = document.createElement("div");
      list.className = "re-room-list";
      rooms.forEach(function (rm, idx) {
        var row = document.createElement("div");
        row.className = "re-room-row";

        var nameIn = document.createElement("input");
        nameIn.type = "text";
        nameIn.value = rm.name;
        nameIn.setAttribute("data-room-name", "1");
        nameIn.setAttribute("aria-label", "Room or zone name");
        nameIn.placeholder = "Room name";
        nameIn.addEventListener("input", function () { rm.name = nameIn.value || "Zone"; computeAndRender(); });

        var lenIn = document.createElement("input");
        lenIn.type = "number";
        lenIn.step = "any";
        lenIn.min = "0";
        lenIn.value = rm.length;
        lenIn.setAttribute("aria-label", "Length in feet");
        lenIn.placeholder = "Len (ft)";
        lenIn.addEventListener("input", function () { rm.length = Math.max(0, safeNum(lenIn.value, 0)); computeAndRender(); });

        var widIn = document.createElement("input");
        widIn.type = "number";
        widIn.step = "any";
        widIn.min = "0";
        widIn.value = rm.width;
        widIn.setAttribute("aria-label", "Width in feet");
        widIn.placeholder = "Wid (ft)";
        widIn.addEventListener("input", function () { rm.width = Math.max(0, safeNum(widIn.value, 0)); computeAndRender(); });

        var glaLbl = document.createElement("label");
        glaLbl.className = "check";
        glaLbl.title = "Include in heated Gross Living Area";
        var glaCb = document.createElement("input");
        glaCb.type = "checkbox";
        glaCb.checked = !!rm.living;
        glaCb.addEventListener("change", function () { rm.living = glaCb.checked; computeAndRender(); });
        var glaTxt = document.createElement("span");
        glaTxt.textContent = "GLA";
        glaLbl.appendChild(glaCb);
        glaLbl.appendChild(glaTxt);

        var delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn small";
        delBtn.textContent = "Remove";
        delBtn.disabled = rooms.length <= 1;
        delBtn.addEventListener("click", function () {
          if (rooms.length > 1) {
            rooms.splice(idx, 1);
            renderCustomRooms();
            computeAndRender();
          }
        });

        row.appendChild(nameIn);
        row.appendChild(lenIn);
        row.appendChild(widIn);
        row.appendChild(glaLbl);
        row.appendChild(delBtn);
        list.appendChild(row);
      });
      customHost.appendChild(list);

      var addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn small";
      addBtn.textContent = "+ Add Room / Zone";
      addBtn.addEventListener("click", function () {
        rooms.push({ name: "Room " + (rooms.length + 1), length: 12, width: 12, living: true });
        renderCustomRooms();
        computeAndRender();
      });
      customHost.appendChild(addBtn);
    }

    function computeAndRender() {
      var res;
      try {
        res = def.compute(state, { scheduleView: scheduleView });
      } catch (err) {
        resultsHost.innerHTML = '<div class="msg er">Calculation error. Check your input values.</div>';
        return;
      }

      var html = "";
      if (res.hero) {
        html += '<div class="re-hero-result">' +
          '<div class="re-hero-result-label">' + escHtml(res.hero.label) + '</div>' +
          '<div class="re-hero-result-value" data-re-hero-value>' + escHtml(res.hero.value) + '</div>' +
          (res.hero.sub ? '<div class="re-hero-result-sub">' + escHtml(res.hero.sub) + '</div>' : '') +
        '</div>';
      }

      if (Array.isArray(res.kpis) && res.kpis.length) {
        html += '<div class="re-kpi-grid">' + res.kpis.map(function (k) {
          var tone = k.tone === "positive" ? " is-positive" : (k.tone === "negative" ? " is-negative" : (k.tone === "warn" ? " is-warn" : ""));
          return '<div class="re-kpi"><span class="re-kpi-label">' + escHtml(k.label) + '</span><span class="re-kpi-val' + tone + '">' + escHtml(k.value) + '</span></div>';
        }).join("") + '</div>';
      }

      if (Array.isArray(res.breakdown) && res.breakdown.length) {
        html += '<div class="re-breakdown">' + res.breakdown.map(function (b) {
          return '<div class="re-breakdown-row' + (b.total ? ' is-total' : '') + '">' +
            '<span class="re-breakdown-label">' + escHtml(b.label) + '</span>' +
            '<span class="re-breakdown-val">' + escHtml(b.value) + '</span></div>';
        }).join("") + '</div>';
      }

      if (res.note) {
        var noteTone = res.noteTone === "warn" ? " is-warn" : (res.noteTone === "good" ? " is-good" : "");
        html += '<div class="re-note-box' + noteTone + '">' + escHtml(res.note) + '</div>';
      }

      if (res.chart) {
        html += renderChartHtml(res.chart);
      }

      resultsHost.innerHTML = html;

      // Full-width below section (tables / amortization schedules)
      if (res.table || res.scheduleToggle) {
        var below = "";
        if (res.scheduleToggle) {
          below += '<div class="re-panel" style="margin-top:4px">' +
            '<div class="re-panel-title"><h2>' + escHtml(res.table ? res.table.title : "Amortization Schedule") + '</h2>' +
            '<div class="re-toggle-group" style="margin:0">' +
              '<button type="button" class="re-toggle-btn' + (scheduleView === "annual" ? " is-active" : "") + '" data-sched-view="annual">Annual Summary</button>' +
              '<button type="button" class="re-toggle-btn' + (scheduleView === "monthly" ? " is-active" : "") + '" data-sched-view="monthly">Monthly Schedule</button>' +
            '</div></div>' +
            renderTableHtml(Object.assign({}, res.table, { title: "" })).replace('<p class="re-chart-title"></p>', '') +
          '</div>';
        } else if (res.table) {
          below += '<div class="re-panel" style="margin-top:4px">' + renderTableHtml(res.table) + '</div>';
        }
        belowHost.innerHTML = below;
        belowHost.querySelectorAll("[data-sched-view]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            scheduleView = btn.getAttribute("data-sched-view");
            computeAndRender();
          });
        });
      } else {
        belowHost.innerHTML = "";
      }

      lastCopyText = buildCopyText(def.name || slug, res);
      mountEl.setAttribute("data-ready", "true");
    }

    mountEl.querySelector("[data-re-copy]").addEventListener("click", function () {
      copyToClipboard(lastCopyText, statusEl);
    });

    mountEl.querySelector("[data-re-reset]").addEventListener("click", function () {
      if (def.modes && def.modes.length) state.mode = def.modes[0].id;
      (def.fields || []).forEach(function (f) {
        state[f.id] = f.type === "checkbox" ? !!f.default : f.default;
      });
      if (def.defaultRooms) {
        rooms = def.defaultRooms.map(function (r) { return Object.assign({}, r); });
        state.rooms = rooms;
      }
      scheduleView = "annual";
      renderModes();
      renderFields();
      renderCustomRooms();
      computeAndRender();
      if (statusEl) {
        statusEl.textContent = "Reset to illustrative defaults.";
        setTimeout(function () { if (statusEl) statusEl.textContent = ""; }, 2000);
      }
    });

    renderModes();
    renderFields();
    renderCustomRooms();
    computeAndRender();
  }

  function initDirectoryHub() {
    var search = document.getElementById("re-hub-search");
    var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-re-tab]"));
    var sections = Array.prototype.slice.call(document.querySelectorAll("[data-re-section]"));
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-re-card]"));
    var empty = document.getElementById("re-hub-empty");
    var countEl = document.getElementById("re-hub-count");
    if (!cards.length) return;

    var activeCat = "all";

    function applyFilter() {
      var q = search ? search.value.trim().toLowerCase() : "";
      var visible = 0;

      cards.forEach(function (c) {
        var cat = c.getAttribute("data-cat") || "";
        var hay = ((c.getAttribute("data-name") || "") + " " + (c.getAttribute("data-desc") || "") + " " + (c.getAttribute("data-kw") || "")).toLowerCase();
        var matchCat = activeCat === "all" || cat === activeCat;
        var matchQ = !q || hay.indexOf(q) !== -1;
        var show = matchCat && matchQ;
        c.hidden = !show;
        if (show) visible++;
      });

      sections.forEach(function (sec) {
        var anyVisible = !!sec.querySelector("[data-re-card]:not([hidden])");
        sec.hidden = !anyVisible;
      });

      if (empty) empty.hidden = visible > 0;
      if (countEl) countEl.textContent = visible + (visible === 1 ? " calculator" : " calculators");
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activeCat = tab.getAttribute("data-re-tab") || "all";
        tabs.forEach(function (t) {
          var isAct = t === tab;
          t.classList.toggle("is-active", isAct);
          t.setAttribute("aria-pressed", isAct ? "true" : "false");
        });
        applyFilter();
      });
    });

    if (search) {
      search.addEventListener("input", applyFilter);
    }
    applyFilter();
  }

  var hasBootedCalc = false;
  var hasBootedHub = false;

  function boot() {
    var mount = document.getElementById("re-tool-mount");
    var slug = document.body ? document.body.getAttribute("data-re-tool") : "";
    if (mount && slug && !hasBootedCalc && window.QT_RE_CALCS && window.QT_RE_CALCS[slug]) {
      hasBootedCalc = true;
      mountCalculator(mount, slug);
    }
    if (!hasBootedHub && document.querySelector("[data-re-card]")) {
      hasBootedHub = true;
      initDirectoryHub();
    }
  }

  window.QT_RE = {
    safeNum: safeNum,
    clampNum: clampNum,
    fmtUSD: fmtUSD,
    fmtUSD2: fmtUSD2,
    fmtPct: fmtPct,
    fmtNum: fmtNum,
    fmtFixed: fmtFixed,
    fmtMonths: fmtMonths,
    monthlyPI: monthlyPI,
    maxLoanFromPI: maxLoanFromPI,
    buildAmortization: buildAmortization,
    remainingBalance: remainingBalance,
    CHART_COLORS: CHART_COLORS,
    mountCalculator: mountCalculator,
    boot: boot
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
    document.addEventListener("DOMContentLoaded", boot);
  }
})();
