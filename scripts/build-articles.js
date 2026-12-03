#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const loadRegistry = require("./load.js");
const TOOL_TRANSLATIONS = require("../tool-translations.js");
const CONTENT_TRANSLATIONS = require("../content-translations.js");
const { QT_LOCALE_ORDER, QT_SEO_LOCALE_ORDER } = require("../locales.js");

const ROOT = path.resolve(__dirname, "..");
const BASE = "https://quicktoolls.com";
const registry = loadRegistry(ROOT);
const tools = registry.tools || [];
function isHindiEditorialReady(id) {
  const entry = (CONTENT_TRANSLATIONS.hi || {})[id];
  return !!(
    entry &&
    typeof entry.intro === "string" && entry.intro.trim().length >= 80 &&
    Array.isArray(entry.how) && entry.how.length >= 2 &&
    typeof entry.who === "string" && entry.who.trim() &&
    typeof entry.ex === "string" && entry.ex.trim() &&
    typeof entry.lim === "string" && entry.lim.trim() &&
    Array.isArray(entry.faq) && entry.faq.length >= 3
  );
}
const sourceContent = registry.content || {};
const existing = {
  "compress-pdf-to-100kb": "compress-pdf-to-100kb",
  "compress-pdf-to-200kb": "compress-pdf-to-200kb",
  "merge-pdf-files-in-order": "pdf-merge",
  "convert-pdf-pages-to-jpg": "pdf-to-jpg",
  "turn-images-into-one-pdf": "images-to-pdf",
  "make-image-50kb": "compress-image-to-50kb",
  "reduce-photo-to-100kb": "compress-image-to-100kb",
  "png-vs-webp-convert": "png-to-webp",
  "create-qr-code-that-scans": "qr-code-generator",
  "fix-common-json-errors": "json-formatter"
};
const existingIds = new Set(Object.values(existing));
const slugByTool = Object.fromEntries(Object.entries(existing).map(([slug, id]) => [id, slug]));
function articleSlug(toolId){ return slugByTool[toolId] || toolId; }
const copy = {
  en: {
    hubTitle:"Tools & How-to Guides", hubIntro:"Practical, original guides for every Quicktoolls tool. Learn when to use each tool, follow clear steps, understand limitations and open the matching tool directly.",
    crumb:"Articles", label:"Practical tool guide", steps:"How to use this tool", audience:"Who this tool helps", example:"A practical example", tips:"Tips for a better result", limits:"Limitations and things to check", privacy:"Privacy and file handling", related:"Related tools", faq:"Frequently asked questions", open:"Open the free tool", support:"Thanks for your support! This ad helps us keep this tool free to use.", ad:"Ad supporting the free service", relatedIntro:"Continue with another tool for a related task.", read:"Read the guide", all:"All tools",
    why:(n,d,c)=>"The "+n+" is designed for a specific task: "+d+" It is most useful when you want a focused workflow instead of installing a separate desktop application. The tool belongs to the "+c+" collection, so it can also fit into a wider workflow with other browser-based utilities.",
    prepare:(n)=>"Before you begin, identify the exact result you need and check any requirements imposed by the website, client, school or service that will receive the output. Keep an untouched copy of important source material. Use a representative sample first when you are processing many files or a long piece of data.",
    use:(n)=>"Open the tool, provide the text, value or file it requests, and review the available controls before starting. Follow the instructions shown in the tool interface. When processing finishes, inspect the result in the preview or output area and use the download or copy action provided. If the first result is not suitable, adjust one setting at a time and repeat the task from the original input.",
    check:(n)=>"Check that the output matches the purpose of your task, not just that the tool completed without an error. Look for missing content, unexpected formatting, incorrect units, changed dimensions or details that may affect the next step. If another application or online form will use the result, test it there whenever practical.",
    workflow:(n)=>"For repeat work, keep a simple record of the settings and input conditions that produced a good result. This makes later runs more consistent and helps you explain how the output was prepared. Avoid overwriting the only original file; save the finished copy with a clear name so it is easy to identify.",
    caution:(n)=>"A browser tool cannot know every rule used by the service where you plan to use the result. Check file-type, size, formatting and compatibility requirements independently. For important business, legal, financial or technical material, verify the output before relying on it and keep a recoverable source copy.",
    privacyText:"Quicktoolls tools are designed to process inputs in your browser. Avoid entering passwords, API secrets, payment details or confidential information into any tool unless you have reviewed the page and confirmed that the workflow is appropriate for that information. Close shared-device sessions when you finish.",
    faqs:[
      ["Is this tool free?","Yes. The tool is available in your browser without creating a Quicktoolls account."],
      ["Do I need to install software?","No installation is required. Use a modern browser with JavaScript enabled."],
      ["Are results always guaranteed to be accepted by another website?","No. Check the receiving service's file, format and quality requirements before submitting the result."],
      ["Can I use it on a phone?","Yes, the page is designed for modern desktop and mobile browsers. Large files may take longer on older devices."]
    ]
  },
  ar: {
    hubTitle:"مقالات وأدلة استخدام الأدوات", hubIntro:"أدلة عملية مستقلة لأدوات Quicktoolls. تعرّف على وقت استخدام كل أداة، واتبع خطوات واضحة، وافهم حدودها، ثم افتح الأداة المرتبطة مباشرة.",
    crumb:"المقالات", label:"دليل استخدام الأداة", steps:"طريقة استخدام الأداة", audience:"لمن تفيد هذه الأداة", example:"مثال عملي", tips:"نصائح للحصول على نتيجة أفضل", limits:"القيود والنقاط التي يجب مراجعتها", privacy:"الخصوصية والتعامل مع الملفات", related:"أدوات ذات صلة", faq:"الأسئلة الشائعة", open:"افتح الأداة المجانية", support:"نشكر دعمك! هذا الإعلان يساعدنا على إبقاء هذه الأداة مجانية.", ad:"إعلان يدعم الخدمة المجانية", relatedIntro:"تابع إلى أداة أخرى تساعدك في مهمة مرتبطة.", read:"اقرأ الدليل", all:"جميع الأدوات",
    why:(n,d,c)=>"صُممت أداة "+n+" لمهمة محددة، وهي: "+d+" وتفيد عندما تحتاج إلى إنجاز هذه المهمة بخطوات مركزة من المتصفح بدل تثبيت برنامج منفصل. تنتمي الأداة إلى مجموعة "+c+" ويمكن أن تكون جزءًا من سير عمل أوسع باستخدام أدوات المتصفح الأخرى.",
    prepare:(n)=>"قبل البدء، حدد النتيجة التي تحتاج إليها بدقة، وتحقق من شروط الموقع أو العميل أو الجهة التي ستستقبل الناتج. احتفظ بنسخة أصلية لم تتغير من الملفات المهمة. وإذا كنت تعالج عددًا كبيرًا من الملفات أو بيانات طويلة، فجرّب عينة مناسبة أولًا.",
    use:(n)=>"افتح الأداة وأدخل النص أو القيمة أو الملف المطلوب، ثم راجع الخيارات المتاحة قبل بدء المعالجة. اتبع التعليمات الظاهرة داخل واجهة الأداة. بعد اكتمال العملية، افحص النتيجة في منطقة المعاينة أو الإخراج، واستخدم زر التنزيل أو النسخ المتاح. إذا لم تكن النتيجة مناسبة، غيّر إعدادًا واحدًا في كل مرة وأعد المحاولة باستخدام الأصل.",
    check:(n)=>"تأكد من أن الناتج يحقق الغرض المطلوب، وليس فقط أن الأداة انتهت دون ظهور خطأ. ابحث عن المحتوى الناقص أو التنسيق غير المتوقع أو الوحدات غير الصحيحة أو الأبعاد المتغيرة أو التفاصيل التي قد تؤثر في الخطوة التالية. وإذا كان الناتج سيُستخدم في تطبيق أو نموذج إلكتروني آخر، فاختبره هناك متى أمكن.",
    workflow:(n)=>"عند تكرار المهمة، دوّن الإعدادات وظروف الإدخال التي أعطت نتيجة جيدة. يساعد ذلك على تكرار العمل بثبات ويسهل معرفة طريقة إعداد الناتج. لا تستبدل النسخة الأصلية الوحيدة؛ احفظ الناتج النهائي باسم واضح يسهل تمييزه.",
    caution:(n)=>"لا تستطيع أداة تعمل في المتصفح معرفة جميع القواعد التي تفرضها الجهة التي سترسل إليها الناتج. تحقق بنفسك من نوع الملف وحجمه وتنسيقه ومتطلبات التوافق. وبالنسبة إلى المستندات المهمة أو البيانات التجارية أو المالية أو التقنية، راجع النتيجة قبل الاعتماد عليها واحتفظ بنسخة أصلية قابلة للاستعادة.",
    privacyText:"صُممت أدوات Quicktoolls لمعالجة المدخلات داخل المتصفح. تجنب إدخال كلمات المرور أو مفاتيح API أو بيانات الدفع أو المعلومات السرية في أي أداة ما لم تراجع الصفحة وتتأكد من ملاءمة طريقة العمل لهذه المعلومات. أغلق جلسة الاستخدام عند الانتهاء، خصوصًا على الأجهزة المشتركة.",
    faqs:[
      ["هل الأداة مجانية؟","نعم، يمكنك استخدامها من المتصفح دون إنشاء حساب في Quicktoolls."],
      ["هل أحتاج إلى تثبيت برنامج؟","لا يلزم تثبيت أي برنامج. استخدم متصفحًا حديثًا مع تفعيل JavaScript."],
      ["هل تضمن الأداة قبول الناتج في موقع آخر؟","لا، تحقق من شروط الموقع المستقبِل المتعلقة بالملف والتنسيق والجودة قبل الإرسال."],
      ["هل تعمل على الهاتف؟","نعم، الصفحة مصممة للمتصفحات الحديثة على الكمبيوتر والهاتف. وقد تستغرق الملفات الكبيرة وقتًا أطول على الأجهزة القديمة."]
    ]
  },
  es: {
    hubTitle:"Artículos y guías de herramientas", hubIntro:"Guías originales y prácticas para las herramientas de Quicktoolls. Descubre cuándo utilizar cada una, sigue pasos claros, conoce sus límites y abre directamente la herramienta correspondiente.",
    crumb:"Artículos", label:"Guía práctica de la herramienta", steps:"Cómo utilizar la herramienta", audience:"A quién puede ayudar", example:"Ejemplo práctico", tips:"Consejos para mejorar el resultado", limits:"Limitaciones y comprobaciones", privacy:"Privacidad y gestión de archivos", related:"Herramientas relacionadas", faq:"Preguntas frecuentes", open:"Abrir la herramienta gratis", support:"¡Gracias por apoyar! Este anuncio nos ayuda a mantener esta herramienta gratis.", ad:"Anuncio que apoya el servicio gratuito", relatedIntro:"Continúa con otra herramienta para una tarea relacionada.", read:"Leer la guía", all:"Todas las herramientas",
    why:(n,d,c)=>"La herramienta "+n+" está diseñada para una tarea concreta: "+d+" Resulta útil cuando necesitas un proceso directo desde el navegador en lugar de instalar una aplicación de escritorio. Forma parte de la categoría "+c+" y puede integrarse en un flujo de trabajo con otras utilidades web.",
    prepare:(n)=>"Antes de empezar, define el resultado que necesitas y comprueba los requisitos del sitio web, cliente, centro educativo o servicio que recibirá el archivo. Conserva una copia intacta del material original. Si vas a procesar muchos archivos o una gran cantidad de datos, prueba primero con una muestra representativa.",
    use:(n)=>"Abre la herramienta, introduce el texto, valor o archivo solicitado y revisa las opciones disponibles antes de comenzar. Sigue las indicaciones de la interfaz. Cuando termine el procesamiento, examina el resultado en la vista previa o el área de salida y utiliza la opción de descarga o copia. Si el resultado no es adecuado, cambia un ajuste cada vez y vuelve a intentarlo desde el archivo original.",
    check:(n)=>"Comprueba que el resultado cumple el objetivo, no solo que la herramienta haya terminado sin mostrar un error. Busca contenido ausente, formato inesperado, unidades incorrectas, dimensiones modificadas o detalles que puedan afectar al siguiente paso. Si otra aplicación o formulario utilizará el resultado, pruébalo allí siempre que sea posible.",
    workflow:(n)=>"Si repites la tarea con frecuencia, anota los ajustes y las condiciones de entrada que dieron un buen resultado. Así podrás repetir el proceso de forma más consistente y explicar cómo se preparó el archivo. No sobrescribas la única copia original; guarda el resultado final con un nombre claro.",
    caution:(n)=>"Una herramienta del navegador no conoce todas las reglas del servicio donde utilizarás el resultado. Comprueba por separado los requisitos de tipo, tamaño, formato y compatibilidad. Para documentos importantes o datos comerciales, financieros o técnicos, verifica el resultado antes de confiar en él y conserva una copia original recuperable.",
    privacyText:"Las herramientas de Quicktoolls están diseñadas para procesar los datos en el navegador. No introduzcas contraseñas, claves API, datos de pago ni información confidencial salvo que hayas revisado la página y confirmado que el flujo es adecuado. Cierra la sesión en dispositivos compartidos cuando termines.",
    faqs:[
      ["¿La herramienta es gratuita?","Sí. Puedes utilizarla en el navegador sin crear una cuenta de Quicktoolls."],
      ["¿Tengo que instalar algún programa?","No necesitas instalar nada. Utiliza un navegador moderno con JavaScript activado."],
      ["¿Se garantiza que otro sitio web aceptará el resultado?","No. Comprueba los requisitos de archivo, formato y calidad del servicio de destino antes de enviarlo."],
      ["¿Funciona en un teléfono?","Sí, la página está diseñada para navegadores modernos de escritorio y móviles. Los archivos grandes pueden tardar más en dispositivos antiguos."]
    ]
  },

  hi: {
    hubTitle:"टूल और उपयोग गाइड", hubIntro:"Quicktoolls के टूल इस्तेमाल करने के लिए आसान हिंदी गाइड। जानें कि टूल कैसे काम करता है, उसे कैसे इस्तेमाल करें और परिणाम की जाँच कैसे करें।",
    crumb:"लेख", label:"टूल उपयोग गाइड", steps:"इस टूल का उपयोग कैसे करें", audience:"यह टूल किसके लिए उपयोगी है", example:"एक व्यावहारिक उदाहरण", tips:"बेहतर परिणाम के लिए सुझाव", limits:"सीमाएँ और जाँचने योग्य बातें", privacy:"गोपनीयता और फ़ाइल प्रबंधन", related:"संबंधित टूल", faq:"अक्सर पूछे जाने वाले प्रश्न", open:"मुफ़्त टूल खोलें", support:"आपके सहयोग के लिए धन्यवाद! यह विज्ञापन सेवा को मुफ़्त रखने में मदद करता है।", ad:"मुफ़्त सेवा के समर्थन में विज्ञापन", relatedIntro:"इसी तरह के काम के लिए संबंधित टूल देखें।", read:"गाइड पढ़ें", all:"सभी टूल",
    why:(n,d,c)=>n+" एक खास काम के लिए बनाया गया है: "+d+" इसे ब्राउज़र में सीधे उपयोग किया जा सकता है, इसलिए अलग डेस्कटॉप सॉफ़्टवेयर इंस्टॉल करने की ज़रूरत नहीं होती। यह "+c+" श्रेणी का हिस्सा है और दूसरे ऑनलाइन टूल के साथ भी उपयोगी हो सकता है।",
    prepare:(n)=>"शुरू करने से पहले तय करें कि आपको कैसा परिणाम चाहिए। जिस वेबसाइट, ग्राहक या सेवा को आप फ़ाइल भेजेंगे, उसकी फ़ाइल प्रकार, आकार और फ़ॉर्मैट संबंधी शर्तें जाँच लें। ज़रूरी मूल फ़ाइल की एक सुरक्षित कॉपी रखें। कई फ़ाइलों पर काम करने से पहले एक नमूने पर परीक्षण करें।",
    use:(n)=>"टूल खोलें और माँगा गया टेक्स्ट, मान या फ़ाइल जोड़ें। शुरू करने से पहले उपलब्ध विकल्पों को पढ़ें और स्क्रीन पर दिए निर्देशों का पालन करें। प्रक्रिया पूरी होने पर प्रीव्यू या आउटपुट में परिणाम जाँचें और डाउनलोड या कॉपी विकल्प का उपयोग करें। परिणाम सही न हो तो एक बार में केवल एक सेटिंग बदलें और मूल इनपुट से दोबारा प्रयास करें।",
    check:(n)=>"सिर्फ यह न देखें कि प्रक्रिया पूरी हुई या नहीं; यह भी जाँचें कि परिणाम आपके उद्देश्य के अनुसार है। गायब सामग्री, गलत फ़ॉर्मैट, बदली हुई माप या अप्रत्याशित बदलावों पर ध्यान दें। यदि परिणाम किसी दूसरी वेबसाइट या ऐप में इस्तेमाल होना है, तो संभव हो तो वहाँ भी जाँच करें।",
    workflow:(n)=>"यदि आप यह काम बार-बार करते हैं, तो सफल सेटिंग और इनपुट की जानकारी लिखकर रखें। इससे अगली बार समान परिणाम पाना आसान होगा। मूल फ़ाइल को ओवरराइट न करें और तैयार फ़ाइल को पहचानने योग्य नाम से सेव करें।",
    caution:(n)=>"ब्राउज़र टूल उस वेबसाइट या सेवा के सभी नियम नहीं जान सकता जहाँ आप परिणाम का उपयोग करेंगे। फ़ाइल प्रकार, आकार, फ़ॉर्मैट और अनुकूलता की शर्तें अलग से जाँचें। महत्वपूर्ण व्यावसायिक, वित्तीय या तकनीकी सामग्री का उपयोग करने से पहले परिणाम की पुष्टि करें और मूल कॉपी सुरक्षित रखें।",
    privacyText:"Quicktoolls के टूल इनपुट को आपके ब्राउज़र में प्रोसेस करने के लिए बनाए गए हैं। पासवर्ड, API सीक्रेट, भुगतान विवरण या गोपनीय जानकारी दर्ज करने से पहले सुनिश्चित करें कि यह प्रक्रिया उस जानकारी के लिए उपयुक्त है। साझा डिवाइस पर काम पूरा होने के बाद अपना सत्र बंद करें।",
    faqs:[
      ["क्या यह टूल मुफ़्त है?","हाँ। आप Quicktoolls खाता बनाए बिना ब्राउज़र में इसका उपयोग कर सकते हैं।"],
      ["क्या मुझे कोई सॉफ़्टवेयर इंस्टॉल करना होगा?","नहीं। JavaScript सक्षम आधुनिक ब्राउज़र पर्याप्त है।"],
      ["क्या दूसरी वेबसाइट परिणाम को स्वीकार करेगी?","इसकी गारंटी नहीं है। भेजने से पहले संबंधित वेबसाइट की फ़ाइल, फ़ॉर्मैट और गुणवत्ता संबंधी शर्तें जाँचें।"],
      ["क्या यह मोबाइल पर काम करता है?","हाँ। यह आधुनिक मोबाइल और डेस्कटॉप ब्राउज़र के लिए बनाया गया है। बड़ी फ़ाइलों को पुराने डिवाइस पर प्रोसेस होने में अधिक समय लग सकता है।"]
    ]
  }

};

