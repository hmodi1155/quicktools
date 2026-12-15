#!/usr/bin/env node
"use strict";

/*
 * Post-build audit for Quicktoolls static HTML.
 * Run: npm run build && npm run audit:seo
 */
const fs = require("node:fs");
const path = require("node:path");
const { URL } = require("node:url");
const load = require("./load.js");
const ROOT = path.resolve(__dirname, "..");
const SITE = "https://quicktoolls.com";
const config = JSON.parse(fs.readFileSync(path.join(ROOT, "site.json"), "utf8").replace(/^\uFEFF/, ""));
const ADS_ENABLED = config.adsEnabled === true;
const LEGACY = new Set(["en", "bn", "de", "fr", "hi", "id", "ja", "ko", "pt", "ru", "tr", "ur", "zh"]);
const failures = [];
const warnings = [];

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", "node_modules", "_site", ".qt-node"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) out.push(full);
  }
  return out;
}
function fail(file, message) { failures.push(path.relative(ROOT, file).replace(/\\/g, "/") + ": " + message); }
function legacyPath(pathname) {
  const first = pathname.split("/").filter(Boolean)[0];
  return !!first && LEGACY.has(first);
}
function existsForUrl(url) {
  let pathname;
  try { pathname = decodeURIComponent(new URL(url).pathname); } catch (_) { return false; }
  const rel = pathname.replace(/^\/+/, "");
  const target = path.join(ROOT, rel, "index.html");
  return fs.existsSync(target) || (rel === "" && fs.existsSync(path.join(ROOT, "index.html")));
}
function readAttr(html, regex) { const m = html.match(regex); return m ? m[1] : ""; }

const files = walk(ROOT);
const registry = load(ROOT);
const publishedTools = registry.tools.filter(t => t.status !== "draft" && t.status !== "hidden");
const publishedIds = new Set(publishedTools.map(t => t.id));
const htmlByPath = new Map();

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  htmlByPath.set(rel, html);

  if (/This tool could not be found|تعذر العثور على هذه الأداة|No se encontró esta herramienta/i.test(html)) {
    fail(file, "visible tool-not-found fallback text remains in HTML");
  }
  if (/require a network connection from the\.|does not handle compound changes across several\.|note that\.|switching devices will\.|· rápido · rápi/i.test(html)) {
    fail(file, "known truncated sentence/title fragment remains");
  }
  if (!ADS_ENABLED && /(class=["'][^"']*(?:ad-slot|re-ad-wrap|re-ad-banner|ad-support-note|re-ad-note)[^"']*["']|data-ad-slot=|>\\s*Advertisement\\s*<|Ads help keep this tool free|تساعد الإعلانات في إبقاء هذه الأداة مجانية)/i.test(html)) {
    fail(file, "ad placeholder or ad-support text remains while ADS_ENABLED=false");
  }

  const noindex = /<meta\s+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
  if (noindex) continue;

  const locale = rel.startsWith("ar/") ? "ar" : rel.startsWith("es/") ? "es" : "en";
  if (locale === "en" && /نسخ/.test(html)) fail(file, "Arabic UI word «نسخ» leaked into an English page");
  if (locale === "ar" && /Before relying on the result, note that/i.test(html)) fail(file, "English sentence leaked into an Arabic page");

  const canonical = readAttr(html, /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["']/i);
  if (canonical) {
    try {
      const canonicalPath = new URL(canonical, SITE).pathname;
      if (legacyPath(canonicalPath)) fail(file, "canonical points to a retired locale: " + canonicalPath);
    } catch (_) { fail(file, "invalid canonical URL"); }
  } else {
    fail(file, "indexable HTML has no canonical");
  }

  const alternates = Array.from(html.matchAll(/<link\b(?=[^>]*\brel=["']alternate["'])[^>]*\bhreflang=["']([^"']+)["'][^>]*\bhref=["']([^"']+)["'][^>]*>/gi));
  for (const [, code, href] of alternates) {
    if (!["en", "ar", "es", "x-default"].includes(code)) fail(file, "unsupported hreflang " + code);
    try {
      const targetPath = new URL(href, SITE).pathname;
      if (legacyPath(targetPath)) fail(file, "hreflang points to a retired locale: " + targetPath);
    } catch (_) { fail(file, "invalid hreflang URL: " + href); }
  }
  if (alternates.length) {
    const codes = new Set(alternates.map(x => x[1]));
    for (const code of ["en", "ar", "es", "x-default"]) if (!codes.has(code)) fail(file, "missing reciprocal hreflang " + code);
  }

  const toolId = readAttr(html, /<body\b[^>]*\bdata-tool=["']([^"']+)["']/i);
  if (toolId && !publishedIds.has(toolId)) fail(file, "data-tool id is not in the published registry: " + toolId);
}

const home = htmlByPath.get("index.html") || "";
const category = htmlByPath.get("categories/index.html") || "";
const sourceCount = publishedTools.length;
const homeCountMatch = home.match(/<meta\s+name=["']description["']\s+content=["'](\d+)\s+free online tools/i);
const categoryCountMatch = category.match(/<title>[\\s\\S]*?(\d+)\s+Tools\s*\|/i) || category.match(/<meta\s+name=["']description["']\s+content=["']Browse\s+(\d+)\s+free/i);
if (!homeCountMatch) failures.push("index.html: cannot read published tool count from homepage description");
else if (Number(homeCountMatch[1]) !== sourceCount) failures.push("index.html: count " + homeCountMatch[1] + " does not match registry " + sourceCount);
if (!categoryCountMatch) failures.push("categories/index.html: cannot read published tool count");
else if (Number(categoryCountMatch[1]) !== sourceCount) failures.push("categories/index.html: count " + categoryCountMatch[1] + " does not match registry " + sourceCount);

const sitemapPath = path.join(ROOT, "sitemap.xml");
if (!fs.existsSync(sitemapPath)) failures.push("sitemap.xml is missing");
else {
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const locs = Array.from(xml.matchAll(/<loc>([\\s\\S]*?)<\\/loc>/g)).map(m => m[1].trim());
  if (!locs.length) failures.push("sitemap.xml contains no URL entries");
  for (const loc of locs) {
    try {
      const pathname = new URL(loc).pathname;
      if (legacyPath(pathname)) failures.push("sitemap.xml contains retired locale URL: " + pathname);
      if (!existsForUrl(loc)) failures.push("sitemap URL has no built HTML page: " + loc);
    } catch (_) { failures.push("sitemap contains invalid URL: " + loc); }
  }
}

for (const id of publishedIds) {
  const route = "tools/" + id + "/index.html";
  if (!fs.existsSync(path.join(ROOT, route))) failures.push(route + ": published tool page is missing");
}

if (config.contactEmail && !/@quicktoolls\.com$/i.test(config.contactEmail)) {
  warnings.push("Contact email is not on @quicktoolls.com; a domain mailbox must be configured by the site owner.");
}

console.log("Quicktoolls post-build audit");
console.log("HTML pages scanned: " + files.length);
console.log("Published tools in registry: " + sourceCount);
console.log("ADS_ENABLED: " + ADS_ENABLED);
if (warnings.length) {
  console.log("\\nWarnings:");
  warnings.forEach(w => console.log(" - " + w));
}
if (failures.length) {
  console.error("\\nFAIL — " + failures.length + " issue(s):");
  failures.forEach(f => console.error(" - " + f));
  process.exitCode = 1;
} else {
  console.log("\\nPASS — no fallback text, ad placeholders, known truncations, specified language leaks, count mismatches or retired-locale SEO URLs detected.");
}
