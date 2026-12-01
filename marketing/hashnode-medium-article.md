---
title: How I Packed 150 Freelance SOW Templates, 24 Calculators & a Client Portal into One Offline HTML File
canonical: https://scopeforge.app/download/
tags: webdev, astro, freelancing, opensource, javascript
---

Most proposal and invoicing tools charge **$29–$55 per month** just to send a Scope of Work, track milestones, and export a clean invoice. When freelancers only send 2–5 proposals a month, paying $468/year for another SaaS login doesn't make sense—nor does locking your client history behind a monthly subscription.

So I built **[ScopeForge](https://scopeforge.app)** (MIT open-source at https://github.com/VaelNTN/scopeforge): a zero-signup, local-first Scope of Work & freelance finance suite that runs completely in your browser—and also compiles down into a **single self-contained offline HTML file**.

## The Architecture (Zero Backend, $0 Hosting)

### 1. 373 Pre-Rendered Pages with Astro 5
Instead of a heavy SPA with API round-trips and database spin-ups, every niche template, calculator, country VAT page, and guide is built ahead of time as static HTML using Astro 5:
- **150 pre-priced niche SOW templates** across Development, Design, Marketing, Media, and Consulting
- **24 standalone free calculators & generators** (Scope-Creep Cost Calculator, Invoice Generator, Contract & NDA Generators, Retainer, Late Fee, Break-Even, Day Rate, US Sales Tax, GST/HST, and more)
- **30 country VAT/GST hubs**, **30 freelance role rate benchmarks**, and **18 languages**
- Hosted on GitHub Pages behind Cloudflare DNS with **$0 server overhead** and sub-150ms TTFB

### 2. Multi-Currency Math Without Float Bugs (152 ISO 4217 Currencies)
Freelancers bill globally. Formatting `$4,400.00` in USD works differently from `¥650,000` in JPY (0 decimals) or localized euro/rupee/won separators. Using `Intl.NumberFormat` paired with explicit currency decimal rules across **152 ISO 4217 currencies** keeps quotes, deposit splits, and VAT/tax extractions exact across currencies, and ensures final milestone rounding reconciles to the penny.

### 3. Generating a Single-File Offline Desktop App (`ScopeForge-Pro-Offline.html`)
For freelancers who want zero cloud dependency forever, ScopeForge includes an offline app generator (`offlineAppBuilder.ts`) verified by Node's `vm.Script` compiler in CI. It serializes all 150 templates, all calculators, guides, a SHA-256 digital-approval Client Portal builder, a tax ledger with Stripe/CSV import, and optional BYOK OpenRouter AI (`$0` free models or `$5` pay-as-you-go) into one portable HTML file you can double-click on Windows, macOS, or Linux without Wi-Fi.

## Free Online Forever, Optional $24 One-Time Pro

Everything online at **[scopeforge.app](https://scopeforge.app)** stays **100% free with zero signup or tracking**—including all 150 templates, all 24 calculators (try the [Scope-Creep Cost Calculator](https://scopeforge.app/scope-creep-calculator/)), Markdown copy, and PDF preview.

To keep the project sustainable without recurring SaaS bloat, there is an optional **$24 one-time** Pro license (via Polar.sh) that unlocks unbranded Word/PDF exports, custom studio logos, and the standalone Offline Desktop App.

Would love feedback from fellow developers and freelancers on the local-first architecture or templates you'd like added!
