#!/usr/bin/env node
"use strict";

/**
 * Generates dedicated English high-intent preset landing pages (zero cannibalization):
 * - Business Days presets: 5, 10, 14, 15, 20, 30, 40 business days from today
 * - PDF Compression preset: compress-pdf-to-500kb
 * Updates sitemap.xml idempotently with all preset URLs and disclaimer.html.
 */
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ROOT = path.resolve(__dirname, "..");
const BASE = "https://quicktoolls.com";
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "site.json"), "utf8").replace(/^\uFEFF/, ""));
const BUILD_DATE = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "script-src 'self' 'wasm-unsafe-eval' https://www.googletagmanager.com https://pagead2.googlesyndication.com https://ep2.adtrafficquality.google https://fundingchoicesmessages.google.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://ep1.adtrafficquality.google",
  "font-src 'self' data:",
  "worker-src 'self' blob:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://fundingchoicesmessages.google.com",
  "frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://ep2.adtrafficquality.google https://www.google.com https://fundingchoicesmessages.google.com",
  "media-src 'self' blob:",
  "form-action 'self'"
].join("; ");

const LOGO_SVG = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a6 6 0 0 1-7.9 7.9l-7 7a2.1 2.1 0 0 1-3-3l7-7a6 6 0 0 1 7.9-7.9z"/></svg>';
const SUN_SVG = '<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON_SVG = '<svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const MENU_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function hash(rel) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) return "";
  return "?v=" + crypto.createHash("sha1").update(fs.readFileSync(full)).digest("hex").slice(0, 8);
}

function jsonld(obj) {
  return '<script type="application/ld+json">' +
    JSON.stringify(obj).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029") +
    "</script>";
}

function sharedHeader(root) {
  return '<a class="skip" href="#main">Skip to content</a>\n' +
    '<header class="site">\n<div class="w nav">\n' +
    '<a class="logo" href="' + root + '" aria-label="Quicktoolls home"><span class="logo-mark" aria-hidden="true">' + LOGO_SVG + '</span><span>Quick<b>toolls</b></span></a>\n' +
    '<nav class="nav-links" aria-label="Main">' +
      '<a href="' + root + '#all-tools" aria-current="page">All tools</a>' +
      '<a href="' + root + 'real-estate-tools/">Real Estate</a>' +
      '<a href="' + root + 'categories/">Categories</a>' +
      '<a href="' + root + 'articles/">Articles and guides</a>' +
      '<a href="' + root + 'about.html">About</a>' +
      '<a href="' + root + 'contact.html">Contact</a>' +
    '</nav>\n' +
    '<div class="nav-tools">\n' +
      '<button type="button" class="icon-btn" id="theme-toggle" aria-label="Switch theme" title="Switch theme">' + SUN_SVG + MOON_SVG + '</button>\n' +
      '<button type="button" class="icon-btn menu-btn" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">' + MENU_SVG + '</button>\n' +
    '</div>\n</div>\n' +
    '<div class="mobile-menu" id="mobile-menu">' +
      '<a href="' + root + '#all-tools">All tools</a>' +
      '<a href="' + root + 'real-estate-tools/">Real Estate</a>' +
      '<a href="' + root + 'articles/">Guides</a>' +
      '<a href="' + root + 'about.html">About</a>' +
      '<a href="' + root + 'contact.html">Contact</a>' +
      '<a href="' + root + 'privacy.html">Privacy</a>' +
    '</div>\n</header>\n';
}

