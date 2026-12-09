# QuickTools (`Quicktoolls`) — Full Audit, Repair & Upgrade Progress

**Last Updated:** 2026-12-09  
**Repository:** `https://github.com/hmodi1155/quicktools` (`main` branch)  
**Live Site:** `https://quicktoolls.com/`  
**Current Stage:** Stage 3 Complete (Shared Infrastructure) · Stage 4 In Progress (**39 of 82 tools repaired & verified**, 43 remaining in `tools3.js`, `tools4.js`, `tools5.js`)

---

## 1. Executive Summary & Current Status

| Metric | Count / Status |
|---|---|
| Total public tools inventoried & audited (line-by-line) | **82 / 82 (100%)** |
| Real-browser baseline crawl pages checked (Desktop 1280×900 + Mobile 375×812) | **111 pages** (82 EN tools + 15 language homepages + 14 static/localized/RTL pages) |
| Shared infrastructure files repaired | **5 / 5** (`registry.js`, `build.js`, `ui.js`, `consent.js`, `style.css`) |
| Tools repaired & upgraded so far | **39 / 82** (`tools.js`: 15/15, `tools2.js`: 24/24) |
| Tools audited & queued for repair next session | **43 / 82** (`tools3.js`: 27, `tools4.js`: 4, `tools5.js`: 12) |
| Build & test status at checkpoint | **100% PASS** (`build.js`, `build-locales.js`, `build-articles.js`, `tests/run.js`, `seo-locales.js`, `seo-articles.js`, `seo.js`, `deploy.js`) |

