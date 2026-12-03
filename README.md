# Quicktoolls

Quicktoolls is a free, static collection of **82 browser-based tools** for text,
images, PDFs, data, dates, design and everyday calculations. Every tool runs on
the visitor's device: there is no account, no upload endpoint and no server-side
processing.

The site is plain HTML, CSS and JavaScript. Node.js is only used to generate the
static pages and to run the tests; visitors never download Node code.

## What is included

- **82 tools** across 11 categories, including the 34 original tools and 47 additional
  ones (regex tester, JWT decoder, QR generator, PDF rotate, image filters,
  scientific calculator, business-day calculator, gradient and shadow builders,
  text-to-speech and more).
- **Static HTML for every page** — home, 82 tool pages, 11 category pages,
  a category index and 8 policy pages.
- **SEO built in** — unique titles and descriptions, canonical URLs, Open Graph
  and Twitter cards, JSON-LD (`WebApplication`, `HowTo`, `FAQPage`,
  `BreadcrumbList`, `CollectionPage`), `sitemap.xml` and `robots.txt`.
- **Privacy by design** — tools process inputs locally without accounts or a file-upload endpoint. Google Analytics is opt-in and loads only after explicit consent. No third-party CDN or web fonts are used; PDF, QR, OCR and HEIC engines are served from this site.
- **A restrictive Content Security Policy** on generated pages, with same-origin assets, narrowly allowed origins for consent-gated analytics, WebAssembly support for local processing, no inline executable scripts and no inline event handlers.
- **Responsive design** with a light and dark theme, keyboard navigation and a
  skip link.
- **A real test suite** that builds the site, validates thousands of internal links, checks SEO and security rules, and can render every generated tool page in headless Edge or Chrome.

## Requirements

Node.js 18 or newer. A normal local build and the tests use Node.js built-ins and the vendored assets already in the repository. The GitHub Actions workflow installs temporary vendor packages to regenerate the local PDF.js, OCR and HEIC assets before building.

## Build and test

```bash
node build.js                    # generate the static site
node tests/run.js                # registry, SEO, links, security, browser, interactions
node tests/run.js --no-browser   # skip the browser phase
node tests/deploy.js             # base URL and GitHub Pages path scenarios
node tests/server.js             # preview at http://127.0.0.1:4173
```

`node build.js --base=https://owner.github.io/repo` writes absolute canonical
URLs and a sitemap. Without a base URL the build still works, but canonical
links stay relative and `sitemap.xml` is skipped because a sitemap with relative
URLs would be invalid.

## Deploy to GitHub Pages

### Option A — GitHub Actions (recommended)

1. Push the project to a GitHub repository.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/build.yml` runs
   `node build.js`, `node tests/run.js --no-browser` and `node tests/deploy.js`,
   stages the generated pages together with their local CSS/JS runtime in
   `_site/` and deploys them. The browser smoke tests stay a local check because
   they launch 64 browser sessions; CI runs the deterministic build, link and
   deployment checks.

The build resolves the base URL in this order: `--base`, `SITE_BASE_URL`,
`site.json` and finally `GITHUB_REPOSITORY`, so canonical links and
`sitemap.xml` match the repository path automatically. A user site repository
named `<owner>.github.io` is handled as well.

### Option B — deploy from a branch

1. Set `baseUrl` in `site.json`, for example
   `"baseUrl": "https://username.github.io/quicktools"`.
2. Run `node build.js` and commit the generated files.
3. In **Settings → Pages**, choose the branch and the repository root.

`build.js` regenerates `index.html`, `tools/`, `categories/`, `pages/`,
`sitemap.xml`, `robots.txt` and `manifest.webmanifest`. Generated pages should
not be edited by hand; edit the source modules instead.

## Configuration (`site.json`)

| Key | Purpose |
| --- | --- |
| `baseUrl` | Public origin and optional repository path, e.g. `https://name.github.io/quicktools`. Leave empty to let GitHub Actions detect it. |
| `operatorName` | The person or organisation responsible for the site. Used in the legal pages. |
| `contactEmail` | Public contact address used on contact and legal pages. Keep it monitored and current. |
| `address` | Optional postal address shown on the contact page. |
| `googleSiteVerification` | Optional Google Search Console verification token (content value only). |

The current configuration includes an operator name and a contact email. Review these values whenever site ownership or support arrangements change; do not publish an inbox that is not monitored.

## Project structure

```
index.html            generated home page (do not edit by hand)
build.js              static site generator
registry.js           shared runtime: DOM helpers, CSV, colour, images, PDF/QR/OCR/HEIC loaders
tools.js              original tools 1–13
tools2.js             original tools 14–34
tools3.js–tools5.js    new tools 35–82
content.js            unique editorial content for every tool
pages.js              about, contact, privacy, terms, disclaimer, cookies,
                      accessibility and editorial pages
theme.js              applies the saved theme before first paint
ui.js                 header, theme toggle and mobile menu
app.js                home page search, filters, sorting and favourites
page.js               mounts the tool named by <body data-tool="…">
style.css             design system, light and dark themes, responsive rules
site.json             deployment and operator configuration
scripts/load.js       loads the browser modules in a Node VM for the build
tests/run.js          test suite
tests/browser.js      headless browser smoke tests
tests/interaction.js  interaction tests (word counter, Base64, percentage,
                      JSON formatter, QR generator)
tests/deploy.js       base URL, sitemap and 404 path simulation
tests/server.js       tiny static server for local preview
assets/               favicon, app icon, social preview, vendored engines
.github/workflows/    GitHub Pages build and deploy workflow
```

