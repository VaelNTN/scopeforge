# ScopeForge — Master Plan (Autonomous Income-Stream OS)

## 1. Strategic Choice (CEO Decision)
- **Product:** **ScopeForge** (`products/scopeforge`) — an English-language programmatic SEO web app for freelancers, consultants, and micro-agencies.
- **Core Value:** An interactive **Scope of Work (SOW), Quote Calculator & Client Proposal Builder** pre-populated across high-intent niche templates. Visitors land via long-tail search, customize deliverables/hours/rates/milestones in real time with zero signup, and export a client-ready proposal immediately.
- **Why this wins:**
  1. **Zero maintenance & $0/mo fixed cost:** Pure static HTML/TS output hosted on Cloudflare Pages Free Tier.
  2. **Strong B2B buyer psychology:** A freelancer closing a \$1,500–\$10,000 client project gladly pays **\$19 once** to remove branding, export clean PDFs/Word `.doc` files, add their studio logo & signature lines, and polish messy client briefs with AI.
  3. **Compound organic growth (pSEO):** Each niche page targets specific high-intent searches (e.g., `shopify store setup scope of work template`, `ai automation agency proposal calculator`) and can be expanded autonomously in batches of 5–10 niches per sprint.

## 2. Monetization & Cost Control
- **Merchant of Record:** **Polar.sh** (`$0/mo` Starter tier; 5% + \$0.50 per transaction, handles global VAT/sales tax automatically).
  - *Note:* Lemon Squeezy stopped new signups on Nov 16, 2026 and shuts down March 31, 2027, making Polar.sh the clean 2026 standard for indie software.
- **Free Tier:** Full interactive builder, 15+ niche templates, live totals, Markdown export, print/PDF with subtle ScopeForge footer, 1 local preset slot.
- **ScopeForge Pro (\$19 one-time):**
  - Unbranded PDF export + custom Studio Logo & Brand Accent Color + client signature block.
  - One-click Word (`.doc`) export.
  - Unlimited saved presets + JSON backup/restore.
  - **Claude AI Scope Polisher** (Cloudflare Pages Function `/api/polish-scope`): strictly gated behind a valid Polar license key, capped at 4,000 input chars & 1,024 output tokens (~$0.01/request, covered >1,000x by the \$19 license).

## 3. Architecture & Containment
Everything lives strictly inside `d:\GEMINI MONEY MAKING BOT\`:
- `PLAN.md`, `STATE.json`, `LOGBOOK.md`, `OWNER_HANDOFF.md` — Operational OS.
- `research/` — Niche validation & competitor/MoR analysis.
- `products/scopeforge/` — Astro 5 + TypeScript static app + Cloudflare Pages Function.
- `marketing/` — Zero-spam organic launch & distribution playbook.
- `assets/` — Brand SVG assets.
- `scripts/` — Automated QA (`validate-niches.mjs`) and status reporting (`status-report.mjs`).

## 4. Autonomous Growth Loop (Phase 3)
When invoked for maintenance or via `/schedule`:
1. Read `STATE.json` and `LOGBOOK.md`.
2. Pick the highest-leverage task from `nextAutonomousTasks` (e.g., add 5 researched niches from `research/niche-analysis.md`, refine SEO metadata, improve PDF/proposal UX, or draft launch content).
3. Implement, run `npm test`, `node scripts/validate-niches.mjs`, and `npm run build`.
4. Commit locally and update `STATE.json` + `LOGBOOK.md`.
