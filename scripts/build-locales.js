#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const { QT_LOCALES, QT_LOCALE_ORDER } = require("../locales.js");
const TOOL_TRANSLATIONS = require("../tool-translations.js");
const loadRegistry = require("./load.js");

const ROOT = path.resolve(__dirname, "..");
const sourceRegistry = loadRegistry(ROOT);
const sourceTools = sourceRegistry.tools;
const cfg = JSON.parse(
  fs.readFileSync(path.join(ROOT, "site.json"), "utf8").replace(/^\uFEFF/, "")
);

const base = String(
  process.env.SITE_BASE_URL ||
  cfg.baseUrl ||
  (process.env.GITHUB_REPOSITORY
    ? `https://${process.env.GITHUB_REPOSITORY.split("/")[0]}.github.io/${process.env.GITHUB_REPOSITORY.split("/")[1]}`
    : "")
).replace(/\/$/, "");

const runtime = [
  "style.css", "theme.js", "ui.js", "app.js", "page.js", "content.js",
  "registry.js", "tools.js", "tools2.js", "tools3.js", "locales.js", "tool-translations.js",
  "consent.js", "manifest.webmanifest", ".nojekyll"
];

const roots = ["assets", "categories", "pages", "tools"];

for (const stale of QT_LOCALE_ORDER) {
  fs.rmSync(path.join(ROOT, stale), { recursive: true, force: true });
}

const htmlFiles = [];

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);

    if (QT_LOCALE_ORDER.includes(ent.name) && dir === ROOT) continue;

    if (
      ent.isDirectory() &&
      [".qt-node", "tests", ".git", ".github", "scripts"].includes(ent.name)
    ) continue;

    if (ent.isDirectory()) {
      walk(full);
    } else if (ent.name.endsWith(".html")) {
      htmlFiles.push(path.relative(ROOT, full).replace(/\\/g, "/"));
    }
  }
}

walk(ROOT);

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function urlFor(locale, rel) {
  return base
    ? base + "/" + locale + "/" + rel.replace(/index\.html$/, "")
    : "./";
}

function relativeHome(rel) {
  const depth = rel.split("/").length - 1;
  return "../".repeat(depth + 1);
}

