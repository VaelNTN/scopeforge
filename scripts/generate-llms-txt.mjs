import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NICHES } from '../products/scopeforge/src/data/niches.ts';
import { COMPETITORS } from '../products/scopeforge/src/data/competitors.ts';
import { GUIDES } from '../products/scopeforge/src/data/guides.ts';
import { US_STATES } from '../products/scopeforge/src/data/usStates.ts';
import { CANADA_PROVINCES } from '../products/scopeforge/src/data/canadaProvinces.ts';
import { FEE_PLATFORMS } from '../products/scopeforge/src/data/feePlatforms.ts';
import { SALARY_CONVERSIONS } from '../products/scopeforge/src/data/salaryConversions.ts';
import { INVOICE_TEMPLATES } from '../products/scopeforge/src/data/invoiceTemplates.ts';
import { CONTRACT_TEMPLATES } from '../products/scopeforge/src/data/contractTemplates.ts';
import { PROPOSAL_TEMPLATES } from '../products/scopeforge/src/data/proposalTemplates.ts';
import { FREELANCE_TAX_COUNTRIES } from '../products/scopeforge/src/data/freelanceTaxCountries.ts';
import { NDA_TEMPLATES } from '../products/scopeforge/src/data/ndaTemplates.ts';
import { RETAINER_PACKAGES } from '../products/scopeforge/src/data/retainerPackages.ts';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(rootDir, 'products', 'scopeforge', 'public');
fs.mkdirSync(publicDir, { recursive: true });

const categories = [...new Set(NICHES.map((n) => n.category))];

const llmsTxt = `# ScopeForge

> Free zero-signup Scope of Work (SOW), Quote Calculator, Client Intake Brief, 1-Click Invoice, and Local Deal Pipeline studio for freelancers, consultants, and agencies — $0 free online tier or $24 one-time Pro lifetime license (less than 1 month of Bonsai/HoneyBook).

## Core Links
- Studio Home: https://scopeforge.app/
- All ${NICHES.length} SOW Templates: https://scopeforge.app/templates/
- Pricing ($24 One-Time Pro): https://scopeforge.app/pricing/
- Offline Desktop App (All ${NICHES.length} Templates + BYOK OpenAI/Claude/Gemini/Ollama): https://scopeforge.app/download/
- Margin & SOW Guides: https://scopeforge.app/guides/
- Full Comparison vs SaaS CRMs: https://scopeforge.app/compare/
- RSS Feed: https://scopeforge.app/rss.xml
- Complete Index (${NICHES.length} Niches): https://scopeforge.app/llms-full.txt

## Free Interactive Tools (No Signup — 24+ Tools)
- Scope-Creep Cost Calculator: https://scopeforge.app/scope-creep-calculator/
- Freelance Hourly & Day Rate Calculator: https://scopeforge.app/freelance-rate-calculator/
- Scope Change Order Generator: https://scopeforge.app/change-order-generator/
- Freelance Invoice Generator: https://scopeforge.app/invoice-generator/
- Industry Invoice Templates (${INVOICE_TEMPLATES.length} Niches): https://scopeforge.app/invoice-templates/
- Monthly Retainer Pricing Calculator: https://scopeforge.app/retainer-calculator/
- Monthly Retainer Packages (${RETAINER_PACKAGES.length} Niches): https://scopeforge.app/retainer-packages/
- Overdue Invoice Late Fee Calculator: https://scopeforge.app/late-fee-calculator/
- Freelance Service Contract Generator: https://scopeforge.app/contract-generator/
- Freelance Contract Templates (${CONTRACT_TEMPLATES.length} Niches): https://scopeforge.app/contract-templates/
- Mutual & One-Way NDA Generator: https://scopeforge.app/nda-generator/
- NDA Templates by Use Case (${NDA_TEMPLATES.length} Types): https://scopeforge.app/nda-templates/
- Project Timeline & Milestone Generator: https://scopeforge.app/project-timeline-generator/
- Project Profit Margin Calculator: https://scopeforge.app/project-profit-margin-calculator/
- Milestone Payment Schedule Calculator: https://scopeforge.app/milestone-payment-calculator/
- Deposit & Kill Fee Calculator: https://scopeforge.app/deposit-invoice-calculator/
- Project Proposal Generator: https://scopeforge.app/proposal-generator/
- Industry Proposal Templates (${PROPOSAL_TEMPLATES.length} Niches): https://scopeforge.app/proposal-templates/
- Freelance Quarterly Tax Calculator: https://scopeforge.app/freelance-tax-calculator/
- Global Self-Employed Tax by Country (${FREELANCE_TAX_COUNTRIES.length} Countries): https://scopeforge.app/freelance-tax/
- Value-Based Project Pricing Calculator: https://scopeforge.app/project-pricing-calculator/
- Client Onboarding Checklist Generator: https://scopeforge.app/client-onboarding-checklist/
- Hourly to Salary Calculator: https://scopeforge.app/hourly-to-salary-calculator/
- Hourly & Salary Conversion Tables (${SALARY_CONVERSIONS.length} Rates): https://scopeforge.app/salary/
- VAT / GST Calculator: https://scopeforge.app/vat-gst-calculator/
- Client Quote Generator: https://scopeforge.app/quote-generator/
- Weekly Timesheet Calculator: https://scopeforge.app/timesheet-calculator/
- US Sales Tax Calculator: https://scopeforge.app/sales-tax-calculator/
- US Sales Tax by State (${US_STATES.length} States + DC): https://scopeforge.app/sales-tax/
- Canada GST / HST Calculator: https://scopeforge.app/gst-hst-calculator/
- Canada Tax by Province (${CANADA_PROVINCES.length} Provinces & Territories): https://scopeforge.app/ca-tax/
- Payment & Marketplace Fee Calculators (${FEE_PLATFORMS.length} Platforms: Stripe, PayPal, Upwork, Fiverr, Wise, Polar.sh): https://scopeforge.app/fees/
- Freelance Day Rate Calculator: https://scopeforge.app/freelance-day-rate-calculator/
- Freelance Break-Even Calculator: https://scopeforge.app/break-even-calculator/
- Global VAT & GST Calculators (30 Countries): https://scopeforge.app/vat/
- Freelance Rate Benchmarks (30 Roles): https://scopeforge.app/rates/
- Free Embeddable Widgets: https://scopeforge.app/embed/
- Agency Protection Vault (Pushback Scripts, Change Orders, MSA Clauses): https://scopeforge.app/vault/

## Category Hubs
${categories.map((cat) => `- ${cat} Templates: https://scopeforge.app/categories/${cat.toLowerCase()}/`).join('\n')}

