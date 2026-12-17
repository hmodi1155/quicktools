#!/usr/bin/env node
"use strict";

/**
 * Upgrades all v2-redesign tool pages (EN, AR, and ES text-redactor) in place:
 * - Clean CSP, google-adsense-account, consent.js (GA4)
 * - Removes render-blocking external Google Fonts & empty ad-slot placeholders
 * - Fixes logo href and reciprocal EN/AR/ES hreflang links
 * - Adds valid WebApplication + BreadcrumbList + FAQPage JSON-LD
 * - Ensures rich How-to-Use steps, worked example, key benefits, 4–5 FAQs, and 4–6 Related Tools
 * - Updates footer with Disclaimer link and 52 real estate calculators count
 */
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const BASE = "https://quicktoolls.com";
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "site.json"), "utf8").replace(/^\uFEFF/, ""));
const ADS_ENABLED = cfg.adsEnabled === true;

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

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function jsonld(obj) {
  return '<script type="application/ld+json">' +
    JSON.stringify(obj).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029") +
    "</script>";
}

const RELATED_CATALOG = {
  en: {
    "business-days": ["Business Days Calculator", "Add or subtract working days excluding weekends."],
    "5-business-days-from-today": ["5 Business Days From Today", "See the exact date 5 working days from today."],
    "10-business-days-from-today": ["10 Business Days From Today", "See the exact date 10 working days from today."],
    "15-business-days-from-today": ["15 Business Days From Today", "See the exact date 15 working days from today."],
    "30-business-days-from-today": ["30 Business Days From Today", "See the exact date 30 working days from today."],
    "40-business-days-from-today": ["40 Business Days From Today", "See the exact date 40 working days from today."],
    "date-calculator": ["Online Date Calculator", "Count exact days, weeks, and months between dates."],
    "days-until": ["Days Until Countdown", "Count remaining days until any target date."],
    "age-calculator": ["Age Calculator", "Calculate exact age in years, months, and days."],
    "time-zone-converter": ["Time Zone Converter", "Compare meeting times across world cities."],
    "timestamp-converter": ["Unix Timestamp Converter", "Convert epoch seconds to readable dates."],
    "stopwatch-timer": ["Stopwatch & Countdown Timer", "Track laps or run a countdown timer locally."],
    "word-counter": ["Word & Character Counter", "Count words, characters, sentences, and reading time."],
    "find-replace": ["Find & Replace Text", "Search and replace words, phrases, or regex patterns."],
    "text-diff": ["Text Diff Checker", "Compare two drafts side by side and highlight changes."],
    "text-cleaner": ["Text Cleaner", "Remove extra spaces, empty lines, and duplicates."],
    "case-converter": ["Text Case Converter", "Switch between UPPERCASE, Title Case, and camelCase."],
    "word-frequency": ["Word Frequency Counter", "Analyze top repeated words and keyword density."],
    "text-redactor": ["Zero-Upload Text Redactor", "Mask emails, phone numbers, and IDs locally."],
    "markdown-preview": ["Markdown Preview", "Write Markdown and preview clean HTML instantly."],
    "json-formatter": ["JSON Formatter & Validator", "Beautify, minify, and validate JSON syntax."],
    "csv-json-converter": ["CSV to JSON Converter", "Convert spreadsheets and JSON arrays both ways."],
    "xml-formatter": ["XML Formatter & Validator", "Indent and validate XML markup locally."],
    "base64": ["Base64 Encode & Decode", "Encode or decode UTF-8 Base64 strings privately."],
    "jwt-decoder": ["JWT Decoder", "Inspect JWT header, payload, and expiry offline."],
    "regex-tester": ["Regex Tester", "Test JavaScript regular expressions with live matches."],
    "sql-formatter": ["SQL Formatter", "Format and beautify SQL queries cleanly."],
    "checklist": ["Online Checklist Maker", "Create, check off, and export local to-do lists."],
    "password-generator": ["Password Generator", "Generate strong random passwords on your device."],
    "random-picker": ["Random Name Picker", "Draw fair random winners from any list."],
    "image-tool": ["Image Compressor & WebP", "Compress, resize, and convert JPG, PNG, and WebP."],
    "compress-image-to-50kb": ["Compress Image to 50KB", "Shrink photos under 50 KB for strict portals."],
    "compress-image-to-100kb": ["Compress Image to 100KB", "Compress JPG and PNG images under 100 KB."],
    "image-resizer": ["Image Resizer by Pixels", "Resize photos to exact width and height limits."],
    "png-to-webp": ["PNG to WebP Converter", "Convert PNG images to lightweight WebP files."],
    "heic-to-jpg": ["HEIC to JPG Converter", "Convert iPhone HEIC photos to JPG privately."],
    "images-to-pdf": ["Images to PDF Converter", "Combine JPG and PNG photos into one PDF."]
  },
  ar: {
    "business-days": ["حاسبة أيام العمل", "إضافة أو طرح أيام العمل مع استبعاد عطلة نهاية الأسبوع."],
    "date-calculator": ["حاسبة التاريخ والفرق بين تاريخين", "احسب الأيام والأسابيع والأشهر بين تاريخين بدقة."],
    "days-until": ["العد التنازلي للتاريخ", "احسب الأيام المتبقية حتى موعد محدد."],
    "age-calculator": ["حاسبة العمر", "احسب العمر الدقيق بالسنوات والأشهر والأيام."],
    "time-zone-converter": ["محول المناطق الزمنية", "قارن التوقيت بين مدن العالم بسهولة."],
    "stopwatch-timer": ["ساعة إيقاف ومؤقت", "تتبع الوقت أو اضبط مؤقتًا تنازليًا."],
    "word-counter": ["عداد الكلمات والحروف", "احسب الكلمات والحروف والجمل ووقت القراءة."],
    "find-replace": ["البحث والاستبدال في النص", "ابحث عن الكلمات أو التعابير واستبدلها فورًا."],
    "text-diff": ["مقارنة النصوص", "اكتشف الفروقات بين نصين جنبًا إلى جنب."],
    "text-cleaner": ["منظف النصوص", "أزل المسافات الزائدة والأسطر الفارغة والمكررة."],
    "case-converter": ["محول حالة الأحرف", "حوّل النصوص الإنجليزية بين الأحرف الكبيرة والصغيرة."],
    "text-redactor": ["إخفاء البيانات الحساسة", "إخفاء البريد الإلكتروني والأرقام محليًا."],
    "json-formatter": ["منسّق وفاحص JSON", "تنسيق والتحقق من صحة ملفات JSON فورًا."],
    "csv-json-converter": ["محول CSV إلى JSON", "تحويل الجداول بين CSV وJSON بسهولة."],
    "xml-formatter": ["منسّق XML", "تنسيق وفحص شيفرات XML داخل المتصفح."],
    "base64": ["تشفير وفك Base64", "تحويل النصوص إلى Base64 والعكس محليًا."],
    "regex-tester": ["مختبر التعابير النمطية", "اختبر Regex مع عرض التطابقات مباشرة."],
    "checklist": ["صانع قوائم المهام", "أنشئ قوائم مهام محفوظة محليًا على جهازك."],
    "password-generator": ["مولد كلمات المرور", "أنشئ كلمات مرور قوية وعشوائية على جهازك."],
    "image-tool": ["استوديو ضغط الصور", "اضغط الصور وحوّلها إلى WebP وJPG محليًا."],
    "compress-image-to-50kb": ["ضغط الصور إلى 50KB", "صغّر الصور لتناسب حدود الاستمارات."],
    "compress-image-to-100kb": ["ضغط الصور إلى 100KB", "اضغط صور JPG وPNG إلى 100 كيلوبايت."],
    "image-resizer": ["تغيير أبعاد الصور", "اضبط العرض والارتفاع بالبكسل بدقة."],
    "png-to-webp": ["تحويل PNG إلى WebP", "قلّل حجم صور PNG بتحويلها إلى WebP."],
    "heic-to-jpg": ["تحويل HEIC إلى JPG", "حوّل صور آيفون إلى JPG بدون رفعها."]
  },
  es: {
    "word-counter": ["Contador de palabras", "Cuenta palabras, caracteres y tiempo de lectura."],
    "find-replace": ["Buscar y reemplazar texto", "Reemplaza palabras, frases o regex al instante."],
    "text-diff": ["Comparador de textos", "Compara dos borradores y resalta los cambios."],
    "text-cleaner": ["Limpiador de texto", "Elimina espacios extra y líneas duplicadas."],
    "json-formatter": ["Formateador JSON", "Valida y formatea JSON en tu navegador."],
    "password-generator": ["Generador de contraseñas", "Crea contraseñas seguras localmente."]
  }
};