function sharedFooter(root) {
  return '<footer class="site">\n<div class="w">\n<div class="footer-grid">\n' +
    '<div class="footer-brand"><a class="logo" href="' + root + '"><span class="logo-mark" aria-hidden="true">' + LOGO_SVG + '</span><span>Quick<b>toolls</b></span></a>' +
    '<p>Free, browser-based tools for text, files, data, dates, and US real estate math. No accounts and no uploads.</p>' +
    '<p><span class="badge"><span class="dot"></span>100% client-side</span></p></div>\n' +
    '<div><h3>Business Days Presets</h3>' +
      '<a href="' + root + 'tools/business-days/">Business Days Calculator</a>' +
      '<a href="' + root + 'tools/5-business-days-from-today/">5 Business Days From Today</a>' +
      '<a href="' + root + 'tools/10-business-days-from-today/">10 Business Days From Today</a>' +
      '<a href="' + root + 'tools/15-business-days-from-today/">15 Business Days From Today</a>' +
      '<a href="' + root + 'tools/30-business-days-from-today/">30 Business Days From Today</a>' +
      '<a href="' + root + 'tools/40-business-days-from-today/">40 Business Days From Today</a>' +
    '</div>\n' +
    '<div><h3>PDF &amp; Popular Tools</h3>' +
      '<a href="' + root + 'tools/compress-pdf-to-100kb/">Compress PDF to 100KB</a>' +
      '<a href="' + root + 'tools/compress-pdf-to-200kb/">Compress PDF to 200KB</a>' +
      '<a href="' + root + 'tools/compress-pdf-to-500kb/">Compress PDF to 500KB</a>' +
      '<a href="' + root + 'tools/date-calculator/">Online Date Calculator</a>' +
      '<a href="' + root + 'tools/find-replace/">Find &amp; Replace Text</a>' +
      '<a href="' + root + 'real-estate-tools/">US Real Estate Tools (52)</a>' +
    '</div>\n' +
    '<div><h3>Site &amp; Legal</h3>' +
      '<a href="' + root + 'articles/">Articles and Guides</a>' +
      '<a href="' + root + 'about.html">About Us</a>' +
      '<a href="' + root + 'contact.html">Contact Us</a>' +
      '<a href="' + root + 'privacy.html">Privacy Policy</a>' +
      '<a href="' + root + 'terms.html">Terms of Service</a>' +
      '<a href="' + root + 'disclaimer.html">Disclaimer</a>' +
    '</div>\n</div>\n' +
    '<div class="footer-bottom"><p>© <span data-year>2026</span> Quicktoolls. Free to use. Not affiliated with Google.</p><p>100% client-side browser processing.</p></div>\n' +
    '</div>\n</footer>\n';
}

const BD_PRESETS = [
  {
    days: 5,
    calendarSpan: "7 calendar days (1 full workweek)",
    useCases: "ACH bank transfers, debit/credit card refunds, standard US ground shipping, and mortgage Loan Estimate follow-ups",
    example: "If today is Tuesday, counting 5 business days forward skips Saturday and Sunday and lands on next Tuesday (7 calendar days total). If a US federal bank holiday falls inside that week, add 1 extra business day."
  },
  {
    days: 10,
    calendarSpan: "14 calendar days (2 full workweeks)",
    useCases: "two-week employment notice periods, passport or visa reviews, US home inspection contingency windows, and standard net-10 B2B invoices",
    example: "Starting on a Monday, 10 business days skips two Saturdays and two Sundays (4 weekend days) and finishes on Monday two weeks later—14 calendar days in total."
  },
  {
    days: 14,
    calendarSpan: "18–20 calendar days (nearly 3 workweeks)",
    useCases: "international parcel transit windows, extended refund dispute cycles, and supplier delivery agreements",
    example: "Starting on a Wednesday, 14 business days crosses three weekends (6 weekend days) and lands 20 calendar days later on a Tuesday."
  },
  {
    days: 15,
    calendarSpan: "21 calendar days (3 full workweeks)",
    useCases: "insurance claim processing, background checks, US home loan underwriting milestones, and net-15 vendor invoices",
    example: "Starting on a Thursday, adding 15 business days skips three weekends (6 weekend days) and lands exactly 21 calendar days later on Thursday."
  },
  {
    days: 20,
    calendarSpan: "28 calendar days (4 full workweeks)",
    useCases: "commercial contract review periods, payroll adjustment cycles, and government document turnaround windows",
    example: "Starting on a Monday, 20 business days equals four full Monday–Friday workweeks (28 calendar days including 8 weekend days), landing on Monday four weeks later."
  },
  {
    days: 30,
    calendarSpan: "42 calendar days (6 full workweeks)",
    useCases: "US real estate closing timelines, formal credit-dispute investigations (FCRA 30-day windows), net-30 working-day contracts, and grant reviews",
    example: "Starting on a Tuesday, 30 business days skips six full weekends (12 weekend days) and reaches its target date 42 calendar days later—about 6 weeks out."
  },
  {
    days: 40,
    calendarSpan: "56 calendar days (8 full workweeks)",
    useCases: "commercial real estate due diligence, international freight lead times, licensing approvals, and long-term agency response windows",
    example: "Starting on a Monday, 40 business days spans eight full Monday–Friday weeks (56 calendar days, skipping 16 weekend days) and ends on Monday eight weeks later."
  }
];

