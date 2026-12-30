# QuoteCraft

A local quotation maker for freelancers, small businesses, and service providers. No sign-up, API keys, external libraries, or backend.

## Use

1. Download the repository and open `index.html` in a current desktop browser.
2. Enter seller/client details, a currency, dates, and one or more line items. Use Sample for fictional example data.
3. Set optional percentage discount and tax. The preview calculates tax on the discounted subtotal; each line is rounded to two decimal places.
4. Save/Load keeps one draft in this browser. Export JSON makes a portable record (manual restoration/import is not implemented). Print / PDF opens the browser's print dialog: choose Save as PDF if desired and preview the result before sharing.

The tool uses two-decimal currencies, no exchange rates, and no jurisdiction-specific compliance checks. It creates estimates, not invoices. Browser storage is not encrypted; don't save confidential details on shared devices. This is a starter project, developed with AI assistance.

## Tests

With Node installed, run `node test.js`. Browser smoke: open Sample, verify subtotal INR 6,000 and final INR 6,372, add/remove a line, save/load, print-preview, and export JSON. All data provided in Sample is synthetic. The source code is provided for study and review.
