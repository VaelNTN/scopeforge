export interface CompetitorComparisonRow {
  feature: string;
  scopeforge: string;
  competitor: string;
}

export interface CompetitorFaq {
  question: string;
  answer: string;
}

export interface CompetitorProfile {
  slug: string;
  name: string;
  monthlyPriceLabel: string;
  annualCost: string;
  threeYearCost: string;
  seoTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubtitle: string;
  painPoints: string[];
  comparisonRows: CompetitorComparisonRow[];
  whenChooseCompetitor: string[];
  faqs: CompetitorFaq[];
}

export const COMPETITORS: CompetitorProfile[] = [
  {
    slug: 'honeybook',
    name: 'HoneyBook',
    monthlyPriceLabel: '$39/month',
    annualCost: '$468/yr',
    threeYearCost: '$1,404',
    seoTitle: 'ScopeForge vs HoneyBook (2026) — $24 Once vs $468/yr',
    metaDescription:
      'Looking for a HoneyBook alternative without $39/month lock-in? Compare ScopeForge ($24 once) with 60 niche SOW templates, intake briefs, and 1-click invoicing.',
    heroHeadline: 'Ditch $39/month HoneyBook lock-in. Ship Scopes & Invoices for $24 once.',
    heroSubtitle:
      'HoneyBook charges $468/year for full clientflow CRM suites. ScopeForge gives you 60 pre-priced SOW templates, intake briefs, 1-click invoicing, and a local deal pipeline for less than one month of HoneyBook.',
    painPoints: [
      'Paying $468/year even during slow months or when you only quote 2–4 clients a month.',
      'Forcing prospects into gated HoneyBook portals before they can review deliverables or pricing.',
      'Starting from blank text blocks instead of realistic niche deliverables, hours, and scope-creep shields.',
    ],
    comparisonRows: [
      { feature: '3-Year Software Cost', scopeforge: '$24 once (Free tier $0)', competitor: '$1,404 ($39/mo Starter/Essentials)' },
      { feature: 'Account / Login Required', scopeforge: 'Zero signup required', competitor: 'Mandatory account & credit card trial' },
      { feature: 'Pre-Priced Niche SOW Templates', scopeforge: '60+ industry templates with hours & rates', competitor: 'Generic blank layout templates' },
      { feature: 'Client Intake Brief + Booking Link', scopeforge: 'Included in Pro ($24 once)', competitor: 'Included ($39/mo)' },
      { feature: '1-Click SOW -> Invoice + CSV', scopeforge: 'Included in Pro ($24 once)', competitor: 'Included + payment processing' },
      { feature: '100% Offline Desktop Studio + BYOK AI', scopeforge: 'Included in Pro ($24 once)', competitor: 'Cloud-only web app' },
    ],
    whenChooseCompetitor: [
      'You manage a high-volume wedding/event studio needing hosted two-way client chat rooms.',
      'You want vendor-hosted payment checkout and automated recurring bank bookkeeping under one login.',
      'Multiple team members need shared cloud permissions across mobile and desktop simultaneously.',
    ],
    faqs: [
      { question: 'Is ScopeForge a complete replacement for HoneyBook?', answer: 'For solo consultants and lean agencies who invoice via Stripe, Wise, ACH, or bank wire, ScopeForge covers SOWs, Client Intake Briefs, 1-Click Invoices, and Deal Tracking for $24 once instead of $468/yr.' },
      { question: 'Why is HoneyBook $39/month while ScopeForge is $24 once?', answer: 'ScopeForge runs local-first in your browser and offline desktop app without expensive multi-tenant CRM database servers, letting us charge once.' },
      { question: 'Can I still export clean white-label PDFs and Word files without HoneyBook?', answer: 'Yes—ScopeForge Pro removes all Draft stamps and exports clean PDFs and Word (.doc) proposals, intake briefs, and invoices.' },
      { question: 'Do I lose my proposals if I never renew a subscription?', answer: 'Never—your presets, deal pipeline, and the downloadable Offline Desktop App run permanently on your own machine.' },
    ],
  },
  {
    slug: 'bonsai',
    name: 'Bonsai',
    monthlyPriceLabel: '$29/month',
    annualCost: '$348/yr',
    threeYearCost: '$1,044',
    seoTitle: 'ScopeForge vs Bonsai (2026) — Save $1,020 Over 3 Years',
    metaDescription:
      'Compare ScopeForge ($24 once) against Bonsai ($29/mo). Get 60 pre-priced SOW templates, intake briefs, 1-click invoices, and offline BYOK AI with zero lock-in.',
    heroHeadline: 'Less than ONE month of Bonsai. Lifetime Scopes, Intake & Invoices.',
    heroSubtitle:
      'Bonsai Starter runs $348/year ($1,044 over 3 years). ScopeForge Pro costs $24 once—cheaper than a single month of Bonsai—and equips you with 60 pre-priced templates and offline tools.',
    painPoints: [
      'Paying $29/month ($348/yr) for basic proposal PDFs, contract clauses, and invoice templates.',
      'Onboarding delays and upsells for branding removal or extra client seats.',
      'Locking historical client quotes inside a SaaS subscription you have to keep paying to access.',
    ],
    comparisonRows: [
      { feature: '3-Year Software Cost', scopeforge: '$24 once (Free tier $0)', competitor: '$1,044 ($29/mo plan)' },
      { feature: 'Pricing Math', scopeforge: 'Pays back in 14 mins of prevented scope creep', competitor: '$29 charged every single month' },
      { feature: 'Pre-Loaded Niche Benchmarks', scopeforge: '60 templates with realistic hours & exclusions', competitor: 'Static fill-in-the-blank templates' },
      { feature: 'Client Intake + Kickoff Booking', scopeforge: 'Included in Pro ($24 once)', competitor: 'Included ($29/mo)' },
      { feature: '1-Click SOW -> Invoice + Accountant CSV', scopeforge: 'Included in Pro ($24 once)', competitor: 'Included ($29/mo)' },
      { feature: 'Local Deal Pipeline & Offline App', scopeforge: 'Included in Pro ($24 once)', competitor: 'Cloud subscription required' },
    ],
    whenChooseCompetitor: [
      'You want integrated bank-feed tax expense tracking and built-in time tracking timers in a cloud suite.',
      'You manage a multi-seat agency needing shared cloud client workspaces.',
      'You need native Bonsai Payments hosted directly inside vendor portals.',
    ],
    faqs: [
      { question: 'How much do freelancers save switching from Bonsai to ScopeForge?', answer: 'Over three years, Bonsai costs $1,044 while ScopeForge Pro costs $24 once—saving $1,020 while keeping full SOW, intake, invoice, and pipeline tools.' },
      { question: 'Does ScopeForge include freelance contract protection clauses like Bonsai?', answer: 'Yes—every template includes revision limits and out-of-scope shields, plus the Agency Protection Vault adds Change Orders and essential MSA clauses (IP transfer, kill fee, liability cap).' },
      { question: 'Can I import/export my deal pipeline for my bookkeeper?', answer: 'Yes—ScopeForge exports RFC-4180 CSV spreadsheets and JSON backups directly from the browser or offline app.' },
      { question: 'Is the online ScopeForge studio really free with no signup?', answer: 'Yes—all 60 niche SOW templates, milestone calculators, and Markdown/Draft PDF exports work immediately at $0.' },
    ],
  },
  {
    slug: 'pandadoc',
    name: 'PandaDoc',
    monthlyPriceLabel: '$35/month',
    annualCost: '$420/yr',
    threeYearCost: '$1,260',
    seoTitle: 'ScopeForge vs PandaDoc (2026) — Built For Freelance Scopes',
    metaDescription:
      'Compare ScopeForge ($24 once) against PandaDoc ($35/mo). Skip slow drag-and-drop enterprise blocks and ship priced freelance SOWs in under 2 minutes.',
    heroHeadline: 'Built for freelancers who ship Scopes in 2 minutes—not $35/mo enterprise doc ops.',
    heroSubtitle:
      'PandaDoc targets enterprise sales teams at $420/year per seat. ScopeForge gives independent consultants pre-priced deliverables, milestone math, intake briefs, and invoices for $24 once.',
    painPoints: [
      'Paying $35/month per user ($420/yr) just to send clean PDFs and scopes.',
      'Spending 25+ minutes assembling blank PandaDoc blocks and pricing tables from scratch.',
      'Missing freelance-specific out-of-scope protections, Change Orders, and revision round caps.',
    ],
    comparisonRows: [
      { feature: '3-Year Software Cost', scopeforge: '$24 once (Free tier $0)', competitor: '$1,260 ($35/mo Essentials)' },
      { feature: 'Niche Scope & Rate Templates', scopeforge: '60 pre-priced SOWs ready out of the box', competitor: 'Generic blank sales doc templates' },
      { feature: 'Visual Milestone Payment Bar', scopeforge: 'Automatic split math & rounding reconciliation', competitor: 'Manual text tables' },
      { feature: 'Word (.doc) + Clean Print PDF', scopeforge: 'Both included in Pro ($24 once)', competitor: 'PDF / enterprise add-ons' },
      { feature: 'Data Privacy & Offline Mode', scopeforge: '100% browser-local + Offline Desktop App', competitor: 'Vendor cloud servers only' },
      { feature: 'Scope-Creep Shield & Vault', scopeforge: 'Included in Pro ($24 once)', competitor: 'Not included' },
    ],
    whenChooseCompetitor: [
      'You run a B2B sales team needing Salesforce CPQ two-way CRM quote syncing.',
      'Your enterprise legal department mandates SOC 2 hosted audit-trail eSignatures for 50+ reps.',
      'You need complex approval workflows across multi-department sales hierarchies.',
    ],
    faqs: [
      { question: 'Why pick ScopeForge over PandaDoc for freelance and agency proposals?', answer: 'ScopeForge pre-loads realistic deliverable hours, rates, milestone splits, and scope-creep exclusions for 60 niches—cutting proposal creation from 30 minutes to under 2 minutes.' },
      { question: 'Does ScopeForge charge per user seat?', answer: 'No—your $24 lifetime Pro license covers offline desktop use and unbranded exports with zero per-seat monthly fees.' },
      { question: 'Can clients review deliverables and pay deposit invoices cleanly?', answer: 'Yes—export your executive PDF/Word Scope of Work alongside a 1-click deposit invoice with your Stripe/Wise/IBAN payment link.' },
      { question: 'Does PandaDoc include an offline app or BYOK AI?', answer: 'No—PandaDoc requires cloud login and charges extra for enterprise add-ons, whereas ScopeForge Offline works anywhere with your own AI API key.' },
    ],
  },
  {
    slug: 'proposify',
    name: 'Proposify',
    monthlyPriceLabel: '$29/month',
    annualCost: '$348/yr',
    threeYearCost: '$1,044',
    seoTitle: 'ScopeForge vs Proposify (2026) — $24 Once vs $348/yr',
    metaDescription:
      'Looking for a lean Proposify alternative? Compare ScopeForge ($24 once) vs Proposify ($29/mo) with 60 niche SOW templates, intake briefs, and 1-click invoicing.',
    heroHeadline: 'Skip heavy $29/mo Proposify bloat. Quote, onboard & invoice in one lean studio.',
    heroSubtitle:
      'Proposify charges $348+/year for sales proposal designers geared toward large teams. ScopeForge gives lean agencies boardroom-grade proposals, intake questionnaires, and invoices for $24 once.',
    painPoints: [
      'Heavy multi-page brochure templates that take hours to tweak for each client.',
      'Recurring $29–$65/month seat billing that eats agency margins.',
      'Disconnected invoicing requiring another separate $15–$30/month tool.',
    ],
    comparisonRows: [
      { feature: '3-Year Software Cost', scopeforge: '$24 once (Free tier $0)', competitor: '$1,044 ($29/mo Basic)' },
      { feature: 'Paper Themes', scopeforge: '3 live themes (Executive, Editorial, Minimal)', competitor: 'Manual page layout builder' },
      { feature: 'Pre-Priced Deliverable Catalog', scopeforge: '60 niche templates ready to toggle', competitor: 'Build your own library' },
      { feature: '1-Click SOW -> Invoice + CSV', scopeforge: 'Included in Pro ($24 once)', competitor: 'External billing integrations' },
      { feature: 'Client Intake + Deal Pipeline', scopeforge: 'Built-in zero-server modules', competitor: 'Limited on entry tier' },
      { feature: 'Offline Desktop App (BYOK AI)', scopeforge: 'Included in Pro ($24 once)', competitor: 'Cloud-only' },
    ],
    whenChooseCompetitor: [
      'Your sales org sends 20+ multi-page interactive marketing RFP brochures monthly with telemetry analytics.',
      'You need enterprise HubSpot/Salesforce bi-directional opportunity sync across multiple reps.',
      'Multiple designers collaborate simultaneously in cloud layout approvals.',
    ],
    faqs: [
      { question: 'How fast can I build an executive proposal in ScopeForge vs Proposify?', answer: 'Pick one of 60 niche templates, toggle deliverables, enter client name, and print a styled Executive, Editorial, or Minimal PDF in under 2 minutes.' },
      { question: 'Can I upload my agency logo and brand accent color?', answer: 'Yes—both the web studio and Offline Desktop App support custom brand accent colors and studio logos.' },
      { question: 'Does ScopeForge also generate client invoices after proposal sign-off?', answer: 'Yes—the Invoice tab turns either the full SOW or any single milestone deposit into a clean PDF or Word invoice in one click.' },
      { question: 'What happens if I work on flights or offline?', answer: 'Pro includes the standalone Offline Desktop App so all 60 templates and tools work with zero internet.' },
    ],
  },
  {
    slug: 'better-proposals',
    name: 'Better Proposals',
    monthlyPriceLabel: '$19–$29/month',
    annualCost: '$228–$348/yr',
    threeYearCost: '$684–$1,044',
    seoTitle: 'ScopeForge vs Better Proposals (2026) — $24 Lifetime vs $29/mo',
    metaDescription:
      'Compare ScopeForge ($24 one-time) against Better Proposals ($19–$29/mo). Get 60 niche SOWs, Client Intake, 1-Click Invoices, and Deal Pipeline with zero monthly fee.',
    heroHeadline: 'Why pay $19–$29 every month forever when $24 once owns it for life?',
    heroSubtitle:
      'Better Proposals starts at $19/mo with strict monthly document limits (10 docs on Starter) and $29/mo for Premium. ScopeForge Pro gives unlimited local documents, intake briefs, and invoices for $24 once.',
    painPoints: [
      'Monthly document caps on entry tiers or $29/mo upgrades for unlimited proposals and custom branding.',
      'Blank cover-letter focus instead of hour-by-hour deliverables, milestones, and out-of-scope protections.',
      'No standalone offline studio or Bring-Your-Own-API AI workflow.',
    ],
    comparisonRows: [
      { feature: '3-Year Software Cost', scopeforge: '$24 once (Unlimited local docs)', competitor: '$684–$1,044 ($19–$29/mo)' },
      { feature: 'Monthly Document Limits', scopeforge: 'Unlimited proposals, briefs & invoices', competitor: '10/month on Starter tier' },
      { feature: 'Scope-Creep Exclusions & Vault', scopeforge: 'Pre-written per niche + full Vault', competitor: 'Manual text sections' },
      { feature: 'Client Intake + Booking Link', scopeforge: 'Included in Pro ($24 once)', competitor: 'External links only' },
      { feature: 'Accountant CSV + Local Pipeline', scopeforge: 'Included in Pro ($24 once)', competitor: 'Basic dashboard status' },
      { feature: 'Offline Desktop App (BYOK AI)', scopeforge: 'Included in Pro ($24 once)', competitor: 'Cloud-only' },
    ],
    whenChooseCompetitor: [
      'You specifically want hosted web-page proposals with live chat widgets embedded inside the proposal view.',
      'You run a multi-user sales team needing centralized cloud seat administration.',
      'You need Stripe/PayPal instant checkout embedded directly inside a hosted proposal URL.',
    ],
    faqs: [
      { question: 'Does ScopeForge cap how many proposals or invoices I generate per month?', answer: 'Never—both free and $24 Pro tiers support unlimited proposals, intake briefs, and invoices stored locally in your browser or offline app.' },
      { question: 'How does ScopeForge prevent scope creep better than generic proposal templates?', answer: 'Every single template ships with niche-specific hours, milestone payment splits, revision round caps, and battle-tested out-of-scope exclusions.' },
      { question: 'Can I still include my Stripe payment link and Calendly booking link?', answer: 'Yes—enter your Cal.com/Calendly URL in Basics and your Stripe/Wise/IBAN details in Invoice to include them cleanly on exported documents.' },
      { question: 'Is $24 really a one-time payment?', answer: 'Yes—processed securely via Polar.sh with zero recurring subscription.' },
    ],
  },
];

export function getCompetitorBySlug(slug: string): CompetitorProfile | undefined {
  return COMPETITORS.find((c) => c.slug === slug);
}
