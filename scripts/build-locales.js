#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const { QT_LOCALES, QT_LOCALE_ORDER, QT_SEO_LOCALE_ORDER } = require("../locales.js");
const TOOL_TRANSLATIONS = require("../tool-translations.js");
const CONTENT_TRANSLATIONS = require("../content-translations.js");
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
  "style.css", "theme.js", "ui.js", "app.js", "page.js", "content.js", "studio.js",
  "registry.js", "tools.js", "tools2.js", "tools3.js", "tools4.js", "tools5.js", "locales.js", "tool-translations.js",
  "consent.js", "manifest.webmanifest", ".nojekyll"
];

const roots = ["assets", "categories", "pages", "tools"];

for (const stale of Object.keys(QT_LOCALES)) {
  fs.rmSync(path.join(ROOT, stale), { recursive: true, force: true });
}

const htmlFiles = [];

function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);

    if (Object.prototype.hasOwnProperty.call(QT_LOCALES, ent.name) && dir === ROOT) continue;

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

/* Preserve source HTML so the English and translated versions are built from the same originals. */
const sourceHtml = new Map(htmlFiles.map(rel => [rel, fs.readFileSync(path.join(ROOT, rel), "utf8")]));

function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function urlFor(locale, rel) {
  const route = rel.replace(/index\.html$/, "");
  const prefix = locale === "en" ? "" : locale + "/";
  return base ? base + "/" + prefix + route : "./";
}

function relativeHome(rel) {
  const depth = rel.split("/").length - 1;
  return "../".repeat(depth);
}

