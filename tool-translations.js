/*!
 * QuickTools translations for tool metadata and interactive interface text.
 * English is the fallback for any phrase not yet present in a locale catalog.
 */
(function (root) {
  "use strict";
  var DATA = {
    ar: {
      tools: {
        "word-counter": ["عداد الكلمات والأحرف", "احسب الكلمات والأحرف والجمل والفقرات، مع وقت القراءة وكثافة الكلمات المفتاحية."],
        "case-converter": ["محوّل حالة النص", "حوّل النص إلى أحرف كبيرة أو صغيرة أو نمط العناوين أو الجمل أو camelCase أو snake_case أو kebab-case."],
        "text-diff": ["مقارنة النصوص واكتشاف الفروقات", "قارن نصين سطرًا بسطر واعرف ما أُضيف أو حُذف أو بقي دون تغيير."],
        "json-formatter": ["تنسيق JSON والتحقق منه", "نسّق بيانات JSON وتحقق من صحتها واضغطها ورتّب مفاتيحها مع تحديد موقع الأخطاء."],
        "base64": ["ترميز وفك ترميز Base64", "حوّل النص إلى Base64 أو أعده إلى نص، مع دعم Unicode وروابط URL الآمنة."],
        "url-codec": ["ترميز وفك ترميز الروابط", "رمّز الروابط ومعلمات الاستعلام والمحارف الخاصة أو فك ترميزها."],
        "password-generator": ["مولّد كلمات المرور", "أنشئ كلمات مرور عشوائية قوية محليًا باستخدام مولّد الأرقام الآمن في المتصفح."],
        "percentage-calculator": ["حاسبة النسب المئوية", "احسب نسبة من رقم، أو نسبة رقم إلى آخر، أو مقدار التغيّر والزيادة والنقصان."],
        "age-calculator": ["حاسبة العمر", "احسب عمرك بالسنوات والأشهر والأيام، مع إجمالي الأيام وموعد عيد الميلاد القادم."],
        "date-calculator": ["حاسبة التواريخ", "احسب الأيام بين تاريخين، أو أضف سنوات وأشهرًا وأسابيع وأيامًا إلى تاريخ أو اطرحها منه."],
        "unit-converter": ["محول الوحدات", "حوّل وحدات الطول والكتلة والحرارة والمساحة والحجم والسرعة والبيانات والضغط وغيرها."],
        "color-converter": ["منتقي الألوان ومحوّلها", "اختر لونًا واعرض قيم HEX وRGB وHSL وHSV وCMYK، مع درجات وفحص التباين."],
        "image-tool": ["ضغط الصور وتغيير حجمها وتحويلها", "اضغط الصور وغيّر أبعادها وحوّلها إلى JPG أو PNG أو WebP أو AVIF على جهازك."],
        "discount-calculator": ["حاسبة الخصم", "احسب سعر المنتج بعد الخصم ومقدار التوفير، أو استخرج السعر الأصلي من سعر التخفيض."],
        "sales-tax-calculator": ["حاسبة ضريبة المبيعات والقيمة المضافة", "أضف نسبة الضريبة إلى السعر أو استخرج قيمة الضريبة المضمنة في الإجمالي."],
        "tip-calculator": ["حاسبة الإكرامية وتقسيم الفاتورة", "احسب الإكرامية وقسّم الفاتورة على أي عدد من الأشخاص مع إمكانية تقريب المبلغ."],
        "loan-calculator": ["حاسبة أقساط القروض", "قدّر القسط الشهري وإجمالي الفائدة ومدة سداد قرض ذي فائدة ثابتة."],
        "compound-interest-calculator": ["حاسبة الفائدة المركبة والادخار", "توقّع نمو المدخرات بالفائدة المركبة مع إيداعات شهرية منتظمة."],
        "line-tools": ["ترتيب الأسطر وإزالة المكرر", "احذف الأسطر المكررة ورتّب القائمة واعكسها واخلطها ونظّفها ورقّمها."],
        "text-cleaner": ["منظّف النصوص", "نظّف النصوص المنسوخة بإزالة المسافات الزائدة ووسوم HTML وفواصل الأسطر وتوحيد علامات الاقتباس."],
        "uuid-generator": ["مولّد UUID", "أنشئ معرّفات UUID عشوائية من الإصدار الرابع، واحدًا أو عدة معرّفات."],
        "hash-generator": ["مولّد البصمات الرقمية SHA", "احسب بصمات SHA-1 وSHA-256 وSHA-384 وSHA-512 للنصوص والملفات وتحقق منها."],
        "csv-viewer": ["عارض ملفات CSV", "افتح ملف CSV أو الصق نصه واعرض البيانات في جدول قابل للبحث."],
        "csv-json-converter": ["محول CSV وJSON", "حوّل CSV إلى مصفوفة كائنات JSON والعكس، مع التنزيل والحماية من صيغ الجداول الضارة."],
        "contrast-checker": ["فاحص تباين الألوان WCAG", "افحص تباين النص والخلفية وفق معايير WCAG AA وAAA وعدّل الألوان غير المطابقة."],
        "palette-generator": ["مولّد لوحات الألوان", "أنشئ لوحات ألوان متكاملة ومتناظرة وثلاثية ومنقسمة من لون أساسي واحد."],
        "stopwatch-timer": ["ساعة إيقاف ومؤقت تنازلي", "استخدم ساعة إيقاف دقيقة مع تسجيل اللفات أو مؤقتًا تنازليًا وتنبيهًا صوتيًا."],
        "checklist": ["منشئ قوائم المهام والتسوق", "أنشئ قائمة مهام أو تسوق خاصة تُحفظ في متصفحك فقط."],
        "time-zone-converter": ["محول المناطق الزمنية", "حوّل التاريخ والوقت بين أي منطقتين زمنيتين مع مراعاة التوقيت الصيفي."],
        "image-crop-rotate": ["قص الصور وتدويرها وقلبها", "اقصص الصورة بأبعاد دقيقة ودوّرها أو اقلبها على جهازك."],
        "image-watermark": ["إضافة علامة مائية نصية للصورة", "أضف علامة مائية نصية شبه شفافة إلى الصور مباشرة في المتصفح."],
        "pdf-merge": ["دمج ملفات PDF", "اجمع عدة ملفات PDF في ملف واحد وبالترتيب الذي تحدده."],
        "pdf-extract-pages": ["تقسيم PDF واستخراج الصفحات", "استخرج صفحات محددة من ملف PDF أو قسّمه إلى أجزاء متساوية دون رفعه."],
        "images-to-pdf": ["تحويل الصور إلى PDF", "حوّل صور JPG وPNG وWebP إلى ملف PDF واحد، مع صورة واحدة في كل صفحة."],
        "lorem-ipsum-generator": ["مولّد نصوص Lorem Ipsum", "أنشئ فقرات أو جملًا أو كلمات Lorem Ipsum لاستخدامها في النماذج والتصاميم."],
        "slug-generator": ["مولّد روابط URL Slug", "حوّل العنوان إلى جزء رابط واضح ومناسب للمدونات والصفحات والمنتجات."],
        "find-replace": ["البحث والاستبدال", "ابحث عن نص واستبدله مع خيارات التعبيرات النمطية ومطابقة حالة الأحرف والكلمات الكاملة."],
        "markdown-preview": ["معاينة Markdown", "اكتب Markdown وشاهد معاينة HTML آمنة ومباشرة يمكنك نسخها."],
        "word-frequency": ["عداد تكرار الكلمات", "اعرف أكثر الكلمات والعبارات المكوّنة من كلمتين تكرارًا في النص مع العدد والنسبة."],
        "regex-tester": ["مختبر التعبيرات النمطية Regex", "اختبر تعبيرات JavaScript النمطية على نصك مع تمييز المطابقات ومجموعات الالتقاط."],
        "jwt-decoder": ["فك ترميز JWT", "اعرض رأس ورموز JSON Web Token وتعرّف على وقت انتهاء الصلاحية."],
        "html-entities": ["ترميز وفك ترميز كيانات HTML", "حوّل النص إلى كيانات HTML أو أعد الكيانات إلى محارفها الأصلية."],
        "timestamp-converter": ["محول الطابع الزمني Unix", "حوّل الطوابع الزمنية Unix إلى تواريخ والعكس بالتوقيت العالمي ووقتك المحلي."],
        "url-parser": ["محلل الروابط URL", "قسّم الرابط إلى البروتوكول والمضيف والمسار ومعلمات الاستعلام والجزء الأخير."],
        "number-base-converter": ["محول أنظمة الأعداد", "حوّل الأعداد الصحيحة بين الثنائي والثماني والعشري والسادس عشري وأي أساس من 2 إلى 36."],
        "qr-code-generator": ["مولّد رموز QR", "أنشئ رمز QR لرابط أو نص ونزّله بصيغة PNG أو SVG."],
        "bmi-calculator": ["حاسبة مؤشر كتلة الجسم", "احسب مؤشر كتلة الجسم من الطول والوزن مع الفئة وفق منظمة الصحة العالمية والنطاق الصحي."],
        "statistics-calculator": ["الحاسبة الإحصائية", "احسب المتوسط والوسيط والمنوال والمدى والتباين والانحراف المعياري والربيعات."],
        "fraction-calculator": ["حاسبة الكسور", "اجمع الكسور واطرحها واضربها واقسمها، ثم بسّط الناتج أو اعرضه كعدد كسري."],
        "random-number-generator": ["مولّد الأرقام العشوائية", "أنشئ أعدادًا صحيحة عشوائية ضمن نطاق مع خيارات منع التكرار والترتيب."],
        "scientific-calculator": ["الآلة الحاسبة العلمية", "احسب التعبيرات الرياضية التي تتضمن الدوال المثلثية واللوغاريتمات والأسس والعوامل."],
        "days-until": ["العد التنازلي حتى تاريخ", "احسب الأيام والساعات والدقائق المتبقية حتى أي تاريخ مع عدّاد مباشر."],
        "business-days": ["حاسبة أيام العمل", "احسب أيام العمل بين تاريخين مع استبعاد عطلة نهاية الأسبوع وقائمة إجازاتك."],
        "gradient-generator": ["مولّد التدرجات اللونية CSS", "أنشئ تدرجات CSS خطية وشعاعية ومخروطية مع معاينة مباشرة وشيفرة قابلة للنسخ."],
        "box-shadow-generator": ["مولّد ظلال CSS", "صمّم ظل الصندوق في CSS باستخدام أشرطة التحكم وانسخ القاعدة النهائية."],
        "image-filters": ["فلاتر الصور", "عدّل السطوع والتباين والتشبع والتمويه وغيرها ثم نزّل الصورة المعدّلة."],
        "image-to-base64": ["تحويل الصور إلى Base64", "حوّل الصورة إلى Data URI بصيغة Base64 أو اعرض صورة من Data URI واحفظها."],
        "pdf-rotate": ["تدوير صفحات PDF", "دوّر جميع صفحات PDF أو صفحات محددة بزاوية 90 أو 180 أو 270 درجة ثم نزّل الملف."],
        "password-strength": ["فاحص قوة كلمة المرور", "قدّر قوة كلمة المرور ومقدار العشوائية والوقت التقريبي لكسرها دون إرسالها."],
        "random-picker": ["اختيار عشوائي للأسماء والنرد", "اختر أسماء عشوائية من قائمة أو ارمِ النرد أو اقلب عملة باستخدام عشوائية آمنة."],
        "text-to-speech": ["تحويل النص إلى كلام", "اقرأ النص بصوت مسموع باستخدام أصوات المتصفح مع التحكم في السرعة ودرجة الصوت."]
      },
      ui: {
        "Type or paste your text here…": "اكتب النص هنا أو الصقه…",
        "Text to analyse": "النص المراد تحليله",
        "Hide common English words in the keyword list": "إخفاء الكلمات الإنجليزية الشائعة من قائمة الكلمات المفتاحية",
        "Original text…": "النص الأصلي…", "Original text": "النص الأصلي",
        "Changed text…": "النص بعد التعديل…", "Changed text": "النص بعد التعديل",
        "Compare texts": "مقارنة النصين", "Ignore letter case": "تجاهل حالة الأحرف",
        "Ignore extra spaces": "تجاهل المسافات الزائدة", "Show only changed lines": "عرض الأسطر المتغيرة فقط",
        "Paste some JSON first.": "الصق بيانات JSON أولًا.", "JSON input": "بيانات JSON",
        "2 spaces": "مسافتان", "4 spaces": "4 مسافات", "Sort keys": "ترتيب المفاتيح",
        "Copy result": "نسخ النتيجة", "Copy all": "نسخ الكل",
        "Choose an image first.": "اختر صورة أولًا.", "Select an image first.": "حدد صورة أولًا.",
        "Choose a file first.": "اختر ملفًا أولًا.", "Select a file first.": "حدد ملفًا أولًا.",
        "Output format": "صيغة الإخراج", "Image file": "ملف الصورة", "CSV file": "ملف CSV", "PDF file": "ملف PDF",
        "Date of birth": "تاريخ الميلاد", "Calculate age on": "احسب العمر في", "Next birthday": "عيد الميلاد القادم",
        "Use today": "استخدم تاريخ اليوم", "Use current time": "استخدم الوقت الحالي",
        "Start date": "تاريخ البداية", "End date": "تاريخ النهاية", "Choose a start date.": "اختر تاريخ البداية.",
        "Choose both dates.": "اختر التاريخين.", "ISO date": "تاريخ ISO",
        "Days between two dates": "عدد الأيام بين تاريخين", "Include both the start and end day": "احتساب يومي البداية والنهاية",
        "Add or subtract time": "إضافة مدة أو طرحها", "From unit": "من الوحدة", "To unit": "إلى الوحدة",
        "Conversion category": "فئة التحويل", "Enter a number": "أدخل رقمًا", "Swap units": "تبديل الوحدات", "All units": "كل الوحدات",
        "Pick a colour": "اختر لونًا", "Pick a color": "اختر لونًا", "Sample text": "نص تجريبي",
        "White text": "نص أبيض", "Black text": "نص أسود", "Random colour": "لون عشوائي", "Random color": "لون عشوائي",
        "Colour picker": "منتقي الألوان", "Color picker": "منتقي الألوان", "HEX value": "قيمة HEX",
        "Base colour": "اللون الأساسي", "Base color": "اللون الأساسي", "Text colour": "لون النص", "Text color": "لون النص",
        "Background colour": "لون الخلفية", "Background color": "لون الخلفية",
        "Maximum width": "أقصى عرض", "Maximum height": "أقصى ارتفاع", "Image quality": "جودة الصورة",
        "Target size in kilobytes": "الحجم المستهدف بالكيلوبايت",
        "Background colour for transparent images": "لون خلفية الصور الشفافة",
        "Processing…": "جارٍ المعالجة…", "Loading the PDF engine…": "جارٍ تحميل محرك PDF…",
        "Generated text": "النص الناتج", "Source text": "النص المصدر", "Replace with": "استبدال بـ",
        "Find": "بحث", "Regular expression": "تعبير نمطي", "Test text": "نص الاختبار",
        "Text to hash": "النص المراد إنشاء بصمة له",
        "Hashing failed in this browser.": "تعذر إنشاء البصمة في هذا المتصفح.",
        "Hashing needs a secure (https) page in a modern browser.": "يتطلب إنشاء البصمة صفحة آمنة (HTTPS) ومتصفحًا حديثًا.",
        "Original price": "السعر الأصلي", "Sale price": "سعر التخفيض", "Discount %": "نسبة الخصم %",
        "Net price": "السعر قبل الضريبة", "Gross total": "الإجمالي شامل الضريبة",
        "Loan amount": "مبلغ القرض", "Annual rate %": "معدل الفائدة السنوي %", "Total interest": "إجمالي الفائدة",
        "Fuel economy": "استهلاك الوقود", "Password length": "طول كلمة المرور",
        "Lowercase (a–z)": "أحرف صغيرة (a–z)", "Uppercase (A–Z)": "أحرف كبيرة (A–Z)",
        "Numbers (0–9)": "أرقام (0–9)", "Symbols (!@#$…)": "رموز (!@#$…)",
        "Very strong": "قوية جدًا", "Generate new passwords": "إنشاء كلمات مرور جديدة",
        "Select at least one character type.": "اختر نوعًا واحدًا من المحارف على الأقل.",
        "How many passwords": "عدد كلمات المرور", "Password": "كلمة المرور",
        "Copy statistics": "نسخ الإحصاءات", "Download": "تنزيل", "Download .txt": "تنزيل ملف TXT",
        "Choose a file": "اختر ملفًا", "Choose an image": "اختر صورة",
        "No file selected": "لم يتم اختيار ملف", "No image selected": "لم يتم اختيار صورة",
        "Watermark text": "نص العلامة المائية", "Pages to keep": "الصفحات المطلوب الاحتفاظ بها",
        "Pages per file": "عدد الصفحات في كل ملف", "Page size": "حجم الصفحة",
        "Date and time": "التاريخ والوقت", "Enter some text first.": "أدخل نصًا أولًا.",
        "Paste some text first.": "الصق نصًا أولًا.", "Paste a URL first.": "الصق رابطًا أولًا.",
        "Paste some CSV first.": "الصق بيانات CSV أولًا.", "Paste some text to compare.": "الصق نصًا للمقارنة.",
        "Enter a valid number.": "أدخل رقمًا صحيحًا.", "Please enter a valid number.": "يرجى إدخال رقم صحيح.",
        "Invalid date.": "التاريخ غير صالح.", "Copied to clipboard": "تم النسخ إلى الحافظة",
        "Copied!": "تم النسخ!", "Result copied": "تم نسخ النتيجة", "Download result": "تنزيل النتيجة",
        "Clear": "مسح", "Reset": "إعادة ضبط", "Generate": "إنشاء", "Convert": "تحويل",
        "Encode": "ترميز", "Decode": "فك الترميز", "Format": "تنسيق", "Validate": "تحقق", "Minify": "ضغط",
        "Reverse": "عكس", "Sort A–Z": "ترتيب أ–ي", "Sort Z–A": "ترتيب ي–أ",
        "Remove duplicates": "إزالة التكرارات", "Trim lines": "إزالة المسافات من الأسطر",
        "Add": "إضافة", "Remove": "إزالة", "Start": "بدء", "Stop": "إيقاف",
        "Pause": "إيقاف مؤقت", "Resume": "استئناف", "Reset timer": "إعادة ضبط المؤقت",
        "Hours": "الساعات", "Minutes": "الدقائق", "Seconds": "الثواني",
        "Width": "العرض", "Height": "الارتفاع", "Quality": "الجودة", "Colour": "اللون", "Color": "اللون",
        "Opacity": "الشفافية", "Angle": "الزاوية", "Rotation": "الدوران", "Brightness": "السطوع",
        "Contrast": "التباين", "Saturation": "التشبع", "Blur": "التمويه", "Font size": "حجم الخط",
        "Text": "النص", "Name": "الاسم", "Value": "القيمة", "Result": "النتيجة", "Options": "الخيارات",
        "Settings": "الإعدادات", "Preview": "معاينة", "Copy": "نسخ", "Download PNG": "تنزيل PNG",
        "Download SVG": "تنزيل SVG", "Upload a file": "اختر ملفًا", "Select file": "تحديد ملف",
        "No results": "لا توجد نتائج", "No matches": "لا توجد مطابقات", "Valid JSON": "بيانات JSON صحيحة",
        "Invalid JSON": "بيانات JSON غير صحيحة", "Copied": "تم النسخ", "Ready": "جاهز", "Error": "خطأ",
        "Success": "تم بنجاح",
        "Amount": "المبلغ", "Background": "الخلفية", "Background for transparency": "خلفية الصور الشفافة",
        "Bill amount": "قيمة الفاتورة", "CSS": "CSS", "Category": "الفئة", "Changed": "المعدّل",
        "Cleaned text": "النص بعد التنظيف", "Colour": "اللون", "Compounding": "التراكم",
        "Content": "المحتوى", "Crop height (px)": "ارتفاع القص (بكسل)", "Crop left (px)": "موضع القص من اليسار (بكسل)",
        "Crop top (px)": "موضع القص من الأعلى (بكسل)", "Crop width (px)": "عرض القص (بكسل)",
        "Custom base": "الأساس المخصص", "Data URI": "رابط بيانات", "Days": "الأيام", "Delimiter": "الفاصل",
        "Denominator": "المقام", "Dice": "النرد", "End date": "تاريخ النهاية", "Error correction": "تصحيح الخطأ",
        "Event name": "اسم الحدث", "Expression": "التعبير", "Extra monthly payment": "دفعة شهرية إضافية",
        "Foreground": "المقدمة", "From": "من", "From time zone": "المنطقة الزمنية المصدر",
        "Height (cm)": "الارتفاع (سم)", "Height (ft)": "الارتفاع (قدم)", "Height (in)": "الارتفاع (بوصة)",
        "Holidays to exclude": "الإجازات المستبعدة", "How many": "كم العدد", "How many (1–200)": "عدد المعرّفات (1–200)",
        "How many to pick": "عدد العناصر المراد اختيارها", "Images": "الصور", "Indentation": "المسافة البادئة",
        "Input": "الإدخال", "Input base": "أساس الإدخال", "Margin (points)": "الهامش (نقطة)",
        "Markdown": "Markdown", "Max height (px)": "أقصى ارتفاع (بكسل)", "Max width (px)": "أقصى عرض (بكسل)",
        "Maximum": "الحد الأقصى", "Maximum length (0 = no limit)": "الحد الأقصى للطول (0 = بلا حد)",
        "Minimum": "الحد الأدنى", "Minimum word length": "أقل طول للكلمة", "Mode": "الوضع",
        "Monthly deposit": "الإيداع الشهري", "Months": "الأشهر", "Names or items (one per line)": "الأسماء أو العناصر (عنصر واحد في كل سطر)",
        "Numbers": "الأرقام", "Numerator": "البسط", "Operation": "العملية", "Or paste CSV": "أو الصق بيانات CSV",
        "Orientation": "الاتجاه", "Original": "الأصلي", "PDF files": "ملفات PDF", "Pages": "الصفحات",
        "Pattern": "النمط", "People": "الأشخاص", "Position": "الموضع", "Prefix each line": "بادئة كل سطر",
        "Quiet zone (modules)": "الهامش الهادئ (وحدات)", "Results to show": "عدد النتائج المعروضة",
        "Rotate": "تدوير", "Search": "بحث", "Separator": "الفاصل", "Shadow colour": "لون الظل",
        "Sides": "الأضلاع", "Size (px)": "الحجم (بكسل)", "Slug": "معرّف الرابط", "Starting amount": "المبلغ الابتدائي",
        "Suffix each line": "لاحقة كل سطر", "Target size (KB, optional)": "الحجم المستهدف (كيلوبايت، اختياري)",
        "Tax rate %": "نسبة الضريبة %", "Term in years": "المدة بالسنوات", "To": "إلى",
        "To time zone": "المنطقة الزمنية الوجهة", "Token": "الرمز", "Type": "النوع", "URL": "الرابط",
        "Unit": "الوحدة", "Verify a SHA-256 checksum": "التحقق من بصمة SHA-256",
        "Voice": "الصوت", "Weeks": "الأسابيع", "Weight (kg)": "الوزن (كجم)", "Weight (lb)": "الوزن (رطل)",
        "Years": "السنوات", "Your list": "قائمتك", "Your text": "نصك", "…or hash a file": "…أو أنشئ بصمة لملف",
        "HTML": "HTML", "JSON": "JSON", "json": "JSON", "image": "صورة", "name": "اسم", "Paste a data URI": "الصق رابط بيانات",
        "Text to read": "النص المراد نطقه", "Timestamp or date": "الطابع الزمني أو التاريخ",
        "Tip %": "نسبة الإكرامية %", "Title or phrase": "العنوان أو العبارة",
        "Loading…": "جارٍ التحميل…",
        "(arbitrary precision)": "(دقة حسابية غير محدودة)",
        "(stopped at 2,000)": "(توقف عند 2,000)",
        "0 L/100 km means no fuel used": "0 لتر/100 كم تعني عدم استهلاك الوقود",
        "0 names in the list.": "لا توجد أسماء في القائمة.",
        "A JWT must have three parts separated by dots (header.payload.signature).": "يجب أن يتكون JWT من ثلاثة أجزاء تفصل بينها نقاط (header.payload.signature).",
        "About": "حوالي",
        "Base64 characters.": "محرفًا من Base64.",
        "CSV to JSON": "CSV إلى JSON",
        "Component mode escapes every reserved character.": "وضع المكوّن يرمّز كل المحارف المحجوزة.",
        "Converted": "تم التحويل",
        "Decoded": "تم فك الترميز",
        "Decoded entities into text.": "تم تحويل الكيانات إلى نص.",
        "Decoded locally. The signature is": "تم فك الترميز محليًا. التوقيع",
        "Decoded. A plus sign is treated as a space, as in form data.": "تم فك الترميز. تُعامل علامة الجمع كمسافة، كما في بيانات النماذج.",
        "Download image": "تنزيل الصورة",
        "Encoded": "تم الترميز",
        "Enter a Unix timestamp (seconds or milliseconds) or a date such as 2026-11-30T12:00:00Z.": "أدخل طابعًا زمنيًا Unix بالثواني أو المللي ثانية، أو تاريخًا مثل 2026-11-30T12:00:00Z.",
        "Enter a number": "أدخل رقمًا",
        "Enter a pattern to begin.": "أدخل نمطًا للبدء.",
        "Enter at least one number.": "أدخل رقمًا واحدًا على الأقل.",
        "Enter both numbers": "أدخل الرقمين",
        "Enter something to find.": "أدخل النص الذي تريد البحث عنه.",
        "Files over 20 MB are not supported here.": "لا يمكن استخدام الملفات التي يزيد حجمها على 20 ميجابايت هنا.",
        "Finished.": "اكتمل.",
        "Full URL mode keeps : / ? # & = intact.": "يحافظ وضع الرابط الكامل على الرموز : / ? # & = دون تغيير.",
        "Invalid pattern:": "النمط غير صالح:",
        "Invalid regular expression:": "التعبير النمطي غير صالح:",
        "JSON to CSV": "JSON إلى CSV",
        "No protocol given, so https:// was assumed.": "لم يتم تحديد البروتوكول، لذلك افترضنا https://.",
        "No rows yet.": "لا توجد صفوف حتى الآن.",
        "No tasks yet — add the first one above.": "لا توجد مهام حتى الآن — أضف المهمة الأولى أعلاه.",
        "Nothing to download yet.": "لا يوجد شيء لتنزيله حتى الآن.",
        "Parsed as": "تم تفسير القيمة على أنها",
        "Paste a URL to break it down.": "الصق رابطًا لتحليله.",
        "Paste a token to decode it.": "الصق رمزًا لفك ترميزه.",
        "Paused.": "متوقف مؤقتًا.",
        "Resumed.": "تم الاستئناف.",
        "Set a time above 0": "حدد وقتًا أكبر من صفر",
        "Sorted values:": "القيم المرتبة:",
        "Speaking…": "جارٍ النطق…",
        "Speech stopped (": "توقف النطق (",
        "Stopped.": "تم الإيقاف.",
        "Target date": "التاريخ المستهدف",
        "That does not look like a valid URL.": "هذا لا يبدو رابطًا صالحًا.",
        "That is not a valid base-": "هذا ليس عددًا صالحًا بالأساس",
        "That is not valid Base64 for this mode. Check for missing characters or padding.": "صيغة Base64 غير صالحة لهذا الوضع. تحقق من المحارف الناقصة أو الحشو.",
        "That text contains malformed percent-encoding (for example a lone % or an incomplete %XX).": "يحتوي النص على ترميز مئوي غير سليم، مثل علامة % منفردة أو تسلسل %XX غير مكتمل.",
        "The test text will appear here.": "سيظهر نص الاختبار هنا.",
        "This browser does not support speech synthesis.": "هذا المتصفح لا يدعم تحويل النص إلى كلام.",
        "This browser does not support the Web Speech API. Try a recent Chrome, Edge or Safari.": "هذا المتصفح لا يدعم واجهة Web Speech API. جرّب إصدارًا حديثًا من Chrome أو Edge أو Safari.",
        "This is not a readable JWT. Header and payload must be Base64URL-encoded JSON.": "هذا الرمز ليس JWT قابلًا للقراءة. يجب أن يكون الرأس والحمولة بصيغة JSON مرمّزة بـ Base64URL.",
        "This looks like an encrypted JWT (JWE), which this decoder cannot read.": "يبدو أن هذا JWT مشفر بصيغة JWE، ولا تستطيع أداة فك الترميز هذه قراءته.",
        "Time is up": "انتهى الوقت",
        "Use an image under 10 MB for a data URI.": "استخدم صورة يقل حجمها عن 10 ميجابايت لإنشاء Data URI.",
        "Valid JSON ·": "JSON صالح ·",
        "Value:": "القيمة:",
        "a date string": "سلسلة تاريخ",
        "added ·": "أُضيف ·",
        "after hiding common words": "بعد إخفاء الكلمات الشائعة",
        "bits of entropy ·": "بت من العشوائية ·",
        "bytes.": "بايت.",
        "characters into": "محرفًا إلى",
        "characters.": "محرفًا.",
        "counted": "تم احتسابها",
        "done (": "مكتمل (",
        "integer. Digits must be below": "عددًا صحيحًا. يجب أن تكون الأرقام أقل من",
        "is in": "متبقي",
        "left in the list.": "متبقية في القائمة.",
        "lines in →": "أسطر إدخال ←",
        "lines out": "أسطر ناتجة",
        "lines.": "أسطر.",
        "match": "تطابق",
        "milliseconds": "مللي ثانية",
        "missing": "غير موجود",
        "of Base64 text (about 33% larger than the file).": "من نص Base64 (أكبر من الملف بنحو 33%).",
        "of Base64 text.": "من نص Base64.",
        "possible characters per position.": "محرفًا محتملًا في كل موضع.",
        "present": "موجود",
        "removed ·": "أُزيل ·",
        "replaced.": "تم استبدالها.",
        "seconds": "ثوانٍ",
        "selected:": "محدد:",
        "unchanged": "دون تغيير",
        "was": "مضى",
        "words read ·": "كلمة مقروءة ·",
        "✓ The SHA-256 hash matches.": "✓ بصمة SHA-256 متطابقة.",
        "✗ The SHA-256 hash does not match.": "✗ بصمة SHA-256 غير متطابقة.",
        "Loading…": "جارٍ التحميل…"

      }
    }
  };
  /* Common controls translated for every non-English tool locale. */
  const COMMON_UI = {
  "fr": {
    "Copy": "Copier",
    "Download": "Télécharger",
    "Clear": "Effacer",
    "Reset": "Réinitialiser",
    "Generate": "Générer",
    "Convert": "Convertir",
    "Input": "Entrée",
    "Output": "Sortie",
    "Result": "Résultat",
    "Choose file": "Choisir un fichier",
    "Paste": "Coller",
    "Calculate": "Calculer",
    "Select all": "Tout sélectionner",
    "Select file": "Choisir un fichier",
    "Upload": "Importer",
    "Save": "Enregistrer",
    "Search": "Rechercher",
    "Options": "Options",
    "Settings": "Paramètres",
    "Preview": "Aperçu",
    "Text": "Texte",
    "File": "Fichier",
    "Files": "Fichiers",
    "Size": "Taille",
    "Format": "Format",
    "Quality": "Qualité",
    "Width": "Largeur",
    "Height": "Hauteur",
    "Date": "Date",
    "Time": "Heure",
    "Error": "Erreur",
    "Success": "Réussi"
  },
  "es": {
    "Copy": "Copiar",
    "Download": "Descargar",
    "Clear": "Borrar",
    "Reset": "Restablecer",
    "Generate": "Generar",
    "Convert": "Convertir",
    "Input": "Entrada",
    "Output": "Salida",
    "Result": "Resultado",
    "Choose file": "Elegir archivo",
    "Paste": "Pegar",
    "Calculate": "Calcular",
    "Select all": "Seleccionar todo",
    "Select file": "Elegir archivo",
    "Upload": "Subir",
    "Save": "Guardar",
    "Search": "Buscar",
    "Options": "Opciones",
    "Settings": "Configuración",
    "Preview": "Vista previa",
    "Text": "Texto",
    "File": "Archivo",
    "Files": "Archivos",
    "Size": "Tamaño",
    "Format": "Formato",
    "Quality": "Calidad",
    "Width": "Ancho",
    "Height": "Alto",
    "Date": "Fecha",
    "Time": "Hora",
    "Error": "Error",
    "Success": "Correcto"
  },
  "de": {
    "Copy": "Kopieren",
    "Download": "Herunterladen",
    "Clear": "Löschen",
    "Reset": "Zurücksetzen",
    "Generate": "Erstellen",
    "Convert": "Umwandeln",
    "Input": "Eingabe",
    "Output": "Ausgabe",
    "Result": "Ergebnis",
    "Choose file": "Datei auswählen",
    "Paste": "Einfügen",
    "Calculate": "Berechnen",
    "Select all": "Alles auswählen",
    "Select file": "Datei auswählen",
    "Upload": "Hochladen",
    "Save": "Speichern",
    "Search": "Suchen",
    "Options": "Optionen",
    "Settings": "Einstellungen",
    "Preview": "Vorschau",
    "Text": "Text",
    "File": "Datei",
    "Files": "Dateien",
    "Size": "Größe",
    "Format": "Format",
    "Quality": "Qualität",
    "Width": "Breite",
    "Height": "Höhe",
    "Date": "Datum",
    "Time": "Uhrzeit",
    "Error": "Fehler",
    "Success": "Erfolgreich"
  },
  "pt": {
    "Copy": "Copiar",
    "Download": "Transferir",
    "Clear": "Limpar",
    "Reset": "Redefinir",
    "Generate": "Gerar",
    "Convert": "Converter",
    "Input": "Entrada",
    "Output": "Saída",
    "Result": "Resultado",
    "Choose file": "Escolher ficheiro",
    "Paste": "Colar",
    "Calculate": "Calcular",
    "Select all": "Selecionar tudo",
    "Select file": "Escolher arquivo",
    "Upload": "Enviar",
    "Save": "Salvar",
    "Search": "Pesquisar",
    "Options": "Opções",
    "Settings": "Configurações",
    "Preview": "Pré-visualizar",
    "Text": "Texto",
    "File": "Arquivo",
    "Files": "Arquivos",
    "Size": "Tamanho",
    "Format": "Formato",
    "Quality": "Qualidade",
    "Width": "Largura",
    "Height": "Altura",
    "Date": "Data",
    "Time": "Hora",
    "Error": "Erro",
    "Success": "Sucesso"
  },
  "tr": {
    "Copy": "Kopyala",
    "Download": "İndir",
    "Clear": "Temizle",
    "Reset": "Sıfırla",
    "Generate": "Oluştur",
    "Convert": "Dönüştür",
    "Input": "Girdi",
    "Output": "Çıktı",
    "Result": "Sonuç",
    "Choose file": "Dosya seç",
    "Paste": "Yapıştır",
    "Calculate": "Hesapla",
    "Select all": "Tümünü seç",
    "Select file": "Dosya seç",
    "Upload": "Yükle",
    "Save": "Kaydet",
    "Search": "Ara",
    "Options": "Seçenekler",
    "Settings": "Ayarlar",
    "Preview": "Önizleme",
    "Text": "Metin",
    "File": "Dosya",
    "Files": "Dosyalar",
    "Size": "Boyut",
    "Format": "Biçim",
    "Quality": "Kalite",
    "Width": "Genişlik",
    "Height": "Yükseklik",
    "Date": "Tarih",
    "Time": "Saat",
    "Error": "Hata",
    "Success": "Başarılı"
  },
  "hi": {
    "Copy": "कॉपी करें",
    "Download": "डाउनलोड करें",
    "Clear": "मिटाएँ",
    "Reset": "रीसेट करें",
    "Generate": "बनाएँ",
    "Convert": "बदलें",
    "Input": "इनपुट",
    "Output": "आउटपुट",
    "Result": "परिणाम",
    "Choose file": "फ़ाइल चुनें",
    "Paste": "पेस्ट करें",
    "Calculate": "गणना करें",
    "Select all": "सभी चुनें",
    "Select file": "फ़ाइल चुनें",
    "Upload": "अपलोड करें",
    "Save": "सहेजें",
    "Search": "खोजें",
    "Options": "विकल्प",
    "Settings": "सेटिंग्स",
    "Preview": "पूर्वावलोकन",
    "Text": "पाठ",
    "File": "फ़ाइल",
    "Files": "फ़ाइलें",
    "Size": "आकार",
    "Format": "प्रारूप",
    "Quality": "गुणवत्ता",
    "Width": "चौड़ाई",
    "Height": "ऊँचाई",
    "Date": "तारीख",
    "Time": "समय",
    "Error": "त्रुटि",
    "Success": "सफल"
  },
  "zh": {
    "Copy": "复制",
    "Download": "下载",
    "Clear": "清除",
    "Reset": "重置",
    "Generate": "生成",
    "Convert": "转换",
    "Input": "输入",
    "Output": "输出",
    "Result": "结果",
    "Choose file": "选择文件",
    "Paste": "粘贴",
    "Calculate": "计算",
    "Select all": "全选",
    "Select file": "选择文件",
    "Upload": "上传",
    "Save": "保存",
    "Search": "搜索",
    "Options": "选项",
    "Settings": "设置",
    "Preview": "预览",
    "Text": "文本",
    "File": "文件",
    "Files": "文件",
    "Size": "大小",
    "Format": "格式",
    "Quality": "质量",
    "Width": "宽度",
    "Height": "高度",
    "Date": "日期",
    "Time": "时间",
    "Error": "错误",
    "Success": "成功"
  },
  "ja": {
    "Copy": "コピー",
    "Download": "ダウンロード",
    "Clear": "クリア",
    "Reset": "リセット",
    "Generate": "生成",
    "Convert": "変換",
    "Input": "入力",
    "Output": "出力",
    "Result": "結果",
    "Choose file": "ファイルを選択",
    "Paste": "貼り付け",
    "Calculate": "計算",
    "Select all": "すべて選択",
    "Select file": "ファイルを選択",
    "Upload": "アップロード",
    "Save": "保存",
    "Search": "検索",
    "Options": "オプション",
    "Settings": "設定",
    "Preview": "プレビュー",
    "Text": "テキスト",
    "File": "ファイル",
    "Files": "ファイル",
    "Size": "サイズ",
    "Format": "形式",
    "Quality": "品質",
    "Width": "幅",
    "Height": "高さ",
    "Date": "日付",
    "Time": "時刻",
    "Error": "エラー",
    "Success": "成功"
  },
  "ko": {
    "Copy": "복사",
    "Download": "다운로드",
    "Clear": "지우기",
    "Reset": "초기화",
    "Generate": "생성",
    "Convert": "변환",
    "Input": "입력",
    "Output": "출력",
    "Result": "결과",
    "Choose file": "파일 선택",
    "Paste": "붙여넣기",
    "Calculate": "계산",
    "Select all": "모두 선택",
    "Select file": "파일 선택",
    "Upload": "업로드",
    "Save": "저장",
    "Search": "검색",
    "Options": "옵션",
    "Settings": "설정",
    "Preview": "미리보기",
    "Text": "텍스트",
    "File": "파일",
    "Files": "파일",
    "Size": "크기",
    "Format": "형식",
    "Quality": "품질",
    "Width": "너비",
    "Height": "높이",
    "Date": "날짜",
    "Time": "시간",
    "Error": "오류",
    "Success": "성공"
  },
  "ru": {
    "Copy": "Копировать",
    "Download": "Скачать",
    "Clear": "Очистить",
    "Reset": "Сбросить",
    "Generate": "Создать",
    "Convert": "Преобразовать",
    "Input": "Ввод",
    "Output": "Вывод",
    "Result": "Результат",
    "Choose file": "Выбрать файл",
    "Paste": "Вставить",
    "Calculate": "Рассчитать",
    "Select all": "Выбрать все",
    "Select file": "Выбрать файл",
    "Upload": "Загрузить",
    "Save": "Сохранить",
    "Search": "Поиск",
    "Options": "Параметры",
    "Settings": "Настройки",
    "Preview": "Предпросмотр",
    "Text": "Текст",
    "File": "Файл",
    "Files": "Файлы",
    "Size": "Размер",
    "Format": "Формат",
    "Quality": "Качество",
    "Width": "Ширина",
    "Height": "Высота",
    "Date": "Дата",
    "Time": "Время",
    "Error": "Ошибка",
    "Success": "Успешно"
  },
  "id": {
    "Copy": "Salin",
    "Download": "Unduh",
    "Clear": "Bersihkan",
    "Reset": "Atur ulang",
    "Generate": "Buat",
    "Convert": "Konversi",
    "Input": "Masukan",
    "Output": "Keluaran",
    "Result": "Hasil",
    "Choose file": "Pilih berkas",
    "Paste": "Tempel",
    "Calculate": "Hitung",
    "Select all": "Pilih semua",
    "Select file": "Pilih berkas",
    "Upload": "Unggah",
    "Save": "Simpan",
    "Search": "Cari",
    "Options": "Opsi",
    "Settings": "Pengaturan",
    "Preview": "Pratinjau",
    "Text": "Teks",
    "File": "Berkas",
    "Files": "Berkas",
    "Size": "Ukuran",
    "Format": "Format",
    "Quality": "Kualitas",
    "Width": "Lebar",
    "Height": "Tinggi",
    "Date": "Tanggal",
    "Time": "Waktu",
    "Error": "Kesalahan",
    "Success": "Berhasil"
  },
  "bn": {
    "Copy": "কপি",
    "Download": "ডাউনলোড",
    "Clear": "মুছুন",
    "Reset": "রিসেট",
    "Generate": "তৈরি করুন",
    "Convert": "রূপান্তর",
    "Input": "ইনপুট",
    "Output": "আউটপুট",
    "Result": "ফলাফল",
    "Choose file": "ফাইল বেছে নিন",
    "Paste": "পেস্ট",
    "Calculate": "হিসাব করুন",
    "Select all": "সব নির্বাচন",
    "Select file": "ফাইল বেছে নিন",
    "Upload": "আপলোড",
    "Save": "সংরক্ষণ",
    "Search": "খুঁজুন",
    "Options": "বিকল্প",
    "Settings": "সেটিংস",
    "Preview": "প্রিভিউ",
    "Text": "লেখা",
    "File": "ফাইল",
    "Files": "ফাইল",
    "Size": "আকার",
    "Format": "ফরম্যাট",
    "Quality": "মান",
    "Width": "প্রস্থ",
    "Height": "উচ্চতা",
    "Date": "তারিখ",
    "Time": "সময়",
    "Error": "ত্রুটি",
    "Success": "সফল"
  },
  "ur": {
    "Copy": "کاپی کریں",
    "Download": "ڈاؤن لوڈ",
    "Clear": "صاف کریں",
    "Reset": "ری سیٹ",
    "Generate": "بنائیں",
    "Convert": "تبدیل کریں",
    "Input": "ان پٹ",
    "Output": "آؤٹ پٹ",
    "Result": "نتیجہ",
    "Choose file": "فائل منتخب کریں",
    "Paste": "پیسٹ کریں",
    "Calculate": "حساب کریں",
    "Select all": "سب منتخب کریں",
    "Select file": "فائل منتخب کریں",
    "Upload": "اپ لوڈ",
    "Save": "محفوظ کریں",
    "Search": "تلاش",
    "Options": "اختیارات",
    "Settings": "ترتیبات",
    "Preview": "پیش منظر",
    "Text": "متن",
    "File": "فائل",
    "Files": "فائلیں",
    "Size": "سائز",
    "Format": "فارمیٹ",
    "Quality": "معیار",
    "Width": "چوڑائی",
    "Height": "اونچائی",
    "Date": "تاریخ",
    "Time": "وقت",
    "Error": "خرابی",
    "Success": "کامیابی"
  }
};
  var TOOL_METADATA_EXTRA = {
  "es": {
    "word-counter": [
      "Contador de palabras y caracteres",
      "Cuenta palabras, caracteres, frases y párrafos, y calcula el tiempo de lectura."
    ],
    "password-generator": [
      "Generador de contraseñas",
      "Crea contraseñas aleatorias y seguras localmente en tu navegador."
    ],
    "json-formatter": [
      "Formateador y validador JSON",
      "Da formato a JSON, valida su estructura y detecta errores."
    ],
    "image-tool": [
      "Comprimir, redimensionar y convertir imágenes",
      "Comprime imágenes, cambia sus dimensiones y conviértelas a JPG, PNG o WebP."
    ],
    "pdf-merge": [
      "Unir archivos PDF",
      "Combina varios archivos PDF en un único documento en el orden elegido."
    ],
    "qr-code-generator": [
      "Generador de códigos QR",
      "Crea un código QR para un enlace o texto y descárgalo como PNG o SVG."
    ],
    "unit-converter": [
      "Conversor de unidades",
      "Convierte unidades de longitud, masa, temperatura, área, volumen, velocidad y más."
    ],
    "age-calculator": [
      "Calculadora de edad",
      "Calcula la edad en años, meses y días, y consulta la fecha del próximo cumpleaños."
    ]
  },
    "case-converter": [
      "Convertidor de mayúsculas y minúsculas",
      "Convierte texto a mayúsculas, minúsculas, formato de título y otros estilos."
    ],
    "text-diff": [
      "Comparador de textos",
      "Compara dos textos y resalta las diferencias entre ellos."
    ],
    "base64": [
      "Codificador y decodificador Base64",
      "Codifica y decodifica texto y datos con formato Base64."
    ],
    "url-codec": [
      "Codificador y decodificador de URL",
      "Codifica o decodifica caracteres especiales en direcciones URL."
    ],
    "percentage-calculator": [
      "Calculadora de porcentajes",
      "Calcula porcentajes, aumentos, disminuciones y diferencias porcentuales."
    ],
    "date-calculator": [
      "Calculadora de fechas",
      "Suma o resta días a una fecha y calcula la diferencia entre fechas."
    ],
    "color-converter": [
      "Conversor de colores",
      "Convierte colores entre HEX, RGB, HSL y otros formatos."
    ],
    "discount-calculator": [
      "Calculadora de descuentos",
      "Calcula el precio final y el ahorro después de aplicar un descuento."
    ],
    "sales-tax-calculator": [
      "Calculadora de impuestos sobre ventas",
      "Calcula el impuesto sobre las ventas y el precio total."
    ],
    "tip-calculator": [
      "Calculadora de propinas",
      "Calcula la propina y divide la cuenta entre varias personas."
    ],
    "loan-calculator": [
      "Calculadora de préstamos",
      "Estima las cuotas, los intereses y el coste total de un préstamo."
    ],
    "compound-interest-calculator": [
      "Calculadora de interés compuesto",
      "Calcula cómo crecen los ahorros con interés compuesto."
    ],
    "line-tools": [
      "Herramientas de líneas de texto",
      "Ordena, elimina duplicados y procesa líneas de texto."
    ],
    "text-cleaner": [
      "Limpiador de texto",
      "Elimina espacios sobrantes y limpia el formato del texto."
    ],
    "uuid-generator": [
      "Generador de UUID",
      "Genera identificadores únicos universales al instante."
    ],
    "hash-generator": [
      "Generador de hashes",
      "Calcula hashes de texto con algoritmos compatibles."
    ],
    "csv-viewer": [
      "Visor de archivos CSV",
      "Abre y consulta datos CSV en una tabla."
    ],
    "csv-json-converter": [
      "Conversor de CSV a JSON",
      "Convierte datos entre formatos CSV y JSON."
    ],
    "contrast-checker": [
      "Comprobador de contraste",
      "Comprueba el contraste entre colores para mejorar la accesibilidad."
    ],
    "palette-generator": [
      "Generador de paletas de colores",
      "Crea paletas de colores para tus proyectos."
    ],
    "stopwatch-timer": [
      "Cronómetro y temporizador",
      "Mide el tiempo o configura una cuenta atrás."
    ],
    "checklist": [
      "Lista de tareas",
      "Crea una lista sencilla de tareas y marca los elementos completados."
    ],
    "time-zone-converter": [
      "Conversor de zonas horarias",
      "Compara y convierte horas entre distintas zonas horarias."
    ],
    "image-crop-rotate": [
      "Recortar y girar imágenes",
      "Recorta, gira y ajusta imágenes directamente en el navegador."
    ],
    "image-watermark": [
      "Añadir marca de agua a imágenes",
      "Añade texto como marca de agua a tus imágenes."
    ],
    "pdf-extract-pages": [
      "Extraer páginas de PDF",
      "Extrae páginas seleccionadas de un documento PDF."
    ],
    "images-to-pdf": [
      "Convertir imágenes a PDF",
      "Combina imágenes en un documento PDF."
    ],
    "lorem-ipsum-generator": [
      "Generador de texto Lorem Ipsum",
      "Genera texto de relleno para diseños y maquetas."
    ],
    "slug-generator": [
      "Generador de slugs",
      "Convierte títulos en direcciones URL legibles."
    ],
    "find-replace": [
      "Buscar y reemplazar texto",
      "Busca palabras o frases y reemplázalas en el texto."
    ],
    "markdown-preview": [
      "Vista previa de Markdown",
      "Escribe Markdown y visualiza el resultado formateado."
    ],
    "word-frequency": [
      "Analizador de frecuencia de palabras",
      "Cuenta la frecuencia de las palabras en un texto."
    ],
    "regex-tester": [
      "Probador de expresiones regulares",
      "Prueba expresiones regulares con texto de ejemplo."
    ],
    "jwt-decoder": [
      "Decodificador JWT",
      "Decodifica y muestra el contenido de tokens JWT."
    ],
    "html-entities": [
      "Codificador y decodificador de entidades HTML",
      "Convierte caracteres especiales a entidades HTML y viceversa."
    ],
    "timestamp-converter": [
      "Conversor de marcas de tiempo",
      "Convierte marcas de tiempo Unix a fechas y horas."
    ],
    "url-parser": [
      "Analizador de URL",
      "Desglosa una URL en sus componentes principales."
    ],
    "number-base-converter": [
      "Conversor de bases numéricas",
      "Convierte números entre bases binarias, octales, decimales y hexadecimales."
    ],
    "bmi-calculator": [
      "Calculadora de índice de masa corporal",
      "Calcula el IMC a partir de la altura y el peso."
    ],
    "statistics-calculator": [
      "Calculadora de estadísticas",
      "Calcula media, mediana, moda y otras estadísticas."
    ],
    "fraction-calculator": [
      "Calculadora de fracciones",
      "Realiza operaciones matemáticas con fracciones."
    ],
    "random-number-generator": [
      "Generador de números aleatorios",
      "Genera números aleatorios dentro del intervalo elegido."
    ],
    "scientific-calculator": [
      "Calculadora científica",
      "Realiza operaciones matemáticas y funciones científicas."
    ],
    "days-until": [
      "Calculadora de días restantes",
      "Calcula cuántos días faltan para una fecha."
    ],
    "business-days": [
      "Calculadora de días laborables",
      "Cuenta los días laborables entre dos fechas."
    ],
    "gradient-generator": [
      "Generador de degradados CSS",
      "Crea degradados de color y copia el código CSS."
    ],
    "box-shadow-generator": [
      "Generador de sombras CSS",
      "Diseña sombras de cajas y copia el código CSS."
    ],
    "image-filters": [
      "Filtros de imagen",
      "Aplica filtros visuales a tus imágenes."
    ],
    "image-to-base64": [
      "Convertidor de imagen a Base64",
      "Convierte una imagen a una cadena de datos Base64."
    ],
    "pdf-rotate": [
      "Rotar páginas de PDF",
      "Gira las páginas de un documento PDF y guarda el resultado."
    ],
    "password-strength": [
      "Comprobador de seguridad de contraseñas",
      "Evalúa la fortaleza estimada de una contraseña."
    ],
    "random-picker": [
      "Selector aleatorio",
      "Elige elementos al azar de una lista."
    ],
    "text-to-speech": [
      "Conversor de texto a voz",
      "Escucha texto con las voces disponibles en tu navegador."
    ],
  "fr": {
    "word-counter": [
      "Compteur de mots et de caractères",
      "Comptez les mots, caractères, phrases et paragraphes, et estimez le temps de lecture."
    ],
    "password-generator": [
      "Générateur de mots de passe",
      "Créez localement dans votre navigateur des mots de passe aléatoires et robustes."
    ],
    "json-formatter": [
      "Formateur et validateur JSON",
      "Formatez le JSON, vérifiez sa validité et repérez les erreurs."
    ],
    "image-tool": [
      "Compresser, redimensionner et convertir des images",
      "Compressez les images, modifiez leurs dimensions et convertissez-les en JPG, PNG ou WebP."
    ],
    "pdf-merge": [
      "Fusionner des fichiers PDF",
      "Réunissez plusieurs fichiers PDF en un seul document dans l’ordre choisi."
    ],
    "qr-code-generator": [
      "Générateur de codes QR",
      "Créez un code QR pour un lien ou un texte et téléchargez-le en PNG ou SVG."
    ],
    "unit-converter": [
      "Convertisseur d’unités",
      "Convertissez les unités de longueur, masse, température, surface, volume, vitesse et plus."
    ],
    "age-calculator": [
      "Calculateur d’âge",
      "Calculez votre âge en années, mois et jours, ainsi que la date du prochain anniversaire."
    ]
  },
  "de": {
    "word-counter": [
      "Wort- und Zeichenzähler",
      "Zählt Wörter, Zeichen, Sätze und Absätze und schätzt die Lesezeit."
    ],
    "password-generator": [
      "Passwortgenerator",
      "Erstellt sichere Zufallspasswörter direkt und lokal im Browser."
    ],
    "json-formatter": [
      "JSON-Formatierer und -Validator",
      "Formatiert JSON, prüft die Gültigkeit und zeigt Fehler an."
    ],
    "image-tool": [
      "Bilder komprimieren, skalieren und konvertieren",
      "Komprimiert Bilder, ändert ihre Größe und konvertiert sie in JPG, PNG oder WebP."
    ],
    "pdf-merge": [
      "PDF-Dateien zusammenführen",
      "Fügt mehrere PDF-Dateien in der gewünschten Reihenfolge zu einer Datei zusammen."
    ],
    "qr-code-generator": [
      "QR-Code-Generator",
      "Erstellt einen QR-Code für einen Link oder Text und lädt ihn als PNG oder SVG herunter."
    ],
    "unit-converter": [
      "Einheitenumrechner",
      "Rechnet Einheiten für Länge, Masse, Temperatur, Fläche, Volumen, Geschwindigkeit und mehr um."
    ],
    "age-calculator": [
      "Altersrechner",
      "Berechnet das Alter in Jahren, Monaten und Tagen sowie den nächsten Geburtstag."
    ]
  },
  "pt": {
    "word-counter": [
      "Contador de palavras e caracteres",
      "Conta palavras, caracteres, frases e parágrafos e estima o tempo de leitura."
    ],
    "password-generator": [
      "Gerador de senhas",
      "Cria senhas aleatórias e seguras localmente no navegador."
    ],
    "json-formatter": [
      "Formatador e validador JSON",
      "Formata JSON, verifica sua validade e identifica erros."
    ],
    "image-tool": [
      "Comprimir, redimensionar e converter imagens",
      "Comprime imagens, altera suas dimensões e converte para JPG, PNG ou WebP."
    ],
    "pdf-merge": [
      "Mesclar arquivos PDF",
      "Combina vários arquivos PDF em um único documento na ordem escolhida."
    ],
    "qr-code-generator": [
      "Gerador de códigos QR",
      "Cria um código QR para um link ou texto e permite baixá-lo em PNG ou SVG."
    ],
    "unit-converter": [
      "Conversor de unidades",
      "Converte unidades de comprimento, massa, temperatura, área, volume, velocidade e mais."
    ],
    "age-calculator": [
      "Calculadora de idade",
      "Calcula a idade em anos, meses e dias e informa a data do próximo aniversário."
    ]
  }
};
  Object.keys(TOOL_METADATA_EXTRA).forEach(function (locale) {
    DATA[locale] = DATA[locale] || {};
    DATA[locale].tools = Object.assign({}, DATA[locale].tools || {}, TOOL_METADATA_EXTRA[locale]);
  });

  var EXTRA_UI = {
  "fr": {
    "Cancel": "Annuler",
    "Done": "Terminé",
    "Close": "Fermer",
    "Remove": "Supprimer",
    "Add": "Ajouter",
    "Show": "Afficher",
    "Hide": "Masquer",
    "More": "Plus",
    "Less": "Moins",
    "No file selected": "Aucun fichier sélectionné",
    "Choose an option": "Choisir une option",
    "Enter text": "Saisir du texte",
    "Invalid input": "Entrée invalide",
    "Copied!": "Copié !",
    "Download result": "Télécharger le résultat",
    "Reset settings": "Réinitialiser les paramètres"
  },
  "es": {
    "Cancel": "Cancelar",
    "Done": "Listo",
    "Close": "Cerrar",
    "Remove": "Eliminar",
    "Add": "Añadir",
    "Show": "Mostrar",
    "Hide": "Ocultar",
    "More": "Más",
    "Less": "Menos",
    "No file selected": "Ningún archivo seleccionado",
    "Choose an option": "Elige una opción",
    "Enter text": "Introduce texto",
    "Invalid input": "Entrada no válida",
    "Copied!": "¡Copiado!",
    "Download result": "Descargar resultado",
    "Reset settings": "Restablecer ajustes"
  },
  "de": {
    "Cancel": "Abbrechen",
    "Done": "Fertig",
    "Close": "Schließen",
    "Remove": "Entfernen",
    "Add": "Hinzufügen",
    "Show": "Anzeigen",
    "Hide": "Ausblenden",
    "More": "Mehr",
    "Less": "Weniger",
    "No file selected": "Keine Datei ausgewählt",
    "Choose an option": "Option wählen",
    "Enter text": "Text eingeben",
    "Invalid input": "Ungültige Eingabe",
    "Copied!": "Kopiert!",
    "Download result": "Ergebnis herunterladen",
    "Reset settings": "Einstellungen zurücksetzen"
  },
  "pt": {
    "Cancel": "Cancelar",
    "Done": "Concluído",
    "Close": "Fechar",
    "Remove": "Remover",
    "Add": "Adicionar",
    "Show": "Mostrar",
    "Hide": "Ocultar",
    "More": "Mais",
    "Less": "Menos",
    "No file selected": "Nenhum arquivo selecionado",
    "Choose an option": "Escolha uma opção",
    "Enter text": "Digite o texto",
    "Invalid input": "Entrada inválida",
    "Copied!": "Copiado!",
    "Download result": "Baixar resultado",
    "Reset settings": "Redefinir configurações"
  },
  "tr": {
    "Cancel": "İptal",
    "Done": "Tamamlandı",
    "Close": "Kapat",
    "Remove": "Kaldır",
    "Add": "Ekle",
    "Show": "Göster",
    "Hide": "Gizle",
    "More": "Daha fazla",
    "Less": "Daha az",
    "No file selected": "Dosya seçilmedi",
    "Choose an option": "Bir seçenek belirleyin",
    "Enter text": "Metin girin",
    "Invalid input": "Geçersiz giriş",
    "Copied!": "Kopyalandı!",
    "Download result": "Sonucu indir",
    "Reset settings": "Ayarları sıfırla"
  },
  "hi": {
    "Cancel": "रद्द करें",
    "Done": "हो गया",
    "Close": "बंद करें",
    "Remove": "हटाएँ",
    "Add": "जोड़ें",
    "Show": "दिखाएँ",
    "Hide": "छिपाएँ",
    "More": "अधिक",
    "Less": "कम",
    "No file selected": "कोई फ़ाइल चयनित नहीं",
    "Choose an option": "विकल्प चुनें",
    "Enter text": "पाठ दर्ज करें",
    "Invalid input": "अमान्य इनपुट",
    "Copied!": "कॉपी हो गया!",
    "Download result": "परिणाम डाउनलोड करें",
    "Reset settings": "सेटिंग रीसेट करें"
  },
  "zh": {
    "Cancel": "取消",
    "Done": "完成",
    "Close": "关闭",
    "Remove": "移除",
    "Add": "添加",
    "Show": "显示",
    "Hide": "隐藏",
    "More": "更多",
    "Less": "更少",
    "No file selected": "未选择文件",
    "Choose an option": "选择一个选项",
    "Enter text": "输入文本",
    "Invalid input": "输入无效",
    "Copied!": "已复制！",
    "Download result": "下载结果",
    "Reset settings": "重置设置"
  },
  "ja": {
    "Cancel": "キャンセル",
    "Done": "完了",
    "Close": "閉じる",
    "Remove": "削除",
    "Add": "追加",
    "Show": "表示",
    "Hide": "非表示",
    "More": "もっと",
    "Less": "少なく",
    "No file selected": "ファイルが選択されていません",
    "Choose an option": "項目を選択",
    "Enter text": "テキストを入力",
    "Invalid input": "無効な入力",
    "Copied!": "コピーしました！",
    "Download result": "結果をダウンロード",
    "Reset settings": "設定をリセット"
  },
  "ko": {
    "Cancel": "취소",
    "Done": "완료",
    "Close": "닫기",
    "Remove": "제거",
    "Add": "추가",
    "Show": "표시",
    "Hide": "숨기기",
    "More": "더 보기",
    "Less": "간단히",
    "No file selected": "선택된 파일 없음",
    "Choose an option": "옵션 선택",
    "Enter text": "텍스트 입력",
    "Invalid input": "잘못된 입력",
    "Copied!": "복사됨!",
    "Download result": "결과 다운로드",
    "Reset settings": "설정 초기화"
  },
  "ru": {
    "Cancel": "Отмена",
    "Done": "Готово",
    "Close": "Закрыть",
    "Remove": "Удалить",
    "Add": "Добавить",
    "Show": "Показать",
    "Hide": "Скрыть",
    "More": "Больше",
    "Less": "Меньше",
    "No file selected": "Файл не выбран",
    "Choose an option": "Выберите вариант",
    "Enter text": "Введите текст",
    "Invalid input": "Недопустимый ввод",
    "Copied!": "Скопировано!",
    "Download result": "Скачать результат",
    "Reset settings": "Сбросить настройки"
  },
  "id": {
    "Cancel": "Batal",
    "Done": "Selesai",
    "Close": "Tutup",
    "Remove": "Hapus",
    "Add": "Tambah",
    "Show": "Tampilkan",
    "Hide": "Sembunyikan",
    "More": "Lainnya",
    "Less": "Lebih sedikit",
    "No file selected": "Belum ada file dipilih",
    "Choose an option": "Pilih opsi",
    "Enter text": "Masukkan teks",
    "Invalid input": "Input tidak valid",
    "Copied!": "Disalin!",
    "Download result": "Unduh hasil",
    "Reset settings": "Atur ulang pengaturan"
  },
  "bn": {
    "Cancel": "বাতিল",
    "Done": "সম্পন্ন",
    "Close": "বন্ধ করুন",
    "Remove": "সরান",
    "Add": "যোগ করুন",
    "Show": "দেখান",
    "Hide": "লুকান",
    "More": "আরও",
    "Less": "কম",
    "No file selected": "কোনো ফাইল নির্বাচিত নয়",
    "Choose an option": "একটি বিকল্প বেছে নিন",
    "Enter text": "লেখা লিখুন",
    "Invalid input": "অবৈধ ইনপুট",
    "Copied!": "কপি হয়েছে!",
    "Download result": "ফলাফল ডাউনলোড",
    "Reset settings": "সেটিংস রিসেট"
  },
  "ur": {
    "Cancel": "منسوخ",
    "Done": "مکمل",
    "Close": "بند کریں",
    "Remove": "ہٹائیں",
    "Add": "شامل کریں",
    "Show": "دکھائیں",
    "Hide": "چھپائیں",
    "More": "مزید",
    "Less": "کم",
    "No file selected": "کوئی فائل منتخب نہیں",
    "Choose an option": "ایک اختیار منتخب کریں",
    "Enter text": "متن درج کریں",
    "Invalid input": "غلط ان پٹ",
    "Copied!": "کاپی ہو گیا!",
    "Download result": "نتیجہ ڈاؤن لوڈ کریں",
    "Reset settings": "ترتیبات ری سیٹ کریں"
  }
};
  var EXTRA_UI_MORE = {
  "fr": {"Loading…":"Chargement…","Please wait…":"Veuillez patienter…","Try again":"Réessayer","Select an option":"Sélectionner une option","Enter a value":"Saisir une valeur","Required field":"Champ obligatoire","Invalid file type":"Type de fichier invalide","File too large":"Fichier trop volumineux","Start":"Démarrer","Stop":"Arrêter"},
  "es": {"Loading…":"Cargando…","Please wait…":"Espera…","Try again":"Intentar de nuevo","Select an option":"Selecciona una opción","Enter a value":"Introduce un valor","Required field":"Campo obligatorio","Invalid file type":"Tipo de archivo no válido","File too large":"Archivo demasiado grande","Start":"Iniciar","Stop":"Detener"},
  "de": {"Loading…":"Wird geladen…","Please wait…":"Bitte warten…","Try again":"Erneut versuchen","Select an option":"Option auswählen","Enter a value":"Wert eingeben","Required field":"Pflichtfeld","Invalid file type":"Ungültiger Dateityp","File too large":"Datei zu groß","Start":"Starten","Stop":"Anhalten"},
  "pt": {"Loading…":"Carregando…","Please wait…":"Aguarde…","Try again":"Tentar novamente","Select an option":"Selecione uma opção","Enter a value":"Digite um valor","Required field":"Campo obrigatório","Invalid file type":"Tipo de arquivo inválido","File too large":"Arquivo muito grande","Start":"Iniciar","Stop":"Parar"},
  "tr": {"Loading…":"Yükleniyor…","Please wait…":"Lütfen bekleyin…","Try again":"Tekrar deneyin","Select an option":"Bir seçenek belirleyin","Enter a value":"Bir değer girin","Required field":"Zorunlu alan","Invalid file type":"Geçersiz dosya türü","File too large":"Dosya çok büyük","Start":"Başlat","Stop":"Durdur"},
  "hi": {"Loading…":"लोड हो रहा है…","Please wait…":"कृपया प्रतीक्षा करें…","Try again":"फिर से कोशिश करें","Select an option":"एक विकल्प चुनें","Enter a value":"मान दर्ज करें","Required field":"आवश्यक फ़ील्ड","Invalid file type":"अमान्य फ़ाइल प्रकार","File too large":"फ़ाइल बहुत बड़ी है","Start":"शुरू करें","Stop":"रोकें"},
  "zh": {"Loading…":"正在加载…","Please wait…":"请稍候…","Try again":"重试","Select an option":"选择一个选项","Enter a value":"输入数值","Required field":"必填项","Invalid file type":"文件类型无效","File too large":"文件过大","Start":"开始","Stop":"停止"},
  "ja": {"Loading…":"読み込み中…","Please wait…":"お待ちください…","Try again":"再試行","Select an option":"項目を選択","Enter a value":"値を入力","Required field":"必須項目","Invalid file type":"無効なファイル形式","File too large":"ファイルが大きすぎます","Start":"開始","Stop":"停止"},
  "ko": {"Loading…":"불러오는 중…","Please wait…":"잠시 기다려 주세요…","Try again":"다시 시도","Select an option":"옵션 선택","Enter a value":"값 입력","Required field":"필수 항목","Invalid file type":"잘못된 파일 형식","File too large":"파일이 너무 큽니다","Start":"시작","Stop":"중지"},
  "ru": {"Loading…":"Загрузка…","Please wait…":"Пожалуйста, подождите…","Try again":"Повторить","Select an option":"Выберите вариант","Enter a value":"Введите значение","Required field":"Обязательное поле","Invalid file type":"Недопустимый тип файла","File too large":"Файл слишком большой","Start":"Начать","Stop":"Остановить"},
  "id": {"Loading…":"Memuat…","Please wait…":"Harap tunggu…","Try again":"Coba lagi","Select an option":"Pilih opsi","Enter a value":"Masukkan nilai","Required field":"Kolom wajib diisi","Invalid file type":"Jenis berkas tidak valid","File too large":"Berkas terlalu besar","Start":"Mulai","Stop":"Berhenti"},
  "bn": {"Loading…":"লোড হচ্ছে…","Please wait…":"অনুগ্রহ করে অপেক্ষা করুন…","Try again":"আবার চেষ্টা করুন","Select an option":"একটি বিকল্প বেছে নিন","Enter a value":"মান লিখুন","Required field":"আবশ্যক ক্ষেত্র","Invalid file type":"অবৈধ ফাইলের ধরন","File too large":"ফাইলটি খুব বড়","Start":"শুরু","Stop":"থামুন"},
  "ur": {"Loading…":"لوڈ ہو رہا ہے…","Please wait…":"براہ کرم انتظار کریں…","Try again":"دوبارہ کوشش کریں","Select an option":"ایک اختیار منتخب کریں","Enter a value":"قدر درج کریں","Required field":"ضروری خانہ","Invalid file type":"غلط فائل کی قسم","File too large":"فائل بہت بڑی ہے","Start":"شروع کریں","Stop":"روکیں"},
    };
  Object.keys(EXTRA_UI_MORE).forEach(function (locale) {
    EXTRA_UI[locale] = Object.assign({}, EXTRA_UI[locale] || {}, EXTRA_UI_MORE[locale]);
  });

  Object.keys(EXTRA_UI).forEach(function (locale) {
    DATA[locale] = DATA[locale] || {};
    DATA[locale].ui = Object.assign({}, DATA[locale].ui || {}, EXTRA_UI[locale]);
  });

  Object.keys(COMMON_UI).forEach(function (locale) {
    DATA[locale] = DATA[locale] || {};
    DATA[locale].ui = Object.assign({}, DATA[locale].ui || {}, COMMON_UI[locale]);
  });

  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
  root.QT_TOOL_TRANSLATIONS = DATA;
})(typeof window !== "undefined" ? window : this);
