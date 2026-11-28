import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NICHES } from '../products/scopeforge/src/data/niches.ts';
import { COMPETITORS } from '../products/scopeforge/src/data/competitors.ts';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(rootDir, 'products', 'scopeforge', 'public');
fs.mkdirSync(publicDir, { recursive: true });

const categories = [...new Set(NICHES.map((n) => n.category))];

const llmsTxt = `# ScopeForge

> Free zero-signup Scope of Work (SOW), Quote Calculator, Client Intake Brief, 1-Click Invoice, and Local Deal Pipeline studio for freelancers, consultants, and agencies — $0 free online tier or $24 one-time Pro lifetime license (less than 1 month of Bonsai/HoneyBook).

## Core Links
- Studio Home: https://scopeforge.app/
- Pricing ($24 One-Time Pro): https://scopeforge.app/pricing/
- Offline Desktop App (All ${NICHES.length} Templates + BYOK OpenAI/Claude/Gemini/Ollama): https://scopeforge.app/download/
- Full Comparison vs SaaS CRMs: https://scopeforge.app/compare/
- Complete Index (${NICHES.length} Niches): https://scopeforge.app/llms-full.txt

## Free Interactive Tools (No Signup)
- Scope-Creep Cost Calculator: https://scopeforge.app/scope-creep-calculator/
- Freelance Hourly & Day Rate Calculator: https://scopeforge.app/freelance-rate-calculator/
- Scope Change Order Generator: https://scopeforge.app/change-order-generator/
- Agency Protection Vault (Pushback Scripts, Change Orders, MSA Clauses): https://scopeforge.app/vault/

## Competitor Comparisons
${COMPETITORS.map((c) => `- ScopeForge vs ${c.name} (${c.monthlyPriceLabel}): https://scopeforge.app/vs/${c.slug}/`).join('\n')}

## Scope of Work Template Categories (${NICHES.length} Total)
${categories
  .map((cat) => {
    const items = NICHES.filter((n) => n.category === cat);
    return `- **${cat} (${items.length}):** ` + items.slice(0, 5).map((n) => `[${n.shortName}](https://scopeforge.app/templates/${n.slug}/)`).join(', ');
  })
  .join('\n')}
`;

const llmsFullTxt = `# ScopeForge — Complete Template & Tool Directory (${NICHES.length} Niches)

Live URL: https://scopeforge.app/
Repository: https://github.com/VaelNTN/scopeforge
Support: support@scopeforge.app
Model: Free zero-signup browser studio ($0 forever); ScopeForge Pro ($24 one-time lifetime license via Polar.sh) includes unbranded PDF/Word exports, Client Intake Briefs + Booking Link, 1-Click SOW-to-Invoice + Accountant CSV, Local Deal Pipeline, Agency Protection Vault, and Standalone Offline Desktop App with BYOK AI.

## Free Tools
- https://scopeforge.app/scope-creep-calculator/ — Annual unpaid scope-creep cost estimator
- https://scopeforge.app/freelance-rate-calculator/ — Sustainable hourly, day & 40h sprint rate calculator
- https://scopeforge.app/change-order-generator/ — Mid-project written Change Order addendum builder
- https://scopeforge.app/vault/ — Pushback email scripts, Change Orders, MSA clauses & invoice scripts

## Competitor Comparisons
${COMPETITORS.map((c) => `- https://scopeforge.app/vs/${c.slug}/ — ScopeForge ($24 once) vs ${c.name} (${c.monthlyPriceLabel}, ${c.threeYearCost} over 3 years)`).join('\n')}

## All ${NICHES.length} Pre-Priced Scope of Work Templates
${NICHES.map((n, i) => `${i + 1}. **${n.name}** (${n.category}, ${n.typicalBudgetRange}, base $${n.defaultHourlyRate}/hr) — https://scopeforge.app/templates/${n.slug}/\n   ${n.metaDescription}`).join('\n')}
`;

fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFullTxt, 'utf8');
console.log(`Generated llms.txt and llms-full.txt (${NICHES.length} niches, ${COMPETITORS.length} competitors).`);