function phraseMap(locale) {
  const l = QT_LOCALES[locale];

  const map = {
    "Ads help keep this tool free.": locale === "ar" ? "تساعد الإعلانات في إبقاء هذه الأداة مجانية." : locale === "es" ? "Los anuncios ayudan a mantener esta herramienta gratuita." : "Ads help keep this tool free.",
    "Articles and guides": locale === "ar" ? "المقالات والأدلة" : locale === "es" ? "Artículos y guías" : "Articles and guides",
    "Practical tips, step-by-step guides, and answers to everyday digital tasks.": locale === "ar" ? "نصائح عملية وأدلة خطوة بخطوة وحلول للمهام الرقمية اليومية." : locale === "es" ? "Consejos prácticos, guías paso a paso y respuestas a tareas digitales cotidianas." : "Practical tips, step-by-step guides, and answers to everyday digital tasks.",
    "Studio": locale === "ar" ? "مساحة العمل" : locale === "es" ? "Espacio de trabajo" : "Studio",
    "Quicktoolls Studio": locale === "ar" ? "استوديو Quicktoolls" : locale === "es" ? "Estudio Quicktoolls" : "Quicktoolls Studio",
    "PRIVATE WORKSPACE · BROWSER-BASED": locale === "ar" ? "مساحة خاصة · تعمل في المتصفح" : locale === "es" ? "ESPACIO PRIVADO · EN EL NAVEGADOR" : "PRIVATE WORKSPACE · BROWSER-BASED",
    "All tools": l.nav.all,
    "All": l.nav.all,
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

  map["About this tool"] = locale === "ar" ? "نبذة عن الأداة" : locale === "es" ? "Acerca de esta herramienta" : "About this tool";

  /* Translate category names, descriptions and category-page interface copy. */
  const sourceCategories = sourceRegistry.catInfo || {};
  const targetCategories = l.categories || {};
  for (const key of Object.keys(sourceCategories)) {
    const source = sourceCategories[key] || {};
    const target = targetCategories[key] || {};
    [["name", "name"], ["short", "short"], ["blurb", "blurb"]].forEach(([fromKey, toKey]) => {
      if (!source[fromKey] || !target[toKey]) return;
      map[source[fromKey]] = target[toKey];
      map[esc(source[fromKey])] = esc(target[toKey]);
    });
  }
  Object.assign(map, {
    "Home": locale === "ar" ? "الرئيسية" : locale === "es" ? "Inicio" : "Home",
    "Categories": locale === "ar" ? "التصنيفات" : locale === "es" ? "Categorías" : "Categories",
    "All categories": locale === "ar" ? "جميع التصنيفات" : locale === "es" ? "Todas las categorías" : "All categories",
    "Popular tasks": locale === "ar" ? "مهام شائعة" : locale === "es" ? "Tareas habituales" : "Popular tasks",
    "Not sure where to start?": locale === "ar" ? "لست متأكدًا من أين تبدأ؟" : locale === "es" ? "¿No sabes por dónde empezar?" : "Not sure where to start?",
    "These are the tools people open most often.": locale === "ar" ? "هذه أكثر الأدوات التي يستخدمها الزوار." : locale === "es" ? "Estas son las herramientas que más suelen utilizar los visitantes." : "These are the tools people open most often.",
    "Choosing the right tool": locale === "ar" ? "كيف تختار الأداة المناسبة؟" : locale === "es" ? "Cómo elegir la herramienta adecuada" : "Choosing the right tool",
    "Other categories": locale === "ar" ? "تصنيفات أخرى" : locale === "es" ? "Otras categorías" : "Other categories",
    "Jump to another group of tools.": locale === "ar" ? "انتقل إلى مجموعة أخرى من الأدوات." : locale === "es" ? "Explora otro grupo de herramientas." : "Jump to another group of tools."
  });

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

  /* Translate each tool's editorial copy by its stable tool id. */
  const localizedEditorial = CONTENT_TRANSLATIONS[locale] || {};
  const sourceEditorial = sourceRegistry.content || {};
  function addEditorialPhrase(from, to) {
    if (from == null || to == null || !String(from).length) return;
    map[String(from)] = String(to);
    map[esc(String(from))] = esc(String(to));
  }
  for (const tool of sourceTools) {
    const source = sourceEditorial[tool.id];
    const target = localizedEditorial[tool.id];
    if (!source || !target) continue;
    const sourceSteps = String(source.how || "").split("|");
    const targetSteps = Array.isArray(target.how) ? target.how : [];
    if (sourceSteps.length === targetSteps.length) {
      sourceSteps.forEach((phrase, index) => addEditorialPhrase(phrase, targetSteps[index]));
    }
    ["who", "ex", "lim"].forEach(key => addEditorialPhrase(source[key], target[key]));
    const sourceFaq = Array.isArray(source.faq) ? source.faq : [];
    const targetFaq = Array.isArray(target.faq) ? target.faq : [];
    if (sourceFaq.length === targetFaq.length) {
      sourceFaq.forEach((pair, index) => {
        if (!Array.isArray(pair) || !Array.isArray(targetFaq[index])) return;
        addEditorialPhrase(pair[0], targetFaq[index][0]);
        addEditorialPhrase(pair[1], targetFaq[index][1]);
      });
    }
  }

  /* Keep the Data URI FAQ aligned even if source copy changes punctuation or casing. */
  const dataUriFaq = localizedEditorial["image-to-base64"] && localizedEditorial["image-to-base64"].faq;
  if (Array.isArray(dataUriFaq) && dataUriFaq[0]) {
    addEditorialPhrase("When should I use a data URI?", dataUriFaq[0][0]);
    addEditorialPhrase("For small, rarely changed assets such as icons or a logo in an email. Use a normal file for anything large.", dataUriFaq[0][1]);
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

  /* Shared editorial headings and facts for every supported language. */
  const editorialLabels = {
    fr: ["Comment l’utiliser","À qui s’adresse cet outil","Exemple pratique","Limites","Confidentialité","FAQ","Informations clés","Outils associés","D’autres outils pour des tâches similaires.","Catégorie","Compatible avec","Téléphone, tablette et ordinateur","Compte","Non requis","Prix","Gratuit","Données","Reste sur votre appareil","Mis à jour","Chargement de l’outil…","Cet outil nécessite JavaScript. Tout fonctionne sur votre appareil.","Aller au contenu","Outil gratuit en ligne","Sans inscription","Fonctionne sur votre appareil"],
    es: ["Cómo usarla","A quién ayuda","Ejemplo práctico","Limitaciones","Privacidad","Preguntas frecuentes","Datos rápidos","Herramientas relacionadas","Más herramientas para tareas similares.","Categoría","Compatible con","Teléfono, tableta y ordenador","Cuenta","No se requiere","Precio","Gratis","Datos","Permanece en tu dispositivo","Actualizado","Cargando la herramienta…","Esta herramienta necesita JavaScript. Todo sigue funcionando en tu dispositivo.","Saltar al contenido","Herramienta gratuita en línea","Sin registro","Funciona en tu dispositivo"],
    de: ["Anleitung","Für wen ist das hilfreich","Praktisches Beispiel","Einschränkungen","Datenschutz","FAQ","Kurzinfos","Ähnliche Tools","Weitere Tools für ähnliche Aufgaben.","Kategorie","Funktioniert auf","Telefon, Tablet und Desktop","Konto","Nicht erforderlich","Preis","Kostenlos","Daten","Bleiben auf deinem Gerät","Aktualisiert","Tool wird geladen…","Dieses Tool benötigt JavaScript. Alles läuft weiterhin auf deinem Gerät.","Zum Inhalt springen","Kostenloses Online-Tool","Keine Anmeldung","Läuft auf deinem Gerät"],
    pt: ["Como usar","A quem ajuda","Exemplo prático","Limitações","Privacidade","Perguntas frequentes","Informações rápidas","Ferramentas relacionadas","Mais ferramentas para tarefas semelhantes.","Categoria","Funciona em","Telemóvel, tablet e computador","Conta","Não é necessário","Preço","Gratuito","Dados","Permanecem no seu dispositivo","Atualizado","A carregar a ferramenta…","Esta ferramenta precisa de JavaScript. Tudo continua a funcionar no seu dispositivo.","Ir para o conteúdo","Ferramenta online gratuita","Sem registo","Funciona no seu dispositivo"],
    tr: ["Nasıl kullanılır","Kimler için yararlı","Uygulamalı örnek","Sınırlamalar","Gizlilik","SSS","Hızlı bilgiler","İlgili araçlar","Benzer işler için diğer araçlar.","Kategori","Çalıştığı cihazlar","Telefon, tablet ve bilgisayar","Hesap","Gerekli değil","Fiyat","Ücretsiz","Veriler","Cihazınızda kalır","Güncellendi","Araç yükleniyor…","Bu araç JavaScript gerektirir. Her şey yine cihazınızda çalışır.","İçeriğe geç","Ücretsiz çevrimiçi araç","Kayıt gerekmez","Cihazınızda çalışır"],
    hi: ["इस्तेमाल कैसे करें","किनके लिए उपयोगी","उदाहरण","सीमाएँ","गोपनीयता","अक्सर पूछे जाने वाले प्रश्न","त्वरित जानकारी","संबंधित टूल","इसी तरह के कामों के लिए अन्य टूल।","श्रेणी","इन पर काम करता है","फ़ोन, टैबलेट और डेस्कटॉप","खाता","आवश्यक नहीं","कीमत","निःशुल्क","डेटा","आपके डिवाइस पर रहता है","अपडेट किया गया","टूल लोड हो रहा है…","इस टूल के लिए JavaScript ज़रूरी है। सब कुछ आपके डिवाइस पर ही चलता है।","मुख्य सामग्री पर जाएँ","मुफ़्त ऑनलाइन टूल","साइन अप ज़रूरी नहीं","आपके डिवाइस पर चलता है"],
    zh: ["使用方法","适用人群","操作示例","限制","隐私","常见问题","快速信息","相关工具","适用于类似任务的其他工具。","类别","适用设备","手机、平板电脑和桌面设备","账户","无需","价格","免费","数据","保留在你的设备上","更新日期","正在加载工具…","此工具需要 JavaScript。所有处理仍在你的设备上进行。","跳转到正文","免费在线工具","无需注册","在你的设备上运行"],
    ja: ["使い方","対象となるユーザー","使用例","制限事項","プライバシー","よくある質問","基本情報","関連ツール","同じような作業に使えるツール。","カテゴリ","対応環境","スマートフォン、タブレット、デスクトップ","アカウント","不要","価格","無料","データ","端末内に保存","更新日","ツールを読み込み中…","このツールにはJavaScriptが必要です。処理はすべて端末内で行われます。","本文へ移動","無料オンラインツール","登録不要","端末内で動作"],
    ko: ["사용 방법","추천 사용자","사용 예시","제한 사항","개인정보 보호","자주 묻는 질문","빠른 정보","관련 도구","비슷한 작업을 위한 다른 도구입니다.","분류","지원 기기","휴대전화, 태블릿 및 데스크톱","계정","필요 없음","가격","무료","데이터","기기에 저장됩니다","업데이트","도구를 불러오는 중…","이 도구는 JavaScript가 필요합니다. 모든 처리는 기기에서 이루어집니다.","본문으로 건너뛰기","무료 온라인 도구","가입 불필요","기기에서 실행"],
    ru: ["Как пользоваться","Кому пригодится","Пример","Ограничения","Конфиденциальность","Частые вопросы","Краткие сведения","Похожие инструменты","Другие инструменты для похожих задач.","Категория","Работает на","Телефон, планшет и компьютер","Аккаунт","Не требуется","Цена","Бесплатно","Данные","Остаются на вашем устройстве","Обновлено","Загрузка инструмента…","Для работы инструмента нужен JavaScript. Все операции выполняются на вашем устройстве.","Перейти к содержимому","Бесплатный онлайн-инструмент","Без регистрации","Работает на вашем устройстве"],
    id: ["Cara menggunakan","Untuk siapa","Contoh penggunaan","Batasan","Privasi","Pertanyaan umum","Info singkat","Alat terkait","Alat lain untuk pekerjaan serupa.","Kategori","Berjalan di","Ponsel, tablet, dan desktop","Akun","Tidak diperlukan","Harga","Gratis","Data","Tetap di perangkat Anda","Diperbarui","Memuat alat…","Alat ini memerlukan JavaScript. Semua proses tetap berjalan di perangkat Anda.","Lewati ke konten","Alat online gratis","Tanpa pendaftaran","Berjalan di perangkat Anda"],
    bn: ["ব্যবহারের নিয়ম","কার জন্য উপযোগী","ব্যবহারিক উদাহরণ","সীমাবদ্ধতা","গোপনীয়তা","সাধারণ প্রশ্ন","দ্রুত তথ্য","সম্পর্কিত টুল","একই ধরনের কাজের জন্য আরও টুল।","বিভাগ","যেখানে কাজ করে","ফোন, ট্যাবলেট ও ডেস্কটপ","অ্যাকাউন্ট","প্রয়োজন নেই","মূল্য","বিনামূল্যে","ডেটা","আপনার ডিভাইসেই থাকে","আপডেট করা হয়েছে","টুল লোড হচ্ছে…","এই টুলের জন্য JavaScript দরকার। সবকিছু আপনার ডিভাইসেই চলে।","মূল কনটেন্টে যান","বিনামূল্যের অনলাইন টুল","নিবন্ধন দরকার নেই","আপনার ডিভাইসে চলে"],
    ur: ["استعمال کا طریقہ","کن لوگوں کے لیے مفید","عملی مثال","حدود","رازداری","اکثر پوچھے گئے سوالات","مختصر معلومات","متعلقہ ٹولز","اسی طرح کے کاموں کے لیے مزید ٹولز۔","زمرہ","دستیاب آلات","فون، ٹیبلٹ اور ڈیسک ٹاپ","اکاؤنٹ","ضروری نہیں","قیمت","مفت","ڈیٹا","آپ کے آلے پر رہتا ہے","اپ ڈیٹ شدہ","ٹول لوڈ ہو رہا ہے…","اس ٹول کے لیے JavaScript ضروری ہے۔ تمام کارروائی آپ کے آلے پر ہوتی ہے۔","مواد پر جائیں","مفت آن لائن ٹول","رجسٹریشن ضروری نہیں","آپ کے آلے پر چلتا ہے"]
  };
  const editorialKeys = ["How to use it","Who it helps","Worked example","Limitations","Privacy","FAQ","Quick facts","Related tools","More tools for the same kind of job.","Category","Works on","Phone, tablet and desktop","Account","Not required","Price","Free","Data","Stays on your device","Updated","Loading the tool…","This tool needs JavaScript. Everything still runs on your device.","Skip to content","Free Online Tool","No sign-up","Runs on your device"];
  if (editorialLabels[locale]) {
    editorialKeys.forEach((key, index) => { map[key] = editorialLabels[locale][index]; });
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
  const categoryBlurbsSource = {
    text: "عدّ النصوص ونظّفها وحوّلها وقارن بينها وحلّلها بسهولة.",
    dev: "أدوات JSON وBase64 والتجزئة والتعبيرات النمطية والروابط والطوابع الزمنية.",
    calc: "حاسبات النسب المئوية والمال والصحة والإحصائيات مع توضيح خطوات الحساب.",
    conv: "حوّل وحدات الطول والكتلة والحرارة والبيانات والطاقة وغيرها بدقة.",
    time: "احسب الأعمار وفروق التواريخ والمناطق الزمنية وأيام العمل والعد التنازلي.",
    design: "حوّل الألوان وأنشئ لوحات لونية وتدرجات وظلال CSS.",
    image: "اضغط الصور وغيّر أحجامها واقصصها وحوّل صور HEIC وHEIF إلى JPG على جهازك.",
    pdf: "نظّم صفحات PDF ووقّعها وادمجها واضغطها واستخرج النص منها باستخدام OCR وحوّل صفحاتها إلى JPG وأنشئها من المتصفح.",
    data: "استعرض ملفات CSV وحوّل البيانات بين CSV وJSON.",
    life: "أنشئ كلمات مرور ورموز QR واختيارات عشوائية واستخدم النطق في المتصفح.",
    productivity: "مؤقتات وقوائم مهام تساعدك على التركيز وإنجاز أعمالك."
  };
  Object.keys(categorySource).forEach(function (key) {
    const translated = categoryLabels[key];
    if (!translated) return;
    map[categorySource[key][0]] = translated.name;
    map[categorySource[key][1]] = translated.short;
    if (translated.blurb && categoryBlurbsSource[key]) map[categoryBlurbsSource[key]] = translated.blurb;
  });

  if (locale === "ar") {
    Object.assign(map, {
      "Are all the tools free?": "هل جميع الأدوات مجانية؟",
      "Yes. Every tool is free to use, with no account, no trial and no paywall. There is nothing to install.": "نعم. جميع الأدوات مجانية، ولا تحتاج إلى حساب أو تجربة أو اشتراك مدفوع، ولا يلزم تثبيت أي شيء.",
      "Are my files uploaded to a server?": "هل تُرفع ملفاتي إلى خادم؟",
      "No. Text, images and PDFs are processed by JavaScript in your browser. The PDF and QR engines are served from this site, not from a third-party CDN, and there is no upload endpoint.": "لا. تتم معالجة النصوص والصور وملفات PDF باستخدام JavaScript داخل متصفحك. وتُحمّل محركات PDF ورموز QR من الموقع نفسه، ولا توجد نقطة لرفع الملفات.",
      "Do the tools work on a phone or tablet?": "هل تعمل الأدوات على الهاتف والجهاز اللوحي؟",
      "Yes. Every page is responsive and the controls are touch friendly. Very large images may take longer on older phones because all processing happens on the device.": "نعم. صفحات الموقع متجاوبة وأزرارها مناسبة للمس. وقد تستغرق الصور الكبيرة وقتًا أطول على الهواتف القديمة لأن المعالجة تتم على الجهاز.",
      "Do I need an account?": "هل أحتاج إلى حساب؟",
      "No. There is no sign-up, no login and no email required. Preferences such as the theme and favourites are stored only in your browser.": "لا. لا يلزم التسجيل أو تسجيل الدخول أو إدخال بريد إلكتروني. وتُحفظ تفضيلات مثل المظهر والأدوات المفضلة في متصفحك فقط.",
      "Can I use the output commercially?": "هل يمكنني استخدام النتائج لأغراض تجارية؟",
      "The text and files you create are yours to use. Make sure you have the rights to the material you put in, especially images, fonts and documents.": "يمكنك استخدام النصوص والملفات التي تنشئها. تأكد من امتلاكك حقوق المواد التي تدخلها، خصوصًا الصور والخطوط والمستندات.",
      "Why do the tools need JavaScript?": "لماذا تحتاج الأدوات إلى JavaScript؟",
      "All processing happens in your browser, so JavaScript is the engine. Without it the pages remain readable, but the interactive tools cannot run.": "تتم جميع عمليات المعالجة داخل متصفحك، لذا تُعد JavaScript المحرك الأساسي. من دونها تبقى الصفحات قابلة للقراءة، لكن الأدوات التفاعلية لن تعمل.",
      "Summary:": "الملخص:",
      "the tools run in your browser. Your text, images and PDFs are not uploaded to Quicktoolls. There are no accounts, no analytics, no advertising and no cookies set by this site at the time of publication.":
        "تعمل الأدوات في متصفحك. لا تُرفع النصوص أو الصور أو ملفات PDF إلى Quicktoolls. لا توجد حسابات أو أدوات تحليل أو إعلانات أو ملفات تعريف ارتباط يضعها الموقع وقت نشر هذه السياسة.",
      "Files and text you use in a tool": "الملفات والنصوص التي تستخدمها في إحدى الأدوات",
      "Text is processed in memory by JavaScript in the page. Images are decoded by your browser and redrawn on a canvas. PDFs are read with an open-source engine that is served from this site, not from a third party. None of these operations sends the content to a server operated by Quicktoolls, because no such upload endpoint exists.":
        "تُعالَج النصوص في ذاكرة JavaScript داخل الصفحة. ويفك متصفحك ترميز الصور ثم يعيد رسمها على لوحة رسم (Canvas). وتُقرأ ملفات PDF باستخدام محرك مفتوح المصدر مستضاف في هذا الموقع، وليس لدى جهة خارجية. لا ترسل أي من هذه العمليات المحتوى إلى خادم تديره Quicktoolls، لأنه لا توجد نقطة مخصصة لرفع الملفات.",
      "Data stored on your device": "البيانات المخزنة على جهازك",
      "Quicktoolls uses your browser's local storage for a small number of preferences:":
        "تستخدم Quicktoolls مساحة التخزين المحلية في متصفحك لحفظ عدد محدود من التفضيلات:",
      "whether you chose the light or dark theme.": "ما إذا كنت قد اخترت المظهر الفاتح أو الداكن.",
      "the list of tools you marked as favourites.": "قائمة الأدوات التي أضفتها إلى المفضلة.",
      "the tasks in the checklist tool, if you use it.": "المهام الموجودة في أداة قائمة التحقق، إذا كنت تستخدمها.",
      "These values stay on your device. They are not transmitted, not synced and not linked to an identity. You can remove them at any time by clearing site data for this domain in your browser settings.":
        "تبقى هذه البيانات على جهازك. ولا يتم إرسالها أو مزامنتها أو ربطها بهويتك. ويمكنك حذفها في أي وقت من خلال مسح بيانات هذا الموقع من إعدادات المتصفح.",
      "Cookies": "ملفات تعريف الارتباط",
      "Quicktoolls does not set cookies. If that changes, this page and the cookie policy will be updated before the change goes live.":
        "لا تقوم Quicktoolls بإنشاء ملفات تعريف ارتباط. وإذا تغير ذلك، فسيتم تحديث هذه الصفحة وسياسة ملفات تعريف الارتباط قبل تطبيق التغيير.",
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
      "Because Quicktoolls holds no personal data on a server, there is no server-side profile to access, correct or delete. The data described above is under your control in your browser and can be erased by clearing site data.":
        "نظرًا لأن Quicktoolls لا يحتفظ بأي بيانات شخصية على خادم، فلا يوجد ملف شخصي على الخادم يمكنك الوصول إليه أو تصحيحه أو حذفه. وتبقى البيانات الموضحة أعلاه تحت سيطرتك في متصفحك، ويمكنك حذفها بمسح بيانات الموقع.",
      "Changes": "التغييرات",
      "If the way the site handles data changes, this page will be updated and the change will be described in the project changelog. The date below reflects the last revision.":
        "إذا تغيرت طريقة تعامل الموقع مع البيانات، فسيتم تحديث هذه الصفحة وتوضيح التغيير في سجل تحديثات المشروع. ويشير التاريخ أدناه إلى آخر مراجعة للسياسة.",
      "Questions about privacy can be sent to {{EMAIL_REF}}.":
        "للاستفسارات المتعلقة بالخصوصية، يمكنك مراسلتنا عبر {{EMAIL_REF}}."
    });
  }

  if (locale === "ar") {
    Object.assign(map, {
      "Free online tools, built for privacy and speed": "أدوات مجانية عبر الإنترنت، سريعة وتراعي خصوصيتك",
      "Small, focused pages instead of an app you have to trust.": "صفحات بسيطة ومخصصة بدلًا من تطبيق كامل عليك الوثوق به.",
      "Private by design": "الخصوصية جزء من التصميم",
      "Text is processed in your browser's memory, images are handled on a canvas, and PDF files use an engine served from this site. Your files are processed on your device, not uploaded to Quicktoolls.": "تُعالج النصوص في ذاكرة متصفحك، وتُعالج الصور على لوحة رسم (Canvas)، وتستخدم ملفات PDF محركًا مستضافًا على هذا الموقع. تتم معالجة ملفاتك على جهازك ولا تُرفع إلى خوادم Quicktoolls.",
      "No account. No daily quota.": "دون حساب أو حصة استخدام يومية",
      "Open a tool and get started. No sign-up, email address or account is required, and there is no daily usage quota or countdown before downloads.": "افتح الأداة وابدأ مباشرة. لا يلزم التسجيل أو إدخال بريد إلكتروني أو إنشاء حساب، ولا توجد حصة يومية للاستخدام أو مهلة انتظار قبل التنزيل.",
      "Fast on every screen": "سريعة على جميع الأجهزة",
      "Lightweight, static pages load quickly without a large app framework. Use Quicktoolls on your phone, tablet or desktop.": "تُحمّل صفحات الموقع الثابتة والخفيفة بسرعة دون الحاجة إلى إطار عمل ضخم. استخدم Quicktoolls على الهاتف أو الجهاز اللوحي أو الكمبيوتر.",
      "Everyday tools.": "أدوات يومية لإنجاز مهامك.",
      "Zero uploads.": "دون رفع ملفات.",
      "Free · no sign-up · nothing uploaded": "مجانية · دون تسجيل · دون رفع ملفات",
      [sourceTools.length + " free tools for text, images, PDFs, data and calculations. Everything runs on your device, so nothing you paste or open is sent to a server."]: sourceTools.length + " أداة مجانية للنصوص والصور وملفات PDF والبيانات والحسابات. تتم المعالجة على جهازك، ولا يُرسل ما تلصقه أو تفتحه إلى خادم.",
      ["Search " + sourceTools.length + " tools — try “PDF”, “JSON” or “BMI”"]: "ابحث بين " + sourceTools.length + " أداة — جرّب PDF أو JSON أو BMI",
      "Browse every tool": "تصفح جميع الأدوات",
      "Filter by category or search by name, task or keyword.": "صفِّ الأدوات حسب التصنيف أو ابحث بالاسم أو المهمة أو الكلمة المفتاحية.",
      "Name A–Z": "الاسم من أ إلى ي",
      [sourceTools.length + " tools"]: sourceTools.length + " أداة",
      " tools</span>": " أدوات</span>",
      " uploads</span>": " ملفات مرفوعة</span>",
      " accounts</span>": " حسابات</span>",
      " categories</span>": " تصنيفًا</span>",
      "Questions, answered": "إجابات عن أسئلتك",
      "The short version before you trust a tool with a file.": "إليك ما تحتاج إلى معرفته قبل استخدام أدواتنا مع ملفاتك."
    });
  }

  if (locale === "es") {
    Object.assign(map, {
      "Free online tools, built for privacy and speed": "Herramientas online gratuitas, rápidas y diseñadas para proteger tu privacidad",
      "Small, focused pages instead of an app you have to trust.": "Páginas sencillas y específicas, en lugar de una aplicación en la que tengas que confiar.",
      "Private by design": "Privacidad desde el diseño",
      "Text is processed in your browser's memory, images are handled on a canvas, and PDF files use an engine served from this site. Your files are processed on your device, not uploaded to Quicktoolls.": "El texto se procesa en la memoria de tu navegador, las imágenes se trabajan en un lienzo (Canvas) y los archivos PDF utilizan un motor alojado en este sitio. Tus archivos se procesan en tu dispositivo y no se suben a los servidores de Quicktoolls.",
      "No account. No daily quota.": "Sin cuenta y sin cuota diaria",
      "Open a tool and get started. No sign-up, email address or account is required, and there is no daily usage quota or countdown before downloads.": "Abre una herramienta y empieza. No necesitas registrarte, facilitar tu correo ni crear una cuenta. Tampoco hay un límite diario de uso ni una espera antes de descargar.",
      "Fast on every screen": "Rápido en cualquier dispositivo",
      "Lightweight, static pages load quickly without a large app framework. Use Quicktoolls on your phone, tablet or desktop.": "Las páginas estáticas y ligeras cargan rápidamente sin un gran framework. Utiliza Quicktoolls en tu móvil, tableta u ordenador.",
      "Everyday tools.": "Herramientas para cada día.",
      "Zero uploads.": "Sin subir archivos.",
      "Free · no sign-up · nothing uploaded": "Gratis · sin registro · sin subir archivos",
      [sourceTools.length + " free tools for text, images, PDFs, data and calculations. Everything runs on your device, so nothing you paste or open is sent to a server."]: sourceTools.length + " herramientas gratuitas para texto, imágenes, PDF, datos y cálculos. Todo se procesa en tu dispositivo, sin enviar a un servidor el contenido que pegas o abres.",
      ["Search " + sourceTools.length + " tools — try “PDF”, “JSON” or “BMI”"]: "Buscar entre " + sourceTools.length + " herramientas — prueba PDF, JSON o BMI",
      "Browse every tool": "Explora todas las herramientas",
      "Filter by category or search by name, task or keyword.": "Filtra por categoría o busca por nombre, tarea o palabra clave.",
      "Name A–Z": "Nombre de A a Z",
      [sourceTools.length + " tools"]: sourceTools.length + " herramientas",
      " tools</span>": " herramientas</span>",
      " uploads</span>": " cargas</span>",
      " accounts</span>": " cuentas</span>",
      " categories</span>": " categorías</span>",
      "Questions, answered": "Resolvemos tus preguntas",
      "The short version before you trust a tool with a file.": "Lo esencial que debes saber antes de utilizar una herramienta con tus archivos.",
      "Are all the tools free?": "¿Todas las herramientas son gratuitas?",
      "Yes. Every tool is free to use, with no account, no trial and no paywall. There is nothing to install.": "Sí. Todas las herramientas son gratuitas, sin cuenta, período de prueba ni pago. No necesitas instalar nada.",
      "Are my files uploaded to a server?": "¿Se suben mis archivos a un servidor?",
      "No. Text, images and PDFs are processed by JavaScript in your browser. The PDF and QR engines are served from this site, not from a third-party CDN, and there is no upload endpoint.": "No. El texto, las imágenes y los PDF se procesan con JavaScript en tu navegador. Los motores de PDF y QR se sirven desde este sitio, no desde una CDN externa, y no existe un punto de carga de archivos.",
      "Do the tools work on a phone or tablet?": "¿Funcionan las herramientas en un móvil o una tableta?",
      "Yes. Every page is responsive and the controls are touch friendly. Very large images may take longer on older phones because all processing happens on the device.": "Sí. Todas las páginas se adaptan a móviles y tabletas, y los controles son fáciles de usar con los dedos. Las imágenes muy grandes pueden tardar más en teléfonos antiguos porque todo el procesamiento se realiza en el dispositivo.",
      "Do I need an account?": "¿Necesito una cuenta?",
      "No. There is no sign-up, no login and no email required. Preferences such as the theme and favourites are stored only in your browser.": "No. No necesitas registrarte, iniciar sesión ni facilitar tu correo electrónico. Las preferencias, como el tema y los favoritos, se guardan únicamente en tu navegador.",
      "Can I use the output commercially?": "¿Puedo utilizar los resultados con fines comerciales?",
      "The text and files you create are yours to use. Make sure you have the rights to the material you put in, especially images, fonts and documents.": "Puedes utilizar los textos y archivos que crees. Asegúrate de tener los derechos del material que introduces, especialmente imágenes, fuentes y documentos.",
      "Why do the tools need JavaScript?": "¿Por qué necesitan JavaScript las herramientas?",
      "All processing happens in your browser, so JavaScript is the engine. Without it the pages remain readable, but the interactive tools cannot run.": "Todo el procesamiento tiene lugar en tu navegador, por lo que JavaScript es esencial. Sin él, las páginas seguirán siendo legibles, pero las herramientas interactivas no funcionarán."
    });
  }

  if (locale === "ar") {
    Object.assign(map, {
      "Home": "الرئيسية",
      "Categories": "التصنيفات",
      "All categories": "جميع التصنيفات",
      "Popular tools": "أدوات شائعة",
      "Quick links to useful free online tools.": "روابط سريعة إلى أدوات مجانية مفيدة عبر الإنترنت.",
      "Free online tools for everyday tasks": "أدوات مجانية عبر الإنترنت لمهامك اليومية",
      "Find the right tool, learn what it does and move between related tasks.": "اعثر على الأداة المناسبة، وتعرّف على وظيفتها، وانتقل بسهولة بين المهام المرتبطة.",
      "Quicktoolls brings together free online tools for text editing, developer utilities, calculators, unit conversion, date and time, image editing, PDF tasks and data conversion. Each tool has its own page with practical instructions, clear limitations and links to related tools. Processing takes place in your browser for supported tasks, so your files are not uploaded to Quicktoolls.": "يجمع Quicktoolls أدوات مجانية عبر الإنترنت لتحرير النصوص ومهام المطورين والحسابات وتحويل الوحدات والتاريخ والوقت وتعديل الصور وملفات PDF وتحويل البيانات. لكل أداة صفحة مستقلة تتضمن إرشادات عملية وقيود الاستخدام وروابط إلى أدوات ذات صلة. تتم معالجة المهام المدعومة داخل متصفحك، لذلك لا تُرفع ملفاتك إلى Quicktoolls.",
      "Explore the": "استكشف",
      "all tool categories": "جميع تصنيفات الأدوات",
      "Site": "الموقع",
      "Terms of use": "شروط الاستخدام",
      "Cookie policy": "سياسة ملفات تعريف الارتباط",
      "Accessibility": "إمكانية الوصول",
      "Disclaimer": "إخلاء المسؤولية",
      "Editorial policy": "السياسة التحريرية",
      "Free, browser-based tools for text, files, data and everyday calculations. No accounts and no uploads.": "أدوات مجانية تعمل في المتصفح للنصوص والملفات والبيانات والحسابات اليومية، دون حسابات أو رفع للملفات.",
      "100% client-side": "تعمل بالكامل على جهازك",
      "Free to use. Not affiliated with Google.": "مجانية الاستخدام. ولسنا تابعين لشركة Google.",
      "Built with plain HTML, CSS and JavaScript.": "مبنيّة باستخدام HTML وCSS وJavaScript.",
      "Files you open are read by your browser and processed on this device. They are not uploaded to Quicktoolls or to any third party. Closing the tab discards them.": "يقرأ متصفحك الملفات التي تفتحها ويعالجها على هذا الجهاز. لا تُرفع الملفات إلى Quicktoolls أو إلى أي جهة خارجية. عند إغلاق علامة التبويب تُزال الملفات من ذاكرة المعالجة.",
      "What you type or paste is processed in memory in this tab. It is not sent to a server, and nothing is saved after you close the page unless the tool says otherwise.": "تتم معالجة ما تكتبه أو تلصقه في ذاكرة علامة التبويب الحالية. لا يُرسل إلى أي خادم، ولا يُحفظ بعد إغلاق الصفحة إلا إذا أوضحت الأداة خلاف ذلك.",
      "¿Se envían mis datos a un servidor?": "هل تُرسل بياناتي إلى خادم؟",
      "El procesamiento de esta herramienta se realiza en tu navegador. El contenido que introduces no se carga en los servidores de Quicktoolls.": "تتم معالجة البيانات في متصفحك. ولا يُرفع المحتوى الذي تدخله إلى خوادم Quicktoolls.",
      "Are my PDFs uploaded?": "هل تُرفع ملفات PDF الخاصة بي؟",
      "No. The PDF engine is bundled with the site and runs in your browser.": "لا. محرك PDF مضمّن في الموقع ويعمل داخل متصفحك.",
      "Can I reorder pages?": "هل يمكنني إعادة ترتيب الصفحات؟",
      "This tool keeps the order you list. To rearrange pages, extract them in the order you want or merge the parts afterwards.": "تحافظ الأداة على الترتيب الذي تحدده. لإعادة ترتيب الصفحات، استخرجها بالترتيب المطلوب أو ادمج الأجزاء بعد ذلك."
    });
  }

  if (locale === "es") {
    Object.assign(map, {
      "Home": "Inicio",
      "Categories": "Categorías",
      "All categories": "Todas las categorías",
      "Popular tools": "Herramientas populares",
      "Quick links to useful free online tools.": "Accesos rápidos a herramientas online gratuitas y útiles.",
      "Free online tools for everyday tasks": "Herramientas online gratuitas para las tareas diarias",
      "Find the right tool, learn what it does and move between related tasks.": "Encuentra la herramienta adecuada, descubre cómo funciona y continúa con tareas relacionadas.",
      "Quicktoolls brings together free online tools for text editing, developer utilities, calculators, unit conversion, date and time, image editing, PDF tasks and data conversion. Each tool has its own page with practical instructions, clear limitations and links to related tools. Processing takes place in your browser for supported tasks, so your files are not uploaded to Quicktoolls.": "Quicktoolls reúne herramientas online gratuitas para editar texto, tareas de desarrollo, cálculos, conversión de unidades, fechas y horas, edición de imágenes, tareas PDF y conversión de datos. Cada herramienta tiene su propia página con instrucciones prácticas, limitaciones claras y enlaces a herramientas relacionadas. Las tareas compatibles se procesan en tu navegador, por lo que tus archivos no se suben a Quicktoolls.",
      "Explore the": "Explora",
      "all tool categories": "todas las categorías de herramientas",
      "Site": "Sitio",
      "Terms of use": "Términos de uso",
      "Cookie policy": "Política de cookies",
      "Accessibility": "Accesibilidad",
      "Disclaimer": "Aviso legal",
      "Editorial policy": "Política editorial",
      "Free, browser-based tools for text, files, data and everyday calculations. No accounts and no uploads.": "Herramientas gratuitas en el navegador para texto, archivos, datos y cálculos diarios. Sin cuentas ni cargas.",
      "100% client-side": "100 % en tu dispositivo",
      "Free to use. Not affiliated with Google.": "Uso gratuito. No estamos afiliados a Google.",
      "Built with plain HTML, CSS and JavaScript.": "Creado con HTML, CSS y JavaScript.",
      "Files you open are read by your browser and processed on this device. They are not uploaded to Quicktoolls or to any third party. Closing the tab discards them.": "Tu navegador lee los archivos que abres y los procesa en este dispositivo. No se suben a Quicktoolls ni a terceros. Al cerrar la pestaña, se descartan.",
      "What you type or paste is processed in memory in this tab. It is not sent to a server, and nothing is saved after you close the page unless the tool says otherwise.": "Lo que escribes o pegas se procesa en la memoria de esta pestaña. No se envía a un servidor y no se guarda al cerrar la página, salvo que la herramienta indique lo contrario.",
      "Terms of use": "Términos de uso",
      "¿Se envían mis datos a un servidor?": "¿Se envían mis datos a un servidor?",
      "El procesamiento de esta herramienta se realiza en tu navegador. El contenido que introduces no se carga en los servidores de Quicktoolls.": "El procesamiento se realiza en tu navegador. El contenido que introduces no se sube a los servidores de Quicktoolls."
    });
  }

  return map;
}

function fitMetaTitle(value, locale) {
  let title = String(value || "").replace(/\\s+/g, " ").trim();
  const suffix = locale === "ar" ? " | Quicktoolls" : " | Quicktoolls";
  if (title.length > 60) {
    const tail = suffix;
    title = title.slice(0, 60 - tail.length - 1).trim().replace(/[|·,:;\\-]+$/, "") + tail;
  }
  while (title.length < 55) title += locale === "ar" ? " · أداة مجانية" : locale === "es" ? " · gratis" : " · Free";
  return title.slice(0, 60);
}
function fitMetaDescription(value, locale) {
  let description = String(value || "").replace(/\\s+/g, " ").trim();
  const additions = locale === "ar"
    ? " تعمل مباشرة على جهازك دون تسجيل."
    : locale === "es"
      ? " Funciona directamente en tu dispositivo, sin registro."
      : " Works directly on your device, with no sign-up.";
  while (description.length < 145) description += additions;
  if (description.length > 155) {
    const cut = description.slice(0, 154);
    const space = cut.lastIndexOf(" ");
    description = (space > 125 ? cut.slice(0, space) : cut).replace(/[,;:.\\-]+$/, "") + ".";
  }
  return description.slice(0, 155);
}

function seoMetaTitle(name, locale, toolId) {
  if (locale === "ar") return String(name) + " | مجاني | Quicktoolls";
  if (locale === "es") return String(name) + " | Gratis | Quicktoolls";
  if (toolId === "pdf-organize-pages") {
    if (locale === "ar") return "تنظيم صفحات PDF أونلاين مجانًا مع المعاينة | Quicktoolls";
    if (locale === "es") return "Organizar páginas PDF online gratis y privado | Quicktoolls";
  }
  if (toolId === "sign-pdf") {
    if (locale === "ar") return "التوقيع على PDF أونلاين مجانًا وإضافة توقيع | Quicktoolls";
    if (locale === "es") return "Firmar PDF online gratis con firma manuscrita | Quicktoolls";
  }
  if (toolId === "heic-to-jpg") {
    if (locale === "ar") return "تحويل HEIC إلى JPG أونلاين مجانًا للآيفون | Quicktoolls";
    if (locale === "es") return "Convertir HEIC a JPG online gratis y privado | Quicktoolls";
  }
  if (toolId === "ocr-pdf") {
    if (locale === "ar") return "استخراج النص من PDF المصور OCR أونلاين مجانًا | Quicktoolls";
    if (locale === "es") return "OCR PDF online gratis: extraer texto del PDF | Quicktoolls";
  }
  if (toolId === "pdf-to-jpg") {
    if (locale === "ar") return "تحويل PDF إلى JPG أونلاين مجانًا أداة خاصة | Quicktoolls";
    if (locale === "es") return "Convertir PDF a JPG online gratis y privado | Quicktoolls";
  }
  if (toolId === "compress-pdf-to-100kb") {
    if (locale === "ar") return "ضغط PDF إلى 100KB أداة مجانية وخاصة أونلاين | Quicktoolls";
    if (locale === "es") return "Comprimir PDF a 100KB online gratis y privado | Quicktoolls";
  }
  if (toolId === "compress-pdf-to-200kb") {
    if (locale === "ar") return "ضغط PDF إلى 200KB أداة مجانية وخاصة أونلاين | Quicktoolls";
    if (locale === "es") return "Comprimir PDF a 200KB online gratis y privado | Quicktoolls";
  }
  if (toolId === "compress-image-to-50kb") {
    if (locale === "ar") return "ضغط صورة إلى 50KB أداة مجانية وخاصة أونلاين | Quicktoolls";
    if (locale === "es") return "Comprimir imagen a 50KB gratis online | Quicktoolls Tool";
  }
  if (toolId === "qr-code-generator") {
    if (locale === "ar") return "مولّد رموز QR وباركود مجاني للروابط وWi-Fi | Quicktoolls";
    if (locale === "es") return "Generador de códigos QR gratis: Wi-Fi y URL | Quicktoolls";
  }
  const suffix = locale === "ar" ? " | مجاني وخاص | Quicktoolls" : locale === "es" ? " | Gratis y privado | Quicktoolls" : " | Free & Private | Quicktoolls";
  let title = String(name) + suffix;
  if (title.length < 55) title = String(name) + (locale === "ar" ? " أداة مجانية" : locale === "es" ? " herramienta gratis" : " Online Tool") + suffix;
  if (title.length > 60) { const shortSuffix = locale === "ar" ? " | مجاني | Quicktoolls" : locale === "es" ? " | Gratis | Quicktoolls" : " | Free | Quicktoolls"; title = String(name).slice(0, Math.max(12, 60 - shortSuffix.length - 1)).trim() + "…" + shortSuffix; }
  while (title.length < 55) title += locale === "ar" ? " · سريع" : locale === "es" ? " · rápido" : " · Fast";
  return title.slice(0, 60);
}
function seoMetaDescription(description, locale, toolId) {
  if (toolId === "pdf-organize-pages") {
    if (locale === "ar") return "رتّب صفحات ملفات PDF أو دوّرها أو كررها أو احذفها، ثم نزّل نسخة جديدة. معاينة مباشرة ومعالجة مجانية داخل المتصفح دون رفع الملف.";
    if (locale === "es") return "Reordena, gira, duplica o elimina páginas PDF y guarda una nueva copia en tu navegador. Gratis, privado y sin subir documentos.";
  }
  if (toolId === "sign-pdf") {
    if (locale === "ar") return "ارسم توقيعك وأضفه إلى صفحة في ملف PDF. نزّل نسخة موقعة مجانًا، مع معالجة المستند داخل المتصفح دون رفعه.";
    if (locale === "es") return "Dibuja una firma y añádela a una página del PDF. Descarga una copia firmada gratis; el documento se procesa en tu navegador.";
  }
  if (toolId === "heic-to-jpg") {
    if (locale === "ar") return "حوّل صور HEIC وHEIF من الآيفون إلى JPG. اختر جودة الصورة ونزّلها مجانًا، مع معالجة محلية دون رفع الصور.";
    if (locale === "es") return "Convierte fotos HEIC y HEIF del iPhone a JPG. Ajusta la calidad y descarga tus imágenes gratis, sin subir los archivos.";
  }
  if (toolId === "ocr-pdf") {
    if (locale === "ar") return "استخرج النص من ملفات PDF المصورة باستخدام OCR. تعرّف على العربية والإنجليزية والإسبانية ونزّل النص دون رفع الملف.";
    if (locale === "es") return "Extrae texto de PDF escaneados con OCR en inglés, árabe o español. Descarga texto editable gratis, sin subir documentos.";
  }
  if (toolId === "pdf-to-jpg") {
    if (locale === "ar") return "حوّل صفحات PDF إلى صور JPG مجانًا. عاين الصفحات ونزّل الصور في ملف ZIP واحد. تتم المعالجة داخل متصفحك دون رفع الملفات أو إنشاء حساب، مباشرة على جهازك.";
    if (locale === "es") return "Convierte páginas PDF en imágenes JPG y descárgalas en un ZIP. Gratis y privado, sin subir archivos ni crear una cuenta. Todo se procesa en tu navegador.";
  }
  if (toolId === "compress-pdf-to-100kb") {
    if (locale === "ar") return "اضغط PDF إلى 100 كيلوبايت لتلبية حدود الرفع. تتم المعالجة داخل المتصفح دون رفع الملف. قد يتحول النص إلى صور ولا يبقى قابلًا للبحث أو النسخ. مجانًا.";
    if (locale === "es") return "Comprime PDF a 100 KB para límites de carga. Se procesa en tu navegador sin subir archivos. El texto se convierte en imagen y deja de ser seleccionable.";
  }
  if (toolId === "compress-pdf-to-200kb") {
    if (locale === "ar") return "اضغط PDF إلى 200 كيلوبايت لتلبية حدود الرفع. تتم المعالجة داخل المتصفح دون رفع الملف. قد يتحول النص إلى صور ولا يبقى قابلًا للبحث أو النسخ. مجانًا.";
    if (locale === "es") return "Comprime PDF a 200 KB para formularios. Se procesa en tu navegador sin subir archivos. El texto se convierte en imagen y deja de ser seleccionable.";
  }
  if (toolId === "compress-image-to-50kb") {
    if (locale === "ar") return "اضغط صورة إلى 50 كيلوبايت للنماذج والمواقع. عدّل الأبعاد وجودة JPG داخل متصفحك دون رفع الصورة. مجاني وخاص، ولا تحتاج إلى إنشاء حساب أو تثبيت برنامج.";
    if (locale === "es") return "Comprime imágenes a 50 KB para formularios y sitios web. Ajusta el tamaño y la calidad JPG en tu navegador. Gratis, privado y sin subir archivos.";
  }
  if (toolId === "qr-code-generator") {
    if (locale === "ar") return "أنشئ رمز QR أو باركود مجانًا للروابط وشبكة Wi-Fi والنصوص والبريد والهاتف وجهات الاتصال. خصّص الألوان ونزّل PNG أو SVG بسرعة دون تسجيل أو رفع بيانات.";
    if (locale === "es") return "Crea códigos QR gratis para enlaces, Wi-Fi, texto, email y contactos. Personaliza colores y descarga PNG o SVG al instante. Gratis y sin registro.";
  }
  const tail = locale === "ar" ? " أداة مجانية وسريعة وخاصة في المتصفح، دون رفع ملفات أو حساب أو تثبيت. استخدمها على الهاتف أو الكمبيوتر." : locale === "es" ? " Gratis, rápida y privada en tu navegador, sin subir archivos, crear una cuenta ni instalar nada. Úsala en móvil o PC." : " Free, fast and private in your browser. No uploads, account or installation. Use it on mobile or desktop with Quicktoolls.";
  let value = String(description || "").replace(/[.。]+$/, "") + "." + tail;
  if (value.length > 155) { const cut = value.slice(0, 155); const space = cut.lastIndexOf(" "); value = (space > 125 ? cut.slice(0, space) : cut).replace(/[,;:.—-]$/, "") + "."; }
  while (value.length < 145) value += locale === "ar" ? " سهلة وسريعة." : locale === "es" ? " Fácil y rápida." : " Fast and simple.";
  return value.slice(0, 155);
}
function localizedSeoParagraph(locale, name, description, editorial) {
  const who = editorial.who || ""; const example = editorial.ex || ""; const limits = editorial.lim || "";
  let value;
  if (locale === "ar") {
    value = "تساعدك أداة " + name + " على " + description + ". هذه أداة مجانية عبر الإنترنت لإنجاز المهمة مباشرة من المتصفح دون تثبيت برنامج أو إنشاء حساب. " + who + " مثال عملي: " + example + " ومن المهم الانتباه إلى القيود التالية: " + limits + " تتم معالجة المدخلات داخل المتصفح ولا تُرفع إلى خوادم Quicktoolls. تعمل الصفحة على المتصفحات الحديثة في الكمبيوتر والهاتف والجهاز اللوحي، وقد تختلف السرعة بحسب إمكانيات الجهاز وحجم البيانات. راجع النتيجة قبل استخدامها في عمل مهم، واحتفظ بنسخة أصلية من الملفات عند الحاجة. يمكنك متابعة خطوات العمل باستخدام الأدوات ذات الصلة المقترحة أسفل الصفحة.";
  } else if (locale === "es") {
    value = "La herramienta " + name + " te permite " + description + ". Es una herramienta online gratuita para realizar esta tarea directamente en el navegador, sin instalar programas ni crear una cuenta. " + who + " Ejemplo práctico: " + example + " Ten en cuenta estas limitaciones: " + limits + " Los datos se procesan en el navegador y no se suben a los servidores de Quicktoolls. La página funciona en navegadores modernos de escritorio, tabletas y móviles; la velocidad puede variar según el dispositivo y el tamaño de los datos. Revisa el resultado antes de utilizarlo en tareas importantes y conserva una copia original de los archivos cuando sea necesario. Puedes continuar el flujo de trabajo con las herramientas relacionadas que aparecen abajo.";
  } else {
    value = "Use " + name + " to " + description + ". This free online tool performs the task in your browser without a separate installation or a Quicktoolls account. " + who + " For example, " + example + " Keep these limitations in mind: " + limits + " Your input is processed in the browser and is not uploaded to Quicktoolls. The page works in modern desktop, tablet and mobile browsers; speed may vary with device capabilities and data size. Review the result before using it for important work, and keep an original copy of files when needed. Continue your workflow with the related tools listed below.";
  }
  if (value.trim().split(/\s+/).filter(Boolean).length < 100) value += locale === "ar" ? " يمكنك تعديل المدخلات وإعادة المحاولة للوصول إلى النتيجة المطلوبة، كما تساعدك التعليمات والملاحظات التقنية على اختيار الإعدادات المناسبة." : locale === "es" ? " Puedes cambiar los datos y repetir el proceso; las instrucciones y notas te ayudan a elegir las opciones adecuadas." : " You can adjust the input and repeat the process; the instructions and notes help you choose suitable settings.";
  return value.trim().split(/\s+/).slice(0, 145).join(" ");
}
function clampText(value, max) {
  const text = String(value || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.55 ? cut.slice(0, space) : cut).replace(/[,;:.\-–—]$/, "") + "…";
}

function renderSpanishPage(html) {
  const email = String(cfg.contactEmail || "").trim();
  const operator = String(cfg.operatorName || "").trim();
  const mail = email ? '<a href="mailto:' + esc(email) + '">' + esc(email) + "</a>" : "";
  const contactBlock = email
    ? "Para consultas, informar de un problema o sugerir una herramienta, escríbenos a " + mail + "."
    : "Los datos de contacto se publicarán en esta página cuando estén disponibles.";
  return String(html)
    .split("{{OPERATOR}}").join(operator ? esc(operator) : "el responsable de este sitio web")
    .split("{{EMAIL_REF}}").join(email ? mail : "los datos de contacto de esta página")
    .split("{{CONTACT_BLOCK}}").join(contactBlock);
}

function renderArabicPage(html) {
  const email = String(cfg.contactEmail || "").trim();
  const operator = String(cfg.operatorName || "").trim();
  const address = String(cfg.address || "").trim();
  const mail = email ? '<a href="mailto:' + esc(email) + '">' + esc(email) + "</a>" : "";
  const contactBlock = email
    ? "للاستفسارات أو الإبلاغ عن مشكلة أو اقتراح أداة، راسلنا عبر " + mail + "." + (address ? " العنوان البريدي: " + esc(address) + "." : "")
    : "لم نضف عنوان تواصل بعد، وسنحدّث هذه الصفحة عند توفره.";
  return String(html)
    .split("{{OPERATOR}}").join(operator ? esc(operator) : "the owner of this website")
    .split("{{EMAIL_REF}}").join(email ? mail : "the contact details on this page")
    .split("{{CONTACT_BLOCK}}").join(contactBlock);
}

const categoryGuideTranslations = {
  ar: {
    text: ["استخدم هذه الأدوات لعدّ الكلمات والحروف، وتنظيف النصوص، وتنسيقها ومقارنة المسودات قبل النشر.", "اختر الأداة بحسب المهمة: قياس طول النص أو تعديل حالة الأحرف أو مقارنة نسختين أو إزالة التنسيق غير المرغوب.", "راجع النص الناتج بعد التحويل، واحتفظ بنسخة من المسودة الأصلية عند إجراء تعديلات كبيرة."],
    dev: ["أنجز مهام التطوير المتكررة مثل تنسيق البيانات والتحقق منها وفحص الترميز والروابط.", "تساعدك الأدوات على تنسيق JSON والتحقق منه، واستخدام Base64 والتجزئة والتعبيرات النمطية وفحص مكونات URL.", "لا تلصق كلمات المرور أو مفاتيح API أو بيانات الإنتاج السرية في أي أداة عبر الإنترنت."],
    calc: ["استخدم الحاسبات للحصول على نتائج واضحة في النسب المئوية والأسعار والمسائل الرقمية اليومية.", "احسب الخصومات والنسب وقارن الأسعار واستكشف الدفعات والقيم الإحصائية بإدخال مباشر.", "تأكد من الوحدات والمدخلات، وتعامل مع النتائج المالية كتقديرات أولية لا كبديل للتحقق المستقل."],
    conv: ["حوّل القياسات الشائعة للدراسة والعمل والسفر والاستخدام اليومي دون الحاجة إلى حفظ المعادلات.", "انتقل بين وحدات الطول والكتلة والحرارة والبيانات وغيرها من الوحدات التي تدعمها الأدوات.", "تحقق من وحدة المصدر ووحدة الهدف قبل التحويل، خصوصًا عند تشابه الاختصارات."],
    time: ["سهّل حسابات التقويم والتوقيت عند التخطيط للمواعيد والسفر ومتابعة الفترات الزمنية.", "احسب العمر والفواصل بين التواريخ والمناطق الزمنية وأيام العمل والوقت المتبقي للمناسبات.", "راجع المنطقة الزمنية والتاريخ المحدد وأيام العطلات قبل الاعتماد على النتيجة في موعد مهم."],
    design: ["أنشئ قيم ألوان مناسبة وافحصها لمواقع الويب والواجهات والمشروعات البصرية.", "حوّل صيغ الألوان وأنشئ لوحات متناسقة وتدرجات لونية وقيم ظلال CSS.", "اختبر تباين الألوان على الخلفية الفعلية لضمان وضوح النص والعناصر."],
    image: ["جهّز الصور على جهازك لمشاركتها أو رفعها إلى المواقع والنماذج دون الحاجة إلى برنامج تحرير منفصل.", "غيّر الأبعاد واقصص الصور واضغطها وحوّل صور HEIC وHEIF إلى JPG قبل استخدامها في المواقع أو المستندات.", "احتفظ بنسخة أصلية، ثم افحص أبعاد الصورة وجودتها بعد التصدير."],
    pdf: ["أنجز مهام PDF مباشرة من المتصفح لتنظيم المستندات وتوقيعها وتجهيزها للإرسال أو الرفع.", "نظّم الصفحات واحذفها أو دوّرها، وأضف توقيعًا مرسومًا، واستخرج النص من المستندات الممسوحة باستخدام OCR، واضغط الملفات وحوّل الصفحات إلى JPG.", "التوقيع هنا صورة مرسومة وليس توقيعًا رقميًا موثقًا، كما أن OCR قد يخطئ في قراءة المسح الرديء؛ احتفظ بالأصل وراجع النتائج."],
    data: ["تعامل مع البيانات الجدولية والمنظمة بأدوات بسيطة لعرض الصيغ الشائعة وتحويلها.", "استعرض ملفات CSV وحوّل السجلات بين CSV وJSON لاستخدامها في الجداول والبرامج.", "تحقق من الفواصل والعناوين والترميز وأنواع البيانات قبل استيراد الملف في نظام آخر."],
    life: ["أدوات صغيرة لمهام يومية سريعة لا تتطلب تثبيت تطبيق أو إنشاء حساب.", "أنشئ كلمات مرور ورموز QR واختيارات عشوائية واستخدم ميزات النطق التي يدعمها المتصفح.", "احفظ كلمات المرور في مكان آمن، وافحص وجهة رمز QR قبل فتحها، وراجع أذونات المتصفح."],
    productivity: ["أدوات خفيفة تساعدك على تنظيم المهام القصيرة وبناء روتين يومي أكثر وضوحًا.", "استخدم المؤقتات وقوائم المهام لتقسيم العمل ومتابعة الجلسات وتذكّر الخطوات البسيطة.", "اختر فترات واقعية وخذ استراحات مناسبة، واحتفظ بنسخة من تفاصيل المهام المهمة."]
  },
  es: {
    text: ["Trabaja con palabras sin cambiar de aplicación: mide, limpia, transforma y compara textos para escribir y publicar.", "Cuenta palabras y caracteres, cambia mayúsculas, compara borradores y prepara el contenido antes de compartirlo.", "Elige la herramienta según la tarea y revisa el resultado antes de publicar o reutilizar el texto."],
    dev: ["Utilidades prácticas para tareas habituales de desarrollo, desde datos estructurados hasta codificación y análisis de URL.", "Formatea y valida JSON, codifica Base64, calcula hashes, prueba expresiones regulares y examina componentes de URL.", "No introduzcas contraseñas, claves API ni datos privados de producción en herramientas en línea."],
    calc: ["Calculadoras claras para porcentajes, precios y comprobaciones numéricas de uso cotidiano.", "Calcula descuentos y porcentajes, compara precios y consulta estimaciones de pagos o estadísticas.", "Introduce valores y unidades correctos; verifica por separado cualquier decisión financiera importante."],
    conv: ["Convierte medidas habituales con resultados rápidos para estudiar, trabajar, viajar y resolver tareas diarias.", "Cambia entre unidades de longitud, masa, temperatura, datos y otras magnitudes disponibles.", "Comprueba las unidades de origen y destino, especialmente cuando las abreviaturas se parecen."],
    time: ["Simplifica los cálculos de calendario y hora para planificar citas, viajes y diferencias temporales.", "Calcula edades, intervalos entre fechas, zonas horarias, días laborables y cuentas atrás.", "Revisa la zona horaria, la fecha y los días festivos antes de usar el resultado para un plazo."],
    design: ["Crea y comprueba valores de color útiles para sitios web, interfaces y proyectos visuales.", "Convierte formatos de color, crea paletas, previsualiza degradados y genera sombras CSS.", "Comprueba el contraste sobre el fondo real donde aparecerá el diseño."],
    image: ["Prepara imágenes en tu dispositivo para compartirlas o subirlas a sitios y formularios sin instalar otro editor.", "Cambia el tamaño, recorta, comprime y convierte fotos HEIC y HEIF a JPG antes de usarlas en sitios o documentos.", "Conserva una copia original y revisa las dimensiones y la calidad después de exportar."],
    pdf: ["Realiza tareas PDF desde el navegador para organizar, firmar y preparar documentos antes de compartirlos o subirlos.", "Reordena o elimina páginas, añade una firma dibujada, extrae texto con OCR de documentos escaneados, comprime PDF y convierte páginas a JPG.", "La firma es una imagen y no una firma digital certificada; el OCR puede cometer errores en escaneos deficientes. Conserva el original y revisa el resultado."],
    data: ["Trabaja con datos tabulares y estructurados mediante herramientas sencillas para visualizar y convertir formatos.", "Consulta archivos CSV y convierte registros entre CSV y JSON para hojas de cálculo y flujos de datos.", "Comprueba separadores, encabezados, codificación y tipos de datos antes de importar el archivo."],
    life: ["Pequeñas utilidades para tareas cotidianas que no requieren instalar una aplicación ni crear una cuenta.", "Genera contraseñas y códigos QR, realiza elecciones aleatorias y utiliza la voz del navegador.", "Guarda las contraseñas de forma segura, verifica los destinos QR y revisa los permisos del navegador."],
    productivity: ["Herramientas ligeras para organizar tareas breves y estructurar mejor las rutinas diarias.", "Usa temporizadores y listas para dividir el trabajo, seguir sesiones y recordar acciones sencillas.", "Elige bloques de tiempo realistas, haz pausas y conserva aparte los detalles importantes."]
  }
};

function localize(html, locale, rel) {
  const l = QT_LOCALES[locale];
  const depthRoot = relativeHome(rel);
  const canonical = urlFor(locale, rel);
  const alternates =
    QT_SEO_LOCALE_ORDER.map(code =>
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
      /<meta name="robots" content="[^"]*">/,
      '<meta name="robots" content="' + (rel !== "404.html" && QT_SEO_LOCALE_ORDER.includes(locale) ? "index,follow,max-image-preview:large,max-snippet:-1" : "noindex,follow") + '">'
    )
    .replace(
      /<link rel="canonical" href="[^"]*">/,
      '<link rel="canonical" href="' + esc(canonical) + '">' + "\n" + alternates
    )
    .replace(
      /<meta property="og:url" content="[^"]*">/,
      '<meta property="og:url" content="' + esc(canonical) + '">'
    );

  /* Translate the all-categories directory introduction. */
  if (rel === "categories/index.html" && locale === "ar") {
    out = out.replace(
      /<header class="page-head"><h1>All categories<\/h1><p class="lede">[\s\S]*?<\/p><\/header>/,
      '<header class="page-head"><h1>جميع التصنيفات</h1><p class="lede">' +
        esc(new Intl.NumberFormat("ar").format(sourceTools.length)) +
        ' أداة، منظّمة حسب المهمة التي تؤديها. جميع الأدوات مجانية وتعمل مباشرة في متصفحك.</p></header>'
    );
  }

  /* Apply page-specific editorial text before shared phrase replacements. */
  const editorialRoute = /^tools\/([^/]+)\/index\.html$/.exec(rel);
  const toolRoute = editorialRoute;
  if (editorialRoute) {
    const id = editorialRoute[1];
    const source = (sourceRegistry.content || {})[id];
    const target = ((CONTENT_TRANSLATIONS[locale] || {})[id]) || null;
    if (source && target) {
      const exactPairs = [];
      const sourceSteps = String(source.how || "").split("|");
      const targetSteps = Array.isArray(target.how) ? target.how : [];
      if (sourceSteps.length === targetSteps.length) {
        sourceSteps.forEach((from, index) => exactPairs.push([from, targetSteps[index]]));
      }
      ["who", "ex", "lim"].forEach(key => {
        if (source[key] && target[key]) exactPairs.push([source[key], target[key]]);
      });
      const sourceFaq = Array.isArray(source.faq) ? source.faq : [];
      const targetFaq = Array.isArray(target.faq) ? target.faq : [];
      if (sourceFaq.length === targetFaq.length) {
        sourceFaq.forEach((pair, index) => {
          if (Array.isArray(pair) && Array.isArray(targetFaq[index])) {
            exactPairs.push([pair[0], targetFaq[index][0]]);
            exactPairs.push([pair[1], targetFaq[index][1]]);
          }
        });
      }
      exactPairs.sort((a, b) => String(b[0]).length - String(a[0]).length);
      for (const [from, to] of exactPairs) {
        if (!from || to == null) continue;
        out = out.split(esc(String(from))).join(esc(String(to)));
        out = out.split(String(from)).join(String(to));
      }
    }
  }

  const ldBlocks = [];
  out = out.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, block => {
    const token = "__QT_LD_BLOCK_" + ldBlocks.length + "__";
    ldBlocks.push(block);
    return token;
  });
  const replacements = phraseMap(locale);
  const sortedEntries = Object.entries(replacements).sort((a, b) => b[0].length - a[0].length);
  for (const [from, to] of sortedEntries) out = out.split(from).join(to);
  out = out.replace(/__QT_LD_BLOCK_(\d+)__/g, (_, index) => ldBlocks[Number(index)] || "");

  /* Localize the human-readable update date in tool-page metadata. */
  if (locale === "ar" || locale === "es") {
    const months = locale === "ar"
      ? ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"]
      : ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
    const monthNames = "January|February|March|April|May|June|July|August|September|October|November|December";
    const monthIndex = Object.fromEntries(monthNames.split("|").map((name, index) => [name, index]));
    out = out.replace(/\b(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})\b/g,
      function (_match, day, month, year) {
        return locale === "ar" ? day + " " + months[monthIndex[month]] + " " + year : day + " de " + months[monthIndex[month]] + " de " + year;
      });
  }

  /* Localize category guide copy and keep metadata concise after translation. */
  const categoryRoute = /^categories\/([^/]+)\/index\.html$/.exec(rel);
  if (categoryRoute) {
    const key = categoryRoute[1];
    const category = (l.categories || {})[key];
    const guide = (categoryGuideTranslations[locale] || {})[key];
    if (category) {
      if (locale === "ar") {
        const countMatch = /<span class="badge">([0-9]+) tools?<\/span>/.exec(out);
        const count = countMatch ? Number(countMatch[1]) : 0;
        const countText = new Intl.NumberFormat("ar").format(count) + (count === 1 ? " أداة" : " أدوات");
        const header = '<header class="page-head"><span class="badge">' + countText + '</span><h1>' + esc(category.name) + '</h1><p class="lede">' + esc(category.blurb || "") + '</p></header>';
        out = out.replace(/<header class="page-head">[\s\S]*?<\/header>/, header);
        out = out.replace(/<h2>Other categories<\/h2>/, "<h2>تصنيفات أخرى</h2>")
          .replace(/<p>Jump to another group of tools\.<\/p>/, "<p>انتقل إلى مجموعة أخرى من الأدوات.</p>");
      }
      if (guide) {
        const guideHtml = '<section class="category-guide" data-category-guide="' + key + '"><p class="guide-intro">' + esc(category.blurb || "") + '</p><h2>' +
          (locale === "ar" ? "مهام شائعة" : "Tareas habituales") + '</h2><p class="guide-use">' + esc(guide[0]) + '</p><h2>' +
          (locale === "ar" ? "كيف تختار الأداة المناسبة؟" : "Cómo elegir la herramienta adecuada") + '</h2><p class="guide-tip">' + esc(guide[1]) + '</p><p class="guide-note">' + esc(guide[2]) + '</p></section>';
        out = out.replace(/<section class="category-guide" data-category-guide="[^"]+">[\s\S]*?<\/section>/, guideHtml);
      }
      const title = category.name + (locale === "en" ? " — Free Online Tools | Quicktoolls" : locale === "ar" ? " — أدوات مجانية عبر الإنترنت | Quicktoolls" : " — Herramientas online gratis | Quicktoolls");
      const description = clampText(category.blurb || "", 158);
      out = out
        .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>")
        .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(description) + '">')
        .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">')
        .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(description) + '">')
        .replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(title) + '">')
        .replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(description) + '">');
    }
  }

  /* Set localized, length-checked SEO metadata and long-form page copy. */
  let localizedTool = null;
  if (toolRoute) {
    const sourceTool = sourceTools.find(item => item.id === toolRoute[1]);
    const catalog = (TOOL_TRANSLATIONS[locale] || {}).tools || {};
    localizedTool = sourceTool && catalog[sourceTool.id];
    if (localizedTool) {
      const title = fitMetaTitle(seoMetaTitle(localizedTool[0], locale, toolRoute[1]), locale);
      const description = fitMetaDescription(seoMetaDescription(localizedTool[1], locale, toolRoute[1]), locale);
      const editorial = ((CONTENT_TRANSLATIONS[locale] || {})[toolRoute[1]]) || {};
      const seoIntro = localizedSeoParagraph(locale, localizedTool[0], localizedTool[1], editorial);
      out = out
        .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>")
        .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(description) + '">')
        .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">')
        .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(description) + '">')
        .replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(title) + '">')
        .replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(description) + '">')
        .replace(/(<p class="lede">)[\s\S]*?(<\/p>)/, "$1" + esc(description) + "$2")
        .replace(/<p data-seo-intro>[\s\S]*?<\/p>/, '<p data-seo-intro>' + esc(seoIntro) + '</p>');
      out = out.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (whole, raw) => {
        try {
          const data = JSON.parse(raw);
          const visit = node => {
            if (!node || typeof node !== "object") return;
            if (node["@type"] === "WebApplication") {
              node.name = localizedTool[0];
              node.description = description;
              node.inLanguage = locale;
            }
            Object.keys(node).forEach(key => {
              if (Array.isArray(node[key])) node[key].forEach(visit);
              else if (node[key] && typeof node[key] === "object") visit(node[key]);
            });
          };
          visit(data);
          return '<script type="application/ld+json">' + JSON.stringify(data) + '</script>';
        } catch (_) { return whole; }
      });
    }
  }
  /* English is served from the root URL, not from a duplicate /en/ tree. */
  if (rel === "index.html") {
    const title = l.homeTitle + " | Quicktoolls";
    out = out
      .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>")
      .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(l.homeDesc) + '">')
      .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">')
      .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(l.homeDesc) + '">')
      .replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(title) + '">')
      .replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(l.homeDesc) + '">');
  }

  /* Use the original Arabic static-page copy on the dedicated /ar/ routes. */
  const staticRoute = /^pages\/([^/]+)\/index\.html$/.exec(rel);
  if ((locale === "ar" || locale === "es") && staticRoute) {
    const entry = locale === "ar"
      ? (sourceRegistry.pages && sourceRegistry.pages[staticRoute[1]])
      : (sourceRegistry.pagesEs && sourceRegistry.pagesEs[staticRoute[1]]);
    if (Array.isArray(entry) && entry.length >= 2) {
      const title = String(entry[0]) + " | Quicktoolls";
      const body = locale === "ar" ? renderArabicPage(entry[1]) : renderSpanishPage(entry[1]);
      const description = clampText(body, 158);
      out = out
        .replace(/<title>[\s\S]*?<\/title>/, "<title>" + esc(title) + "</title>")
        .replace(/<h1>[\s\S]*?<\/h1>/, "<h1>" + esc(entry[0]) + "</h1>")
        .replace(/<article class="prose">[\s\S]*?<\/article>/, '<article class="prose">' + body + "</article>")
        .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(description) + '">')
        .replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(title) + '">')
        .replace(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(description) + '">')
        .replace(/<meta name="twitter:title" content="[^"]*">/, '<meta name="twitter:title" content="' + esc(title) + '">')
        .replace(/<meta name="twitter:description" content="[^"]*">/, '<meta name="twitter:description" content="' + esc(description) + '">');
    }
  }

  /* Match structured-data language, URL and localized tool content to the HTML. */
  const editorialForSchema = toolRoute && ((CONTENT_TRANSLATIONS[locale] || {})[toolRoute[1]]);
  out = out.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, function (whole, raw) {
    try {
      const data = JSON.parse(raw);
      const nodes = Array.isArray(data) ? data : [data];
      nodes.forEach(function (node) {
        if (!node || typeof node !== "object") return;
        if (node.inLanguage || (toolRoute && node["@type"] === "WebApplication")) node.inLanguage = locale;
        if (categoryRoute && node["@type"] === "CollectionPage") {
          const key = categoryRoute[1];
          const category = (QT_LOCALES[locale].categories || {})[key];
          const guide = (categoryGuideTranslations[locale] || {})[key];
          if (category && guide) {
            node.name = category.name;
            node.description = category.blurb || guide[0];
            node.url = urlFor(locale, rel);
            if (node.mainEntity && Array.isArray(node.mainEntity.itemListElement)) {
              node.mainEntity.itemListElement.forEach(function (item) {
                if (!item || !item.identifier) return;
                item.url = urlFor(locale, "tools/" + item.identifier + "/index.html");
              });
            }
          }
        }
        if (node["@type"] === "WebSite" && rel === "index.html") {
          node.description = l.homeDesc;
          node.url = urlFor(locale, rel);
        }
        if (toolRoute && node["@type"] === "WebApplication" && localizedTool) {
          node.name = localizedTool[0];
          node.description = seoMetaDescription(localizedTool[1], locale, toolRoute[1]);
          node.url = urlFor(locale, rel);
        }
        if (toolRoute && node["@type"] === "HowTo" && editorialForSchema) {
          node.name = (locale === "ar" ? "طريقة استخدام " : locale === "es" ? "Cómo utilizar " : "How to use ") + (localizedTool ? localizedTool[0] : toolRoute[1]);
          if (Array.isArray(editorialForSchema.how)) {
            node.step = editorialForSchema.how.map(function (step, index) {
              return { "@type": "HowToStep", position: index + 1, text: step };
            });
          }
        }
        if (toolRoute && node["@type"] === "FAQPage" && editorialForSchema && Array.isArray(editorialForSchema.faq)) {
          node.mainEntity = editorialForSchema.faq.map(function (pair) {
            return { "@type": "Question", name: pair[0], acceptedAnswer: { "@type": "Answer", text: pair[1] } };
          });
        }
        if (staticRoute && (locale === "ar" || locale === "es") && node["@type"] === "WebPage") {
          const pageEntry = locale === "ar"
            ? sourceRegistry.pages[staticRoute[1]]
            : sourceRegistry.pagesEs[staticRoute[1]];
          if (pageEntry) {
            node.name = pageEntry[0];
            node.description = clampText(locale === "ar" ? renderArabicPage(pageEntry[1]) : renderSpanishPage(pageEntry[1]), 158);
            node.url = urlFor(locale, rel);
          }
        }
        if (node["@type"] === "BreadcrumbList" && base && locale !== "en" && Array.isArray(node.itemListElement)) {
          node.itemListElement.forEach(function (crumb) {
            if (crumb && typeof crumb.item === "string" && crumb.item.indexOf(base + "/") === 0) {
              crumb.item = base + "/" + locale + "/" + crumb.item.slice(base.length + 1);
            }
          });
        }
      });
      return '<script type="application/ld+json">' + JSON.stringify(data) + "</script>";
    } catch (error) {
      return whole;
    }
  });


  /* Shared article shell, language navigation, one support ad, and embedded tool. */
  const articleRoute = /^articles\/([^/]+)\/index\.html$/.exec(rel);
  const articleHub = rel === "articles/index.html";
  if (articleRoute || articleHub) {
    const route = articleHub ? "articles/" : "articles/" + articleRoute[1] + "/";
    const rootPrefix = "../".repeat(rel.split("/").length - 1);
    const hrefFor = code => (code === "en" ? rootPrefix : rootPrefix + code + "/") + route;
    const languageNav = '<nav class="article-languages" aria-label="Language"><a href="' + hrefFor("en") + '" lang="en">English</a><a href="' + hrefFor("ar") + '" lang="ar">العربية</a><a href="' + hrefFor("es") + '" lang="es">Español</a></nav>';
    const allTools = locale === "ar" ? "جميع الأدوات" : locale === "es" ? "Todas las herramientas" : "All tools";
    const articles = locale === "ar" ? "المقالات" : locale === "es" ? "Artículos" : "Articles";
    const brandHeader = '<header class="site"><div class="w nav"><a class="logo" href="' + rootPrefix + '"><span class="logo-mark" aria-hidden="true">✦</span><span>Quick<b>toolls</b></span></a><nav class="nav-links"><a href="' + rootPrefix + '#directory">' + allTools + '</a><a href="' + rootPrefix + 'articles/">' + articles + '</a></nav>' + languageNav + '</div></header>';
    out = out.replace(/<header class="site">[\s\S]*?<\/header>/, brandHeader);
    const articleCss = '<style>.article-languages{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:.86rem}.article-languages a{color:var(--muted);text-decoration:none}.article-languages a:hover{color:var(--primary)}.article-detail,.article-hub{max-width:980px;margin:0 auto;padding:36px 20px 70px}.article-detail h1,.article-hub h1{line-height:1.15;letter-spacing:-.035em}.article-detail p,.article-detail li{line-height:1.85}.article-detail p{color:var(--muted)}.article-support-ad{margin:28px 0 16px;padding:17px 20px;border:1px dashed var(--border);border-radius:16px;background:var(--surface);text-align:center;color:var(--muted);font-size:.92rem}.article-support-ad strong{display:block;color:var(--text);margin-bottom:5px}.article-tool-embed{margin:18px 0 34px;border:1px solid var(--border);border-radius:18px;overflow:hidden;background:var(--surface)}.article-tool-embed iframe{display:block;width:100%;height:920px;border:0;background:var(--surface)}.article-detail[dir=rtl]{text-align:right}@media(max-width:650px){.article-languages{width:100%;justify-content:center;padding:0 0 10px}.article-tool-embed iframe{height:1050px}}</style>';
    out = out.replace("</head>", articleCss + "</head>");
    if (articleRoute) {
      const toolMap = {
        "compress-pdf-to-100kb":"compress-pdf-to-100kb",
        "compress-pdf-to-200kb":"compress-pdf-to-200kb",
        "merge-pdf-files-in-order":"pdf-merge",
        "convert-pdf-pages-to-jpg":"pdf-to-jpg",
        "turn-images-into-one-pdf":"images-to-pdf",
        "make-image-50kb":"compress-image-to-50kb",
        "reduce-photo-to-100kb":"compress-image-to-100kb",
        "png-vs-webp-convert":"png-to-webp",
        "create-qr-code-that-scans":"qr-code-generator",
        "fix-common-json-errors":"json-formatter"
      };
      const toolId = toolMap[articleRoute[1]];
      const adText = locale === "ar"
        ? "نشكر دعمك! هذا الإعلان يساعدنا على إبقاء هذه الأداة مجانية."
        : locale === "es"
          ? "¡Gracias por apoyar! Este anuncio nos ayuda a mantener esta herramienta gratis."
          : "Thanks for your support! This ad helps us keep this tool free to use.";
      const adLabel = locale === "ar" ? "الإعلان مقابل الخدمة المجانية" : locale === "es" ? "Anuncio a cambio del servicio gratuito" : "Ad supporting the free service";
      const embedTitle = locale === "ar" ? "استخدم الأداة هنا مباشرة" : locale === "es" ? "Usa la herramienta aquí mismo" : "Use the tool right here";
      const embed = '<section class="article-support-ad" aria-label="' + esc(adLabel) + '"><strong>' + esc(adLabel) + '</strong>' + esc(adText) + '</section><section class="article-tool-embed"><h2 style="padding:18px 20px 0">' + esc(embedTitle) + '</h2><iframe src="' + rootPrefix + 'tools/' + toolId + '/" title="' + esc(embedTitle) + '" loading="lazy"></iframe></section>';
      out = out.replace(/<p><a class="article-tool-link"[\s\S]*?<\/p>/, embed);
      if (!out.includes('class="article-tool-embed"')) out = out.replace("</main>", embed + "</main>");
    }
  }

  return out;
}

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

