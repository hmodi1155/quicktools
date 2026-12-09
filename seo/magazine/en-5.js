"use strict";
// Batch 5: Data, Design, Time, Security & Unit Conversion Guides (Articles 25-30)
module.exports = [
  {
    slug: "convert-csv-to-json-for-apis-and-apps",
    toolId: "csv-json-converter",
    category: "data",
    keyword: "convert csv to json online",
    intent: "Developer / Data Analyst Workflow",
    title: "How to Convert CSV to JSON Cleanly for APIs and Web Apps",
    meta: "Convert spreadsheet CSV files (comma, semicolon, or tab-delimited) into valid JSON arrays locally without breaking quoted commas.",
    intro: "Spreadsheets are great for collecting product catalogs, customer lists, and localization tables, but web apps and REST APIs speak JSON. Naive split-by-comma scripts break the moment a product description contains a comma, quote, or European semicolon delimiter. Here is how to convert CSV to clean JSON reliably.",
    sections: [
      {
        h2: "Why Naive CSV Parsing Fails on Real Spreadsheets",
        p: [
          "RFC 4180 CSV files allow commas and even line breaks inside quoted fields (like \"Austin, TX\"), escaped double quotes (\"\"), and varying delimiters—Excel in Germany, France, and Spain often exports semicolons (;) instead of commas (,).",
          "Quicktoolls CSV ↔ JSON Converter auto-detects delimiters with quote awareness across multiple lines and safely parses quoted strings without shifting columns."
        ]
      },
      {
        h2: "CSV vs. JSON Structure Side-by-Side",
        table: {
          headers: ["Aspect", "CSV (Tabular)", "JSON (Array of Objects)"],
          rows: [
            ["Best for", "Excel, Google Sheets, bulk exports", "APIs, JavaScript/Python apps, NoSQL"],
            ["Column headers", "First row of text", "Keys repeated on each JSON object"],
            ["Nested data", "Not natively supported", "Supports nested objects & arrays"],
            ["Formula safety", "Cells starting with = can trigger spreadsheet formulas", "Plain data strings, no formula execution"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Convert CSV to JSON (or JSON Back to CSV)",
        steps: [
          "Open Quicktoolls CSV ↔ JSON Converter and paste your CSV data or drop a .csv file (processed locally).",
          "Click CSV → JSON to generate a cleanly formatted JSON array of objects keyed by your header row.",
          "Going the other way? Paste a JSON array of objects and click JSON → CSV—the exporter safely quotes commas and protects spreadsheet formulas while leaving negative numbers like -42 untouched.",
          "Click Copy or Download to save your .json or .csv file."
        ]
      }
    ],
    faq: [
      ["Does CSV to JSON work with semicolon-separated Excel exports?", "Yes. The parser detects comma, semicolon, and tab delimiters automatically while respecting quoted fields."],
      ["Can I inspect a large CSV table before converting it?", "Yes. Open Quicktoolls CSV Viewer to search, filter, and inspect columns in a sortable browser table first."],
      ["What if my JSON is an array of nested objects?", "When converting JSON to CSV, nested values are serialized cleanly so no data is silently dropped."],
      ["Is my spreadsheet data uploaded to a server?", "No. Conversion runs 100% locally in your browser so customer lists and pricing data stay private."]
    ],
    relatedTools: ["csv-viewer", "json-formatter", "sql-formatter"],
    relatedArticles: ["how-to-format-sql-queries-for-readability", "mean-median-mode-and-standard-deviation-explained"],
    sources: [
      { label: "RFC 4180 — Common Format and MIME Type for CSV Files", url: "https://datatracker.ietf.org/doc/html/rfc4180" }
    ],
    conclusion: "Turn spreadsheets into valid API-ready JSON—or export JSON responses back to Excel—privately with Quicktoolls CSV ↔ JSON Converter."
  },
  {
    slug: "wcag-color-contrast-ratios-explained",
    toolId: "contrast-checker",
    category: "design",
    keyword: "wcag color contrast ratio guide",
    intent: "UI/UX & Accessibility Compliance",
    title: "WCAG Color Contrast Ratios Explained (AA vs. AAA Guide)",
    meta: "Meet WCAG 2.1 & 2.2 AA (4.5:1) and AAA (7:1) color contrast requirements for readable websites, ADA compliance, and dark mode.",
    intro: "Light gray text on a white background might look minimalist on a calibrated studio monitor, but on a phone in sunlight—or for the hundreds of millions of people with low vision or color-vision deficiency—it becomes unreadable. Meeting WCAG contrast ratios improves both accessibility and conversion rates.",
    sections: [
      {
        h2: "WCAG 2.1 / 2.2 Contrast Thresholds at a Glance",
        table: {
          headers: ["Content Type", "WCAG AA (Standard Legal Target)", "WCAG AAA (Enhanced)"],
          rows: [
            ["Normal body text (< 18 pt / < 24 px)", "4.5 : 1", "7.0 : 1"],
            ["Large text (≥ 18 pt / 24 px, or ≥ 14 pt / 18.66 px bold)", "3.0 : 1", "4.5 : 1"],
            ["UI components, borders & icons (SC 1.4.11)", "3.0 : 1", "3.0 : 1"]
          ]
        }
      },
      {
        h2: "Why WCAG AA (4.5:1) Matters Globally",
        p: [
          "WCAG 2.1 Level AA is the benchmark referenced by the U.S. ADA and Section 508, the European Accessibility Act (EAA), UK Equality Act public-sector rules, Canada's AODA, and Australia's DDA.",
          "Quicktoolls Contrast Checker uses the exact WCAG 2.1/2.2 sRGB relative luminance linearization threshold (0.04045) so your pass/fail badges match official accessibility audits."
        ]
      },
      {
        h2: "Step-by-Step: Check and Fix Brand Color Pairs",
        steps: [
          "Open Quicktoolls Color Contrast Checker and enter your Text HEX and Background HEX colors (or use the color pickers / Swap button).",
          "Check the live contrast ratio (from 1:1 up to 21:1) and the four AA/AAA badges for normal and large text.",
          "If a brand color fails AA on white (for example bright orange or light cyan buttons with white text), darken the button fill slightly or switch button text to #111827 until the ratio clears 4.5:1."
        ]
      }
    ],
    faq: [
      ["What is the highest possible color contrast ratio?", "Pure black (#000000) on pure white (#FFFFFF) has the maximum contrast ratio of 21:1."],
      ["Do brand logos or disabled buttons have to meet 4.5:1 contrast?", "Under WCAG 2.1 SC 1.4.3, purely decorative text, inactive/disabled controls, and brand logotypes are exempt—though keeping interactive states clear still improves UX."],
      ["Should dark mode also meet 4.5:1 contrast?", "Yes. Check muted secondary text and placeholder labels in dark mode—dark gray on dark slate often falls below 3:1."],
      ["Can I build a full accessible palette from one brand color?", "Yes. Use Quicktoolls Color Palette Generator alongside Contrast Checker to test tints and shades."]
    ],
    relatedTools: ["palette-generator", "color-converter", "gradient-generator"],
    relatedArticles: ["css-gradients-and-box-shadows-design-guide", "minify-css-and-html-for-faster-page-loads"],
    sources: [
      { label: "W3C WCAG 2.2 — Contrast (Minimum) SC 1.4.3", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" }
    ],
    conclusion: "Verify every text, button, and dark-mode color pair in seconds with Quicktoolls Color Contrast Checker."
  },
  {
    slug: "css-gradients-and-box-shadows-design-guide",
    toolId: "gradient-generator",
    category: "design",
    keyword: "modern css gradient and box shadow examples",
    intent: "Front-End Design & Implementation",
    title: "Modern CSS Gradients & Box Shadows: Practical Design Guide",
    meta: "Create smooth linear, radial, and conic CSS gradients and realistic soft card box-shadows without muddy colors or heavy images.",
    intro: "Well-crafted CSS gradients and subtle box-shadows give web interfaces depth and hierarchy without adding a single image request. The difference between dated 2010 drop shadows and crisp modern UI comes down to angle, opacity, negative spread, and color harmony.",
    sections: [
      {
        h2: "3 Secrets to Smooth, Non-Muddy CSS Gradients",
        p: [
          "1. Keep hues within 30–60 degrees on the color wheel (for example indigo #4f46e5 to cyan #06b6d4): jumping straight across complementary colors (red to green) passes through muddy gray in the middle.",
          "2. Use 135deg linear gradients for natural top-left lighting on hero cards and buttons.",
          "3. Try conic gradients for subtle radial rings, progress dials, and accent borders."
        ]
      },
      {
        h2: "Box-Shadow Recipes for Modern UI Cards",
        table: {
          headers: ["Style", "Offset / Blur / Spread", "Opacity", "Best For"],
          rows: [
            ["Soft elevated card", "0px 10px 15px -3px", "10–20%", "Content cards, pricing tiers"],
            ["Floating modal / popover", "0px 20px 35px -8px", "20–28%", "Dialogs, dropdown menus"],
            ["Hard neo-brutalist offset", "8px 8px 0px 0px", "100%", "Bold editorial badges & CTAs"],
            ["Inset input focus", "inset 0px 2px 6px 0px", "12–18%", "Pressed buttons & input wells"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Build and Copy Pure CSS Visually",
        steps: [
          "Open Quicktoolls CSS Gradient Generator, pick Linear, Radial, or Conic, add up to 5 color stops, drag stop positions, and copy the ready-to-paste CSS background rule.",
          "Open Quicktoolls CSS Box Shadow Generator to tune X/Y offset, blur, spread, color, and opacity—or start from the Soft card or Hard offset presets—and copy the exact box-shadow rule.",
          "Always test text contrast over the lightest and darkest stops of your gradient using Color Contrast Checker."
        ]
      }
    ],
    faq: [
      ["Why does negative spread (like -3px) make card shadows look cleaner?", "A slight negative spread pulls the shadow inward from the left and right edges, mimicking natural overhead light instead of creating a fuzzy halo around all four sides."],
      ["Do CSS gradients hurt page performance?", "No. CSS gradients are rendered natively by the browser's compositor with zero image downloads."],
      ["How should box-shadows look in dark mode?", "On dark surfaces, pair subtle darker shadows with a faint 1px light border (e.g., rgba(255,255,255,0.08)) so cards stay clearly defined."],
      ["Can I minify my final CSS after copying?", "Yes. Paste your stylesheet into Quicktoolls CSS Minifier to strip comments and extra whitespace before deployment."]
    ],
    relatedTools: ["box-shadow-generator", "contrast-checker", "css-minifier"],
    relatedArticles: ["wcag-color-contrast-ratios-explained", "minify-css-and-html-for-faster-page-loads"],
    sources: [
      { label: "MDN Web Docs — Using CSS Gradients", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_images/Using_CSS_gradients" }
    ],
    conclusion: "Design crisp gradients and layered shadows interactively without guessing pixel values—try Quicktoolls CSS Gradient Generator and CSS Box Shadow Generator."
  },
  {
    slug: "calculate-business-days-between-dates-excluding-holidays",
    toolId: "business-days",
    category: "time",
    keyword: "calculate business days between two dates",
    intent: "Project Management / HR / Shipping",
    title: "How to Calculate Business Days Between Two Dates (With Holidays)",
    meta: "Count working days between any two dates while excluding Saturday–Sunday or Friday–Saturday weekends and custom public holidays.",
    intro: "When a contract specifies 'delivery within 15 business days' or an HR team calculates paid time off around national holidays, counting calendar days on a wall calendar is error-prone—especially across month ends, leap years, and regional weekend schedules.",
    sections: [
      {
        h2: "Inclusive vs. Exclusive End Dates (Avoid the Classic Off-by-One)",
        p: [
          "The most common scheduling mistake is forgetting whether the end date counts. For example, from Monday to Friday is 4 days of elapsed time (exclusive—used for shipping transit like 'arrives in 4 business days'), but 5 working days of labor (inclusive—used for employee PTO and sprint capacity).",
          "Quicktoolls Business Days Calculator includes an explicit 'Count the end date as well' checkbox so both HR and shipping teams get the exact number they need."
        ]
      },
      {
        h2: "Regional Weekend Schedules Around the World",
        table: {
          headers: ["Region", "Standard Weekend", "Workweek"],
          rows: [
            ["US, UK, Canada, Australia, EU, UAE", "Saturday & Sunday", "Monday – Friday (5 days)"],
            ["Saudi Arabia, Egypt, Qatar, Kuwait, Jordan", "Friday & Saturday", "Sunday – Thursday (5 days)"],
            ["Parts of India & retail operations", "Sunday only", "Monday – Saturday (6 days)"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Count Working Days Excluding Public Holidays",
        steps: [
          "Open Quicktoolls Business Days Calculator and pick your Start date and End date.",
          "Select the matching Weekend rule (Saturday & Sunday, Friday & Saturday, or Sunday only) and toggle 'Count the end date as well' if measuring workdays.",
          "Paste any public or company holidays (one YYYY-MM-DD date per line) into Holidays to exclude—invalid dates are flagged automatically rather than silently ignored.",
          "Review the exact business days, calendar days, weekend days, and excluded holidays, then click Copy result."
        ]
      }
    ],
    faq: [
      ["What if a public holiday falls on a weekend?", "The calculator counts weekend days first so a holiday falling on Saturday or Sunday is never double-subtracted from your business-day total."],
      ["Does Daylight Saving Time affect the business-day count?", "No. All date arithmetic runs in UTC calendar days so spring-forward and fall-back clock changes never cause off-by-one errors."],
      ["What happens if I enter an end date earlier than the start date?", "Quicktoolls automatically calculates the absolute range between the two dates and notes that the dates were reversed."],
      ["Can I also count down to a deadline in days, hours, and minutes?", "Yes. Use Quicktoolls Days Until Date for a live countdown to any launch or event."]
    ],
    relatedTools: ["date-calculator", "days-until", "time-zone-converter"],
    relatedArticles: ["unix-timestamp-seconds-vs-milliseconds-guide", "metric-to-imperial-conversion-guide-everyday-units"],
    sources: [
      { label: "OPM — U.S. Federal Holidays Schedule", url: "https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" }
    ],
    conclusion: "Calculate exact project timelines, SLA deadlines, and leave balances in seconds with Quicktoolls Business Days Calculator."
  },
  {
    slug: "how-to-create-unbreakable-passwords-and-passphrases",
    toolId: "password-generator",
    category: "life",
    keyword: "how to create a strong password",
    intent: "Cybersecurity & Practical Protection",
    title: "How to Create a Strong Password (Length vs. Complexity)",
    meta: "Learn why password length beats tricky symbols, how entropy and crack times really work, and how to generate secure passwords locally.",
    intro: "For decades, websites forced users to invent short, cryptic passwords like P@ssw0rd!—which humans struggle to remember and modern GPUs crack in seconds. Current NIST cybersecurity guidelines flip that old advice: length and true randomness beat clever character substitutions every time.",
    sections: [
      {
        h2: "Why Length Beats Complexity (Entropy Math)",
        p: [
          "Password strength is measured in bits of entropy: Entropy = Length × log₂(Character Pool). Adding 4 extra random characters increases the number of guesses an attacker needs exponentially—far more than replacing 'a' with '@'.",
          "Modern offline GPU rigs can test over 10 billion weak-hash guesses per second, while rate-limited online logins allow roughly 100 guesses per hour. High entropy protects your account even if a website's password database is leaked."
        ]
      },
      {
        h2: "Password Length & Estimated Offline Crack Time (10B Guesses/Sec)",
        table: {
          headers: ["Password Style", "Example Length", "Approx. Entropy", "Offline Brute-Force Time"],
          rows: [
            ["Common word + digits (e.g. Summer2026!)", "11 chars", "< 30 bits (dictionary)", "Seconds to minutes"],
            ["Random 8 chars (mixed + symbols)", "8 chars", "~52 bits", "Days"],
            ["Random 14 chars (mixed + symbols)", "14 chars", "~91 bits", "Billions of years"],
            ["Random 16–20 chars (password manager)", "16–20 chars", "105–131 bits", "Practically forever"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Generate and Test Passwords Privately",
        steps: [
          "Open Quicktoolls Password Generator, which uses your browser's cryptographic crypto.getRandomValues() API—not predictable Math.random().",
          "Set length to at least 16 characters with uppercase, lowercase, numbers, and symbols enabled (or exclude ambiguous lookalikes like l, 1, O, 0 if typing manually).",
          "Want to audit an existing password's entropy without sending it over the network? Paste it into Quicktoolls Password Strength Checker to see bits of entropy and realistic offline vs. online crack times locally."
        ]
      }
    ],
    faq: [
      ["Are passwords generated by Quicktoolls sent to any server?", "Never. Generation uses your browser's local Web Crypto API (crypto.getRandomValues) with zero network traffic."],
      ["Should I change my strong password every 90 days?", "NIST SP 800-63B explicitly advises against arbitrary periodic password resets because they lead people to pick weaker, predictable patterns. Change a password immediately if there is evidence of a breach—and use a unique password per site."],
      ["Is a 4-word random passphrase strong enough?", "Four truly random words from a 7,776-word Diceware list give ~51.7 bits of entropy; 5–6 random words give 64–77+ bits and are much easier to type on a phone."],
      ["What is the single most important habit beyond password length?", "Never reuse the same password across two sites, and enable two-factor authentication (2FA) on email, banking, and work accounts."]
    ],
    relatedTools: ["password-strength", "hash-generator", "uuid-generator"],
    relatedArticles: ["decode-and-inspect-jwt-tokens-safely", "remove-pdf-metadata-before-sharing"],
    sources: [
      { label: "NIST SP 800-63B — Digital Identity Guidelines (Memorized Secrets)", url: "https://pages.nist.gov/800-63-3/sp800-63b.html" }
    ],
    conclusion: "Stop reusing weak passwords. Create cryptographically random 16+ character passwords locally in one click with Quicktoolls Password Generator."
  },
  {
    slug: "metric-to-imperial-conversion-guide-everyday-units",
    toolId: "unit-converter",
    category: "conv",
    keyword: "metric to imperial conversion chart",
    intent: "Practical Everyday Reference",
    title: "Metric to Imperial Conversion Guide: Everyday Units Chart",
    meta: "Quick reference chart for converting cm to inches, kg to pounds, Celsius to Fahrenheit, km to miles, and liters to gallons—plus a live converter.",
    intro: "Whether you are following an American baking recipe in the UK, checking European road distances on a rental car, shipping a parcel internationally, or reading a thermostat abroad, switching cleanly between metric (SI) and imperial/US customary units avoids costly mistakes.",
    sections: [
      {
        h2: "Everyday Metric ↔ Imperial Conversion Chart",
        table: {
          headers: ["Category", "Metric Unit", "Imperial / US Equivalent", "Quick Mental Shortcut"],
          rows: [
            ["Length", "1 inch = 2.54 cm", "1 meter ≈ 3.281 ft", "10 cm ≈ 4 inches"],
            ["Distance", "1 km ≈ 0.6214 miles", "1 mile = 1.609 km", "100 km/h ≈ 62 mph"],
            ["Weight", "1 kg ≈ 2.2046 lb", "1 lb = 453.6 g", "Double kg, add 10%"],
            ["Volume (US)", "1 liter ≈ 0.2642 US gal", "1 US cup ≈ 236.6 mL", "4 liters ≈ 1.06 US gal"],
            ["Temperature", "0 °C = 32 °F · 100 °C = 212 °F", "°F = (°C × 9/5) + 32", "20 °C = 68 °F (room temp)"]
          ]
        }
      },
      {
        h2: "Watch Out for US vs. UK Imperial Gallons and Pints",
        p: [
          "A US liquid gallon is 3.785 liters (16 US cups), whereas a UK imperial gallon is 4.546 liters—20% larger! Always check whether a recipe or fuel-economy figure uses US customary or UK imperial volume."
        ]
      },
      {
        h2: "Step-by-Step: Convert Any Unit Precisely",
        steps: [
          "Open Quicktoolls Unit Converter and choose a category: Length, Weight, Temperature, Area, Volume, Speed, Data storage, or Fuel economy.",
          "Enter your value (Arabic and standard numerals both work) and select From and To units.",
          "Use the Swap button to reverse the conversion instantly, and review temperature sanity checks (the tool even flags temperatures below absolute zero, −273.15 °C)."
        ]
      }
    ],
    faq: [
      ["What is the exact formula to convert Celsius to Fahrenheit?", "Multiply Celsius by 9/5 (1.8) and add 32. For example, 25 °C × 1.8 + 32 = 77 °F. To go back, subtract 32 and divide by 1.8."],
      ["How many centimeters are in 5 feet 9 inches?", "5 feet 9 inches = 69 inches; 69 × 2.54 = 175.26 cm."],
      ["What is the difference between MB (decimal) and MiB (binary)?", "Storage manufacturers use decimal 1 MB = 1,000 KB, while operating systems often display binary 1 MiB = 1,024 KiB—which is why a 1 TB drive shows ~931 GiB in Windows."],
      ["Does Quicktoolls Unit Converter work offline?", "Yes. Once loaded, all conversions calculate instantaneously in your browser."]
    ],
    relatedTools: ["bmi-calculator", "time-zone-converter", "percentage-calculator"],
    relatedArticles: ["calculate-business-days-between-dates-excluding-holidays", "how-to-calculate-percentage-increase-and-discount"],
    sources: [
      { label: "NIST — SI Units & Conversion Factors (SP 811)", url: "https://www.nist.gov/pml/special-publication-811" }
    ],
    conclusion: "Get exact conversions across length, weight, temperature, volume, speed, and data without memorizing factors—open Quicktoolls Unit Converter."
  }
];