const EN_TOOLS = {
  "business-days": {
    category: "Date & Time Tools",
    catSlug: "time",
    appCategory: "UtilitiesApplication",
    title: "Business Days Calculator (Free) — Days From Today | QuickToolls",
    desc: "Calculate 5, 10, 15, 30, or 40 business days from today instantly. Skip weekends automatically—100% free, private, no signup, runs in your browser.",
    h1: "Free Business Days Calculator — Instant Working Days From Today",
    lede: "Find the exact calendar date 5, 10, 15, 30, or 40 business days from today—or add and subtract any number of working days while automatically skipping weekends.",
    steps: [
      "Keep today's local date as the Start Date or pick any custom start date.",
      "Choose whether to Add (+) or Subtract (−) working days and enter the count (or click a quick preset such as +5, +10, +15, +30, or +40 Days).",
      "Select your weekend schedule (Saturday & Sunday for US/global schedules, or Friday & Saturday for Gulf/Middle East workweeks).",
      "Read the instant target date, weekday, total calendar span, and weekend days skipped."
    ],
    example: "Suppose you submit a US wire transfer or loan disclosure on Wednesday with a 10-business-day processing window. Starting Wednesday, the calculator skips two full weekends (4 weekend days) and lands exactly 14 calendar days later on Wednesday—giving you an accurate delivery target without manually counting calendar squares.",
    extraHtml: '<div class="callout"><p><strong>Quick Target Date Presets:</strong> Jump straight to live pre-calculated dates for <a href="../5-business-days-from-today/">5 business days from today</a>, <a href="../10-business-days-from-today/">10 business days from today</a>, <a href="../15-business-days-from-today/">15 business days from today</a>, <a href="../30-business-days-from-today/">30 business days from today</a>, or <a href="../40-business-days-from-today/">40 business days from today</a>.</p></div>',
    faqs: [
      ["How are business days calculated?", "Business days count standard working weekdays (Monday through Friday in the US and most regions, or Sunday through Thursday where selected) while excluding weekend days."],
      ["How many calendar days is 10 business days?", "10 business days usually equals 14 calendar days (two full workweeks including two weekends), unless a public or bank holiday falls in between."],
      ["Does this calculator automatically exclude federal holidays?", "No. Weekends are excluded automatically, while regional and bank holidays vary by country and state. Add 1 extra business day for each observed holiday during your date window."],
      ["Can I calculate 5, 15, 30, or 40 business days from today?", "Yes. Click the preset buttons above or open our dedicated preset pages for 5, 10, 15, 30, or 40 business days from today for an immediate live result."],
      ["Is this business days calculator free and private?", "Yes. It is 100% free with no signup, and every calculation runs locally inside your browser using your device clock."]
    ],
    related: ["5-business-days-from-today", "10-business-days-from-today", "15-business-days-from-today", "30-business-days-from-today", "40-business-days-from-today", "date-calculator"]
  },
  "date-calculator": {
    category: "Date & Time Tools",
    catSlug: "time",
    appCategory: "UtilitiesApplication",
    title: "Online Date Calculator — Free Days Between Dates | QuickToolls",
    desc: "Free online date calculator to count exact days, weeks, months, and years between dates or add/subtract days. Instant, 100% private, zero signup.",
    h1: "Free Online Date Calculator — Days Between Dates & Add/Subtract",
    lede: "Calculate the exact number of calendar days, weeks, months, and weekdays between any two dates—or add and subtract days, weeks, months, or years instantly.",
    steps: [
      "Choose your mode: calculate the duration between a Start Date and End Date, or switch to Add/Subtract time from a date.",
      "Enter or pick your dates using the calendar controls.",
      "Review the exact calendar days, full weeks plus remaining days, approximate months, and weekdays immediately.",
      "Need working days only without weekends? Switch to our Business Days Calculator in one click."
    ],
    example: "To check a 90-day US commercial lease notice from March 1 to May 30, enter both dates. The calculator accounts for 31-day months (March and May) and 30-day months (April) automatically, showing 90 exact calendar days (12 weeks and 6 days) with zero manual calendar math.",
    faqs: [
      ["Does the online date calculator handle leap years automatically?", "Yes. February 29 in leap years (such as 2024 and 2028) is accounted for automatically when counting days between dates."],
      ["Are start and end dates inclusive or exclusive?", "Standard date differences count the elapsed calendar days between the start date and end date. Add 1 day if your deadline counts both the first and final day inclusively."],
      ["How do I count only weekdays and exclude weekends?", "Use our dedicated Business Days Calculator to exclude Saturdays and Sundays (or Fridays and Saturdays) automatically."],
      ["Can I add or subtract weeks and months from a date?", "Yes. Enter any starting date and add or subtract days, weeks, months, or years to find the exact resulting date and day of the week."],
      ["Does QuickToolls store the dates I enter?", "No. All date calculations execute locally in JavaScript inside your browser with zero server communication."]
    ],
    related: ["business-days", "days-until", "age-calculator", "time-zone-converter", "timestamp-converter", "stopwatch-timer"]
  },
  "word-counter": {
    category: "Text Tools",
    catSlug: "text",
    appCategory: "UtilitiesApplication",
    title: "Word Counter & Character Count Online — Free & Instant | QuickToolls",
    desc: "Count words, characters, sentences, paragraphs, and reading time in real time. Free, instant, 100% private online word counter with no signup required.",
    h1: "Free Online Word & Character Counter",
    lede: "Count words, characters (with and without spaces), sentences, paragraphs, reading time, and top keyword density live as you type—100% private in your browser.",
    steps: [
      "Paste or type your essay, article, social post, or meta description into the editor.",
      "Watch word count, character count (with and without spaces), sentence count, and estimated reading time update in real time.",
      "Inspect keyword frequency to spot overused terms or check SEO keyword balance.",
      "Copy your polished text or clear the workspace when done—nothing is ever saved on a server."
    ],
    example: "Suppose you are writing a Google Ads headline (30-character limit) or an SEO meta description (155-character target). Paste your draft to verify it is 148 characters including spaces and 24 words—fitting cleanly without search-result truncation.",
    faqs: [
      ["How is reading time estimated?", "Reading time uses an average silent reading speed of roughly 200–225 words per minute, giving a realistic estimate for blog posts, essays, and reports."],
      ["Does the character count include spaces?", "The tool displays both characters with spaces and characters without spaces so you can match strict form, SMS, or publishing limits."],
      ["Is my writing uploaded or stored anywhere?", "Never. Your text stays strictly inside your browser tab's memory and disappears when you close or refresh the page."],
      ["Is there a word limit on the counter?", "There is no artificial cap. Standard articles, full manuscripts, and long transcripts of tens of thousands of words count smoothly on modern devices."]
    ],
    related: ["find-replace", "text-diff", "text-cleaner", "case-converter", "word-frequency", "text-redactor"]
  },
  "json-formatter": {
    category: "Developer Tools",
    catSlug: "dev",
    appCategory: "DeveloperApplication",
    title: "JSON Formatter & Validator Online — Free & Private | QuickToolls",
    desc: "Format, validate, and beautify JSON data online with syntax highlighting and instant error detection. 100% client-side privacy—no upload.",
    h1: "Free Online JSON Formatter & Validator",
    lede: "Beautify, minify, and validate JSON payloads locally in your browser with instant syntax error diagnostics—zero data ever leaves your device.",
    steps: [
      "Paste raw or minified JSON from an API response, config file, or webhook payload into the editor.",
      "Click Format / Beautify to indent nested objects and arrays cleanly, or click Minify to strip extra whitespace.",
      "If the JSON is invalid, inspect the highlighted syntax error message to fix missing quotes, brackets, or trailing commas.",
      "Copy or download the validated JSON output directly from your browser."
    ],
    example: "When debugging a compact webhook payload like {\"id\":42,\"status\":\"paid\",\"amount\":199.50}, formatting expands it into cleanly indented multi-line JSON and immediately flags any invalid trailing comma before it breaks your production parser.",
    faqs: [
      ["Is it safe to paste API payloads into this JSON formatter?", "Yes—all parsing and formatting run locally via JavaScript in your browser with zero network requests. Still, avoid pasting live production secrets or private keys into any browser tab."],
      ["Why does valid JavaScript object syntax sometimes fail JSON validation?", "Strict JSON requires double quotes around every property name and string value, forbids trailing commas after the last item, and does not allow comments."],
      ["Can I minify formatted JSON back into a single line?", "Yes. Click Minify to remove all unnecessary whitespace and line breaks for compact transmission or storage."],
      ["Does it work offline once loaded?", "Yes. Because formatting executes using native browser JSON APIs with no backend calls, it works completely offline once the page is open."]
    ],
    related: ["csv-json-converter", "xml-formatter", "base64", "jwt-decoder", "regex-tester", "sql-formatter"]
  },
  "text-diff": {
    category: "Text Tools",
    catSlug: "text",
    appCategory: "UtilitiesApplication",
    title: "Text Diff Checker — Compare Text Online Free & Private | QuickToolls",
    desc: "Compare two text blocks or code files side by side and highlight every difference instantly. Free, fast, and 100% private in-browser tool.",
    h1: "Free Online Text Diff Checker",
    lede: "Compare two text drafts, contracts, or code snippets side by side and instantly highlight every added, removed, or modified line locally in your browser.",
    steps: [
      "Paste the original version into the left text box and the updated version into the right text box.",
      "Choose any comparison options (such as ignoring whitespace or case differences if available).",
      "Click Compare to highlight insertions, deletions, and unchanged lines clearly.",
      "Review every change before approving a draft, contract edit, or code pull request."
    ],
    example: "Paste Version 1 and Version 2 of a freelance scope agreement or configuration file to spot a single changed dollar figure or modified parameter in seconds instead of reading hundreds of lines manually.",
    faqs: [
      ["Are the two documents I compare uploaded to a server?", "No. All diff calculations run 100% locally in your browser memory—no text is uploaded, logged, or stored."],
      ["Can I compare source code, JSON, or CSV files?", "Yes. The diff checker works on plain text, HTML, CSS, JavaScript, JSON, Markdown, SQL, and configuration files."],
      ["Why do lines with identical words sometimes appear changed?", "Extra trailing spaces, tabs, or differing line breaks can mark a line as modified. Trim whitespace or normalize line endings when comparing copied text."],
      ["Is there a limit on how many comparisons I can run?", "No. The tool is completely free with unlimited local comparisons and no account required."]
    ],
    related: ["find-replace", "word-counter", "text-cleaner", "text-redactor", "markdown-preview", "json-formatter"]
  },
  "checklist": {
    category: "Productivity Tools",
    catSlug: "productivity",
    appCategory: "ProductivityApplication",
    title: "Free Online Checklist Maker — Create & Track Lists | QuickToolls",
    desc: "Create and manage free online checklists for daily tasks, travel, and projects. Check off items and export a copy—100% private, no signup.",
    h1: "Free Online Checklist Maker",
    lede: "Build interactive daily, packing, moving, or project checklists in seconds. Track completion live and save privately in your browser with zero login required.",
    steps: [
      "Type a task into the input box and press Enter or click Add to build your checklist.",
      "Click any checkbox to mark items complete and monitor your real-time progress bar.",
      "Reorder, filter, or delete completed tasks as your project moves forward.",
      "Print or copy your checklist as plain text whenever you want a backup."
    ],
    example: "Create a 12-item US home-closing checklist (order home inspection, lock mortgage rate, bind homeowners insurance, wire earnest money, review Closing Disclosure) and check off each milestone right from your browser.",
    faqs: [
      ["Where are my checklist items saved?", "Items are saved strictly in your browser's localStorage on your current device. They are not uploaded to any cloud server or shared across devices."],
      ["Do I need an account or email to save a checklist?", "No. Open the page and start adding items immediately with zero signup or login."],
      ["Will my checklist disappear if I close the browser tab?", "No—your list stays stored in this browser until you clear the list or clear site data in your browser settings (private/incognito windows clear on close)."],
      ["Can I print or export my checklist?", "Yes. You can copy or print your checklist directly from the browser for offline reference."]
    ],
    related: ["stopwatch-timer", "business-days", "date-calculator", "word-counter", "password-generator", "random-picker"]
  },
  "image-tool": {
    category: "Image Tools",
    catSlug: "image",
    appCategory: "MultimediaApplication",
    title: "Compress Image Online Free — Resize & Convert | QuickToolls",
    desc: "Compress, resize, and convert JPG, PNG, WebP, and AVIF images locally in your browser. Free, instant, 100% private with zero server uploads.",
    h1: "Compress Image Online Free — Resize & Convert",
    lede: "Shrink image file sizes, resize pixel dimensions, and convert between JPG, PNG, and WebP locally in your browser—100% private with zero file uploads.",
    steps: [
      "Select or drag and drop a JPG, PNG, WebP, or AVIF photo from your device.",
      "Choose your target output format (WebP for smallest web files, JPG for universal compatibility, or PNG for transparency) and adjust the quality slider or max width.",
      "Preview the reduced file size and visual clarity before saving.",
      "Download your optimized image instantly with zero watermarks or upload queues."
    ],
    example: "Drop a 3.4 MB smartphone product photo, set max width to 1200 px, select WebP at 82% quality, and cut the file size to ~110 KB—over 96% smaller for fast web page loading while staying crisp on retina screens.",
    faqs: [
      ["Are my photos uploaded to QuickToolls servers?", "Never. Every image is decoded, resized, and re-encoded locally using your browser's HTML5 Canvas API."],
      ["Which format produces the smallest file size for websites?", "WebP typically produces 25%–35% smaller files than equivalent JPEG or PNG images while preserving sharp detail and optional transparency."],
      ["Will compressing an image reduce its quality?", "Lossy formats like JPEG and WebP trade small amounts of visual detail for major file-size reductions. Keep a backup of your original photo and check the preview before downloading."],
      ["Need an exact 50 KB or 100 KB limit for an online form?", "Try our dedicated Compress Image to 50KB and Compress Image to 100KB tools for automated portal-limit targeting."]
    ],
    related: ["compress-image-to-50kb", "compress-image-to-100kb", "image-resizer", "png-to-webp", "heic-to-jpg", "images-to-pdf"]
  },
  "text-redactor": {
    category: "Text Tools",
    catSlug: "text",
    appCategory: "UtilitiesApplication",
    title: "Free Online Text Redactor — Hide Emails & Phones Privately | QuickToolls",
    desc: "Mask email addresses, phone numbers, and long numeric IDs in text locally in your browser. Zero server uploads, 100% private, instant, and free.",
    h1: "Zero-Upload Text Redactor Online",
    lede: "Mask email addresses, phone numbers, and long numeric IDs before sharing logs, transcripts, or screenshots—100% local browser processing with zero uploads.",
    steps: [
      "Paste the text, support log, or transcript you want to sanitize into the input box.",
      "Select which patterns to mask: email addresses, phone numbers, and 8–18 digit numeric IDs.",
      "Click Redact Text to replace matching patterns with clean redaction markers.",
      "Carefully review the output for names, street addresses, or custom identifiers before copying or downloading."
    ],
    example: "Before sharing a customer bug report with an external developer, paste the log to automatically turn 'Contact jane.doe@example.com or 555-019-2834 regarding account 4928173645' into 'Contact [REDACTED_EMAIL] or [REDACTED_PHONE] regarding account [REDACTED_ID]'.",
    faqs: [
      ["Is my text uploaded?", "No. Redaction is performed locally in your browser. The text is not sent to QuickToolls."],
      ["Which details can be masked?", "You can mask email addresses, phone-like number sequences, and standalone numeric IDs between 8 and 18 digits."],
      ["Does this guarantee that all personal data is removed?", "No. Patterns vary by country and format. Review the output and manually check names, addresses, account details, and unusual identifiers."],
      ["Can I redact a PDF or image with this tool?", "No. This tool only processes text you paste into the text box. Use a dedicated document redaction workflow for PDFs or images."]
    ],
    related: ["find-replace", "text-cleaner", "text-diff", "word-counter", "json-formatter", "password-generator"]
  }
};

