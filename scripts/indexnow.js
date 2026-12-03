#!/usr/bin/env node
"use strict";

const fs = require("fs");

const SITE = "https://quicktoolls.com";
const KEY = "cffb7407a11120ca4aaec2a2ac13135e";
const KEY_LOCATION = SITE + "/" + KEY + ".txt";

async function main() {
  const response = await fetch(SITE + "/sitemap.xml");
  if (!response.ok) throw new Error("Could not read sitemap.xml: HTTP " + response.status);
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
  if (!urls.length) throw new Error("No URLs found in sitemap.xml");

  const result = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: "quicktoolls.com",
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: urls
    })
  });

  if (!result.ok && result.status !== 202) {
    throw new Error("IndexNow returned HTTP " + result.status + ": " + await result.text());
  }
  console.log("IndexNow accepted " + urls.length + " sitemap URLs (HTTP " + result.status + ").");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