function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function slug(v){return String(v).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");}
function words(v){return String(v||"").trim().split(/\s+/).filter(Boolean).length;}
function clean(v){return String(v||"").replace(/\s+/g," ").trim();}
function toolName(tool,locale){
  const pair=TOOL_TRANSLATIONS[locale]&&TOOL_TRANSLATIONS[locale].tools&&TOOL_TRANSLATIONS[locale].tools[tool.id];
  return pair&&pair[0]||tool.name;
}
function toolDesc(tool,locale){
  const pair=TOOL_TRANSLATIONS[locale]&&TOOL_TRANSLATIONS[locale].tools&&TOOL_TRANSLATIONS[locale].tools[tool.id];
  return pair&&pair[1]||tool.desc;
}
function editorial(tool,locale){
  if(locale==="en") return sourceContent[tool.id]||{};
  return (CONTENT_TRANSLATIONS[locale]&&CONTENT_TRANSLATIONS[locale][tool.id])||{};
}
function list(v){return Array.isArray(v)?v.filter(x=>typeof x==="string"&&x.trim()):String(v||"").split("|").filter(Boolean);}
function categoryName(tool,locale){
  const c=registry.catInfo&&registry.catInfo[tool.cat];
  if(locale==="ar") { const arNames={text:"أدوات النصوص",dev:"أدوات المطورين",calc:"الحاسبات",conv:"أدوات التحويل",time:"التاريخ والوقت",design:"أدوات التصميم",image:"أدوات الصور",pdf:"أدوات PDF",data:"أدوات البيانات",life:"أدوات يومية",productivity:"أدوات الإنتاجية"}; return arNames[tool.cat]||"الأدوات"; }
  const names={
    en:{text:"text tools",dev:"developer tools",calc:"calculators",conv:"converters",time:"date and time tools",design:"design tools",image:"image tools",pdf:"PDF tools",data:"data tools",life:"everyday tools",productivity:"productivity tools"},
    es:{text:"herramientas de texto",dev:"herramientas para desarrolladores",calc:"calculadoras",conv:"convertidores",time:"herramientas de fecha y hora",design:"herramientas de diseño",image:"herramientas de imagen",pdf:"herramientas PDF",data:"herramientas de datos",life:"herramientas cotidianas",productivity:"herramientas de productividad"}
  };
  if(locale==="hi") { const hiNames={text:"टेक्स्ट टूल",dev:"डेवलपर टूल",calc:"कैलकुलेटर",conv:"कन्वर्टर",time:"तारीख और समय टूल",design:"डिज़ाइन टूल",image:"इमेज टूल",pdf:"PDF टूल",data:"डेटा टूल",life:"दैनिक उपयोग के टूल",productivity:"उत्पादकता टूल"}; return hiNames[tool.cat]||"टूल"; }
  return names[locale]&&names[locale][tool.cat]||tool.cat;
}
function articleIllustration(tool,locale){
  const id=String(tool.id||"tool"), hash=Array.from(id).reduce((n,ch)=>((n*31)+ch.charCodeAt(0))>>>0,7);
  const hue=hash%360, hue2=(hue+52)%360, cat=tool.cat||"text";
  let glyph="";
  if(cat==="pdf") glyph='<path d="M31 15h25l12 12v34H31z" fill="#fff" stroke="#64748b" stroke-width="2"/><path d="M56 15v13h12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><path d="M39 38h21M39 46h21M39 54h14" stroke="#64748b" stroke-width="3" stroke-linecap="round"/><rect x="8" y="42" width="28" height="20" rx="6" fill="#ef4444"/><text x="22" y="56" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">PDF</text>';
  else if(cat==="image") glyph='<rect x="24" y="14" width="48" height="48" rx="8" fill="#fff" stroke="#64748b" stroke-width="2"/><circle cx="58" cy="28" r="5" fill="#f59e0b"/><path d="M28 54 42 38l9 9 8-8 9 15z" fill="#22c55e"/><path d="M13 24h17M13 31h11" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>';
  else if(cat==="dev") glyph='<rect x="18" y="16" width="60" height="46" rx="9" fill="#0f172a"/><path d="m39 30-9 9 9 9M57 30l9 9-9 9M52 27l-8 24" stroke="#67e8f9" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  else if(cat==="calc") glyph='<rect x="23" y="10" width="50" height="58" rx="9" fill="#fff" stroke="#64748b" stroke-width="2"/><rect x="31" y="18" width="34" height="11" rx="3" fill="#dbeafe"/><g fill="#6366f1"><rect x="31" y="36" width="8" height="8" rx="2"/><rect x="45" y="36" width="8" height="8" rx="2"/><rect x="59" y="36" width="8" height="8" rx="2"/><rect x="31" y="50" width="8" height="8" rx="2"/><rect x="45" y="50" width="8" height="8" rx="2"/><rect x="59" y="50" width="8" height="8" rx="2"/></g>';
  else if(cat==="time") glyph='<circle cx="48" cy="39" r="27" fill="#fff" stroke="#64748b" stroke-width="2.5"/><path d="M48 23v17l12 8" stroke="#0ea5e9" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M38 8h20" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>';
  else if(cat==="design") glyph='<path d="M48 12c-19 0-34 13-34 30 0 13 9 23 22 23h6c5 0 8-5 5-9-3-4 0-8 5-8h8c11 0 18-8 18-18 0-10-13-18-30-18z" fill="#fff" stroke="#64748b" stroke-width="2"/><circle cx="32" cy="32" r="4" fill="#ef4444"/><circle cx="47" cy="24" r="4" fill="#f59e0b"/><circle cx="63" cy="32" r="4" fill="#22c55e"/>';
  else if(cat==="conv") glyph='<path d="M20 25h48M59 16l9 9-9 9M76 52H28M37 43l-9 9 9 9" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="39" r="29" fill="none" stroke="#64748b" stroke-width="2"/>';
  else if(cat==="data") glyph='<rect x="17" y="17" width="62" height="45" rx="7" fill="#fff" stroke="#64748b" stroke-width="2"/><path d="M17 31h62M37 31v31M58 31v31M17 46h62" stroke="#94a3b8" stroke-width="2"/><rect x="21" y="21" width="54" height="6" rx="2" fill="#22c55e"/>';
  else glyph='<rect x="20" y="14" width="56" height="50" rx="9" fill="#fff" stroke="#64748b" stroke-width="2"/><path d="M31 28h34M31 38h34M31 48h23" stroke="#6366f1" stroke-width="3" stroke-linecap="round"/><circle cx="66" cy="56" r="9" fill="#22c55e"/><path d="m62 56 3 3 5-6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>';
  const labels={"compress-image-to-50kb":"50KB","compress-image-to-100kb":"100KB","word-counter":"123","case-converter":"Aa","text-diff":"±","json-formatter":"{}","base64":"64","url-codec":"URL","password-generator":"•••","pdf-merge":"PDF+","pdf-page-numbers":"1 2 3","pdf-watermark":"WM","pdf-to-jpg":"JPG","images-to-pdf":"IMG","qr-code-generator":"QR","png-to-webp":"WEBP","sql-formatter":"SQL","xml-formatter":"XML","html-minifier":"HTML","css-minifier":"CSS","image-resizer":"↔","image-crop-rotate":"↻","image-watermark":"WM","sign-pdf":"✎","ocr-pdf":"OCR"}; const label=labels[id]||String(id).replace(/[^a-z0-9]/gi,"").slice(0,5).toUpperCase();
  return '<svg class="article-art" viewBox="0 0 96 76" role="img" aria-label="'+esc(toolName(tool,locale||"en"))+'" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-'+esc(id)+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl('+hue+' 85% 94%)"/><stop offset="1" stop-color="hsl('+hue2+' 85% 88%)"/></linearGradient></defs><rect x="1" y="1" width="94" height="74" rx="16" fill="url(#g-'+esc(id)+')"/><circle cx="79" cy="15" r="7" fill="hsl('+hue+' 78% 70%)" opacity=".55"/><circle cx="13" cy="63" r="5" fill="hsl('+hue2+' 78% 62%)" opacity=".45"/>'+glyph+'<rect x="58" y="55" width="32" height="15" rx="5" fill="#fff" stroke="hsl('+hue+' 55% 65%)"/><text x="74" y="65.5" text-anchor="middle" font-size="7" font-weight="800" fill="#334155">'+esc(label)+'</text></svg>';
}
function articleAlternateLinks(toolId){
  const locales=QT_SEO_LOCALE_ORDER.slice();
  if(isHindiEditorialReady(toolId)) locales.push("hi");
  const links=locales.map(locale=>{
    const prefix=locale==="en"?"":"/"+locale;
    return '<link rel="alternate" hreflang="'+esc(locale)+'" href="'+BASE+prefix+'/articles/'+esc(articleSlug(toolId))+'/">';
  }).join("");
  return links+'<link rel="alternate" hreflang="x-default" href="'+BASE+'/articles/'+esc(articleSlug(toolId))+'/">';
}
function hubAlternateLinks(){
  return QT_SEO_LOCALE_ORDER.map(locale=>{
    const prefix=locale==="en"?"":"/"+locale;
    return '<link rel="alternate" hreflang="'+esc(locale)+'" href="'+BASE+prefix+'/articles/">';
  }).join("");
}
const hindiArticleExtras = {
  "compress-image-to-50kb": {
    tips: "50 KB की सीमा वाले ऑनलाइन फ़ॉर्म के लिए पहले फोटो को सही अनुपात में क्रॉप करें। चेहरे या दस्तावेज़ का ज़रूरी हिस्सा बीच में रखें और डाउनलोड के बाद फ़ाइल का वास्तविक आकार जाँचें।",
    workflow: "अगर पोर्टल 50 KB से बड़ी फ़ाइल अस्वीकार करता है, तो पहले 50 KB वाला परिणाम आज़माएँ। अक्षर या चेहरा धुंधला दिखे तो मूल फोटो से दोबारा शुरू करें; बार-बार संपीड़ित की गई कॉपी इस्तेमाल न करें।",
    privacy: "यह टूल इमेज को ब्राउज़र में प्रोसेस करता है। पहचान-पत्र या निजी फोटो चुनते समय डाउनलोड की गई कॉपी सही फ़ोल्डर में रखें और सार्वजनिक या साझा कंप्यूटर पर फ़ाइल खुली न छोड़ें।"
  },
  "compress-image-to-100kb": {
    tips: "100 KB की सीमा के लिए फोटो का विषय और पढ़ने योग्य विवरण बनाए रखें। अनावश्यक खाली किनारे हटाने से गुणवत्ता बहुत कम किए बिना फ़ाइल छोटी हो सकती है।",
    workflow: "पहले 100 KB वाला परिणाम डाउनलोड करें और उसे उसी फ़ॉर्म या वेबसाइट पर जाँचें जहाँ भेजना है। यदि पोर्टल फिर भी मना करे, तो उसकी बताई गई अधिकतम चौड़ाई, ऊँचाई और फ़ॉर्मैट की शर्तें देखें।",
    privacy: "इमेज ब्राउज़र में प्रोसेस होती है। निजी तस्वीरों को डाउनलोड करने के बाद सुरक्षित रखें और साझा डिवाइस पर काम पूरा होने पर स्थानीय डाउनलोड की गई कॉपी भी हटा दें।"
  },
  "compress-pdf-to-100kb": {
    tips: "100 KB का PDF लक्ष्य बहुत छोटा है, खासकर स्कैन किए गए दस्तावेज़ों के लिए। अनावश्यक पेज हटाएँ और परिणाम में नाम, तारीख, मुहर तथा छोटे अक्षर पढ़े जा सकते हैं या नहीं, यह ज़रूर देखें।",
    workflow: "डाउनलोड की गई PDF को खोलकर हर पेज की जाँच करें, केवल फ़ाइल का आकार न देखें। यदि पाठ पढ़ना मुश्किल हो जाए, तो मूल PDF रखें और अधिक उपयुक्त आकार सीमा या साफ़ स्कैन का उपयोग करें।",
    privacy: "दस्तावेज़ ब्राउज़र में प्रोसेस होता है। आधार, पासपोर्ट, बैंक या अन्य निजी दस्तावेज़ों की मूल और संपीड़ित कॉपी सुरक्षित रखें; सार्वजनिक कंप्यूटर पर उन्हें खुला न छोड़ें।"
  },
  "compress-pdf-to-200kb": {
    tips: "200 KB की सीमा वाले आवेदन के लिए पहले अनावश्यक पेज हटाएँ और फिर संपीड़न करें। दस्तावेज़ के छोटे अक्षर, हस्ताक्षर और मुहर स्पष्ट रहने चाहिए।",
    workflow: "तैयार PDF खोलकर पेजों की संख्या और पढ़ने की स्पष्टता जाँचें। जिस सरकारी, शैक्षणिक या नौकरी पोर्टल पर फ़ाइल भेजनी है, उसकी आकार सीमा और PDF संबंधी शर्तें अलग से देखें।",
    privacy: "PDF ब्राउज़र में प्रोसेस होती है। पहचान और वित्तीय दस्तावेज़ों को सुरक्षित स्थान पर रखें और साझा डिवाइस पर डाउनलोड की गई फ़ाइल हटाना न भूलें।"
  },
  "pdf-merge": {
    tips: "PDF जोड़ने से पहले फ़ाइलों को सही क्रम में नाम दें या सूची में उनका क्रम जाँचें। अलग-अलग दस्तावेज़ों को मिलाने पर पेज आकार और दिशा में अंतर हो सकता है।",
    workflow: "मर्ज की गई PDF खोलें, पहले और आख़िरी पेज सहित बीच के पेज भी देखें। सुनिश्चित करें कि कोई पेज छूटा, दोहराया या गलत क्रम में शामिल नहीं हुआ।",
    privacy: "मर्ज की जाने वाली PDF ब्राउज़र में प्रोसेस होती हैं। संवेदनशील दस्तावेज़ों को केवल भरोसेमंद डिवाइस पर मिलाएँ और अंतिम फ़ाइल को सुरक्षित स्थान पर सेव करें।"
  },
  "pdf-to-jpg": {
    tips: "PDF को JPG में बदलते समय पेज की पठनीयता पर ध्यान दें। टेक्स्ट वाले पेजों को खोलकर छोटे अक्षर और तालिकाएँ स्पष्ट हैं या नहीं, यह जाँचें।",
    workflow: "बदली गई JPG इमेजों की संख्या PDF के पेजों से मिलाएँ और सही पेज की तस्वीर खोलें। यदि कई पेज हैं, तो फ़ाइलों को क्रम से रखें ताकि साझा करते समय उनका क्रम न बदले।",
    privacy: "PDF पेजों की इमेज ब्राउज़र में तैयार होती हैं। निजी दस्तावेज़ों से बनी JPG फ़ाइलें भी संवेदनशील हो सकती हैं; उन्हें सार्वजनिक लिंक या साझा फ़ोल्डर में रखने से बचें।"
  },
  "images-to-pdf": {
    tips: "इमेज से PDF बनाने से पहले तस्वीरों का क्रम तय करें और हर इमेज की दिशा जाँचें। दस्तावेज़ की फोटो लेते समय पूरा पेज फ्रेम में रखें और किनारों को न काटें।",
    workflow: "PDF बनने के बाद पेजों का क्रम, दिशा और पढ़ने योग्य आकार जाँचें। यदि रसीदें या फॉर्म जोड़ रहे हैं, तो सुनिश्चित करें कि सभी आवश्यक पेज शामिल हैं।",
    privacy: "चुनी गई इमेज ब्राउज़र में PDF में बदली जाती हैं। पहचान-पत्र, रसीदों या निजी कागज़ात से बनी PDF को सुरक्षित रखें और साझा करने से पहले प्राप्तकर्ता की पुष्टि करें।"
  },
  "heic-to-jpg": {
    tips: "iPhone से आई HEIC फोटो को JPG में बदलने के बाद रंग, क्रॉप और तस्वीर की स्पष्टता जाँचें। JPG अधिक वेबसाइटों और ऐप्स के साथ संगत हो सकता है, लेकिन यह फ़ॉर्मैट पारदर्शिता नहीं रखता।",
    workflow: "डाउनलोड की गई JPG को उस वेबसाइट या ऐप में खोलकर देखें जहाँ उसका उपयोग करना है। मूल HEIC फ़ाइल को तब तक रखें जब तक यह पुष्टि न हो जाए कि JPG सही काम कर रही है।",
    privacy: "HEIC फोटो ब्राउज़र में JPG में बदली जाती है। निजी मोबाइल तस्वीरों को सुरक्षित रखें और सार्वजनिक डिवाइस पर रूपांतरण के बाद डाउनलोड की गई कॉपी हटाएँ।"
  },
  "image-resizer": {
    tips: "इमेज का आकार बदलने से पहले तय करें कि उसे प्रोफ़ाइल फोटो, वेबसाइट बैनर या प्रिंट में इस्तेमाल करना है। चौड़ाई और ऊँचाई का अनुपात बनाए रखें ताकि चेहरा या लोगो खिंचा हुआ न दिखे।",
    workflow: "नई इमेज को डाउनलोड करके उसके पिक्सेल आयाम और फ़ाइल आकार जाँचें। वेबसाइट के लिए छोटा आकार उपयोगी हो सकता है, लेकिन प्रिंट के लिए पर्याप्त रिज़ॉल्यूशन वाली मूल कॉपी रखें।",
    privacy: "तस्वीर ब्राउज़र में आकार बदलती है। निजी फोटो और पहचान-संबंधी चित्रों की डाउनलोड कॉपी सुरक्षित रखें, खासकर साझा कंप्यूटर पर।"
  },
  "png-to-webp": {
    tips: "PNG को WebP में बदलते समय देखें कि लोगो, टेक्स्ट और पारदर्शी हिस्से सही बने रहें। यदि इमेज में पारदर्शी बैकग्राउंड है, तो आउटपुट को हल्के और गहरे दोनों बैकग्राउंड पर जाँचें।",
    workflow: "WebP फ़ाइल को उस वेबसाइट या ऐप में खोलें जहाँ अपलोड करनी है। यदि पुराना सिस्टम WebP स्वीकार नहीं करता, तो मूल PNG को वैकल्पिक फ़ॉर्मैट के रूप में सुरक्षित रखें।",
    privacy: "रूपांतरण ब्राउज़र में होता है। निजी डिज़ाइन, स्क्रीनशॉट और ब्रांड फ़ाइलों को डाउनलोड करने के बाद सुरक्षित फ़ोल्डर में रखें।"
  },
  "image-crop-rotate": {
    tips: "क्रॉप करते समय मुख्य विषय के चारों ओर थोड़ा खाली स्थान रखें और क्षितिज या दस्तावेज़ की रेखाओं को सीधा करें। सेव करने से पहले देखें कि कोई ज़रूरी किनारा कट तो नहीं गया।",
    workflow: "क्रॉप और रोटेट की गई इमेज को पूरा खोलकर चारों कोने जाँचें। यदि मूल तस्वीर बाद में फिर से संपादित करनी हो सकती है, तो उसे अलग नाम से सुरक्षित रखें।",
    privacy: "तस्वीर आपके ब्राउज़र में संपादित होती है। निजी तस्वीरों को सार्वजनिक डिवाइस पर खुला न छोड़ें और संपादित कॉपी को साझा करने से पहले जाँचें।"
  },
  "image-watermark": {
    tips: "वॉटरमार्क को इतना हल्का रखें कि फोटो का मुख्य विषय दिखाई देता रहे, लेकिन इतना स्पष्ट भी हो कि ब्रांड या मालिकाना जानकारी पढ़ी जा सके। किनारों और छोटे मोबाइल स्क्रीन पर इसकी स्थिति जाँचें।",
    workflow: "वॉटरमार्क वाली इमेज डाउनलोड करने के बाद टेक्स्ट की वर्तनी, लोगो का आकार और उसकी जगह जाँचें। मूल बिना वॉटरमार्क वाली फ़ाइल अलग रखें ताकि भविष्य में बदलाव कर सकें।",
    privacy: "वॉटरमार्क लगाने से पहले सुनिश्चित करें कि इमेज में निजी जानकारी दिखाई नहीं दे रही। ब्राउज़र में तैयार आउटपुट को साझा करने से पहले पूरा चित्र देखें।"
  },
  "pdf-extract-pages": {
    tips: "PDF से पेज निकालते समय पेज नंबर ध्यान से जाँचें। स्क्रीन पर दिखने वाला पेज क्रम और दस्तावेज़ पर छपा हुआ पेज नंबर अलग हो सकता है।",
    workflow: "निकाली गई PDF खोलकर पेजों की संख्या और क्रम की पुष्टि करें। यह भी देखें कि चुने गए पेजों के साथ आवश्यक परिशिष्ट या हस्ताक्षर वाला पेज छूटा तो नहीं।",
    privacy: "निकाले गए पेजों में मूल PDF जैसी ही गोपनीय जानकारी हो सकती है। साझा करने से पहले हर पेज देखें और फ़ाइल सुरक्षित स्थान पर रखें।"
  },
  "pdf-rotate": {
    tips: "PDF घुमाते समय केवल गलत दिशा वाले पेज चुनें। मिश्रित पोर्ट्रेट और लैंडस्केप दस्तावेज़ में सभी पेजों को एक साथ घुमाने से कुछ पेज गलत हो सकते हैं।",
    workflow: "सेव की गई PDF में हर पेज की दिशा जाँचें, विशेषकर स्कैन और हस्ताक्षर वाले पेज। मूल फ़ाइल तब तक रखें जब तक नई कॉपी सही न दिखे।",
    privacy: "PDF ब्राउज़र में संपादित होती है। संवेदनशील दस्तावेज़ों की बदली हुई कॉपी को सुरक्षित रखें और साझा करने से पहले पेजों की समीक्षा करें।"
  },
  "pdf-organize-pages": {
    tips: "पेजों का क्रम बदलने से पहले एक सूची बना लें कि कवर, मुख्य दस्तावेज़, परिशिष्ट और हस्ताक्षर किस क्रम में होने चाहिए।",
    workflow: "व्यवस्थित PDF को शुरू से अंत तक देखें। पेजों की संख्या, क्रम और किसी खाली या दोहराए गए पेज की जाँच करें, फिर ही उसे जमा करें।",
    privacy: "पेज व्यवस्थित करने से दस्तावेज़ की गोपनीयता नहीं बदलती। पहचान-पत्र, अनुबंध और वित्तीय कागज़ात की अंतिम PDF सुरक्षित रखें।"
  },
  "sign-pdf": {
    tips: "PDF पर हस्ताक्षर लगाने से पहले प्राप्तकर्ता की आवश्यकताएँ पढ़ें। कुछ संस्थाएँ केवल डिजिटल हस्ताक्षर या विशेष प्रमाणपत्र स्वीकार करती हैं, जबकि साधारण हस्ताक्षरित PDF पर्याप्त नहीं हो सकती।",
    workflow: "हस्ताक्षर जोड़ने के बाद नाम, तारीख, हस्ताक्षर की जगह और सभी पेज जाँचें। भेजने से पहले पुष्टि करें कि दस्तावेज़ अंतिम है और उसमें बदलाव की ज़रूरत नहीं।",
    privacy: "हस्ताक्षरित PDF कानूनी या व्यक्तिगत जानकारी रख सकती है। इसे केवल सही प्राप्तकर्ता को भेजें और सार्वजनिक लिंक पर अपलोड करने से बचें।"
  },
  "pdf-page-numbers": {
    tips: "पेज नंबर जोड़ते समय कवर पेज और परिशिष्ट की गिनती का नियम तय करें। नंबर को टेक्स्ट, तालिका या हस्ताक्षर के ऊपर न रखें।",
    workflow: "नंबर लगे PDF में पहले, बीच और आख़िरी पेज की जाँच करें। सुनिश्चित करें कि नंबर सही क्रम में हैं और किसी महत्वपूर्ण सामग्री को ढक नहीं रहे।",
    privacy: "पेज नंबर जोड़ने से PDF की सामग्री नहीं बदलनी चाहिए, फिर भी अंतिम फ़ाइल खोलकर सभी पेज जाँचें। निजी दस्तावेज़ सुरक्षित रखें।"
  },
  "pdf-watermark": {
    tips: "PDF वॉटरमार्क के लिए ऐसा रंग और पारदर्शिता चुनें जिससे मूल टेक्स्ट पढ़ा जा सके। 'Draft' या 'प्रति' जैसे शब्दों को मुहर, हस्ताक्षर और तालिकाओं से दूर रखें।",
    workflow: "वॉटरमार्क लगी PDF के कुछ पेज ज़ूम करके देखें। जाँचें कि टेक्स्ट पठनीय है और वॉटरमार्क किसी आवश्यक जानकारी को नहीं ढकता।",
    privacy: "वॉटरमार्क गोपनीयता सुरक्षा या पासवर्ड का विकल्प नहीं है। संवेदनशील PDF साझा करते समय सही अनुमति और सुरक्षित भेजने का तरीका अपनाएँ।"
  },
  "pdf-split-by-size": {
    tips: "PDF को आकार के अनुसार बाँटते समय यह ध्यान रखें कि अंतिम भाग छोटा हो सकता है। अपलोड पोर्टल की प्रति-फ़ाइल सीमा और कुल फ़ाइलों की संख्या भी जाँचें।",
    workflow: "बनी हुई सभी PDF फ़ाइलें खोलें और देखें कि कोई पेज छूटा या दोहराया नहीं गया। फ़ाइलों को 1, 2, 3 जैसे क्रमांक से नाम दें ताकि सही क्रम बना रहे।",
    privacy: "बँटी हुई PDF में भी मूल दस्तावेज़ की निजी जानकारी रहती है। हर भाग को अलग से सुरक्षित रखें और केवल आवश्यक भाग साझा करें।"
  },
  "pdf-metadata-remover": {
    tips: "मेटाडेटा हटाने से पहले समझें कि उसमें लेखक का नाम, शीर्षक, विषय या सॉफ़्टवेयर की जानकारी हो सकती है। यदि दस्तावेज़ में रिकॉर्ड रखने की ज़रूरत है, तो मूल कॉपी सुरक्षित रखें।",
    workflow: "मेटाडेटा हटाने के बाद PDF की सामग्री, पेज और लिंक जाँचें। फ़ाइल की Properties में उपलब्ध विवरण देखकर पुष्टि करें कि अपेक्षित जानकारी हट गई है।",
    privacy: "मेटाडेटा हटाना दस्तावेज़ के अंदर लिखे नाम, पते या दिखाई देने वाले टेक्स्ट को नहीं हटाता। साझा करने से पहले पेजों की सामग्री भी जाँचें।"
  },
  "pdf-flattener": {
    tips: "PDF फ्लैटन करने से पहले सुनिश्चित करें कि फ़ॉर्म फ़ील्ड, टिप्पणियाँ या लेयर अब संपादन योग्य नहीं रहनी चाहिए। मूल फ़ाइल की कॉपी रखें क्योंकि फ्लैटनिंग के बाद बदलाव कठिन हो सकते हैं।",
    workflow: "फ्लैटन की गई PDF खोलकर फ़ॉर्म टेक्स्ट, चेकबॉक्स, हस्ताक्षर और लिंक जाँचें। सुनिश्चित करें कि आवश्यक जानकारी दिखाई दे रही है और पेज सही हैं।",
    privacy: "फ्लैटनिंग दस्तावेज़ को संपादन से सीमित कर सकती है, लेकिन यह पासवर्ड या एन्क्रिप्शन नहीं है। संवेदनशील फ़ाइल को सुरक्षित तरीके से साझा करें।"
  }
};

function buildArticle(tool,locale){
  const t=copy[locale], e=editorial(tool,locale), name=toolName(tool,locale), desc=toolDesc(tool,locale);
  const assetPrefix=locale==="en"?"../../":"../../../";
  const navTools='<div class="nav-tools"><label class="language-picker"><span class="language-label">'+(locale==="hi"?"भाषा":locale==="ar"?"اللغة":locale==="es"?"Idioma":"Language")+'</span><select id="locale-select" data-locale-select aria-label="'+(locale==="hi"?"भाषा":locale==="ar"?"اللغة":locale==="es"?"Idioma":"Language")+'"><option value="en">English</option><option value="ar">العربية</option><option value="es">Español</option><option value="hi">हिन्दी</option></select></label><button type="button" class="icon-btn" id="theme-toggle" aria-label="'+(locale==="hi"?"थीम बदलें":locale==="ar"?"تبديل المظهر":locale==="es"?"Cambiar tema":"Toggle theme")+'" title="'+(locale==="hi"?"थीम बदलें":locale==="ar"?"تبديل المظهر":locale==="es"?"Cambiar tema":"Toggle theme")+'">◐</button></div>';
  if(locale==="ar"){if(!/[\u0600-\u06FF]/.test(name)||!/[\u0600-\u06FF]/.test(desc))throw new Error("Missing Arabic tool metadata: "+tool.id);if(!e||!Array.isArray(e.how)||!e.how.length||!e.who||!e.ex||!e.lim||!Array.isArray(e.faq)||!e.faq.length)throw new Error("Incomplete Arabic editorial translation: "+tool.id);}
  const intro=clean(locale==="en"?(tool.intro||desc):(e.intro||desc)), how=list(e.how), who=clean(e.who), ex=clean(e.ex), lim=clean(e.lim);
  const faq=Array.isArray(e.faq)&&e.faq.length?e.faq:t.faqs;
  const category=categoryName(tool,locale);
  const keywords=clean(tool.kw||"").split(",").map(x=>x.trim()).filter(Boolean);
  const title=locale==="ar"?"كيفية استخدام "+name+" | دليل عملي":locale==="es"?"Cómo usar "+name+" | Guía práctica":locale==="hi"?name+" का उपयोग कैसे करें | आसान गाइड":"How to Use "+name+" | Practical Guide";
  const metaBase=locale==="ar"?"تعرف على طريقة "+name+" خطوة بخطوة. "+desc:locale==="es"?"Aprende a utilizar "+name+" paso a paso. "+desc:locale==="hi"?name+" का उपयोग करने का तरीका जानें। "+desc:"Learn how to use "+name+" step by step. "+desc;
  const meta=metaBase.length>158?metaBase.slice(0,155).replace(/\s+\S*$/,"")+"…":metaBase;
  const canonical=BASE+(locale==="en"?"":"/"+locale)+"/articles/"+articleSlug(tool.id)+"/";
  const howSteps=how.length?how:[desc,intro,t.use(name)];
  const related=(tool.related||[]).filter(id=>tools.some(x=>x.id===id)).slice(0,4);
  const relatedLinks=related.map(id=>{
    const r=tools.find(x=>x.id===id), label=toolName(r,locale);
    const toolLink='<a href="'+(locale==="en"?"":"/"+locale)+'/tools/'+esc(id)+'/">'+esc(label)+'</a>';
    const guideLink=locale==="hi" && isHindiEditorialReady(id)
      ? ' <span aria-hidden="true">·</span> <a class="related-guide-link" href="/hi/articles/'+esc(articleSlug(id))+'/">गाइड पढ़ें</a>'
      : "";
    return '<li>'+toolLink+guideLink+'</li>';
  }).join("");
  const section=(heading,body)=>'<section><h2>'+esc(heading)+'</h2>'+body+'</section>';
  const p=(v)=>'<p>'+(locale==="ar"?esc(v).replace(/([A-Za-z][A-Za-z0-9_./:+%-]*(?:\s+[A-Za-z][A-Za-z0-9_./:+%-]*)*)/g,'<bdi dir="ltr">$1</bdi>'):esc(v))+'</p>';
  const steps='<ol>'+howSteps.slice(0,6).map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol>';
  const audience=who||t.why(name,desc,category);
  const example=ex|| (locale==="ar"?"على سبيل المثال، استخدم "+name+" عندما تحتاج إلى "+desc+"، ثم افحص الناتج قبل مشاركته أو استخدامه في خطوة أخرى.":locale==="es"?"Por ejemplo, utiliza "+name+" cuando necesites "+desc+" y revisa el resultado antes de compartirlo o utilizarlo en otro paso.":locale==="hi"?"उदाहरण के लिए, "+desc+" की आवश्यकता होने पर "+name+" का उपयोग करें। परिणाम साझा करने या अगले काम में इस्तेमाल करने से पहले उसकी जाँच करें।":"For example, use "+name+" when you need to "+desc+" and review the result before sharing it or using it in another step.");
  const limitation=lim||t.caution(name);
  const hindiExtra=locale==="hi"?(hindiArticleExtras[tool.id]||{}):{};
  const tipsText=hindiExtra.tips||t.check(name);
  const workflowText=hindiExtra.workflow||t.workflow(name);
  const privacyText=hindiExtra.privacy||t.privacyText;
  const toolPath=(locale==="en"?"":"/"+locale)+"/tools/"+tool.id+"/";
  const embeddedTool='<section class="article-tool-launch" id="article-tool"><h2>'+(locale==="ar"?"جرّب الأداة الآن":locale==="es"?"Prueba la herramienta":locale==="hi"?"टूल अभी आज़माएँ":"Try the tool now") +'</h2><p>'+(locale==="ar"?"اضغط على الأيقونة لفتح الأداة واستخدامها مباشرة.":locale==="es"?"Pulsa el icono para abrir y utilizar la herramienta.":locale==="hi"?"टूल खोलने और इस्तेमाल करने के लिए आइकन पर क्लिक करें।":"Click the icon to open and use the tool.") +'</p><a class="article-tool-icon" href="'+esc(toolPath)+'" aria-label="'+esc(t.open)+" — "+esc(name)+'" title="'+esc(t.open)+" — "+esc(name)+'"><svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect x="7" y="7" width="50" height="50" rx="15" fill="currentColor" opacity=".12"/><path d="M37 10 18 35h13l-4 19 20-27H34l3-17Z" fill="currentColor"/></svg><span>'+esc(t.open)+'</span></a></section>';
  const faqHtml=faq.slice(0,5).map(pair=>'<details><summary>'+esc(pair[0])+'</summary><p>'+esc(pair[1])+'</p></details>').join("");
  const faqSchema={"@type":"FAQPage","mainEntity":faq.slice(0,5).map(pair=>({"@type":"Question","name":pair[0],"acceptedAnswer":{"@type":"Answer","text":pair[1]}}))};
  const articleSchema={"@context":"https://schema.org","@type":"Article","headline":title,"description":meta,"inLanguage":locale,"mainEntityOfPage":canonical,"author":{"@type":"Organization","name":"Quicktoolls"},"publisher":{"@type":"Organization","name":"Quicktoolls"}};
  const schema=JSON.stringify([articleSchema,faqSchema]).replace(/</g,"\\u003c");
  const html='<!doctype html><html lang="'+locale+'" dir="'+(locale==="ar"?"rtl":"ltr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="'+(locale==="hi"?(isHindiEditorialReady(tool.id)?"index,follow,max-image-preview:large":"noindex,follow"):"index,follow,max-image-preview:large")+'"><title>'+esc(title)+'</title><meta name="description" content="'+esc(meta)+'"><link rel="canonical" href="'+esc(canonical)+'">'+articleAlternateLinks(tool.id)+'<meta property="og:type" content="article"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(meta)+'"><meta property="og:url" content="'+esc(canonical)+'"><link rel="stylesheet" href="'+(locale==="en"?"../../":"../../../")+'style.css"><script type="application/ld+json">'+schema+'</script><style>.guide{max-width:900px;margin:auto;padding:36px 20px 72px}.guide h1{font-size:clamp(2rem,5vw,2.8rem);line-height:1.2}.guide p,.guide li{line-height:1.85}.guide p{color:var(--muted)}.guide section{margin:28px 0}.guide .intro{font-size:1.12rem}.guide .support{padding:16px;border:1px dashed var(--border);border-radius:14px;text-align:center}.guide .article-tool-launch{margin:36px 0;padding:24px;border:1px solid var(--border);border-radius:18px;background:var(--surface);text-align:center}.guide .article-tool-icon{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-width:150px;padding:16px 24px;border:1px solid var(--border);border-radius:18px;background:var(--surface-2);color:var(--primary);font-weight:800;text-decoration:none;transition:transform .18s,box-shadow .18s}.guide .article-tool-icon:hover{transform:translateY(-3px);box-shadow:var(--shadow-md)}.guide .article-tool-icon svg{width:64px;height:64px}.guide details{padding:14px 0;border-bottom:1px solid var(--border)}.guide summary{cursor:pointer;font-weight:700}.guide .crumb{font-size:.9rem}.guide .related a{margin-inline-end:14px}.guide-visual{display:flex;align-items:center;gap:20px;padding:18px;margin:18px 0 24px;border:1px solid var(--border);border-radius:20px;background:var(--surface-2)}.guide-visual .article-art{display:block;width:150px;height:118px;flex:0 0 150px}.guide-visual-copy{min-width:0}.guide-visual-copy p{margin:6px 0 0}.guide-visual-copy h1{margin-top:0}@media(max-width:650px){.guide .guide-cta{align-items:stretch;flex-wrap:wrap}.guide .guide-cta .article-cta-link{width:100%;box-sizing:border-box}.guide-visual{align-items:flex-start;flex-direction:column}.guide-visual .article-art{width:120px;height:94px;flex-basis:94px}}</style></head><body><header class="site"><div class="w nav"><a class="logo" href="'+(locale==="en"?"/":"/"+locale+"/")+'"><span class="logo-mark" aria-hidden="true">'+(locale==="en"?"🔧":"🔧")+'</span><span>Quick<b>toolls</b></span></a><nav class="nav-links"><a href="'+(locale==="en"?"/":"/"+locale+"/")+'">'+esc(t.all)+'</a><a href="'+(locale==="en"?"/articles/":"/"+locale+"/articles/")+'">'+esc(t.crumb)+'</a></nav>'+navTools+'</div></header><main class="guide" dir="'+(locale==="ar"?"rtl":"ltr")+'"><p class="crumb"><a href="'+(locale==="en"?"/articles/":"/"+locale+"/articles/")+'">'+esc(t.crumb)+'</a> / '+esc(category)+'</p><p class="article-label">Quicktoolls · '+esc(t.label)+'</p><div class="guide-visual">'+articleIllustration(tool,locale)+'<div class="guide-visual-copy"><h1>'+esc(title.replace(" | Practical Guide","").replace(" | Guía práctica",""))+'</h1><p class="intro">'+esc(desc)+'</p></div></div>'+section(locale==="ar"?"ما الذي تفعله الأداة؟":locale==="es"?"¿Qué hace esta herramienta?":locale==="hi"?"यह टूल क्या करता है?":"What does this tool do?",p(intro)+p(t.why(name,desc,category)))+section(t.steps,p(t.prepare(name))+steps+p(t.use(name)))+section(t.audience,p(audience))+section(t.example,p(example))+section(t.tips,p(tipsText)+p(workflowText))+section(t.limits,p(lim||t.caution(name))+p(t.caution(name)))+section(t.privacy,p(privacyText))+section(t.faq,faqHtml)+embeddedTool+(related.length?section(t.related,'<p>'+esc(t.relatedIntro)+'</p><ul class="related">'+relatedLinks+'</ul>'):"")+'<section class="support" aria-label="'+esc(t.ad)+'"><strong>'+esc(t.ad)+'</strong><p>'+esc(t.support)+'</p></section></main><footer class="site"><div class="w"><p>Quicktoolls · '+esc(t.crumb)+'</p></div></footer><script src="'+assetPrefix+'theme.js"></script><script src="'+assetPrefix+'locales.js"></script><script src="'+assetPrefix+'ui.js"></script></body></html>';
  const count=words(html.replace(/<[^>]+>/g," "));
  if(count<230) throw new Error("Article content too short for "+locale+"/"+tool.id+": "+count);
  return {html,title,meta,count,canonical};
}
function card(tool,locale){
  const name=toolName(tool,locale), desc=toolDesc(tool,locale), tag=categoryName(tool,locale);
  return '<article class="article-card"><a class="article-card-main" href="'+esc(articleSlug(tool.id))+'/">'+articleIllustration(tool,locale)+'<span class="article-card-copy"><span class="article-card-tag">'+esc(tag)+'</span><strong>'+esc(locale==="ar"?"كيفية استخدام "+name:locale==="es"?"Cómo usar "+name:locale==="hi"?name+" का उपयोग कैसे करें":"How to use "+name)+'</strong><span class="article-card-desc">'+esc(desc)+'</span></span></a></article>';
}
function hub(locale){
  const t=copy[locale], prefix=locale==="en"?"":"/"+locale;
  const assetPrefix=locale==="en"?"../":"../../";
  const navTools='<div class="nav-tools"><label class="language-picker"><span class="sr-only">Language</span><select id="locale-select" data-locale-select aria-label="Language"><option value="en">English</option><option value="ar">العربية</option><option value="es">Español</option><option value="hi">हिन्दी</option></select></label><button type="button" class="icon-btn" id="theme-toggle" aria-label="Toggle theme" title="Toggle theme">◐</button></div>';
  const cards=tools.map(tool=>card(tool,locale)).join("\n");
  return '<!doctype html><html lang="'+locale+'" dir="'+(locale==="ar"?"rtl":"ltr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="'+(locale==="hi"?"noindex,follow":"index,follow")+'"><title>'+esc(t.hubTitle)+' | Quicktoolls</title><meta name="description" content="'+esc(t.hubIntro)+'"><link rel="canonical" href="'+BASE+prefix+'/articles/">'+hubAlternateLinks()+'<link rel="stylesheet" href="'+(locale==="en"?"../":"../../")+'style.css"><style>.article-hub{max-width:1120px;margin:auto;padding:40px 20px 72px}.article-hero{padding:clamp(24px,5vw,44px);border:1px solid var(--border);border-radius:24px;background:var(--surface)}.article-hero h1{font-size:clamp(2rem,5vw,3rem)}.article-hero p{max-width:760px;line-height:1.8;color:var(--muted)}.article-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px;margin-top:26px}.article-card{display:block;padding:16px;border:1px solid var(--border);border-radius:18px;background:var(--surface);color:var(--text);min-height:132px;transition:transform .18s,border-color .18s,box-shadow .18s}.article-card:hover{border-color:color-mix(in srgb,var(--primary) 45%,var(--border));transform:translateY(-2px);box-shadow:var(--shadow-md)}.article-card-main{display:grid;grid-template-columns:88px minmax(0,1fr);align-items:center;gap:13px;min-width:0;width:100%;color:inherit;text-decoration:none}.article-art{display:block;flex:0 0 88px;width:88px;height:76px;border-radius:14px}.article-card-copy{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0;text-align:start;overflow-wrap:anywhere}.article-card-copy strong{font-size:1rem;line-height:1.5;color:var(--text);overflow-wrap:anywhere}.article-card-tag{font-size:.76rem;color:var(--primary);font-weight:700}.article-card-desc{font-size:.88rem;color:var(--muted);line-height:1.65;overflow-wrap:anywhere}.guide-visual{display:flex;align-items:center;gap:20px;padding:18px;margin:18px 0 24px;border:1px solid var(--border);border-radius:20px;background:var(--surface-2)}.guide-visual .article-art{width:150px;height:118px;flex-basis:150px}.guide-visual-copy{min-width:0}.guide-visual-copy p{margin:6px 0 0}@media(max-width:600px){.article-grid{grid-template-columns:1fr}.article-card{min-height:0}.article-card-main{grid-template-columns:84px minmax(0,1fr);gap:12px}.article-art{flex-basis:84px;width:84px;height:72px}.guide-visual{align-items:flex-start;flex-direction:column}.guide-visual .article-art{width:120px;height:94px;flex-basis:94px}}</style></head><body><header class="site"><div class="w nav"><a class="logo" href="'+prefix+'/"><span class="logo-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/></svg></span><span>Quick<b>toolls</b></span></a><nav class="nav-links"><a href="'+prefix+'/">'+esc(t.all)+'</a><a href="'+prefix+'/articles/">'+esc(t.crumb)+'</a></nav>'+navTools+'</div></header><main class="article-hub"><section class="article-hero"><p class="article-label">Quicktoolls · '+esc(t.label)+'</p><h1>'+esc(t.hubTitle)+'</h1><p>'+esc(t.hubIntro)+'</p></section><section class="article-grid" aria-label="'+esc(t.hubTitle)+'">'+cards+'</section></main><footer class="site"><div class="w"><p>Quicktoolls · '+esc(t.hubTitle)+'</p></div></footer><script src="'+assetPrefix+'theme.js"></script><script src="'+assetPrefix+'locales.js"></script><script src="'+assetPrefix+'ui.js"></script></body></html>';
}
const missing=tools.filter(tool=>!existingIds.has(tool.id));
const allSlugs=tools.map(t=>t.id);
for(const locale of ["en","ar","es","hi"]){
  const root=locale==="en"?ROOT:path.join(ROOT,locale);
  const articleRoot=path.join(root,"articles");
  fs.mkdirSync(articleRoot,{recursive:true});
  for(const tool of (locale==="hi"?tools:missing)){
    const built=buildArticle(tool,locale);
    const dest=path.join(articleRoot,articleSlug(tool.id),"index.html");
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    fs.writeFileSync(dest,built.html,"utf8");
  }
  fs.writeFileSync(path.join(articleRoot,"index.html"),hub(locale),"utf8");
}
/* Existing guides are preserved as authored, but their alternate links must include Hindi
   whenever a reviewed Hindi version is eligible for indexing. */
for(const tool of tools){
  if(!isHindiEditorialReady(tool.id)) continue;
  const slug=articleSlug(tool.id);
  for(const locale of ["en","ar","es"]){
    const localeRoot=locale==="en"?ROOT:path.join(ROOT,locale);
    const file=path.join(localeRoot,"articles",slug,"index.html");
    if(!fs.existsSync(file)) continue;
    let html=fs.readFileSync(file,"utf8");
    if(html.includes('hreflang="hi"')) continue;
    const link='<link rel="alternate" hreflang="hi" href="'+BASE+'/hi/articles/'+esc(slug)+'/">';
    const xDefault='<link rel="alternate" hreflang="x-default"';
    const at=html.indexOf(xDefault);
    if(at>=0) html=html.slice(0,at)+link+html.slice(at);
    else html=html.replace("</head>",link+"</head>");
    fs.writeFileSync(file,html,"utf8");
  }
}
const sitemap=path.join(ROOT,"sitemap.xml");
if(fs.existsSync(sitemap)){
  let xml=fs.readFileSync(sitemap,"utf8");
  const known=new Set(Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1]));
  const urls=[];
  for(const locale of ["en","ar","es"]){
    for(const id of allSlugs){
      const url=BASE+(locale==="en"?"":"/"+locale)+"/articles/"+articleSlug(id)+"/";
      if(!known.has(url)){known.add(url);urls.push(url);}
    }
  }
  for(const id of allSlugs){
    if(!isHindiEditorialReady(id)) continue;
    const url=BASE+"/hi/articles/"+articleSlug(id)+"/";
    if(!known.has(url)){known.add(url);urls.push(url);}
  }
  const blocks=urls.map(url=>"<url><loc>"+esc(url)+"</loc><lastmod>"+new Date().toISOString().slice(0,10)+"</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>").join("\n");
  xml=xml.replace("</urlset>",blocks+"\n</urlset>");
  fs.writeFileSync(sitemap,xml,"utf8");
}
console.log("Article generation complete: "+tools.length+" tools; "+existingIds.size+" existing guides preserved; "+missing.length+" new guides generated in English, Arabic and Spanish ("+(missing.length*3)+" pages).");