const AR_TOOLS = {
  "business-days": {
    category: "أدوات الوقت والتاريخ",
    appCategory: "UtilitiesApplication",
    title: "حاسبة أيام العمل مجاناً — حساب 5 و10 و30 يوم عمل | QuickToolls",
    desc: "احسب التاريخ النهائي بعد إضافة أو طرح 5 أو 10 أو 30 يوم عمل مع استبعاد عطلة الجمعة والسبت أو السبت والأحد تلقائياً. مجانية وتعمل محلياً.",
    steps: [
      "اترك تاريخ اليوم كتاريخ بداية أو اختر أي تاريخ آخر من التقويم.",
      "اختر إضافة (+) أو طرح (−) وأدخل عدد أيام العمل أو اضغط أحد الأزرار السريعة (+5 أو +10 أو +30).",
      "حدد نظام العطلة الأسبوعية (الجمعة والسبت لدول الخليج أو السبت والأحد دولياً).",
      "اطّلع فوراً على التاريخ المتوقع واليوم وعدد الأيام الميلادية وأيام العطلة المستبعدة."
    ],
    example: "إذا بدأت معاملة بنكية يوم الأحد وتستغرق 10 أيام عمل بنظام عطلة الجمعة والسبت، ستتجاوز الحاسبة عطلتي نهاية أسبوع لتعطيك التاريخ الدقيق بعد 14 يوماً ميلادياً.",
    faqs: [
      ["كيف تحسب الأداة أيام العمل؟", "تحسب الأداة أيام الدوام الرسمية فقط وتستبعد تلقائياً أيام عطلة نهاية الأسبوع التي تختارها."],
      ["هل تدعم الحاسبة عطلة الجمعة والسبت؟", "نعم، يمكنك التبديل الفوري بين عطلة الجمعة والسبت (السعودية والخليج) والسبت والأحد (الدولي)."],
      ["هل تُستبعد الإجازات الرسمية تلقائياً؟", "لا، الإجازات الوطنية تختلف حسب الدولة؛ أضف يوماً إضافياً لكل إجازة رسمية تقع ضمن الفترة."],
      ["هل الأداة مجانية وتحفظ خصوصيتي؟", "نعم، تعمل 100% داخل متصفحك بدون تسجيل أو إرسال أي بيانات لخادم."]
    ],
    related: ["date-calculator", "days-until", "age-calculator", "time-zone-converter", "stopwatch-timer"]
  },
  "date-calculator": {
    category: "أدوات الوقت والتاريخ",
    appCategory: "UtilitiesApplication",
    title: "حاسبة التاريخ والفرق بين تاريخين مجاناً | QuickToolls",
    desc: "احسب عدد الأيام والأسابيع والأشهر بين تاريخين أو أضف واطرح الأيام من أي تاريخ فوراً ومجاناً داخل متصفحك.",
    steps: [
      "اختر تاريخ البداية وتاريخ النهاية لحساب المدة الدقيقة بينهما.",
      "أو انتقل لوضع إضافة وطرح الأيام والأسابيع والأشهر من أي تاريخ.",
      "راجع النتيجة الفورية بالأيام والأسابيع والأشهر واسم اليوم.",
      "لحساب أيام العمل دون العطلات، استخدم حاسبة أيام العمل."
    ],
    example: "عند حساب مدة عقد إيجار من 1 مارس إلى 30 مايو، تراعي الحاسبة تلقائياً عدد أيام كل شهر لتعطيك 90 يوماً بالضبط.",
    faqs: [
      ["هل تراعي حاسبة التاريخ السنوات الكبيسة؟", "نعم، يتم احتساب 29 فبراير في السنوات الكبيسة تلقائياً وبدقة."],
      ["كيف أحسب أيام العمل فقط دون العطلات؟", "استخدم حاسبة أيام العمل لاستبعاد عطلة نهاية الأسبوع تلقائياً."],
      ["هل يتم حفظ التواريخ التي أدخلها؟", "لا، تتم جميع الحسابات محلياً في متصفحك ولا تُرسل لأي خادم."],
      ["هل الأداة مجانية على الهاتف والكمبيوتر؟", "نعم، مجانية بالكامل وتعمل بسلاسة على جميع الشاشات."]
    ],
    related: ["business-days", "days-until", "age-calculator", "time-zone-converter", "stopwatch-timer"]
  },
  "word-counter": {
    category: "أدوات النصوص",
    appCategory: "UtilitiesApplication",
    title: "عداد الكلمات والحروف أونلاين مجاناً | QuickToolls",
    desc: "احسب عدد الكلمات والحروف مع وبدون مسافات والجمل ووقت القراءة لحظياً. أداة مجانية وخاصة 100% داخل متصفحك.",
    steps: [
      "الصق النص أو اكتب مباشرة داخل مربع التحرير.",
      "تابع تحديث عدد الكلمات والحروف والجمل والفقرات ووقت القراءة فورياً.",
      "راجع الكلمات الأكثر تكراراً لتحسين أسلوب الكتابة وتوازن المقال.",
      "انسخ النص النهائي أو امسح المربع؛ لا يُرفع أي حرف لخادم خارجي."
    ],
    example: "عند كتابة وصف تعريفي لمقال أو منشور بحد أقصى 160 حرفاً، الصق النص للتحقق فوراً من طوله الدقيق مع المسافات قبل النشر.",
    faqs: [
      ["هل يدعم العداد اللغة العربية بدقة؟", "نعم، يحسب الكلمات والحروف العربية والإنجليزية والمختلطة بدقة فورية."],
      ["كيف يُحسب وقت القراءة التقديري؟", "يُقدّر وقت القراءة بناءً على متوسط 200 إلى 225 كلمة في الدقيقة."],
      ["هل يُرسل نصي إلى أي خادم؟", "لا إطلاقاً، تتم المعالجة بالكامل داخل ذاكرة متصفحك فقط."],
      ["هل هناك حد أقصى لعدد الكلمات؟", "لا توجد حدود مصطنعة؛ يمكنك تحليل مقالات ومستندات طويلة فوراً."]
    ],
    related: ["find-replace", "text-diff", "text-cleaner", "case-converter", "text-redactor"]
  },
  "json-formatter": {
    category: "أدوات المطورين",
    appCategory: "DeveloperApplication",
    title: "منسّق وفاحص JSON أونلاين مجاناً وبخصوصية | QuickToolls",
    desc: "نسّق وتحقق من صحة بيانات JSON واكتشف الأخطاء البرمجية فورياً داخل متصفحك دون رفع البيانات لأي خادم.",
    steps: [
      "الصق كود JSON الخام أو المضغوط داخل المحرر.",
      "اضغط تنسيق (Format) لترتيب المسافات البادئة، أو ضغط (Minify) لتقليص الحجم.",
      "عند وجود خطأ نحوي، ستظهر رسالة واضحة لتصحيح علامات الاقتباس أو الفواصل.",
      "انسخ النتيجة الصالحة للاستخدام المباشر في مشروعك."
    ],
    example: "عند فحص استجابة API مضغوطة في سطر واحد، يحولها المنسّق فوراً إلى شجرة واضحة ويكشف أي فاصلة زائدة قبل تسببها بعطل برمجي.",
    faqs: [
      ["هل لصق بيانات JSON هنا آمن؟", "تتم المعالجة محلياً 100% في متصفحك دون أي طلب شبكي؛ ومع ذلك يُفضّل عدم لصق كلمات مرور أو مفاتيح سرية."],
      ["لماذا يرفض الفاحص الفاصلة الأخيرة في الكائن؟", "معيار JSON الصارم يمنع الفواصل اللاحقة ويشترط علامات اقتباس مزدوجة لجميع المفاتيح والنصوص."],
      ["هل يمكن ضغط JSON في سطر واحد؟", "نعم، استخدم زر الضغط لإزالة المسافات والأسطر الزائدة."],
      ["هل تعمل الأداة بدون إنترنت بعد تحميل الصفحة؟", "نعم، تعتمد على محرك المتصفح المحلي دون خادم."]
    ],
    related: ["csv-json-converter", "xml-formatter", "base64", "regex-tester", "text-diff"]
  },
  "text-diff": {
    category: "أدوات النصوص",
    appCategory: "UtilitiesApplication",
    title: "مقارنة النصوص واكتشاف الفروقات مجاناً | QuickToolls",
    desc: "قارن بين نصين أو ملفي كود جنبًا إلى جنب وأبرز كل إضافة وحذف فورياً بخصوصية تامة داخل متصفحك.",
    steps: [
      "الصق النسخة الأصلية في المربع الأول والنسخة المعدّلة في المربع الثاني.",
      "اضغط زر المقارنة لإظهار الأسطر المضافة والمحذوفة والمعدّلة بوضوح.",
      "راجع التغييرات سطرًا بسطر قبل اعتماد النسخة النهائية.",
      "امسح المربعات عند الانتهاء؛ نصوصك لا تغادر جهازك أبداً."
    ],
    example: "الصق نسختين من عقد عمل أو ملف إعدادات لاكتشاف تعديل رقم واحد أو شرط محذوف في ثوانٍ بدلاً من القراءة اليدوية الكاملة.",
    faqs: [
      ["هل تُرفع النصوص التي أقارنها إلى خادم؟", "لا، تتم المقارنة محلياً بالكامل داخل متصفحك."],
      ["هل تدعم الأداة مقارنة الأكواد والملفات العربية؟", "نعم، تدعم النصوص العربية والإنجليزية والأكواد البرمجية وملفات JSON وCSV."],
      ["لماذا يظهر سطر متطابق كمعدّل أحياناً؟", "قد توجد مسافة زائدة في نهاية السطر أو اختلاف في الفواصل؛ نظّف المسافات عند الحاجة."],
      ["هل الاستخدام مجاني بالكامل؟", "نعم، مجاني بدون تسجيل أو حد يومي."]
    ],
    related: ["find-replace", "word-counter", "text-cleaner", "text-redactor", "json-formatter"]
  },
  "checklist": {
    category: "أدوات الإنتاجية",
    appCategory: "ProductivityApplication",
    title: "صانع قوائم المهام التفاعلي مجاناً | QuickToolls",
    desc: "أنشئ قوائم مهام يومية وقوائم سفر ومشاريع وتابع إنجازك بسهولة. تُحفظ محلياً في متصفحك بدون تسجيل حساب.",
    steps: [
      "اكتب اسم المهمة في الحقل المخصص واضغط إضافة.",
      "ضع علامة صح بجانب كل مهمة منجزة لمتابعة نسبة التقدم.",
      "عدّل أو احذف المهام المكتملة في أي وقت.",
      "اطبع القائمة أو انسخها كنسخة احتياطية عند الحاجة."
    ],
    example: "أنشئ قائمة تجهيز للسفر أو قائمة مراجعة لمشروع من 10 خطوات وتابع تنفيذها مباشرة من هاتفك أو حاسوبك دون الحاجة لتطبيق خارجي.",
    faqs: [
      ["أين تُحفظ مهام القائمة؟", "تُحفظ محلياً في ذاكرة متصفحك (localStorage) فقط ولا تُرفع لأي خادم."],
      ["هل أحتاج إلى إنشاء حساب؟", "لا، يمكنك البدء فورًا بدون بريد إلكتروني أو تسجيل."],
      ["هل تُحذف القائمة عند إغلاق الصفحة؟", "تبقى محفوظة في نفس المتصفح حتى تمسح بيانات الموقع (أما التصفح الخفي فيمسحها عند الإغلاق)."],
      ["هل الأداة مجانية بالكامل؟", "نعم، مجانية 100% على الهاتف والكمبيوتر."]
    ],
    related: ["stopwatch-timer", "business-days", "date-calculator", "word-counter", "password-generator"]
  },
  "image-tool": {
    category: "أدوات الصور",
    appCategory: "MultimediaApplication",
    title: "ضغط الصور وتحويل WebP أونلاين مجاناً وبخصوصية | QuickToolls",
    desc: "اضغط صور JPG وPNG وحوّلها إلى WebP وغيّر أبعادها محلياً داخل متصفحك دون رفع الصور لأي خادم.",
    steps: [
      "اختر صورة من جهازك أو اسحبها مباشرة إلى مساحة العمل.",
      "حدد الصيغة المطلوبة (WebP أو JPG أو PNG) واضبط الجودة أو العرض الأقصى.",
      "عاين الحجم الجديد وجودة الصورة قبل الحفظ.",
      "نزّل الصورة المضغوطة فوراً بدون علامة مائية أو انتظار."
    ],
    example: "حوّل صورة منتج بحجم 3 ميجابايت إلى صيغة WebP بجودة 82% ليصبح حجمها قرابة 110 كيلوبايت مع الحفاظ على وضوح ممتاز للمواقع والمتاجر.",
    faqs: [
      ["هل تُرفع صوري إلى خوادم QuickToolls؟", "لا إطلاقاً، تتم معالجة وضغط كل صورة محلياً داخل متصفحك باستخدام Canvas API."],
      ["ما أفضل صيغة لتقليل حجم صور المواقع؟", "صيغة WebP توفر عادةً حجماً أصغر بنسبة 25% إلى 35% مقارنةً بـ JPG وPNG مع جودة ممتازة."],
      ["هل أستطيع ضغط صورة إلى 50KB أو 100KB تحديداً؟", "نعم، يمكنك أيضاً استخدام أداتي ضغط الصور إلى 50KB و100KB المخصصتين للاستمارات."],
      ["هل الأداة مجانية وبدون علامة مائية؟", "نعم، مجانية بالكامل ولا تضيف أي علامات مائية."]
    ],
    related: ["compress-image-to-50kb", "compress-image-to-100kb", "image-resizer", "png-to-webp", "heic-to-jpg"]
  },
  "text-redactor": {
    category: "أدوات النصوص",
    appCategory: "UtilitiesApplication",
    title: "إخفاء البيانات الحساسة من النصوص أونلاين مجاناً | QuickToolls",
    desc: "أخفِ عناوين البريد الإلكتروني وأرقام الهواتف وأرقام الهويات الطويلة من النصوص محلياً داخل متصفحك دون رفع أي نص.",
    steps: [
      "الصق النص أو المحادثة التي تريد تنقيحها داخل مربع الإدخال.",
      "اختر أنواع البيانات المطلوب إخفاؤها (البريد، أرقام الهواتف، الأرقام الطويلة).",
      "اضغط إخفاء البيانات وراجع النص الناتج للتأكد من عدم بقاء أسماء أو عناوين خاصة.",
      "انسخ النص المنقّح أو نزّله بأمان."
    ],
    example: "قبل مشاركة سجل دعم فني مع فريق خارجي، الصق النص لإخفاء البريد الإلكتروني ورقم الهاتف ورقم الحساب تلقائياً بوسوم بديلة واضحة.",
    faqs: [
      ["هل يتم رفع النص إلى خادم؟", "لا، تتم عملية الإخفاء محلياً بالكامل داخل متصفحك."],
      ["ما أنواع البيانات التي يمكن إخفاؤها؟", "عناوين البريد الإلكتروني، تسلسلات أرقام الهواتف، والأرقام التعريفية المستقلة بين 8 و18 خانة."],
      ["هل يضمن ذلك إزالة كل البيانات الشخصية تلقائياً؟", "لا، تختلف الأنماط حسب الدولة والصيغة؛ راجع النص الناتج دائماً للتأكد من إخفاء الأسماء والعناوين."],
      ["هل تعمل الأداة مع ملفات PDF أو الصور؟", "لا، تعالج الأداة النصوص الملصقة فقط داخل المتصفح."]
    ],
    related: ["find-replace", "text-cleaner", "text-diff", "word-counter", "json-formatter"]
  }
};

