# ScopeForge — Operations Logbook

## 2026-11-27 — Phase 0 & 1: Strategy, Research & Workspace Initialization
- **Decision:** Selected **ScopeForge** (Programmatic SEO Scope of Work, Quote Calculator & Client Proposal Builder) as the optimal autonomous income stream for zero-touch maintenance, $0/mo static hosting, and strong B2B willingness-to-pay (\$19 one-time).
- **Market & MoR Research:** Verified late-2026 Merchant of Record landscape: Lemon Squeezy stopped new store signups on Nov 16, 2026 and shuts down March 31, 2027. Selected **Polar.sh** (`$0/mo` Starter tier, 5% + \$0.50, global VAT handled, built-in license keys API).
- **Initialized:** Workspace OS (`PLAN.md`, `STATE.json`, `OWNER_HANDOFF.md`, `research/niche-analysis.md`, `marketing/launch-playbook.md`, `assets/brand-logo.svg`).

## 2026-11-27 — Phase 2: MVP Build & Verification (15 Niches)
- **Built:** `products/scopeforge` (Astro 5 + TypeScript) with 15 niche SOW templates, pure unit-tested calculator engine, `@media print` PDF export, Word `.doc` export, Polar.sh license key validator, and `/api/polish-scope` Cloudflare Pages Function.
- **Verified:** 5/5 unit tests passed, 15/15 niches validated, local browser QA passed with 0 console errors.

## 2026-11-27 — Phase 3: Batch 2 Expansion (30 Niches) & Autonomous GitHub Pages CI/CD
- **Expanded:** Added 15 high-intent niches (`nextjs-saas-mvp`, `stripe-billing-integration`, `chrome-extension-development`, `website-speed-optimization`, `hubspot-crm-implementation`, `notion-workspace-build`, `bookkeeping-monthly-retainer`, `pitch-deck-design`, `shopify-cro-redesign`, `saas-design-system`, `email-marketing-klaviyo-flows`, `b2b-linkedin-ghostwriting`, `conversion-rate-audit`, `ugc-video-ad-bundle`, `motion-graphics-explainer`) → **30 total SEO templates**.
- **Base-path & CI/CD:** Added `src/lib/paths.ts` (`withBase`), updated `astro.config.mjs` (`PUBLIC_BASE_PATH`), and added `.github/workflows/deploy.yml` for automated testing, validation, and deployment to `https://vaelntn.github.io/scopeforge/`.

## 2026-11-27 — v2.0 Prestige Visual Redesign ("Architectural Swiss Atelier")
- **Upgraded Visual Identity:** Replaced bare utility layout with Obsidian (`#0B1215`) editorial hero & footer, Warm Alabaster (`#F6F4EF`) workspace canvas, `Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono` typography, and floating executive proposal mockup.
- **Studio Workspace & Modal:** Added dark Studio Chrome bar, numbered step pills (`01`–`05`), custom emerald checkboxes, recessed desk preview with live visual Milestone Split Bar, and two-tone dark/white Pro Unlock Modal.
- **Added Value Comparison:** Added ScopeForge Pro ($19 once) vs. HoneyBook / Bonsai / PandaDoc comparison table on the homepage.

## 2026-11-27 — Polar.sh Live Monetization Activated
- **Connected Polar.sh:** Configured `PUBLIC_POLAR_ORGANIZATION_ID` and `PUBLIC_POLAR_CHECKOUT_URL` in GitHub Actions repository variables (`VaelNTN/scopeforge`) and local gitignored `.env`.
- **Custom Domain:** Owner registered `scopeforge.app` on Cloudflare; repo defaults updated to `https://scopeforge.app`.

## 2026-11-27 — v2.1: 40 Niches, `/compare/` SEO Page & Custom Domain `https://scopeforge.app`
- **Expanded:** Added 10 niches (`custom-api-integration`, `airtable-database-setup`, `bubble-no-code-mvp`, `accessibility-wcag-audit`, `packaging-design-project`, `social-media-brand-kit`, `youtube-channel-management`, `newsletter-sponsorship-kit`, `soc2-readiness-consulting`, `cybersecurity-pentest-scope`) → **40 SEO templates**.
- **Added `/compare/`:** Dedicated high-intent comparison page (ScopeForge vs HoneyBook, Bonsai & PandaDoc) + footer link + tightened mobile header width.
- **Live Domain Connected:** Configured Cloudflare DNS for `scopeforge.app` (4 GitHub Pages A records + `www` CNAME) and updated `CNAME` + CI/CD deploy to `https://scopeforge.app/`.

## 2026-11-27 — v3.0 "Luminous Flagship SaaS" Complete Redesign
- **Luminous Dark-Glass UI:** Rebuilt entire site on `#07090E` obsidian canvas with aurora lighting, layered 3D hero stage, 4-tile interactive Bento showcase, and Raycast-style category cards.
- **Compact Tabbed Studio:** Replaced tall form stack with a 5-tab Linear/Figma-style editor (`Items`, `Basics`, `Schedule`, `Terms`, `Brand`) + persistent live quote bar + 3 live Proposal Paper Themes (`Executive`, `Editorial`, `Minimal`).

