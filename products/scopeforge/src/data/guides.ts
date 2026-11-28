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
];

export function getGuideBySlug(slug: string): PillarGuide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
