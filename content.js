/*!
 * Editorial content for every tool.
 * The build fails if a live tool has no entry here, so pages can never ship
 * with an empty "how to use" section.
 */
window.QT_CONTENT = {
  "word-counter": {
    how: "Paste or type your text into the box.|The counts update as you type; use the keyword table to spot repeated terms.|Press Copy statistics to paste the summary into a document or email.",
    who: "Writers checking an article against a word limit, students counting an essay, and anyone preparing a speech who needs a realistic reading time.",
    ex: "A 1,200-word article shows roughly 6 minutes of reading time at 200 words per minute, which is a useful target for a blog post.",
    lim: "Reading and speaking times are averages. Sentence detection relies on punctuation, so text without full stops is counted as one sentence.",
    faq: [["Does it count emoji as characters?","Characters are counted as JavaScript string length, so an emoji made of two code units counts as two. Most word processors count it as one."],["Is my text uploaded?","No. The analysis runs in this tab and nothing is sent to a server."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "case-converter": {
    how: "Paste your text into the input box.|Choose a case style from the buttons.|Copy the result or download it as a text file.",
    who: "Developers converting labels to camelCase or snake_case, editors fixing headline capitalisation, and anyone who pasted text in the wrong case.",
    ex: "“quick tools for the web” becomes “quickToolsForTheWeb” in camelCase and “QUICK_TOOLS_FOR_THE_WEB” in CONSTANT_CASE.",
    lim: "Title case capitalises every word, including short words such as “of” and “the”. Programming cases split on spaces, punctuation and capital letters, which can misread acronyms.",
    faq: [["Does it work with Arabic or other non-Latin text?","Upper and lower case only exist for scripts that have them. Programming cases keep letters from any script, but transliteration is not performed."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "text-diff": {
    how: "Paste the original text on the left and the changed text on the right.|Optionally ignore case, extra spaces, or hide unchanged lines.|Read the red and green lines and the summary counts.",
    who: "Editors comparing two drafts, developers reviewing configuration changes, and anyone checking what changed between two versions of a contract or article.",
    ex: "Comparing two versions of a privacy policy shows exactly which sentences were added and which were removed.",
    lim: "The comparison is line based, so a paragraph reflowed onto one line appears as a large change. Each side is limited to roughly 2,000 lines to keep the browser responsive.",
    faq: [["Is the comparison sent anywhere?","No, the diff algorithm runs locally in JavaScript."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."],["Can I work with Arabic text?","Yes. Text is handled as entered. Uppercase and lowercase conversion applies only to writing systems that have letter case."]]
  },
  "json-formatter": {
    how: "Paste JSON into the editor.|Choose an indentation and press Format, Minify or Sort keys.|If the JSON is invalid, the error message includes the line and column.",
    who: "Developers debugging an API response, analysts reading exported data, and anyone who needs to make a JSON file readable before sharing it.",
    ex: "A one-line API response becomes an indented tree, and a trailing comma is reported at the exact line where it appears.",
    lim: "Only standard JSON is accepted. Comments, trailing commas and single-quoted strings are invalid and will be reported as errors.",
    faq: [["Does formatting change the data?","No. Formatting only changes whitespace. Sorting keys changes the order of object keys, which is rarely significant but can matter for signatures."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "base64": {
    how: "Choose Text → Base64 or Base64 → Text.|Paste the input and tick URL-safe if the result goes into a query string.|Copy the result or swap the panels to reverse the operation.",
    who: "Developers embedding data in a URL or a data URI, and anyone decoding a Base64 string found in a configuration file or an email header.",
    ex: "“Hello, world” encodes to “SGVsbG8sIHdvcmxk”, and Arabic or emoji text survives the round trip because the tool works on UTF-8 bytes.",
    lim: "This tool handles text. For binary files use the Image to Base64 converter. Decoding rejects input that is not valid Base64 rather than guessing.",
    faq: [["Is Base64 encryption?","No. It is a reversible encoding, not a secret. Anyone can decode it."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "url-codec": {
    how: "Paste a URL or a single parameter value.|Choose Encode or Decode; use full URL mode to keep : / ? # meaningful.|Copy the result or press Swap to reverse the operation.",
    who: "Developers building query strings, marketers fixing tracking links, and anyone who received a link full of %20 and %D8 characters.",
    ex: "A search for “hello world & more” becomes hello%20world%20%26%20more in component mode.",
    lim: "Decoding treats + as a space, which is correct for form data but not for every URL. Malformed percent sequences produce an error instead of a partial result.",
    faq: [["What is the difference between the two modes?","Component mode escapes every reserved character, which is right for one parameter. Full URL mode leaves : / ? # & = alone so the URL structure survives."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "password-generator": {
    how: "Set the length and choose the character types you need.|Choose how many passwords to generate and press the button.|Copy one password, or copy all of them as a list.",
    who: "Anyone creating a new account, developers generating test credentials, and teams that need several strong passwords at once.",
    ex: "A 20-character password using all four character classes has about 130 bits of entropy, far beyond what brute force can reach.",
    lim: "A strong password is only useful if it is stored safely. Use a password manager and never reuse a password across sites. Passwords are generated in memory and are not saved.",
    faq: [["Is Math.random used?","No. The generator uses crypto.getRandomValues with rejection sampling so every character is equally likely."],["Why exclude look-alike characters?","Characters such as I, l, 1, O and 0 are easy to confuse when a password is read aloud or copied by hand."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "percentage-calculator": {
    how: "Pick the question that matches your problem.|Enter the two numbers; the answer updates as you type.|Check the formula underneath if you need to show your working.",
    who: "Shoppers working out a discount, students checking homework, and analysts comparing two figures.",
    ex: "If a price rises from 80 to 100, the percentage change is +25%, not +20%: the change is divided by the original value.",
    lim: "Percentages are exact for the numbers entered, but very large or very small values are rounded for display. The calculator does not handle compound changes across several periods.",
    faq: [["Why is the percentage change calculated with the absolute value of A?","It keeps the direction of the change correct when A is negative, which happens with losses and temperature changes."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "age-calculator": {
    how: "Choose a date of birth.|Choose the date to measure against — today by default.|Read the exact age, total days and the next birthday.",
    who: "People checking their exact age for a form, parents tracking a child's milestones, and anyone planning a birthday.",
    ex: "Someone born on 29 February 2000 is 26 years and 9 months old on 30 November 2026, and their next birthday falls on 28 February 2027 in non-leap years.",
    lim: "Ages are calculated in UTC so daylight saving cannot shift the result. The next-birthday date is clamped to the last day of the month when 29 February does not exist.",
    faq: [["Does it count the birth day itself?","The exact age counts completed years, months and days, so a baby is 0 days old on the day of birth."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "date-calculator": {
    how: "Use the first panel to measure the gap between two dates.|Use the second panel to add or subtract years, months, weeks and days.|The result includes the weekday and the ISO date.",
    who: "Project planners counting deadlines, travellers checking visa windows, and anyone working out a date 90 days from now.",
    ex: "Adding 90 days to 1 December 2026 gives 1 March 2027, and the panel shows which weekday that is.",
    lim: "Month arithmetic clamps to the last valid day: 31 January plus one month is 28 or 29 February, not 3 March. All calculations use UTC calendar dates.",
    faq: [["Are weekends excluded?","Not here. Use the business days calculator for Monday-to-Friday counts."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "unit-converter": {
    how: "Choose a category such as Length or Temperature.|Enter a value and pick the from and to units.|The full table shows the same value in every unit of the category.",
    who: "Cooks converting cups to millilitres, engineers checking pressure, travellers comparing miles and kilometres, and students doing homework.",
    ex: "1 pound is exactly 0.45359237 kilograms, so 10 lb is 4.5359237 kg.",
    lim: "Factors use international definitions. US and imperial gallons differ, so the unit names say which one is meant. Fuel economy conversions are non-linear and handled separately.",
    faq: [["Why does 0 °C not equal 0 °F?","Temperature scales have different zero points, so they use formulas rather than a single multiplier."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "color-converter": {
    how: "Pick a colour or type a HEX value.|Read the HEX, RGB, HSL, HSV and CMYK values.|Click a tint or shade to jump to that colour, or copy any format.",
    who: "Web designers translating a brand colour between tools, developers writing CSS variables, and print designers who need a CMYK approximation.",
    ex: "#4f46e5 is rgb(79, 70, 229), hsl(243, 75%, 59%) and roughly cmyk(65%, 69%, 0%, 10%).",
    lim: "CMYK values are a mathematical approximation, not a colour-managed conversion. Printed results depend on the press, ink and paper.",
    faq: [["Does it support transparency?","The converter works with opaque six-digit HEX colours. Alpha channels are not included."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "image-tool": {
    how: "Choose an image; the current dimensions and file size are shown.|Set a maximum width or height, choose a format and adjust the quality, or enter a target size in kilobytes.|Press Compress and convert, then download the result.",
    who: "Bloggers speeding up a page, sellers preparing product photos, and anyone who needs a smaller JPG or a WebP version of a screenshot.",
    ex: "A 4,000-pixel photo resized to 1,600 pixels wide at 80% quality is often a tenth of the original file size.",
    lim: "PNG is lossless, so the quality slider does not apply. AVIF depends on browser support. Animated GIFs lose their animation and only the first frame is used.",
    faq: [["Is my image uploaded?","No. The image is decoded by your browser and redrawn on a canvas on your device."],["Why does the target size sometimes miss?","If even the lowest quality is above the target, the image must be resized first. The tool tells you when that happens."],["Does the maximum image size depend on my device?","Yes. The practical size depends on your device's available memory and browser. Very large images may be slower or may not process; reduce the dimensions if your device runs out of memory."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "discount-calculator": {
    how: "Enter the original price and the discount percentage.|Read the final price and the amount saved.|Use the second panel to recover the original price from a sale price.",
    who: "Shoppers comparing sale tags, retail staff checking a markdown, and anyone calculating a staff discount.",
    ex: "A 120 item at 30% off costs 84, and you save 36.",
    lim: "The calculator does not stack multiple discounts or add tax. Use the sales tax calculator for the final amount at the till.",
    faq: [["Do two 20% discounts equal 40%?","No. They compound: 100 becomes 80, then 64, which is a 36% total discount."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "sales-tax-calculator": {
    how: "Choose whether the amount already includes tax.|Enter the amount and the tax rate.|Read the net price, the tax and the gross total.",
    who: "Shoppers checking a receipt, freelancers invoicing a client, and small businesses separating VAT from a gross total.",
    ex: "A 108 total at 8% tax contains 100 of net price and 8 of tax.",
    lim: "A single flat rate is applied. Real tax systems can have reduced rates, exemptions and rounding rules that this simple calculator does not model.",
    faq: [["How do I remove tax from a total?","Choose “Total includes tax — extract it”. The tool divides by 1 + rate instead of multiplying."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "tip-calculator": {
    how: "Enter the bill, the tip percentage and the number of people.|Read the tip, total and amount per person.|Use the rounded-up figure if you want a whole amount per person.",
    who: "Diners splitting a restaurant bill, travellers working out a service charge, and anyone tipping a delivery driver.",
    ex: "A 60 bill with an 18% tip is 70.80 in total, or 35.40 each for two people.",
    lim: "The tip is calculated on the bill before any tax or service charge you add separately. Tipping norms vary by country.",
    faq: [["Should I tip on the pre-tax amount?","Customs differ. Many people tip on the pre-tax subtotal; the calculator uses whatever bill amount you enter."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "loan-calculator": {
    how: "Enter the loan amount, annual interest rate and term.|Read the monthly payment and total interest.|Add an extra monthly payment to see the interest saved.",
    who: "Home buyers comparing mortgages, car buyers checking finance offers, and anyone planning to overpay a loan.",
    ex: "A 10,000 loan at 6% over five years costs about 193.33 per month and 1,599.80 in interest.",
    lim: "Assumes a fixed rate and equal payments with no fees, insurance or early-repayment penalties. It is an estimate, not a lender quote.",
    faq: [["How is the monthly payment calculated?","With the standard amortisation formula: P × r ÷ (1 − (1 + r)^−n), where r is the monthly rate and n the number of months."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "compound-interest-calculator": {
    how: "Enter a starting balance, a monthly deposit, an annual rate and a term.|Choose how often interest compounds.|Open the year-by-year table to see the balance grow.",
    who: "Savers projecting a deposit account, investors testing a scenario, and students learning the difference between simple and compound growth.",
    ex: "1,000 plus 100 a month at 5% for 10 years grows to about 16,470, of which about 3,470 is interest.",
    lim: "Returns are assumed constant. Real markets fall as well as rise, inflation is not modelled, and tax is ignored. This is a projection, not financial advice.",
    faq: [["When are deposits added?","At the end of each month, after that month's interest."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "line-tools": {
    how: "Paste a list with one item per line.|Press an operation such as Remove duplicates or Sort A–Z.|Add a prefix or suffix if you need to turn the lines into code or a query.",
    who: "Developers cleaning up an ID list, marketers deduplicating email addresses, and anyone sorting a shopping or guest list.",
    ex: "Pasting 500 IDs, removing duplicates and sorting them produces a clean list ready to paste into a query.",
    lim: "Operations apply one at a time and replace the result box. The original input is kept so you can start again.",
    faq: [["Can duplicates ignore case?","Yes. Tick the option and “Apple” and “apple” count as the same line."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "text-cleaner": {
    how: "Paste the messy text.|Tick the clean-up steps you need.|Copy the cleaned result or download it.",
    who: "Writers pasting from PDFs, developers cleaning log output, and anyone fixing text that arrived with hard line breaks or curly quotes.",
    ex: "Text copied from a PDF with a line break after every visual line can be rejoined into flowing paragraphs.",
    lim: "Joining wrapped lines is heuristic and may merge lines that were meant to be separate. Check the result before publishing.",
    faq: [["Does stripping HTML remove scripts?","Yes. Script and style blocks are removed first, then all remaining tags."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "uuid-generator": {
    how: "Choose how many UUIDs you need.|Optionally remove hyphens, use uppercase or wrap them in braces.|Copy the whole list or select individual values.",
    who: "Developers seeding a database, testers creating fixture data, and anyone who needs a unique identifier without a server.",
    ex: "A v4 UUID looks like 3f2b8c1e-9a4d-4f6b-8c2e-1d7a5b9c0e3f, with 122 random bits.",
    lim: "UUID v4 is random, not sequential, so it is a poor choice for a clustered primary key. It is also not a secret and should not be used as a token.",
    faq: [["Are these real UUID v4 values?","Yes. The version and variant bits are set according to RFC 4122."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "hash-generator": {
    how: "Type or paste text, or choose a file to hash.|Read the SHA-1, SHA-256, SHA-384 and SHA-512 digests.|Paste an expected SHA-256 checksum to verify a download.",
    who: "Users checking a downloaded installer, developers comparing file versions, and anyone verifying that a file was not corrupted in transit.",
    ex: "Two files that differ by a single byte produce completely different SHA-256 hashes.",
    lim: "SHA-1 is shown for compatibility but is no longer collision-resistant and should not be used for signatures. Hashing a file requires reading it into memory, so very large files are limited.",
    faq: [["Can I reverse a hash?","No. Hashing is one-way. A short or common password can still be guessed by trying candidates, which is why passwords need salt and a slow hash."],["Is the file uploaded?","No. The browser reads it locally with the File API."],["Is there a maximum file size?","The practical limit depends on your device's available memory and browser. Large files need more memory and may take longer to hash; try a smaller file if processing fails."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "csv-viewer": {
    how: "Choose a CSV file or paste its text.|Pick a delimiter or let the tool detect it.|Use the search box to filter rows and tick the header option if the first row contains column names.",
    who: "Analysts checking an export before importing it, support staff reading a customer's CSV, and anyone who wants to inspect a file without opening a spreadsheet.",
    ex: "A semicolon-separated export from a European spreadsheet is detected and displayed with the right columns.",
    lim: "The viewer keeps the whole file in memory and shows the first 500 matching rows. Files over 20 MB are rejected to protect the tab.",
    faq: [["Does it handle quoted commas?","Yes. Fields wrapped in double quotes may contain the delimiter, line breaks and escaped quotes."],["Does the maximum CSV size depend on my device?","Your device's available memory and browser affect how smoothly a CSV can be opened. This tool also has a fixed 20 MB file limit and displays up to 500 matching rows."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "csv-json-converter": {
    how: "Paste CSV or a JSON array into the input.|Press CSV → JSON or JSON → CSV.|Copy the result or download it as a file.",
    who: "Developers importing spreadsheet data into an app, analysts turning an API response into a spreadsheet, and anyone moving data between tools.",
    ex: "A CSV with name and email columns becomes an array of objects with those keys.",
    lim: "JSON → CSV expects a flat array of objects. Nested objects are written as JSON text inside the cell. Exported cells that start with =, +, - or @ are prefixed with an apostrophe to prevent spreadsheet formula injection.",
    faq: [["What happens to duplicate column names?","They are suffixed with _2, _3 and so on so no data is lost."],["Is there a maximum file size?","The practical limit depends on your device's available memory and browser. Large files may take longer or exceed available memory; split the file if processing fails."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "contrast-checker": {
    how: "Pick a text colour and a background colour.|Read the contrast ratio and the WCAG pass/fail table.|Press Fix text colour for AA to get the nearest passing shade.",
    who: "Web designers checking accessibility, developers reviewing a design system, and content authors making sure text stays readable.",
    ex: "Black text on white has a ratio of 21:1; light grey #cccccc on white is about 1.6:1 and fails every level.",
    lim: "WCAG contrast is one part of accessibility. Font size, weight, colour blindness and motion also matter. The fix button adjusts lightness only.",
    faq: [["What do AA and AAA mean?","They are WCAG conformance levels. AA requires 4.5:1 for normal text and 3:1 for large text; AAA raises those to 7:1 and 4.5:1."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "palette-generator": {
    how: "Pick a base colour.|Review the complementary, analogous, triadic and split-complementary palettes.|Click a swatch to copy its HEX, or copy the whole set as CSS variables.",
    who: "Designers starting a brand palette, developers theming a UI, and students learning colour theory.",
    ex: "A base of #4f46e5 produces a complementary pair around 243° and 63° on the colour wheel.",
    lim: "Harmonies are generated by rotating hue in HSL, which keeps saturation and lightness fixed. They are a starting point, not a finished accessible palette — check contrast before using them for text.",
    faq: [["Can I export the palette?","Yes. Copy the HEX list or copy a :root block of CSS custom properties."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "stopwatch-timer": {
    how: "Press Start on the stopwatch and Lap to record splits.|For a countdown, set minutes and seconds or choose a preset.|Press Start countdown; a beep plays when time is up.",
    who: "Anyone timing a workout, a cooking step, a presentation or a focused work session.",
    ex: "Choose the 25-minute preset for a Pomodoro session, then start a five-minute break when it ends.",
    lim: "Timers run in the page and may be throttled in a background tab, so the displayed time is corrected when the tab wakes. The beep requires audio to be allowed in the browser.",
    faq: [["Does the timer keep running if I switch tabs?","Yes. The countdown uses the system clock, so it stays accurate even if the page is throttled."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "checklist": {
    how: "Type a task and press Enter or Add.|Tick items as you finish them; the progress bar updates.|Clear completed items, export the list, or delete everything.",
    who: "Anyone planning a trip, a shopping list, a move or a daily routine without installing an app.",
    ex: "A moving checklist can be exported as a text file before clearing browser data.",
    lim: "The list is stored in this browser only. Clearing site data, using private mode or switching devices will lose it unless you export a copy.",
    faq: [["Is the checklist synced?","No. There is no account and no server; the data stays in local storage on this device."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "time-zone-converter": {
    how: "Choose a date and time.|Pick the source and target time zones.|Read both local times and the offset between them.",
    who: "Remote teams scheduling a meeting, travellers checking a flight arrival, and families calling across the world.",
    ex: "15:00 in Riyadh is 12:00 in London in winter, but 13:00 in London in summer because of daylight saving.",
    lim: "Uses the IANA time-zone database built into your browser. Very old or very new rule changes may differ from the official database. Times inside a daylight-saving gap can be ambiguous.",
    faq: [["Why does the offset change with the date?","Daylight saving shifts clocks by an hour for part of the year, and the rules differ by country."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "image-crop-rotate": {
    how: "Choose an image; the full size fills the crop fields.|Set the left, top, width and height in pixels.|Choose a rotation, flip if needed, and download the result.",
    who: "Anyone preparing a profile photo, removing a border from a scan, or fixing a photo that was uploaded sideways.",
    ex: "Cropping 800 × 800 from the centre of a 3,000-pixel photo produces a square avatar without distortion.",
    lim: "The crop box is entered as numbers rather than dragged. GIF animation is not preserved and the output is a still PNG or JPG.",
    faq: [["Does rotating lose quality?","Rotation in 90° steps is lossless for the pixels. Saving as JPG re-encodes the image and can introduce slight compression."],["Does the maximum image size depend on my device?","Yes. The practical size depends on your device's available memory and browser. Very large images may be slower or may not process; try a smaller image if needed."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "image-watermark": {
    how: "Choose a photo and type the watermark text.|Adjust size, opacity, angle and colour, and pick a position.|Apply the watermark and download the PNG.",
    who: "Photographers marking proofs, sellers protecting product photos, and anyone adding a copyright line before sharing an image.",
    ex: "A 6% watermark at 60% opacity in the bottom-right corner is visible without covering the subject.",
    lim: "A watermark deters casual copying but does not prevent it. The output is always PNG, which can make photos much larger than the original JPEG.",
    faq: [["Can I tile the watermark?","Yes. Ticking “Tile across the image” repeats the text at the chosen angle."],["Does the maximum image size depend on my device?","Yes. The practical size depends on your device's available memory and browser. Very large images may be slower or may not process; try a smaller image if needed."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "pdf-merge": {
    how: "Select two or more PDF files.|Use the arrows to set the order and remove anything you do not need.|Press Merge and download the combined PDF.",
    who: "Anyone combining scanned pages, invoices, contracts or application documents into one file.",
    ex: "Merging a signed cover page with a 20-page contract produces a single 21-page PDF.",
    lim: "Encrypted or password-protected PDFs cannot be read. Form fields and bookmarks may not survive the merge. Very large files are limited to keep the tab responsive.",
    faq: [["Are my PDFs uploaded?","No. The PDF engine is bundled with the site and runs in your browser."],["Is there a maximum PDF size?","The practical limit depends on your device's available memory and browser. Large PDFs may take longer or exceed available memory; smaller files are more reliable."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "pdf-extract-pages": {
    how: "Choose a PDF and pick Extract or Split mode.|Enter page ranges such as 1-3,7, or choose how many pages each part should contain.|Download the extracted file or each part.",
    who: "Anyone who needs one chapter from a report, a single page from a scan, or a large PDF broken into smaller files for email.",
    ex: "Entering 2-4,9 keeps pages 2, 3, 4 and 9 in that order.",
    lim: "Text stays selectable because pages are copied, not rasterised. Encrypted files are rejected, and splitting creates at most 50 parts at a time.",
    faq: [["Can I reorder pages?","This tool keeps the order you list. To rearrange pages, extract them in the order you want or merge the parts afterwards."],["Is there a maximum PDF size?","The practical limit depends on your device's available memory and browser. Large PDFs may take longer or exceed available memory; smaller files are more reliable."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "images-to-pdf": {
    how: "Select the images in the order you want them to appear.|Choose a page size, orientation, margin and quality.|Press Create PDF and download the file.",
    who: "Anyone turning phone photos of documents into a single PDF, assembling a portfolio, or submitting scanned receipts.",
    ex: "Ten phone photos of a signed form become a ten-page A4 PDF with even margins.",
    lim: "Each image becomes one page. Images are re-encoded as JPEG when they are not already JPEG or PNG, which can soften fine text. Files are limited to 50 MB each.",
    faq: [["Will the images be stretched?","No. They are scaled to fit inside the page while keeping their aspect ratio."],["Does the maximum image size depend on my device?","Your device's available memory and browser affect processing, but this tool also limits each image file to 50 MB. Smaller images generally process more smoothly."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "pdf-to-jpg": {
    how: "Choose a PDF file from your device.|Select an output resolution and JPG quality.|Click Convert PDF to JPG. Download every page in one ZIP file or save individual pages.",
    who: "Useful for students, office teams, designers and anyone who needs PDF pages as JPG images for presentations, website uploads, forms, previews or sharing.",
    ex: "A four-page report can be converted into four separate JPG images, with all pages also available together in one ZIP download.",
    lim: "The output is made of JPG images, so text is not selectable or searchable and PDF links or form fields are not preserved. JPG uses lossy compression. Files are limited to 25 MB and 30 pages, and the browser may reduce the requested resolution for very large pages.",
    faq: [["Can I convert every page of a PDF?","Yes. The tool converts every page of the selected PDF and places the JPG images in one ZIP file. You can also download each page separately."],["Can I choose the image quality?","Yes. Choose a smaller file, balanced quality or high quality, and select a standard, clear or high-detail resolution."],["Are my PDF files uploaded?","No. PDF pages are rendered in your browser. The original PDF and converted images are not uploaded to Quicktoolls."],["Can I search or copy text from the JPG images?","No. JPG files are images, not searchable PDF pages. Keep the original PDF when you need selectable or searchable text."],["What if the PDF is very large or password-protected?","The browser tool supports PDFs up to 25 MB and 30 pages. Password-protected PDFs are not supported, and very large pages may be rendered at a lower resolution to protect browser memory."]]
  },
  "pdf-organize-pages": {
    how: "Choose a PDF from your device and wait for the page previews.|Use the arrows to reorder pages, rotate a page, duplicate it or delete pages you do not need.|Click Save organized PDF to download a new copy.",
    who: "Useful for office teams preparing reports, students rearranging scanned notes, and anyone combining or cleaning up documents before sending them.",
    ex: "Move a signed cover page to the front, rotate a sideways scan and remove a blank page before saving the corrected PDF.",
    lim: "The tool supports PDFs up to 40 MB and 50 pages. Encrypted or password-protected documents may not open. The saved copy preserves page content, but interactive form fields, bookmarks or document structure may not be retained in every PDF.",
    faq: [["Can I move pages into a different order?","Yes. Use the up and down arrows below each preview to change the page order before saving."],["Can I delete or duplicate a PDF page?","Yes. Delete removes that page from the new copy, while Duplicate inserts another copy next to the selected page."],["Can I rotate only one page?","Yes. Use Rotate on the page you want to turn. Each click adds a 90-degree clockwise rotation."],["Are my PDF files uploaded?","No. The page preview and PDF editing are performed locally in your browser. The original file is not uploaded to Quicktoolls."],["Does this tool change my original PDF?","No. It creates and downloads a separate organized PDF. Your original file remains unchanged on your device."]
    ]
  },
  "sign-pdf": {
    how: "Choose a PDF file and enter the page number where the signature should appear.|Draw your signature in the signing box using a mouse, finger or stylus.|Choose the size and bottom position, then click Sign PDF & download.",
    who: "Useful for people adding a handwritten-style signature to a form, letter, approval page or other PDF before sharing it.",
    ex: "Draw your name, select page 2 and place a medium signature at the bottom right before downloading the signed copy.",
    lim: "This tool places a signature image on one selected page; it does not create a certificate-based digital signature, verify identity or provide a tamper-evident signing record. Check whether the recipient requires a specific e-signature service or legally regulated signing method.",
    faq: [["Is this a certified digital signature?","No. It adds an image of your drawn signature to the PDF. It does not create a certificate-based digital signature or independently verify who signed the file."],["Can I sign on a phone or tablet?","Yes. Draw with your finger or a stylus in the signing box, then choose the page and placement."],["Can I choose which page receives the signature?","Yes. Enter a page number from the PDF and the signature is placed on that page only."],["Are my PDF files uploaded?","No. The document and signature image are processed locally in your browser and are not uploaded to Quicktoolls."],["Will my original PDF be overwritten?","No. The tool downloads a separate signed copy and leaves your original file unchanged."]
    ]
  },
  "heic-to-jpg": {
    how: "Select one or more HEIC or HEIF photos from your device.|Choose a JPG quality setting: smaller file, balanced or high quality.|Click Convert HEIC to JPG and download each converted image.",
    who: "Useful for iPhone users who need to upload photos to websites, job applications, school forms or services that accept JPG but not HEIC.",
    ex: "Convert a group of iPhone HEIC photos into JPG files before adding them to an online application that accepts JPEG images.",
    lim: "The converter supports up to 20 photos at 30 MB each. JPG uses lossy compression and does not preserve transparency, motion photos or every piece of HEIC metadata. The result may differ slightly from the original image.",
    faq: [["Why does my iPhone save photos as HEIC?","HEIC is an efficient image format used by many Apple devices to reduce storage while keeping image quality. Some websites and older apps accept only JPG."],["Can I convert several HEIC photos at once?","Yes. Select up to 20 HEIC or HEIF files in one batch. Each converted JPG appears with its own download button."],["Can I change the JPG quality?","Yes. Choose a smaller file, balanced quality or high quality before converting."],["Are my photos uploaded to a server?","No. The HEIC decoder and conversion run in your browser. Your images are not uploaded to Quicktoolls."],["Does JPG preserve the original HEIC features?","No. JPG is a standard still-image format. Live Photo motion, transparency and some metadata are not preserved."]
    ]
  },
  "ocr-pdf": {
    how: "Choose a scanned PDF from your device.|Select the language used in the document: English, Arabic or Spanish.|Click Extract text from PDF and wait while each page is recognized.|Copy the result or download it as a TXT file.",
    who: "Useful for students digitizing scanned notes, office workers extracting text from paper forms, and anyone who needs editable text from a scanned PDF.",
    ex: "A scanned two-page letter can be recognized in Arabic and downloaded as a text file that you can edit or search.",
    lim: "OCR accuracy depends on scan quality, page orientation, handwriting, fonts and language. This tool supports up to 20 MB and 10 pages per PDF, and recognizes one selected language at a time. It produces text, not a rebuilt searchable PDF; tables and columns may lose their original layout.",
    faq: [["What does OCR do?","Optical character recognition reads letters and words from page images and turns them into text you can copy or edit."],["Can I extract Arabic text from a scanned PDF?","Yes. Choose Arabic before starting. Clear, straight scans generally produce better results than blurry pages or handwriting."],["Does OCR work with English and Spanish?","Yes. Choose English or Spanish in the language list before processing the PDF."],["Are my documents uploaded?","No. PDF rendering, the OCR engine and the selected language model run from files hosted on this site and process your document in your browser."],["Will OCR keep the original PDF layout?","No. The result is plain editable text. Tables, columns, spacing and page design may not be preserved, so review the output before using it."]
    ]
  },
  "compress-pdf-to-100kb": {
    how: "Choose a PDF file from your device.|Confirm that you understand the output pages will be images; optionally choose grayscale.|Click Compress PDF to 100 KB, then download the result and check its final size and readability.",
    who: "Useful for applicants uploading certificates, forms, letters or scanned documents to portals that enforce a strict 100 KB file limit.",
    ex: "A student can try to reduce a scanned one-page certificate to 100 KB before attaching it to an online application form.",
    lim: "This strong compression method rebuilds every page as a JPEG image, so text is no longer selectable or searchable and links or form fields are not preserved. The 100 KB target is not guaranteed for every document; long or detailed PDFs may remain larger or become difficult to read. Files are limited to 25 MB and 20 pages, and password-protected PDFs are not supported.",
    faq: [["Will every PDF fit under 100 KB?","No. The tool tries several image sizes and quality levels, but long or detailed documents may not fit while remaining readable. It reports the smallest result it could create."],["Can I still select or search the text?","No. To reach a very small file size, each page is rebuilt as an image. Keep the original PDF if you need selectable text or searchable content."],["Are my PDF files uploaded?","No. The PDF is rendered and rebuilt in your browser. The original file is not sent to a server."],["Can I compress a multi-page PDF to 100 KB?","You can try with up to 20 pages, but the 100 KB total is shared across every page. A long document may not reach the target at a readable quality."],["What if the compressed PDF is still over 100 KB?","Try grayscale, remove unnecessary pages with the PDF page extraction tool, or use the 200 KB target. Always open the result and check that important details remain readable."]]
  },
  "compress-pdf-to-200kb": {
    how: "Choose a PDF file from your device.|Confirm that you understand the output pages will be images; optionally choose grayscale.|Click Compress PDF to 200 KB, then download the result and check its final size and readability.",
    who: "Useful for job applicants, students and anyone submitting scanned certificates, statements or forms to an upload portal with a 200 KB limit.",
    ex: "A job applicant can reduce a scanned two-page certificate or supporting document toward 200 KB before uploading it to a recruitment portal.",
    lim: "This strong compression method rebuilds every page as a JPEG image, so text is no longer selectable or searchable and links or form fields are not preserved. The 200 KB target is not guaranteed for every document; long or detailed PDFs may remain larger or become difficult to read. Files are limited to 25 MB and 20 pages, and password-protected PDFs are not supported.",
    faq: [["Will every PDF fit under 200 KB?","No. The compressor tries several image sizes and quality levels, but some long or image-heavy PDFs cannot fit while remaining readable."],["Can I still copy text from the result?","No. Each page is rebuilt as an image to reduce file size. Keep the original PDF if you need searchable or selectable text."],["Are my documents uploaded to Quicktoolls?","No. The file is processed locally in your browser and is not uploaded to Quicktoolls."],["Can I use the 200 KB target for several pages?","Yes, up to 20 pages and 25 MB per source file. The target applies to the complete PDF, not to each individual page."],["What can I do if the result is larger than 200 KB?","Try grayscale, remove pages you do not need, or use a larger file-size limit. Check the result before submitting it to make sure text and signatures are legible."]]
  },
  "compress-image-to-50kb": {
    how: "Choose a JPG, PNG, WebP, GIF or BMP image from your device.|The tool tests JPEG quality first and reduces the image dimensions only when needed.|Click Compress image to 50 KB, then download the JPG and check its file size and appearance.",
    who: "Useful for people preparing profile photos, scanned pictures or document images for application forms, websites and portals that accept images up to 50 KB.",
    ex: "You can resize a profile photo and reduce its JPG quality until the downloaded image fits a 50 KB upload limit.",
    lim: "The output is a JPEG image, so transparency is replaced with a white background and the result may look softer than the original. Very detailed images may need a tighter crop or smaller dimensions to fit 50 KB. The image is processed in your browser and is not uploaded.",
    faq: [["Can I compress a PNG image to 50 KB?","Yes. Choose PNG, and the tool converts it to JPG while reducing quality and, if necessary, dimensions to approach the 50 KB target."],["Will the image always be exactly 50 KB?","The tool aims for 50 KB or less. Complex or very detailed images may not fit without excessive quality loss; in that case it shows the smallest result it produced."],["Does this tool support transparent images?","Yes, but JPG does not support transparency. Transparent areas are filled with white in the downloaded image."],["Are my images uploaded to a server?","No. The image is processed inside your browser and is not uploaded to Quicktoolls."],["How can I keep the image clearer under 50 KB?","Start with a tightly cropped image, avoid unnecessary background detail and use the largest dimensions that still fit the file-size target."]]
  },
  "lorem-ipsum-generator": {
    how: "Choose paragraphs, sentences or words and how many you need.|Optionally wrap each paragraph in <p> tags.|Copy the text or download it.",
    who: "Designers filling a layout, developers testing typography, and writers who need placeholder copy before the real content arrives.",
    ex: "Three paragraphs of lorem ipsum are enough to judge line length and spacing in a blog template.",
    lim: "The text is Latin filler and has no meaning. It is not a translation and should never be published as real content.",
    faq: [["Can I get HTML?","Yes. Tick “Wrap paragraphs in <p> tags” before generating."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "slug-generator": {
    how: "Type the page title or phrase.|Choose a separator and an optional maximum length.|Copy the slug and use it in your URL.",
    who: "Bloggers and CMS users creating clean URLs, developers building routes, and SEOs tidying up permalinks.",
    ex: "“10 Ways to Speed Up Your Website” becomes 10-ways-to-speed-up-your-website.",
    lim: "Slugs are generated from the text you provide; the tool cannot check whether a slug is already taken on your site. Non-Latin scripts are kept unless ASCII-only is enabled.",
    faq: [["Should I remove filler words?","Short slugs are easier to read, but removing words can make a URL ambiguous. Test both and keep the clearer one."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "find-replace": {
    how: "Paste the source text and enter what to find.|Enter the replacement and choose case, whole-word or regex options.|Copy the result or apply it back to the source.",
    who: "Writers renaming a term across an article, developers editing a config file, and anyone cleaning up a repeated typo.",
    ex: "Replacing “colour” with “color” across a document, case-insensitively, fixes both “Colour” and “colour”.",
    lim: "Regular expressions use JavaScript syntax. A pathological pattern can be slow on very large text, so keep patterns simple.",
    faq: [["Can I use capture groups?","Yes. In regex mode, $1, $2 and so on refer to captured groups in the replacement."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "markdown-preview": {
    how: "Write or paste Markdown on the left.|The preview on the right updates as you type.|Tick “Show generated HTML” to copy the markup.",
    who: "Developers writing a README, bloggers drafting a post, and students preparing notes in Markdown.",
    ex: "A heading, a bullet list and a fenced code block render exactly as they would on GitHub.",
    lim: "Supports a practical subset of Markdown. Tables, footnotes, task lists and raw HTML are not rendered; raw HTML is shown as text for safety.",
    faq: [["Is the HTML sanitised?","Yes. The source is escaped before formatting, and links are limited to http, https, mailto and relative URLs."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "word-frequency": {
    how: "Paste the text to analyse.|Set the minimum word length and how many results to show.|Optionally hide common words or include two-word phrases.",
    who: "Writers checking for repeated words, SEOs reviewing keyword balance, and students studying a text.",
    ex: "An article that uses “platform” 18 times in 1,000 words is probably overusing it.",
    lim: "Words are matched with a Unicode-aware pattern and lowercased, so “Run” and “run” count together. Stemming is not applied, so “run” and “running” stay separate.",
    faq: [["What counts as a word?","A sequence of letters or digits, optionally containing an apostrophe or hyphen."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "regex-tester": {
    how: "Type a pattern and choose flags.|Paste the text to test.|Read the highlighted matches and the capture-group table.",
    who: "Developers writing validation rules, analysts extracting data from logs, and anyone learning regular expressions.",
    ex: "(\\w+)@(\\w+\\.\\w+) matches an email address and captures the local part and the domain separately.",
    lim: "Uses JavaScript's regular-expression engine, which differs from PCRE and Python in some constructs. Matching stops after 2,000 results to keep the page responsive.",
    faq: [["Why is the g flag always on?","The tester needs a global search to highlight every match. Your pattern still works the same way."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "jwt-decoder": {
    how: "Paste a JWT, with or without the “Bearer ” prefix.|Read the decoded header and payload.|Check the registered claims and whether the token has expired.",
    who: "Developers debugging authentication, support engineers reading a token's claims, and security reviewers checking an expiry time.",
    ex: "A token whose exp claim is in the past will be rejected by most APIs even if the signature is valid.",
    lim: "Decoding is not verification. This tool does not check the signature, the issuer or the audience, and it cannot tell you whether a token is genuine. Do not paste production tokens into any website.",
    faq: [["Can it verify a signature?","No. Verification needs the issuer's public key or secret, which should never be pasted into a web page."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "html-entities": {
    how: "Paste text and press Encode to escape it for HTML.|Or paste HTML containing entities and press Decode.|Copy the result into your page or template.",
    who: "Developers escaping user input, writers fixing a stray &amp; in a CMS, and anyone who needs a special character as an entity.",
    ex: "5 < 10 becomes 5 &lt; 10, which displays correctly in HTML instead of being parsed as a tag.",
    lim: "Decoding understands the common named entities and all numeric entities. Less common named entities are left unchanged rather than guessed.",
    faq: [["Does encoding make text safe from XSS?","It makes text safe in an HTML text context. Attribute, JavaScript and URL contexts need their own escaping rules."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "timestamp-converter": {
    how: "Paste a Unix timestamp in seconds or milliseconds, or a date string.|The tool detects the format and shows the equivalent values.|Press Use current time to fill in the present moment.",
    who: "Developers reading an API response, support staff checking when a record was created, and anyone converting an epoch value by hand.",
    ex: "1700000000 is 14 November 2023, 22:13:20 UTC.",
    lim: "Ambiguous numeric values are interpreted by magnitude: 10 digits as seconds, 13 as milliseconds. Time zones come from your browser, so the local rows depend on your device settings.",
    faq: [["What is a Unix timestamp?","The number of seconds since 1 January 1970 at 00:00 UTC, ignoring leap seconds."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "url-parser": {
    how: "Paste a full URL.|Read the protocol, host, path and fragment.|Review the query-parameter table and copy it as JSON.",
    who: "Developers debugging a redirect, marketers auditing tracking parameters, and anyone checking where a link really goes.",
    ex: "A URL with ?utm_source=newsletter&utm_campaign=launch exposes both tracking values in the table.",
    lim: "Uses the browser's URL parser, which normalises some values (for example, it lowercases the host). It does not follow redirects or fetch the page.",
    faq: [["What happens if I leave out https://?","The tool assumes https:// and tells you it did so."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "number-base-converter": {
    how: "Enter a whole number and choose its base.|Read the value in binary, octal, decimal, hexadecimal and base 36.|Set the custom base to see any base from 2 to 36.",
    who: "Developers working with bit masks, students learning number systems, and anyone decoding a hexadecimal value.",
    ex: "255 is 11111111 in binary, 377 in octal and FF in hexadecimal.",
    lim: "Handles integers only. Fractional values and negative bases are not supported. Very long values are handled with BigInt, so no digits are lost.",
    faq: [["Why is base 36 useful?","It packs a large number into short alphanumeric strings, which is handy for short IDs."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "qr-code-generator": {
    how: "Choose the QR code type: website URL, plain text, Wi-Fi, email, phone, SMS or contact card (vCard).|Enter the details for the selected type. For Wi-Fi, use the exact network name (SSID), password and security type.|Choose the output size, error-correction level and contrasting foreground and background colors.|Generate the code, download PNG for everyday use or SVG for scalable printing, then scan-test it with a phone before sharing.",
    who: "Useful for small businesses, cafés, restaurants, event organisers, schools and individuals who want to share a website, menu, Wi-Fi network, registration page or contact details without asking people to type them.",
    ex: "A restaurant can add a website QR code to a printed menu so customers can open the menu on their phones. The same business can create a separate Wi-Fi QR code for guests to join its network without typing the password.",
    lim: "This tool creates static QR codes: the information is stored directly in the code, so the destination cannot be edited and scan activity is not tracked here. A website QR code opens only while its destination URL remains available. Long content creates a denser code that may be harder to scan when printed small. Use a dark foreground on a light background, keep the quiet zone clear and test the downloaded file at its final size. Do not encode passwords or private details in a code that will be displayed publicly.",
    faq: [["How do I create a free QR code for a website?","Choose Website URL, enter the full web address and generate the code. Download the PNG or SVG, then scan it with a phone to confirm that it opens the correct page."],["Can I make a QR code for Wi-Fi?","Yes. Choose Wi-Fi network and enter the exact network name (SSID), password and security type. Guests can scan the code to connect without typing the details."],["What types of QR codes can I create?","You can create QR codes for website URLs, plain text, Wi-Fi, email, phone numbers, SMS messages and contact cards (vCards)."],["Can I customize and download my QR code?","Yes. Choose the image size, error-correction level, foreground color and background color. Download PNG for common use or SVG for scalable printing."],["Do these QR codes expire or track scans?","The QR code is static and stores its information directly, so this generator does not deactivate it or track scans. You cannot change the encoded destination after downloading it; a website link works only while that URL is active."]]
  },
  "bmi-calculator": {
    how: "Choose metric or imperial units.|Enter your height and weight.|Read your BMI, the WHO category and the healthy weight range for your height.",
    who: "Adults who want a quick screening number, and anyone curious about the healthy weight range for their height.",
    ex: "A height of 1.75 m and a weight of 70 kg gives a BMI of 22.9, inside the healthy range.",
    lim: "BMI does not distinguish muscle from fat and is not valid for children, pregnancy or some ethnic groups. It is a screening tool, not a diagnosis.",
    faq: [["Is BMI accurate for athletes?","No. Muscle is denser than fat, so muscular people can have a high BMI while carrying little fat."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "statistics-calculator": {
    how: "Paste numbers separated by commas, spaces or new lines.|Read the mean, median, mode, range and quartiles.|Check the sorted list at the bottom for typos.",
    who: "Students checking homework, analysts summarising a small dataset, and anyone comparing two sets of measurements.",
    ex: "For 12, 15, 11, 19, 24, 15 the mean is 16, the median is 15 and the mode is 15.",
    lim: "Treats the numbers as a sample by default and shows both sample and population variance. It does not test hypotheses or handle weighted data.",
    faq: [["Which standard deviation should I use?","Use the sample version when your numbers are a sample of a larger population, and the population version when they are the whole set."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "fraction-calculator": {
    how: "Enter the numerator and denominator of each fraction.|Choose add, subtract, multiply or divide.|Read the simplified fraction, mixed number and decimal.",
    who: "Students checking fraction homework, cooks scaling a recipe, and anyone working with measurements in inches.",
    ex: "1/2 + 1/3 = 5/6, which is about 0.833.",
    lim: "Accepts whole numerators and denominators only. Negative fractions work, but mixed numbers must be entered as improper fractions (1 1/2 becomes 3/2).",
    faq: [["How is the answer simplified?","Both parts are divided by their greatest common divisor, so 6/8 becomes 3/4."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "random-number-generator": {
    how: "Set a minimum and a maximum.|Choose how many numbers you need.|Tick unique values for a draw without repeats, then generate.",
    who: "Teachers picking a student, organisers running a raffle, and developers generating test data.",
    ex: "Six unique numbers between 1 and 49 make a lottery-style draw.",
    lim: "Randomness comes from the browser's cryptographic generator, but no online draw is auditable by a third party. For a regulated lottery, use a certified process.",
    faq: [["Can I get decimals?","No. The generator produces whole numbers; use the scientific calculator for decimal values."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "scientific-calculator": {
    how: "Type an expression using numbers, operators and functions.|Press Enter or Calculate.|Read the result, or pick a previous expression from the history.",
    who: "Students checking trigonometry or logarithms, engineers doing a quick calculation, and developers testing a formula.",
    ex: "sqrt(2) * sin(30) with degrees enabled gives about 0.7071.",
    lim: "Uses double-precision floating point, so very large or very small values lose precision. Factorials above 170 overflow. The parser accepts a single argument per function.",
    faq: [["Is eval used?","No. A small parser reads the expression and evaluates it with explicit rules, so pasted text cannot run code."],["How do percentages work?","A trailing % divides by 100, so 50% becomes 0.5."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "days-until": {
    how: "Choose the target date and optionally name the event.|Read the live countdown in days, hours, minutes and seconds.|Check the total weeks and weekdays underneath.",
    who: "Anyone counting down to a holiday, a deadline, a wedding or a product launch.",
    ex: "From 30 November to 25 December is 25 days, or 18 weekdays.",
    lim: "The countdown uses your device clock. Changing the system time changes the result. The target moment is midnight at the start of the chosen date in your local time zone.",
    faq: [["Does it include today?","The countdown measures the exact time remaining, so today counts only for the hours left until midnight."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "business-days": {
    how: "Choose a start and end date.|Tick whether the end date counts.|Add holidays, one YYYY-MM-DD per line, and read the working-day total.",
    who: "Project managers estimating a delivery window, HR teams calculating notice periods, and freelancers planning around public holidays.",
    ex: "From 1 to 31 December 2026, excluding weekends and two holidays, there are 21 working days.",
    lim: "Assumes a Monday-to-Friday working week. It does not know your country's public holidays, so you must add them yourself.",
    faq: [["Are holidays removed from the weekend count?","Holidays that fall on a weekend are already excluded as weekend days and are not counted twice."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "gradient-generator": {
    how: "Choose linear, radial or conic.|Adjust the angle and the colour stops.|Copy the generated background rule.",
    who: "Web designers building a hero section, developers prototyping a theme, and anyone who needs a gradient without opening a design tool.",
    ex: "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%) creates a diagonal indigo-to-cyan background.",
    lim: "Generates standard CSS gradients. Older browsers may not support conic gradients, and very colourful gradients can band on 8-bit displays.",
    faq: [["Can I add more colours?","Yes, up to five stops. Drag the position slider to control where each colour sits."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "box-shadow-generator": {
    how: "Move the sliders for offset, blur, spread and opacity.|Pick a colour and tick inset if you need an inner shadow.|Copy the finished box-shadow rule.",
    who: "Front-end developers matching a design, designers exploring elevation, and anyone learning how CSS shadows work.",
    ex: "0 18px 35px -8px rgba(30, 27, 75, 0.25) gives a soft card shadow without a harsh edge.",
    lim: "Produces a single shadow layer. Complex designs may need several comma-separated shadows, which you can combine by hand.",
    faq: [["What does spread do?","It grows or shrinks the shadow before blurring. A negative spread keeps the shadow tucked under the element."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "image-filters": {
    how: "Choose an image.|Adjust brightness, contrast, saturation, blur and the other sliders.|Download the filtered PNG or copy the CSS filter.",
    who: "Anyone who needs a quick photo adjustment, a developer testing a CSS filter, and sellers brightening a product photo.",
    ex: "brightness(110%) contrast(105%) saturate(120%) gives a photo a little more punch without editing software.",
    lim: "Uses the canvas filter API, which is supported by current Chrome, Edge, Firefox and Safari. Very large images may be slow to redraw.",
    faq: [["Does it change the original file?","No. The original is only read; the download is a new PNG."],["Does image size affect processing?","Yes. The practical image size depends on your device's available memory and browser. Very large images may take longer to redraw or may exceed available memory."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "image-to-base64": {
    how: "Choose an image to get its data URI.|Copy the URI, or the ready-made CSS and HTML snippets.|Paste a data URI in the second panel to preview and save it as an image.",
    who: "Developers embedding a small icon in CSS, email builders inlining a logo, and anyone decoding a data URI from a stylesheet.",
    ex: "A 2 KB icon becomes a data URI that can sit directly in a background-image rule.",
    lim: "Base64 is about 33% larger than the binary file and cannot be cached separately, so it suits small icons, not photos. The input is limited to 10 MB.",
    faq: [["When should I use a data URI?","For small, rarely changed assets such as icons or a logo in an email. Use a normal file for anything large."],["Is there a maximum image size?","Your device's available memory and browser affect processing, but this tool also has a fixed 10 MB input limit. Base64 output is about 33% larger than the original binary data."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "pdf-rotate": {
    how: "Choose a PDF file.|Leave the pages box empty to rotate every page, or list pages such as 1-3,7.|Pick an angle and download the corrected PDF.",
    who: "Anyone fixing a sideways scan, preparing a document for printing, and offices digitising paper forms.",
    ex: "A scan saved upside down can be corrected by rotating all pages 180°.",
    lim: "Rotates the page display rather than the underlying content, which is how PDF viewers expect rotation to work. Encrypted files are rejected.",
    faq: [["Can I rotate only one page?","Yes. Enter its number in the pages box, for example 4."],["Is there a maximum PDF size?","The practical limit depends on your device's available memory and browser. Large PDFs may take longer or exceed available memory; smaller files are more reliable."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."]]
  },
  "password-strength": {
    how: "Type or paste a password.|Read the estimated entropy, crack time and label.|Use the advice list to improve it, then generate a stronger one if needed.",
    who: "Anyone checking whether an existing password is adequate, and teams reviewing password guidance.",
    ex: "A 16-character password with mixed case, digits and symbols is rated very strong; “password123” is flagged immediately.",
    lim: "Entropy is an estimate based on length and character variety, not a real attack simulation. A password that looks strong can still be weak if it is reused or leaked.",
    faq: [["Is my password sent anywhere?","No. The check runs in JavaScript in this tab."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."],["Are generated results saved automatically?","Do not assume they are saved. Copy or export anything you need, and store passwords in a trusted password manager rather than plain text."]]
  },
  "random-picker": {
    how: "Paste one name or item per line.|Choose how many to pick and press the button.|Remove winners automatically if you want a fresh draw next time.",
    who: "Teachers calling on students, teams running a giveaway, and families deciding where to eat.",
    ex: "Picking two winners from a list of 50 removes them, so the next draw cannot repeat them.",
    lim: "The draw is random but not independently auditable. For a public or regulated prize draw, record the list and use a transparent process.",
    faq: [["Can I roll dice here?","Yes. The dice section supports d4 to d20, and there is a coin flip below it."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  },
  "text-to-speech": {
    how: "Paste the text you want to hear.|Choose a voice and adjust the speed and pitch.|Press Speak, then Pause, Resume or Stop as needed.",
    who: "Anyone proofreading by ear, people who prefer listening to reading, and developers testing voice output.",
    ex: "Reading a 500-word article aloud at 1.2× speed takes about three minutes.",
    lim: "Voices come from your operating system and browser; availability varies and some voices require a network connection from the browser itself. Very long text is capped at 20,000 characters.",
    faq: [["Why do I only see one voice?","Some browsers load voices asynchronously or expose only the system default. Install more voices in your operating system settings."],["Is this tool free to use?","Yes. Quicktoolls tools are free to use, with no account or paid plan required."],["Is my input uploaded to a server?","No. This tool processes your input in your browser and does not upload it to Quicktoolls."],["Can I use this tool on a phone?","Yes. Open the page in a modern mobile browser. Processing large files may take longer on devices with limited memory."],["Do I need to install an app?","No. You only need a modern browser with JavaScript enabled; no separate app installation is required."]]
  }

  ,"pdf-page-numbers": { how:"Choose a PDF file.|Set the first page number.|Add page numbers and download the new PDF.", who:"People preparing reports, manuals and printable documents.", ex:"Start numbering at 2 when the first page is a cover.", lim:"Numbers are placed at the bottom center. Existing page content is not changed.", faq:[["Does the PDF upload?","No. Processing takes place in your browser."],["Can I choose the starting number?","Yes. Enter the first number before processing."]] },
  "pdf-watermark": { how:"Choose a PDF file.|Enter short watermark text.|Adjust opacity and save the watermarked PDF.", who:"Teams marking drafts, reviewers and document owners.", ex:"Add DRAFT to each page before sharing a review copy.", lim:"The watermark is text placed diagonally on each page. It does not secure or encrypt the PDF.", faq:[["Can I change opacity?","Yes. Use the opacity control."],["Is my file uploaded?","No. Processing runs in your browser."]] },
  "pdf-metadata-remover": { how:"Choose a PDF file.|Run the metadata cleanup.|Download the cleaned copy.", who:"People preparing PDFs for sharing who want to clear common document properties.", ex:"Clear the author and title fields before distributing a public copy.", lim:"This removes common document information fields only. It does not redact visible text, annotations, attachments or all possible metadata.", faq:[["Does this redact the PDF?","No. It only clears common document properties."],["Is the file uploaded?","No. It is processed in your browser."]] },
  "pdf-flattener": { how:"Choose a PDF with interactive form fields.|Press Flatten PDF.|Download the flattened copy.", who:"People finalizing fillable forms before printing or sharing.", ex:"Flatten completed form fields so their values become part of the page appearance.", lim:"This targets interactive form fields. Other annotations may remain interactive.", faq:[["Can I edit fields after flattening?","Flattened form fields are no longer editable as form fields."],["Does it upload my PDF?","No. Processing is local to your browser."]] },
  "pdf-split-by-size": { how:"Choose a PDF file.|Enter a target part size in megabytes.|Create and download the page-based parts.", who:"People dividing large PDFs into smaller files for email or sharing.", ex:"Choose 5 MB to create parts that aim to stay around that size.", lim:"The target is an estimate. A single page can exceed the target and final sizes may vary.", faq:[["Will every part be under the exact size?","Not guaranteed. PDF resources and individual page sizes affect the result."],["Is the PDF uploaded?","No. Splitting runs in your browser."]] },
  "image-resizer": { how:"Choose an image.|Enter maximum width and height in pixels.|Resize and download the PNG.", who:"People preparing photos for websites, forms and social posts.", ex:"Set a maximum of 1200 by 1200 pixels to create a web-friendly image.", lim:"The aspect ratio is preserved and images are not enlarged. Output is PNG.", faq:[["Will the image be stretched?","No. The original aspect ratio is preserved."],["Is my image uploaded?","No. It is processed in your browser."]] },
  "png-to-webp": { how:"Choose a PNG image.|Adjust WebP quality.|Convert and download the WebP file.", who:"Web publishers and designers optimizing image file sizes.", ex:"Convert a large PNG illustration to WebP for a faster-loading page.", lim:"Browser support for WebP encoding is required. Lossy quality settings can change image detail.", faq:[["Does transparency remain?","Modern browser WebP export generally preserves PNG transparency."],["Is conversion online on a server?","No. Your browser performs the conversion."]] },
  "compress-image-to-100kb": { how:"Choose an image.|Start compression.|Download the closest result to the 100 KB target.", who:"Applicants and website editors who need images near a file-size limit.", ex:"Prepare a photo for a form that accepts images around 100 KB.", lim:"The output is JPEG and transparency is replaced by a solid background. Reaching 100 KB cannot be guaranteed for every image.", faq:[["Will it always be below 100 KB?","No. Very detailed images may remain larger; the tool reports the resulting size."],["Is my photo uploaded?","No. Compression runs in your browser."]] },
  "sql-formatter": { how:"Paste a SQL query.|Press Format SQL.|Review and copy the formatted query.", who:"Developers and database students reading long SQL statements.", ex:"Separate SELECT, FROM, WHERE and ORDER BY clauses onto readable lines.", lim:"This is a lightweight formatter, not a full SQL parser. Dialect-specific syntax may need manual adjustment.", faq:[["Does it validate my database query?","No. It improves readability but does not execute or fully validate SQL."],["Is my SQL sent to a server?","No. Formatting runs locally."]] },
  "xml-formatter": { how:"Paste XML into the editor.|Press Format XML.|Fix any parser error and copy the formatted result.", who:"Developers inspecting XML feeds, configuration files and API responses.", ex:"Expand a compact XML document into readable tag lines.", lim:"The browser XML parser validates well-formed XML but does not validate against a schema.", faq:[["Does it support XML namespaces?","Yes. Well-formed namespaces are retained by the browser parser."],["Is the XML uploaded?","No. It is parsed in your browser."]] },
  "html-minifier": { how:"Paste HTML source.|Press Minify HTML.|Copy the compact output into your project.", who:"Web developers reducing the size of static HTML snippets.", ex:"Remove comments and whitespace between tags before publishing a static page.", lim:"This lightweight minifier does not parse every HTML edge case. Review scripts, preformatted text and templates before production use.", faq:[["Does it remove all spaces?","No. It removes common redundant whitespace while retaining text spacing."],["Is my code uploaded?","No. Minification runs locally."]] },
  "css-minifier": { how:"Paste CSS source.|Press Minify CSS.|Copy the compact stylesheet.", who:"Front-end developers preparing CSS for deployment.", ex:"Remove comments and spaces around braces, colons and semicolons.", lim:"This lightweight minifier does not fully parse CSS strings, custom syntax or every edge case. Test the output before deployment.", faq:[["Does it support modern CSS?","It handles common CSS syntax; inspect complex or experimental syntax after minifying."],["Is my stylesheet uploaded?","No. Processing happens in your browser."]] }

};