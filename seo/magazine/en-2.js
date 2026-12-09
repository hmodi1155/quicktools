"use strict";
// Batch 2: 5 Image Guides + 1 Developer Guide (Articles 7-12)
module.exports = [
  {
    slug: "convert-iphone-heic-photos-to-jpg-windows",
    toolId: "heic-to-jpg",
    category: "image",
    keyword: "convert iphone heic to jpg on windows",
    intent: "Problem-solving / How-to",
    title: "How to Convert iPhone HEIC Photos to JPG on Windows",
    meta: "Convert iPhone HEIC and HEIF photos to standard JPG files on Windows or any browser—batch convert up to 20 photos privately.",
    intro: "Apple iPhones save photos in HEIC (High Efficiency Image Container) by default to save storage, but Windows PCs, older photo editors, and many government or job-application websites still reject .heic uploads. You can convert up to 20 iPhone HEIC photos to standard JPG directly in your browser without paying for Windows extensions or uploading private pictures.",
    sections: [
      {
        h2: "Why Windows and Web Portals Reject HEIC Files",
        p: [
          "HEIC uses the HEVC (H.265) codec, which carries patent licensing requirements. Because of this, Windows requires a separate HEVC Video Extension to preview HEIC natively, and most web forms still whitelist only .jpg, .png, and .webp.",
          "Converting HEIC to JPG gives you universal compatibility across every operating system, email client, CMS, and print kiosk."
        ]
      },
      {
        h2: "Step-by-Step: Batch Convert HEIC to JPG Privately",
        steps: [
          "Open Quicktoolls HEIC to JPG Converter and drag up to 20 .heic or .heif photos into the file box.",
          "Select your preferred JPG quality: Smaller file (78%), Balanced (88% — recommended for most photos), or High quality (94%).",
          "Click Convert HEIC to JPG. The bundled local WebAssembly decoder converts each image right on your device.",
          "Download photos individually or click Download all JPGs (ZIP) to save the entire batch at once."
        ]
      },
      {
        h2: "HEIC vs. JPG: Quick Comparison",
        table: {
          headers: ["Feature", "HEIC (.heic / .heif)", "JPG (.jpg / .jpeg)"],
          rows: [
            ["Typical file size", "30–50% smaller than JPG", "Slightly larger, widely optimized"],
            ["Windows & web portal support", "Limited without extensions", "Universal (100% support)"],
            ["Email & social sharing", "Often auto-converted", "Works everywhere immediately"],
            ["Best for", "iPhone storage efficiency", "Uploading, printing & sharing"]
          ]
        }
      },
      {
        h2: "Bonus Tip: Stop Future iPhone Transfers from Exporting HEIC",
        p: [
          "On your iPhone, go to Settings → Photos → Transfer to Mac or PC and choose Automatic. When you plug your phone into Windows via USB, iOS will transfer compatible JPGs automatically—and for any HEIC files already on your computer, Quicktoolls converts them in seconds."
        ]
      }
    ],
    faq: [
      ["Are my personal iPhone photos uploaded to a cloud server?", "No. Quicktoolls runs the HEIC decoder locally in your browser using WebAssembly, so your photos never leave your device."],
      ["Can I convert multiple HEIC photos at once?", "Yes. Select up to 20 HEIC or HEIF files (up to 30 MB each) and download them individually or in a single ZIP archive."],
      ["Does converting HEIC to JPG reduce photo quality?", "At Balanced (88%) or High quality (94%), visual differences are virtually imperceptible to the human eye."],
      ["Does this work on Mac, Chromebook, and Android too?", "Yes. It runs in any modern desktop or mobile browser."]
    ],
    relatedTools: ["image-resizer", "compress-image-to-100kb", "avif-to-jpg"],
    relatedArticles: ["convert-avif-images-to-jpg-for-compatibility", "resize-photos-for-websites-without-losing-quality"],
    sources: [
      { label: "Apple Support — Using HEIF/HEVC Media on Apple Devices", url: "https://support.apple.com/en-us/116944" }
    ],
    conclusion: "Need your iPhone photos in JPG right now? Open the free Quicktoolls HEIC to JPG Converter and batch-convert them privately in seconds."
  },
  {
    slug: "convert-avif-images-to-jpg-for-compatibility",
    toolId: "avif-to-jpg",
    category: "image",
    keyword: "convert avif to jpg online",
    intent: "Problem-solving / How-to",
    title: "How to Convert AVIF Images to JPG for Any App or Site",
    meta: "Saved a web image as .avif that Photoshop, Word, or your CMS will not open? Convert AVIF to standard JPG privately in your browser.",
    intro: "Modern websites increasingly serve images in AVIF format because it shrinks page weight dramatically. The downside hits when you save an image to your computer and discover Microsoft Word, PowerPoint, older Photoshop versions, or email tools refuse to open .avif files. Converting AVIF to JPG solves the issue immediately.",
    sections: [
      {
        h2: "Why Downloaded Web Images Save as .avif",
        p: [
          "AVIF (AV1 Image File Format) achieves smaller file sizes than JPEG and WebP, so CDNs like Cloudflare and major e-commerce sites serve it automatically to Chrome, Edge, Firefox, and Safari.",
          "While browsers decode AVIF natively, many desktop apps, office suites, and print services still expect standard JPEG or PNG files."
        ]
      },
      {
        h2: "Step-by-Step: Convert AVIF to JPG Locally",
        steps: [
          "Open Quicktoolls AVIF to JPG Converter and drag your .avif file into the picker.",
          "Adjust the JPG quality slider (85–92% preserves sharp detail for presentations and web publishing).",
          "Click Convert to JPG. Because your browser already has a native AVIF decoder, conversion happens instantaneously with zero uploads.",
          "Inspect the preview and click Download JPG to save your compatible image."
        ]
      },
      {
        h2: "AVIF vs. WebP vs. JPG",
        table: {
          headers: ["Format", "Compression", "Transparency", "Desktop & App Support"],
          rows: [
            ["AVIF", "Smallest files", "Yes", "Growing (often unsupported in older apps)"],
            ["WebP", "Very good", "Yes", "Strong in browsers, mixed in office apps"],
            ["JPG", "Good", "No (white fill)", "Universal across every app & device"]
          ]
        }
      },
      {
        h2: "Practical Example: Adding a Product Photo to PowerPoint or Word",
        p: [
          "If a supplier's website saves product shots as .avif and PowerPoint refuses to insert them, convert each file in AVIF to JPG at 90% quality. Transparent product cutouts automatically receive a clean white background so they blend seamlessly onto white slides."
        ]
      }
    ],
    faq: [
      ["What happens to transparent areas when converting AVIF to JPG?", "JPEG does not support transparency, so transparent pixels are filled with a clean white background instead of turning black."],
      ["Does this tool work offline after the page loads?", "Yes. It relies on your browser's built-in AVIF decoder and HTML5 canvas—no external server is contacted."],
      ["Can I also resize the image after converting?", "Yes. Open Image Resizer by Pixels if you need exact pixel dimensions for a blog or form."],
      ["Why did my browser say it cannot open an AVIF file?", "Make sure you are using a current version of Chrome, Edge, Firefox, or Safari (16+), all of which include native AVIF decoding."]
    ],
    relatedTools: ["heic-to-jpg", "png-to-webp", "image-resizer"],
    relatedArticles: ["convert-iphone-heic-photos-to-jpg-windows", "resize-photos-for-websites-without-losing-quality"],
    sources: [
      { label: "MDN Web Docs — Image File Type & Format Guide (AVIF)", url: "https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types#avif_image" }
    ],
    conclusion: "Never get stuck with an unopenable .avif download again. Convert any AVIF image to universal JPG privately with Quicktoolls AVIF to JPG Converter."
  },
  {
    slug: "resize-photos-for-websites-without-losing-quality",
    toolId: "image-resizer",
    category: "image",
    keyword: "resize image for web without losing quality",
    intent: "Practical / Web Performance",
    title: "How to Resize Photos for Websites Without Losing Quality",
    meta: "Learn the right pixel dimensions and formats (WebP, JPG, PNG) to resize photos for fast websites and Core Web Vitals.",
    intro: "Uploading a raw 4000×3000 smartphone photo directly to a blog post or online store can add 4 MB of unnecessary weight to a single page—hurting Google Core Web Vitals (LCP) and mobile conversions. Resizing to the exact maximum pixel dimensions your layout actually displays keeps photos razor-sharp at a fraction of the size.",
    sections: [
      {
        h2: "Recommended Pixel Dimensions for Common Web Uses",
        table: {
          headers: ["Placement", "Recommended Width", "Aspect Ratio", "Best Format"],
          rows: [
            ["Full-width hero banner", "1600–1920 px", "16:9", "WebP or JPG (80–85%)"],
            ["Blog post content image", "1200 px", "16:9 or 4:3", "WebP or JPG (82%)"],
            ["E-commerce product photo", "1000–1200 px", "1:1", "WebP or JPG (85%)"],
            ["Open Graph / social preview", "1200 × 630 px", "1.91:1", "JPG or PNG"],
            ["Avatar / profile photo", "400 × 400 px", "1:1", "WebP or PNG"]
          ]
        }
      },
      {
        h2: "3 Rules for Sharp Resizing Without Distortion",
        p: [
          "1. Always preserve aspect ratio: never force a 4:3 photo into a 16:9 box by stretching pixels—crop first if you need a different ratio.",
          "2. Never upscale small images: enlarging a 400 px thumbnail to 1200 px only creates blurry artifacts and bigger files.",
          "3. Resize once from the original: repeatedly saving a JPEG re-encodes compression blocks each time."
        ]
      },
      {
        h2: "Step-by-Step: Resize Images in Pixels Locally",
        steps: [
          "Open Quicktoolls Image Resizer by Pixels and drop your original photo.",
          "Enter your target Maximum width (e.g., 1200) and either leave Maximum height blank to scale proportionally or set a bounding box.",
          "Choose Output format (WebP for smallest web pages, JPG for universal photos, PNG for crisp UI graphics) and adjust Quality.",
          "Click Resize image to preview the exact dimensions and byte size, and download the finished file."
        ]
      }
    ],
    faq: [
      ["What happens if I enter width but leave height blank?", "Quicktoolls calculates the exact proportional height automatically so your photo is never stretched."],
      ["Will the tool enlarge a photo that is smaller than my target width?", "No. It never upscales smaller images, preventing soft, pixelated results."],
      ["Should I choose WebP, JPG, or PNG for my website?", "Use WebP (80–85% quality) for most web photos—it is typically 25–35% smaller than JPG at equivalent visual quality. Use PNG only for sharp icons or screenshots needing lossless edges."],
      ["Are my images uploaded anywhere?", "No. Resizing runs locally on your browser's canvas."]
    ],
    relatedTools: ["png-to-webp", "image-crop-rotate", "compress-image-to-100kb"],
    relatedArticles: ["convert-iphone-heic-photos-to-jpg-windows", "embed-images-as-base64-data-uri-when-to-use"],
    sources: [
      { label: "web.dev — Optimize Largest Contentful Paint (LCP)", url: "https://web.dev/articles/optimize-lcp" }
    ],
    conclusion: "Faster images mean faster rankings and happier visitors. Resize your photos cleanly to exact pixel dimensions with Quicktoolls Image Resizer by Pixels."
  },
  {
    slug: "how-to-watermark-photos-before-posting-online",
    toolId: "image-watermark",
    category: "image",
    keyword: "how to watermark photos online free",
    intent: "Creator Workflow / How-to",
    title: "How to Watermark Photos Before Posting Online (Free)",
    meta: "Add clean, subtle text watermarks to photos for portfolios, Etsy listings, and real estate—free and private in your browser.",
    intro: "Whether you are sharing client proofs, listing handmade products on Etsy, or publishing property photos, a subtle watermark protects your credit without ruining the image. Here is how to place effective, professional watermarks locally without installing heavy editing software.",
    sections: [
      {
        h2: "Where to Place a Watermark So It Works",
        p: [
          "A tiny watermark tucked into the far bottom corner is trivial to crop out in two seconds. Conversely, a bright opaque banner across the center ruins the photo for legitimate buyers.",
          "The sweet spot is a semi-transparent text watermark (20–35% opacity) placed either slightly off-center over a detailed area or tiled gently across client proof images."
        ]
      },
      {
        h2: "Step-by-Step: Add a Text Watermark in Your Browser",
        steps: [
          "Open Quicktoolls Image Watermark and select your photo.",
          "Type your brand name, domain (e.g., © studio.example), or 'PROOF' in the watermark text field.",
          "Adjust font size, opacity (start around 25–35%), color, and position (corner, center, or tiled) while watching the live preview.",
          "Click Apply watermark & download to save a watermarked copy while keeping your original clean."
        ]
      },
      {
        h2: "Watermark Settings by Use Case",
        table: {
          headers: ["Use Case", "Opacity", "Placement", "Recommended Text"],
          rows: [
            ["Portfolio / Blog Photos", "20–30%", "Bottom right (inset)", "© YourBrand.com"],
            ["Client Proofs", "30–40%", "Center or Tiled", "PROOF — DO NOT PRINT"],
            ["Real Estate / Listings", "25–35%", "Lower center", "Agency Name"],
            ["Digital Downloads Preview", "35–45%", "Diagonal / Tiled", "PREVIEW ONLY"]
          ]
        }
      }
    ],
    faq: [
      ["Does watermarking modify my original photo file?", "No. Your browser exports a new watermarked image and never overwrites your original file."],
      ["Should I use white or black text for a watermark?", "Light white text at 25–35% opacity works well over dark or varied backgrounds; dark text works best over bright skies or white studio backdrops."],
      ["Can I also watermark a PDF document?", "Yes. Use Quicktoolls Add Watermark to PDF for multi-page PDF documents (including Arabic and Unicode text)."],
      ["Are my photos uploaded to a server?", "No. Everything is drawn locally in your browser."]
    ],
    relatedTools: ["image-crop-rotate", "image-resizer", "pdf-watermark"],
    relatedArticles: ["resize-photos-for-websites-without-losing-quality", "convert-iphone-heic-photos-to-jpg-windows"],
    sources: [
      { label: "U.S. Copyright Office — Visual Arts Registration", url: "https://www.copyright.gov/registration/visual-arts/" }
    ],
    conclusion: "Protect your photography and product visuals before publishing. Add a clean, custom watermark in seconds with Quicktoolls Image Watermark."
  },
  {
    slug: "embed-images-as-base64-data-uri-when-to-use",
    toolId: "image-to-base64",
    category: "image",
    keyword: "image to base64 data uri html css",
    intent: "Developer Performance Guide",
    title: "Image to Base64 Data URI: When to Use It (and When Not To)",
    meta: "Learn how to convert images to Base64 data URIs for HTML and CSS, the 33% size trade-off, and when inline embedding actually helps.",
    intro: "Converting an image into a Base64 data URI lets you embed it directly inside an HTML <img> tag or CSS background-image—eliminating an extra network request. Used on tiny UI icons, it can speed up rendering; used on large photos, it bloats your stylesheet and ruins caching. Knowing the cutoff saves real milliseconds.",
    sections: [
      {
        h2: "How a Base64 Data URI Works",
        p: [
          "A data URI encodes raw binary image bytes into printable ASCII characters prefixed with a MIME type, such as data:image/png;base64,iVBORw0KGgo.... Because the browser already has the image bytes inside the HTML or CSS response, it paints immediately without a second HTTP round trip.",
          "The trade-off: Base64 encoding increases payload size by approximately 33% (3 binary bytes become 4 ASCII characters), and inline images cannot be cached independently from the HTML or CSS file."
        ]
      },
      {
        h2: "When to Inline vs. When to Serve Normal Image Files",
        table: {
          headers: ["Asset Type", "Typical Size", "Use Base64 Data URI?", "Why"],
          rows: [
            ["Tiny UI icons / bullets", "< 2 KB", "Yes (good fit)", "Avoids extra request overhead"],
            ["Single-file HTML emails / reports", "< 20 KB", "Yes", "Self-contained with zero broken links"],
            ["Hero banners & photos", "> 20 KB", "No", "Bloats HTML/CSS & breaks browser caching"],
            ["Vector logos", "Any", "Prefer inline <svg>", "Smaller and sharper than Base64 PNG"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Generate Ready-to-Paste HTML & CSS Snippets",
        steps: [
          "Open Quicktoolls Image to Base64 Converter and drop your icon or small image (up to 10 MB).",
          "Inspect the exact original file size versus Base64 text size shown automatically.",
          "Copy the full Data URI, Raw Base64 string, or the ready-to-paste CSS background-image and HTML <img> snippets.",
          "Need to inspect an existing Base64 string? Paste it into the bottom Data URI → image panel to preview and download the decoded file."
        ]
      }
    ],
    faq: [
      ["Why is Base64 roughly 33% larger than the original image file?", "Base64 represents every 3 bytes (24 bits) of binary data as 4 ASCII characters (6 bits each), resulting in a 4:3 (~33.3%) size expansion before gzip/Brotli."],
      ["Does Base64 work in HTML email signatures?", "Some email clients (like Gmail web) block data: URIs for security reasons. Test in your target client or host public email logos over HTTPS."],
      ["Can I decode a Base64 data URI back into a PNG or JPG?", "Yes. Paste any data:image/...;base64,... string into the lower panel of Image to Base64 Converter to preview and download it with the right file extension."],
      ["Is my image uploaded to convert it?", "No. Conversion uses your browser's local FileReader API."]
    ],
    relatedTools: ["base64", "png-to-webp", "css-minifier"],
    relatedArticles: ["base64-encoding-explained-for-developers", "minify-css-and-html-for-faster-page-loads"],
    sources: [
      { label: "MDN Web Docs — Data URLs", url: "https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/data" }
    ],
    conclusion: "Need a quick HTML or CSS data URI—or want to inspect an encoded image? Use Quicktoolls Image to Base64 Converter locally in your browser."
  },
  {
    slug: "decode-and-inspect-jwt-tokens-safely",
    toolId: "jwt-decoder",
    category: "dev",
    keyword: "how to decode jwt token safely",
    intent: "Developer Debugging & Security",
    title: "How to Decode and Inspect JWT Tokens Safely",
    meta: "Decode JSON Web Token headers, payloads, and exp/nbf/iat claims locally in your browser—plus key JWT security pitfalls to avoid.",
    intro: "When an API suddenly returns 401 Unauthorized, inspecting the JSON Web Token (JWT) usually reveals the cause in seconds: an expired exp claim, a mismatched aud audience, or a missing scope. Because JWT payloads are only Base64URL-encoded—not encrypted—you should always decode them locally in your browser, never by pasting production secrets into a remote server.",
    sections: [
      {
        h2: "Anatomy of a JSON Web Token (Header.Payload.Signature)",
        p: [
          "A standard signed JWT (JWS) consists of three Base64URL-encoded segments separated by dots: the Header (specifying alg and typ), the Payload (containing registered claims like iss, sub, aud, exp, nbf, iat plus custom claims), and the Signature (cryptographically verifying integrity).",
          "An encrypted token (JWE) has five dot-separated segments and cannot be read without the decryption key."
        ]
      },
      {
        h2: "Step-by-Step: Inspect a JWT Locally Without Uploading It",
        steps: [
          "Open Quicktoolls JWT Decoder and paste your token (with or without the 'Bearer ' prefix).",
          "Review the formatted Header and Payload JSON blocks and use Copy header or Copy payload as needed.",
          "Check the Registered claims table: timestamps for exp, nbf, and iat are automatically converted to human-readable ISO 8601 UTC dates, flagging expired or not-yet-active tokens.",
          "Watch for the red alg: 'none' warning, which indicates an unsigned, insecure token."
        ]
      },
      {
        h2: "Common Registered JWT Claims Explained",
        table: {
          headers: ["Claim", "Meaning", "Debugging Tip"],
          rows: [
            ["exp", "Expiration Time (Unix seconds)", "Compare against current UTC time; clock skew causes 401s"],
            ["nbf", "Not Before (Unix seconds)", "Token is invalid until this timestamp passes"],
            ["iat", "Issued At (Unix seconds)", "Useful for checking token age and refresh timing"],
            ["iss / aud", "Issuer / Audience", "Must match your auth provider and API identifier exactly"],
            ["sub", "Subject (User ID)", "Identifies the authenticated user or service account"]
          ]
        }
      },
      {
        h2: "Critical Security Reminder: Decoding Is Not Verification",
        p: [
          "Anyone can decode a JWT header and payload—and anyone can forge an unsigned payload. A browser-side decoder proves only that a token is structurally readable. Your backend must always verify the cryptographic signature against your trusted secret or JWKS public key, and explicitly reject alg: 'none'."
        ]
      }
    ],
    faq: [
      ["Is it safe to paste a JWT into Quicktoolls JWT Decoder?", "Decoding runs 100% locally in JavaScript with zero network requests. Even so, good security hygiene is to use staging or expired tokens rather than live production admin tokens on any website."],
      ["Why does my JWT have 5 dot-separated parts instead of 3?", "A 5-part token is an encrypted JWE (JSON Web Encryption) token rather than a signed JWS token, so its payload is encrypted and unreadable without the private key."],
      ["Why does exp show seconds instead of milliseconds?", "RFC 7519 defines NumericDate values (exp, nbf, iat) in Unix seconds since 1970-01-01T00:00:00Z—not JavaScript milliseconds."],
      ["Can this tool verify my HMAC or RSA signature?", "No. Signature verification requires your private secret or JWKS endpoint and should be performed inside your backend or local test suite."]
    ],
    relatedTools: ["base64", "timestamp-converter", "json-formatter"],
    relatedArticles: ["unix-timestamp-seconds-vs-milliseconds-guide", "base64-encoding-explained-for-developers"],
    sources: [
      { label: "RFC 7519 — JSON Web Token (JWT) Standard", url: "https://datatracker.ietf.org/doc/html/rfc7519" }
    ],
    conclusion: "Debug auth headers faster without leaking tokens to third-party servers. Paste your token into Quicktoolls JWT Decoder for instant local inspection."
  }
];
