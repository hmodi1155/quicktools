#!/usr/bin/env node
"use strict";

/**
 * Restores the 17 maintained v2-redesign tool pages (8 EN, 8 AR, 1 ES)
 * from templates/v2-tools/ after build.js and build-locales.js run,
 * preserving the approved v2 design, JSON-LD, FAQs, and Related Tools.
 */
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const SRC_ROOT = path.join(ROOT, "templates", "v2-tools");

const PAGES = [
  "tools/business-days/index.html",
  "tools/checklist/index.html",
  "tools/date-calculator/index.html",
  "tools/image-tool/index.html",
  "tools/json-formatter/index.html",
  "tools/text-diff/index.html",
  "tools/text-redactor/index.html",
  "tools/word-counter/index.html",
  "ar/tools/business-days/index.html",
  "ar/tools/checklist/index.html",
  "ar/tools/date-calculator/index.html",
  "ar/tools/image-tool/index.html",
  "ar/tools/json-formatter/index.html",
  "ar/tools/text-diff/index.html",
  "ar/tools/text-redactor/index.html",
  "ar/tools/word-counter/index.html",
  "es/tools/text-redactor/index.html"
];

if (process.argv.includes("--snapshot")) {
  for (const rel of PAGES) {
    const src = path.join(ROOT, rel);
    const dst = path.join(SRC_ROOT, rel);
    if (!fs.existsSync(src)) throw new Error("Missing v2 tool page to snapshot: " + rel);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
  console.log("Snapshotted " + PAGES.length + " v2 tool templates.");
  process.exit(0);
}

for (const rel of PAGES) {
  const src = path.join(SRC_ROOT, rel);
  const dst = path.join(ROOT, rel);
  if (!fs.existsSync(src)) throw new Error("Missing maintained v2 tool template: templates/v2-tools/" + rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}
console.log("Restored " + PAGES.length + " v2 tool pages.");