const generatedUrls = [];

for (const preset of BD_PRESETS) {
  const slug = preset.days + "-business-days-from-today";
  const urlPath = "tools/" + slug + "/";
  const canonical = BASE + "/" + urlPath;
  generatedUrls.push(canonical);

  const title = preset.days + " Business Days From Today — Exact Date (Free & Instant) | QuickToolls";
  const desc = "See the exact date " + preset.days + " business days from today instantly. Skips weekends automatically with a free, private, zero-signup working-day calculator.";
  const h1 = preset.days + " Business Days From Today";

  const faqs = [
    ["What date is " + preset.days + " business days from today?", "The live display at the top of this page automatically reads your device's current local date and adds " + preset.days + " weekdays while skipping Saturdays and Sundays."],
    ["How many calendar days is " + preset.days + " business days?", preset.days + " business days equals " + preset.calendarSpan + " under a standard Monday–Friday workweek, assuming no public holidays fall during the period."],
    ["Does " + preset.days + " business days include weekends or holidays?", "Saturdays and Sundays are automatically excluded (or Fridays and Saturdays if you switch the weekend dropdown). Observed US federal or local bank holidays are not auto-excluded, so add 1 business day per holiday."],
    ["What is a " + preset.days + "-business-day deadline commonly used for?", "Common examples include " + preset.useCases + "."],
    ["Is this " + preset.days + "-business-days calculator free and private?", "Yes. It is 100% free, requires zero signup, and runs locally inside your browser."]
  ];

  const ld = [
    jsonld({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: h1 + " Calculator",
      description: desc,
      url: canonical,
      inLanguage: "en",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: "QuickToolls", url: BASE + "/" }
    }),
    jsonld({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "Business Days Calculator", item: BASE + "/tools/business-days/" },
        { "@type": "ListItem", position: 3, name: h1, item: canonical }
      ]
    }),
    jsonld({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "en",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a }
      }))
    })
  ].join("\n");

  const quickButtons = [5, 10, 14, 15, 20, 30, 40].map((d) =>
    '<a class="button' + (d === preset.days ? " is-active" : "") + '" href="../' + d + '-business-days-from-today/"' + (d === preset.days ? ' aria-current="page"' : "") + ">" + d + " days</a>"
  ).join("\n");

  const relatedIds = [
    ["business-days", "Business Days Calculator", "Add or subtract any number of working days with custom options."],
    ["date-calculator", "Online Date Calculator", "Count exact calendar days, weeks, and months between dates."],
    ...BD_PRESETS.filter((p) => p.days !== preset.days).slice(0, 4).map((p) => [
      p.days + "-business-days-from-today",
      p.days + " Business Days From Today",
      "See the live date " + p.days + " working days from today (" + p.calendarSpan + ")."
    ])
  ];

  const relatedCards = relatedIds.map(([id, name, copy]) =>
    '<article class="card"><div class="card-art" aria-hidden="true"><span class="ic"><img class="card-3d-icon" src="../../assets/img/tools-3d/' + id + '.png" alt="" width="62" height="62" loading="lazy" decoding="async"></span></div><a class="title" href="../' + id + '/">' + esc(name) + '</a><p>' + esc(copy) + '</p><div class="meta"><span>Date &amp; Time</span><span aria-hidden="true">→</span></div></article>'
  ).join("");

  const html = "<!doctype html>\n" +
    '<html lang="en" dir="ltr" class="no-js" data-locale="en" data-root="../../">\n<head>\n' +
    '<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<meta http-equiv="Content-Security-Policy" content="' + esc(CSP) + '">\n' +
    "<title>" + esc(title) + "</title>\n" +
    '<meta name="description" content="' + esc(desc) + '">\n' +
    '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">\n' +
    '<meta name="google-adsense-account" content="' + esc(cfg.googleAdSenseAccount || "ca-pub-1675331288955107") + '">\n' +
    '<link rel="canonical" href="' + canonical + '">\n' +
    '<meta property="og:type" content="website">\n' +
    '<meta property="og:site_name" content="Quicktoolls">\n' +
    '<meta property="og:locale" content="en_US">\n' +
    '<meta property="og:title" content="' + esc(title) + '">\n' +
    '<meta property="og:description" content="' + esc(desc) + '">\n' +
    '<meta property="og:url" content="' + canonical + '">\n' +
    '<meta property="og:image" content="' + BASE + '/assets/og.png">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<meta name="twitter:title" content="' + esc(title) + '">\n' +
    '<meta name="twitter:description" content="' + esc(desc) + '">\n' +
    '<link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml">\n' +
    '<link rel="manifest" href="../../manifest.webmanifest">\n' +
    '<script defer src="../../consent.js' + hash("consent.js") + '"></script>\n' +
    '<script src="../../theme.js' + hash("theme.js") + '"></script>\n' +
    '<link rel="stylesheet" href="../../style.css' + hash("style.css") + '">\n' +
    '<link rel="stylesheet" href="../../assets/business-days-landing.css' + hash("assets/business-days-landing.css") + '">\n' +
    ld + "\n" +
    '<script defer src="../../assets/business-days-from-today.js' + hash("assets/business-days-from-today.js") + '"></script>\n' +
    "</head>\n" +
    '<body data-tool="business-days" data-page="tool">\n' +
    sharedHeader("../../") +
    '<main id="main"><div class="w">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="../../">Home</a><span class="sep" aria-hidden="true">/</span><a href="../business-days/">Business Days Calculator</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">' + esc(h1) + '</span></nav>' +
      '<header class="page-head"><span class="badge">Date &amp; Time Tools</span><div class="page-head-3d"><img class="page-head-3d-icon" src="../../assets/img/tools-3d/' + slug + '.png" alt="" width="72" height="72" loading="eager" decoding="async"><div><h1>' + esc(h1) + '</h1><p class="lede">Instantly check the exact calendar date ' + preset.days + ' working days from today—automatically skipping Saturdays and Sundays locally in your browser.</p></div></div><p class="meta-line">Updated <time datetime="' + BUILD_DATE + '">' + BUILD_DATE + '</time> · Free · Instant · 100% Private</p></header>' +
      '<div class="tool-layout">' +
        '<section class="tool-panel bd-tool-panel" aria-labelledby="result-heading">' +
          '<div class="bd-result-top"><span class="bd-eyebrow">Your exact target date</span><span class="bd-live">Live local clock</span></div>' +
          '<h2 id="result-heading">' + preset.days + ' business days from today</h2>' +
          '<p id="business-days-today-result" class="result bd-date" aria-live="polite">Calculating…</p>' +
          '<p id="business-days-today-detail" class="bd-detail">Using your device\'s local date and skipping weekends automatically.</p>' +
          '<div class="bd-result-rule" aria-hidden="true"></div>' +
          '<div class="row" style="margin:14px 0;">' +
            '<label class="field"><span class="field-label">Start date</span><input type="date" id="bdPresetStart"></label>' +
            '<label class="field"><span class="field-label">Business days</span><input type="number" id="bdPresetDays" min="1" max="3650" value="' + preset.days + '"></label>' +
            '<label class="field"><span class="field-label">Weekend schedule</span><select id="bdPresetWeekend"><option value="sat-sun">Saturday &amp; Sunday (US / Global)</option><option value="fri-sat">Friday &amp; Saturday (Gulf / MENA)</option></select></label>' +
          '</div>' +
          '<p id="bdPresetSpan" class="note bd-note" aria-live="polite"></p>' +
          '<span class="bd-duration-label">Popular business-day presets</span>' +
          '<div class="quick-links" aria-label="Choose business day duration">\n' + quickButtons + '\n</div>' +
          '<p class="note bd-note">Need to subtract working days or check past ranges? Open the full <a href="../business-days/">Business Days Calculator</a>.</p>' +
        '</section>' +
        '<article class="prose">' +
          '<h2>How to Use This ' + preset.days + ' Business Days Calculator</h2>' +
          '<ol class="steps">' +
            '<li>Read the live pre-calculated date at the top—it updates automatically every day from your device clock.</li>' +
            '<li>Change the Start Date if you need ' + preset.days + ' business days from a past or future contract date instead of today.</li>' +
            '<li>Switch the weekend schedule between Saturday–Sunday (US/global) or Friday–Saturday (Middle East) if needed.</li>' +
            '<li>Add 1 extra business day for any US federal or bank holiday that falls inside your window.</li>' +
          '</ol>' +
          '<h2>Worked Example</h2>' +
          '<p>' + esc(preset.example) + '</p>' +
          '<h2>Key Benefits</h2>' +
          '<ul class="tips">' +
            '<li><strong>Instant Live Answer:</strong> No typing required—your target date appears the moment the page opens.</li>' +
            '<li><strong>100% Private:</strong> Runs entirely in your browser with zero tracking of your dates and zero signup.</li>' +
            '<li><strong>Always Free:</strong> Works cleanly on mobile phones, tablets, and desktops.</li>' +
          '</ul>' +
          '<h2>Common Uses for ' + preset.days + ' Business Days</h2>' +
          '<p>A ' + preset.days + '-working-day window (' + esc(preset.calendarSpan) + ') is frequently used for ' + esc(preset.useCases) + '. Always verify official bank or court holiday calendars before relying on an estimate for legally binding deadlines—see our <a href="../../disclaimer.html">Disclaimer</a>.</p>' +
          '<h2>Frequently Asked Questions</h2>' +
          '<div class="faq">' + faqs.map(([q, a]) => "<details><summary>" + esc(q) + "</summary><p>" + esc(a) + "</p></details>").join("") + '</div>' +
        '</article>' +
        '<section class="related"><div class="section-head"><h2>Related Date &amp; Time Tools</h2><p>Explore other working-day presets and date utilities.</p></div><div class="grid">' + relatedCards + '</div></section>' +
      '</div></div></main>\n' +
    sharedFooter("../../") +
    '<script defer src="../../ui.js' + hash("ui.js") + '"></script>\n' +
    "</body>\n</html>\n";

  const outFile = path.join(ROOT, "tools", slug, "index.html");
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, "utf8");
}