## Margin & Scope of Work Guides (${GUIDES.length} Pillar Playbooks)
${GUIDES.map((g) => `- ${g.title}: https://scopeforge.app/guides/${g.slug}/`).join('\n')}

## Competitor Comparisons (${COMPETITORS.length} SaaS Alternatives)
${COMPETITORS.map((c) => `- ScopeForge vs ${c.name} (${c.monthlyPriceLabel}): https://scopeforge.app/vs/${c.slug}/`).join('\n')}

## Scope of Work Template Categories (${NICHES.length} Total)
${categories
  .map((cat) => {
    const items = NICHES.filter((n) => n.category === cat);
    return `- **${cat} (${items.length}):** ` + items.slice(0, 5).map((n) => `[${n.shortName}](https://scopeforge.app/templates/${n.slug}/)`).join(', ');
  })
  .join('\n')}
`;

const llmsFullTxt = `# ScopeForge — Complete Template, Tool & Guide Directory (${NICHES.length} Niches)

Live URL: https://scopeforge.app/
RSS Feed: https://scopeforge.app/rss.xml
Repository: https://github.com/VaelNTN/scopeforge
Support: support@scopeforge.app
Model: Free zero-signup browser studio ($0 forever); ScopeForge Pro ($24 one-time lifetime license via Polar.sh) includes unbranded PDF/Word exports, Interactive Client Portal Packager (SHA-256 e-approval), Tax Bookkeeping Ledger + Bank CSV + Quarterly P&L, 1-Click SOW-to-Invoice, Local Deal Pipeline + $0/Seat Team Sync, Agency Protection Vault, and Standalone Offline Desktop App with OpenRouter BYOK AI.

## Free Tools (16 Interactive Micro-Apps + Protection Vault)
- https://scopeforge.app/scope-creep-calculator/ — Annual unpaid scope-creep cost estimator
- https://scopeforge.app/freelance-rate-calculator/ — Sustainable hourly, day & 40h sprint rate calculator
- https://scopeforge.app/change-order-generator/ — Mid-project written Change Order addendum builder
- https://scopeforge.app/invoice-generator/ — Clean freelance & agency invoice builder with line items & mailto payment links
- https://scopeforge.app/retainer-calculator/ — 3-tier monthly retainer package & rollover cap builder
- https://scopeforge.app/late-fee-calculator/ — Overdue invoice compounding interest & 1-click nudge builder
- https://scopeforge.app/contract-generator/ — Freelance Service Agreement builder with IP transfer & kill fee
- https://scopeforge.app/nda-generator/ — Mutual & One-Way Non-Disclosure Agreement builder
- https://scopeforge.app/project-timeline-generator/ — Business-day milestone roadmap & launch date estimator
- https://scopeforge.app/project-profit-margin-calculator/ — Net profit margin & effective hourly rate auditor
- https://scopeforge.app/milestone-payment-calculator/ — 50/50 & 40/30/30 milestone split & trigger calculator
- https://scopeforge.app/deposit-invoice-calculator/ — Kickoff deposit & termination kill-fee settlement calculator
- https://scopeforge.app/proposal-generator/ — B2B executive project proposal & milestone deposit builder
- https://scopeforge.app/freelance-tax-calculator/ — Self-employment tax, income tax & quarterly tax reserve calculator
- https://scopeforge.app/project-pricing-calculator/ — Hourly cost floor & 3-tier value-based proposal pricing calculator
- https://scopeforge.app/client-onboarding-checklist/ — Customizable client kickoff & onboarding SOP checklist builder
- https://scopeforge.app/vault/ — Pushback email scripts, Change Orders, MSA clauses & invoice scripts

## Margin & SOW Playbook Guides (${GUIDES.length} Pillar Guides)
${GUIDES.map((g) => `- https://scopeforge.app/guides/${g.slug}/ — ${g.title}: ${g.summary}`).join('\n')}

## Competitor Comparisons (${COMPETITORS.length} Alternatives)
${COMPETITORS.map((c) => `- https://scopeforge.app/vs/${c.slug}/ — ScopeForge ($24 once) vs ${c.name} (${c.monthlyPriceLabel}, ${c.threeYearCost} over 3 years)`).join('\n')}

## All ${NICHES.length} Pre-Priced Scope of Work Templates
${NICHES.map((n, i) => `${i + 1}. **${n.name}** (${n.category}, ${n.typicalBudgetRange}, base $${n.defaultHourlyRate}/hr) — https://scopeforge.app/templates/${n.slug}/\n   ${n.metaDescription}`).join('\n')}
`;

fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFullTxt, 'utf8');
console.log(`Generated llms.txt and llms-full.txt (${NICHES.length} niches, ${COMPETITORS.length} competitors, ${GUIDES.length} guides).`);
