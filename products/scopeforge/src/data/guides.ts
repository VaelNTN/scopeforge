export interface GuideSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface PillarGuide {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  readMinutes: number;
  summary: string;
  sections: GuideSection[];
  recommendedToolHref: string;
  recommendedToolLabel: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const GUIDES: PillarGuide[] = [
  {
    slug: 'how-to-write-a-scope-of-work',
    title: 'How to Write a Client-Proof Scope of Work (SOW) in 2026',
    seoTitle: 'How to Write a Scope of Work (SOW) — Complete Freelance Guide',
    metaDescription:
      'Step-by-step Scope of Work framework for freelancers and agencies: deliverables table, milestone splits, revision caps, out-of-scope clauses & sign-off.',
    category: 'Scoping & Proposals',
    readMinutes: 6,
    summary:
      'A vague proposal invites unpaid revisions. Use this 6-part Scope of Work blueprint to lock deliverables, pricing, and exclusions cleanly before kickoff.',
    sections: [
      {
        heading: '1. Start with a line-item Deliverables Table (not paragraphs)',
        body: 'Prose paragraphs hide ambiguity. Break every engagement into numbered deliverables with realistic hour assumptions and exact completion criteria.',
        bullets: [
          'Separate core included deliverables from optional add-on line items.',
          'List exact page counts, SKU counts, screen counts, or word-count caps.',
          'Name client prerequisites (logins, copy, DNS) right beside delivery dependencies.',
        ],
      },
      {
        heading: '2. Tie payments to Milestone Triggers—never calendar guesses',
        body: 'Billing 100% upon vague final launch puts your cash flow at risk when clients stall feedback for 4 weeks.',
        bullets: [
          'Standard fixed projects: 50% kickoff deposit / 30% staging sign-off / 20% production cutover.',
          'Smaller sprints (< $1,500): 50% upfront / 50% prior to unwatermarked export.',
          'Monthly retainers: 100% due on the 1st before reserved capacity unlocks.',
        ],
      },
      {
        heading: '3. Add Explicit Out-of-Scope Clauses & Revision Caps',
        body: 'Clients rarely know what counts as extra work until you spell it out politely upfront. Always cap consolidated revision rounds (usually 2 rounds per milestone) and route additions into a Change Order.',
      },
    ],
    recommendedToolHref: '/#builder',
    recommendedToolLabel: 'Open Free SOW Studio (100 Templates) →',
    faqs: [
      { question: 'How long should a freelance Scope of Work document be?', answer: 'One to two tight pages with clear tables, milestone percentages, exclusions, and signatures beats 15-page bloated sales decks.' },
      { question: 'Should hourly estimates show on fixed-fee client SOWs?', answer: 'Showing transparent estimated effort alongside a clear total quote builds buyer confidence without locking you into time-tracking.' },
    ],
  },
  {
    slug: 'freelance-payment-schedule-guide',
    title: 'Freelance Payment Schedules: How to Structure Deposits & Milestones',
    seoTitle: 'Freelance Payment Schedule Guide — Milestones & Invoices',
    metaDescription:
      'Stop chasing unpaid client balances. Learn proven 50/50, 40/40/20, and monthly retainer payment splits plus pause clauses that protect agency cash flow.',
    category: 'Cash Flow & Invoicing',
    readMinutes: 5,
    summary:
      'Your payment schedule determines whether a client project funds your month cleanly or stalls in Accounts Payable for 60 days.',
    sections: [
      {
        heading: '1. The Three Gold-Standard Split Models',
        body: 'Match your milestone percentages to project duration and upfront engineering effort so you never finance client delays out of pocket.',
        bullets: [
          '50% / 50%: Best for 1–2 week audits, landing pages, and small setups.',
          '40% / 40% / 20%: Ideal for 3–6 week builds (Deposit / Staging UAT / Final Go-Live).',
          '100% Advance Retainer: Best for SEO, video, bookkeeping, and advisory retainers.',
        ],
      },
      {
        heading: '2. Always Trigger Final Payment BEFORE Production Transfer',
        body: 'Handing over root repo ownership, unwatermarked 4K masters, or live DNS cutover before final invoice settlement removes all urgency for AP teams.',
      },
      {
        heading: '3. Pair Every Approved SOW with a 1-Click Deposit Invoice',
        body: 'Send your kickoff deposit invoice the same minute the client approves your proposal—ideally containing a direct Stripe Payment Link, Wise, ACH, or IBAN instructions.',
      },
    ],
    recommendedToolHref: '/invoice-generator/',
    recommendedToolLabel: 'Generate Free Client Invoice →',
    faqs: [
      { question: 'Should freelancers ever start client work with 0% deposit?', answer: 'No—never begin production without cleared kickoff funds (40–50% upfront) to confirm client commitment.' },
      { question: 'What Net terms work best for freelancers?', answer: 'Net 7 or Upon Receipt on deposits, and Net 14 maximum on mid-sprint milestones.' },
    ],
  },
  {
    slug: 'how-to-stop-scope-creep',
    title: 'How to Stop Scope Creep Without Losing Clients',
    seoTitle: 'How to Stop Scope Creep — Scripts & Change Order Guide',
    metaDescription:
      'Discover how unpaid favors cost freelancers $10k+/yr and learn exact scripts + written Change Order workflows to monetize mid-sprint client additions politely.',
    category: 'Margin Protection',
    readMinutes: 5,
    summary:
      'Saying yes to "one tiny extra tweak" turns a $120/hr quote into a $75/hr grind. Say yes conditionally using Change Orders instead.',
    sections: [
      {
        heading: '1. Quantify the Hidden Cost of Free Favors',
        body: 'Giving away just 6 extra unpaid hours across 12 annual projects at $100/hr leaks $7,200 to $10,800 in pure margin—almost three unpaid work weeks.',
      },
      {
        heading: '2. Never Say "No" — Offer the Two-Option Pivot',
        body: 'Keep client relationships warm by validating their idea and offering two transparent choices:',
        bullets: [
          'Option A: Keep original agreed SOW so launch stays on Friday at zero extra cost.',
          'Option B: Authorize a written Change Order (+X hrs / +N days) and schedule immediately.',
        ],
      },
      {
        heading: '3. Route Every Extra Request Through a Signed Addendum',
        body: 'A 1-page written Change Order records exact extra scope, added hours, dollar total, and shifted deadline so nobody disputes the final invoice.',
      },
    ],
    recommendedToolHref: '/change-order-generator/',
    recommendedToolLabel: 'Build Free Change Order Now →',
    faqs: [
      { question: 'How do clients react when you send a polite Change Order?', answer: 'Serious B2B clients respect clear boundaries—either they gladly approve the extra budget or defer non-essential tweaks to Phase 2.' },
      { question: 'When should I measure scope creep in a project?', answer: 'Whenever a client message contains "while you’re in there", "quick favor", or requests items absent from Section 01 Deliverables.' },
    ],
  },
  {
    slug: 'freelance-contract-clauses-checklist',
    title: '5 Essential Contract & MSA Clauses Every Freelancer Needs',
    seoTitle: '5 Essential Freelance Contract & MSA Clauses Checklist',
    metaDescription:
      'Protect your studio against non-payment and stalled projects with these 5 battle-tested MSA & SOW clauses: IP transfer, kill fee, liability cap & pause terms.',
    category: 'Legal & Risk',
    readMinutes: 5,
    summary:
      'Even an airtight deliverables list fails without core commercial guardrails protecting intellectual property, stalled client timelines, and capped liability.',
    sections: [
      {
        heading: '1. IP Transfer Upon Full Payment Only',
        body: 'Never grant unconditional ownership at creation—state explicitly that final copyright/code IP transfers strictly once all milestone invoices settle in full.',
      },
      {
        heading: '2. Kill / Cancellation & Stall Restart Fee',
        body: 'If a client goes dark for more than 21–30 days or cancels mid-sprint, you retain the deposit plus work completed, and a 15% restart fee applies if they return months later.',
      },
      {
        heading: '3. Aggregate Liability Cap & Consolidated Feedback',
        body: 'Cap maximum legal liability at total fees actually paid under the SOW, and designate one primary client reviewer to deliver consolidated milestone notes within 5 business days.',
      },
    ],
    recommendedToolHref: '/vault/',
    recommendedToolLabel: 'Open Agency Protection Vault →',
    faqs: [
      { question: 'Do these clauses replace consulting an attorney?', answer: 'Treat standard commercial SOW clauses as operational baselines and consult licensed local counsel for enterprise or regulated agreements.' },
      { question: 'What is a client stall / pause clause?', answer: 'A rule releasing your sprint slot and preserving milestone payments if client feedback delays exceed 14–21 days.' },
    ],
  },
  {
    slug: 'how-to-price-freelance-projects',
    title: 'How to Price Freelance Projects Without Undercharging',
    seoTitle: 'How to Price Freelance Projects — Rate & Retainer Formula',
    metaDescription:
      'Stop dividing salary goals by 2,080 hours. Use real billable utilization math (55–65%), tax reserves, and 3-tier retainers to price profitable B2B projects.',
    category: 'Pricing Strategy',
    readMinutes: 5,
    summary:
      'Underpricing comes from forgetting that 35% of your week goes to sales calls, proposals, accounting, and admin—not billable delivery.',
    sections: [
      {
        heading: '1. Use Real Billable Utilization (55–65%), Not 40h/Week',
        body: 'Across 48 working weeks at 60% billable utilization, you only have ~1,152 hours to bill clients—not 2,080 employee hours.',
      },
      {
        heading: '2. Bake Taxes, Overhead & a 20% Scope Buffer Into Quotes',
        body: 'Always gross up your target take-home income by self-employment tax reserve (25–35%), software/insurance overhead, and a 20% safety buffer before quoting.',
      },
      {
        heading: '3. Transition Completed Builds Into Tiered Monthly Retainers',
        body: 'Offer Bronze, Silver, and Gold monthly plans at final launch so project clients turn into predictable recurring revenue.',
      },
    ],
    recommendedToolHref: '/freelance-rate-calculator/',
    recommendedToolLabel: 'Open Freelance Rate Calculator →',
    faqs: [
      { question: 'Should freelancers quote hourly or fixed project prices?', answer: 'Calculate internal cost using real hourly utilization math, then present clients clear deliverable-based or milestone pricing.' },
      { question: 'How much buffer protects fixed-fee estimates?', answer: 'Adding 15–25% buffer covers normal edge cases and staging polish without squeezing your hourly margin.' },
    ],
  },
  {
    slug: 'freelance-invoice-template-guide',
    title: 'Freelance Invoice Checklist: Get Paid Faster Without Follow-Up Stress',
    seoTitle: 'Freelance Invoice Template Guide — Required Fields & Net Terms',
    metaDescription:
      'Every field a freelance invoice needs to clear Accounts Payable fast: PO numbers, milestone references, payment links, and automatic late-fee disclosures.',
    category: 'Billing & Cashflow',
    readMinutes: 5,
    summary:
      'Most overdue freelance invoices stall in finance because they lack a PO reference, direct payment link, or unambiguous due date—not because the client lacks funds.',
    sections: [
      {
        heading: '1. Match Your Invoice Line Items Directly to SOW Milestones',
        body: 'Finance approvers compare invoices word-for-word against your approved Scope of Work. Mirror milestone titles ("Milestone 1: 50% Kickoff Deposit") verbatim.',
      },
      {
        heading: '2. Put Clickable Payment Links Directly Under the Total',
        body: 'Always include both instant card/ACH links (Stripe, Wise) and plain bank transfer instructions (IBAN/SWIFT or ACH routing) so treasury teams never email back asking how to pay.',
      },
      {
        heading: '3. Specify Clear Net Terms & Late-Fee Disclosures Up Front',
        body: 'Replace vague "Due on Receipt" text with a hard calendar date ("Net-7 — Due Dec 07, 2026") alongside your 1.5%/month overdue policy.',
      },
    ],
    recommendedToolHref: '/invoice-generator/',
    recommendedToolLabel: 'Open Free Invoice Generator →',
    faqs: [
      { question: 'Do freelance invoices legally need a sequential invoice number?', answer: 'Yes—most tax authorities and B2B bookkeeping departments require unique sequential IDs (e.g., INV-2026-001) without gaps.' },
      { question: 'Should I use Net-7 or Net-30 terms as a freelancer?', answer: 'Use Net-7 for deposits and solo/SMB clients; if enterprise procurement insists on Net-30, collect a larger upfront deposit first.' },
    ],
  },
  {
    slug: 'consulting-retainer-agreement-guide',
    title: 'How to Structure Monthly Consulting Retainers Without Burnout',
    seoTitle: 'Consulting Retainer Agreement Guide — Rollover Caps & 3 Tiers',
    metaDescription:
      'Structure profitable Bronze, Silver, and Gold monthly retainers with strict hour-expiration guardrails, priority SLAs, and overage billing rules.',
    category: 'Recurring Revenue',
    readMinutes: 6,
    summary:
      'Unlimited rollover and vague "available anytime" promises turn retainers into disguised full-time jobs. Good retainers sell predictable reserved capacity.',
    sections: [
      {
        heading: '1. Sell Reserved Monthly Capacity, Not Discounted Bulk Hours',
        body: 'Offer 3 anchored tiers (Bronze Maintenance, Silver Core Growth, Gold Priority) where higher tiers guarantee faster SLA response times and roadmap ownership.',
      },
      {
        heading: '2. Cap Unused Hour Rollover at 15% Maximum (Use-It-or-Lose-It)',
        body: 'If clients can bank 4 months of unused hours and demand 80 hours in December, your studio collapses. Expire unused hours monthly or cap rollover at 15% for 30 days.',
      },
      {
        heading: '3. Require Pre-Approval for Overage Hours',
        body: 'State clearly that requests exceeding reserved tier capacity either push to next month or bill at your standard non-retainer hourly overage rate.',
      },
    ],
    recommendedToolHref: '/retainer-calculator/',
    recommendedToolLabel: 'Open Monthly Retainer Calculator →',
    faqs: [
      { question: 'What retainer discount is standard compared to one-off hourly rates?', answer: 'Offer a 5–15% commitment discount only for minimum 3-to-6 month recurring retainers paid upfront on the 1st of each month.' },
      { question: 'What happens if a retainer client pauses mid-quarter?', answer: 'Include a 30-day written notice period so your monthly revenue pipeline stays predictable.' },
    ],
  },
  {
    slug: 'freelance-late-payment-email-templates',
    title: 'How to Collect Overdue Freelance Invoices Politely (Without Burned Bridges)',
    seoTitle: 'Overdue Freelance Invoice Guide — Follow-Up Cadence & Late Fees',
    metaDescription:
      'A calm, firm 3-stage overdue invoice follow-up cadence (Day +3, Day +14, Day +30) plus when and how to apply contractual late fees.',
    category: 'Billing & Cashflow',
    readMinutes: 5,
    summary:
      'Chasing overdue invoices emotionally costs deals. An automated factual cadence keeps relationships intact while moving your bill to the top of Accounts Payable.',
    sections: [
      {
        heading: '1. Day +3 Gentle Nudge (Assume Clerical Slip)',
        body: 'Forward the original PDF + direct payment link with one sentence confirming receipt and asking for their scheduled payment batch date.',
      },
      {
        heading: '2. Day +14 Work-Pause Trigger & Escalation',
        body: 'Cite the milestone clause calmly: pause active sprint work cleanly until the overdue balance clears so unpaid exposure never grows.',
      },
      {
        heading: '3. Day +30 Updated Invoice With Accrued Late Fee',
        body: 'Send an updated statement showing original balance, contractual flat fee + prorated monthly interest, and final 7-day settlement deadline.',
      },
    ],
    recommendedToolHref: '/late-fee-calculator/',
    recommendedToolLabel: 'Open Late Fee Calculator →',
    faqs: [
      { question: 'Can I charge a late fee if it was not in the original contract?', answer: 'Contractual late fees are strongest when disclosed in both your signed SOW/Contract and on the original invoice footer before Net terms expire.' },
      { question: 'When should a freelancer pause ongoing work on an overdue account?', answer: 'Pause calmly at 10–14 days past due unless the client provides a confirmed treasury payment date in writing.' },
    ],
  },
  {
    slug: 'project-proposal-vs-scope-of-work',
    title: 'Project Proposal vs Scope of Work (SOW): What Is the Difference?',
    seoTitle: 'Project Proposal vs Scope of Work — When to Send Which',
    metaDescription:
      'Understand when a sales Proposal closes the deal versus when a tight Scope of Work (SOW) locks deliverables, timelines, and legal boundaries.',
    category: 'Scoping & Margins',
    readMinutes: 4,
    summary:
      'A proposal sells the ROI and wins the "yes." A Scope of Work locks exact deliverables, assumptions, payment milestones, and out-of-scope boundaries.',
    sections: [
      {
        heading: '1. Proposal: Persuasion, ROI & Pricing Options',
        body: 'Proposals focus on client pain points, strategic approach, timeline summary, and anchored investment options to get verbal buy-in.',
      },
      {
        heading: '2. Scope of Work: Execution Blueprint & Exclusions',
        body: 'Once the client chooses an option, the SOW lists concrete deliverables, business-day milestones, client dependencies, and explicit exclusions.',
      },
      {
        heading: '3. Merge Both Into One Fast 2-Minute Workflow',
        body: 'With pre-priced SOW templates, you can present executive polish in minutes while still enforcing rock-solid scope protections.',
      },
    ],
    recommendedToolHref: '/project-timeline-generator/',
    recommendedToolLabel: 'Open Project Timeline Generator →',
    faqs: [
      { question: 'Can one document serve as both Proposal and Scope of Work?', answer: 'Yes—executive SOWs include a short problem summary up top followed by priced deliverables, milestones, exclusions, and signature lines.' },
      { question: 'Should I attach a Service Agreement or NDA separately?', answer: 'Keep your Master Service Agreement separate or linked via our Contract Generator so recurring project SOWs stay short and scannable.' },
    ],
  },
  {
    slug: 'agency-client-onboarding-checklist',
    title: 'Agency Client Onboarding Checklist: Cut Kickoff Delays in Half',
    seoTitle: 'Agency Client Onboarding Checklist — Deposit, Intake & Kickoff',
    metaDescription:
      'Step-by-step client onboarding workflow after SOW sign-off: collect deposit, automate Client Intake Briefs, lock credentials, and confirm weekday milestones.',
    category: 'Client Operations',
    readMinutes: 5,
    summary:
      'Great deals die slowly when kickoff stalls for 3 weeks waiting on logins and brand assets. Standardize onboarding before writing a line of code or design.',
    sections: [
      {
        heading: '1. Deposit Cleared + Signed SOW Before Calendar Hold',
        body: 'Never lock sprint weeks on verbal approval alone. Send the kickoff invoice and signed contract together immediately after closing.',
      },
      {
        heading: '2. Send One Consolidated Client Intake Brief',
        body: 'Collect domain registrar, CMS/repo access, brand guidelines, KPI baselines, and single-approver contact info in one structured kickoff brief.',
      },
      {
        heading: '3. Publish a Business-Day Milestone Calendar on Day 1',
        body: 'Share exact feedback due dates (skipping weekends) so client review delays transparently shift final launch dates without crunching your team.',
      },
    ],
    recommendedToolHref: '/project-timeline-generator/',
    recommendedToolLabel: 'Plan Kickoff Timeline →',
    faqs: [
      { question: 'How long should client onboarding take after contract sign-off?', answer: 'With a structured Client Intake Brief and deposit invoice generated in advance, kickoff readiness takes under 48 hours.' },
      { question: 'Who should approve deliverables on the client side?', answer: 'Always name one single Primary Approver in your SOW so five stakeholders cannot introduce conflicting late revisions.' },
    ],
  },
  {
    slug: 'freelance-proposal-template-guide',
    title: 'How to Write a High-Converting Freelance Project Proposal (2026 Blueprint)',
    seoTitle: 'Freelance Proposal Template & Closing Guide (2026)',
    metaDescription:
      'Turn discovery calls into signed deposits faster. Use this 5-section freelance proposal framework with tiered options, scope boundaries, and clear next steps.',
    category: 'Scoping & Proposals',
    readMinutes: 6,
    summary:
      'Winning proposals focus 80% on client business ROI and risk reduction—not lengthy agency bio slides. Follow this crisp 5-part blueprint to close faster.',
    sections: [
      {
        heading: '1. Lead with the Client Business Objective, Not Your Resume',
        body: 'Restate their bottleneck, target KPI, and desired launch deadline in three executive sentences so stakeholders immediately feel understood.',
      },
      {
        heading: '2. Pair Scope Deliverables with Clear Out-of-Scope Protections',
        body: 'Spell out exact included items and reference a simple written Change Order policy so legal and procurement teams sign with zero hesitation.',
      },
      {
        heading: '3. Give a 1-Click Deposit & Onboarding Next Step',
        body: 'Eliminate "let me know what you think" ambiguity by stating exact kickoff invoice timing and a 5-minute onboarding link.',
      },
    ],
    recommendedToolHref: '/proposal-generator/',
    recommendedToolLabel: 'Open Free Proposal Generator →',
    faqs: [
      { question: 'How long should a B2B freelance proposal be?', answer: 'Two crisp pages beats a 20-page slide deck—executives decide fast when scope, timeline, investment, and kickoff terms fit cleanly.' },
      { question: 'When should I attach a formal SOW?', answer: 'Attach your itemized deliverables Scope of Work immediately alongside the proposal once the client picks their budget option.' },
    ],
  },
  {
    slug: 'quarterly-freelance-taxes-guide',
    title: 'Freelance Quarterly Taxes & Profit Ledger Guide (Never Overpay or Scramble)',
    seoTitle: 'Quarterly Freelance Taxes & Tax Reserve Guide (2026)',
    metaDescription:
      'Understand self-employment tax, deductible business expenses, Bank CSV bookkeeping, and exact monthly tax vault transfers for solo consultants.',
    category: 'Finance & Pricing',
    readMinutes: 5,
    summary:
      'Waiting until April turns profitable years into cash-flow shocks. Track deductible expenses monthly and transfer exact quarterly tax reserves automatically.',
    sections: [
      {
        heading: '1. Separate Self-Employment Tax vs. Net Income Tax',
        body: 'Solo consultants owe both employer and employee payroll portions (15.3% US SE tax on 92.35% of net profit) before federal and state income brackets apply.',
      },
      {
        heading: '2. Import Bank & Stripe CSVs Monthly Instead of Year-End Shoeboxes',
        body: 'Reconciling software seats, contractor payouts, and travel deductions once a month lowers taxable profit cleanly and keeps your CPA bill minimal.',
      },
    ],
    recommendedToolHref: '/freelance-tax-calculator/',
    recommendedToolLabel: 'Calculate Quarterly Tax Reserve →',
    faqs: [
      { question: 'What percentage should freelancers move into a tax savings account?', answer: 'Generally 25%–32% of net profit (revenue minus deductible business expenses), depending on state/country brackets.' },
      { question: 'Can ScopeForge Offline Pro track my invoices and expenses together?', answer: 'Yes—ScopeForge Pro ($24 once) includes a Tax Bookkeeping Ledger importing Bank/Stripe CSVs and outputting Quarterly P&L PDFs.' },
    ],
  },
  {
    slug: 'value-based-pricing-for-agencies',
    title: 'Value-Based Project Pricing: 3-Tier Anchoring Without Hourly Pushback',
    seoTitle: 'Value-Based Project Pricing & 3-Tier Anchoring Guide',
    metaDescription:
      'Escape hourly billing ceilings. Learn how to keep an internal hourly cost floor while presenting 3 ROI-anchored tiers that boost average deal value by 35%+.',
    category: 'Finance & Pricing',
    readMinutes: 6,
    summary:
      'Quoting one flat number triggers price haggling. Anchoring three distinct scope options lets clients self-select value instead of cutting your hourly rate.',
    sections: [
      {
        heading: '1. Always Protect an Internal Cost & Hour Floor First',
        body: 'Calculate true delivery hours plus contractor overhead before ever naming a client price so even Tier 1 protects healthy 50%+ delivery margins.',
      },
      {
        heading: '2. Anchor Tiers Around Speed, Polish & Risk Reversal',
        body: 'Tier 1 covers core execution, Tier 2 adds QA/optimization (the natural buyer target), and Tier 3 offers priority sprint speed + post-launch warranty.',
      },
    ],
    recommendedToolHref: '/project-pricing-calculator/',
    recommendedToolLabel: 'Model 3-Tier Project Pricing →',
    faqs: [
      { question: 'Why does offering 3 tiers raise proposal conversion rates?', answer: 'Decision psychology shifts from "Yes or No to hiring you" to "Which package matches our quarter goal best?"' },
      { question: 'Should I show clients my internal estimated hours?', answer: 'Keep internal hour baselines inside your SOW pricing model; clients buy business outcomes and fixed milestones.' },
    ],
  },
  {
    slug: 'client-portal-without-monthly-fees',
    title: 'How to Ship Branded Client Portals & E-Approvals With Zero SaaS Fees',
    seoTitle: 'Zero-Fee Client Portal & SHA-256 E-Sign Guide (2026)',
    metaDescription:
      'Stop paying $39/month for HoneyBook or Dubsado portals clients hate logging into. Package standalone HTML portals with SHA-256 verification and invoice links.',
    category: 'Client Operations',
    readMinutes: 5,
    summary:
      'Busy executives ignore forgotten portal passwords. Standalone interactive HTML client packets give instant SOW review, payment buttons, intake, and SHA-256 sign-off.',
    sections: [
      {
        heading: '1. Zero-Login Packets Beat Password-Gated Vendor Dashboards',
        body: 'Sending one clean branded portal file (or Drive link) eliminates client login support friction and accelerates proposal approval turnaround.',
      },
      {
        heading: '2. Cryptographic SHA-256 Fingerprints Prove Approval Integrity',
        body: 'ScopeForge Offline Pro generates a unique SHA-256 signature fingerprint tied to the exact deliverables and timestamp when your client confirms approval.',
      },
    ],
    recommendedToolHref: '/client-onboarding-checklist/',
    recommendedToolLabel: 'Build Client Onboarding Checklist →',
    faqs: [
      { question: 'Do clients need any app installed to open a ScopeForge Client Portal?', answer: 'No—exported client-portal-<slug>.html files open natively in Safari, Chrome, Edge, or mobile browsers anywhere.' },
      { question: 'Can I embed my Stripe Payment Link or PayPal checkout inside?', answer: 'Yes—add any checkout URL inside Pro Portal settings alongside your itemized deposit invoice.' },
    ],
  },
  {
    slug: 'honeybook-bonsai-alternatives-2026',
    title: 'Best HoneyBook & Bonsai Alternatives Without $39/Month Lock-In (2026)',
    seoTitle: 'Best HoneyBook & Bonsai Alternatives (2026 Zero-Subscription)',
    metaDescription:
      'Compare 2026 HoneyBook, Bonsai, and Dubsado alternatives for freelancers and lean agencies: pricing math, client portals, tax ledgers, and local-first tools.',
    category: 'Client Operations',
    readMinutes: 7,
    summary:
      'Solo consultants pay $1,400+ over 3 years renting HoneyBook or Bonsai for a handful of quotes a month. Here is an honest breakdown of modern lean alternatives.',
    sections: [
      {
        heading: '1. Why Most Solo Operators Overpay for Enterprise Cloud CRM Suites',
        body: 'Heavy SaaS subscriptions price in multi-seat pipeline hosting, recurring email blasts, and merchant upsells most lean freelancers never touch.',
      },
      {
        heading: '2. Local-First Ownership: $24 Once vs. $468/Year Forever',
        body: 'With ScopeForge Pro ($24 once), you still get 150 priced templates, Client Portals with SHA-256 approvals, 1-click invoicing, Tax Ledger + Bank CSVs, and $0/seat team sync.',
      },
    ],
    recommendedToolHref: '/compare/',
    recommendedToolLabel: 'Compare Full SaaS Breakdown →',
    faqs: [
      { question: 'When should a team still pick HoneyBook or HubSpot over ScopeForge?', answer: 'Choose cloud SaaS only if 10+ simultaneous sales reps need live database locking or automated direct Plaid bank API feeds.' },
      { question: 'Can I import historical leads or merge team files without paying per seat?', answer: 'Yes—ScopeForge Offline Pro includes smart JSON workspace merge so collaborators sync deals for $0/seat.' },
    ],
  },
];

export function getGuideBySlug(slug: string): PillarGuide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