### Architecture Overview (Already Mapped — No Need to Re-Inspect)
- Static site generated in 3 sequential Node scripts (`npm run build`):
  1. `node build.js` → root English HTML (`index.html`, 82 tool pages, 11 category pages, categories index, 8 static pages, Studio, `404.html`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`).
  2. `node scripts/build-locales.js` → updates root English in place + generates 14 locale trees (`ar, fr, es, de, pt, tr, hi, zh, ja, ko, ru, id, bn, ur`), copying runtime JS/CSS into each locale folder while sharing `assets/vendor/` at root.
  3. `node scripts/build-articles.js` → builds/normalizes 271 exact published article routes and updates `sitemap.xml`.
- **Tool modules (82 public tools across 11 categories)**:
  - `tools.js` — 15 tools (REPAIRED)
  - `tools2.js` — 24 tools (REPAIRED)
  - `tools3.js` — 27 tools (AUDITED — NEXT TO REPAIR)
  - `tools4.js` — 4 tools (AUDITED — NEXT TO REPAIR)
  - `tools5.js` — 12 tools (AUDITED — NEXT TO REPAIR)
- **Duplicate / Overlapping Tools (Documented Only — Preserved per Section 8)**:
  - `image-tool` overlaps with `compress-image-to-50kb`, `compress-image-to-100kb`, `image-resizer`, `png-to-webp`, `avif-to-jpg`.
  - `compress-pdf-to-100kb` and `compress-pdf-to-200kb` share the same compressor engine with different target sizes.
  - All URLs are preserved without deletion or redirects.

---

## 2. Files Modified in This Checkpoint & Purpose of Each Change

### Core Shared Infrastructure (Stage 3 — Complete)
1. **`registry.js`**
   - Fixed `QT.formatDateTime` default options to `{ dateStyle: "medium", timeStyle: "medium" }` (previously `{}` showed date only).
   - Fixed `QT.t` whitespace-trim regexes (`/^\\s*/` → `/^\s*/`, `/\\s*$/` → `/\s*$/`).
   - Added `QT.raw(value)` (raw `TextNode`, bypasses `QT.t()`) and `QT.Mraw(out, text, kind)` so user data is never corrupted by UI translation lookups.
   - Fixed `QT.slugify()` so Arabic hamzas (`أإآؤ`), tashkeel, and Devanagari combining marks (`\p{M}`) are not shattered into hyphens while Latin accents still decompose cleanly.
   - Fixed `QT.num()` to normalize Arabic-Indic (`٠-٩`), Eastern Arabic/Urdu (`۰-۹`), and Arabic decimal/thousands marks (`٫`, `٬`).
   - Fixed `QT.futureQuantity()` for all 15 locales (fixed Hindi Arabic leak `" بعد"` → `"{n} में"`, added `fr, de, pt, tr, zh, ja, ko, ru, id, bn, ur`).
   - Fixed `F(label, input, hint)` so DOM node hints (like `<output>` in `avif-to-jpg`) mount properly in `.field-head` with `for` instead of stringifying to `"[object HTMLOutputElement]"`, and removed double `QT.t()`.
   - Upgraded `QT.decorateFileInputs()` with site-wide **drag-and-drop** (`dragenter`/`dragover`/`dragleave`/`drop` + `.is-dragover`).
   - Fixed `copy()` and `copyButton()` default strings from hardcoded Arabic (`"نسخ"`, `"تم النسخ إلى الحافظة"`) to English keys (`"Copy"`, `"Copied to clipboard"`, etc.) + fixed non-secure fallback failure toast.
   - Fixed `QT.PDFJS()` and `QT.HEIC()` dynamic `import()` URLs via `new URL(asset(...), document.baseURI).href` and attached `heicTo.isHeic`.
   - Fixed `QT.IMG()`: added `loadToken` race guard, binary MiB limit (`1024*1024`), zero-dimension guard, `onclear` callback on cancel, and `reset()` dispatching `change` to sync file-picker UI.
   - Fixed `QT.showImage()`: replaced hardcoded Arabic `"جاهز: "`/`alt` with `QT.t("Ready:")`/`QT.t("Processed image preview")` and revokes previous ObjectURL on next render instead of immediately on `load`.
   - Fixed `QT.detectDelimiter()` (quote-aware across 5 lines), `QT.csvParse()` (leading space before quote + skip all-empty rows), `QT.csvOut()` (don't corrupt negative numbers `-42` while still protecting CSV formula injection), `QT.rgbToHsl()` (`Math.round(h) % 360`), `QT.relativeLuminance()` (WCAG 2.1/2.2 `0.04045`), and `base64ToBytes`/`readFile` error strings.

2. **`build.js`**
   - Fixed **P0 CSP blocker**: `worker-src 'self'` → `worker-src 'self' blob:` (required by vendored `heic-to.mjs` blob worker).
   - Removed duplicate `"images-to-pdf"` key in `TOOL_META` (kept curated H1 entry).

3. **`ui.js`**
   - Added `BOOKMARK_COPY` translations for all 15 locales (previously only 4).
   - Added visible `×` inside `.bookmark-dialog-close`.
   - Standardized dialog button classes from `.btn-primary`/`.btn-secondary` to `.btn.primary`/`.btn`.
   - Guarded auto-locale redirect with `window.location.protocol !== "file:"` so opening local `file://` pages on non-English OSes does not break into an invalid `file:///C:/ar/...` path.

4. **`consent.js`**
   - Fixed RTL detection (`locale === "ar" || locale === "ur"`).
   - Added consent banner translations for all 15 locales (preserving exact `en`/`ar`/`es`/`hi` strings asserted by tests).
   - Themed banner using CSS custom properties (`var(--surface)`, `var(--text)`, `var(--border-strong)`).

5. **`style.css`**
   - Fixed undefined `--line`/`--panel` variables in `.language-picker select` (`--border-strong`/`--surface`).
   - Fixed `.chip.is-active .count` contrast (`color: #fff`).
   - Localized `.out:empty::before` for all 15 languages via `[lang="..."]`.
   - Converted physical directional rules to RTL-safe CSS logical properties (`.nav-links`, `.nav-tools`, `.search`, `.toolbar .result-count`, `.card .fav`, `.prose ol.steps`, `select` arrow `[dir="rtl"]`, `.table th/td`, `.diff-n`, `.check-threshold`, `.file-list`, `.die-total`, `.history`, `.markdown-body`, `.advice`, `.bookmark-dialog h2`).
   - Made `.card .fav` visible on `@media (hover: none)` touchscreens (36×36 tap target).
   - Added missing/needed styles: `.invalid`, `.input.small`, `.row.two`, `.qt-file-picker.is-dragover`, `.file-row`, `.hash-results`/`.hash-row`/`.hash-name`/`.hash-value`, `.page-grid`/`.page-tile`/`.page-thumb-box`, `.signature-pad` (white background for dark-mode visibility), `.crop-canvas` `height: auto`, `.fraction-row { direction: ltr }`, `.history-btn`, `.markdown-body table/img`, `.ltr`, and dark-mode `.shadow-stage`/`.shadow-box`.

### Tool Modules Repaired (Stage 4 — 39 / 82 Complete)
6. **`tools.js` (All 15 tools repaired & upgraded)**:
   - `compress-image-to-50kb`, `avif-to-jpg`, `word-counter`, `case-converter`, `text-diff`, `json-formatter`, `base64`, `url-codec`, `password-generator`, `percentage-calculator`, `age-calculator`, `date-calculator`, `unit-converter`, `color-converter`, `image-tool`.
   - Key fixes: eliminated red error banner on initial `json-formatter` load, fixed `avif-to-jpg` quality `<output>` rendering, improved `compress-image-to-50kb` (kept strict `targetBytes = 50000`), improved `text-diff` & `word-counter`, UTF-8 Base64 validation, `url-codec` error handling, `password-generator` crypto guard, `age-calculator` & `date-calculator` calendar accuracy, `unit-converter` absolute-zero note & negative guards, `color-converter` validation, `image-tool` dimension validation & preview handling.

7. **`tools2.js` (All 24 tools repaired & upgraded)**:
   - `pdf-to-jpg`, `compress-pdf-to-100kb`, `compress-pdf-to-200kb`, `discount-calculator`, `sales-tax-calculator`, `tip-calculator`, `loan-calculator`, `compound-interest-calculator`, `line-tools`, `text-cleaner`, `uuid-generator`, `hash-generator`, `csv-viewer`, `csv-json-converter`, `contrast-checker`, `palette-generator`, `stopwatch-timer`, `checklist`, `time-zone-converter`, `image-crop-rotate`, `image-watermark`, `pdf-merge`, `pdf-extract-pages`, `images-to-pdf`.
   - Key fixes: PDF error handling, 200 MB guards, localized messages, UUID/Hash/CSV/JSON validation & clear UI labels, contrast/palette accessibility, checklist confirmation before clearing all tasks, PDF merge/extract/images-to-pdf validation and `QT.quantity` localization.

### Localization & Test Fixes
8. **`tool-translations.js`**
   - Added 49 new UI translation keys across `ar`, `es`, and `hi` for all newly introduced labels and messages in `tools.js` and `tools2.js`.
9. **`tests/run.js`**
   - Fixed line 173 assertion that previously hardcoded the buggy Arabic leak (`locale === "hi" ? amount + " بعد"`) to check the corrected Hindi connector (`hi: "{n} में"`).
10. **Generated HTML/JS/CSS & Locale Trees**
    - Rebuilt via `build.js`, `scripts/build-locales.js`, and `scripts/build-articles.js`, which also resolved the pre-existing stale-HTML failures on `ar/date-calculator`, `ar/scientific-calculator`, `ar/days-until`, and `ar/ocr-pdf`.

---

## 3. Complete 82-Tool Audit Inventory (Subagent & Browser Crawl Results)

### Baseline Real-Browser Crawl Results (`audit-crawl.js` in Headless Edge)
- **Pages crawled:** 111 total (82 English tool pages + 15 language homepages + 14 static/localized/RTL pages) at both Desktop (`1280×900`) and Mobile (`375×812`).
- **Console errors:** 0 · **Uncaught exceptions:** 0 · **Failed network requests:** 0 · **Initial horizontal overflow:** 0.
- **Issues caught by crawl:**
  - `json-formatter` displayed red `.msg.er` (`"Paste some JSON first."`) on initial load → **FIXED in `tools.js`**.
  - `timestamp-converter` displayed red `.msg.er` on initial empty load → **QUEUED in `tools3.js`**.

### Module 1: `tools.js` — 15 Tools (ALL REPAIRED ✅)
1. `compress-image-to-50kb` — Repaired ✅
2. `avif-to-jpg` — Repaired ✅ (fixed `[object HTMLOutputElement]` hint bug via `registry.js` + `tools.js`)
3. `word-counter` — Repaired & improved ✅
4. `case-converter` — Repaired & improved ✅
5. `text-diff` — Repaired & improved ✅
6. `json-formatter` — Repaired ✅ (fixed initial load `.msg.er` error + line/col feedback)
7. `base64` — Repaired & improved ✅ (strict UTF-8 decode validation)
8. `url-codec` — Repaired & improved ✅
9. `password-generator` — Repaired & improved ✅
10. `percentage-calculator` — Repaired & improved ✅
11. `age-calculator` — Repaired & improved ✅
12. `date-calculator` — Repaired & improved ✅
13. `unit-converter` — Repaired & improved ✅
14. `color-converter` — Repaired & improved ✅
15. `image-tool` — Repaired & improved ✅

### Module 2: `tools2.js` — 24 Tools (ALL REPAIRED ✅)
16. `pdf-to-jpg` — Repaired & improved ✅
17. `compress-pdf-to-100kb` — Repaired & improved ✅
18. `compress-pdf-to-200kb` — Repaired & improved ✅
19. `discount-calculator` — Repaired & improved ✅
20. `sales-tax-calculator` — Repaired & improved ✅
21. `tip-calculator` — Repaired & improved ✅
22. `loan-calculator` — Repaired & improved ✅
23. `compound-interest-calculator` — Repaired & improved ✅
24. `line-tools` — Repaired & improved ✅
25. `text-cleaner` — Repaired & improved ✅
26. `uuid-generator` — Repaired & improved ✅
27. `hash-generator` — Repaired & improved ✅
28. `csv-viewer` — Repaired & improved ✅
29. `csv-json-converter` — Repaired & improved ✅
30. `contrast-checker` — Repaired & improved ✅
31. `palette-generator` — Repaired & improved ✅
32. `stopwatch-timer` — Repaired & improved ✅
33. `checklist` — Repaired & improved ✅
34. `time-zone-converter` — Repaired & improved ✅
35. `image-crop-rotate` — Repaired & improved ✅
36. `image-watermark` — Repaired & improved ✅
37. `pdf-merge` — Repaired & improved ✅
38. `pdf-extract-pages` — Repaired & improved ✅
39. `images-to-pdf` — Repaired & improved ✅

### Module 3: `tools3.js` — 27 Tools (AUDITED — QUEUED FOR NEXT SESSION ⏳)
40. `lorem-ipsum-generator` — Needs improvement: apply `classic` in all 3 modes without duplicating `LOREM[0]`; fix `words` capitalization & raise cap to 500; disable `<p>` outside paragraphs mode; `.html` ext when HTML enabled; avoid consecutive duplicate sentences; remove blur regeneration; `copyButton(..., "Copy")`; `dir="ltr"`.
41. `slug-generator` — Needs improvement: add Latin transliteration (`ß→ss, ø→o, ł→l, æ→ae, œ→oe, đ→d, ı→i`); fix max-length word-boundary off-by-one (`fullSlug[limit] !== sep`); replace `"Regenerate"` with `"Clear"` + char counter.
42. `find-replace` — **Partially broken**: literal `$` replacement bug (`regex.checked ? replace.value : () => replace.value`); Unicode whole-word matching (`\p{L}\p{N}_`); disable `whole` in regex mode; clear stale `output` on invalid regex; `copyButton(..., "Copy")`; `aria-live`; `nf()`.
43. `markdown-preview` — **P0 Partially broken**: `inline()` mangles link URLs containing `_` or `*` (tokenize inline code & links BEFORE bold/italic/strikethrough); block protocol-relative `//`; add `target="_blank"`; add GFM tables, images `![alt](url)`, nested lists, backslash escapes, `~~~` fences, fix intra-word `snake_case` underscores; `role="region"`.
44. `word-frequency` — **P0 Partially broken**: `Object.prototype` collision (`Object.create(null)` for `STOP`/`counts`/`phraseCounts`); add `\p{M}` combining marks; fix bigram share denominator (total bigrams, not single words); clamp `minLength`/`top`; wrap words in `QT.raw()`; add Copy & CSV download + `aria-live`.
45. `regex-tester` — **P0 Partially broken**: `g` flag checkbox is ignored (always forced `"g"`, run single `exec` when unchecked!); fix `guard >= 2000` off-by-one; advance surrogate pairs safely on empty match with `u`; show named capture groups; wrap match table in `.table-wrap`; wrap matches/groups in `QT.raw()`; `dir="ltr"`; `aria-live`.
46. `jwt-decoder` — **P0 Partially broken**: invalid/out-of-range `exp`/`nbf`/`iat` throws `RangeError` in `toISOString()`; wrap Header/Payload JSON in `QT.raw()` + `dir="ltr"`; validate object header/payload (`!== null && !Array.isArray`); add Copy Header & Copy Payload buttons; show `nbf` & `alg:"none"` warning; translate `" (expired)"`.
47. `html-entities` — **P0 Partially broken**: multi-pass decode double-decodes `&#38;lt;` (use single-pass regex!); add `/u` flag to non-ASCII encoder (fixes emoji surrogate pairs); reject `0` and `0xD800–0xDFFF`; case-insensitive fallback for `&AMP;`; expand named HTML5 entity table; `copyButton(..., "Copy")`; Swap & Clear; `dir="ltr"`.
48. `timestamp-converter` — **P0 Partially broken**: shows red `.msg.er` on initial empty load; negative & decimal timestamps (`-86400`) mislabeled as `"a date string"`; add Auto/Seconds/Milliseconds selector; format `"Copy all"` with clean newlines; guard `Intl.RelativeTimeFormat`; `dir="ltr"`; `aria-live`. (`"Local time"` already fixed via `registry.js`.)
49. `url-parser` — **P0 Partially broken**: `Object.fromEntries(params)` drops duplicate query keys (preserve as arrays in JSON copy); `localhost:3000/api` misparsed as scheme `localhost:`; wrap URL components/params in `QT.raw()` + `dir="ltr"`; indicate password presence safely; hide JSON copy button when 0 params; `aria-live`.
50. `number-base-converter` — **P0 Partially broken**: 4 `parseBase()` bugs (lone `"-"` returns `0n`, `"-0xff"` fails, `0x` stripped in non-hex bases, `"+"` rejected); debounce & cap length (≤5000 digits); validate custom base; per-row Copy; `dir="ltr"`; `aria-live`.
51. `qr-code-generator` — **P0 Partially broken**: missing `qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"]` corrupts Arabic/Hindi/CJK/emoji QR codes! Check UTF-8 byte length; escape `"` in Wi-Fi QR; stop `.trim()` on Wi-Fi password; `T:nopass`; Wi-Fi Security `<select>` + Hidden checkbox; add `N:` & RFC escaping in vCard; clear stale canvas on error; add `runToken` against duplicate download buttons; contrast warning; SVG `width`/`height`; translate dynamic placeholders. **IMPORTANT**: keep `[aria-label="Main QR value"]` on default primary input (`tests/interaction.html:113`).
52. `bmi-calculator` — **P0 Partially broken**: negative ft/in & zero height accepted; `0 ft 36 in` rejected; rounded BMI can mismatch WHO threshold; convert values when toggling Metric ↔ Imperial; `aria-pressed` on unit toggle; `step="any"`.
53. `statistics-calculator` — **P0 Partially broken**: returns `0` instead of `"—"` for sample variance/SD when `n = 1`; modes unsorted & uniform frequencies mishandled; loop instead of `Math.max.apply`; format Copy cleanly with newlines; `.msg.er` on validation errors; cap displayed sorted list; `dir="ltr"` + `aria-live`.
54. `fraction-calculator` — Needs improvement: use `BigInt` GCD to prevent overflow (`1/1e9 + 1/1e9`); normalize `-0 → 0`; `.msg.er` on non-integer; `dir="ltr"` on fraction output; Copy button & `aria-live`.
55. `random-number-generator` — **P0 Partially broken**: `"Copy numbers"` copies zero-space `out.textContent` (use `lastNumbers.join(", ")`); `count = 0` falls back to `1` instead of error; remove blur regeneration; partial Fisher-Yates for dense unique ranges; reject non-integer min/max; guard `crypto.getRandomValues`.
56. `scientific-calculator` — **P0 Partially broken**: accepts malformed scientific notation (`2e+pi`, `1e-`, `"."`); `tan(90°)`/`tan(270°)` returns huge finite number instead of undefined & `sin(180°)`/`cos(90°)` need snap-to-zero; reset `note.className = "hint"` on empty input; don't copy `"—"`; support `(2)3` implicit mult; keyboard-accessible `<button class="history-btn">` for history (using `QT.raw()`); `dir="ltr"`; translate all error messages.
57. `days-until` — **P0 Partially broken**: missing space (`"Target dateis in"`) in ALL languages; UTC calendar-day math (fixes DST & yesterday/today off-by-one); $O(1)$ closed-form weekday count + `setFullYear` (fixes year-9999 browser freeze!); refresh details across midnight; past-tense label for past dates; `QT.raw()` on event label.
58. `business-days` — Needs improvement: validate calendar overflow on holidays & report invalid holiday lines; inform user when reversed dates swapped; add Weekend selector (Sat–Sun / Fri–Sat / Sun-only); fix DST default `+14` days; Copy & `aria-live`.
59. `gradient-generator` — Needs improvement: use `F("Angle", angle, angleLabel)`; preserve focus on stop removal; keep stop count + randomize angle on Random; `dir="ltr"` on CSS output.
60. `box-shadow-generator` — Needs improvement: `"Soft card"` preset forgets to reset `color.value = "#0f172a"`; use `F()` for sliders; `dir="ltr"` on CSS output.
61. `image-filters` — **P0 Broken preview**: assigns `preview.src = img.src` which `QT.IMG()` immediately revokes (create/manage own `ObjectURL` from `file`!); add `busy` guard; add JPG/PNG/WebP format selector; derive filename; warn if `ctx.filter` unsupported.
62. `image-to-base64` — Needs improvement: hide empty `<img>` until loaded (`hidden`); derive file ext from MIME; handle corrupt base64 via `decoded.onerror`; add Clear & Raw Base64 copy; `dir="ltr"`.
63. `pdf-rotate` — Needs improvement: normalize negative rotation `((current + rotation) % 360 + 360) % 360`; 150 MB cap + `busy` guard; derive filename; `QT.quantity`.
64. `password-strength` — **P0 Broken math**: Online crack time uses `seconds * 1e8` instead of `seconds * 3.6e11` (off by 3,600×!); fix `humanTime()` using `QT.quantity()` (fixes Arabic-numeral plural bug + i18n); add `role="meter"` + `dir="ltr"` + `aria-live`.
65. `random-picker` — **P0 Partially broken**: `Object.prototype` collision & duplicate-name removal bug (remove by drawn index, not `winners[name] = true`); `QT.raw()` on winner names; live-update remaining count; fix `"1 dice"` → `"1 die"`; guard `crypto.getRandomValues`; Clear button.
66. `text-to-speech` — Needs improvement: prefer voice matching `QT.locale` (not hardcoded English); set `utterance.lang = chosen.lang`; `QT.raw()` on voice names; guard Pause/Resume when not speaking; `F()` for Speed/Pitch sliders; `aria-live`.

### Module 4: `tools4.js` — 4 Tools (AUDITED — QUEUED FOR NEXT SESSION ⏳)
67. `pdf-organize-pages` — Needs improvement: switch `.file-list` → `.page-grid`/`.page-tile`/`.page-thumb-box` (CSS already added in `style.css`!); add `busy` + `loadToken` race guard + disable Save; Reset/Restore all pages button; `aria-label` on `↑`/`↓`; preserve focus; normalize negative angles; handle PasswordException.
68. `sign-pdf` — **P0 Dark-mode invisible canvas + UX**: switch to `.signature-pad` white canvas (CSS already added in `style.css`!); trim transparent whitespace before embed; handle PDF page rotation & CropBox; add Undo stroke + ink color (black/blue) + Typed signature mode; guard `event.button === 0`; show page count on load & update `max`; `busy` guard; fix German concatenation.
69. `heic-to-jpg` — **P0 CSP blocker FIXED in `build.js`** (`worker-src 'self' blob:`); remaining code improvements: handle string rejections from `heic-to.mjs`; per-file `try/catch` so 1 bad file doesn't abort batch; replace invalid `justify`/`align` attrs with `.file-row`; add **Download all (ZIP)** button; strip `.hif` too; clear stale results on new file selection.
70. `ocr-pdf` — **P0 Completely broken**: remove `?v=7.0.0` from `corePath` (fixes Tesseract v7 `.slice(-2) === "js"` bug!); `copyButton(..., "Copy")`; capture `lastFileName` to fix Download TXT crash + empty check; preserve page number during progress & translate status; also allow image files (PNG/JPG/WebP); set `dir="rtl"` on output when `ara` selected; add Cancel button. **IMPORTANT**: keep `value: "hin"` and `selected: QT.locale === "hi"` (`tests/run.js:725-726`).

### Module 5: `tools5.js` — 12 Tools (AUDITED — QUEUED FOR NEXT SESSION ⏳)
*(Global `tools5.js` improvements: remove dead `pdfLoad`; add file-size caps, `busy` guards, button disabling, `.tool-actions`, contextual labels, localized errors.)*
71. `pdf-page-numbers` — Needs improvement: validate positive int start (no `"NaN"`); center via `font.widthOfTextAtSize()`; handle rotation & CropBox; Position selector & Skip first page checkbox; `QT.quantity`.
72. `pdf-watermark` — **P0 Crashes on non-Latin text**: render non-WinAnsi Unicode/Arabic/Hindi/CJK/emoji watermarks via high-DPI canvas PNG + `embedPng`; center & scale diagonally (`+35°`) within page bounds; handle rotation & CropBox; `.range` class + live `%` output.
73. `pdf-metadata-remover` — **P0 Privacy defect**: currently writes `"Quicktoolls"` into Creator/Producer and leaves XMP `/Metadata` stream intact! Delete XMP `/Metadata` stream from catalog & pages, clear ALL custom Info keys, pass `{ updateMetadata: false }`, show before/after metadata summary, and update `intro` copy honestly.
74. `pdf-flattener` — Needs improvement: check if `/AcroForm` exists & count fields first (don't inject empty `/AcroForm`); handle non-ASCII/missing-appearance errors with per-field fallback; report exact flattened field count.
75. `pdf-split-by-size` — **P0 Performance & UX**: eliminate $O(N^2)$ double re-serialization (cache last valid bytes + progress); replace multi-`dl()` loop with individual download buttons + Download All ZIP; warn if single page exceeds target; allow decimal MB (e.g. `0.5`).
76. `image-resizer` — **P0 Blank field produces 1×1 PNG**: handle blank width or height proportionally; validate `> 0`; add format selector (PNG/JPG/WebP) + quality + preview + download button.
77. `png-to-webp` — Needs improvement: show before/after sizes + clear `% smaller`/`% larger`; `.range` + live `%` + lossless `100%`; preview; proper extension replace; wrap errors in `QT.t()`.
78. `compress-image-to-100kb` — **P0 Transparent PNGs turn black + wrong scaling**: white `#ffffff` background; decode once; scale relative to `img.naturalWidth`/`naturalHeight` (not `5000 * scale`!); binary search JPEG quality `0.15..0.92`; keep original if `<= 100 KB`; preview; wrap failure text in `QT.t()` & use `"er"` tone.
79. `sql-formatter` (`renderTextTool`) — **P0 Corrupts SQL strings/comments/operators**: replace naive regex with lexer-based formatter preserving `'...'`/`"..."`/`[...]`, `--` and `/* */` comments, `!=`/`<>`/`<=`/`>=`/`:=`/`=>`/`::`; use `QT.copy` (not deprecated `execCommand`); `.code.ltr`; Clear & Download.
80. `xml-formatter` (`renderTextTool`) — **P0 Breaks inline XML & CDATA**: replace `.replace(/></g, ">\n<")` with DOM-tree recursive pretty-printer preserving `<![CDATA[...]]>`, comments, PIs, self-closing tags, attributes, mixed inline content; detailed `<parsererror>` message.
81. `html-minifier` (`renderTextTool`) — **P0 Breaks `<script>`, `<style>`, `<pre>`, inline spacing**: tokenizer preserving `<script>`, `<style>`, `<pre>`, `<code>`, `<textarea>`, conditional comments, attribute values, and single spaces between inline elements; byte-savings stats.
82. `css-minifier` (`renderTextTool`) — **P0 Breaks descendant pseudo-selectors (`.card :hover`), `url(...)`, `calc(...)`, strings**: state-machine minifier preserving quoted strings, `url(...)`, attribute selectors, descendant pseudo-selectors, `calc(...)`, custom-property space toggles (`--x: ;`); byte-savings stats.

---

## 4. Remaining Localization, SEO & QA Issues (Queued for Next Session)

1. **`tool-translations.js` Corruption (Discovered in Audit — Not Yet Fixed)**:
   - `ar.ui` has **44 Hindi (Devanagari) leaked strings** (e.g., `"نسخ" => "कॉपी करें"`, `"جاهز: " => "तैयार: "`).
   - `ko.ui` has **55 Hindi (Devanagari) leaked strings** (e.g., `"Website URL" => "वेबसाइट URL"`).
   - 11 of 14 non-English locales (`fr, de, pt, tr, zh, ja, ko, ru, id, bn, ur`) are missing `units` (`year, month, week, day, businessDay, hour, minute, second, page`).
   - After editing `tools3.js`, `tools4.js`, and `tools5.js`, run a Node extraction script to add all new UI strings to `ar`, `es`, `hi` (and other locales).
2. **`scripts/build-locales.js`**:
   - Fix Hindi lines 401–402: stale `"61 free tools..."` / `"Search 61 tools..."` and Arabic punctuation (`،`, `؛`, `۔`) → dynamic `sourceTools.length` and proper Devanagari/standard punctuation.
3. **SEO Audit (`content.js` / `content-translations.js` / `build.js`)**:
   - All 82 tools already have 5 FAQs in `en`, `ar`, `es` (enforced by `tests/run.js:422`). Verify meta descriptions, H1s, and editorial quality across all 82 tools without breaking `tests/browser.js` `EXPECTED_H1` or `tests/seo.js`.
4. **Full 82-Tool Real-Browser Functional & Edge-Case QA (`scratch/test-all-82.js`)**:
   - After completing `tools3.js`, `tools4.js`, `tools5.js`, write and run a comprehensive headless Edge CDP script that actually executes ALL 82 tools with normal inputs, edge cases, empty/invalid inputs, and generated test files (PNG, transparent PNG, JPG, AVIF, WebP, CSV, JSON, PDF, Arabic OCR/watermark/QR), verifying 0 console errors, 0 overflow on desktop & mobile, RTL layouts, and all 15 language homepages.

---

## 5. Tests Run & Results (At This Checkpoint)

| Test Suite | Result | Details |
|---|---|---|
| `node build.js` | **PASS** | 82 tools in 11 categories, 108 files written |
| `node scripts/build-locales.js` | **PASS** | 15 locales generated cleanly |
| `node scripts/build-articles.js` | **PASS** | 271 published article routes synced + `sitemap.xml` updated |
| `node tests/run.js` (Static + Real Edge Browser) | **PASS** | 87/87 static checks + 85/85 real-browser pages + 6/6 interaction tests |
| `node tests/seo-locales.js` | **PASS** | All locale SEO invariants passed |
| `node tests/seo-articles.js` | **PASS** | 268 pure renders checked, 271 exact published routes |
| `node tests/seo.js` | **PASS** | 1,831 sitemap pages, 26,132 reciprocal alternates, 1,245 visible FAQ blocks |
| `node tests/deploy.js` | **PASS** | Deployment verification checks passed |

---

## 6. Exact Next Steps (Resume Here Next Session — In Order)

1. **Step 1 — Repair `tools3.js` (27 tools)**: Apply all fixes listed in Section 3 (Tools #40–#66). Preserve `[aria-label="Main QR value"]` on `qr-code-generator`.
2. **Step 2 — Repair `tools4.js` (4 tools) & `tools5.js` (12 tools)**: Apply all fixes listed in Section 3 (Tools #67–#82). Preserve `value: "hin"` and `selected: QT.locale === "hi"` on `ocr-pdf`.
3. **Step 3 — Clean & Complete Localization**:
   - Fix 44 Hindi leaks in `ar.ui` and 55 Hindi leaks in `ko.ui` in `tool-translations.js`.
   - Add `units` to the 11 missing locales in `tool-translations.js`.
   - Extract and translate all new UI strings from `tools3.js`–`tools5.js` for `ar`, `es`, `hi`.
   - Fix Hindi lines 401–402 in `scripts/build-locales.js`.
4. **Step 4 — SEO Polish**: Review `content.js` / `build.js` meta descriptions and tips where needed (preserving `tests/browser.js` H1s and `tests/seo.js` invariants).
5. **Step 5 — Full Build & 82-Tool Real-Browser Functional QA**:
   - Run `build.js`, `scripts/build-locales.js`, `scripts/build-articles.js`.
   - Run `tests/run.js` (`QT_REQUIRE_BROWSER=1`), `tests/seo-locales.js`, `tests/seo-articles.js`, `tests/seo.js`, `tests/deploy.js`.
   - Run custom 82-tool Edge CDP functional test suite testing every single tool end-to-end.
6. **Step 6 — Final GitHub Publish & Live Verification**:
   - Commit and push to `main`, wait for GitHub Actions `Build, test and deploy` to pass, verify live `https://quicktoolls.com/` and representative tool URLs, and deliver the final 13-point audit report.

---

## 7. Key Test & Environment Notes for Next Session
- **Portable Node.js**: `C:\Users\mish0\.gemini\antigravity\brain\25486069-8cdd-44f0-8dd2-7ef45e0d7a5e\scratch\node-v22.24.0-win-x64\node.exe` (v22.24.0).
- **Edge Browser**: `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` (run browser tests with `BypassSandbox: true`).
- **Critical Test Invariants**:
  - No `fetch(`, `XMLHttpRequest`, `WebSocket`, or `sendBeacon` in runtime JS (`tests/run.js:1700`).
  - Only the 6 disclosed `localStorage` keys (`qt-theme`, `qt-locale`, `qt-fav`, `qt-recent`, `qt-checklist`, `qt-analytics-consent-v1`).
  - Every literal string in `F(...)`, `btn(...)`, `ck(...)`, `radioGroup(...)`, `button(...)`, and `QT.t(...)` across `tools.js`–`tools5.js` must exist in `tool-translations.js` for `ar`, `es`, `hi`.
  - Keep `var targetBytes = 50000;` in `tools.js` (`compress-image-to-50kb`) and `QT.t("Created a PDF with") + " " + QT.quantity(files.length, "page")` in `tools2.js` (`images-to-pdf`).
  - Do not touch unrelated files (e.g., `QuickTools_Global_AdSense.zip`).
