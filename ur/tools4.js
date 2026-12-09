/*!
 * Quicktoolls — PDF organization, signing, HEIC conversion and OCR.
 * All document and image processing stays in the browser.
 */
(function () {
  "use strict";

  var QT = window.QT;
  var E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, dl = QT.dl;
  var row = QT.row, bytes = QT.bytes, copyButton = QT.copyButton;

  /* ------------------------------------------------------------------ *
   * Organize PDF pages: reorder, duplicate, delete and rotate.
   * ------------------------------------------------------------------ */
  function renderPdfOrganizer(el) {
    var input = E("input", { type: "file", class: "file", accept: "application/pdf,.pdf", "aria-label": "PDF file" });
    var out = OUT();
    var list = E("div", { class: "file-list" });
    var actions = E("div", { class: "tool-actions" });
    var items = [];
    var sourceFile = null;
    var busy = false;

    function draw() {
      list.textContent = "";
      if (!items.length) {
        list.appendChild(E("p", { class: "hint" }, QT.t("No pages selected. Choose a PDF to preview its pages.")));
        return;
      }
      items.forEach(function (item, index) {
        var canvasImage = E("img", {
          src: item.preview,
          alt: QT.t("PDF page") + " " + item.number,
          loading: "lazy",
          style: "display:block;width:100%;max-width:180px;height:auto;max-height:220px;object-fit:contain;margin:0 auto 8px;transform:rotate(" + item.rotation + "deg)"
        });
        var tile = E("div", { class: "result-block", style: "min-width:0;flex:1 1 150px;max-width:220px;text-align:center" },
          E("strong", {}, QT.t("Page") + " " + item.number),
          canvasImage,
          E("p", { class: "hint" }, item.rotation ? QT.t("Rotation") + ": " + item.rotation + "°" : QT.t("Original orientation")),
          E("div", { class: "tool-actions", style: "justify-content:center;flex-wrap:wrap" },
            E("button", { type: "button", class: "btn small", disabled: index === 0, onclick: function () {
              var previous = items[index - 1]; items[index - 1] = items[index]; items[index] = previous; draw();
            } }, "↑"),
            E("button", { type: "button", class: "btn small", disabled: index === items.length - 1, onclick: function () {
              var next = items[index + 1]; items[index + 1] = items[index]; items[index] = next; draw();
            } }, "↓"),
            E("button", { type: "button", class: "btn small", onclick: function () {
              item.rotation = (item.rotation + 90) % 360; draw();
            } }, QT.t("Rotate")),
            E("button", { type: "button", class: "btn small", onclick: function () {
              items.splice(index + 1, 0, { number: item.number, sourceIndex: item.sourceIndex, rotation: item.rotation, preview: item.preview });
              draw();
            } }, QT.t("Duplicate")),
            E("button", { type: "button", class: "btn small ghost", onclick: function () {
              items.splice(index, 1); draw();
            } }, QT.t("Delete"))
          )
        );
        list.appendChild(tile);
      });
    }

    async function preview() {
      var file = input.files && input.files[0];
      sourceFile = file || null;
      items = [];
      list.textContent = "";
      actions.textContent = "";
      if (!file) { M(out, ""); return; }
      if (file.size > 40 * 1024 * 1024) { M(out, QT.t("This browser tool supports PDF files up to 40 MB."), "er"); return; }

      var task = null;
      var pdf = null;
      try {
        M(out, QT.t("Loading PDF pages for preview…"));
        var pdfjs = await QT.PDFJS();
        task = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false });
        pdf = await task.promise;
        if (pdf.numPages > 50) throw new Error(QT.t("This browser tool supports PDFs with up to 50 pages."));
        for (var i = 1; i <= pdf.numPages; i++) {
          M(out, QT.t("Preparing page") + " " + i + " " + QT.t("of") + " " + pdf.numPages + "…");
          var page = await pdf.getPage(i);
          var base = page.getViewport({ scale: 1 });
          var scale = Math.min(0.32, 190 / Math.max(base.width, base.height));
          var viewport = page.getViewport({ scale: scale });
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.ceil(viewport.width));
          canvas.height = Math.max(1, Math.ceil(viewport.height));
          var context = canvas.getContext("2d", { alpha: false });
          if (!context) throw new Error(QT.t("Your browser could not create an image canvas."));
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvas: canvas, viewport: viewport, background: "#ffffff" }).promise;
          items.push({ number: i, sourceIndex: i - 1, rotation: 0, preview: canvas.toDataURL("image/jpeg", 0.72) });
          canvas.width = 1; canvas.height = 1;
          page.cleanup();
        }
        M(out, QT.t("Preview ready.") + " " + QT.quantity(items.length, "page"), "ok");
        draw();
        actions.appendChild(E("button", { type: "button", class: "btn primary", onclick: save }, QT.t("Save organized PDF")));
      } catch (err) {
        M(out, err && err.message ? err.message : QT.t("The PDF pages could not be previewed."), "er");
      } finally {
        if (pdf && pdf.destroy) { try { await pdf.destroy(); } catch (_) {} }
        else if (task && task.destroy) { try { await task.destroy(); } catch (_) {} }
      }
    }

    async function save() {
      if (busy) return;
      if (!sourceFile) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (!items.length) { M(out, QT.t("Keep at least one page in the document."), "er"); return; }
      busy = true;
      try {
        M(out, QT.t("Saving the organized PDF…"));
        var PDFLib = await QT.PDFL();
        var source = await PDFLib.PDFDocument.load(await sourceFile.arrayBuffer());
        var result = await PDFLib.PDFDocument.create();
        var copied = await result.copyPages(source, items.map(function (item) { return item.sourceIndex; }));
        copied.forEach(function (page, index) {
          var extra = items[index].rotation || 0;
          if (extra) {
            var originalAngle = page.getRotation().angle || 0;
            page.setRotation(PDFLib.degrees((originalAngle + extra) % 360));
          }
          result.addPage(page);
        });
        var saved = await result.save();
        dl(new Blob([saved], { type: "application/pdf" }), sourceFile.name.replace(/\.pdf$/i, "") + "-organized.pdf");
        M(out, QT.t("Organized PDF saved.") + " " + QT.quantity(items.length, "page") + " · " + bytes(saved.byteLength), "ok");
      } catch (err) {
        M(out, err && err.message ? err.message : QT.t("The PDF could not be saved."), "er");
      } finally {
        busy = false;
      }
    }

    input.addEventListener("change", preview);
    el.appendChild(F(QT.t("PDF file"), input, QT.t("One PDF · up to 40 MB and 50 pages · processed on this device.")));
    el.appendChild(E("p", { class: "hint" }, QT.t("Move pages with the arrows, rotate them, duplicate a page or delete pages you do not need. The original file is not changed.")));
    el.appendChild(list);
    el.appendChild(actions);
    el.appendChild(out);
  }

  QT.add({
    id: "pdf-organize-pages",
    name: "Organize PDF Pages",
    cat: "pdf",
    icon: "🗂️",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "organize pdf pages, rearrange pdf pages, reorder pdf pages, delete pdf pages, rotate pdf pages, duplicate pdf page, pdf page organizer",
    desc: "Reorder, rotate, duplicate or delete PDF pages online. Preview the pages and save an organized PDF privately in your browser.",
    intro: "Arrange a PDF exactly how you need it. Preview page thumbnails, move pages up or down, rotate a page, duplicate it or remove pages you do not need. Save a new PDF without uploading the original document.",
    related: ["pdf-rotate", "pdf-extract-pages", "pdf-merge"],
    render: renderPdfOrganizer
  });

  /* ------------------------------------------------------------------ *
   * Sign PDF using a drawn signature.
   * ------------------------------------------------------------------ */
  function renderSignPdf(el) {
    var input = E("input", { type: "file", class: "file", accept: "application/pdf,.pdf", "aria-label": "PDF file" });
    var pageNumber = E("input", { type: "number", class: "input", min: "1", value: "1", "aria-label": "Page number" });
    var size = E("select", { "aria-label": "Signature size" },
      E("option", { value: "130" }, QT.t("Small")),
      E("option", { value: "180", selected: "selected" }, QT.t("Medium")),
      E("option", { value: "240" }, QT.t("Large"))
    );
    var position = E("select", { "aria-label": "Signature position" },
      E("option", { value: "right", selected: "selected" }, QT.t("Bottom right")),
      E("option", { value: "left" }, QT.t("Bottom left")),
      E("option", { value: "center" }, QT.t("Bottom center"))
    );
    var canvas = E("canvas", { width: "1200", height: "360", style: "display:block;width:100%;max-width:620px;height:auto;background:transparent;border:1px dashed var(--line);border-radius:12px;touch-action:none;cursor:crosshair" });
    var context = canvas.getContext("2d");
    var out = OUT();
    var hasInk = false;
    var drawing = false;
    var last = null;

    function point(event) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: (event.clientX - rect.left) * canvas.width / rect.width,
        y: (event.clientY - rect.top) * canvas.height / rect.height
      };
    }
    function start(event) {
      if (!context) return;
      drawing = true;
      hasInk = true;
      last = point(event);
      if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
      context.beginPath();
      context.moveTo(last.x, last.y);
      context.lineCap = "round";
      context.lineJoin = "round";
      context.strokeStyle = "#111827";
      context.lineWidth = 11;
      context.lineTo(last.x + 0.1, last.y + 0.1);
      context.stroke();
    }
    function move(event) {
      if (!drawing || !context) return;
      var current = point(event);
      context.beginPath();
      context.moveTo(last.x, last.y);
      context.lineTo(current.x, current.y);
      context.lineCap = "round";
      context.lineJoin = "round";
      context.strokeStyle = "#111827";
      context.lineWidth = 11;
      context.stroke();
      last = current;
    }
    function finish() { drawing = false; last = null; }
    canvas.addEventListener("pointerdown", start);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", finish);
    canvas.addEventListener("pointercancel", finish);
    canvas.addEventListener("pointerleave", finish);

    function clear() {
      if (context) context.clearRect(0, 0, canvas.width, canvas.height);
      hasInk = false;
      M(out, "");
    }

    async function sign() {
      var file = input.files && input.files[0];
      if (!file) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (file.size > 50 * 1024 * 1024) { M(out, QT.t("This browser tool supports PDF files up to 50 MB."), "er"); return; }
      if (!hasInk) { M(out, QT.t("Draw your signature in the box first."), "er"); return; }
      try {
        M(out, QT.t("Adding the signature…"));
        var PDFLib = await QT.PDFL();
        var doc = await PDFLib.PDFDocument.load(await file.arrayBuffer());
        var total = doc.getPageCount();
        var selectedPage = parseInt(pageNumber.value, 10);
        if (!Number.isInteger(selectedPage) || selectedPage < 1 || selectedPage > total) {
          throw new Error(QT.t("Enter a page number between 1 and") + " " + total + ".");
        }
        var imageBlob = await new Promise(function (resolve) { canvas.toBlob(resolve, "image/png"); });
        if (!imageBlob) throw new Error(QT.t("The signature image could not be created."));
        var signature = await doc.embedPng(await imageBlob.arrayBuffer());
        var page = doc.getPage(selectedPage - 1);
        var dimensions = page.getSize();
        var width = Math.min(parseFloat(size.value) || 180, dimensions.width * 0.55);
        var height = width * signature.height / signature.width;
        var margin = 36;
        var x = position.value === "left" ? margin :
          position.value === "center" ? Math.max(margin, (dimensions.width - width) / 2) :
          Math.max(margin, dimensions.width - width - margin);
        var y = Math.max(margin, 42);
        page.drawImage(signature, { x: x, y: y, width: width, height: height });
        var saved = await doc.save();
        dl(new Blob([saved], { type: "application/pdf" }), file.name.replace(/\.pdf$/i, "") + "-signed.pdf");
        M(out, QT.t("Signed PDF downloaded.") + " · " + QT.t("Page") + " " + selectedPage + " · " + bytes(saved.byteLength), "ok");
      } catch (err) {
        M(out, err && err.message ? err.message : QT.t("The PDF could not be signed."), "er");
      }
    }

    el.appendChild(F(QT.t("PDF file"), input, QT.t("The signature is added to one page. Your original PDF remains unchanged.")));
    el.appendChild(row(F(QT.t("Page number"), pageNumber), F(QT.t("Signature size"), size), F(QT.t("Position"), position)));
    el.appendChild(E("p", { class: "hint" }, QT.t("Draw your signature with a mouse, finger or stylus. The signature is embedded in the downloaded PDF as an image.")));
    el.appendChild(E("div", { class: "preview-wrap", style: "padding:12px" }, canvas));
    el.appendChild(E("div", { class: "tool-actions" },
      E("button", { type: "button", class: "btn", onclick: clear }, QT.t("Clear signature")),
      E("button", { type: "button", class: "btn primary", onclick: sign }, QT.t("Sign PDF & download"))
    ));
    el.appendChild(out);
  }

  QT.add({
    id: "sign-pdf",
    name: "Sign PDF Online",
    cat: "pdf",
    icon: "✍️",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "sign pdf, sign pdf online, draw signature on pdf, add signature to pdf, electronic signature pdf, free pdf signature",
    desc: "Draw a signature and add it to a PDF online. Place it on a selected page and download the signed copy privately in your browser.",
    intro: "Add a handwritten-style signature to a PDF without printing or scanning. Draw with a mouse, finger or stylus, choose the page and signature size, then save a signed copy. The document is processed locally in your browser.",
    related: ["pdf-organize-pages", "pdf-merge", "pdf-extract-pages"],
    render: renderSignPdf
  });

  /* ------------------------------------------------------------------ *
   * HEIC / HEIF to JPG conversion.
   * ------------------------------------------------------------------ */
  function renderHeicToJpg(el) {
    var input = E("input", { type: "file", class: "file", accept: ".heic,.heif,image/heic,image/heif", multiple: true, "aria-label": "HEIC images" });
    var quality = E("select", { "aria-label": "JPG quality" },
      E("option", { value: "0.78" }, QT.t("Smaller file")),
      E("option", { value: "0.88", selected: "selected" }, QT.t("Balanced")),
      E("option", { value: "0.94" }, QT.t("High quality"))
    );
    var out = OUT();
    var results = E("div", { class: "file-list" });
    var runButton;
    var busy = false;

    async function convert() {
      if (busy) return;
      var files = Array.prototype.slice.call(input.files || []);
      results.textContent = "";
      if (!files.length) { M(out, QT.t("Choose at least one HEIC image."), "er"); return; }
      if (files.length > 20) { M(out, QT.t("Choose 20 images or fewer at a time."), "er"); return; }
      if (files.some(function (file) { return file.size > 30 * 1024 * 1024; })) {
        M(out, QT.t("Each HEIC image must be 30 MB or smaller."), "er"); return;
      }
      busy = true;
      runButton.disabled = true;
      try {
        M(out, QT.t("Loading the local HEIC converter…"));
        var heicTo = await QT.HEIC();
        var completed = 0;
        for (var i = 0; i < files.length; i++) {
          var file = files[i];
          M(out, QT.t("Converting image") + " " + (i + 1) + " " + QT.t("of") + " " + files.length + "…");
          var blob = await heicTo({ blob: file, type: "image/jpeg", quality: parseFloat(quality.value) || 0.88 });
          if (!(blob instanceof Blob) || !blob.size) throw new Error(QT.t("The HEIC image could not be converted.") + " " + file.name);
          var name = file.name.replace(/\.(heic|heif)$/i, "") + ".jpg";
          (function (imageBlob, fileName) {
            results.appendChild(E("div", { class: "result-block" },
              E("div", { class: "row", justify: "space-between", align: "center" },
                E("div", {}, E("strong", {}, fileName), E("p", { class: "hint" }, bytes(imageBlob.size))),
                E("button", { type: "button", class: "btn", onclick: function () {
                  dl(imageBlob, fileName);
                } }, QT.t("Download JPG"))
              )
            ));
          })(blob, name);
          completed++;
        }
        M(out, QT.t("HEIC conversion complete.") + " " + completed + " " + QT.t("image(s) converted."), "ok");
      } catch (err) {
        M(out, err && err.message ? err.message : QT.t("The HEIC images could not be converted."), "er");
      } finally {
        busy = false;
        runButton.disabled = false;
      }
    }

    runButton = E("button", { type: "button", class: "btn primary", onclick: convert }, QT.t("Convert HEIC to JPG"));
    el.appendChild(F(QT.t("HEIC images"), input, QT.t("Up to 20 images · 30 MB each · processed on this device.")));
    el.appendChild(F(QT.t("JPG quality"), quality));
    el.appendChild(E("p", { class: "hint" }, QT.t("Convert iPhone HEIC or HEIF photos into standard JPG files for websites, forms and sharing. Each image can be downloaded separately.")));
    el.appendChild(E("div", { class: "tool-actions" }, runButton));
    el.appendChild(out);
    el.appendChild(results);
  }

  QT.add({
    id: "heic-to-jpg",
    name: "HEIC to JPG Converter",
    cat: "image",
    icon: "📷",
    added: "2026-12-02",
    updated: "2026-12-02",
    kw: "heic to jpg, heic to jpeg, heif to jpg, iphone photo converter, convert heic online, heic converter",
    desc: "Convert HEIC and HEIF iPhone photos to JPG online. Choose image quality and download standard JPEG files privately in your browser.",
    intro: "Convert photos from an iPhone or other HEIC-capable device into JPG images that are easier to upload, share and open across apps. Select multiple HEIC or HEIF photos, choose the JPG quality and download each converted image. Processing stays on your device.",
    related: ["image-tool", "image-resizer", "compress-image-to-50kb", "png-to-webp"],
    render: renderHeicToJpg
  });

  /* ------------------------------------------------------------------ *
   * OCR PDF: render each page, recognize text and export a TXT file.
   * ------------------------------------------------------------------ */
  function renderOcrPdf(el) {
    var input = E("input", { type: "file", class: "file", accept: "application/pdf,.pdf", "aria-label": "PDF file" });
    var language = E("select", { "aria-label": "OCR language" },
      E("option", { value: "eng", selected: QT.locale !== "ar" && QT.locale !== "es" && QT.locale !== "hi" }, QT.t("English")),
      E("option", { value: "ara", selected: QT.locale === "ar" }, QT.t("Arabic")),
      E("option", { value: "spa", selected: QT.locale === "es" }, QT.t("Spanish")),
      E("option", { value: "hin", selected: QT.locale === "hi" }, QT.t("Hindi"))
    );
    var result = E("textarea", { class: "area tall", readonly: "", rows: "12", "aria-label": "Recognized text" });
    var out = OUT();
    var convertButton;
    var busy = false;

    async function run() {
      if (busy) return;
      var file = input.files && input.files[0];
      result.value = "";
      if (!file) { M(out, QT.t("Choose a PDF file first."), "er"); return; }
      if (file.size > 20 * 1024 * 1024) { M(out, QT.t("This OCR tool supports PDF files up to 20 MB."), "er"); return; }
      busy = true;
      convertButton.disabled = true;
      var pdf = null;
      var loadingTask = null;
      var worker = null;
      var pagesText = [];
      try {
        M(out, QT.t("Loading the PDF and OCR engines…"));
        var pdfjs = await QT.PDFJS();
        var Tesseract = await QT.OCR();
        loadingTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false });
        pdf = await loadingTask.promise;
        if (pdf.numPages > 10) throw new Error(QT.t("This OCR tool supports PDFs with up to 10 pages."));
        M(out, QT.t("Preparing the OCR language data…"));
        worker = await Tesseract.createWorker(language.value, 1, {
          workerPath: new URL(QT.asset("vendor/worker.min.js?v=7.0.0"), document.baseURI).href,
          corePath: new URL(QT.asset("vendor/tesseract-core-lstm.wasm.js?v=7.0.0"), document.baseURI).href,
          langPath: new URL(QT.asset("vendor/tessdata"), document.baseURI).href.replace(/\/$/, ""),
          gzip: false,
          workerBlobURL: false,
          cacheMethod: "write",
          logger: function (message) {
            if (message && message.status) {
              var percent = typeof message.progress === "number" ? " " + Math.round(message.progress * 100) + "%" : "";
              M(out, QT.t("OCR engine") + ": " + message.status + percent);
            }
          }
        });

        for (var pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
          M(out, QT.t("Recognizing page") + " " + pageNumber + " " + QT.t("of") + " " + pdf.numPages + "…");
          var page = await pdf.getPage(pageNumber);
          var base = page.getViewport({ scale: 1 });
          var scale = Math.min(2.2, 2400 / Math.max(base.width, base.height), Math.sqrt(5000000 / Math.max(1, base.width * base.height)));
          var viewport = page.getViewport({ scale: Math.max(0.5, scale) });
          var canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.ceil(viewport.width));
          canvas.height = Math.max(1, Math.ceil(viewport.height));
          var context = canvas.getContext("2d", { alpha: false });
          if (!context) throw new Error(QT.t("Your browser could not create an image canvas."));
          context.fillStyle = "#ffffff";
          context.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvas: canvas, viewport: viewport, background: "#ffffff" }).promise;
          var recognized = await worker.recognize(canvas, { rotateAuto: true });
          pagesText.push("----- " + QT.t("Page") + " " + pageNumber + " -----\n" + String(recognized.data.text || "").trim());
          canvas.width = 1; canvas.height = 1;
          page.cleanup();
          result.value = pagesText.join("\n\n");
        }
        M(out, QT.t("Text extraction complete.") + " " + QT.quantity(pdf.numPages, "page"), "ok");
      } catch (err) {
        M(out, err && err.message ? err.message : QT.t("OCR could not read this PDF."), "er");
      } finally {
        if (worker) { try { await worker.terminate(); } catch (_) {} }
        if (pdf && pdf.destroy) { try { await pdf.destroy(); } catch (_) {} }
        else if (loadingTask && loadingTask.destroy) { try { await loadingTask.destroy(); } catch (_) {} }
        busy = false;
        convertButton.disabled = false;
      }
    }

    convertButton = E("button", { type: "button", class: "btn primary", onclick: run }, QT.t("Extract text from PDF"));
    el.appendChild(F(QT.t("PDF file"), input, QT.t("One PDF · up to 20 MB and 10 pages · processed on this device.")));
    el.appendChild(F(QT.t("OCR language"), language));
    el.appendChild(E("p", { class: "hint" }, QT.t("OCR reads text from scanned PDF pages and images. The first run downloads the selected language model from this site and may take a little longer. Results are editable text, not a searchable replacement PDF.")));
    el.appendChild(E("div", { class: "tool-actions" },
      convertButton,
      copyButton(function () { return result.value; }),
      E("button", { type: "button", class: "btn", onclick: function () {
        if (result.value.trim()) dl(new Blob([result.value], { type: "text/plain;charset=utf-8" }), input.files[0].name.replace(/\.pdf$/i, "") + "-ocr.txt");
      } }, QT.t("Download TXT"))
    ));
    el.appendChild(out);
    el.appendChild(F(QT.t("Recognized text"), result));
  }

  QT.add({
    id: "ocr-pdf",
    name: "OCR PDF – Extract Text",
    cat: "pdf",
    icon: "🔎",
    added: "2026-12-02",
    updated: "2026-12-03",
    kw: "pdf to text, pdf text extractor, extract text from pdf, extract text from scanned pdf, ocr pdf, pdf ocr, searchable pdf text, scan to text, arabic pdf ocr, hindi pdf ocr, devanagari ocr, image to text",
    desc: "Convert scanned PDF pages to text with browser-based OCR. Recognize English, Arabic, Hindi or Spanish and download the extracted text.",
    intro: "Turn scanned PDF pages into editable text with optical character recognition (OCR). Choose English, Arabic, Hindi or Spanish, process up to ten pages and copy or download the recognized text. The PDF, OCR engine and selected language model are processed locally in your browser.",
    related: ["pdf-to-jpg", "pdf-organize-pages", "images-to-pdf"],
    render: renderOcrPdf
  });

})();
