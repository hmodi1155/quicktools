/* Homepage behaviour: search, category filter, sort and favourites.
   The tool grid is static HTML, so the page is fully readable without JavaScript. */
(function () {
  "use strict";

  var grid = document.getElementById("tool-grid");
  if (!grid) return;

  var docEl = document.documentElement;
  var langAttr = (docEl.getAttribute("data-locale") || docEl.getAttribute("lang") || "en").toLowerCase();
  var isAr = langAttr.indexOf("ar") === 0;
  var compareLocale = isAr ? "ar" : "en";

  function formatFavLabel(name) {
    return isAr ? "إضافة " + name + " إلى المفضلة" : "Save " + name + " to favourites";
  }

  function formatCount(n) {
    if (!isAr) return n + (n === 1 ? " tool" : " tools");
    if (n === 0) return "لا توجد أدوات";
    if (n === 1) return "أداة واحدة";
    if (n === 2) return "أداتان";
    if (n >= 3 && n <= 10) return n + " أدوات";
    return n + " أداة";
  }

  var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-tool-card]"));
  var search = document.getElementById("tool-search");
  var sort = document.getElementById("tool-sort");
  var favOnly = document.getElementById("fav-only");
  var count = document.getElementById("result-count");
  var empty = document.getElementById("empty-state");
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter-cat]"));
  var currentCat = "";

  function readFavourites() {
    try {
      var value = JSON.parse(localStorage.getItem("qt-fav"));
      return Array.isArray(value) ? value : [];
    } catch (err) { return []; }
  }
  function writeFavourites(list) {
    try { localStorage.setItem("qt-fav", JSON.stringify(list)); } catch (err) { /* ignore */ }
  }
  var favourites = readFavourites();

  function addStar(card) {
    var id = card.getAttribute("data-id");
    var button = document.createElement("button");
    button.type = "button";
    button.className = "fav";
    button.setAttribute("aria-pressed", favourites.indexOf(id) === -1 ? "false" : "true");
    button.setAttribute("aria-label", formatFavLabel(card.getAttribute("data-name")));
    button.textContent = favourites.indexOf(id) === -1 ? "☆" : "★";
    button.addEventListener("click", function () {
      var index = favourites.indexOf(id);
      if (index === -1) favourites.push(id);
      else favourites.splice(index, 1);
      writeFavourites(favourites);
      button.setAttribute("aria-pressed", index === -1 ? "true" : "false");
      button.textContent = index === -1 ? "★" : "☆";
      if (favOnly && favOnly.checked) apply();
    });
    card.appendChild(button);
  }
  cards.forEach(addStar);

  function matches(card, needle) {
    if (!needle) return true;
    var haystack = (card.getAttribute("data-name") + " " + card.getAttribute("data-desc") + " " + card.getAttribute("data-kw")).toLowerCase();
    return needle.split(/\s+/).every(function (word) { return haystack.indexOf(word) !== -1; });
  }

  function apply() {
    var needle = (search && search.value || "").trim().toLowerCase();
    var sortMode = sort ? sort.value : "az";
    var onlyFavourites = favOnly && favOnly.checked;
    var visible = cards.filter(function (card) {
      if (currentCat && card.getAttribute("data-cat") !== currentCat) return false;
      if (onlyFavourites && favourites.indexOf(card.getAttribute("data-id")) === -1) return false;
      return matches(card, needle);
    });

    visible.sort(function (a, b) {
      if (sortMode === "new") {
        return (b.getAttribute("data-added") || "").localeCompare(a.getAttribute("data-added") || "") ||
          a.getAttribute("data-name").localeCompare(b.getAttribute("data-name"), compareLocale);
      }
      return a.getAttribute("data-name").localeCompare(b.getAttribute("data-name"), compareLocale);
    });

    cards.forEach(function (card) { card.hidden = true; });
    visible.forEach(function (card) { card.hidden = false; grid.appendChild(card); });

    if (count) count.textContent = formatCount(visible.length);
    if (empty) empty.hidden = visible.length !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function (event) {
      event.preventDefault();
      currentCat = chip.getAttribute("data-filter-cat") || "";
      chips.forEach(function (other) {
        other.classList.toggle("is-active", other === chip);
        if (other === chip) other.setAttribute("aria-current", "true");
        else other.removeAttribute("aria-current");
      });
      apply();
      var directory = document.getElementById("directory");
      if (directory && window.innerWidth < 860) directory.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  if (search) {
    var timer = 0;
    search.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(apply, 90);
    });
    search.addEventListener("keydown", function (event) {
      if (event.key === "Escape") { search.value = ""; apply(); }
    });
  }
  if (sort) sort.addEventListener("change", apply);
  if (favOnly) favOnly.addEventListener("change", apply);

  // Keyboard shortcut: "/" focuses the search box, as on many documentation sites.
  document.addEventListener("keydown", function (event) {
    var tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : "";
    if (event.key === "/" && tag !== "input" && tag !== "textarea" && tag !== "select") {
      event.preventDefault();
      if (search) search.focus();
    }
  });

  // If the page is opened with ?q=… or ?cat=…, preselect that search or category.
  var params = new URLSearchParams(location.search);
  var initialQuery = params.get("q");
  if (initialQuery && search) search.value = initialQuery;
  var requested = params.get("cat");
  if (requested) {
    var target = chips.filter(function (chip) { return chip.getAttribute("data-filter-cat") === requested; })[0];
    if (target) {
      currentCat = requested;
      chips.forEach(function (chip) {
        chip.classList.toggle("is-active", chip === target);
        if (chip === target) chip.setAttribute("aria-current", "true");
        else chip.removeAttribute("aria-current");
      });
    }
  }

  apply();
})();
