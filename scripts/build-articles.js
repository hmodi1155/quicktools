#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const loadRegistry = require("./load.js");
const TOOL_TRANSLATIONS = require("../tool-translations.js");
const CONTENT_TRANSLATIONS = require("../content-translations.js");
const { QT_LOCALE_ORDER } = require("../locales.js");

const ROOT = path.resolve(__dirname, "..");
const BASE = "https://quicktoolls.com";
const registry = loadRegistry(ROOT);
const tools = registry.tools || [];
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
  if(locale==="ar") return c&&c.name||"الأدوات";
  const names={
    en:{text:"text tools",dev:"developer tools",calc:"calculators",conv:"converters",time:"date and time tools",design:"design tools",image:"image tools",pdf:"PDF tools",data:"data tools",life:"everyday tools",productivity:"productivity tools"},
    es:{text:"herramientas de texto",dev:"herramientas para desarrolladores",calc:"calculadoras",conv:"convertidores",time:"herramientas de fecha y hora",design:"herramientas de diseño",image:"herramientas de imagen",pdf:"herramientas PDF",data:"herramientas de datos",life:"herramientas cotidianas",productivity:"herramientas de productividad"}
  };
  return names[locale]&&names[locale][tool.cat]||tool.cat;
}
function buildArticle(tool,locale){
  const t=copy[locale], e=editorial(tool,locale), name=toolName(tool,locale), desc=toolDesc(tool,locale);
  const intro=clean(tool.intro||desc), how=list(e.how), who=clean(e.who), ex=clean(e.ex), lim=clean(e.lim);
  const faq=Array.isArray(e.faq)&&e.faq.length?e.faq:t.faq;
  const category=categoryName(tool,locale);
  const keywords=clean(tool.kw||"").split(",").map(x=>x.trim()).filter(Boolean);
  const title=locale==="ar"?"كيفية استخدام "+name+" | دليل عملي":locale==="es"?"Cómo usar "+name+" | Guía práctica":"How to Use "+name+" | Practical Guide";
  const metaBase=locale==="ar"?"تعرف على طريقة "+name+" خطوة بخطوة. "+desc:locale==="es"?"Aprende a utilizar "+name+" paso a paso. "+desc:"Learn how to use "+name+" step by step. "+desc;
  const meta=metaBase.length>158?metaBase.slice(0,155).replace(/\s+\S*$/,"")+"…":metaBase;
  const canonical=BASE+(locale==="en"?"":"/"+locale)+"/articles/"+tool.id+"/";
  const howSteps=how.length?how:[desc,intro,t.use(name)];
  const related=(tool.related||[]).filter(id=>tools.some(x=>x.id===id)).slice(0,4);
  const relatedLinks=related.map(id=>{
    const r=tools.find(x=>x.id===id), label=toolName(r,locale);
    return '<li><a href="'+(locale==="en"?"":"/"+locale)+'/tools/'+esc(id)+'/">'+esc(label)+'</a></li>';
  }).join("");
  const section=(heading,body)=>'<section><h2>'+esc(heading)+'</h2>'+body+'</section>';
  const p=(v)=>'<p>'+esc(v)+'</p>';
  const steps='<ol>'+howSteps.slice(0,6).map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol>';
  const audience=who||t.why(name,desc,category);
  const example=ex|| (locale==="ar"?"على سبيل المثال، استخدم "+name+" عندما تحتاج إلى "+desc+"، ثم افحص الناتج قبل مشاركته أو استخدامه في خطوة أخرى.":locale==="es"?"Por ejemplo, utiliza "+name+" cuando necesites "+desc+" y revisa el resultado antes de compartirlo o utilizarlo en otro paso.":"For example, use "+name+" when you need to "+desc+" and review the result before sharing it or using it in another step.");
  const limitation=lim||t.caution(name);
  const faqHtml=faq.slice(0,5).map(pair=>'<details><summary>'+esc(pair[0])+'</summary><p>'+esc(pair[1])+'</p></details>').join("");
  const faqSchema={"@type":"FAQPage","mainEntity":faq.slice(0,5).map(pair=>({"@type":"Question","name":pair[0],"acceptedAnswer":{"@type":"Answer","text":pair[1]}}))};
  const articleSchema={"@context":"https://schema.org","@type":"Article","headline":title,"description":meta,"inLanguage":locale,"mainEntityOfPage":canonical,"author":{"@type":"Organization","name":"Quicktoolls"},"publisher":{"@type":"Organization","name":"Quicktoolls"}};
  const schema=JSON.stringify([articleSchema,faqSchema]).replace(/</g,"\\u003c");
  const html='<!doctype html><html lang="'+locale+'" dir="'+(locale==="ar"?"rtl":"ltr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow,max-image-preview:large"><title>'+esc(title)+'</title><meta name="description" content="'+esc(meta)+'"><link rel="canonical" href="'+esc(canonical)+'"><link rel="alternate" hreflang="en" href="'+BASE+'/articles/'+esc(tool.id)+'/"><link rel="alternate" hreflang="ar" href="'+BASE+'/ar/articles/'+esc(tool.id)+'/"><link rel="alternate" hreflang="es" href="'+BASE+'/es/articles/'+esc(tool.id)+'/"><link rel="alternate" hreflang="x-default" href="'+BASE+'/articles/'+esc(tool.id)+'/"><meta property="og:type" content="article"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(meta)+'"><meta property="og:url" content="'+esc(canonical)+'"><link rel="stylesheet" href="'+(locale==="en"?"../../":"../../../")+'style.css"><script type="application/ld+json">'+schema+'</script><style>.guide{max-width:900px;margin:auto;padding:36px 20px 72px}.guide h1{font-size:clamp(2rem,5vw,2.8rem);line-height:1.2}.guide p,.guide li{line-height:1.85}.guide p{color:var(--muted)}.guide section{margin:28px 0}.guide .intro{font-size:1.12rem}.guide .guide-cta{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:22px;border:1px solid var(--border);border-radius:18px;background:var(--surface)}.guide .guide-cta a{display:inline-block;padding:12px 18px;border-radius:12px;background:var(--primary);color:white;text-decoration:none;font-weight:700}.guide .support{padding:16px;border:1px dashed var(--border);border-radius:14px;text-align:center}.guide details{padding:14px 0;border-bottom:1px solid var(--border)}.guide summary{cursor:pointer;font-weight:700}.guide .crumb{font-size:.9rem}.guide .related a{margin-inline-end:14px}@media(max-width:650px){.guide .guide-cta{align-items:flex-start;flex-direction:column}}</style></head><body><header class="site"><div class="w nav"><a class="logo" href="'+(locale==="en"?"/":"/"+locale+"/")+'"><span class="logo-mark" aria-hidden="true">'+(locale==="en"?"🔧":"🔧")+'</span><span>Quick<b>toolls</b></span></a><nav class="nav-links"><a href="'+(locale==="en"?"/":"/"+locale+"/")+'">'+esc(t.all)+'</a><a href="'+(locale==="en"?"/articles/":"/"+locale+"/articles/")+'">'+esc(t.crumb)+'</a></nav></div></header><main class="guide" dir="'+(locale==="ar"?"rtl":"ltr")+'"><p class="crumb"><a href="'+(locale==="en"?"/articles/":"/"+locale+"/articles/")+'">'+esc(t.crumb)+'</a> / '+esc(category)+'</p><p class="article-label">Quicktoolls · '+esc(t.label)+'</p><h1>'+esc(title.replace(" | Practical Guide","").replace(" | Guía práctica",""))+'</h1><p class="intro">'+esc(desc)+'</p>'+section(locale==="ar"?"ما الذي تفعله الأداة؟":locale==="es"?"¿Qué hace esta herramienta?":"What does this tool do?",p(intro)+p(t.why(name,desc,category)))+section(t.steps,p(t.prepare(name))+steps+p(t.use(name)))+section(t.audience,p(audience))+section(t.example,p(example))+section(t.tips,p(t.check(name))+p(t.workflow(name)))+section(t.limits,p(lim||t.caution(name))+p(t.caution(name)))+section(t.privacy,p(t.privacyText))+section(t.faq,faqHtml)+(related.length?section(t.related,'<p>'+esc(t.relatedIntro)+'</p><ul class="related">'+relatedLinks+'</ul>'):"")+'<section class="support" aria-label="'+esc(t.ad)+'"><strong>'+esc(t.ad)+'</strong><p>'+esc(t.support)+'</p></section><section class="guide-cta"><div><strong>'+esc(name)+'</strong><p>'+esc(desc)+'</p></div><a href="'+(locale==="en"?"":"/"+locale)+'/tools/'+esc(tool.id)+'/">'+esc(t.open)+'</a></section></main><footer class="site"><div class="w"><p>Quicktoolls · '+esc(t.crumb)+'</p></div></footer></body></html>';
  const count=words(html.replace(/<[^>]+>/g," "));
  if(count<230) throw new Error("Article content too short for "+locale+"/"+tool.id+": "+count);
  return {html,title,meta,count,canonical};
}
function card(tool,locale){
  const name=toolName(tool,locale), desc=toolDesc(tool,locale);
  const tag=categoryName(tool,locale);
  const t=copy[locale];
  return '<a class="article-card" href="'+esc(articleSlug(tool.id))+'/"><span class="article-card-tag">'+esc(tag)+'</span><strong>'+esc(locale==="ar"?"كيفية استخدام "+name:locale==="es"?"Cómo usar "+name:"How to use "+name)+'</strong><span>'+esc(t.read)+' →</span><span class="article-card-desc">'+esc(desc)+'</span></a>';
}
function hub(locale){
  const t=copy[locale], prefix=locale==="en"?"":"/"+locale;
  const cards=tools.map(tool=>card(tool,locale)).join("\n");
  return '<!doctype html><html lang="'+locale+'" dir="'+(locale==="ar"?"rtl":"ltr")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="index,follow"><title>'+esc(t.hubTitle)+' | Quicktoolls</title><meta name="description" content="'+esc(t.hubIntro)+'"><link rel="canonical" href="'+BASE+prefix+'/articles/"><link rel="alternate" hreflang="en" href="'+BASE+'/articles/"><link rel="alternate" hreflang="ar" href="'+BASE+'/ar/articles/"><link rel="alternate" hreflang="es" href="'+BASE+'/es/articles/"><link rel="stylesheet" href="'+(locale==="en"?"../":"../../")+'style.css"><style>.article-hub{max-width:1120px;margin:auto;padding:40px 20px 72px}.article-hero{padding:clamp(24px,5vw,44px);border:1px solid var(--border);border-radius:24px;background:var(--surface)}.article-hero h1{font-size:clamp(2rem,5vw,3rem)}.article-hero p{max-width:760px;line-height:1.8;color:var(--muted)}.article-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-top:26px}.article-card{display:flex;flex-direction:column;gap:10px;padding:20px;border:1px solid var(--border);border-radius:18px;background:var(--surface);color:var(--text);text-decoration:none;min-height:190px}.article-card:hover{border-color:var(--primary);transform:translateY(-2px)}.article-card-tag{font-size:.8rem;color:var(--primary);font-weight:700}.article-card-desc{font-size:.9rem;color:var(--muted);line-height:1.6}</style></head><body><header class="site"><div class="w nav"><a class="logo" href="'+prefix+'/"><span class="logo-mark" aria-hidden="true">🔧</span><span>Quick<b>toolls</b></span></a><nav class="nav-links"><a href="'+prefix+'/">'+esc(t.all)+'</a><a href="'+prefix+'/articles/">'+esc(t.crumb)+'</a></nav><nav class="article-languages"><a href="/articles/">English</a><a href="/ar/articles/">العربية</a><a href="/es/articles/">Español</a></nav></div></header><main class="article-hub"><section class="article-hero"><p class="article-label">Quicktoolls · '+esc(t.label)+'</p><h1>'+esc(t.hubTitle)+'</h1><p>'+esc(t.hubIntro)+'</p></section><section class="article-grid" aria-label="'+esc(t.hubTitle)+'">'+cards+'</section></main><footer class="site"><div class="w"><p>Quicktoolls · '+esc(t.hubTitle)+'</p></div></footer></body></html>';
}
const missing=tools.filter(tool=>!existingIds.has(tool.id));
const allSlugs=tools.map(t=>t.id);
for(const locale of ["en","ar","es"]){
  const root=locale==="en"?ROOT:path.join(ROOT,locale);
  const articleRoot=path.join(root,"articles");
  fs.mkdirSync(articleRoot,{recursive:true});
  for(const tool of missing){
    const built=buildArticle(tool,locale);
    const dest=path.join(articleRoot,tool.id,"index.html");
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    fs.writeFileSync(dest,built.html,"utf8");
  }
  fs.writeFileSync(path.join(articleRoot,"index.html"),hub(locale),"utf8");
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
  const blocks=urls.map(url=>"<url><loc>"+esc(url)+"</loc><lastmod>"+new Date().toISOString().slice(0,10)+"</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>").join("\n");
  xml=xml.replace("</urlset>",blocks+"\n</urlset>");
  fs.writeFileSync(sitemap,xml,"utf8");
}
console.log("Article generation complete: "+tools.length+" tools; "+existingIds.size+" existing guides preserved; "+missing.length+" new guides generated in English, Arabic and Spanish ("+(missing.length*3)+" pages).");