function buildRelatedHtml(locale, ids, rootPrefix) {
  const cat = RELATED_CATALOG[locale] || RELATED_CATALOG.en;
  const heading = locale === "ar" ? "أدوات ذات صلة" : locale === "es" ? "Herramientas relacionadas" : "Related Tools";
  const sub = locale === "ar"
    ? "أكمل مهمتك بهذه الأدوات المجانية التي تعمل محلياً في متصفحك."
    : locale === "es"
      ? "Continúa tu flujo de trabajo con estas utilidades gratuitas en el navegador."
      : "Continue your workflow with these fast, privacy-first browser tools.";
  const toolBase = locale === "en" ? rootPrefix + "tools/" : rootPrefix + locale + "/tools/";
  const cards = ids.filter((id) => cat[id]).map((id) => {
    const [name, desc] = cat[id];
    return '<a class="related-tool-card" href="' + toolBase + id + '/"><div class="related-tool-head"><img class="related-tool-3d" src="' + rootPrefix + 'assets/img/tools-3d/' + id + '.png" alt="" width="38" height="38" loading="lazy" decoding="async"><strong>' + esc(name) + '</strong></div><span>' + esc(desc) + '</span></a>';
  }).join("\n        ");
  return '\n    <section class="related-tools-section" aria-labelledby="related-tools-heading">\n' +
    '      <h2 id="related-tools-heading">' + esc(heading) + '</h2>\n' +
    '      <p>' + esc(sub) + '</p>\n' +
    '      <div class="related-tools-grid">\n        ' + cards + '\n      </div>\n' +
    '    </section>';
}