function phraseMap(locale) {
  const l = QT_LOCALES[locale];

  const map = {
    "All tools": l.nav.all,
    "Categories": l.nav.categories,
    "About": l.nav.about,
    "Contact": l.nav.contact,
    "Privacy": l.nav.privacy,
    "Privacy Policy": l.nav.privacy,
    "Privacy policy": l.nav.privacy,
    "Search tools": l.ui.search,
    "Favourites only": l.ui.favourites,
    "Sort by": l.ui.sort,
    "Newest first": l.ui.newest,
    "No tools match that search.": l.ui.noMatch,
    "Try a shorter word, or clear the filters.": l.ui.clear,
    "Language": l.nav.language
  };

  /* Translate tool names and descriptions in generated cards and tool pages. */
  const toolLocale = TOOL_TRANSLATIONS[locale] || {};
  const translatedTools = toolLocale.tools || {};
  for (const tool of sourceTools) {
    const translated = translatedTools[tool.id];
    if (!translated) continue;
    map[tool.name] = translated[0];
    map[tool.desc] = translated[1];
    if (tool.intro) map[tool.intro] = translated[1];
    /* HTML escapes ampersands and quotes in page copy and metadata. */
    map[esc(tool.name)] = esc(translated[0]);
    map[esc(tool.desc)] = esc(translated[1]);
    if (tool.intro) map[esc(tool.intro)] = esc(translated[1]);
  }

  /* Common editorial labels on every tool detail page. */
  if (locale === "ar") {
    Object.assign(map, {
      "How to use it": "طريقة الاستخدام",
      "Who it helps": "لمن تفيد هذه الأداة",
      "Worked example": "مثال عملي",
      "Limitations": "القيود",
      "Privacy": "الخصوصية",
      "FAQ": "الأسئلة الشائعة",
      "Quick facts": "معلومات سريعة",
      "Related tools": "أدوات ذات صلة",
      "More tools for the same kind of job.": "أدوات أخرى لمهام مشابهة.",
      "Category": "التصنيف",
      "Works on": "تعمل على",
      "Phone, tablet and desktop": "الهاتف والجهاز اللوحي والكمبيوتر",
      "Account": "الحساب",
      "Not required": "غير مطلوب",
      "Price": "السعر",
      "Free": "مجانية",
      "Data": "البيانات",
      "Stays on your device": "تبقى على جهازك",
      "Updated": "آخر تحديث",
      "Loading the tool…": "جارٍ تحميل الأداة…",
      "This tool needs JavaScript. Everything still runs on your device.": "تحتاج هذه الأداة إلى JavaScript. وتتم المعالجة على جهازك.",
      "Skip to content": "انتقل إلى المحتوى",
      "Free Online Tool": "أداة مجانية عبر الإنترنت",
      "No sign-up": "لا يتطلب التسجيل",
      "Runs on your device": "تعمل على جهازك"
    });
  }

  /* Translate the Arabic source category labels into the selected locale. */
  const categorySource = {
    text: ["أدوات النصوص", "النصوص"],
    dev: ["أدوات المطورين", "المطورون"],
    calc: ["الحاسبات", "الحسابات"],
    conv: ["محولات الوحدات", "التحويل"],
    time: ["أدوات التاريخ والوقت", "التاريخ والوقت"],
    design: ["أدوات الألوان والتصميم", "التصميم"],
    image: ["أدوات الصور", "الصور"],
    pdf: ["أدوات PDF", "PDF"],
    data: ["أدوات البيانات وCSV", "البيانات"],
    life: ["أدوات يومية", "يوميّات"],
    productivity: ["أدوات الإنتاجية", "الإنتاجية"]
  };
  const categoryLabels = l.categories || {};
  Object.keys(categorySource).forEach(function (key) {
    const translated = categoryLabels[key];
    if (!translated) return;
    map[categorySource[key][0]] = translated.name;
    map[categorySource[key][1]] = translated.short;
  });

  if (locale === "ar") {
    Object.assign(map, {
      "Summary:": "الملخص:",
      "the tools run in your browser. Your text, images and PDFs are not uploaded to QuickTools. There are no accounts, no analytics, no advertising and no cookies set by this site at the time of publication.":
        "تعمل الأدوات في متصفحك. لا تُرفع النصوص أو الصور أو ملفات PDF إلى QuickTools. لا توجد حسابات أو أدوات تحليل أو إعلانات أو ملفات تعريف ارتباط يضعها الموقع وقت نشر هذه السياسة.",
      "Files and text you use in a tool": "الملفات والنصوص التي تستخدمها في إحدى الأدوات",
      "Text is processed in memory by JavaScript in the page. Images are decoded by your browser and redrawn on a canvas. PDFs are read with an open-source engine that is served from this site, not from a third party. None of these operations sends the content to a server operated by QuickTools, because no such upload endpoint exists.":
        "تُعالَج النصوص في ذاكرة JavaScript داخل الصفحة. ويفك متصفحك ترميز الصور ثم يعيد رسمها على لوحة رسم (Canvas). وتُقرأ ملفات PDF باستخدام محرك مفتوح المصدر مستضاف في هذا الموقع، وليس لدى جهة خارجية. لا ترسل أي من هذه العمليات المحتوى إلى خادم تديره QuickTools، لأنه لا توجد نقطة مخصصة لرفع الملفات.",
      "Data stored on your device": "البيانات المخزنة على جهازك",
      "QuickTools uses your browser's local storage for a small number of preferences:":
        "تستخدم QuickTools مساحة التخزين المحلية في متصفحك لحفظ عدد محدود من التفضيلات:",
      "whether you chose the light or dark theme.": "ما إذا كنت قد اخترت المظهر الفاتح أو الداكن.",
      "the list of tools you marked as favourites.": "قائمة الأدوات التي أضفتها إلى المفضلة.",
      "the tasks in the checklist tool, if you use it.": "المهام الموجودة في أداة قائمة التحقق، إذا كنت تستخدمها.",
      "These values stay on your device. They are not transmitted, not synced and not linked to an identity. You can remove them at any time by clearing site data for this domain in your browser settings.":
        "تبقى هذه البيانات على جهازك. ولا يتم إرسالها أو مزامنتها أو ربطها بهويتك. ويمكنك حذفها في أي وقت من خلال مسح بيانات هذا الموقع من إعدادات المتصفح.",
      "Cookies": "ملفات تعريف الارتباط",
      "QuickTools does not set cookies. If that changes, this page and the cookie policy will be updated before the change goes live.":
        "لا تقوم QuickTools بإنشاء ملفات تعريف ارتباط. وإذا تغير ذلك، فسيتم تحديث هذه الصفحة وسياسة ملفات تعريف الارتباط قبل تطبيق التغيير.",
      "Advertising and Google AdSense": "الإعلانات وGoogle AdSense",
      "Advertising is currently disabled. If Google AdSense is enabled in a future release, Google and its advertising partners may process device or usage information and may use cookies or similar local storage for ad delivery, frequency capping, measurement or personalization. Personalized ads use previous activity or inferred interests; non-personalized ads use contextual information but may still require cookies or local storage for frequency capping and aggregated reporting.":
        "الإعلانات معطلة حاليًا. إذا تمت إضافة Google AdSense في إصدار مستقبلي، فقد تعالج Google وشركاؤها الإعلانيون معلومات الجهاز أو الاستخدام، وقد يستخدمون ملفات تعريف الارتباط أو مساحة تخزين محلية مشابهة لعرض الإعلانات وتحديد معدل تكرار ظهورها وقياس أدائها أو تخصيصها. تعتمد الإعلانات المخصصة على النشاط السابق أو الاهتمامات المستنتجة، بينما تعتمد الإعلانات غير المخصصة على سياق الصفحة، ولكنها قد تحتاج أيضًا إلى ملفات تعريف الارتباط أو التخزين المحلي لتحديد التكرار وإعداد التقارير المجمعة.",
      "For visitors in the European Economic Area, the United Kingdom and Switzerland, advertising will not be enabled until an appropriate consent flow is configured. A Google-certified consent management platform integrated with the applicable IAB Europe Transparency and Consent Framework may be required for relevant Google ad serving options. This project does not claim that its static placeholder is a certified CMP.":
        "بالنسبة للزوار في المنطقة الاقتصادية الأوروبية والمملكة المتحدة وسويسرا، لن يتم تفعيل الإعلانات حتى إعداد آلية مناسبة للحصول على الموافقة. وقد تتطلب بعض خيارات عرض إعلانات Google استخدام منصة معتمدة لإدارة الموافقة، ومتكاملة مع إطار الشفافية والموافقة المعمول به لدى IAB Europe. ولا يدّعي هذا المشروع أن نموذج الموافقة الثابت الموجود فيه منصة معتمدة لإدارة الموافقة.",
      "Third-party requests": "طلبات الجهات الخارجية",
      "The site loads its own CSS, JavaScript and the bundled PDF and QR engines from the same origin. It does not use a CDN, web fonts, analytics scripts, tracking pixels or social embeds. The only third party involved in a normal visit is the hosting provider (for example GitHub Pages), which may keep standard server logs such as IP addresses for security and abuse prevention.":
        "يحمّل الموقع ملفات CSS وJavaScript ومحركات PDF وQR المضمنة فيه من نفس المصدر. ولا يستخدم شبكة توصيل محتوى (CDN)، أو خطوط ويب، أو نصوصًا برمجية للتحليلات، أو وحدات تتبع، أو محتوى مضمّنًا من الشبكات الاجتماعية. الجهة الخارجية الوحيدة المشاركة في الزيارة العادية هي مزود الاستضافة، مثل GitHub Pages، الذي قد يحتفظ بسجلات الخادم المعتادة، مثل عناوين IP، لأغراض الأمان ومنع إساءة الاستخدام.",
      "Clipboard and downloads": "الحافظة والتنزيلات",
      "Copy buttons use the Clipboard API only after you click them. Downloads are created from a temporary in-memory URL on your device and are not routed through a server.":
        "لا تستخدم أزرار النسخ واجهة الحافظة (Clipboard API) إلا بعد النقر عليها. ويتم إنشاء الملفات التي تنزّلها باستخدام رابط مؤقت في ذاكرة جهازك، ولا تمر عبر أي خادم.",
      "Children": "الأطفال",
      "The site is a general-purpose utility and is not directed at children. It collects no personal information from anyone.":
        "الموقع عبارة عن مجموعة أدوات للاستخدام العام، وليس موجهًا للأطفال. ولا يجمع أي معلومات شخصية من أي مستخدم.",
      "Your rights": "حقوقك",
      "Because QuickTools holds no personal data on a server, there is no server-side profile to access, correct or delete. The data described above is under your control in your browser and can be erased by clearing site data.":
        "نظرًا لأن QuickTools لا يحتفظ بأي بيانات شخصية على خادم، فلا يوجد ملف شخصي على الخادم يمكنك الوصول إليه أو تصحيحه أو حذفه. وتبقى البيانات الموضحة أعلاه تحت سيطرتك في متصفحك، ويمكنك حذفها بمسح بيانات الموقع.",
      "Changes": "التغييرات",
      "If the way the site handles data changes, this page will be updated and the change will be described in the project changelog. The date below reflects the last revision.":
        "إذا تغيرت طريقة تعامل الموقع مع البيانات، فسيتم تحديث هذه الصفحة وتوضيح التغيير في سجل تحديثات المشروع. ويشير التاريخ أدناه إلى آخر مراجعة للسياسة.",
      "Questions about privacy can be sent to {{EMAIL_REF}}.":
        "للاستفسارات المتعلقة بالخصوصية، يمكنك مراسلتنا عبر {{EMAIL_REF}}."
    });
  }

  return map;
}

