#!/usr/bin/env node
"use strict";

/*
 * Final HTML ad gate. Ad placements remain completely absent until the
 * site.json flag is explicitly changed to true after AdSense approval.
 */
const fs = require("node:fs");
const path = require("node:path");
const ROOT = path.resolve(__dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(ROOT, "site.json"), "utf8").replace(/^\uFEFF/, ""));
const ADS_ENABLED = config.adsEnabled === true;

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

if (ADS_ENABLED) {
  console.log("Ad gate: ADS_ENABLED=true; preserving configured ad placements.");
  process.exit(0);
}

let changed = 0;
for (const file of walk(ROOT)) {
  let html = fs.readFileSync(file, "utf8");
  const original = html;
  // Remove whole wrappers first so nested ad slots and their empty support copy go together.
  html = html.replace(/<(div|section)\b(?=[^>]*\bclass=["'][^"']*\bre-ad-wrap\b[^"']*["'])[^>]*>[\s\S]*?<\/\1>/gi, "");
  html = html.replace(/<(aside|div|section)\b(?=[^>]*\bclass=["'][^"']*(?:\bad-slot\b|\bre-ad-banner\b)[^"']*["'])[^>]*>[\s\S]*?<\/\1>/gi, "");
  html = html.replace(/<(div|aside|section)\b(?=[^>]*\bdata-ad-slot=["'][^"']+["'])[^>]*>[\s\S]*?<\/\1>/gi, "");
  html = html.replace(/<p\b(?=[^>]*\bclass=["'][^"']*(?:ad-support-note|re-ad-note)[^"']*["'])[^>]*>[\s\S]*?<\/p>/gi, "");
  html = html.replace(/<ins\b(?=[^>]*\bclass=["'][^"']*adsbygoogle[^"']*["'])[^>]*>[\s\S]*?<\/ins>/gi, "");
  html = html.replace(/<script\b[^>]*src=["'][^"']*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^"']*["'][^>]*>[\s\S]*?<\/script>/gi, "");
  if (html !== original) {
    fs.writeFileSync(file, html, "utf8");
    changed++;
  }
}
console.log("Ad gate: ADS_ENABLED=false; removed ad markup from " + changed + " HTML page(s).");
