export interface ContractTemplate {
  slug: string;
  name: string;
  category: 'Development' | 'Design' | 'Marketing' | 'Media' | 'Consulting & Ops';
  defaultTitle: string;
  defaultFee: number;
  defaultDepositPct: number;
  defaultRevisionRounds: number;
  defaultKillFeePct: number;
  defaultLaw: string;
  ipClauseTip: string;
  scopeProtectionTip: string;
  relatedSowSlug: string;
  faqs: Array<{ question: string; answer: string }>;
}

interface ContractSeed {
  slug: string;
  name: string;
  category: 'Development' | 'Design' | 'Marketing' | 'Media' | 'Consulting & Ops';
  defaultTitle: string;
  defaultFee: number;
  defaultDepositPct: number;
  defaultRevisionRounds: number;
  defaultKillFeePct: number;
  defaultLaw: string;
  ipClauseTip: string;
  scopeProtectionTip: string;
  relatedSowSlug: string;
}

const SEEDS: ContractSeed[] = [
  {
    slug: 'web-development',
    name: 'Web Development Contract Template',
    category: 'Development',
    defaultTitle: 'Custom Website Design & Full-Stack Build',
    defaultFee: 6500,
    defaultDepositPct: 50,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 25,
    defaultLaw: 'State of Delaware, USA',
    ipClauseTip: 'Tie custom code and domain/repository transfer strictly to final milestone payment clearance while keeping pre-built studio boilerplates licensed.',
    scopeProtectionTip: 'Attach a numbered Scope of Work listing exact page count, CMS collections, and browser support matrix so new page requests trigger a Change Order.',
    relatedSowSlug: 'freelance-web-developer',
  },
  {
    slug: 'graphic-design',
    name: 'Graphic Design Contract Template',
    category: 'Design',
    defaultTitle: 'Brand Identity System & Visual Guidelines',
    defaultFee: 4500,
    defaultDepositPct: 50,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 25,
    defaultLaw: 'State of New York, USA',
    ipClauseTip: 'Grant final client ownership only for the selected winning direction—rejected exploration concepts and third-party font licenses remain excluded.',
    scopeProtectionTip: 'Cap each milestone at 2 consolidated feedback rounds so indecisive stakeholder loops turn into paid hourly overages.',
    relatedSowSlug: 'brand-identity-design',
  },
  {
    slug: 'consulting-agreement',
    name: 'Consulting Services Agreement Template',
    category: 'Consulting & Ops',
    defaultTitle: 'Executive Operations & Revenue Advisory Engagement',
    defaultFee: 8000,
    defaultDepositPct: 50,
    defaultRevisionRounds: 1,
    defaultKillFeePct: 30,
    defaultLaw: 'State of Delaware, USA',
    ipClauseTip: 'Protect your studio frameworks, diagnostic spreadsheets, and methodology templates under a non-exclusive license while assigning client-specific memos.',
    scopeProtectionTip: 'Define advisory call cadence, response SLA (e.g., 1 business day), and exclude hands-on vendor implementation unless separately quoted.',
    relatedSowSlug: 'fractional-cfo-advisory',
  },
  {
    slug: 'freelance-writing',
    name: 'Freelance Writing Contract Template',
    category: 'Marketing',
    defaultTitle: 'B2B Editorial Content & Thought Leadership Package',
    defaultFee: 3200,
    defaultDepositPct: 50,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 25,
    defaultLaw: 'State of California, USA',
    ipClauseTip: 'Include portfolio byline/excerpt usage rights by default unless the client pays a ghostwriting exclusivity buyout.',
    scopeProtectionTip: 'Protect against stalled SME interviews by requiring source feedback within 5 business days of outline sign-off.',
    relatedSowSlug: 'b2b-linkedin-ghostwriting',
  },
  {
    slug: 'photography',
    name: 'Photography Service Contract Template',
    category: 'Media',
    defaultTitle: 'Commercial Brand & Product Photography Shoot',
    defaultFee: 3800,
    defaultDepositPct: 50,
    defaultRevisionRounds: 1,
    defaultKillFeePct: 50,
    defaultLaw: 'State of California, USA',
    ipClauseTip: 'License final edited images for specified channels/duration rather than transferring raw camera files (RAW negatives) by default.',
    scopeProtectionTip: 'Enforce a higher 50% cancellation/reschedule fee within 72 hours of shoot day to cover blocked studio dates and crew holds.',
    relatedSowSlug: 'product-photography-shoot',
  },
  {
    slug: 'video-production',
    name: 'Video Production Contract Template',
    category: 'Media',
    defaultTitle: 'Brand Story & Product Launch Video Package',
    defaultFee: 7500,
    defaultDepositPct: 50,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 30,
    defaultLaw: 'State of New York, USA',
    ipClauseTip: 'Deliver mastered MP4/MOV final edits and retain raw project timelines/unused footage unless an archival buyout fee is added.',
    scopeProtectionTip: 'Require timecoded frame feedback in each revision round—late script changes after picture lock bill as a new Change Order.',
    relatedSowSlug: 'video-editing-retainer',
  },
  {
    slug: 'seo-retainer',
    name: 'SEO Retainer Contract Template',
    category: 'Marketing',
    defaultTitle: 'Ongoing Technical SEO & Content Optimization Retainer',
    defaultFee: 4000,
    defaultDepositPct: 100,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 25,
    defaultLaw: 'State of Texas, USA',
    ipClauseTip: 'Keep internal keyword research scripts and proprietary outreach databases owned by the agency while transferring published site assets.',
    scopeProtectionTip: 'Add an explicit "no guaranteed Google #1 ranking" disclaimer paired with concrete monthly deliverable commitments and 30-day termination notice.',
    relatedSowSlug: 'seo-monthly-retainer',
  },
  {
    slug: 'social-media-management',
    name: 'Social Media Management Contract Template',
    category: 'Marketing',
    defaultTitle: 'Monthly Social Content & Community Retainer',
    defaultFee: 3000,
    defaultDepositPct: 100,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 25,
    defaultLaw: 'State of Florida, USA',
    ipClauseTip: 'Confirm client warranty that any brand imagery, music, or UGC provided to your team carries full commercial licensing rights.',
    scopeProtectionTip: 'Lock scheduled post approvals at least 48 hours ahead and cap evening/weekend crisis moderation hours clearly.',
    relatedSowSlug: 'social-media-brand-kit',
  },
  {
    slug: 'software-development',
    name: 'Software Development Contract Template',
    category: 'Development',
    defaultTitle: 'Full-Stack SaaS MVP Architecture & Engineering',
    defaultFee: 14000,
    defaultDepositPct: 40,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 25,
    defaultLaw: 'State of Delaware, USA',
    ipClauseTip: 'Distinguish custom client application logic (assigned on final payment) from open-source packages and general developer utilities.',
    scopeProtectionTip: 'Limit post-launch bug warranty strictly to reproducible defects against documented acceptance criteria for 14–30 days.',
    relatedSowSlug: 'nextjs-saas-mvp',
  },
  {
    slug: 'ux-ui-design',
    name: 'UX/UI Design Contract Template',
    category: 'Design',
    defaultTitle: 'Web & Mobile Product UX/UI System Redesign',
    defaultFee: 6000,
    defaultDepositPct: 50,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 25,
    defaultLaw: 'State of California, USA',
    ipClauseTip: 'Grant edit access to the master Figma component library once milestone payments settle cleanly.',
    scopeProtectionTip: 'Freeze screen inventory and user flows after the wireframe sign-off gate before moving into high-fidelity UI polish.',
    relatedSowSlug: 'ui-ux-product-design',
  },
  {
    slug: 'marketing-agency',
    name: 'Marketing Agency Service Agreement Template',
    category: 'Marketing',
    defaultTitle: 'Paid Acquisition & Funnel Optimization Agreement',
    defaultFee: 5500,
    defaultDepositPct: 100,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 25,
    defaultLaw: 'State of New York, USA',
    ipClauseTip: 'Ensure ad accounts, analytics pixels, and historical campaign data sit under client ownership while agency retains creative SOPs.',
    scopeProtectionTip: 'Clarify monthly ad spend limits and state clearly that agency fees cover strategy/creative execution independent of ad spend.',
    relatedSowSlug: 'paid-ads-management',
  },
  {
    slug: 'independent-contractor',
    name: 'Independent Contractor Agreement Template',
    category: 'Consulting & Ops',
    defaultTitle: 'Independent Technical Contractor Engagement',
    defaultFee: 5000,
    defaultDepositPct: 50,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 25,
    defaultLaw: 'State of Delaware, USA',
    ipClauseTip: 'Specify work-for-hire assignment strictly for deliverables paid in full while preserving contractor freedom to serve non-competing clients.',
    scopeProtectionTip: 'Include clear 1099 independent status clauses (control over schedule, own equipment, right to engage other clients).',
    relatedSowSlug: 'custom-api-integration',
  },
  {
    slug: 'ai-consulting',
    name: 'AI Consulting & Automation Contract Template',
    category: 'Development',
    defaultTitle: 'AI Workflow Automation & LLM Pipeline Build',
    defaultFee: 8500,
    defaultDepositPct: 50,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 25,
    defaultLaw: 'State of Delaware, USA',
    ipClauseTip: 'Confirm client owns their private vector index and fine-tuned workflows while agency keeps reusable orchestration helpers.',
    scopeProtectionTip: 'Add clear LLM output accuracy and third-party model API uptime disclaimers—client signs off on human-in-the-loop review thresholds.',
    relatedSowSlug: 'ai-automation-agency',
  },
  {
    slug: 'fractional-executive',
    name: 'Fractional CTO / Executive Contract Template',
    category: 'Consulting & Ops',
    defaultTitle: 'Fractional CTO Technical Leadership Retainer',
    defaultFee: 9000,
    defaultDepositPct: 100,
    defaultRevisionRounds: 1,
    defaultKillFeePct: 25,
    defaultLaw: 'State of Delaware, USA',
    ipClauseTip: 'Include standard confidentiality, board-advisory boundaries, and liability caps equal to trailing fees paid.',
    scopeProtectionTip: 'Specify dedicated weekly hours, executive availability window, and 30-day rolling notice terms.',
    relatedSowSlug: 'fractional-cto-advisory',
  },
  {
    slug: 'website-maintenance',
    name: 'Website Maintenance & Care Plan Contract Template',
    category: 'Development',
    defaultTitle: 'Monthly Website Care, Security & Backups Retainer',
    defaultFee: 1200,
    defaultDepositPct: 100,
    defaultRevisionRounds: 2,
    defaultKillFeePct: 20,
    defaultLaw: 'State of Texas, USA',
    ipClauseTip: 'Retain full administrative logs and staging sandbox backups throughout active care-plan billing.',
    scopeProtectionTip: 'Define monthly included support hours (non-rollover) separately from emergency hack recovery or major feature rebuilds.',
    relatedSowSlug: 'wordpress-maintenance-retainer',
  },
];

export const CONTRACT_TEMPLATES: ContractTemplate[] = SEEDS.map((s) => ({
  ...s,
  faqs: [
    {
      question: `What are standard payment terms in a ${s.name.replace(' Contract Template', '')} agreement?`,
      answer: `Most studios use a ${s.defaultDepositPct}% upfront kickoff deposit (${s.defaultRevisionRounds} included revision rounds) and a ${s.defaultKillFeePct}% cancellation kill fee on uncompleted scope so blocked calendar capacity stays protected.`,
    },
    {
      question: `Do I need a separate Scope of Work alongside this ${s.name.replace(' Contract Template', '')}?`,
      answer: `Yes—pairing clean legal contract terms (IP transfer upon full payment, governing law, kill fee) with a line-item Scope of Work (${s.relatedSowSlug.replaceAll('-', ' ')}) gives freelancers maximum protection against scope creep.`,
    },
  ],
}));