function buildEditorialHtml(locale, data, preserveTable) {
  const stepsTitle = locale === "ar" ? "طريقة الاستخدام" : locale === "es" ? "Cómo usar esta herramienta" : "How to Use This Tool";
  const exampleTitle = locale === "ar" ? "مثال عملي" : locale === "es" ? "Ejemplo práctico" : "Practical Worked Example";
  const benefitsTitle = locale === "ar" ? "أبرز المزايا" : locale === "es" ? "Ventajas clave" : "Key Benefits";
  const faqTitle = locale === "ar" ? "الأسئلة الشائعة" : locale === "es" ? "Preguntas frecuentes" : "Frequently Asked Questions";

  const benefits = locale === "ar"
    ? [
        "<strong>خصوصية 100%:</strong> تتم جميع العمليات محلياً داخل متصفحك دون رفع ملفات أو نصوص لأي خادم.",
        "<strong>نتائج فورية:</strong> بدون انتظار أو طوابير معالجة، وتعمل بسلاسة على الجوال والكمبيوتر.",
        "<strong>مجانية بالكامل:</strong> بدون تسجيل حساب أو اشتراك أو حدود استخدام يومية."
      ]
    : locale === "es"
      ? [
          "<strong>100% Privada:</strong> Todo se procesa localmente en tu navegador sin subir datos a ningún servidor.",
          "<strong>Resultados al instante:</strong> Rápida en ordenador, tableta y móvil sin colas.",
          "<strong>Totalmente gratis:</strong> Sin cuentas, sin suscripciones ni límites diarios."
        ]
      : [
          "<strong>100% Private (Zero Uploads):</strong> Everything runs locally inside your browser tab; your text, dates, and files never touch a remote server.",
          "<strong>Instant Results:</strong> Zero queues, zero lag, and responsive controls on mobile, tablet, and desktop.",
          "<strong>Completely Free:</strong> No account creation, no daily limits, and no watermarks."
        ];

  const faqItems = data.faqs.map(([q, a]) =>
    "<details><summary>" + esc(q) + "</summary><p>" + esc(a) + "</p></details>"
  ).join("\n        ");

  return '<article class="editorial-card prose">\n' +
    (data.extraHtml ? "      " + data.extraHtml + "\n" : "") +
    "      <h2>" + esc(stepsTitle) + "</h2>\n" +
    "      <ol>\n        " + data.steps.map((s) => "<li>" + esc(s) + "</li>").join("\n        ") + "\n      </ol>\n" +
    "      <h2>" + esc(exampleTitle) + "</h2>\n" +
    "      <p>" + esc(data.example) + "</p>\n" +
    (preserveTable ? "      " + preserveTable + "\n" : "") +
    "      <h2>" + esc(benefitsTitle) + "</h2>\n" +
    "      <ul>\n        " + benefits.map((b) => "<li>" + b + "</li>").join("\n        ") + "\n      </ul>\n" +
    "      <h2>" + esc(faqTitle) + "</h2>\n" +
    '      <div class="faq">\n        ' + faqItems + "\n      </div>\n" +
    "    </article>";
}