for (const locale of QT_LOCALE_ORDER) {
  const dir = path.join(ROOT, locale);
  fs.rmSync(dir, { recursive: true, force: true });

  if (locale === "en") {
    /* Localize English in place at the canonical root URLs. */
    for (const rel of htmlFiles) {
      fs.writeFileSync(path.join(ROOT, rel), localize(sourceHtml.get(rel), locale, rel), "utf8");
    }
    continue;
  }

  for (const file of runtime) {
    if (fs.existsSync(path.join(ROOT, file))) {
      copyFile(path.join(ROOT, file), path.join(dir, file));
    }
  }

  for (const folder of roots) {
    if (fs.existsSync(path.join(ROOT, folder))) {
      fs.cpSync(path.join(ROOT, folder), path.join(dir, folder), { recursive: true });
    }
  }

  for (const rel of htmlFiles) {
    const dest = path.join(dir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, localize(sourceHtml.get(rel), locale, rel), "utf8");
  }
}

/* Add every translated HTML route to the sitemap generated by build.js. */
if (base) {
  const sitemapPath = path.join(ROOT, "sitemap.xml");
  const existing = fs.existsSync(sitemapPath)
    ? fs.readFileSync(sitemapPath, "utf8")
    : "";
  const existingBlocks = existing.match(/<url>[\s\S]*?<\/url>/g) || [];
  const existingLocs = new Set(
    existingBlocks.map(block => {
      const match = block.match(/<loc>([\s\S]*?)<\/loc>/);
      return match ? match[1] : "";
    })
  );

  /* Translate only routes already approved in the primary sitemap. This prevents
     source-only HTML files from silently expanding the indexable URL set. */
  const approvedRoutes = new Set(Array.from(existingLocs).map(loc => {
    const route = base ? loc.slice(base.length + 1) : loc;
    return route.replace(/^\/+/, "");
  }));
  const pageFiles = htmlFiles.filter(rel =>
    rel !== "404.html" && rel.endsWith("index.html") &&
    approvedRoutes.has(rel.replace(/index\.html$/, ""))
  );
  const lastmod = new Date().toISOString().slice(0, 10);
  const translatedBlocks = [];

  for (const locale of QT_SEO_LOCALE_ORDER) {
    for (const rel of pageFiles) {
      const loc = urlFor(locale, rel);
      if (existingLocs.has(loc)) continue;
      existingLocs.add(loc);
      translatedBlocks.push(
        "<url><loc>" + esc(loc) + "</loc><lastmod>" + lastmod +
        "</lastmod><changefreq>monthly</changefreq><priority>0.5</priority></url>"
      );
    }
  }

  const header = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  fs.writeFileSync(
    sitemapPath,
    header + existingBlocks.concat(translatedBlocks).join("\n") +
    "\n</urlset>\n",
    "utf8"
  );
}
console.log(
  "Generated " + (QT_LOCALE_ORDER.length - 1) +
  " localized language trees; indexable languages: " + QT_SEO_LOCALE_ORDER.join(", ") + "."
);
