/* Run tests/interaction.html in headless Edge/Chrome and parse its result table. */
"use strict";

const { spawnSync } = require("child_process");
const path = require("path");
const { pathToFileURL } = require("url");
const { findBrowser } = require("./browser.js");

function run() {
  const browser = findBrowser();
  if (!browser) return { available: false, ok: false, rows: [], summary: "no browser" };
  const file = path.join(__dirname, "interaction.html");
  const result = spawnSync(browser, [
    "--headless",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--allow-file-access-from-files",
    "--virtual-time-budget=20000",
    "--user-data-dir=" + path.join(process.env.TEMP || ".", "qt-interaction"),
    "--dump-dom",
    pathToFileURL(file).href
  ], { encoding: "utf8", timeout: 90000, maxBuffer: 32 * 1024 * 1024 });

  const dom = result.stdout || "";
  const summaryMatch = /<h1 id="summary"[^>]*>([^<]+)<\/h1>/.exec(dom);
  const rows = Array.from(dom.matchAll(/<tr><td>(\d+)<\/td><td>([^<]+)<\/td><td class="(pass|fail)">(PASS|FAIL)<\/td><td>([\s\S]*?)<\/td><\/tr>/g)).map((match) => ({
    index: Number(match[1]),
    id: match[2],
    ok: match[3] === "pass",
    detail: match[5].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
  }));
  return {
    available: true,
    ok: !!summaryMatch && /^PASS/.test(summaryMatch[1].trim()) && rows.length === 5 && rows.every((row) => row.ok),
    summary: summaryMatch ? summaryMatch[1].trim() : "no summary",
    rows
  };
}

module.exports = { run };
