/*!
 * Static pages. The build substitutes {{OPERATOR}}, {{EMAIL_REF}} and
 * {{CONTACT_BLOCK}} from site.json, so no contact detail is ever invented.
 */
window.QT_PAGES = {
  about: ["About QuickTools", [
    "<p>QuickTools is a collection of free, browser-based utilities for text, images, PDFs, data, dates and everyday calculations. It exists to answer a simple question: why upload a private file to an unknown server just to resize it or count its words?</p>",
    "<h2>How the tools work</h2>",
    "<p>Every tool is plain HTML, CSS and JavaScript. Text is processed in memory, images are drawn on a canvas, PDFs are edited by an open-source engine that ships with the site, and nothing you type or select is sent to QuickTools. There is no account, no upload endpoint and no database of user files.</p>",
    "<h2>What we will not do</h2>",
    "<ul><li>We will not ask you to sign up to use a tool.</li><li>We will not put a download behind a countdown, an email form or a paywall.</li><li>We will not claim a tool is private if it sends data somewhere.</li><li>We will not publish a tool we have not tested.</li></ul>",
    "<h2>Editorial approach</h2>",
    "<p>Each tool page explains what the tool does, how to use it, who it helps, a worked example and where it falls short. The limitations section is not decoration: it is there so you can judge whether the result is good enough for your purpose. If a tool cannot do something, the page says so.</p>",
    "<h2>Cost and advertising</h2>",
    "<p>QuickTools is free and currently shows no advertising and runs no analytics. If Google AdSense is added later, this page and the privacy and cookie pages will be updated before any ad code is deployed, and ads will never block a tool or a download.</p>",
    "<h2>Who runs it</h2>",
    "<p>QuickTools is operated by {{OPERATOR}}. Questions, bug reports and suggestions are welcome through the contact page.</p>"
  ].join("")],

  contact: ["Contact", [
    "<p>{{CONTACT_BLOCK}}</p>",
    "<h2>Reporting a bug</h2>",
    "<p>A useful report includes the tool name, your browser and operating system, the steps that led to the problem, and what you expected to happen. If a file triggers the bug, describe its type and size rather than sending the file itself.</p>",
    "<h2>Suggesting a tool</h2>",
    "<p>Suggestions are welcome. The most useful ones describe the task you are trying to finish, not just the name of a tool you have seen elsewhere, because the goal is a tool that actually solves the problem.</p>",
    "<h2>Privacy of messages</h2>",
    "<p>If you send an email, it will be used to answer you and nothing else. Do not send passwords, private keys, identity documents or confidential files.</p>"
  ].join("")],

  privacy: ["Privacy Policy", [
    "<p><b>Summary:</b> the tools run in your browser. Your text, images and PDFs are not uploaded to QuickTools. There are no accounts, no analytics, no advertising and no cookies set by this site at the time of publication.</p>",
    "<h2>Files and text you use in a tool</h2>",
    "<p>Text is processed in memory by JavaScript in the page. Images are decoded by your browser and redrawn on a canvas. PDFs are read with an open-source engine that is served from this site, not from a third party. None of these operations sends the content to a server operated by QuickTools, because no such upload endpoint exists.</p>",
    "<h2>Data stored on your device</h2>",
    "<p>QuickTools uses your browser's local storage for a small number of preferences:</p>",
    "<ul><li><code>qt-theme</code> — whether you chose the light or dark theme.</li><li><code>qt-fav</code> — the list of tools you marked as favourites.</li><li><code>qt-checklist</code> — the tasks in the checklist tool, if you use it.</li></ul>",
    "<p>These values stay on your device. They are not transmitted, not synced and not linked to an identity. You can remove them at any time by clearing site data for this domain in your browser settings.</p>",
    "<h2>Cookies</h2>",
    "<p>QuickTools does not set cookies. If that changes, this page and the cookie policy will be updated before the change goes live.</p>",
    "<h2>Advertising and Google AdSense</h2>",
    "<p>Advertising is currently disabled. If Google AdSense is enabled in a future release, Google and its advertising partners may process device or usage information and may use cookies or similar local storage for ad delivery, frequency capping, measurement or personalization. Personalized ads use previous activity or inferred interests; non-personalized ads use contextual information but may still require cookies or local storage for frequency capping and aggregated reporting.</p>",
    "<p>For visitors in the European Economic Area, the United Kingdom and Switzerland, advertising will not be enabled until an appropriate consent flow is configured. A Google-certified consent management platform integrated with the applicable IAB Europe Transparency and Consent Framework may be required for relevant Google ad serving options. This project does not claim that its static placeholder is a certified CMP.</p>",
    "<h2>Third-party requests</h2>",
    "<p>The site loads its own CSS, JavaScript and the bundled PDF and QR engines from the same origin. It does not use a CDN, web fonts, analytics scripts, tracking pixels or social embeds. The only third party involved in a normal visit is the hosting provider (for example GitHub Pages), which may keep standard server logs such as IP addresses for security and abuse prevention.</p>",
    "<h2>Clipboard and downloads</h2>",
    "<p>Copy buttons use the Clipboard API only after you click them. Downloads are created from a temporary in-memory URL on your device and are not routed through a server.</p>",
    "<h2>Children</h2>",
    "<p>The site is a general-purpose utility and is not directed at children. It collects no personal information from anyone.</p>",
    "<h2>Your rights</h2>",
    "<p>Because QuickTools holds no personal data on a server, there is no server-side profile to access, correct or delete. The data described above is under your control in your browser and can be erased by clearing site data.</p>",
    "<h2>Changes</h2>",
    "<p>If the way the site handles data changes, this page will be updated and the change will be described in the project changelog. The date below reflects the last revision.</p>",
    "<h2>Contact</h2>",
    "<p>Questions about privacy can be sent to {{EMAIL_REF}}.</p>"
  ].join("")],

  terms: ["Terms of Use", [
    "<p>By using QuickTools you agree to these terms. If you do not agree, please do not use the site.</p>",
    "<h2>What you may do</h2>",
    "<p>You may use the tools for personal, educational and commercial work at no cost. You may not use the site to break the law, to infringe someone else's rights, to distribute malware, or to attempt to disrupt the service or other users.</p>",
    "<h2>No warranty</h2>",
    "<p>The tools are provided “as is” and “as available”, without warranties of any kind, express or implied, including fitness for a particular purpose and accuracy. Calculations, conversions and file operations can contain errors. Check important results before relying on them.</p>",
    "<h2>Your files remain yours</h2>",
    "<p>You keep all rights to the content you process. QuickTools claims no licence over your text, images or documents, and cannot access them because they are not uploaded.</p>",
    "<h2>Limitation of liability</h2>",
    "<p>To the extent permitted by law, the operator is not liable for indirect or consequential loss, loss of data, or loss of profit arising from the use of the site. Nothing in these terms limits rights that cannot be excluded under applicable consumer law.</p>",
    "<h2>Availability and changes</h2>",
    "<p>Tools may be added, changed or removed at any time. The site may be unavailable during maintenance or hosting outages. These terms may be updated; the current version is always on this page.</p>",
    "<h2>Intellectual property</h2>",
    "<p>The QuickTools name, design and original code are protected by copyright. Open-source components retain their own licences, which are included with the files in the project repository.</p>",
    "<h2>Contact</h2>",
    "<p>Questions about these terms can be sent to {{EMAIL_REF}}.</p>"
  ].join("")],

  disclaimer: ["Disclaimer", [
    "<p>QuickTools provides general-purpose utilities for everyday tasks. The information and results on this site are not professional advice.</p>",
    "<h2>Financial calculators</h2>",
    "<p>Loan, interest, discount, tax and tip calculators are estimates for planning. They assume the inputs you provide and simplified conditions such as a fixed rate and no fees. They are not a loan offer, a tax return or financial advice. Confirm figures with your lender, accountant or tax authority.</p>",
    "<h2>Health calculators</h2>",
    "<p>BMI and similar tools are screening aids, not diagnoses. They do not account for muscle mass, age, pregnancy or medical conditions. Speak to a qualified clinician about your health.</p>",
    "<h2>Files and conversions</h2>",
    "<p>Keep a backup of original files before converting, compressing or editing them. Some operations are lossy, and a PDF may not preserve every feature of the source document. QuickTools cannot recover a file that your browser or device has discarded.</p>",
    "<h2>Dates and time zones</h2>",
    "<p>Date calculations use the calendar rules described on each page. Time-zone conversion relies on the database built into your browser, which may lag behind the latest official changes.</p>",
    "<h2>External links</h2>",
    "<p>Where the site links to another website, that site's content and privacy practices are its own responsibility.</p>"
  ].join("")],

  cookies: ["Cookie Policy", [
    "<p><b>QuickTools does not set cookies.</b> There is no cookie banner while the site has no advertising or analytics cookies.</p>",
    "<h2>What is stored instead</h2>",
    "<p>The site uses local storage, which is similar to a cookie but is never sent to a server. It holds your theme choice, your favourite tools and any checklist items you create. These values are readable only by this site in your browser.</p>",
    "<h2>How to remove it</h2>",
    "<p>In most browsers, open the site settings (the padlock or information icon next to the address), find “Cookies and site data”, and choose to clear it. You can also use a private window, where local storage is discarded when the window closes.</p>",
    "<h2>If advertising is added</h2>",
    "<p>QuickTools currently has no advertising and no analytics. If Google AdSense is added, advertising partners may set cookies or use local storage for personalization, frequency capping and measurement. Non-personalized ads are contextual but can still require storage for frequency capping and reporting. The operator must publish the selected providers, update the privacy notice, and configure an appropriate Google-certified CMP where required before serving ads to users in the EEA, UK or Switzerland.</p>",
    "<h2>Third parties</h2>",
    "<p>No third-party scripts are loaded by the site. The hosting provider may keep standard access logs independently of cookies.</p>"
  ].join("")],

  accessibility: ["Accessibility", [
    "<p>QuickTools aims to be usable with a keyboard, a screen reader and a range of screen sizes. This page describes what has been done and where the limits are.</p>",
    "<h2>What is in place</h2>",
    "<ul><li>A skip link to the main content on every page.</li><li>Visible focus outlines and full keyboard operation of forms and buttons.</li><li>Labels for every input, and live regions for results that change.</li><li>Colour contrast checked against WCAG AA for the interface, plus a contrast checker tool.</li><li>Support for the operating system's reduced-motion setting: transitions are disabled when it is on.</li><li>Semantic headings, landmarks and a breadcrumb trail on tool pages.</li></ul>",
    "<h2>Known limitations</h2>",
    "<ul><li>Some tools draw results on a canvas (image previews and QR codes). The result is described in text, but the canvas itself is not readable by a screen reader.</li><li>Drag interactions are avoided, but a few tools depend on a colour picker, which is harder to use without a mouse.</li><li>Voice availability in the text-to-speech tool depends on the operating system.</li></ul>",
    "<h2>Feedback</h2>",
    "<p>If something blocks you, please report it through the contact page with the tool name and the assistive technology you use. Accessibility bugs are treated as bugs, not feature requests.</p>"
  ].join("")],

  editorial: ["How We Build and Test Tools", [
    "<p>This page explains the standard a tool has to meet before it appears on QuickTools. It is published so you can judge how much weight to give a result.</p>",
    "<h2>Build process</h2>",
    "<p>Each tool is written in plain JavaScript with no framework and no paid API. The project has an automated build that generates every page, validates the tool registry, checks that each tool has content, and fails if a link points to a page that does not exist. A test suite runs the same build and exercises the shared helpers and every tool's initialisation.</p>",
    "<h2>What is tested</h2>",
    "<ul><li>Every tool page loads and its interface is created without a JavaScript error.</li><li>Internal links, canonical URLs and structured data are generated consistently.</li><li>Number parsing, CSV parsing, hashing helpers, colour conversion and date arithmetic have unit tests.</li><li>File limits and error messages are checked by hand with real files.</li></ul>",
    "<h2>What is not claimed</h2>",
    "<p>No tool is claimed to be certified, audited or endorsed by a standards body. Where a calculation follows a published rule, the rule is named on the page (for example WCAG contrast thresholds or the WHO BMI categories). Where a result is an estimate, the page says so.</p>",
    "<h2>Corrections</h2>",
    "<p>If a result is wrong, the page is corrected and the update date changes. Reports are welcome through the contact page.</p>"
  ].join("")]
};
