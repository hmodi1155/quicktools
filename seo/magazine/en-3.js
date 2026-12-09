"use strict";
// Batch 3: 5 Developer Guides + 1 Text/SEO Guide (Articles 13-18)
module.exports = [
  {
    slug: "javascript-regex-cheat-sheet-with-examples",
    toolId: "regex-tester",
    category: "dev",
    keyword: "javascript regex examples cheat sheet",
    intent: "Developer Reference & Live Testing",
    title: "JavaScript Regex Cheat Sheet with Practical Examples",
    meta: "Master JavaScript regular expressions with real examples for emails, URLs, capture groups, and flags (g, i, m, s, u)—test patterns live.",
    intro: "Regular expressions can turn 40 lines of brittle string slicing into a single clean pattern—or silently break edge cases if a single flag is off. This practical JavaScript regex cheat sheet covers the patterns developers actually use every day, with live testing tips.",
    sections: [
      {
        h2: "Essential JavaScript Regex Flags",
        table: {
          headers: ["Flag", "Name", "What It Changes"],
          rows: [
            ["g", "Global", "Finds all matches instead of stopping at the first match"],
            ["i", "Case-insensitive", "Matches A and a identically"],
            ["m", "Multiline", "^ and $ match start/end of every line, not just the whole string"],
            ["s", "dotAll", "Allows . to match newline characters (\\n)"],
            ["u", "Unicode", "Enables full Unicode property escapes (\\p{L}) and emoji surrogate pairs"]
          ]
        }
      },
      {
        h2: "6 Copy-Ready JavaScript Regex Patterns",
        steps: [
          "ISO Date (YYYY-MM-DD): (?<year>\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\d|3[01]) — uses named capture groups.",
          "URL Slug validation: ^[a-z0-9]+(?:-[a-z0-9]+)*$ — ensures lowercase letters, digits, and single hyphens.",
          "Hex Color (#RGB or #RRGGBB): ^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$.",
          "Extract all hashtags (Unicode-safe with u flag): #[\\p{L}\\p{N}_]+.",
          "Basic Email format check: ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$ (leave full RFC delivery verification to confirmation emails).",
          "Duplicate adjacent words: \\b(\\w+)\\s+\\1\\b (with gi flags) — catches typos like 'the the'."
        ]
      },
      {
        h2: "Step-by-Step: Test Patterns Safely Before Shipping",
        p: [
          "Open Quicktoolls Regex Tester, enter your pattern, toggle the exact flags (g, i, m, s, u), and paste realistic multi-line sample text. Matches highlight in real time, and both numbered ($1, $2) and named capture groups appear in a clean table so you can verify offsets before pasting into production code."
        ]
      },
      {
        h2: "Avoiding Catastrophic Backtracking (ReDoS)",
        p: [
          "Never nest ambiguous quantifiers such as (a+)+$ on untrusted user input—a single malformed string can freeze a Node.js event loop. Prefer explicit character classes like [^\\s@]+ and keep patterns anchored."
        ]
      }
    ],
    faq: [
      ["Why does my regex only match once when I uncheck the g flag?", "Without the global (g) flag, JavaScript's RegExp.exec() stops after the very first match—matching how String.prototype.match() behaves in JS code."],
      ["When should I enable the u (Unicode) flag?", "Always enable u when matching non-Latin scripts (Arabic, Hindi, CJK), accented letters, or emojis—without u, JavaScript splits 4-byte emojis into two UTF-16 code units."],
      ["Does Quicktoolls Regex Tester run the same engine as my browser?", "Yes. It uses your browser's native JavaScript RegExp engine, so syntax and named capture groups match real JS behavior."],
      ["Are my test strings sent to a server?", "No. Everything runs locally inside your browser."]
    ],
    relatedTools: ["find-replace", "url-parser", "json-formatter"],
    relatedArticles: ["decode-and-inspect-jwt-tokens-safely", "seo-url-slug-best-practices-guide"],
    sources: [
      { label: "MDN Web Docs — Regular Expressions Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions" }
    ],
    conclusion: "Verify every capture group and edge case before committing code. Test your patterns live in Quicktoolls Regex Tester."
  },
  {
    slug: "unix-timestamp-seconds-vs-milliseconds-guide",
    toolId: "timestamp-converter",
    category: "dev",
    keyword: "unix timestamp seconds vs milliseconds",
    intent: "Developer Troubleshooting",
    title: "Unix Timestamp: Seconds vs. Milliseconds Explained",
    meta: "Fix 1970 and year-56000 date bugs by understanding 10-digit Unix seconds vs. 13-digit JavaScript milliseconds, plus UTC and ISO 8601.",
    intro: "If your app ever displayed a user's signup date as January 20, 1970—or the year 56,942—you ran into the classic Unix timestamp unit mismatch. Seconds (10 digits) and milliseconds (13 digits) look deceptively similar in JSON logs, yet mixing them up breaks expiration checks, analytics charts, and JWTs.",
    sections: [
      {
        h2: "Seconds vs. Milliseconds Across Popular Languages & APIs",
        table: {
          headers: ["Platform / Standard", "Default Unit", "Example (2026-11-30T12:00:00Z)", "Digits"],
          rows: [
            ["JavaScript (Date.now())", "Milliseconds", "1796040000000", "13 digits"],
            ["Java / Kotlin (System.currentTimeMillis)", "Milliseconds", "1796040000000", "13 digits"],
            ["Python (time.time()) / PHP / Go", "Seconds", "1796040000", "10 digits"],
            ["JWT (exp, iat, nbf) & Stripe API", "Seconds", "1796040000", "10 digits"],
            ["PostgreSQL / MySQL UNIX_TIMESTAMP()", "Seconds", "1796040000", "10 digits"]
          ]
        }
      },
      {
        h2: "Why Passing Seconds into new Date() Shows January 1970",
        p: [
          "JavaScript's new Date(value) expects milliseconds. If you pass a 10-digit Unix timestamp like 1796040000 directly into new Date(1796040000), JavaScript treats it as 1.79 billion milliseconds (~20.7 days after Jan 1, 1970). Multiplying by 1000 fixes it immediately: new Date(ts * 1000)."
        ]
      },
      {
        h2: "Step-by-Step: Convert Any Epoch Timestamp or ISO Date",
        steps: [
          "Open Quicktoolls Unix Timestamp Converter and paste any 10-digit, 13-digit, negative (pre-1970), or ISO 8601 date string.",
          "Leave Unit on Auto-detect or explicitly force Seconds or Milliseconds (handy for historical dates near 1970).",
          "Read the exact Unix seconds, Unix milliseconds, ISO 8601 (UTC), UTC time, local time, and relative time all at once.",
          "Click Use current time to grab a fresh epoch value, or Copy all to paste into a bug report."
        ]
      }
    ],
    faq: [
      ["What is a negative Unix timestamp?", "A negative Unix timestamp represents a date before January 1, 1970 UTC—for example, -86400 seconds is December 31, 1969 00:00:00 UTC."],
      ["Are Unix timestamps affected by time zones or Daylight Saving Time?", "No. A Unix epoch timestamp is always counted in UTC. Time zones only apply when formatting that timestamp for a human reader."],
      ["What is the Year 2038 problem?", "Signed 32-bit integers overflow at 2,147,483,647 (January 19, 2038 UTC). Modern 64-bit systems and JavaScript IEEE-754 numbers handle dates thousands of years beyond 2038 safely."],
      ["Does Quicktoolls convert timestamps locally?", "Yes. All date parsing and time-zone formatting run locally in your browser."]
    ],
    relatedTools: ["time-zone-converter", "jwt-decoder", "date-calculator"],
    relatedArticles: ["decode-and-inspect-jwt-tokens-safely", "calculate-business-days-between-dates-excluding-holidays"],
    sources: [
      { label: "MDN Web Docs — JavaScript Date Reference", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date" }
    ],
    conclusion: "Inspect any epoch value in seconds, milliseconds, UTC, and local time without writing throwaway console snippets—open Quicktoolls Unix Timestamp Converter."
  },
  {
    slug: "how-to-format-sql-queries-for-readability",
    toolId: "sql-formatter",
    category: "dev",
    keyword: "how to format sql queries cleanly",
    intent: "Developer Best Practices",
    title: "How to Format SQL Queries for Clean Code Reviews",
    meta: "Turn messy single-line SQL queries into readable, indented clauses—preserving strings, comments, and operators cleanly in your browser.",
    intro: "A 600-character single-line SQL query copied from an ORM log or analytics dashboard is almost impossible to debug—a misplaced OR or wrong JOIN condition can silently double your revenue numbers. Formatting SQL consistently makes logic bugs jump off the screen during debugging and code reviews.",
    sections: [
      {
        h2: "5 SQL Formatting Habits Senior Engineers Swear By",
        steps: [
          "Uppercase SQL keywords (SELECT, FROM, LEFT JOIN, WHERE, GROUP BY, ORDER BY) while keeping table and column names lowercase or snake_case.",
          "Start every major clause (SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT) on its own line.",
          "Indent boolean continuations (AND, OR, ON) one level beneath WHERE and JOIN so filter logic is scannable at a glance.",
          "Use meaningful table aliases (u for users, o for orders—never cryptic a, b, c) and qualify columns in multi-table joins.",
          "Keep string literals and comments untouched—never run blind find-and-replace over raw SQL."
        ]
      },
      {
        h2: "Before & After: Why Formatting Catches Bugs",
        table: {
          headers: ["Unformatted Log Query", "Readable Formatted Structure"],
          rows: [
            ["Hard to spot missing parentheses around OR", "Each AND/OR sits indented on its own line"],
            ["JOIN conditions buried mid-line", "LEFT JOIN and ON clearly aligned"],
            ["Code review diffs show entire query changed", "Line-based diffs highlight only the edited filter"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Format SQL Queries Privately",
        p: [
          "Open Quicktoolls SQL Formatter, paste your query from application logs or psql, and click Format SQL. The lexer-based formatter preserves quoted strings ('a = b'), -- line comments, /* block comments */, and multi-character operators (!=, <>, <=, >=, ::), then lets you Copy result or Download a .sql file—all locally so schema names never leave your device."
        ]
      }
    ],
    faq: [
      ["Will the SQL formatter corrupt text inside single quotes?", "No. It tokenizes string literals, double-quoted identifiers, bracketed identifiers, and SQL comments separately so their contents stay intact."],
      ["Does it break PostgreSQL :: casts or != operators?", "No. Multi-character operators including !=, <>, <=, >=, :=, =>, and :: are preserved cleanly."],
      ["Is my database query uploaded to a server?", "No. Formatting happens locally in your browser so private table names and credentials are never transmitted."],
      ["Does it validate SQL against my specific database schema?", "It formats SQL syntax for readability; always execute EXPLAIN or test queries in your staging database to validate schema and performance."]
    ],
    relatedTools: ["json-formatter", "xml-formatter", "csv-json-converter"],
    relatedArticles: ["convert-csv-to-json-for-apis-and-apps", "javascript-regex-cheat-sheet-with-examples"],
    sources: [
      { label: "PostgreSQL Official SQL Syntax Documentation", url: "https://www.postgresql.org/docs/current/sql-syntax.html" }
    ],
    conclusion: "Make your next query easier to read, debug, and review. Paste any raw query into Quicktoolls SQL Formatter for instant local formatting."
  },
  {
    slug: "minify-css-and-html-for-faster-page-loads",
    toolId: "css-minifier",
    category: "dev",
    keyword: "minify css and html for page speed",
    intent: "Web Performance / Core Web Vitals",
    title: "How to Minify CSS and HTML for Faster Page Loads",
    meta: "Shrink CSS and HTML payload size safely—preserving calc(), .card :hover, <script>, and inline spacing—to improve Core Web Vitals.",
    intro: "Every kilobyte of render-blocking CSS delays First Contentful Paint (FCP) and Largest Contentful Paint (LCP), especially on mobile networks. Minifying CSS and HTML strips comments, indentation, and redundant semicolons—often cutting 15–35% off raw file size before gzip or Brotli compression even begins.",
    sections: [
      {
        h2: "What Safe CSS & HTML Minification Removes vs. Preserves",
        table: {
          headers: ["Code Element", "Action During Minification", "Why It Matters"],
          rows: [
            ["/* CSS comments */ & <!-- HTML comments -->", "Removed (keeps <!--[if]>)", "Zero runtime effect; pure byte savings"],
            ["Spaces around { } ; , in CSS declarations", "Removed", "Compact output without changing cascade"],
            ["Space before : in selectors (.card :hover)", "Preserved!", "Dropping it changes descendant :hover to .card:hover"],
            ["Spaces inside calc(100% - 20px)", "Preserved!", "CSS calc() requires spaces around + and -"],
            ["<script>, <style>, <pre>, <textarea>", "Preserved verbatim", "Prevents breaking JS syntax or code blocks"],
            ["Space between <b>Hello</b> <i>world</i>", "Preserved as 1 space", "Prevents words from merging into Helloworld"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Minify Stylesheets and Markup Locally",
        steps: [
          "Open Quicktoolls CSS Minifier (for stylesheets) or HTML Minifier (for markup snippets).",
          "Paste your source code and click Minify CSS or Minify HTML.",
          "Check the exact byte savings (before → after and percentage reduced) in the status bar.",
          "Click Copy result or Download to save the minified .css or .html file."
        ]
      },
      {
        h2: "Do You Still Need Minification If Your Server Uses Brotli or Gzip?",
        p: [
          "Yes. While Brotli and Gzip compress repeated whitespace well, minifying first still yields an extra 5–15% reduction in transferred bytes and reduces browser parse time on lower-powered mobile CPUs."
        ]
      }
    ],
    faq: [
      ["Does Quicktoolls CSS Minifier break CSS custom property space toggles like --x: ;?", "No. The state-machine minifier preserves space toggles between : and ; as well as quoted strings and url(...) values."],
      ["Will HTML Minifier break inline JavaScript inside <script> tags?", "No. Raw-text tags (<script>, <style>, <pre>, <code>, and <textarea>) are preserved verbatim."],
      ["Should I edit minified files directly later?", "No. Always keep your readable formatted source files in Git and treat minified output as a deployment artifact."],
      ["Are my stylesheets or templates uploaded?", "No. Both minifiers run completely offline in your browser."]
    ],
    relatedTools: ["html-minifier", "xml-formatter", "gradient-generator"],
    relatedArticles: ["embed-images-as-base64-data-uri-when-to-use", "css-gradients-and-box-shadows-design-guide"],
    sources: [
      { label: "web.dev — Minify CSS for Faster Rendering", url: "https://web.dev/articles/minify-css" }
    ],
    conclusion: "Trim wasted bytes from your stylesheets and markup safely. Try Quicktoolls CSS Minifier and HTML Minifier right in your browser."
  },
  {
    slug: "base64-encoding-explained-for-developers",
    toolId: "base64",
    category: "dev",
    keyword: "what is base64 encoding used for",
    intent: "Developer Practical Guide",
    title: "Base64 Encoding Explained: UTF-8, URL-Safe & Common Uses",
    meta: "Understand how Base64 encoding works, Standard vs. Base64URL for JWTs and URLs, UTF-8 handling, and why Base64 is not encryption.",
    intro: "Base64 shows up everywhere in web development: HTTP Basic Auth headers, JWT segments, Kubernetes Secrets, email attachments (MIME), and inline data URIs. Yet Base64 is also one of the most misunderstood encodings—especially around Unicode text and security.",
    sections: [
      {
        h2: "What Base64 Actually Does (and Why It Is NOT Encryption)",
        p: [
          "Base64 translates arbitrary binary bytes into 64 safe printable ASCII characters (A–Z, a–z, 0–9, +, / plus = padding) so binary payloads survive text-only protocols like JSON, HTTP headers, and SMTP email.",
          "Base64 provides zero confidentiality: anyone can reverse it instantly with no key. Never rely on Base64 to 'hide' passwords or API keys."
        ]
      },
      {
        h2: "Standard Base64 vs. Base64URL",
        table: {
          headers: ["Variant", "62nd & 63rd Chars", "Padding (=)", "Where It Is Used"],
          rows: [
            ["Standard Base64 (RFC 4648 §4)", "+ and /", "Usually required", "HTTP Basic Auth, MIME email, Data URIs, K8s Secrets"],
            ["Base64URL (RFC 4648 §5)", "- and _", "Often omitted", "JWT headers & payloads, OAuth PKCE, URL query params"]
          ]
        }
      },
      {
        h2: "Why JavaScript's btoa() Fails on Emojis and Arabic Text",
        p: [
          "Browser btoa() only accepts Latin-1 (0–255) characters and throws an InvalidCharacterError on emojis, Arabic, Hindi, or CJK text. Proper encoding converts the string to UTF-8 bytes via TextEncoder first—which Quicktoolls Base64 Encode & Decode handles automatically."
        ]
      },
      {
        h2: "Step-by-Step: Encode or Decode UTF-8 & Base64URL Locally",
        steps: [
          "Open Quicktoolls Base64 Encode & Decode and choose Standard Base64 or URL-safe Base64.",
          "Type or paste UTF-8 text (including non-Latin scripts or JSON) in the Encode panel, or paste Base64 in the Decode panel.",
          "Copy the live output—or catch malformed characters and invalid UTF-8 byte sequences immediately."
        ]
      }
    ],
    faq: [
      ["Does Base64 make my text smaller or compressed?", "No. Base64 expands data by ~33% because every 3 binary bytes become 4 ASCII characters."],
      ["Why do some Base64 strings end with = or ==?", "The = character pads the final 4-character block when the input byte length is not a multiple of 3. Base64URL often omits padding."],
      ["Is Base64 safe for storing passwords?", "Never. Passwords must be hashed with a slow salted algorithm (Argon2id, bcrypt, or scrypt), never Base64-encoded."],
      ["Does Quicktoolls send my Base64 strings to a server?", "No. Encoding and decoding run 100% locally in your browser."]
    ],
    relatedTools: ["jwt-decoder", "url-codec", "image-to-base64"],
    relatedArticles: ["decode-and-inspect-jwt-tokens-safely", "embed-images-as-base64-data-uri-when-to-use"],
    sources: [
      { label: "RFC 4648 — The Base16, Base32, and Base64 Data Encodings", url: "https://datatracker.ietf.org/doc/html/rfc4648" }
    ],
    conclusion: "Encode UTF-8 text or decode Base64 and Base64URL strings cleanly with zero server uploads using Quicktoolls Base64 Encode & Decode."
  },
  {
    slug: "seo-url-slug-best-practices-guide",
    toolId: "slug-generator",
    category: "text",
    keyword: "seo url slug best practices",
    intent: "SEO / Content Marketing",
    title: "SEO URL Slug Best Practices: Clean Permalinks That Rank",
    meta: "Learn how to write clean, human-readable URL slugs—hyphens vs. underscores, length limits, stop words, and accent transliteration.",
    intro: "A clean URL slug tells both readers and Google what a page is about before they even click. Messy slugs full of uppercase letters, random IDs, underscores, or 18-word headlines look untrustworthy in search results and break easily when shared. Following a few simple slug rules makes every page cleaner.",
    sections: [
      {
        h2: "7 Rules for High-Performing SEO URL Slugs",
        steps: [
          "Use hyphens (-), not underscores (_): Google explicitly recommends hyphens as word separators so search engines parse individual words cleanly.",
          "Stick to lowercase letters and digits: web servers on Linux are case-sensitive, and mixed-case URLs create duplicate-content headaches.",
          "Keep slugs short (3–6 descriptive words, roughly under 60 characters) so they stay fully visible in search snippets.",
          "Include the page's primary topic naturally—never stuff keywords repeatedly.",
          "Remove unnecessary filler words ('a', 'the', 'of', 'in') when they do not change meaning, while keeping slugs natural to read.",
          "Transliterate accented and special characters (é → e, ß → ss, ø → o) for ASCII-safe URLs that never turn into ugly %C3%A9 strings when pasted.",
          "Avoid putting years in evergreen slugs (use /seo-url-slug-guide/ instead of /seo-url-slug-guide-2026/) so you can update content without 301 redirects."
        ]
      },
      {
        h2: "Good vs. Bad URL Slugs",
        table: {
          headers: ["Article Title", "Weak Slug", "Clean SEO Slug"],
          rows: [
            ["10 Ways to Speed Up Your Site", "/10_Ways_To_Speed_Up_Your_Site_2026/", "/speed-up-your-site/"],
            ["Café & Straße Guide", "/caf%C3%A9-%26-stra%C3%9Fe/", "/cafe-strasse-guide/"],
            ["How to Calculate Monthly Loan Payments", "/post?id=4821", "/calculate-monthly-loan-payments/"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Generate Clean Slugs Automatically",
        p: [
          "Open Quicktoolls URL Slug Generator, paste your headline, optionally check Remove common filler words and ASCII only (transliterate accents), set a maximum length if needed (it cuts cleanly at word boundaries without chopping words in half), and click Copy slug."
        ]
      }
    ],
    faq: [
      ["Should I change existing URL slugs that already rank in Google?", "Avoid changing live ranking URLs unless necessary. If you must rename a slug, always set up a permanent 301 redirect from the old URL to the new one."],
      ["Are hyphens really better than underscores for SEO?", "Yes. Google's URL structure documentation specifically advises using hyphens (-) rather than underscores (_) to separate words."],
      ["Should I strip stop words from every URL?", "Only when the slug stays clear. Removing 'the' in 'best-coffee-grinders' helps; removing 'not' or 'without' in 'sign-pdf-without-printing' would ruin the meaning."],
      ["Does URL Slug Generator support non-English titles?", "Yes. It supports Unicode slugs natively (including Arabic and Devanagari) and optional ASCII transliteration for European characters like ß, ø, æ, and ł."]
    ],
    relatedTools: ["url-codec", "case-converter", "word-counter"],
    relatedArticles: ["compare-two-text-files-find-differences", "clean-up-text-copied-from-pdf-or-word"],
    sources: [
      { label: "Google Search Central — URL Structure Best Practices", url: "https://developers.google.com/search/docs/crawling-indexing/url-structure" }
    ],
    conclusion: "Turn any headline into a clean, search-friendly permalink in one second with Quicktoolls URL Slug Generator."
  }
];