## Adding a tool

1. Add a `QT.add({ id, name, cat, icon, desc, intro, related, render })` block
   to one of `tools.js` through `tools5.js`. The `render` function receives the
   mount element and builds the interface with the `QT.E` / `QT.F` helpers.
2. Add an entry with the same id to `content.js` (`how`, `who`, `ex`, `lim`,
   `faq`). The build fails if it is missing.
3. Run `node build.js && node tests/run.js`. The build reports duplicate ids,
   unknown categories, broken related links and missing content; the browser
   phase proves the new tool actually renders.

## Security and privacy model

All tool inputs are processed client-side. The core tool runtime contains no `fetch`, `XMLHttpRequest`, `WebSocket` or `sendBeacon` calls, and the test suite enforces this.

Third-party components are vendored locally, including `pdf-lib`, PDF.js, `qrcode-generator`, Tesseract.js, its WebAssembly core, the HEIC converter and OCR language data. Their licence files are stored in `assets/vendor/`.

Generated pages use a restrictive Content Security Policy. Google Analytics is loaded only after a visitor explicitly accepts analytics; until then, no Analytics request is made. After consent, Google may use analytics cookies. Tool input is not sent to Analytics. Browser preferences are stored locally (`qt-theme`, `qt-locale`, `qt-fav`, `qt-recent`, `qt-checklist` and the analytics consent choice).

The current policy pages state that advertising is disabled. Tool templates contain reserved ad-slot placeholders.

## Performance notes

The home page ships no tool JavaScript: only `theme.js`, `ui.js` and `app.js`. A
tool page loads the shared runtime, the one module that defines its tool, and
`page.js`. Modules are cached by the browser and versioned with a content hash
(`?v=…`) for safe cache busting. CSS and JavaScript are plain text compressed by
GitHub Pages; there is no framework, no hydration step and no web font request.
Cards use `content-visibility: auto` so long grids render cheaply.

## Licences

The repository includes third-party license files alongside the locally vendored engines. The build workflow copies these from their source distributions into `assets/vendor/`, including `pdf-lib.LICENSE.md`, `qrcode.LICENSE.txt`, `pdfjs.LICENSE`, `tesseract.LICENSE`, `tesseract-core.LICENSE`, `heic-to.LICENSE` and `tessdata_fast.LICENSE`. Review the included license file for each component before redistributing it.

## Known limitations

The site is currently configured with a custom domain, operator name and contact email. A sitemap needs an absolute base URL; GitHub Actions uses `site.json` or the repository environment to generate it. Image, PDF and speech tools depend on modern browser APIs (Canvas, FileReader and `speechSynthesis`). The optional full browser-rendering phase uses Chromium (Edge or Chrome); the standard GitHub Actions run skips that phase and runs the deterministic build, link, SEO, privacy and deployment tests.


## تعدد اللغات

يحتوي المشروع على كتالوجات ترجمة لـ15 لغة، لكن مسارات الصفحات المنشورة حاليًا هي الإنجليزية والعربية والإسبانية والهندية. الصفحات الإنجليزية والعربية والإسبانية مفهرسة، أما الهندية فتُفهرس الصفحة الرئيسية والتصنيفات والأدوات والأدلة التي اجتازت مراجعة المحتوى فقط؛ الصفحات الهندية غير المكتملة تبقى `noindex`. يتذكر المتصفح اختيار اللغة في `qt-locale`. صفحات العربية تستخدم اتجاه RTL.

الواجهة الديناميكية للأدوات لها قاموس ترجمة مستقل عن النص التحريري. اختبارات المشروع تتحقق من تغطية 344 عبارة ثابتة مستخدمة عبر ملفات الأدوات الخمسة في واجهة الهندية. توجد 21 صفحة أداة هندية مع محتوى تحريري وأدلة مخصصة جاهزة للفهرسة. أداة OCR لملفات PDF تدعم الإنجليزية والعربية والهندية والإسبانية، ونماذج اللغات الأربعة مستضافة محليًا ولا تُحمّل إلا عند تشغيل OCR.

## الإعلانات والموافقة

الإعلانات معطلة افتراضيًا ولا يحتوي المشروع على كود AdSense أو طلبات خارجية. `consent.js` مجرد طبقة محلية اختيارية ولا يدّعي اعتماد Google CMP. قبل تفعيل أي إعلان، حدّث Privacy وCookie Policy وAbout، عبّئ `site.json`، اختر CMP معتمدًا من Google عند انطباق متطلبات EEA/UK/Switzerland، وحدد مزودي التقنية ونوع الإعلانات. لا يوجد ضمان لقبول AdSense؛ راجع `REPORT.md` للمصادر الرسمية والقيود.
