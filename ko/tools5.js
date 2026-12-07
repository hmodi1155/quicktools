/*!
 * Quicktoolls — focused PDF, image and developer utilities.
 * All processing is performed locally in the browser.
 */
(function () {
  "use strict";
  var QT = window.QT, E = QT.E, F = QT.F, OUT = QT.OUT, M = QT.M, dl = QT.dl;
  var PDF = function () { return QT.PDFL(); };
  function fileInput(accept) { return E("input", {type:"file",class:"file",accept:accept,"aria-label":"Choose file"}); }
  function button(label, fn) { return E("button",{type:"button",class:"btn primary",onclick:fn},QT.t(label)); }
  function pdfLoad(file, PDFLib) { return PDFLib.PDFDocument.load(file.arrayBuffer ? file.arrayBuffer() : file); }
  function addTool(meta, render) { meta.render=render; QT.add(meta); }
  function pdfError(out, err, fallback) { M(out, err && err.message ? err.message : QT.t(fallback), "er"); }

  function renderPdfPageNumbers(el) {
    var input=fileInput("application/pdf,.pdf"), start=E("input",{type:"number",class:"input",value:"1",min:"1"}), out=OUT();
    async function run(){var f=input.files&&input.files[0];if(!f){M(out,QT.t("Choose a PDF file first."),"er");return;}try{
      M(out,QT.t("Adding page numbers…"));var L=await PDF(),d=await L.PDFDocument.load(await f.arrayBuffer()),font=await d.embedFont(L.StandardFonts.Helvetica),pages=d.getPages();
      pages.forEach(function(p,i){var s=p.getSize(),n=Number(start.value||1)+i;p.drawText(String(n),{x:s.width/2-5,y:22,size:10,font:font,color:L.rgb(.25,.25,.25)});});
      var b=await d.save();dl(new Blob([b],{type:"application/pdf"}),f.name.replace(/\.pdf$/i,"")+"-numbered.pdf");M(out,QT.t("PDF saved.")+" "+pages.length+" "+QT.t("pages."),"ok");
    }catch(e){pdfError(out,e,"The PDF could not be saved.");}}
    el.appendChild(F(QT.t("PDF file"),input));el.appendChild(F(QT.t("Starting number"),start));el.appendChild(button("Add page numbers",run));el.appendChild(out);
  }
  function renderPdfWatermark(el) {
    var input=fileInput("application/pdf,.pdf"), label=E("input",{type:"text",class:"input",value:"CONFIDENTIAL",maxLength:"80"}), opacity=E("input",{type:"range",min:"0.05",max:"0.8",step:"0.05",value:"0.18"}),out=OUT();
    async function run(){var f=input.files&&input.files[0],t=label.value.trim();if(!f||!t){M(out,QT.t("Choose a PDF file and enter watermark text."),"er");return;}try{
      M(out,QT.t("Applying watermark…"));var L=await PDF(),d=await L.PDFDocument.load(await f.arrayBuffer()),font=await d.embedFont(L.StandardFonts.Helvetica);
      d.getPages().forEach(function(p){var s=p.getSize(),size=Math.max(18,Math.min(64,s.width/10));p.drawText(t,{x:s.width*.12,y:s.height*.48,size:size,font:font,color:L.rgb(.45,.45,.45),opacity:Number(opacity.value),rotate:L.degrees(-35)});});
      var b=await d.save();dl(new Blob([b],{type:"application/pdf"}),f.name.replace(/\.pdf$/i,"")+"-watermarked.pdf");M(out,QT.t("PDF saved."),"ok");
    }catch(e){pdfError(out,e,"The PDF could not be saved.");}}
    el.appendChild(F(QT.t("PDF file"),input));el.appendChild(F(QT.t("Watermark text"),label));el.appendChild(F(QT.t("Opacity"),opacity));el.appendChild(button("Add watermark",run));el.appendChild(out);
  }
  function renderPdfMetadata(el) {
    var input=fileInput("application/pdf,.pdf"),out=OUT();
    async function run(){var f=input.files&&input.files[0];if(!f){M(out,QT.t("Choose a PDF file first."),"er");return;}try{
      M(out,QT.t("Removing PDF metadata…"));var L=await PDF(),d=await L.PDFDocument.load(await f.arrayBuffer());d.setTitle("");d.setAuthor("");d.setSubject("");d.setKeywords([]);d.setCreator("Quicktoolls");d.setProducer("Quicktoolls");d.setCreationDate(new Date(0));d.setModificationDate(new Date());
      var b=await d.save();dl(new Blob([b],{type:"application/pdf"}),f.name.replace(/\.pdf$/i,"")+"-metadata-clean.pdf");M(out,QT.t("PDF metadata cleaned and saved."),"ok");
    }catch(e){pdfError(out,e,"The PDF could not be saved.");}}
    el.appendChild(F(QT.t("PDF file"),input));el.appendChild(E("p",{class:"hint"},QT.t("Remove common document information fields. This does not remove visible text, annotations or hidden content.")));el.appendChild(button("Remove PDF metadata",run));el.appendChild(out);
  }
  function renderFlattenPdf(el) {
    var input=fileInput("application/pdf,.pdf"),out=OUT();
    async function run(){var f=input.files&&input.files[0];if(!f){M(out,QT.t("Choose a PDF file first."),"er");return;}try{
      M(out,QT.t("Flattening PDF form fields…"));var L=await PDF(),d=await L.PDFDocument.load(await f.arrayBuffer()),form=d.getForm();form.flatten();
      var b=await d.save();dl(new Blob([b],{type:"application/pdf"}),f.name.replace(/\.pdf$/i,"")+"-flattened.pdf");M(out,QT.t("Flattened PDF saved."),"ok");
    }catch(e){pdfError(out,e,"The PDF could not be flattened.");}}
    el.appendChild(F(QT.t("PDF file"),input));el.appendChild(E("p",{class:"hint"},QT.t("Flatten interactive form fields into page content. Existing non-form annotations may remain interactive.")));el.appendChild(button("Flatten PDF",run));el.appendChild(out);
  }
  function renderPdfSplitSize(el) {
    var input=fileInput("application/pdf,.pdf"),limit=E("input",{type:"number",class:"input",value:"5",min:"1",max:"100"}),out=OUT();
    async function run(){var f=input.files&&input.files[0],mb=Number(limit.value);if(!f||!mb||mb<1||mb>100){M(out,QT.t("Choose a PDF and enter a size from 1 to 100 MB."),"er");return;}try{
      M(out,QT.t("Splitting PDF by estimated file size…"));var L=await PDF(),src=await L.PDFDocument.load(await f.arrayBuffer()),count=src.getPageCount(),groups=[],group=[];
      for(var i=0;i<count;i++){group.push(i);var test=await L.PDFDocument.create(),pages=await test.copyPages(src,group);pages.forEach(function(p){test.addPage(p);});var bytes=await test.save();if(bytes.length>mb*1048576&&group.length>1){group.pop();groups.push(group);group=[i];}}
      if(group.length)groups.push(group);
      for(var g=0;g<groups.length;g++){var d=await L.PDFDocument.create(),ps=await d.copyPages(src,groups[g]);ps.forEach(function(p){d.addPage(p);});var b=await d.save();dl(new Blob([b],{type:"application/pdf"}),f.name.replace(/\.pdf$/i,"")+"-part-"+(g+1)+".pdf");}
      M(out,QT.t("Created PDF parts.")+" "+groups.length,"ok");
    }catch(e){pdfError(out,e,"The PDF could not be split.");}}
    el.appendChild(F(QT.t("PDF file"),input));el.appendChild(F(QT.t("Target size per part (MB)"),limit));el.appendChild(E("p",{class:"hint"},QT.t("The tool estimates each part size; fonts and shared resources can make the final files differ from the target.")));el.appendChild(button("Split PDF by size",run));el.appendChild(out);
  }
  function imageCanvas(file, maxW, maxH, quality, type) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () {
        var scale = Math.min(1, maxW / img.width, maxH / img.height);
        var canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        var context = canvas.getContext("2d");
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        canvas.toBlob(function (blob) {
          if (blob) resolve({ blob: blob, width: canvas.width, height: canvas.height });
          else reject(new Error("Image export failed."));
        }, type, quality);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("The image could not be opened."));
      };
      img.src = url;
    });
  }
  function renderImageResize(el){var input=fileInput("image/*"),w=E("input",{type:"number",class:"input",value:"1200",min:"1"}),h=E("input",{type:"number",class:"input",value:"1200",min:"1"}),out=OUT();
    async function run(){var f=input.files&&input.files[0];if(!f){M(out,QT.t("Choose an image first."),"er");return;}try{var r=await imageCanvas(f,Number(w.value),Number(h.value),.92,"image/png");dl(r.blob,f.name.replace(/\.[^.]+$/,"")+"-"+r.width+"x"+r.height+".png");M(out,QT.t("Image resized and saved.")+" "+r.width+" × "+r.height,"ok");}catch(e){pdfError(out,e,"The image could not be processed.");}}
    el.appendChild(F(QT.t("Image file"),input));el.appendChild(F(QT.t("Maximum width (pixels)"),w));el.appendChild(F(QT.t("Maximum height (pixels)"),h));el.appendChild(E("p",{class:"hint"},QT.t("Keeps the original aspect ratio and never enlarges the image.")));el.appendChild(button("Resize image",run));el.appendChild(out);}
  function renderPngWebp(el){var input=fileInput("image/png"),quality=E("input",{type:"range",min:".4",max:".95",step:".05",value:".85"}),out=OUT();
    async function run(){var f=input.files&&input.files[0];if(!f){M(out,QT.t("Choose a PNG image first."),"er");return;}try{var r=await imageCanvas(f,12000,12000,Number(quality.value),"image/webp");if(r.blob.type!=="image/webp")throw new Error("WebP export is not supported by this browser.");dl(r.blob,f.name.replace(/\.png$/i,"")+".webp");M(out,QT.t("WebP image saved.")+" "+Math.round((1-r.blob.size/f.size)*100)+"% "+QT.t("size change"),"ok");}catch(e){pdfError(out,e,"The image could not be converted.");}}
    el.appendChild(F(QT.t("PNG image"),input));el.appendChild(F(QT.t("WebP quality"),quality));el.appendChild(button("Convert PNG to WebP",run));el.appendChild(out);}
  function renderImage100kb(el){var input=fileInput("image/*"),out=OUT();
    async function run(){var f=input.files&&input.files[0];if(!f){M(out,QT.t("Choose an image first."),"er");return;}try{M(out,QT.t("Compressing image…"));var best=null;for(var scale=1;scale>=.25;scale-=.15){for(var q=.86;q>=.35;q-=.13){var r=await imageCanvas(f,Math.round(5000*scale),Math.round(5000*scale),q,"image/jpeg");if(!best||r.blob.size<best.blob.size)best=r;if(r.blob.size<=100*1024)break;}if(best&&best.blob.size<=100*1024)break;}var name=f.name.replace(/\.[^.]+$/,"")+".jpg";dl(best.blob,name);M(out,(best.blob.size<=102400?QT.t("Image compressed below 100 KB."):"Could not reach 100 KB; downloaded the smallest result found.")+" "+Math.round(best.blob.size/1024)+" KB","ok");}catch(e){pdfError(out,e,"The image could not be processed.");}}
    el.appendChild(F(QT.t("Image file"),input));el.appendChild(E("p",{class:"hint"},QT.t("Exports as JPEG. Transparent areas become a solid background. The tool tries several sizes and quality levels.")));el.appendChild(button("Compress image to 100 KB",run));el.appendChild(out);}
  function renderTextTool(el, kind) {
    var input = E("textarea", {class:"area tall", rows:"12", spellcheck:"false", placeholder:QT.t("Paste your code here…")});
    var output = E("textarea", {class:"area tall", rows:"12", readonly:"", spellcheck:"false"});
    var out = OUT();
    function run() {
      try {
        var s = input.value, result = s;
        if (kind === "sql") {
          result = s.replace(/\s+/g, " ").replace(/\s*(,|=|<>|<=|>=)\s*/g, " $1 ")
            .replace(/\b(SELECT|FROM|WHERE|AND|OR|GROUP BY|ORDER BY|HAVING|LIMIT|JOIN|LEFT JOIN|RIGHT JOIN|INNER JOIN|ON|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM)\b/gi, "\n$1").trim();
        }
        if (kind === "xml") {
          var parser = new DOMParser();
          var doc = parser.parseFromString(s, "application/xml");
          if (doc.querySelector("parsererror")) throw new Error("Invalid XML. Check the tags and nesting.");
          result = new XMLSerializer().serializeToString(doc).replace(/></g, ">\n<");
        }
        if (kind === "html") result = s.replace(/<!--[\s\S]*?-->/g, "").replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").trim();
        if (kind === "css") result = s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*([{}:;,])\s*/g, "$1").replace(/\s+/g, " ").replace(/;}/g, "}").trim();
        output.value = result;
        M(out, QT.t("Done. Output is ready to copy."), "ok");
      } catch (e) {
        M(out, e.message || QT.t("Could not process the input."), "er");
      }
    }
    var actions = E("div", {class:"tool-actions"});
    actions.appendChild(button(kind === "sql" ? "Format SQL" : kind === "xml" ? "Format XML" : kind === "html" ? "Minify HTML" : "Minify CSS", run));
    var copy = E("button", {type:"button", class:"btn", onclick:function () {
      output.select();
      document.execCommand("copy");
      M(out, QT.t("Copied."), "ok");
    }}, QT.t("Copy result"));
    actions.appendChild(copy);
    el.appendChild(F(QT.t("Input"), input));
    el.appendChild(actions);
    el.appendChild(F(QT.t("Result"), output));
    el.appendChild(out);
  }
  addTool({id:"pdf-page-numbers",name:"Add Page Numbers to PDF",cat:"pdf",icon:"🔢",added:"2026-12-02",updated:"2026-12-02",kw:"add page numbers to pdf, number pdf pages, pdf page numbering online",desc:"Add page numbers to every PDF page in your browser. Choose a starting number and download the numbered document privately.",intro:"Add simple centered page numbers to a PDF and save a new copy without uploading the document.",related:["pdf-organize-pages","pdf-rotate","pdf-merge"]},renderPdfPageNumbers);
  addTool({id:"pdf-watermark",name:"Add Watermark to PDF",cat:"pdf",icon:"💧",added:"2026-12-02",updated:"2026-12-02",kw:"pdf watermark, add text watermark to pdf, stamp pdf online",desc:"Add a diagonal text watermark to PDF pages. Set the watermark text and opacity, then save the processed PDF locally.",intro:"Stamp a short text watermark across every page of a PDF. Processing happens in your browser.",related:["sign-pdf","pdf-page-numbers","pdf-organize-pages"]},renderPdfWatermark);
  addTool({id:"pdf-metadata-remover",name:"PDF Metadata Remover",cat:"pdf",icon:"🧹",added:"2026-12-02",updated:"2026-12-07",kw:"pdf metadata remover, remove metadata from PDF, clear PDF author, PDF title, PDF subject and PDF keywords",desc:"Remove supported PDF metadata fields in your browser. Download a cleaned copy; page text, annotations and attachments stay unchanged.",intro:"Remove a PDF's title, author, subject and keyword fields in your browser. The tool sets Creator and Producer to Quicktoolls and adjusts the dates; it does not redact page text, annotations or attachments.",related:["pdf-watermark","sign-pdf","pdf-organize-pages"]},renderPdfMetadata);
  addTool({id:"pdf-flattener",name:"Flatten PDF",cat:"pdf",icon:"📄",added:"2026-12-02",updated:"2026-12-02",kw:"flatten pdf, flatten pdf form fields, make pdf form non editable",desc:"Flatten interactive PDF form fields into page content and download a new PDF processed on your device.",intro:"Make supported interactive form fields part of the page content using browser-based PDF processing.",related:["sign-pdf","pdf-organize-pages","pdf-merge"]},renderFlattenPdf);
  addTool({id:"pdf-split-by-size",name:"Split PDF by File Size",cat:"pdf",icon:"✂️",added:"2026-12-02",updated:"2026-12-02",kw:"split pdf by size, split pdf into 5mb parts, pdf file size splitter",desc:"Split a PDF into smaller page-based files using a target size in MB. Files are created locally in your browser.",intro:"Divide a long PDF into page-based parts with an approximate maximum file size. Final sizes can vary because PDF resources are shared.",related:["pdf-extract-pages","pdf-merge","compress-pdf-to-100kb"]},renderPdfSplitSize);
  addTool({id:"image-resizer",name:"Image Resizer by Pixels",cat:"image",icon:"📐",added:"2026-12-02",updated:"2026-12-02",kw:"image resizer, resize image to pixels, resize photo online, image dimensions",desc:"Resize an image to fit maximum pixel dimensions while preserving its aspect ratio. Export the resized image locally as PNG.",intro:"Set maximum width and height in pixels and resize an image without stretching it.",related:["image-tool","image-crop-rotate","compress-image-to-50kb"]},renderImageResize);
  addTool({id:"png-to-webp",name:"PNG to WebP Converter",cat:"image",icon:"🖼️",added:"2026-12-02",updated:"2026-12-02",kw:"png to webp, convert png to webp online, webp converter",desc:"Convert PNG images to smaller WebP files with adjustable quality. Conversion runs locally in your browser.",intro:"Convert a PNG image to WebP and adjust quality before downloading.",related:["image-tool","image-resizer","compress-image-to-50kb"]},renderPngWebp);
  addTool({id:"compress-image-to-100kb",name:"Compress Image to 100KB",cat:"image",icon:"🗜️",added:"2026-12-02",updated:"2026-12-02",kw:"compress image to 100kb, reduce photo to 100kb, image compressor 100kb",desc:"Compress an image toward a 100 KB target by trying smaller dimensions and JPEG quality settings in your browser.",intro:"Create a JPEG image close to or below 100 KB by automatically testing several dimensions and quality levels.",related:["compress-image-to-50kb","image-tool","image-resizer"]},renderImage100kb);
  addTool({id:"sql-formatter",name:"SQL Formatter",cat:"dev",icon:"🗃️",added:"2026-12-02",updated:"2026-12-02",kw:"sql formatter, format sql online, sql beautifier",desc:"Format SQL queries with readable clause breaks in your browser. Your query stays on your device.",intro:"Add line breaks around common SQL clauses to make queries easier to inspect. This lightweight formatter does not fully parse every SQL dialect.",related:["json-formatter","xml-formatter","regex-tester"]},function(el){renderTextTool(el,"sql");});
  addTool({id:"xml-formatter",name:"XML Formatter",cat:"dev",icon:"🧩",added:"2026-12-02",updated:"2026-12-02",kw:"xml formatter, format xml online, xml beautifier",desc:"Validate and format XML into readable markup in your browser. Your XML is processed locally.",intro:"Check XML syntax with the browser parser and format the document with line breaks between tags.",related:["json-formatter","sql-formatter","html-minifier"]},function(el){renderTextTool(el,"xml");});
  addTool({id:"html-minifier",name:"HTML Minifier",cat:"dev",icon:"📦",added:"2026-12-02",updated:"2026-12-02",kw:"html minifier, minify html online, compress html code",desc:"Minify HTML by removing comments and unnecessary whitespace. Process source code privately in your browser.",intro:"Remove HTML comments and redundant whitespace between tags to create a more compact source string.",related:["css-minifier","xml-formatter","json-formatter"]},function(el){renderTextTool(el,"html");});
  addTool({id:"css-minifier",name:"CSS Minifier",cat:"dev",icon:"🎨",added:"2026-12-02",updated:"2026-12-02",kw:"css minifier, minify css online, compress css code",desc:"Minify CSS by removing comments and unnecessary whitespace. Your stylesheet stays in your browser.",intro:"Remove CSS comments and redundant spaces around common punctuation for a compact stylesheet.",related:["html-minifier","sql-formatter","json-formatter"]},function(el){renderTextTool(el,"css");});
})();
