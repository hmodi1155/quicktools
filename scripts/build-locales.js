#!/usr/bin/env node
"use strict";
const fs = require("fs");
const path = require("path");
const { QT_LOCALES, QT_LOCALE_ORDER } = require("../locales.js");
const ROOT = path.resolve(__dirname, "..");
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "site.json"), "utf8").replace(/^\uFEFF/, ""));
const base = String(process.env.SITE_BASE_URL || cfg.baseUrl || (process.env.GITHUB_REPOSITORY ? `https://${process.env.GITHUB_REPOSITORY.split("/")[0]}.github.io/${process.env.GITHUB_REPOSITORY.split("/")[1]}` : "")).replace(/\/$/, "");
const runtime = [
  "style.css","theme.js","ui.js","app.js","page.js","content.js",
  "registry.js","tools.js","tools2.js","tools3.js","locales.js",
  "consent.js","manifest.webmanifest",".nojekyll"
];
const roots = ["assets","categories","pages","tools"];
for (const stale of QT_LOCALE_ORDER) fs.rmSync(path.join(ROOT, stale), { recursive: true, force: true });
const htmlFiles = [];
function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (QT_LOCALE_ORDER.includes(ent.name) && dir === ROOT) continue;
    if (ent.isDirectory() && [".qt-node", "tests", ".git", ".github", "scripts"].includes(ent.name)) continue;
    if (ent.isDirectory()) walk(full);
    else if (ent.name.endsWith(".html")) htmlFiles.push(path.relative(ROOT, full).replace(/\\/g, "/"));
  }
}
walk(ROOT);
function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
function urlFor(locale, rel) { return base ? base + "/" + locale + "/" + rel.replace(/index\.html$/, "") : "./"; }
function relativeHome(rel) {
  const depth = rel.split("/").length - 1;
  return "../".repeat(depth + 1);
}
function phraseMap(locale) {
  const l = QT_LOCALES[locale];
  return {
    "All tools": l.nav.all, "Categories": l.nav.categories, "About": l.nav.about, "Contact": l.nav.contact,
    "Privacy": l.nav.privacy, "Search tools": l.ui.search, "Favourites only": l.ui.favourites,
    "Sort by": l.ui.sort, "Newest first": l.ui.newest, "No tools match that search.": l.ui.noMatch,
    "Try a shorter word, or clear the filters.": l.ui.clear,
    "Privacy policy": l.nav.privacy, "Language": l.nav.language
  };
}
function localize(html, locale, rel) {
  const l = QT_LOCALES[locale];
  const depthRoot = relativeHome(rel);
  const canonical = urlFor(locale, rel);
  const alternates = QT_LOCALE_ORDER.map(code => '<link rel="alternate" hreflang="' + code + '" href="' + esc(urlFor(code, rel)) + '">').join("\n") +
    '<link rel="alternate" hreflang="x-default" href="' + esc(urlFor("en", rel)) + '">';
  let out = html.replace(/<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n?/g, "")
    .replace(/<html lang="en" dir="ltr" class="no-js" data-locale="en" data-root="[^"]*">/, '<html lang="' + esc(locale) + '" dir="' + esc(l.dir) + '" class="no-js" data-locale="' + esc(locale) + '" data-root="' + esc(depthRoot) + '">')
    .replace(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + esc(canonical) + '">\n' + alternates)
    .replace(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + esc(canonical) + '">');
  const replacements = phraseMap(locale);
  for (const [from, to] of Object.entries(replacements)) out = out.split(from).join(to);
  if (rel === "index.html") {
    out = out.replace(/<title>[^<]*<\/title>/, "<title>" + esc(l.homeTitle) + " | QuickTools</title>")
      .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(l.homeDesc) + '">');
  }
  out = out.replace(/<script src="([^\"]*?)ui\.js/g, '<script src="$1ui.js');
  return out;
}
function copyFile(src, dest) { fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.copyFileSync(src, dest); }
for (const locale of QT_LOCALE_ORDER) {
  const dir = path.join(ROOT, locale);
  fs.rmSync(dir, { recursive: true, force: true });
  for (const file of runtime) if (fs.existsSync(path.join(ROOT, file))) copyFile(path.join(ROOT, file), path.join(dir, file));
  for (const folder of roots) if (fs.existsSync(path.join(ROOT, folder))) fs.cpSync(path.join(ROOT, folder), path.join(dir, folder), { recursive: true });
  for (const rel of htmlFiles) {
    const src = path.join(ROOT, rel);
    const dest = path.join(dir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, localize(fs.readFileSync(src, "utf8"), locale, rel), "utf8");
  }
}
console.log("Generated " + QT_LOCALE_ORDER.length + " locale trees with independent HTML routes and hreflang links.");