function buildFooterHtml(locale, root) {
  if (locale === "ar") {
    return '  <footer class="site-footer">\n' +
      '    <div class="container">\n' +
      '      <div class="footer-grid">\n' +
      '        <div class="footer-col">\n' +
      '          <a href="' + root + 'ar/index.html" class="brand"><img src="' + root + 'assets/img/favicon.svg" alt="" class="brand-logo" width="34" height="34"><span>Quick<span class="brand-accent">Toolls</span></span></a>\n' +
      '          <p>83 أداة متصفح مجانية و52 حاسبة عقارية تعمل محلياً 100% على جهازك بدون رفع ملفاتك لأي خادم.</p>\n' +
      '        </div>\n' +
      '        <div class="footer-col"><h4>أدوات PDF والصور</h4><ul>\n' +
      '          <li><a href="' + root + 'ar/tools/image-tool/">استوديو وضغط الصور</a></li>\n' +
      '          <li><a href="' + root + 'ar/tools/pdf-merge/">دمج ملفات PDF</a></li>\n' +
      '          <li><a href="' + root + 'ar/tools/compress-pdf-to-200kb/">ضغط PDF إلى 200KB</a></li>\n' +
      '          <li><a href="' + root + 'ar/tools/png-to-webp/">تحويل PNG إلى WebP</a></li>\n' +
      '        </ul></div>\n' +
      '        <div class="footer-col"><h4>النصوص والمطورون</h4><ul>\n' +
      '          <li><a href="' + root + 'ar/tools/word-counter/">عداد الكلمات والحروف</a></li>\n' +
      '          <li><a href="' + root + 'ar/tools/text-diff/">مقارنة النصوص</a></li>\n' +
      '          <li><a href="' + root + 'ar/tools/json-formatter/">منسّق وفاحص JSON</a></li>\n' +
      '          <li><a href="' + root + 'ar/tools/checklist/">صانع قوائم المهام</a></li>\n' +
      '        </ul></div>\n' +
      '        <div class="footer-col"><h4>الحاسبات والوقت</h4><ul>\n' +
      '          <li><a href="' + root + 'ar/tools/business-days/">حاسبة أيام العمل</a></li>\n' +
      '          <li><a href="' + root + 'ar/tools/date-calculator/">حاسبة التاريخ</a></li>\n' +
      '          <li><a href="' + root + 'real-estate-tools/">حاسبات العقار (52)</a></li>\n' +
      '          <li><a href="' + root + 'ar/articles/">الأدلة والمقالات</a></li>\n' +
      '        </ul></div>\n' +
      '        <div class="footer-col"><h4>الموقع والسياسات</h4><ul>\n' +
      '          <li><a href="' + root + 'ar/pages/about/">من نحن</a></li>\n' +
      '          <li><a href="' + root + 'ar/pages/contact/">اتصل بنا</a></li>\n' +
      '          <li><a href="' + root + 'ar/pages/privacy/">سياسة الخصوصية</a></li>\n' +
      '          <li><a href="' + root + 'ar/pages/terms/">الشروط والأحكام</a></li>\n' +
      '          <li><a href="' + root + 'ar/pages/disclaimer/">إخلاء المسؤولية</a></li>\n' +
      '        </ul></div>\n' +
      '      </div>\n' +
      '      <div class="footer-bottom"><span>&copy; 2026 QuickToolls (quicktoolls.com). جميع الحقوق محفوظة.</span><span>معالجة محلية 100% داخل المتصفح &bull; EN / AR / ES</span></div>\n' +
      '    </div>\n' +
      '  </footer>';
  }
  if (locale === "es") {
    return '  <footer class="site-footer">\n' +
      '    <div class="container">\n' +
      '      <div class="footer-grid">\n' +
      '        <div class="footer-col">\n' +
      '          <a href="' + root + 'es/index.html" class="brand"><img src="' + root + 'assets/img/favicon.svg" alt="" class="brand-logo" width="34" height="34"><span>Quick<span class="brand-accent">Toolls</span></span></a>\n' +
      '          <p>83 herramientas gratuitas en tu navegador y 52 calculadoras inmobiliarias. Sin subir archivos ni crear cuentas.</p>\n' +
      '        </div>\n' +
      '        <div class="footer-col"><h4>Información y políticas</h4><ul>\n' +
      '          <li><a href="' + root + 'es/articles/">Guías y artículos</a></li>\n' +
      '          <li><a href="' + root + 'es/pages/about/">Acerca de</a></li>\n' +
      '          <li><a href="' + root + 'es/pages/contact/">Contacto</a></li>\n' +
      '          <li><a href="' + root + 'es/pages/privacy/">Política de privacidad</a></li>\n' +
      '          <li><a href="' + root + 'es/pages/terms/">Términos de uso</a></li>\n' +
      '          <li><a href="' + root + 'es/pages/disclaimer/">Aviso legal</a></li>\n' +
      '        </ul></div>\n' +
      '      </div>\n' +
      '      <div class="footer-bottom"><span>&copy; 2026 QuickToolls (quicktoolls.com).</span><span>Procesamiento 100% local &bull; EN / AR / ES</span></div>\n' +
      '    </div>\n' +
      '  </footer>';
  }
  return '  <footer class="site-footer">\n' +
    '    <div class="container">\n' +
    '      <div class="footer-grid">\n' +
    '        <div class="footer-col">\n' +
    '          <a href="' + root + 'index.html" class="brand"><img src="' + root + 'assets/img/favicon.svg" alt="" class="brand-logo" width="34" height="34"><span>Quick<span class="brand-accent">Toolls</span></span></a>\n' +
    '          <p>83 free client-side browser tools &amp; 52 US real estate calculators. Zero file uploads, zero sign-ups, instant results.</p>\n' +
    '        </div>\n' +
    '        <div class="footer-col"><h4>PDF &amp; Image Suite</h4><ul>\n' +
    '          <li><a href="' + root + 'tools/image-tool/">Image Compressor &amp; WebP</a></li>\n' +
    '          <li><a href="' + root + 'tools/pdf-merge/">Merge PDF</a></li>\n' +
    '          <li><a href="' + root + 'tools/compress-pdf-to-200kb/">Compress PDF to 200KB</a></li>\n' +
    '          <li><a href="' + root + 'tools/compress-pdf-to-500kb/">Compress PDF to 500KB</a></li>\n' +
    '        </ul></div>\n' +
    '        <div class="footer-col"><h4>Text &amp; Developer</h4><ul>\n' +
    '          <li><a href="' + root + 'tools/word-counter/">Word &amp; Character Counter</a></li>\n' +
    '          <li><a href="' + root + 'tools/find-replace/">Find &amp; Replace Text</a></li>\n' +
    '          <li><a href="' + root + 'tools/json-formatter/">JSON Formatter &amp; Validator</a></li>\n' +
    '          <li><a href="' + root + 'tools/checklist/">Online Checklist Creator</a></li>\n' +
    '        </ul></div>\n' +
    '        <div class="footer-col"><h4>Time &amp; Real Estate</h4><ul>\n' +
    '          <li><a href="' + root + 'tools/business-days/">Business Days Calculator</a></li>\n' +
    '          <li><a href="' + root + 'tools/date-calculator/">Online Date Calculator</a></li>\n' +
    '          <li><a href="' + root + 'real-estate-tools/homeowners-insurance-calculator/">Homeowners Insurance Calc</a></li>\n' +
    '          <li><a href="' + root + 'real-estate-tools/">All 52 Real Estate Tools</a></li>\n' +
    '        </ul></div>\n' +
    '        <div class="footer-col"><h4>Company &amp; Legal</h4><ul>\n' +
    '          <li><a href="' + root + 'articles/">Guides &amp; Articles</a></li>\n' +
    '          <li><a href="' + root + 'about.html">About Us</a></li>\n' +
    '          <li><a href="' + root + 'contact.html">Contact Us</a></li>\n' +
    '          <li><a href="' + root + 'privacy.html">Privacy Policy</a></li>\n' +
    '          <li><a href="' + root + 'terms.html">Terms of Service</a></li>\n' +
    '          <li><a href="' + root + 'disclaimer.html">Disclaimer</a></li>\n' +
    '        </ul></div>\n' +
    '      </div>\n' +
    '      <div class="footer-bottom"><span>&copy; 2026 QuickToolls (quicktoolls.com). All rights reserved.</span><span>100% Client-Side Browser Execution &bull; EN / AR / ES</span></div>\n' +
    '    </div>\n' +
    '  </footer>';
}

