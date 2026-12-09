"use strict";
// Batch 4: 2 Text Guides + 4 Calculator/Finance/Stats Guides (Articles 19-24)
module.exports = [
  {
    slug: "compare-two-text-files-find-differences",
    toolId: "text-diff",
    category: "text",
    keyword: "compare two texts online find differences",
    intent: "Practical Editing & QA",
    title: "How to Compare Two Texts Online and Spot Every Change",
    meta: "Compare two versions of a contract, article, or config file line by line—highlight additions and deletions privately in your browser.",
    intro: "When a client sends back a 'slightly edited' contract or a teammate tweaks a configuration file without tracking changes, skimming both versions side by side by eye almost always misses a subtle number or word swap. A browser-based diff checker highlights every single addition and removal instantly.",
    sections: [
      {
        h2: "When a Line-by-Line Text Diff Saves You",
        p: [
          "Legal and freelance drafts: verify that a counterparty did not quietly alter payment terms, liability caps, or delivery dates.",
          "Content editing & translations: see exactly what an editor tightened between draft 1 and draft 2.",
          "Configuration & env files: compare staging vs. production .env or JSON settings locally without leaking secrets to a cloud diff site."
        ]
      },
      {
        h2: "Step-by-Step: Run a Private Text Comparison",
        steps: [
          "Open Quicktoolls Text Diff Checker and paste the original document into Original text and the revised version into Changed text.",
          "Enable helpful options as needed: Ignore letter case, Ignore extra spaces (ideal when indentation changed), or Show only changed lines for long files.",
          "Click Compare texts to view color-coded additions (+) and deletions (−) with exact line numbers and a summary count."
        ]
      },
      {
        h2: "Choosing the Right Comparison Options",
        table: {
          headers: ["Scenario", "Ignore Case", "Ignore Extra Spaces", "Show Only Changes"],
          rows: [
            ["Contract / legal review", "Off", "Off", "On (for long docs)"],
            ["Code or JSON config", "Off", "Optional", "On"],
            ["Blog copy / essay edits", "Optional", "On", "Off (keep context)"]
          ]
        }
      }
    ],
    faq: [
      ["Are my private contracts or config files uploaded to compare them?", "No. The diff algorithm runs completely inside your browser tab with zero network requests."],
      ["Can I compare two large multi-page documents?", "Yes. Enable Show only changed lines to focus straight on the modified paragraphs without scrolling past unchanged sections."],
      ["Why did every line show as changed when only one word changed?", "Check whether one version has extra trailing spaces or different indentation—enabling Ignore extra spaces filters out whitespace-only noise."],
      ["Can I also clean messy text before comparing?", "Yes. Run both drafts through Quicktoolls Text Cleaner first if one was copied from a PDF."]
    ],
    relatedTools: ["text-cleaner", "find-replace", "word-counter"],
    relatedArticles: ["clean-up-text-copied-from-pdf-or-word", "seo-url-slug-best-practices-guide"],
    sources: [
      { label: "Longest Common Subsequence (LCS) Diff Algorithm", url: "https://en.wikipedia.org/wiki/Diff" }
    ],
    conclusion: "Never miss a hidden edit again. Paste both versions into Quicktoolls Text Diff Checker to highlight every difference privately in seconds."
  },
  {
    slug: "clean-up-text-copied-from-pdf-or-word",
    toolId: "text-cleaner",
    category: "text",
    keyword: "remove extra spaces and line breaks from pdf text",
    intent: "Daily Productivity / Problem-solving",
    title: "How to Clean Up Text Copied from a PDF or Word Document",
    meta: "Fix broken line breaks, double spaces, curly quotes, and stray HTML tags when copying text from PDFs, emails, or Word.",
    intro: "Copying a paragraph from a PDF almost always leaves a mess behind: hard line breaks in the middle of every sentence, double spaces, inconsistent smart quotes, and stray blank lines. Fixing it manually with Backspace takes forever—while a dedicated text cleaner tidies an entire page in one click.",
    sections: [
      {
        h2: "Why PDF Copy-Paste Breaks Every Line",
        p: [
          "Unlike Word or HTML documents that store flowing paragraphs, PDF files position individual lines of text at fixed X/Y coordinates on a page. When you copy text from a PDF viewer, it inserts a hard newline at the end of every visual line—turning a single paragraph into 12 choppy fragments."
        ]
      },
      {
        h2: "Common Copy-Paste Messes and How to Fix Them",
        table: {
          headers: ["Problem", "Where It Comes From", "Quicktoolls Text Cleaner Option"],
          rows: [
            ["Broken mid-sentence line wraps", "PDF viewers & plain-text emails", "Join wrapped lines"],
            ["Double or triple spaces", "Justified PDF columns & OCR", "Collapse repeated spaces + Trim each line"],
            ["Curly quotes (“ ” ‘ ’) breaking code/CSV", "Microsoft Word & Google Docs", "Straighten curly quotes"],
            ["Stray <span> or <p> tags", "Web pages & rich-text editors", "Strip HTML tags"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Clean Messy Text in Seconds",
        steps: [
          "Open Quicktoolls Text Cleaner and paste your messy text into the top box.",
          "Toggle the cleanup rules you need (Trim each line and Collapse repeated spaces are enabled by default; add Join wrapped lines for PDF text or Straighten curly quotes for code).",
          "Review the cleaned text updating live in the output box, then click Copy."
        ]
      }
    ],
    faq: [
      ["Will Join wrapped lines merge separate paragraphs together?", "Blank lines between paragraphs act as paragraph boundaries; single hard wraps inside a paragraph are joined cleanly into flowing sentences."],
      ["Why do curly quotes cause errors in JSON, SQL, or CSV?", "Programming languages and parsers expect straight ASCII quotes (\" and '), not typographic quotes (“ and ”) inserted by Word."],
      ["Can I also remove duplicate lines or sort a list?", "Yes. Open Quicktoolls Line Tools to sort alphabetically, deduplicate, or add prefixes/suffixes."],
      ["Is the text I paste stored or uploaded?", "No. Cleaning runs locally in JavaScript in your browser."]
    ],
    relatedTools: ["line-tools", "find-replace", "case-converter"],
    relatedArticles: ["extract-text-from-scanned-pdf-ocr", "compare-two-text-files-find-differences"],
    sources: [
      { label: "Unicode Standard — Punctuation & Whitespace", url: "https://home.unicode.org/" }
    ],
    conclusion: "Stop fixing broken PDF line wraps by hand. Paste your text into Quicktoolls Text Cleaner and copy spotless, ready-to-use copy in seconds."
  },
  {
    slug: "how-compound-interest-works-with-examples",
    toolId: "compound-interest-calculator",
    category: "calc",
    keyword: "how compound interest works with examples",
    intent: "Personal Finance Education & Calculation",
    title: "How Compound Interest Works: Formula, Examples & Growth Table",
    meta: "See how compound interest grows savings and investments over time with real examples, monthly vs. annual compounding, and a free calculator.",
    intro: "Compound interest is interest earned not only on your original deposit, but also on the interest you have already accumulated. Over 5, 10, or 30 years—whether in a high-yield savings account, 401(k), ISA, or index fund—that snowball effect turns steady monthly contributions into substantial wealth.",
    sections: [
      {
        h2: "The Compound Interest Formula Explained Simply",
        p: [
          "For a lump sum without recurring deposits, the formula is A = P × (1 + r / n)^(n × t), where P is your starting principal, r is the annual interest rate as a decimal (e.g., 0.07 for 7%), n is how many times interest compounds per year (12 for monthly, 1 for annually), and t is the number of years.",
          "When you also add a regular monthly contribution, each new deposit begins compounding on its own schedule—which is why starting even 5 years earlier makes an outsized difference."
        ]
      },
      {
        h2: "Real Example: $5,000 Initial + $250/Month at 7% Annual Return (Compounded Monthly)",
        table: {
          headers: ["Time Horizon", "Total Contributed", "Interest Earned", "Ending Balance"],
          rows: [
            ["5 years", "$20,000", "$4,987", "$24,987"],
            ["10 years", "$35,000", "$18,319", "$53,319"],
            ["20 years", "$65,000", "$85,427", "$150,427"],
            ["30 years", "$95,000", "$250,552", "$345,552"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Model Your Own Savings or Investment Plan",
        steps: [
          "Open Quicktoolls Compound Interest Calculator and enter your Starting amount and Monthly contribution.",
          "Enter your expected Annual interest rate (%) and Time period in years.",
          "Select Compounding frequency (Monthly, Quarterly, Daily, or Annually) to compare exact totals and see how much comes from contributions versus compound growth."
        ]
      }
    ],
    faq: [
      ["How much difference does monthly vs. annual compounding make?", "At 7% over 20 years on $10,000, annual compounding grows to $38,697 while monthly compounding grows to $40,387—a $1,690 advantage from compounding more frequently."],
      ["What is the Rule of 72?", "Divide 72 by your annual interest rate to estimate how many years it takes to double your money—at 7%, money doubles roughly every 10.3 years."],
      ["Does this calculator account for inflation or taxes?", "It calculates nominal growth; to estimate inflation-adjusted ('real') purchasing power, subtract expected inflation (e.g., 2.5–3%) from your annual return rate."],
      ["Are my financial numbers saved or sent anywhere?", "No. All calculations run privately in your browser."]
    ],
    relatedTools: ["loan-calculator", "percentage-calculator", "discount-calculator"],
    relatedArticles: ["how-to-calculate-loan-monthly-payments", "how-to-calculate-percentage-increase-and-discount"],
    sources: [
      { label: "U.S. SEC Investor.gov — Compound Interest Overview", url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator" }
    ],
    conclusion: "Test different monthly contribution amounts and interest rates right now in the free Quicktoolls Compound Interest Calculator."
  },
  {
    slug: "how-to-calculate-loan-monthly-payments",
    toolId: "loan-calculator",
    category: "calc",
    keyword: "how to calculate monthly loan payment",
    intent: "Personal Finance / Practical Calculation",
    title: "How to Calculate Monthly Loan Payments & Total Interest",
    meta: "Understand how APR, loan term, and amortization affect monthly payments on auto, personal, and mortgage loans—with real examples.",
    intro: "Before signing an auto loan, personal loan, or mortgage, looking only at the monthly payment can be misleading. Stretching a loan from 3 years to 6 years lowers the monthly bill—but can more than double the total interest you pay. Calculating both the monthly payment and total interest upfront protects your budget.",
    sections: [
      {
        h2: "How Fixed-Rate Loan Amortization Works",
        p: [
          "For a fixed-rate amortized loan, your monthly payment stays identical every month, calculated as M = P × [r(1 + r)^n] / [(1 + r)^n − 1], where P is the loan principal, r is the monthly interest rate (annual APR ÷ 12), and n is the total number of monthly payments.",
          "In the early months, a larger share of each payment goes toward interest; as the balance drops, a steadily larger share reduces principal."
        ]
      },
      {
        h2: "Real Example: $25,000 Auto Loan at 6.5% APR by Term Length",
        table: {
          headers: ["Loan Term", "Monthly Payment", "Total Interest Paid", "Total Cost"],
          rows: [
            ["36 months (3 yrs)", "$766.23", "$2,584", "$27,584"],
            ["48 months (4 yrs)", "$592.87", "$3,458", "$28,458"],
            ["60 months (5 yrs)", "$489.15", "$4,349", "$29,349"],
            ["72 months (6 yrs)", "$420.25", "$5,258", "$30,258"]
          ]
        }
      },
      {
        h2: "Step-by-Step: Compare Loan Offers in Seconds",
        steps: [
          "Open Quicktoolls Loan Calculator and enter the Loan amount, Annual interest rate (APR %), and Term in years.",
          "Compare the Monthly payment, Total interest, and Total repaid across two or three term lengths.",
          "Test a 0.5% or 1% lower APR to see how much shopping around with a credit union or second lender saves over the life of the loan."
        ]
      }
    ],
    faq: [
      ["What happens if the interest rate is 0%?", "At 0% APR (such as promotional financing), your monthly payment is simply the principal divided by the number of months, with zero interest."],
      ["What is the difference between interest rate and APR?", "The interest rate is the base cost of borrowing principal; APR (Annual Percentage Rate) includes origination fees or points, making APR better for comparing lenders."],
      ["Does a mortgage payment include property taxes and insurance?", "Standard loan calculators compute Principal & Interest (P&I); remember to add property tax, homeowners insurance, and HOA fees for your full monthly housing budget."],
      ["Is my loan data stored on a server?", "No. Everything is computed locally in your browser."]
    ],
    relatedTools: ["compound-interest-calculator", "percentage-calculator", "sales-tax-calculator"],
    relatedArticles: ["how-compound-interest-works-with-examples", "how-to-calculate-percentage-increase-and-discount"],
    sources: [
      { label: "CFPB — Understanding Loan Amortization & APR", url: "https://www.consumerfinance.gov/ask-cfpb/" }
    ],
    conclusion: "Compare monthly payments and total interest before committing to a lender. Run your exact numbers in Quicktoolls Loan Calculator."
  },
  {
    slug: "how-to-calculate-percentage-increase-and-discount",
    toolId: "percentage-calculator",
    category: "calc",
    keyword: "how to calculate percentage increase and decrease",
    intent: "Everyday Math & Business",
    title: "How to Calculate Percentage Increase, Decrease & Discounts",
    meta: "Quick formulas and real examples for percentage change, stacked discounts, sales tax, and markup vs. margin—plus a free calculator.",
    intro: "Percentage math trips people up every day—not because the arithmetic is hard, but because the base number changes. A 25% price increase followed by a 25% discount does NOT bring you back to the original price, and a 20% discount plus an extra 10% off is 28% off, not 30%.",
    sections: [
      {
        h2: "The 4 Everyday Percentage Formulas",
        table: {
          headers: ["Question", "Formula", "Worked Example"],
          rows: [
            ["What is X% of Y?", "(X ÷ 100) × Y", "15% of $240 = $36"],
            ["X is what % of Y?", "(X ÷ Y) × 100", "45 is 22.5% of 200"],
            ["Percentage increase / decrease", "((New − Old) ÷ Old) × 100", "$80 → $100 = +25% increase"],
            ["Price after D% discount", "Original × (1 − D ÷ 100)", "$120 with 20% off = $96"]
          ]
        }
      },
      {
        h2: "Why +25% Followed by −25% Leaves You Lower",
        p: [
          "Start with $100. A 25% increase raises it to $125. Now take 25% off $125: 25% of $125 is $31.25, leaving $93.75—not $100. Because the decrease is applied to a larger base, percentage gains and losses are never symmetrical."
        ]
      },
      {
        h2: "Markup vs. Profit Margin (For Business Owners)",
        p: [
          "If a product costs $60 and sells for $100, your profit is $40. Your markup on cost is $40 ÷ $60 = 66.7%, whereas your profit margin on revenue is $40 ÷ $100 = 40%. Confusing the two is one of the fastest ways to underprice products."
        ]
      }
    ],
    faq: [
      ["How do stacked discounts (like 20% off + extra 10% off) work?", "Multiply the remaining prices: 0.80 × 0.90 = 0.72, which equals a 28% total discount—not 30%."],
      ["How do I find the original price before a discount?", "Divide the sale price by (1 − discount rate). If an item is $80 after 20% off, the original price was $80 ÷ 0.80 = $100."],
      ["Can I calculate sales tax and tips too?", "Yes. Quicktoolls also includes dedicated Discount Calculator, Sales Tax Calculator, and Tip Calculator tools."],
      ["Does the calculator handle negative percentage changes?", "Yes. Enter any old and new value to see exact positive increases or negative decreases."]
    ],
    relatedTools: ["discount-calculator", "sales-tax-calculator", "tip-calculator"],
    relatedArticles: ["how-compound-interest-works-with-examples", "how-to-calculate-loan-monthly-payments"],
    sources: [
      { label: "NIST — Everyday Measurement & Percentage Reference", url: "https://www.nist.gov/" }
    ],
    conclusion: "Check any percentage change, markup, or discount in seconds without second-guessing the formula—open Quicktoolls Percentage Calculator."
  },
  {
    slug: "mean-median-mode-and-standard-deviation-explained",
    toolId: "statistics-calculator",
    category: "calc",
    keyword: "mean vs median vs mode standard deviation",
    intent: "Education & Data Literacy",
    title: "Mean, Median, Mode & Standard Deviation Explained Clearly",
    meta: "Understand when to use mean vs. median, sample vs. population standard deviation, and IQR outliers—with worked examples.",
    intro: "Saying 'the average salary is $95,000' can completely mislead an audience if one executive earns $1.2 million while ten employees earn $55,000. Knowing when to report the median instead of the mean—and whether to use sample or population standard deviation—turns raw numbers into accurate insight.",
    sections: [
      {
        h2: "Mean vs. Median vs. Mode: Which Center Metric Should You Use?",
        table: {
          headers: ["Metric", "How It Is Calculated", "Best Used When"],
          rows: [
            ["Mean (Average)", "Sum of all values ÷ count", "Data is roughly symmetric without extreme outliers"],
            ["Median", "Middle value when sorted", "Skewed data with outliers (salaries, home prices, response times)"],
            ["Mode", "Most frequent value(s)", "Categorical or discrete data (shoe sizes, survey ratings)"]
          ]
        }
      },
      {
        h2: "Sample vs. Population Standard Deviation (N − 1 vs. N)",
        p: [
          "Standard deviation measures how tightly values cluster around the mean. Use Population SD (dividing by N) only when you have measured every single member of the entire group (e.g., all 25 students in one classroom).",
          "Use Sample SD (dividing by N − 1, known as Bessel's correction) whenever your numbers are a sample drawn from a larger population (e.g., 100 surveyed customers). Note that Sample SD is undefined (—) when you only have 1 data point."
        ]
      },
      {
        h2: "Spotting Outliers with the 1.5 × IQR Fence",
        p: [
          "The Interquartile Range (IQR = Q3 − Q1) captures the middle 50% of your data. Any observation below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR is flagged as a statistical outlier worth inspecting for typos or anomalies."
        ]
      }
    ],
    faq: [
      ["Why does Quicktoolls show '—' for sample variance when I enter only 1 number?", "Sample variance divides by (N − 1); with N = 1 that would divide by zero, so the mathematically correct result is undefined (—), not 0."],
      ["Can a dataset have no mode or multiple modes?", "Yes. If every value appears the exact same number of times, there is no mode; if two values tie for highest frequency, the dataset is bimodal."],
      ["How should I separate numbers when pasting into Statistics Calculator?", "Commas, spaces, semicolons, and new lines all work—you can paste straight from an Excel or Google Sheets column."],
      ["Is my data uploaded for calculation?", "No. All statistics compute locally in your browser."]
    ],
    relatedTools: ["percentage-calculator", "scientific-calculator", "csv-viewer"],
    relatedArticles: ["how-to-calculate-percentage-increase-and-discount", "convert-csv-to-json-for-apis-and-apps"],
    sources: [
      { label: "NIST Engineering Statistics Handbook — Summary Statistics", url: "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35.htm" }
    ],
    conclusion: "Paste any column of numbers into Quicktoolls Statistics Calculator to get mean, median, mode, quartiles, IQR outlier fences, and both sample and population standard deviation instantly."
  }
];