## 2026-11-27 — v3.1 Growth Engine, Conversion Upgrade, Analytics & IndexNow
- **Conversion & Value:** Added `DRAFT PREVIEW` print ribbon for Free PDFs (removed cleanly for Pro) and launched `/vault/` (3 free client pushback scripts + Pro-locked Change Order, MSA Clauses, Overdue Invoice Pack).
- **Viral Growth Asset:** Launched interactive `/scope-creep-calculator/` with shareable margin-leakage summary & 1-click ROI framing.
- **Analytics & Distribution:** Provisioned Cloudflare Web Analytics (`site_tag: 91c847511eb149c785e081a853a56d0a`), added IndexNow verification key + `scripts/ping-indexnow.mjs`, added SEO `README.md`, and prepared `marketing/LAUNCH_NOW.md`.

## 2026-11-27 — v3.2 Offline Desktop App (All 40 Templates + BYOK Any-API) & Pro-Gated `/download/`
- **Built Offline Studio (`src/lib/offlineAppBuilder.ts`):** Self-contained offline desktop HTML5 app bundling all 40 niche templates, unlocked Pro exports (Word `.doc`, clean PDF, custom branding, presets, Agency Vault), and **BYOK AI** supporting OpenAI, Anthropic Claude, Google Gemini, OpenRouter, local Ollama, and any custom endpoint.
- **Pro-Gated Delivery (`/download/`):** Online studio stays 100% free; `/download/` gates the offline download strictly behind Polar.sh `$19` Pro checkout + license validation.
- **Local Release Bundle (`releases/ScopeForge-Pro-Offline`):** Generated gitignored offline bundle + Windows/macOS launchers and ZIP archive.

## 2026-11-28 — v3.3 Zero-Server CRM Modules + Optimal `$24` One-Time Pricing
- **Upgraded Studio & Offline App (`calculator.ts`, `ScopeBuilder.astro`, `offlineAppBuilder.ts`):** Added **Client Intake Brief + Kickoff Booking Link** (PDF/Word/copy), **1-Click SOW-to-Invoice** (full or single milestone billing, IBAN/payment instructions, PDF/Word, `mailto:` reminder), and **Local Deal Pipeline** (`Draft → Sent → Approved → Paid` + accountant CSV export).
- **Pricing & Positioning:** Upgraded one-time Pro price from `$19` to **`$24`** (still permanently cheaper than a single month of Bonsai at `$29/mo` or HoneyBook at `$39/mo`) and refreshed `/compare/`, `/pricing/`, `/download/`, `/vault/`, `/scope-creep-calculator/`, and marketing playbooks.
- **Polar & Infra Completed Earlier:** Polar.sh account approved with Stripe payout, Cloudflare Email Routing (`support@scopeforge.app` → `natanhae@gmail.com`) live, `_polar-challenge` TXT verified, Google Search Console sitemap submitted, and twice-daily `ScopeForge Morning & Evening Ops` automation created.
- **Directory Launch #1 (SaaSHub):** Submitted `ScopeForge` (`https://scopeforge.app`) cleanly on SaaSHub (`https://www.saashub.com/scopeforge/added`) across Proposal Software, Freelance, Invoicing, Contract Management, and Scope Of Work as an alternative to HoneyBook, Bonsai, PandaDoc, Better Proposals, Proposify, Qwilr, Concord, Scopefolio, and ScopeClarify.

## 2026-11-28 — v3.4 Autonomous Growth, Distribution & SEO/GEO Scaling Sprint
- **60 pSEO Niche Templates (`niches.ts`, `scripts/validate-niches.mjs`):** Expanded library from 40 to 60 validated templates across all 5 categories (`60/60` pass, 0 errors) and rebuilt the standalone 60-template Offline Desktop App (`releases/ScopeForge-Pro-Offline`, 262.9 KB).
- **5 Competitor Comparison Pages (`src/data/competitors.ts`, `src/pages/vs/[slug].astro`):** Launched `/vs/honeybook/`, `/vs/bonsai/`, `/vs/pandadoc/`, `/vs/proposify/`, and `/vs/better-proposals/` comparing `$24` once vs `$228–$468/yr` SaaS subscriptions.
- **2 New Free Growth Tools (`src/lib/rateCalculator.ts`, `freelance-rate-calculator.astro`, `change-order-generator.astro`):** Built interactive Freelance Hourly/Day Rate Calculator and live Scope Change Order Addendum Generator (all `10/10` unit tests passing).
- **GEO / Search & GitHub Distribution:** Generated `/llms.txt` & `/llms-full.txt`, built 74 static pages (`11/11` health-check URLs HTTP 200), submitted all 74 URLs to IndexNow (`HTTP 200`), updated GitHub topics + published Release `v3.4.0`.
- **Directory Sweep:** Submitted & auto-approved live on LibHunt (`https://www.libhunt.com/r/scopeforge`); skipped Alternative.me & OpenAlternative cleanly (require login/OSI license). Live Browser QA passed across desktop & mobile `390x844` with `0` console errors and `0` failed requests.
- **Directory Launch #3 (AlternativeTo):** Submitted `ScopeForge` (`https://alternativeto.net/software/scopeforge/`, review queue under `VaelNTN`) with `Online/Windows/Mac/Linux`, Freemium (`$24.00` Purchase Pro), favicon logo, 10 features/tags, and 5 linked alternatives (HoneyBook, Bonsai, PandaDoc, Proposify, Better Proposals).
- **v3.4.1 CRO & Category Hub:** Added `/templates/` category hub grouping all 60 templates across all 5 categories, plus peak-intent Pro CTA strip (`data-pro-cta-strip`) with direct Polar checkout directly under every template's ScopeBuilder (`75` static pages live, `12/12` health-check `HTTP 200`, `75` IndexNow URLs `HTTP 200`).
- **Directory Launch #4 Prep (Uneed / SimpleLister):** Skipped broken SimpleLister (`/submit` and `/sign-up` 404); pre-loaded ScopeForge preview on `https://www.uneed.best/submit-a-tool` ready at Google OAuth gate.
- **Directory Launch #4 (Uneed):** Rendered `assets/logo-512.png` (`512x512`) and completed ScopeForge submission on `https://www.uneed.best/tool/scopeforge` (FREE queue scheduled for July 6, 2027; declined `$19.99`/`$39.99`/`$249` paid upgrades). Category: Business (`Briefs`, `Invoicing`, `Sales`), Freemium, GitHub linked.

