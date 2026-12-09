"use strict";
// Batch 1: 6 Original High-Intent PDF Guides
module.exports = [
  {
    slug: "how-to-sign-a-pdf-without-printing",
    toolId: "sign-pdf",
    category: "pdf",
    keyword: "how to sign a pdf without printing",
    intent: "Transactional / How-to",
    title: "How to Sign a PDF Without Printing (Free & Private)",
    meta: "Sign any PDF contract, lease, or form online without printing or scanning. Draw or type your signature privately in your browser.",
    intro: "Printing a PDF just to sign it with a pen and scan it back wastes paper, degrades document clarity, and slows down approvals. You can add a crisp drawn or typed signature directly to any PDF page in seconds—without installing Adobe Acrobat or uploading private contracts to a third-party server.",
    sections: [
      {
        h2: "When an Electronic Signature on a PDF Is Accepted",
        p: [
          "For everyday business and personal paperwork—rental leases, NDA agreements, freelance contracts, permission slips, and HR onboarding forms—a handwritten-style electronic signature embedded on the PDF is widely accepted across the US (ESIGN Act), UK, Canada, Australia, and the EU (eIDAS simple electronic signature).",
          "Only specialized legal filings (such as notarized deeds or government tenders requiring a cryptographic certificate) need a PKI digital certificate. For everything else, placing a clean signature image directly onto the signature line is fast and legally recognized."
        ]
      },
      {
        h2: "Step-by-Step: Sign a PDF in Your Browser",
        steps: [
          "Open the Quicktoolls Sign PDF tool and drag your PDF file into the upload area (up to 50 MB, processed locally).",
          "Choose the exact page number where the signature line appears, then pick your preferred signature size (Small, Medium, or Large) and position (Bottom left, Bottom center, or Bottom right).",
          "Draw your signature on the white signature pad using a mouse, trackpad, finger, or stylus—or type your name in the Typed signature field for a neat italic signature. Switch between black or blue ink as needed.",
          "Click Sign PDF & download. The tool trims excess blank space around your signature, respects rotated pages, and saves a new signed copy without altering your original file."
        ]
      },
      {
        h2: "Drawn vs. Typed vs. Certificate Signatures",
        table: {
          headers: ["Signature Type", "Best Use Cases", "Privacy & Setup", "Certificate Required?"],
          rows: [
            ["Drawn on canvas", "Contracts, leases, school & HR forms", "100% in-browser, zero uploads", "No"],
            ["Typed italic text", "Fast sign-off on desktop keyboards", "100% in-browser, accessible", "No"],
            ["Certificate-based (PKI)", "Government filings, notarized deeds", "Requires paid CA token/smartcard", "Yes"]
          ]
        }
      },
      {
        h2: "Practical Example: Signing a 4-Page Apartment Lease",
        p: [
          "Suppose your landlord emails a 4-page PDF lease with the tenant signature block at the bottom right of page 4. Instead of hunting for a printer, open the lease in Sign PDF, set Page number to 4, select Bottom right and Medium size, draw your signature in blue ink (which makes it visually distinct from printed black text), and download the signed PDF ready to reply by email."
        ]
      }
    ],
    faq: [
      ["Does signing a PDF online upload my contract to a server?", "No. Quicktoolls embeds your signature locally inside your browser using the bundled PDF engine, so confidential contracts never leave your device."],
      ["Can I sign a PDF on an iPhone or Android phone?", "Yes. The signature pad supports touch and stylus input on mobile browsers without installing an app."],
      ["Will signing overwrite my original PDF?", "No. Your browser downloads a separate file ending in -signed.pdf while keeping your original document intact."],
      ["What if my PDF page is rotated sideways?", "The tool reads each page's rotation and crop box so your signature lands upright rather than sideways."]
    ],
    relatedTools: ["pdf-flattener", "pdf-organize-pages", "pdf-merge"],
    relatedArticles: ["flatten-fillable-pdf-form-before-sending", "remove-pdf-metadata-before-sharing"],
    sources: [
      { label: "U.S. ESIGN Act Overview (FDIC)", url: "https://www.fdic.gov/resources/supervision-and-examinations/consumer-compliance-examination-manual/documents/10/x-3-1.pdf" },
      { label: "EU eIDAS Regulation Overview", url: "https://digital-strategy.ec.europa.eu/en/policies/eidas-regulation" }
    ],
    conclusion: "Skip the printer and scanner next time a form lands in your inbox. Open the free Quicktoolls Sign PDF tool, add your drawn or typed signature locally, and send back a sharp, readable PDF in under a minute."
  },
  {
    slug: "extract-text-from-scanned-pdf-ocr",
    toolId: "ocr-pdf",
    category: "pdf",
    keyword: "extract text from scanned pdf free",
    intent: "Problem-solving / How-to",
    title: "How to Extract Text from a Scanned PDF Free (OCR)",
    meta: "Turn scanned PDF pages and photos into editable, copyable text using free browser-based OCR for English, Arabic, Spanish, and Hindi.",
    intro: "If you have ever tried to highlight text inside a scanned PDF only to realize the entire page is a flat image, you need Optical Character Recognition (OCR). Modern browser-based OCR lets you extract editable text from scanned PDFs and document photos privately—without sending sensitive scans to a cloud API.",
    sections: [
      {
        h2: "Why You Cannot Copy Text from Scanned PDFs",
        p: [
          "PDFs come in two varieties: digitally generated PDFs (exported from Word or Google Docs, which store real text characters) and image-based PDFs (created by flatbed scanners or phone cameras, which store only pixels).",
          "Because image-based PDFs contain no text layer, Ctrl+F search and copy-paste do nothing. OCR analyzes pixel shapes, detects lines and letters, and outputs plain text you can edit, quote, or translate."
        ]
      },
      {
        h2: "Step-by-Step: Extract Text with Local Browser OCR",
        steps: [
          "Open Quicktoolls OCR PDF and select your scanned PDF (up to 10 pages, 20 MB) or a clear PNG/JPG/WebP photo of a document.",
          "Pick the document's primary language (English, Arabic, Spanish, or Hindi). Matching the language model dramatically improves recognition accuracy.",
          "Click Extract text from PDF. On the first run, the browser downloads the local language model directly from Quicktoolls and runs Tesseract WebAssembly on your device.",
          "Review the extracted text page by page, then click Copy or Download TXT to save an editable .txt file."
        ]
      },
      {
        h2: "Tips to Maximize OCR Accuracy",
        table: {
          headers: ["Scan Factor", "Recommended Setting", "Why It Matters"],
          rows: [
            ["Resolution", "200–300 DPI", "Small 9–10 pt body text blurs below 150 DPI"],
            ["Lighting & Contrast", "Even light, dark text on white", "Shadows and creases create false characters"],
            ["Orientation", "Upright (0°)", "Rotate sideways scans first with Rotate PDF"],
            ["Language Model", "Match primary script", "Prevents misreading accents, Arabic, or Devanagari"]
          ]
        }
      },
      {
        h2: "Practical Example: Pulling Clauses from a Scanned Invoice or Lease",
        p: [
          "Instead of retyping a 3-page scanned equipment invoice into a spreadsheet, run it through OCR PDF with English selected. In seconds you get separated page blocks you can copy directly into Excel, Notion, or Word—and if the scan was sideways, straighten it first with Rotate PDF Pages for cleaner line detection."
        ]
      }
    ],
    faq: [
      ["Are my scanned documents uploaded to an external OCR server?", "No. Both PDF rendering and Tesseract OCR run locally inside your browser tab using WebAssembly."],
      ["Can I run OCR on a regular JPG or PNG photo instead of a PDF?", "Yes. The tool accepts both PDF files and PNG, JPG, or WebP images directly."],
      ["Why does OCR sometimes misread handwritten notes?", "Tesseract LSTM models are trained primarily on printed typefaces; neat block printing works reasonably well, while cursive handwriting usually requires manual proofreading."],
      ["Does this create a searchable PDF or editable text?", "It outputs clean, editable plain text you can copy or download as a .txt file."]
    ],
    relatedTools: ["pdf-rotate", "pdf-to-jpg", "text-cleaner"],
    relatedArticles: ["clean-up-text-copied-from-pdf-or-word", "how-to-sign-a-pdf-without-printing"],
    sources: [
      { label: "Tesseract OCR Documentation", url: "https://tesseract-ocr.github.io/tessdoc/" }
    ],
    conclusion: "Stop retyping scanned pages by hand. Run your scan through the free Quicktoolls OCR PDF tool to extract editable text privately right in your browser."
  },
  {
    slug: "remove-pdf-metadata-before-sharing",
    toolId: "pdf-metadata-remover",
    category: "pdf",
    keyword: "how to remove metadata from pdf",
    intent: "Privacy / Practical How-to",
    title: "How to Remove Metadata from a PDF Before Sharing",
    meta: "Strip hidden author names, software tags, timestamps, and XMP metadata from any PDF locally in your browser before sharing.",
    intro: "Every PDF exported from Word, macOS Preview, or Adobe InDesign quietly carries hidden metadata: your full name, company username, editing software, creation timestamps, and embedded XML (XMP) streams. Before submitting a blind job application, client bid, or public report, stripping that metadata takes only seconds.",
    sections: [
      {
        h2: "What Hidden Metadata Lives Inside a PDF?",
        p: [
          "PDFs store document properties in two separate places: the classic Info dictionary (Title, Author, Subject, Keywords, Creator, Producer, CreationDate, ModDate) and modern XML-based XMP /Metadata streams attached to the document catalog or individual pages.",
          "Many basic online cleaners only blank out the Info dictionary—or worse, write their own website name into Creator and Producer—leaving XMP streams untouched. A proper cleanup removes both the Info dictionary entries and XMP metadata streams without injecting replacement tags."
        ]
      },
      {
        h2: "Step-by-Step: Clean PDF Metadata Privately",
        steps: [
          "Open Quicktoolls PDF Metadata Remover and select or drop your PDF file.",
          "Click Remove PDF metadata. The tool inspects the Info dictionary and XMP streams locally in your browser.",
          "Download the cleaned copy (-metadata-clean.pdf) and check the on-screen summary showing which metadata fields were cleared.",
          "Open the downloaded PDF in Adobe Reader, Chrome, or Preview and press Ctrl+D (Cmd+D on Mac) to verify Document Properties are blank."
        ]
      },
      {
        h2: "What Metadata Removal Does—and Does Not—Remove",
        table: {
          headers: ["Data Element", "Removed?", "Notes"],
          rows: [
            ["Author, Title, Subject, Keywords", "Yes", "Cleared from Info dictionary"],
            ["Creator, Producer & Timestamps", "Yes", "Saved with updateMetadata: false"],
            ["XMP /Metadata XML streams", "Yes", "Deleted from catalog and pages"],
            ["Visible text, headers, images", "No", "Requires manual editing or redaction"]
          ]
        }
      },
      {
        h2: "Practical Example: Submitting an Anonymous Academic Paper or RFP Bid",
        p: [
          "Double-blind peer reviews and competitive procurement bids often disqualify files that reveal the author's name or organization in Document Properties. Running your final export through PDF Metadata Remover guarantees your username and workstation software tags are gone while preserving every page's visual layout."
        ]
      }
    ],
    faq: [
      ["Does removing metadata change how my PDF looks or prints?", "No. Visual page content, fonts, and layout remain identical; only hidden document property dictionaries and XMP streams are stripped."],
      ["Does Quicktoolls add its own name as the PDF Producer?", "No. The file is saved with metadata updates disabled so no replacement Creator, Producer, or timestamp is written."],
      ["Is removing metadata the same as redacting sensitive text?", "No. Metadata removal only clears hidden file properties—visible names, logos, or comments on the page must still be removed before exporting."],
      ["Are my files uploaded to a server?", "No. All PDF processing happens locally in your browser."]
    ],
    relatedTools: ["pdf-flattener", "pdf-watermark", "sign-pdf"],
    relatedArticles: ["flatten-fillable-pdf-form-before-sending", "how-to-sign-a-pdf-without-printing"],
    sources: [
      { label: "ISO 32000-1 PDF Specification (Metadata)", url: "https://opensource.adobe.com/dc-acrobat-sdk-docs/pdfstandards/PDF32000_2008.pdf" }
    ],
    conclusion: "Protect your privacy before clicking Send. Run your finished document through the Quicktoolls PDF Metadata Remover to strip hidden properties locally in seconds."
  },
  {
    slug: "flatten-fillable-pdf-form-before-sending",
    toolId: "pdf-flattener",
    category: "pdf",
    keyword: "how to flatten a fillable pdf",
    intent: "Practical Workflow / How-to",
    title: "How to Flatten a Fillable PDF Form Before Sending",
    meta: "Lock filled-in PDF form fields into static page content so answers cannot be edited or disappear in other PDF viewers.",
    intro: "Have you ever filled out a PDF application, emailed it, and heard back that the form arrived completely blank? That happens because different PDF viewers render interactive AcroForm fields inconsistently—and leave them editable. Flattening your PDF bakes your typed answers permanently into the page.",
    sections: [
      {
        h2: "Why Interactive PDF Forms Break Across Viewers",
        p: [
          "Interactive PDF forms store your typed answers in separate form-field objects (AcroForm widgets) floating above the page. When someone opens that file in Apple Preview, a mobile browser, or a print shop's RIP software, unflattened fields can render blank, shift alignment, or remain accidentally editable.",
          "Flattening merges every text field, checkbox, radio button, and dropdown selection directly into the underlying page graphics so the document looks identical everywhere."
        ]
      },
      {
        h2: "Step-by-Step: Flatten a PDF Form in Seconds",
        steps: [
          "Finish filling out your PDF form and save it to your device.",
          "Open Quicktoolls Flatten PDF and drop the filled PDF into the file picker.",
          "Click Flatten PDF. The tool verifies that AcroForm fields exist, flattens them into static page content, and reports the exact number of fields locked.",
          "Open the downloaded -flattened.pdf file and verify that your answers appear clearly and cannot be clicked or edited."
        ]
      },
      {
        h2: "Flattened PDF vs. Password-Protected PDF",
        table: {
          headers: ["Feature", "Flattened PDF", "Password-Protected PDF"],
          rows: [
            ["Locks form field values", "Yes (permanent)", "Only if viewer respects permissions"],
            ["Fixes blank-field viewer bugs", "Yes", "No"],
            ["Requires password to open", "No", "Optional (user password)"],
            ["Best for", "HR, tax, school & client forms", "Encrypting confidential files"]
          ]
        }
      },
      {
        h2: "Practical Example: Locking a Completed W-9 or Onboarding Form",
        p: [
          "After typing your business details into a fillable W-9 or vendor onboarding form, sign it with Sign PDF and then run it through Flatten PDF. Recipients on Windows, macOS, and mobile will all see the exact same locked values, and nobody can accidentally overwrite a tax ID or checkbox."
        ]
      }
    ],
    faq: [
      ["Can flattened PDF form fields be edited again later?", "No. Flattening permanently converts form widgets into static page content, so always keep your original editable PDF if you might need to revise it."],
      ["What if I upload a PDF that has no interactive form fields?", "Quicktoolls detects that there are no AcroForm fields and alerts you instead of modifying the file unnecessarily."],
      ["Does flattening remove hyperlinks or sticky-note comments?", "Flattening specifically targets interactive form fields; standard page links and non-form annotations may remain interactive."],
      ["Is my filled form uploaded to a server?", "No. Everything runs locally in your browser so personal and financial details stay on your device."]
    ],
    relatedTools: ["sign-pdf", "pdf-metadata-remover", "pdf-organize-pages"],
    relatedArticles: ["how-to-sign-a-pdf-without-printing", "remove-pdf-metadata-before-sharing"],
    sources: [
      { label: "PDF Association — Interactive Forms Overview", url: "https://pdfa.org/" }
    ],
    conclusion: "Make sure your completed forms arrive exactly as you filled them. Use the free Quicktoolls Flatten PDF tool to lock interactive fields locally before emailing or printing."
  },
  {
    slug: "split-large-pdf-for-email-attachment",
    toolId: "pdf-split-by-size",
    category: "pdf",
    keyword: "split large pdf for email attachment",
    intent: "Problem-solving / How-to",
    title: "How to Split a Large PDF for Email Attachments",
    meta: "Split oversized PDF files into smaller parts under 5 MB, 10 MB, or 20 MB for Gmail, Outlook, and portal uploads—privately in your browser.",
    intro: "Nothing stalls a deadline faster than an email bouncing back with 'Attachment exceeds maximum size limit.' When compressing a heavy multi-page PDF is not enough—or when you cannot afford to degrade photo quality—splitting the PDF by target file size lets you send crisp pages cleanly within any limit.",
    sections: [
      {
        h2: "Common Email & Upload Portal Attachment Limits",
        table: {
          headers: ["Service / Platform", "Max Attachment Size", "Recommended Split Target"],
          rows: [
            ["Gmail (outgoing)", "25 MB total", "15–18 MB (accounts for Base64 overhead)"],
            ["Outlook / Microsoft 365", "20 MB default", "12–15 MB"],
            ["Yahoo Mail", "25 MB total", "15–18 MB"],
            ["Job, visa & university portals", "2 MB – 10 MB", "2 MB, 5 MB, or 8 MB"]
          ]
        }
      },
      {
        h2: "Why Email Limits Are Smaller Than They Look",
        p: [
          "Email protocols encode binary attachments in Base64, which inflates a PDF's size by roughly 33%. A 19 MB PDF becomes ~25.3 MB in transit and can bounce on a 25 MB mailbox limit. Choosing a split target 25–30% below the stated email cap prevents delivery failures."
        ]
      },
      {
        h2: "Step-by-Step: Split a PDF by Target Megabytes",
        steps: [
          "Open Quicktoolls Split PDF by File Size and select your large PDF (up to 150 MB).",
          "Enter your target size per part in megabytes—for example 5 MB for strict portals or 15 MB for Gmail/Outlook (decimals like 0.5 MB or 2.5 MB are supported).",
          "Click Split PDF by size. The browser groups consecutive pages into parts without re-compressing or blurring your pages.",
          "Download individual parts or click Download all (ZIP) to save every numbered part at once."
        ]
      },
      {
        h2: "Practical Example: Sending a 38 MB Architectural Portfolio via Outlook",
        p: [
          "If your 24-page portfolio is 38 MB and Outlook caps attachments at 20 MB, enter 12 MB as your target size. Quicktoolls splits the PDF into three clean sequential parts (part 1, part 2, part 3) with exact page ranges shown so you can send them in three clearly labeled emails."
        ]
      }
    ],
    faq: [
      ["Does splitting a PDF by size reduce image or text quality?", "No. Pages are copied losslessly into smaller PDF files without re-rendering or blurring images."],
      ["Why is one split part slightly above my target size?", "If a single page contains a huge high-resolution scan larger than your target, that page cannot be split further—the tool places it in its own part and warns you."],
      ["When should I compress a PDF instead of splitting it?", "If a portal only accepts a single file under 200 KB or 1 MB, use Compress PDF to 200KB instead; if you can send multiple files and need full print quality, split by size."],
      ["Are my PDF files uploaded during splitting?", "No. All splitting and ZIP packaging run locally inside your browser."]
    ],
    relatedTools: ["pdf-extract-pages", "pdf-merge", "compress-pdf-to-200kb"],
    relatedArticles: ["add-page-numbers-to-pdf-skip-cover", "remove-pdf-metadata-before-sharing"],
    sources: [
      { label: "Google Workspace Gmail Attachment Limits", url: "https://support.google.com/mail/answer/6584" }
    ],
    conclusion: "Beat email bounce errors without sacrificing document quality. Use Quicktoolls Split PDF by File Size to divide large PDFs into clean, ready-to-send parts in seconds."
  },
  {
    slug: "add-page-numbers-to-pdf-skip-cover",
    toolId: "pdf-page-numbers",
    category: "pdf",
    keyword: "add page numbers to pdf skip first page",
    intent: "How-to / Document Formatting",
    title: "How to Add Page Numbers to a PDF (and Skip the Cover)",
    meta: "Number PDF pages in the bottom or top margin, start from any number, and skip the cover page—free and private in your browser.",
    intro: "After merging separate PDFs into a single report, thesis, or client proposal, the pages rarely have consistent numbering—and almost nobody wants a '1' stamped on the title cover. You can add clean, properly aligned page numbers to any PDF while skipping the cover page in under a minute.",
    sections: [
      {
        h2: "Why Cover Pages Should Stay Unnumbered",
        p: [
          "Standard style guides (APA, MLA, Chicago, and corporate report templates) leave the cover or title page unnumbered so the design stays clean, then begin numbering on page 2—either as '1' (content page 1) or '2' (document page 2).",
          "When you combine chapters exported from different apps using Merge PDF Files, adding fresh page numbers at the end gives the entire packet one continuous sequence."
        ]
      },
      {
        h2: "Step-by-Step: Number PDF Pages and Skip Page 1",
        steps: [
          "Open Quicktoolls Add Page Numbers to PDF and drop your merged PDF into the file picker.",
          "Set Starting number to 1 (or 2 if you want the second page labeled '2').",
          "Choose your preferred Position: Bottom center, Bottom right, Top center, or Top right.",
          "Check Skip first page (cover page), then click Add page numbers to download your numbered PDF."
        ]
      },
      {
        h2: "Choosing the Best Page Number Placement",
        table: {
          headers: ["Document Type", "Recommended Position", "Cover Setting"],
          rows: [
            ["Business reports & proposals", "Bottom right", "Skip first page, start at 1"],
            ["Academic papers (APA / MLA)", "Top right", "Skip title page if required"],
            ["Printed manuals & booklets", "Bottom center", "Skip cover, start at 1"],
            ["Legal exhibits & packets", "Bottom right", "Number all pages from 1"]
          ]
        }
      },
      {
        h2: "Practical Example: Assembling a 15-Page Quarterly Board Deck",
        p: [
          "Combine your cover sheet, executive summary, and financial appendix with Merge PDF Files, then open Add Page Numbers to PDF. Select Bottom right, enable Skip first page, and start at 1. Every landscape and portrait page stays aligned because the tool accounts for each page's rotation and crop box."
        ]
      }
    ],
    faq: [
      ["Will page numbers overlap my existing footer text?", "Numbers are placed cleanly in the outer 24 pt margin. Always preview the first and last numbered pages if your document already has tight footers."],
      ["Does it work on mixed portrait and landscape PDFs?", "Yes. The tool reads each page's visible dimensions and rotation so numbers stay upright in the right margin."],
      ["Can I start numbering from a number higher than 1?", "Yes. Enter any whole number (such as 15 for Chapter 2) in the Starting number field."],
      ["Is my PDF uploaded to a server?", "No. Page numbering runs locally inside your browser."]
    ],
    relatedTools: ["pdf-merge", "pdf-organize-pages", "pdf-watermark"],
    relatedArticles: ["split-large-pdf-for-email-attachment", "remove-pdf-metadata-before-sharing"],
    sources: [
      { label: "APA Style — Page Header & Numbering", url: "https://apastyle.apa.org/style-grammar-guidelines/paper-format/page-header" }
    ],
    conclusion: "Give merged reports and proposals a polished finish. Open Quicktoolls Add Page Numbers to PDF to number your pages cleanly—and leave the cover untouched."
  }
];