/* ------------------------------------------------------------------ *
 * Dedicated PDF Size Target Preset: /tools/compress-pdf-to-500kb/
 * ------------------------------------------------------------------ */
{
  const slug = "compress-pdf-to-500kb";
  const urlPath = "tools/" + slug + "/";
  const canonical = BASE + "/" + urlPath;
  generatedUrls.push(canonical);

  const title = "Compress PDF to 500KB Free — Instant, No Upload | QuickToolls";
  const desc = "Compress PDF to 500KB online with sharp readability for resumes, contracts, and portals. 100% private browser compression—free, instant, no upload.";
  const h1 = "Compress PDF to 500KB Online — Free & 100% Private";

  const faqs = [
    ["How do I compress a PDF to 500 KB online without uploading it?", "Select your PDF above, optionally enable grayscale for scanned text documents, and click Compress PDF to 500 KB. All compression runs locally in your browser using JavaScript and PDF.js."],
    ["Why choose 500 KB instead of 100 KB or 200 KB?", "A 500 KB budget gives multi-page resumes, tax forms, ID scans, and academic transcripts much sharper image resolution and cleaner small text than stricter 100 KB or 200 KB limits."],
    ["Are my private PDF documents uploaded to Quicktoolls servers?", "Never. Your PDF stays strictly in your device's browser memory and is discarded when you close the tab. There is no file-upload server."],
    ["Can I still copy or select text after compressing to 500 KB?", "No. Target-size compression renders pages as optimized JPEG images to reliably reach the 500 KB cap, so keep your original PDF if you need selectable text or fillable form fields."],
    ["What if my PDF is still slightly above 500 KB?", "Enable grayscale mode, remove blank or unnecessary pages with our Split PDF tool first, or compress fewer pages per file (up to 20 pages and 25 MB per PDF)."]
  ];

  const ld = [
    jsonld({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Compress PDF to 500KB Online",
      description: desc,
      url: canonical,
      inLanguage: "en",
      applicationCategory: "UtilitiesApplication",
      applicationSubCategory: "PDF Tools",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      dateModified: BUILD_DATE,
      publisher: { "@type": "Organization", name: "QuickToolls", url: BASE + "/" }
    }),
    jsonld({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "PDF Tools", item: BASE + "/categories/pdf/" },
        { "@type": "ListItem", position: 3, name: "Compress PDF to 500KB", item: canonical }
      ]
    }),
    jsonld({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: "en",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a }
      }))
    })
  ].join("\n");

  const relatedPdf = [
    ["compress-pdf-to-200kb", "Compress PDF to 200KB", "Hit stricter 200 KB job and application portal limits privately."],
    ["compress-pdf-to-100kb", "Compress PDF to 100KB", "Shrink single-page PDFs toward ultra-strict 100 KB limits."],
    ["pdf-merge", "Merge PDF Files", "Combine multiple PDF documents into one file in your browser."],
    ["pdf-split-by-size", "Split PDF by Size", "Break a large PDF into smaller parts under a target MB limit."],
    ["pdf-to-jpg", "PDF to JPG Converter", "Export PDF pages as high-resolution JPG images in one ZIP."],
    ["pdf-extract-pages", "Split & Extract PDF Pages", "Remove extra pages before compressing for sharper quality."]
  ].map(([id, name, copy]) =>
    '<article class="card"><div class="card-art" aria-hidden="true"><span class="ic"><img class="card-3d-icon" src="../../assets/img/tools-3d/' + id + '.png" alt="" width="62" height="62" loading="lazy" decoding="async"></span></div><a class="title" href="../' + id + '/">' + esc(name) + '</a><p>' + esc(copy) + '</p><div class="meta"><span>PDF</span><span aria-hidden="true">→</span></div></article>'
  ).join("");

  const html = "<!doctype html>\n" +
    '<html lang="en" dir="ltr" class="no-js" data-locale="en" data-root="../../">\n<head>\n' +
    '<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<meta http-equiv="Content-Security-Policy" content="' + esc(CSP) + '">\n' +
    "<title>" + esc(title) + "</title>\n" +
    '<meta name="description" content="' + esc(desc) + '">\n' +
    '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">\n' +
    '<meta name="google-adsense-account" content="' + esc(cfg.googleAdSenseAccount || "ca-pub-1675331288955107") + '">\n' +
    '<link rel="canonical" href="' + canonical + '">\n' +
    '<meta property="og:type" content="website">\n' +
    '<meta property="og:site_name" content="Quicktoolls">\n' +
    '<meta property="og:locale" content="en_US">\n' +
    '<meta property="og:title" content="' + esc(title) + '">\n' +
    '<meta property="og:description" content="' + esc(desc) + '">\n' +
    '<meta property="og:url" content="' + canonical + '">\n' +
    '<meta property="og:image" content="' + BASE + '/assets/og.png">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<meta name="twitter:title" content="' + esc(title) + '">\n' +
    '<meta name="twitter:description" content="' + esc(desc) + '">\n' +
    '<link rel="icon" href="../../assets/favicon.svg" type="image/svg+xml">\n' +
    '<link rel="manifest" href="../../manifest.webmanifest">\n' +
    '<script defer src="../../consent.js' + hash("consent.js") + '"></script>\n' +
    '<script src="../../theme.js' + hash("theme.js") + '"></script>\n' +
    '<link rel="stylesheet" href="../../style.css' + hash("style.css") + '">\n' +
    '<link rel="stylesheet" href="../../assets/css/quicktoolls-v2.css">\n' +
    ld + "\n" +
    "</head>\n" +
    '<body data-tool="compress-pdf-to-200kb" data-pdf-target="500" data-page="tool">\n' +
    sharedHeader("../../") +
    '<main id="main"><div class="w">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="../../">Home</a><span class="sep" aria-hidden="true">/</span><a href="../../categories/pdf/">PDF Tools</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">Compress PDF to 500KB</span></nav>' +
      '<header class="page-head"><span class="badge">PDF Tools</span><div class="page-head-3d"><img class="page-head-3d-icon" src="../../assets/img/tools-3d/' + slug + '.png" alt="" width="72" height="72" loading="eager" decoding="async"><div><h1>' + esc(h1) + '</h1><p class="lede">Reduce multi-page PDFs to 500 KB or less while keeping text, signatures, and tables crisp—100% locally in your browser with zero file uploads.</p></div></div><p class="meta-line">Updated <time datetime="' + BUILD_DATE + '">' + BUILD_DATE + '</time> · Free · No sign-up · Runs on your device</p></header>' +
      '<div class="tool-layout">' +
        '<div class="tool-panel"><h2 class="sr">Use Compress PDF to 500KB</h2><div id="tool-mount"><p class="loading">Loading the PDF compressor…</p><noscript><p class="msg warn">This tool needs JavaScript. Everything runs locally on your device.</p></noscript></div></div>' +
        '<article class="prose">' +
          '<h2>About Compress PDF to 500KB</h2>' +
          '<p>Many US university admission systems, federal/state job portals, mortgage document uploaders, and visa applications enforce a strict <strong>500 KB PDF limit</strong>. Compared to ultra-tight 100 KB or 200 KB targets, compressing a PDF to 500 KB preserves noticeably higher visual clarity across multi-page resumes, scanned pay stubs, tax returns, and signed leases.</p>' +
          '<h2>How to Use Compress PDF to 500KB</h2>' +
          '<ol class="steps">' +
            '<li>Choose a PDF file from your computer or phone (up to 25 MB and 20 pages).</li>' +
            '<li>Check the confirmation box and optionally enable Grayscale for black-and-white forms or text scans.</li>' +
            '<li>Click <strong>Compress PDF to 500 KB</strong> to test resolution and JPEG quality automatically in your browser.</li>' +
            '<li>Download your compressed PDF and verify final size and legibility before submitting.</li>' +
          '</ol>' +
          '<h2>Practical Worked Example</h2>' +
          '<p>Suppose you scanned a 4-page signed US residential lease or W-2 packet totaling 4.8 MB, and your lender portal rejects files over 500 KB. Opening the file here with grayscale enabled compresses all 4 pages locally to ~430 KB in seconds while keeping signatures and dollar figures legible.</p>' +
          '<h2>Key Benefits</h2>' +
          '<ul class="tips">' +
            '<li><strong>100% Private (Zero Uploads):</strong> Ideal for tax forms, bank statements, leases, and IDs—nothing leaves your device.</li>' +
            '<li><strong>Target-Aware Optimization:</strong> Automatically iterates image scale and compression quality toward 500 KB.</li>' +
            '<li><strong>Free &amp; Instant:</strong> No account, no daily limits, and no watermarks.</li>' +
          '</ul>' +
          '<h2>Need a Smaller PDF Limit?</h2>' +
          '<p>If your portal requires an even smaller file, switch directly to <a href="../compress-pdf-to-200kb/">Compress PDF to 200KB</a> or <a href="../compress-pdf-to-100kb/">Compress PDF to 100KB</a>.</p>' +
          '<h2>Frequently Asked Questions</h2>' +
          '<div class="faq">' + faqs.map(([q, a]) => "<details><summary>" + esc(q) + "</summary><p>" + esc(a) + "</p></details>").join("") + '</div>' +
        '</article>' +
        '<section class="related"><div class="section-head"><h2>Related PDF Tools</h2><p>More free, zero-upload PDF utilities in your browser.</p></div><div class="grid">' + relatedPdf + '</div></section>' +
      '</div></div></main>\n' +
    sharedFooter("../../") +
    '<script defer src="../../ui.js' + hash("ui.js") + '"></script>' +
    '<script defer src="../../registry.js' + hash("registry.js") + '"></script>' +
    '<script defer src="../../tools2.js' + hash("tools2.js") + '"></script>' +
    '<script defer src="../../page.js' + hash("page.js") + '"></script>\n' +
    "</body>\n</html>\n";

  const outFile = path.join(ROOT, "tools", slug, "index.html");
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, "utf8");
}

// Idempotently add generated preset URLs and root disclaimer.html to sitemap.xml
const sitemapPath = path.join(ROOT, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  let xml = fs.readFileSync(sitemapPath, "utf8");
  const existing = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
  const extras = [...generatedUrls, BASE + "/about.html", BASE + "/contact.html", BASE + "/privacy.html", BASE + "/terms.html", BASE + "/disclaimer.html"];
  const toAdd = [];
  for (const url of extras) {
    if (existing.has(url)) continue;
    existing.add(url);
    const isLegal = url.endsWith(".html");
    toAdd.push(
      "<url><loc>" + esc(url) + "</loc><lastmod>" + BUILD_DATE + "</lastmod>" +
      "<changefreq>" + (isLegal ? "yearly" : "monthly") + "</changefreq>" +
      "<priority>" + (isLegal ? "0.4" : "0.8") + "</priority></url>"
    );
  }
  if (toAdd.length) {
    xml = xml.replace("</urlset>", toAdd.join("\n") + "\n</urlset>");
    fs.writeFileSync(sitemapPath, xml, "utf8");
  }
}

console.log("Programmatic preset pages built: " + generatedUrls.length + " pages (" + BD_PRESETS.length + " business days + 1 PDF 500KB).");
