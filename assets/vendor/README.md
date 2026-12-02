# Bundled browser engines

These files are served from this site, never from a third-party CDN at runtime.
They are loaded only when a PDF or QR tool is used.

| File | Project | Version | Licence |
| --- | --- | --- | --- |
| `pdf-lib.min.js` | [pdf-lib](https://github.com/Hopding/pdf-lib) | 1.17.1 | MIT — see `pdf-lib.LICENSE.md` |
| `qrcode.js` | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) | 1.4.4 | MIT — see `qrcode.LICENSE.txt` |
| `pdf.mjs` + `pdf.worker.mjs` | [PDF.js](https://github.com/mozilla/pdf.js) | 6.5.438 | Apache-2.0 — see `pdfjs.LICENSE` |

`pdf-lib.min.js` exposes `window.PDFLib`; `qrcode.js` exposes `window.qrcode`. PDF.js is loaded as an ES module by the target-size PDF compressor.

Both libraries are MIT licensed. Their licence texts are kept next to the files
so the notices travel with the deployed site.

To update a library, replace the file and update the version in this table,
then run `node build.js` and `node tests/run.js`.
