/*!
 * Additional original editorial content for high-priority tool pages.
 * This file only adds reader-facing guidance and real FAQs; it does not
 * change any tool behaviour, input handling or output.
 */
window.QT_CONTENT_SEO = {
  en: {
    "word-counter": {
      tips: [
        "Most publishing platforms count characters including spaces; check the platform's own counter before submitting.",
        "A 500-word article is roughly one printed page, while 1,000 words is about two pages at 12-point type.",
        "Reading time uses 200 words per minute and speaking time uses 130, so a 5-minute speech is about 650 words."
      ],
      faqAdd: [
        ["How many words is a 5-minute speech?", "At a comfortable speaking pace of about 130 words per minute, a 5-minute speech is around 650 words. Leave room for pauses, emphasis and questions."],
        ["Does the character count include spaces?", "Yes. Characters with spaces counts every letter, punctuation mark and space. Use characters without spaces when a form or social platform specifies that limit."],
        ["How many pages is 1,000 words?", "About two single-spaced pages or four double-spaced pages in a standard 12-point document, depending on margins and line spacing."]
      ]
    },
    "text-diff": {
      tips: [
        "Compare one change at a time; a large rewrite produces many diff lines and is harder to review.",
        "Turn on Ignore case when only capitalization changed, and Ignore extra spaces when the text was reformatted.",
        "Line-by-line comparison is best for code, policies and lists; use a word-level tool for prose rewrites."
      ],
      faqAdd: [
        ["Can I compare code or JSON with this tool?", "Yes. Paste each version into one of the panels. The line-by-line view is useful for configuration files, JSON and source code, but it does not understand syntax or ignore formatting automatically."],
        ["Why does a small edit show many changed lines?", "A diff compares whole lines. If a paragraph is reflowed or line endings change, many lines can appear different even when the wording is similar. Review the changed lines carefully."],
        ["Is there a limit on text size?", "Each side is limited to roughly 2,000 lines to keep the browser responsive. For larger documents, compare sections separately."]
      ]
    },
    "base64": {
      tips: [
        "Base64 is not encryption. Do not use it to protect passwords, tokens or personal data.",
        "URL-safe Base64 replaces + and / with - and _, which avoids problems in query strings and filenames.",
        "A Base64 string is about 33% longer than the original bytes, so it is not a compression method."
      ],
      faqAdd: [
        ["Why does my Base64 string end with = or ==?", "Padding makes the encoded length a multiple of four. One or two = characters may appear at the end; they are part of the encoding and should be kept when decoding."],
        ["Can I decode Base64 from an image or file?", "This tool handles text. Use the Image to Base64 converter for images, or decode file data with a programming language or a dedicated binary tool."],
        ["Does Base64 support Arabic and emoji?", "Yes. The encoder works on UTF-8 bytes, so Arabic, Chinese, emoji and other Unicode text survive a round trip."]
      ]
    },
    "json-formatter": {
      tips: [
        "JSON requires double quotes around property names and string values; single quotes and unquoted keys are invalid.",
        "A trailing comma before } or ] is a common cause of parse errors.",
        "Formatting changes whitespace only; use Minify when the JSON is sent to an API or stored compactly."
      ]
    },
    "pdf-merge": {
      tips: [
        "Name files in the order you want before adding them; most file pickers sort alphabetically.",
        "Keep the original PDFs until you have opened the merged file and checked every page.",
        "Merging does not compress or OCR the pages; use the PDF compressor or OCR tool for those tasks."
      ],
      faqAdd: [
        ["Can I merge PDFs with different page sizes?", "Yes. The merged document keeps each page's original size and orientation, so pages may alternate between portrait and landscape."],
        ["Does merging reduce file size?", "No. The merged file usually contains the same page content as the sources, so its size is close to the sum of the input files."],
        ["Can I reorder pages after merging?", "Yes. Use the Organize PDF Pages tool to reorder, rotate or remove pages in the merged file."]
      ]
    },
    "date-calculator": {
      faqAdd: [
        ["How does the Date Calculator count days between two dates?", "It shows elapsed calendar days by default. Select Include both the start and end day for an inclusive count, which adds one day."],
        ["How do I calculate a date 30 days from today?", "Choose today's date as the start date and enter 30 in the Days field in the add-or-subtract panel. The result updates to show the date and weekday."]
      ]
    },
    "csv-viewer": {
      faqAdd: [
        ["How do I view a CSV file online?", "Choose a CSV file from your device or paste its text. The viewer displays the rows in a table; you can set the delimiter, choose whether the first row is a header, and search the rows."],
        ["Can I search for a value in a CSV file?", "Yes. Enter a word or value in the filter box to show matching rows. The viewer displays up to 500 matching rows."],
        ["Does the CSV Viewer edit or upload my file?", "No. It previews and filters the data in your browser; it does not edit the original file or upload it to Quicktoolls."]
      ]
    },
    "percentage-calculator": {
      tips: [
        "Percent change compares the difference with the original value, not the new value.",
        "A 20% discount followed by a 10% discount is not a 30% discount; apply each percentage to the current price.",
        "When a value increases from 80 to 100, that is a 25% increase, not 20%."
      ],
      faqAdd: [
        ["What is the difference between percent change and percentage points?", "Percent change compares two values relative to the starting value. Percentage points describe the arithmetic difference between two percentages, such as 10% to 12% being a 2-point rise."],
        ["How do I calculate a percentage of a number?", "Multiply the number by the percentage and divide by 100. For example, 15% of 80 is 80 × 15 ÷ 100 = 12."],
        ["How do I calculate a percentage increase or decrease?", "For a positive starting value, subtract the original value from the new value, divide by the original value, and multiply by 100. A change from 80 to 100 is a 25% increase."],
        ["How can I calculate a discounted price?", "Use the Increase or decrease card, enter the original price as the number, and enter the discount as a negative percentage. For example, reducing $50 by 20% gives $40."]
      ]
    },
    "url-parser": {
      faqAdd: [
        ["How do I parse a URL online?", "Paste the URL into the field. If it has no protocol, the parser assumes https://. Review the URL components and decoded query-parameter table below."],
        ["What parts of a URL does this parser show?", "It shows the protocol, hostname, port, origin, path, fragment, username and decoded query parameters."],
        ["Can I copy URL query parameters as JSON?", "Yes. Choose Copy parameters as JSON. The table shows repeated parameter names individually, but the JSON object can keep only one value for a repeated name."],
        ["Does this URL parser open the page or follow redirects?", "No. It parses the text of the URL you enter; it does not fetch the destination or follow redirects."]
      ]
    },
    "business-days": {
      faqAdd: [
        ["How do I use a business days calculator?", "Choose both dates to count Monday-through-Friday workdays in the range. Weekends are excluded automatically; enter any holiday dates yourself and decide whether the end date counts."],
        ["Does this calculator include U.S. federal holidays automatically?", "No. Add the holiday dates you want excluded, one per line in YYYY-MM-DD format. The calculator does not load a U.S. or other country holiday calendar."],
        ["Does the end date count in a business-day calculation?", "No, the end date is excluded by default. Select Count the end date as well when you want to include it."],
        ["Can I calculate 40 business days from today?", "Not directly. This calculator counts business days between two dates; it does not add a number of business days to a start date. Enter both endpoints to count a range."],
        ["What does 1 or 2 business days mean?", "Here, a business day is a Monday-through-Friday date that is not one of the holidays you enter. Real delivery or processing estimates may also depend on cut-off times and the provider's calendar, which this tool does not model."]
      ]
    },
    "checklist": {
      faqAdd: [
        ["What can I do with this online checklist maker?", "Add tasks, mark them complete, track progress, clear completed tasks, delete the list or export a .txt copy."],
        ["Can I create a checklist for free?", "Yes. The checklist maker is free to use and does not require an account or installation."],
        ["Can I print or share my checklist?", "There is no built-in print or sharing control. Export the .txt file, then open it in another app to print or share it yourself."]
      ]
    },
    "case-converter": {
      faqAdd: [
        ["How do I make text all capitals?", "Paste or type the text, then choose UPPERCASE. The converted text appears in the result field, where you can copy or download it."],
        ["Which text case styles can I use?", "The converter includes UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, alternating case and Invert case."],
        ["Does Title Case follow a specific style guide?", "No. The built-in style capitalizes letters after spaces and selected separators, including short words such as “of” and “the”. It is not based on a publication-specific style guide."],
        ["Can I convert text to camelCase or snake_case?", "Yes. Choose camelCase or snake_case from the style buttons. Programming styles split words at spaces, punctuation and capital letters, so review acronyms in the result."]
      ]
    },
    "pdf-metadata-remover": {
      faqAdd: [
        ["How do I remove metadata from a PDF?", "Choose a PDF file, select Remove PDF metadata, then download the cleaned copy. Review the downloaded document properties before sharing."],
        ["Which PDF metadata fields does this tool change?", "It clears Title, Author, Subject and Keywords, sets Creator and Producer to Quicktoolls, sets Creation Date to January 1, 1970, and sets Modification Date to the processing time."],
        ["Does removing PDF metadata redact text or remove attachments?", "No. It does not remove visible page text, annotations or attachments, and it does not guarantee removal of every possible hidden-data field. Use a dedicated redaction process for sensitive page content."],
        ["Is this PDF metadata remover an anonymity tool?", "No. It changes supported document-property fields only; it does not guarantee anonymity or remove all identifying information from a PDF."]
      ]
    }
  },
  ar: {
    "word-counter": {
      tips: [
        "معظم منصات النشر تحتسب الأحرف بما فيها المسافات؛ تحقق من عدّاد المنصة قبل الإرسال.",
        "مقال من 500 كلمة يساوي تقريبًا صفحة مطبوعة واحدة، وألف كلمة تساوي نحو صفحتين بخط 12 نقطة.",
        "وقت القراءة يحسب 200 كلمة في الدقيقة، ووقت التحدث 130 كلمة؛ خطاب من 5 دقائق يحتاج نحو 650 كلمة."
      ],
      faqAdd: [
        ["كم كلمة يحتاج خطاب مدته 5 دقائق؟", "بسرعة حديث مريحة تبلغ نحو 130 كلمة في الدقيقة، يحتاج خطاب 5 دقائق إلى نحو 650 كلمة. اترك مساحة للتوقف والتأكيد وللأسئلة."],
        ["هل يشمل عدد الأحرف المسافات؟", "نعم. خيار الأحرف مع المسافات يحتسب كل حرف وعلامة ترقيم ومسافة. استخدم الأحرف بدون مسافات عندما تحدد المنصة هذا الحد."],
        ["كم صفحة تساوي 1000 كلمة؟", "نحو صفحتين بتباعد مفرد أو أربع صفحات بتباعد مزدوج في مستند قياسي بخط 12 نقطة، وذلك حسب الهوامش وتباعد الأسطر."]
      ]
    },
    "text-diff": {
      tips: [
        "قارن تغييرًا واحدًا في كل مرة؛ إعادة الكتابة الكبيرة تنتج فروقًا كثيرة يصعب مراجعتها.",
        "فعّل تجاهل حالة الأحرف عند مقارنة مسودات تغيّرت فيها الأحرف الكبيرة والصغيرة، وتجاهل المسافات الزائدة عند إعادة التنسيق.",
        "المقارنة سطرًا بسطر مناسبة للشيفرة والسياسات والقوائم؛ استخدم أداة على مستوى الكلمة لمراجعة إعادة صياغة النصوص."
      ],
      faqAdd: [
        ["هل يمكنني مقارنة شيفرة أو JSON؟", "نعم. الصق كل نسخة في أحد المربعين. عرض الفروق سطرًا بسطر مفيد لملفات الإعدادات وJSON والشيفرة، لكنه لا يفهم الصياغة ولا يتجاهل التنسيق تلقائيًا."],
        ["لماذا يظهر تعديل صغير كأسطر كثيرة؟", "لأن المقارنة تعمل على السطور كاملة. إذا أُعيد تدفق فقرة أو تغيّرت نهايات الأسطر، فقد تظهر أسطر كثيرة مختلفة رغم تشابه النص. راجع الأسطر المتغيرة بعناية."],
        ["هل هناك حد لحجم النص؟", "كل جهة محدودة بنحو 2000 سطر للحفاظ على استجابة المتصفح. قارن المستندات الكبيرة على أقسام."]
      ]
    },
    "base64": {
      tips: [
        "Base64 ليس تشفيرًا. لا تستخدمه لحماية كلمات المرور أو الرموز أو البيانات الشخصية.",
        "نسخة URL-safe تستبدل + و/ بـ - و_ لتفادي المشاكل في سلاسل الاستعلام وأسماء الملفات.",
        "سلسلة Base64 أطول بنحو 33% من البيانات الأصلية، لذلك ليست طريقة ضغط."
      ],
      faqAdd: [
        ["لماذا تنتهي سلسلة Base64 بـ = أو ==؟", "الحشو يجعل طول الترميز من مضاعفات أربعة. قد يظهر = واحد أو اثنان في النهاية، وهو جزء من الترميز ويجب إبقاؤه عند فك الترميز."],
        ["هل يمكنني فك ترميز صورة أو ملف؟", "هذه الأداة تتعامل مع النصوص. استخدم محوّل الصورة إلى Base64 للصور، أو فك ترميز بيانات الملفات بلغة برمجة أو أداة ثنائية مخصصة."],
        ["هل يدعم Base64 العربية والإيموجي؟", "نعم. يعمل المرمّز على بايتات UTF-8، لذا تبقى العربية والصينية والإيموجي والنصوص الأخرى سليمة بعد الترميز وفك الترميز."]
      ]
    },
    "json-formatter": {
      tips: [
        "JSON يتطلب علامات اقتباس مزدوجة حول أسماء الخصائص والقيم النصية؛ علامات الاقتباس المفردة والمفاتيح غير المقتبسة غير صالحة.",
        "الفاصلة الزائدة قبل } أو ] من أكثر أسباب أخطاء التحليل شيوعًا.",
        "التنسيق يغيّر المسافات فقط؛ استخدم التصغير عندما ترسل JSON إلى API أو تخزنه بشكل مضغوط."
      ]
    },
    "pdf-merge": {
      tips: [
        "سمِّ الملفات بالترتيب الذي تريده قبل إضافتها؛ معظم منتقي الملفات يرتبها أبجديًا.",
        "احتفظ بملفات PDF الأصلية حتى تفتح الملف المدمج وتتحقق من كل صفحة.",
        "الدمج لا يضغط الصفحات ولا ينفذ OCR؛ استخدم أداة ضغط PDF أو OCR لتلك المهام."
      ],
      faqAdd: [
        ["هل يمكنني دمج ملفات PDF بأحجام صفحات مختلفة؟", "نعم. يحتفظ المستند المدمج بحجم كل صفحة واتجاهها الأصليين، لذلك قد تتبادل الصفحات بين الوضعين الطولي والعرضي."],
        ["هل يقل حجم الملف بعد الدمج؟", "لا. يحتوي الملف المدمج عادة على محتوى الصفحات نفسه، لذا يكون حجمه قريبًا من مجموع أحجام الملفات المدخلة."],
        ["هل يمكنني إعادة ترتيب الصفحات بعد الدمج؟", "نعم. استخدم أداة تنظيم صفحات PDF لإعادة الترتيب أو التدوير أو حذف الصفحات من الملف المدمج."]
      ]
    },
    "percentage-calculator": {
      tips: [
        "تغير النسبة يقارن الفرق بالقيمة الأصلية وليس بالقيمة الجديدة.",
        "خصم 20% ثم خصم 10% لا يساوي خصم 30%؛ طبّق كل نسبة على السعر الحالي.",
        "عندما ترتفع قيمة من 80 إلى 100 فهذه زيادة 25% وليست 20%."
      ],
      faqAdd: [
        ["ما الفرق بين تغير النسبة والنقاط المئوية؟", "تغير النسبة يقارن قيمتين نسبةً إلى قيمة البداية. النقاط المئوية تصف الفرق الحسابي بين نسبتين، مثل ارتفاع من 10% إلى 12% أي زيادة نقطتين."],
        ["كيف أحسب نسبة من رقم؟", "اضرب الرقم في النسبة ثم اقسم على 100. مثلًا 15% من 80 = 80 × 15 ÷ 100 = 12."],
        ["كيف أعرف السعر الأصلي قبل الخصم؟", "اقسم سعر البيع على (1 − نسبة الخصم). إذا كان سعر منتج 60 دولارًا بعد خصم 25%، فالسعر الأصلي 60 ÷ 0.75 = 80 دولارًا."]
      ]
    }
  },
  es: {
    "word-counter": {
      tips: [
        "La mayoría de las plataformas cuentan los caracteres con espacios; comprueba su propio contador antes de enviar.",
        "Un artículo de 500 palabras ocupa aproximadamente una página impresa, y 1.000 palabras unas dos páginas a 12 puntos.",
        "El tiempo de lectura usa 200 palabras por minuto y el de habla 130; un discurso de 5 minutos necesita unas 650 palabras."
      ],
      faqAdd: [
        ["¿Cuántas palabras necesita un discurso de 5 minutos?", "A un ritmo cómodo de unas 130 palabras por minuto, un discurso de 5 minutos necesita alrededor de 650 palabras. Deja espacio para pausas y preguntas."],
        ["¿El contador incluye los espacios?", "Sí. Caracteres con espacios cuenta cada letra, signo de puntuación y espacio. Usa caracteres sin espacios cuando la plataforma indique ese límite."],
        ["¿Cuántas páginas son 1.000 palabras?", "Unas dos páginas a espacio simple o cuatro a doble espacio en un documento estándar de 12 puntos, según los márgenes y el interlineado."]
      ]
    },
    "text-diff": {
      tips: [
        "Compara un cambio cada vez; una reescritura grande genera muchas diferencias y es más difícil de revisar.",
        "Activa Ignorar mayúsculas cuando solo cambió la capitalización e Ignorar espacios extra cuando se reformateó el texto.",
        "La comparación línea por línea es útil para código, políticas y listas; para prosa reescrita, usa una herramienta a nivel de palabra."
      ],
      faqAdd: [
        ["¿Puedo comparar código o JSON?", "Sí. Pega cada versión en un panel. La vista línea por línea es útil para archivos de configuración, JSON y código, pero no entiende la sintaxis ni ignora el formato automáticamente."],
        ["¿Por qué un cambio pequeño muestra muchas líneas?", "La comparación trabaja con líneas completas. Si se reajusta un párrafo o cambian los finales de línea, muchas líneas pueden parecer distintas aunque el texto sea similar."],
        ["¿Hay un límite de tamaño?", "Cada lado está limitado a unas 2.000 líneas para mantener el navegador ágil. Para documentos mayores, compara secciones."]
      ]
    },
    "base64": {
      tips: [
        "Base64 no es cifrado. No lo uses para proteger contraseñas, tokens ni datos personales.",
        "La variante URL-safe sustituye + y / por - y _, lo que evita problemas en cadenas de consulta y nombres de archivo.",
        "Una cadena Base64 es aproximadamente un 33% más larga que los datos originales, así que no comprime."
      ],
      faqAdd: [
        ["¿Por qué mi cadena Base64 termina en = o ==?", "El relleno hace que la longitud codificada sea múltiplo de cuatro. Pueden aparecer uno o dos = al final; forman parte de la codificación y deben conservarse al decodificar."],
        ["¿Puedo decodificar una imagen o un archivo?", "Esta herramienta trabaja con texto. Para imágenes usa el conversor de imagen a Base64, o decodifica datos binarios con un lenguaje de programación o una herramienta específica."],
        ["¿Base64 admite árabe y emoji?", "Sí. El codificador trabaja con bytes UTF-8, así que el árabe, el chino, los emoji y otros textos Unicode sobreviven a la ida y vuelta."]
      ]
    },
    "json-formatter": {
      tips: [
        "JSON exige comillas dobles en nombres de propiedades y valores de texto; las comillas simples y las claves sin comillas no son válidas.",
        "Una coma final antes de } o ] es una de las causas más comunes de errores de análisis.",
        "Formatear solo cambia los espacios; usa Minificar cuando envíes JSON a una API o lo guardes de forma compacta."
      ]
    },
    "pdf-merge": {
      tips: [
        "Nombra los archivos en el orden deseado antes de añadirlos; la mayoría de los selectores los ordenan alfabéticamente.",
        "Conserva los PDF originales hasta abrir el archivo combinado y revisar todas las páginas.",
        "Unir no comprime ni aplica OCR; usa el compresor de PDF o la herramienta OCR para esas tareas."
      ],
      faqAdd: [
        ["¿Puedo unir PDF con tamaños de página distintos?", "Sí. El documento combinado conserva el tamaño y la orientación de cada página, así que pueden alternar páginas verticales y horizontales."],
        ["¿Unir archivos reduce el tamaño?", "No. El archivo combinado suele contener el mismo contenido que los originales, así que su tamaño se acerca a la suma de los archivos de entrada."],
        ["¿Puedo reordenar las páginas después de unir?", "Sí. Usa la herramienta Organizar páginas PDF para reordenar, girar o eliminar páginas del archivo combinado."]
      ]
    },
    "percentage-calculator": {
      tips: [
        "El cambio porcentual compara la diferencia con el valor original, no con el nuevo.",
        "Un 20% de descuento seguido de otro 10% no equivale a un 30%; aplica cada porcentaje al precio actual.",
        "Si un valor sube de 80 a 100, el aumento es del 25%, no del 20%."
      ],
      faqAdd: [
        ["¿Cuál es la diferencia entre cambio porcentual y puntos porcentuales?", "El cambio porcentual compara dos valores respecto al valor inicial. Los puntos porcentuales describen la diferencia aritmética entre dos porcentajes, como pasar del 10% al 12%, que son 2 puntos."],
        ["¿Cómo calculo un porcentaje de un número?", "Multiplica el número por el porcentaje y divide entre 100. Por ejemplo, el 15% de 80 es 80 × 15 ÷ 100 = 12."],
        ["¿Cómo encuentro el precio original antes de un descuento?", "Divide el precio rebajado entre (1 − tasa de descuento). Si un artículo cuesta 60 $ con un 25% de descuento, el precio original es 60 ÷ 0,75 = 80 $."]
      ]
    }
  }
};
