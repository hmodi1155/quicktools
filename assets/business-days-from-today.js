(function () {
  "use strict";
  var result = document.getElementById("business-days-today-result");
  var detail = document.getElementById("business-days-today-detail");
  if (!result) return;

  var match = window.location.pathname.match(/\/(5|10|14|15|20|30|40)-business-days-from-today\//);
  var fallback = match ? Number(match[1]) : 5;
  var requested = Number(new URLSearchParams(window.location.search).get("days"));
  var allowed = [5, 10, 14, 15, 20, 30, 40, 45, 60, 90];
  var days = allowed.indexOf(requested) >= 0 ? requested : fallback;

  var startInput = document.getElementById("bdPresetStart");
  var daysInput = document.getElementById("bdPresetDays");
  var weekendSelect = document.getElementById("bdPresetWeekend");
  var spanOut = document.getElementById("bdPresetSpan");

  function isWeekend(date, mode) {
    var d = date.getDay();
    return mode === "fri-sat" ? (d === 5 || d === 6) : (d === 0 || d === 6);
  }

  function addBusinessDays(start, count, mode) {
    var date = new Date(start.getFullYear(), start.getMonth(), start.getDate(), 12, 0, 0);
    var added = 0;
    var calendar = 0;
    var skipped = 0;
    while (added < count) {
      date.setDate(date.getDate() + 1);
      calendar++;
      if (isWeekend(date, mode)) skipped++;
      else added++;
    }
    return { date: date, calendar: calendar, skipped: skipped };
  }

  var today = new Date();
  if (startInput) {
    startInput.value = today.getFullYear() + "-" +
      String(today.getMonth() + 1).padStart(2, "0") + "-" +
      String(today.getDate()).padStart(2, "0");
  }
  if (daysInput) daysInput.value = String(days);

  var format = new Intl.DateTimeFormat(document.documentElement.lang || "en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  function render() {
    var baseDate = today;
    if (startInput && startInput.value) {
      var parts = startInput.value.split("-").map(Number);
      if (parts.length === 3 && !isNaN(parts[0])) {
        baseDate = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
      }
    }
    var count = daysInput ? Math.max(1, Math.min(3650, parseInt(daysInput.value, 10) || days)) : days;
    var mode = weekendSelect ? weekendSelect.value : "sat-sun";
    var calc = addBusinessDays(baseDate, count, mode);

    result.textContent = format.format(calc.date);
    if (detail) {
      detail.textContent = count + " business days after " + format.format(baseDate) +
        " (" + calc.calendar + " calendar days, " + calc.skipped + " weekend days skipped; public holidays not auto-excluded).";
    }
    if (spanOut) {
      spanOut.textContent = calc.calendar + " calendar days · " + calc.skipped + " weekend days skipped";
    }
    var heading = document.getElementById("result-heading");
    if (heading) heading.textContent = count + " business days from " + (startInput && startInput.value !== (today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0")) ? format.format(baseDate) : "today");
  }

  if (startInput) startInput.addEventListener("change", render);
  if (daysInput) daysInput.addEventListener("input", render);
  if (weekendSelect) weekendSelect.addEventListener("change", render);
  render();
})();