function upgradePage(relPath, locale, id, data) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) return false;
  let html = fs.readFileSync(full, "utf8");
  const root = locale === "en" ? "../../" : "../../../";
  const urlPath = (locale === "en" ? "" : locale + "/") + "tools/" + id + "/";
  const canonical = BASE + "/" + urlPath;

  // Preserve the interactive workspace section
  const wsMatch = html.match(/<section class="workspace-card"[\s\S]*?<\/section>/);
  if (!wsMatch) throw new Error("Missing workspace-card in " + relPath);
  let workspaceHtml = wsMatch[0];

  // On business-days EN, ensure +40 Days preset button is present
  if (id === "business-days" && locale === "en" && !workspaceHtml.includes('data-bd-preset="40"')) {
    workspaceHtml = workspaceHtml.replace(
      '<button type="button" class="btn btn-outline btn-sm" data-bd-preset="30">+30 Days</button>',
      '<button type="button" class="btn btn-outline btn-sm" data-bd-preset="30">+30 Days</button>\n          <button type="button" class="btn btn-outline btn-sm" data-bd-preset="40">+40 Days</button>'
    );
  }
  // Remove inline onclick="window.print()" on checklist so strict CSP never blocks Print List
  workspaceHtml = workspaceHtml.replace(/onclick="window\.print\(\)"/g, 'id="chkPrintBtn"');

  // Preserve any useful data table inside editorial-card
  const tableMatch = html.match(/<div class="data-table-wrap">[\s\S]*?<\/div>/);
  const preserveTable = tableMatch ? tableMatch[0] : "";

  // Preserve existing script tags inside body (excluding consent.js so we don't duplicate)
  const bodyEndScripts = [...html.matchAll(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/g)]
    .map((m) => m[1])
    .filter((src) => !src.includes("consent.js"));

  const currentH1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || data.title;
  const h1 = data.h1 || currentH1;
  const currentLede = (html.match(/<div class="tool-page-head">[\s\S]*?<p>([\s\S]*?)<\/p>/) || [])[1] || data.desc;
  const lede = data.lede || currentLede;

  const homeUrl = BASE + (locale === "en" ? "/" : "/" + locale + "/");
  const homeLabel = locale === "ar" ? "الرئيسية" : locale === "es" ? "Inicio" : "Home";

  const ldBlocks = [
    jsonld({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: h1,
      description: data.desc,
      url: canonical,
      inLanguage: locale,
      applicationCategory: data.appCategory || "UtilitiesApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: "QuickToolls", url: BASE + "/" }
    }),
    jsonld({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: homeLabel, item: homeUrl },
        ...(locale === "en" && data.catSlug
          ? [{ "@type": "ListItem", position: 2, name: data.category, item: BASE + "/categories/" + data.catSlug + "/" },
             { "@type": "ListItem", position: 3, name: h1, item: canonical }]
          : [{ "@type": "ListItem", position: 2, name: h1, item: canonical }])
      ]
    }),
    jsonld({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: data.faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a }
      }))
    })
  ].join("\n  ");

  const homeHref = locale === "en" ? root + "index.html" : root + locale + "/index.html";
  const dirAttr = locale === "ar" ? "rtl" : "ltr";
  const navHtml = locale === "ar"
    ? '<a href="' + root + 'ar/index.html#all-tools" class="active">كل الأدوات (135)</a>' +
      '<a href="' + root + 'real-estate-tools/">حاسبات العقار</a>' +
      '<a href="' + root + 'ar/articles/">الأدلة والمقالات</a>' +
      '<a href="' + root + 'ar/pages/about/">من نحن</a>' +
      '<a href="' + root + 'ar/pages/contact/">اتصل بنا</a>'
    : locale === "es"
      ? '<a href="' + root + 'es/index.html#all-tools" class="active">Herramientas (135)</a>' +
        '<a href="' + root + 'real-estate-tools/">Inmobiliaria</a>' +
        '<a href="' + root + 'es/articles/">Guías</a>' +
        '<a href="' + root + 'es/pages/about/">Acerca de</a>' +
        '<a href="' + root + 'es/pages/contact/">Contacto</a>'
      : '<a href="' + root + 'index.html#all-tools" class="active">All Tools</a>' +
        '<a href="' + root + 'real-estate-tools/">Real Estate</a>' +
        '<a href="' + root + 'articles/">Guides</a>' +
        '<a href="' + root + 'about.html">About</a>' +
        '<a href="' + root + 'contact.html">Contact</a>';

  const crumbsHtml = locale === "en" && data.catSlug
    ? '<a href="' + homeHref + '">Home</a><span>/</span><a href="' + root + 'categories/' + data.catSlug + '/">' + esc(data.category) + '</a><span>/</span><span aria-current="page">' + esc(h1) + "</span>"
    : '<a href="' + homeHref + '">' + esc(homeLabel) + '</a><span>/</span><span>' + esc(data.category) + '</span><span>/</span><span aria-current="page">' + esc(h1) + "</span>";

  const adBlock = ADS_ENABLED ? '\n    <div class="ad-slot ad-slot-rect" aria-label="Advertisement"></div>' : "";
  const editorialHtml = buildEditorialHtml(locale, data, preserveTable);
  const relatedHtml = buildRelatedHtml(locale, data.related, root);
  const footerHtml = buildFooterHtml(locale, root);

  const out = "<!DOCTYPE html>\n" +
    '<html lang="' + locale + '" dir="' + dirAttr + '">\n' +
    "<head>\n" +
    '  <meta charset="UTF-8">\n' +
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    '  <meta http-equiv="Content-Security-Policy" content="' + esc(CSP) + '">\n' +
    "  <title>" + esc(data.title) + "</title>\n" +
    '  <meta name="description" content="' + esc(data.desc) + '">\n' +
    '  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">\n' +
    '  <meta name="google-adsense-account" content="' + esc(cfg.googleAdSenseAccount || "ca-pub-1675331288955107") + '">\n' +
    '  <link rel="icon" type="image/svg+xml" href="' + root + 'assets/img/favicon.svg">\n' +
    '  <link rel="canonical" href="' + canonical + '">\n' +
    '  <link rel="alternate" hreflang="en" href="' + BASE + '/tools/' + id + '/">\n' +
    '  <link rel="alternate" hreflang="ar" href="' + BASE + '/ar/tools/' + id + '/">\n' +
    '  <link rel="alternate" hreflang="es" href="' + BASE + '/es/tools/' + id + '/">\n' +
    '  <link rel="alternate" hreflang="x-default" href="' + BASE + '/tools/' + id + '/">\n' +
    '  <meta property="og:type" content="website">\n' +
    '  <meta property="og:site_name" content="QuickToolls">\n' +
    '  <meta property="og:title" content="' + esc(data.title) + '">\n' +
    '  <meta property="og:description" content="' + esc(data.desc) + '">\n' +
    '  <meta property="og:url" content="' + canonical + '">\n' +
    '  <meta property="og:image" content="' + BASE + '/assets/img/og-cover.png">\n' +
    '  <meta name="twitter:card" content="summary_large_image">\n' +
    '  <meta name="twitter:title" content="' + esc(data.title) + '">\n' +
    '  <meta name="twitter:description" content="' + esc(data.desc) + '">\n' +
    '  <link rel="stylesheet" href="' + root + 'assets/css/style.css?v=20261217b">\n' +
    "  " + ldBlocks + "\n" +
    "</head>\n" +
    '<body data-root="' + root + '">\n' +
    '  <header class="site-header">\n' +
    '    <div class="container header-inner">\n' +
    '      <a href="' + homeHref + '" class="brand" aria-label="QuickToolls Home">\n' +
    '        <img src="' + root + 'assets/img/favicon.svg" alt="QuickToolls Logo" class="brand-logo" width="36" height="36">\n' +
    '        <span>Quick<span class="brand-accent">Toolls</span></span>\n' +
    "      </a>\n" +
    '      <nav class="nav-links" id="navLinks" aria-label="Primary Navigation">' + navHtml + "</nav>\n" +
    '      <div class="header-actions">\n' +
    '        <div class="lang-switcher" aria-label="Language Switcher">\n' +
    '          <a href="' + root + 'tools/' + id + '/" class="' + (locale === "en" ? "active" : "") + '" hreflang="en">EN</a>\n' +
    '          <a href="' + root + 'ar/tools/' + id + '/" class="' + (locale === "ar" ? "active" : "") + '" hreflang="ar">AR</a>\n' +
    '          <a href="' + root + 'es/tools/' + id + '/" class="' + (locale === "es" ? "active" : "") + '" hreflang="es">ES</a>\n' +
    "        </div>\n" +
    '        <button class="icon-btn" id="themeToggle" type="button" aria-label="Toggle theme"></button>\n' +
    '        <button class="icon-btn mobile-menu-btn" id="mobileMenuBtn" type="button" aria-label="Menu" aria-expanded="false">\n' +
    '          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>\n' +
    "        </button>\n" +
    "      </div>\n" +
    "    </div>\n" +
    "  </header>\n" +
    '  <main class="container-narrow">\n' +
    '    <nav class="breadcrumbs" aria-label="Breadcrumb">' + crumbsHtml + "</nav>\n" +
    '    <div class="tool-page-head">\n' +
    '      <div class="tool-head-3d"><img class="tool-head-3d-img" src="' + root + 'assets/img/tools-3d/' + id + '.png" alt="" width="72" height="72" loading="eager" decoding="async"><div><h1>' + esc(h1) + '</h1><p>' + esc(lede) + '</p></div></div>\n' +
    "    </div>\n" +
    "    " + workspaceHtml + adBlock + "\n" +
    "    " + editorialHtml + relatedHtml + "\n" +
    "  </main>\n" +
    footerHtml + "\n" +
    '  <script defer src="' + root + 'consent.js"></script>\n' +
    bodyEndScripts.map((src) => {
      const clean = src.replace(/\?v=[^"']+$/, "");
      return '  <script src="' + (clean.endsWith("/app.js") ? clean + "?v=20261217b" : src) + '"></script>';
    }).join("\n") + "\n" +
    "</body>\n</html>\n";

  fs.writeFileSync(full, out, "utf8");
  return true;
}

let count = 0;
for (const [id, data] of Object.entries(EN_TOOLS)) {
  if (upgradePage("tools/" + id + "/index.html", "en", id, data)) count++;
}
for (const [id, data] of Object.entries(AR_TOOLS)) {
  if (upgradePage("ar/tools/" + id + "/index.html", "ar", id, data)) count++;
}
// Upgrade ES text-redactor
upgradePage("es/tools/text-redactor/index.html", "es", "text-redactor", {
  category: "Herramientas de texto",
  appCategory: "UtilitiesApplication",
  title: "Redactor de Texto Sin Subidas Gratis — Ocultar Datos | QuickToolls",
  desc: "Oculta correos electrónicos, teléfonos e identificadores largos en tu navegador de forma 100% privada, gratis y sin subir archivos.",
  h1: "Redactor de Texto Sin Subidas Online",
  lede: "Oculta correos, números de teléfono e identificadores largos antes de compartir registros o textos—todo se procesa localmente en tu navegador.",
  steps: [
    "Pega el texto o registro que deseas revisar en el cuadro de entrada.",
    "Elige si quieres ocultar correos electrónicos, números de teléfono e identificadores numéricos de 8 a 18 dígitos.",
    "Pulsa Redactar texto y revisa el resultado antes de copiarlo o descargarlo.",
    "Verifica manualmente nombres, direcciones u otros datos específicos antes de compartir."
  ],
  example: "Antes de enviar un registro de soporte a un proveedor externo, pega el texto para sustituir automáticamente correos y números de teléfono por etiquetas de ocultación.",
  faqs: [
    ["¿Se sube mi texto a un servidor?", "No. La ocultación se ejecuta localmente en tu navegador y nunca se envía a QuickToolls."],
    ["¿Qué datos se pueden ocultar?", "Puedes ocultar direcciones de correo electrónico, secuencias similares a teléfonos e identificadores numéricos de 8 a 18 dígitos."],
    ["¿Garantiza esto la eliminación de todos los datos personales?", "No. Los formatos varían por país; revisa siempre manualmente nombres, direcciones y números de cuenta."],
    ["¿Sirve para archivos PDF o imágenes?", "No. Esta herramienta procesa únicamente texto pegado en el cuadro."]
  ],
  related: ["find-replace", "text-cleaner", "text-diff", "word-counter", "json-formatter", "password-generator"]
});
count++;

console.log("Upgraded " + count + " v2 tool pages cleanly.");
