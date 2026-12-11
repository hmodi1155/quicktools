"use strict";

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "site.json"), "utf8"));
const base = String(cfg.baseUrl || "").replace(/\/+$/, "");
const RETIRED = ["bn", "de", "fr", "hi", "id", "ja", "ko", "pt", "ru", "tr", "ur", "zh"];

function htmlFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...htmlFiles(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) out.push(full);
  }
  return out;
}

let updated = 0;
let canonicalized = 0;
for (const locale of RETIRED) {
  const localeRoot = path.join(ROOT, locale);
  for (const file of htmlFiles(localeRoot)) {
    const rel = path.relative(localeRoot, file).split(path.sep).join("/");
    const englishTarget = path.join(ROOT, rel);
    const targetHtml = fs.existsSync(englishTarget) ? fs.readFileSync(englishTarget, "utf8") : "";
    const hasEnglishTarget = /<html\b/i.test(targetHtml) && !/<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(targetHtml);
    const original = fs.readFileSync(file, "utf8");
    let html = original;

    html = html.replace(/<link\b(?=[^>]*\brel=["']alternate["'])(?=[^>]*\bhreflang=["'][^"']+["'])[^>]*>\s*/gi, "");

    const canonical = hasEnglishTarget && base ? base + "/" + rel.replace(/index\.html$/, "") : "";
    if (/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i.test(html)) {
      html = canonical
        ? html.replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i, '<link rel="canonical" href="' + canonical + '">')
        : html.replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>\s*/i, "");
    } else if (canonical) {
      html = html.replace("</head>", '<link rel="canonical" href="' + canonical + '">\n</head>');
    }

    if (canonical) {
      html = html.replace(/<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/i, '<meta property="og:url" content="' + canonical + '">');
      canonicalized++;
    }

    if (/<meta\s+name=["']robots["'][^>]*>/i.test(html)) {
      html = html.replace(/<meta\s+name=["']robots["'][^>]*>/i, '<meta name="robots" content="noindex,follow">');
    } else {
      html = html.replace("</head>", '<meta name="robots" content="noindex,follow">\n</head>');
    }

    if (html !== original) {
      fs.writeFileSync(file, html, "utf8");
      updated++;
    }
  }
}

// Final sitemap guard: no retired locale URL is eligible for discovery.
const sitemapPath = path.join(ROOT, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  const retiredPath = new RegExp("^/(?: " + RETIRED.join("|") + ")/".replace("?: ", "?:"));
  const sitemap = fs.readFileSync(sitemapPath, "utf8");
  const blocks = sitemap.match(/<url>[\s\S]*?<\/url>/g) || [];
  const kept = blocks.filter(block => {
    const match = block.match(/<loc>([\s\S]*?)<\/loc>/);
    if (!match) return false;
    try { return !retiredPath.test(new URL(match[1]).pathname); }
    catch (_) { return false; }
  });
  const header = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  fs.writeFileSync(sitemapPath, header + kept.join("\n") + "\n</urlset>\n", "utf8");
}

console.log("Retired locale pages kept for URL continuity: " + updated + " noindex pages; " + canonicalized + " canonicalized to existing English equivalents.");