function localize(html, locale, rel) {
  const l = QT_LOCALES[locale];
  const depthRoot = relativeHome(rel);
  const canonical = urlFor(locale, rel);

  const alternates =
    QT_LOCALE_ORDER.map(code =>
      '<link rel="alternate" hreflang="' + code + '" href="' +
      esc(urlFor(code, rel)) + '">'
    ).join("\n") +
    '<link rel="alternate" hreflang="x-default" href="' +
    esc(urlFor("en", rel)) + '">';

  let out = html
    .replace(/<link rel="alternate" hreflang="[^"]+" href="[^"]*">\n?/g, "")
    .replace(
      /<html lang="en" dir="ltr" class="no-js" data-locale="en" data-root="[^"]*">/,
      '<html lang="' + esc(locale) + '" dir="' + esc(l.dir) +
      '" class="no-js" data-locale="' + esc(locale) +
      '" data-root="' + esc(depthRoot) + '">'
    )
    .replace(
      /<link rel="canonical" href="[^"]*">/,
      '<link rel="canonical" href="' + esc(canonical) + '">\n' + alternates
    )
    .replace(
      /<meta property="og:url" content="[^"]*">/,
      '<meta property="og:url" content="' + esc(canonical) + '">'
    );

  const replacements = phraseMap(locale);
  const sortedEntries = Object.entries(replacements).sort((a, b) => b[0].length - a[0].length);

  for (const [from, to] of sortedEntries) {
    out = out.split(from).join(to);
  }

  /* Ensure the visible lead paragraph and SEO description on each tool route
     use that tool's own translated metadata, even when a phrase overlaps a
     different replacement elsewhere in the HTML. */
  const toolRoute = /^tools\/([^/]+)\/index\.html$/.exec(rel);
  if (toolRoute) {
    const sourceTool = sourceTools.find(function (item) { return item.id === toolRoute[1]; });
    const localizedToolCatalog = (TOOL_TRANSLATIONS[locale] || {}).tools || {};
    const translatedTool = sourceTool && localizedToolCatalog[sourceTool.id];
    if (sourceTool && translatedTool) {
      const localizedDescription = esc(translatedTool[1]);
      out = out.replace(
        /(<p class="lede">)[\s\S]*?(<\/p>)/,
        "$1" + localizedDescription + "$2"
      );
      out = out.replace(
        /(<meta name="description" content=")[^"]*(")/,
        "$1" + localizedDescription + " | QuickTools — مجاني ويعمل على جهازك$2"
      );
    }
  }

  if (rel === "index.html") {
    out = out
      .replace(
        /<title>[^<]*<\/title>/,
        "<title>" + esc(l.homeTitle) + " | QuickTools</title>"
      )
      .replace(
        /<meta name="description" content="[^"]*">/,
        '<meta name="description" content="' + esc(l.homeDesc) + '">'
      );
  }

  out = out.replace(
    /<script src="([^"]*?)ui\.js/g,
    '<script src="$1ui.js'
  );

  return out;
}

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

for (const locale of QT_LOCALE_ORDER) {
  const dir = path.join(ROOT, locale);

  fs.rmSync(dir, { recursive: true, force: true });

  for (const file of runtime) {
    if (fs.existsSync(path.join(ROOT, file))) {
      copyFile(path.join(ROOT, file), path.join(dir, file));
    }
  }

  for (const folder of roots) {
    if (fs.existsSync(path.join(ROOT, folder))) {
      fs.cpSync(
        path.join(ROOT, folder),
        path.join(dir, folder),
        { recursive: true }
      );
    }
  }

  for (const rel of htmlFiles) {
    const src = path.join(ROOT, rel);
    const dest = path.join(dir, rel);

    fs.mkdirSync(path.dirname(dest), { recursive: true });

    fs.writeFileSync(
      dest,
      localize(fs.readFileSync(src, "utf8"), locale, rel),
      "utf8"
    );
  }
}

console.log(
  "Generated " + QT_LOCALE_ORDER.length +
  " locale trees with independent HTML routes and hreflang links."
);