## 2026-11-28 — v3.5.0 Massive Free-Traffic & Distribution Sprint
- **100 Pre-Priced Niche SOW Templates (`nichesExpanded.ts`, `niches.ts`):** Expanded from 60 to `100/100` validated B2B templates across Development, Design, Marketing, Media, and Consulting (`validate-niches.mjs`: `100/100` pass, 0 errors). Rebuilt Offline Pro Bundle (`releases/ScopeForge-Pro-Offline`, 100 templates, `394.9 KB`).
- **3 New Free Tools (`freeTools.ts`, 6 Free Micro-Apps Total):** Shipped `/invoice-generator/` (multi-line builder + tax + IBAN/Stripe + CSV/print), `/retainer-calculator/` (Bronze/Silver/Gold tier anchoring + ACV + Markdown copy), and `/late-fee-calculator/` (compounding overdue interest + 1-click firm reminder `mailto:`). All `12/12` unit tests pass (`calculator.test.ts`, `offlineAppBuilder.test.ts`, `rateCalculator.test.ts`, `freeTools.test.ts`).
- **5 Evergreen SEO Pillar Guides (`/guides/`):** Published `how-to-write-a-scope-of-work`, `freelance-payment-schedule-guide`, `how-to-stop-scope-creep`, `freelance-contract-clauses-checklist`, and `how-to-price-freelance-projects` with `Article`, `FAQPage`, and `BreadcrumbList` JSON-LD.
- **10 Competitor Comparisons (`/vs/<competitor>/`):** Added Qwilr, Dubsado, FreshBooks, Moxie, and DocuSign alongside HoneyBook, Bonsai, PandaDoc, Proposify, and Better Proposals.
- **Syndication & GEO Discovery:** Built RSS 2.0 feed (`/rss.xml`, 62 items) and updated `/llms.txt` + `/llms-full.txt` covering all 100 niches, 10 competitors, 6 tools + Vault, and 5 guides.
- **Live Deploy, IndexNow & Release:** Built `129` static pages cleanly; GitHub Actions deploys (`46138474688` + mobile CSS hotfix `46139847294`) green; `health-check.mjs` `20/20` `OK 200`; `ping-indexnow.mjs` `HTTP 200 (129 URLs submitted)`; GitHub repo description updated + Release `v3.5.0` published (`https://github.com/VaelNTN/scopeforge/releases/tag/v3.5.0`).
- **Live Browser QA (Desktop + `390x844` Mobile):** Verified `0` console errors, `0` failed requests, `100` templates visible on `/templates/`, `23/23` footer links `HTTP 200`, interactive calculators/guides/`/vs/`/`/rss.xml` working, and fixed initial mobile horizontal overflow on `/retainer-calculator/` & `/guides/[slug]/` down to verified `0px` across all checked routes.
- **Wave 2 Free Directory Sweep:** Submitted FREE application on **StartupStash** (`https://startupstash.com/get-listed/#review`; owner confirmed verification email — now active in StartupStash's free editorial review queue); cleanly skipped/aborted **TinyStartups** (`PAID_ONLY`, £39), **ToolPilot** (reciprocal badge/paid-only), **F6S** (`CAPTCHA_BLOCKED`), **1000.tools** & **Startups.fyi** (unreachable/blank form).
- **Analytics Filter & Pure External Human Visitors:** Updated daily ops query/rules to filter out `BE`, `Unknown` bots, and `Linux` headless scrapers. Current baseline: **10 pure external human visitors** (`9` US, `1` PL; `6` mobile, `4` desktop).

## 2026-11-28 — v3.6.0 Organic Free-Traffic Multiplier (142 Pages Live)
- **3 New Free Legal/Ops Tools (`freeTools.ts`, 9 Free Micro-Apps Total):** Shipped [Contract Generator (`/contract-generator/`)](https://scopeforge.app/contract-generator/), [NDA Generator (`/nda-generator/`)](https://scopeforge.app/nda-generator/), and [Project Timeline Generator (`/project-timeline-generator/`)](https://scopeforge.app/project-timeline-generator/). All `15/15` unit tests pass.
- **5 Category SEO Hubs (`/categories/<slug>/`) & 10 Pillar Guides (`/guides/`):** Created `/categories/development/`, `/categories/design/`, `/categories/marketing/`, `/categories/media/`, `/categories/consulting/` plus 5 new guides (`freelance-invoice-template-guide`, `consulting-retainer-agreement-guide`, `freelance-late-payment-email-templates`, `project-proposal-vs-scope-of-work`, `agency-client-onboarding-checklist`).
- **Build, IndexNow & Release:** Built `142` static pages + updated `/rss.xml`, `/llms.txt`, `/llms-full.txt`; GitHub Actions `46141585459` green; `health-check.mjs` `25/25 OK 200`; `ping-indexnow.mjs` `HTTP 200 (142 URLs submitted)`; Release `v3.6.0` published (`https://github.com/VaelNTN/scopeforge/releases/tag/v3.6.0`).
- **Wave 3 Free Directory Blitz (11 Sites Checked):**
  - **StartupBuffer (`SUBMITTED_FREE`):** Completed 3-step form + uploaded `logo.png`; submission live in editorial review queue (`"Your submission is in. / This listing is still in review."`).
  - **LaunchingNext (`NEEDS_USER_CAPTCHA`):** Pre-filled entire free submission form on `https://www.launchingnext.com/submit/` and left tab active for owner 1-step math check + `Submit Startup`.
  - **SourceForge (`NEEDS_USER_CAPTCHA`):** Blocked by Cloudflare browser verification interstitial.
  - **Free Login-Gated Queues (`NEEDS_USER_LOGIN`):** **PitchWall / BetaPage** (`https://pitchwall.co/product/submit?plan=free`), **SmolLaunch** (`https://www.smollaunch.com/signup?intent=submit_product&return_to=%2Fdashboard%2Fproducts%2Fnew`), **BetterLaunch** (`https://www.betterlaunch.co/submit`), **CodeHype** (`https://www.codehype.ai/submit`), **Fazier** (`https://fazier.com/submit` — requires embed badge).
  - **Skipped:** **MicroLaunch** (`PAID_ONLY`, $39+), **BetaList** (`PAID_ONLY`), **ProductBurst** (Cloudflare HTTP 403).
- **Pure External Human Visitors:** **10** (`9` US, `1` PL; `6` mobile, `4` desktop; excluding BE/bots/Linux scrapers).

## 2026-11-28 — v3.7.0 Compounding Scale Sprint & Wave 4 Directories (175 Pages Live)
- **LaunchingNext Confirmed (`SUBMITTED_FREE`):** Owner submitted the pre-filled LaunchingNext form (~4-month free editorial queue).
- **125 Pre-Priced Niches & MIT License (`nichesExpanded2.ts`, `LICENSE`):** Added 25 validated B2B templates (Development 30, Design 23, Marketing 25, Media 22, Consulting 25; `validate-niches.mjs`: `125/125` pass, 0 errors), added root MIT `LICENSE` unlocking OSI open-source directories, and rebuilt the 125-template Offline Pro App (`471.1 KB`).
- **12 Free Tools & 15 `/vs/` Pages:** Added [Project Profit Margin Calculator (`/project-profit-margin-calculator/`)](https://scopeforge.app/project-profit-margin-calculator/), [Milestone Payment Calculator (`/milestone-payment-calculator/`)](https://scopeforge.app/milestone-payment-calculator/), and [Deposit & Kill Fee Calculator (`/deposit-invoice-calculator/`)](https://scopeforge.app/deposit-invoice-calculator/) plus Plutio, Harvest, Wave Pro, Fiverr Workspace, and Nusii comparison pages (`18/18` unit tests pass).
- **Deploy, IndexNow & Live QA:** Built `175` static pages; GitHub Actions `46148526348` green; `health-check.mjs` `29/29` `OK 200`; `ping-indexnow.mjs` `HTTP 200 (175 URLs submitted)`; Release `v3.7.0` published (`https://github.com/VaelNTN/scopeforge/releases/tag/v3.7.0`). Live Browser QA (`1280x800` + `390x844`) confirmed `0` console errors, `0` failed requests, `125` cards on `/templates/`, `/rss.xml` (78 items), and `0px` mobile horizontal overflow across all 9 HTML routes; polished crisp white paper contrast on `/contract-generator/` & `/nda-generator/` live preview sheets.
- **Wave 4 Free Directory Blitz (10 Sites Checked):**
  - **Startup88 (`SUBMITTED_FREE`):** Completed Typeform Q1–Q14 free tier (`$0`, declined `$9.95` express review) -> HTTP 200 (`"You made it :) Thanks very much for submitting your Startup."`).
  - **Login-Gated Free Directories (`NEEDS_USER_LOGIN`):** **StartupInspire**, **SideProjectors**, **DevHunt**, **Peerlist**.
  - **CAPTCHA / Blocked / Paid:** **StartupRanking** (`NEEDS_USER_CAPTCHA`, Cloudflare), **Toolfolio** (`PAID_ONLY`, `$49+`), **AllStartups** (`ERR_CERT_AUTHORITY_INVALID`), **Feedough** (404), **KillerStartups** (cross-site Beehiiv subframe block).
- **Pure External Human Visitors:** **10** (`9` US, `1` PL; `6` mobile, `4` desktop; `10` pageloads; excluding `BE`, `Unknown` bots, and `Linux` headless scrapers).

## 2026-11-28 — v3.8.0 Complete 12-Tool + 10-Guide Offline App & OpenRouter Free/$5 AI
- **Full Website Parity Inside `ScopeForge-Pro-Offline.html` (`532.1 KB`):** Bundled searchable 125-template selector (`#nicheFilter`), dedicated `Tools (12)` tab running all 12 calculators/generators (`scope-creep`, `rate`, `change-order`, `invoice`, `retainer`, `late-fee`, `contract`, `nda`, `timeline`, `margin`, `milestones`, `deposit-kill`) offline, and `Guides (10)` tab embedding all 10 SOW & margin guides.
- **OpenRouter Free ($0) & $5-Budget AI Presets:** Switched default BYOK AI provider to **OpenRouter** with 1-click preset dropdown (`openrouter/free`, `google/gemma-4-31b-it:free`, `google/gemma-4-26b-a4b-it:free`, `nvidia/nemotron-3-ultra-550b-a55b:free`, `nvidia/nemotron-3.5-lightning:free`, plus `$5`-lasts-months paid presets `qwen/qwen3.7-flash`, `deepseek/deepseek-v4-flash`, `openai/gpt-5-nano`, `google/gemini-2.5-flash-lite`, `anthropic/claude-haiku-5.5`, `deepseek/deepseek-v3.2`, `openai/gpt-4o-mini`), live OpenRouter model catalog sync button, and Test Connection button. Updated `/download/` (`download.astro`) with full parity & OpenRouter pricing card (`18/18` unit tests pass incl. `vm.Script` inline JS compile check).

## 2026-11-28 — v3.9.0 Zero-Server Enterprise Killer Suite (Client Portal, Tax Ledger & Team Sync)
- **Interactive Client Portal Packager (`Portal` tab in `offlineAppBuilder.ts`):** Exports standalone zero-login `client-portal-<slug>.html` files bundling the SOW, deposit invoice + direct payment link, fillable onboarding intake questions, and a SHA-256 digital signature approval box + `mailto:` reply packet.
- **Tax Bookkeeping Ledger + Bank CSV + Quarterly P&L (`Ledger` tab):** Automatically aggregates Paid pipeline deals alongside logged expenses/income and 1-click Bank/Stripe/Wise CSV imports to compute Net Taxable Profit, Estimated Quarterly Tax Reserve, CPA CSV export, and printable P&L PDFs.
- **Zero-Seat-Fee Team Sync (`Pipeline` tab):** Added Rep/Deal Owner tagging, Rep filter dropdown, and timestamped Smart Merge Team Workspace JSON sync (`$0/seat` via Google Drive/OneDrive/Dropbox). Updated `/compare/`, `/pricing/`, and `/download/` accordingly.

## 2026-11-28 — Wave 5 Distribution Blitz (Open-Source Directories, Awesome-List PRs & IndexNow)
- **Analytics Snapshot (28 nov 16:18 CET, `sampleInterval = 1`):** Pure external human traffic baseline stands at **10 visitors / 10 pageloads** (`9` US, `1` PL; excluding `BE` QA/owner sessions, `US Unknown` Google-referer bots, and `NL/US Linux Chrome` directory scrapers).
- **IndexNow Refresh (`v3.9.0`):** Re-submitted all `175` URLs (`node scripts/ping-indexnow.mjs`) -> **`HTTP 200`**.
- **GitHub Awesome-List PRs Opened (3):**
  - `https://github.com/Anil-matcha/awesome-open-source-saas-alternatives/pull/551` (3,502 stars — added ScopeForge under `HoneyBook` in `CRM`, validated `213 tools`).
  - `https://github.com/diegoleme/awesome-open-source-alternatives/pull/114` (516 stars — added ScopeForge under `Business > HoneyBook`, MIT open-core & affiliation disclosed).
  - `https://github.com/Alex0x47/awesome-indie-hackers-tools/pull/152` (70 stars — added ScopeForge under `Business and Sales`).
- **Wave 5 Free Directory Sweep (Browser):**
  - **OpenSourceAlternative.to (`SUBMITTED_FREE`):** Submitted `$0` waitlist listing (`https://opensourcealternative.to/project/scopeforge` -> `"ScopeForge is under review"`).
  - **OpenAlternative (`openalternative.co/submit`):** Ineligible yet (`HTTP 400: "This repository has fewer than 50 stars"`).
  - **StartupBase (`https://startupbase.io/login?origin=%2Fsubmit`):** `NEEDS_USER_LOGIN` (Google/LinkedIn/X/Email sign-in required).
  - **Launching.io (`https://www.launching.io/`):** Redirects to `launchingnext.com` (already submitted by owner in Wave 4).
  - **SaaSWorthy (`https://www.saasworthy.com/offerings`):** Blocked (requires Phone Number + Google reCAPTCHA / Vendor Portal OTP login).
  - **Total Free Directory/List Submissions Active or Queued:** **9 Directories** (`LibHunt` live, `StartupStash`, `StartupBuffer`, `Startup88`, `LaunchingNext`, `Uneed`, `SaaSHub`, `AlternativeTo`, `OpenSourceAlternative.to`) + **3 Open GitHub Awesome-List PRs**.

## 2026-11-28 — v4.0.0 Scale Sprint (214 Pages, 150 Niches, 16 Free Tools) & Wave 6 High-DR Distribution
- **Wave 6 High-DR GitHub & Framework Distribution:**
  - **Official Astro Showcase (`withastro/roadmap#521`):** Posted live Showcase submission (`https://github.com/withastro/roadmap/discussions/521#discussioncomment-19979744`) for Astro weekly PR sync (`astro.build/showcase`).
  - **`one-aalam/awesome-astro#195`:** Opened PR (`https://github.com/one-aalam/awesome-astro/pull/195`, 960 stars) under `Built with Astro`.
  - **`sfermigier/awesome-foss-alternatives#110`:** Opened PR (`https://github.com/sfermigier/awesome-foss-alternatives/pull/110`, 454 stars) under `Business > Invoicing`.
  - **Total Active High-DR PRs & Directory Submissions:** **9 Directories + Official Astro Showcase + 5 Open GitHub Awesome-List PRs**.
- **4 New High-Volume Free Micro-Apps (`freeTools.ts`, `16` Total Online Tools):** Added [Proposal Generator (`/proposal-generator/`)](https://scopeforge.app/proposal-generator/), [Freelance Tax Calculator (`/freelance-tax-calculator/`)](https://scopeforge.app/freelance-tax-calculator/), [Value-Based Project Pricing Calculator (`/project-pricing-calculator/`)](https://scopeforge.app/project-pricing-calculator/), and [Client Onboarding Checklist Generator (`/client-onboarding-checklist/`)](https://scopeforge.app/client-onboarding-checklist/).
- **+25 Validated SOW Templates (`nichesExpanded3.ts`, `150` Total):** Added 5 Development, 5 Design, 5 Marketing, 5 Media, and 5 Consulting niches; rebuilt 150-template Offline Pro bundle (`releases/ScopeForge-Pro-Offline`).
- **+5 Commercial Comparisons (`20` `/vs/` Pages) & +5 Pillar Guides (`15` Total):** Added `/vs/bloom/`, `/vs/17hats/`, `/vs/and-co/`, `/vs/clickup/`, and `/vs/notion/`, plus guides for Freelance Proposals, Quarterly Taxes, Value Pricing, Zero-Fee Client Portals, and 2026 HoneyBook/Bonsai Alternatives.

## 2026-11-28 — v4.1.0 Zero-Compromise Enterprise BYOK Suite (`ScopeForge-Pro-Offline.html`)
- **Removed Cloud CRM Caveat on `/compare/`:** Replaced the "Choose an enterprise cloud CRM only if you..." block with a concrete **Scale to 10+ Reps & Live Cloud Feeds (BYOK — $0 Vendor Tax)** card matching real offline Pro features; updated `/pricing/` and `/download/`.
- **10+ Rep Cloud Sync & Per-Deal Locking (`Pipeline` tab):** Added `TEAM_SYNC_CFG_KEY` BYOK Supabase/REST endpoint sync (`Push Workspace + Locks`, `Pull & Smart Merge`, 15s `Live Auto-Sync`) and per-deal `Lock / Unlock` (`lockedBy`) badges.
- **Automated Live Stripe / Plaid / Bank API Feed Sync (`Ledger` tab):** Added `BANK_FEED_CFG_KEY` live Stripe Balance Transactions API & Plaid/GoCardless/Wise JSON feed sync with automatic transaction + Stripe processing fee deduplication directly into the Quarterly Tax P&L.
- **Two-Way Client Portal Chat + 1-Click Live Portal Hosting (`Portal` tab):** Upgraded `buildClientPortalHtml()` with a live Two-Way Client Message & Revision Thread (persisted locally + live BYOK Webhook/ntfy/Supabase POST delivery + `mailto:` fallback) plus 1-click GitHub Pages deployment (`#btnPublishPortalGh`).
- **Full 16-Tool Offline Parity (`Tools` tab):** Added interactive Tools #13–#16 (`proposal`, `tax`, `pricing-tiers`, `onboarding`) directly inside `ScopeForge-Pro-Offline.html`.

## 2026-11-28 — v4.2.0 150+ Global ISO 4217 World Currencies
- **Central ISO Currency Catalog (`currencies.ts`, `CurrencyOptions.astro`):** Added **150+ active world currencies** grouped into **18 Popular Currencies** (`USD`, `EUR`, `GBP`, `CAD`, `AUD`, `CHF`, `JPY`, `INR`, `BRL`, `MXN`, `PLN`, `SEK`, `NOK`, `DKK`, `SGD`, `NZD`, `AED`, `ZAR`) + **130+ World Currencies (`AFN`–`ZMW`)**, with automatic 0-decimal handling (`JPY`, `KRW`, `VND`, `CLP`, etc.) and safe `try/catch` formatting in `calculator.ts`.
- **Full Web + Tools + Offline App Coverage:** Rolled out `<CurrencyOptions />` across `ScopeBuilder.astro` (all 150 template pages) and all 14 currency-aware tools online (adding Currency dropdowns to `/freelance-tax-calculator/` and `/project-pricing-calculator/`), plus rebuilt `ScopeForge-Pro-Offline.html` so its main `Basics` currency selector governs all 16 offline tools, invoices, Tax Ledger, and Client Portals.

## 2026-11-28 — v4.3.0 Global 20-Tool Utility Expansion & Wave 7 High-DR Distribution
- **+4 High-Volume Free Micro-Apps (`20` Online & Offline Total):** Added [`/hourly-to-salary-calculator/`](https://scopeforge.app/hourly-to-salary-calculator/), [`/vat-gst-calculator/`](https://scopeforge.app/vat-gst-calculator/) (with 1-click EU/UK/DE/AU/IN/CA/JP/CH/US presets), [`/quote-generator/`](https://scopeforge.app/quote-generator/), and [`/timesheet-calculator/`](https://scopeforge.app/timesheet-calculator/) with `freeTools.ts` + `freeTools.test.ts` coverage (`27/27` tests passing) and 152 global ISO 4217 currencies on every tool.
- **Full 20-Tool Offline Pro Parity (`offlineAppBuilder.ts`):** Added interactive Tools `#17–#20` (`hourly-salary`, `vat-gst`, `quote`, `timesheet`) into `ScopeForge-Pro-Offline.html` (`693.1 KB`, `150` templates, `15` guides) and updated `/download/`, `/pricing/`, `/compare/`, `/rss.xml`, `/llms.txt`, `/llms-full.txt`, and `BaseLayout.astro` (including Fazier launch badge for verified free launch).
- **Wave 7 High-Star GitHub Awesome-List PRs:** Opened PRs on `aviaryan/awesome-no-login-web-apps#1122` (`3,445` stars), `iAmCorey/awesome-indie-hacker-tools#346` (`1,451` stars), `alantriesagain/awesome-local-first#75`, and `charmfrog/awesome-singlefile-tools#7`.
- **Wave 7B Free Directory Audit & Fazier Launch (`SUBMITTED_FREE`):** Audited 9 free directories (`foundrlist.com`, `earlyhunt.com`, `openhunts.com`, `pitchwall.co`, `devhunt.org` = login-gated; `microlaunch.net` = paid-only; `startupfame.com`/`simplelister.com` = unreachable). Completed **Fazier (`SUBMITTED_FREE`)** on [`https://fazier.com/launches/scopeforge`](https://fazier.com/launches/scopeforge) (Basic Free `$0`, scheduled `2026-12-28`, live badge verified on `scopeforge.app`, 3 live `1200x628` screenshots + `logo-512.png` uploaded). Total active external distribution: **10 Directories + Official Astro Showcase + 9 Open GitHub Awesome-List PRs**.

## 2026-11-28 — v4.4.0 Global 30 Country VAT/GST & 30 Freelance Role Rate Hubs (280 Pages Live)
- **30 Country VAT/GST Calculator Pages (`/vat/` + `/vat/[slug]/`):** Shipped country-native VAT/BTW/MwSt/TVA/IVA/Moms/MVA/GST calculators across Europe, APAC, and Americas/MEA with local rate presets, native ISO formatting (`EUR`, `GBP`, `PLN`, `SEK`, `NOK`, `DKK`, `CHF`, `CZK`, `RON`, `HUF`, `AUD`, `NZD`, `CAD`, `INR`, `SGD`, `JPY`, `KRW`, `AED`, `SAR`, `ZAR`), and B2B invoice wording.
- **30 Freelance Role Rate Benchmark Pages (`/rates/` + `/rates/[slug]/`):** Shipped Junior/Mid/Senior/Principal hourly, day-rate, and sprint benchmark hubs across Development, Design, Marketing, Media, and Consulting with 1-click live salary/W-2 conversion across all 152 currencies and validated SOW template links.

## 2026-11-28 — v4.5.0 Multilingual SEO (NL/ES/DE/FR/PT), Embeddable Widgets & Site-Wide Pro Funnel (309 Pages)
- **Site-Wide Conversion Upgrade (`ProUpgradeStrip.astro`, `BaseLayout.astro`):** Added persistent Polar.sh checkout upgrade banner across all content/calculator/SEO pages (`$24` one-time vs. `$468/yr` CRM lock-in) plus `<html lang>` + `hreflang` alternates support.
- **Viral Embeddable Widgets (`/embed/` + `/embed/vat/`, `/embed/hourly-to-salary/`, `/embed/scope-creep/`):** Launched responsive zero-chrome widgets in 152 currencies with `Powered by ScopeForge ↗` attribution and 1-click `<iframe>` snippet builder.
- **25 Localized Pages (`NL`, `ES`, `DE`, `FR`, `PT`):** Launched native-language hubs & interactive VAT/TJM/Hourly/Quote/Invoice tools across 5 major languages (`locales.ts`, `[lang]/index.astro`, `[lang]/[tool].astro`).
- **Distribution Kit (`marketing/viral-launch-kit.md`) & Wave 8 Directory Sweep:** Logged Wave 8 sweep across 8 directories (`SourceForge`, `CodeHype`, `Lifto`, `Alternative.me`, `SideProjectors` = login-gated free; `SpotSaaS`, `Toolfolio` = paid-only; `ProductBurst` = Cloudflare 403).

## 2026-11-28 — v4.6.0 Pro Conversion Engine & IT/PL/JA Expansion (324 Pages)
- **Conversion Engine (`ProPostExportModal.astro` + Visual Proof Galleries):** Captured 3 live `1200x628` PNG product previews (`public/previews/`), added visual proof galleries to `/download/` and `/pricing/`, and wired a non-blocking once-per-session post-export Polar `$24` upgrade toast into `BaseLayout.astro`.
- **+3 Major Languages (`IT`, `PL`, `JA` -> `324` Pages Live):** Expanded `locales.ts` with Italiano (`/it/*`), Polski (`/pl/*`), and 日本語 (`/ja/*`) calculator hubs & localized VAT/Rate/Quote/Invoice tools (`32` localized tools + `8` language hubs total), updated GitHub repo topics (`local-first`, `no-login`, `vat-calculator`, `single-file-html`, etc.), and opened Wave 9 PRs (`etnbrd/awesome-freelance-fr#109`, `PayrollFlow/awesome-freelancer-payments#24`).

## 2026-11-28 — v4.7.0 Global Billion-Population Localization, Localized Pro Funnel & Wave 10 PR (`lukasz-madon/awesome-remote-job#1285`)
- **+5 Massive Population Languages (`localesExpanded.ts` -> `349` Pages Live):** Added native **Türkçe (`tr`)**, **한국어 (`ko`)**, **简体中文 (`zh`)**, **हिन्दी (`hi`)**, and **العربية (`ar` + `dir="rtl"`)** calculator hubs & localized VAT/KDV/GST, Hourly-to-Salary, Quote, and Invoice tools (`13` language hubs + `52` localized tool pages = `65` multilingual pages).
- **Localized Pro Conversion Funnel & Viral Share Loop (`ProUpgradeStrip.astro`, `ProPostExportModal.astro`):** Localized the site-wide Pro checkout strip and post-export upgrade dialog across all `14` languages (`en` + `13` localized hubs) and embedded 1-click X, LinkedIn, and Copy Link viral sharing inside the post-export dialog.
- **Wave 10 High-Star GitHub PR:** Opened PR #1285 on `lukasz-madon/awesome-remote-job` (51,311 stars) under `Law & Finance`.
- **Wave 10 Free Directory Sweep:** Audited 5 directories — `PeerPush` (`peerpush.com/submit`), `TinyLaunch` (`tinylaunch.com/submit`), and `SaaS AI Tools` (`saasaitools.com/submit/`) flagged as `NEEDS_USER_LOGIN`; `Siteefy` (`siteefy.com/submit-tool`), `Submitator` (`submitator.com`), and `Toolify` (`toolify.ai/submit`) are `PAID_ONLY`/points-gated.
- **v4.7.1 Mobile RTL Polish:** Added `overflow-x: clip` in `global.css` and `repeat(auto-fit, minmax(110px, 1fr))` in `[lang]/[tool].astro` eliminating the `7px` mobile (`390x844`) horizontal overflow on `/ar/*` and `/tr/*`.

## 2026-11-28 — v4.8.0 RU/ID/VI/UK Expansion (369 Pages) & Embed Backlink Flywheel
- **+4 High-Population Languages (`localesExpanded2.ts` -> `369` Pages Live):** Added native **Русский (`ru` — Russia & Kazakhstan)**, **Bahasa Indonesia (`id`)**, **Tiếng Việt (`vi`)**, and **Українська (`uk`)** calculator hubs & localized VAT/NDS/PPN/PDV, Hourly-to-Salary, Quote, and Invoice tools (`17` language hubs + `68` localized tools = `85` localized pages), plus full `ProUpgradeStrip` and `ProPostExportModal` translations across all `18` languages (`en` + `17` localized).
- **Site-Wide Backlink Flywheel (`ProUpgradeStrip.astro`):** Added direct `Embed Widget ↗` button to every Pro conversion strip (`/embed/`) across all `369` pages so blogs, Notion docs, and freelance communities embed live interactive calculators with attribution links back to `scopeforge.app`.
- **ToolsCase Launch (`SUBMITTED_FREE`):** Uploaded logo & screenshots and completed the `$0` Free queue submission (`https://toolscase.com/submission/hmRPfmFpbkzwq2gMMehNdvBMrfuRz95hGaFGhlx6`, confirmation sent to `support@scopeforge.app`), bringing active directories/launches to **11 Directories + Official Astro Showcase + 12 Open GitHub PRs**.

## 2026-11-28 — v4.9.0 North America & High-Intent Traffic Calculators (24 Free Tools · 373 Pages) & Visual Pro Modal
- **4 High-Intent Finance Calculators (`373` Live Pages):** Added reusable `TaxPresetCalculator.astro` plus [`/sales-tax-calculator/`](https://scopeforge.app/sales-tax-calculator/) (US state/city rates), [`/gst-hst-calculator/`](https://scopeforge.app/gst-hst-calculator/) (Canada GST/HST/QST + AU/NZ/SG), [`/freelance-day-rate-calculator/`](https://scopeforge.app/freelance-day-rate-calculator/), and [`/break-even-calculator/`](https://scopeforge.app/break-even-calculator/) powered by unit-tested `calculateBreakEven()` across all 152 currencies—each wired directly into `ProPostExportModal` + viral share buttons.
- **Visual Proof Inside Main Studio Pro Modal (`ScopeBuilder.astro`):** Embedded `/previews/offline-desktop.png` directly inside the main Obsidian Pro unlock dialog with crisp enterprise parity bullets.
