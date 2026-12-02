export interface RetainerPackageTemplate {
  slug: string;
  name: string;
  category: 'Development' | 'Design' | 'Marketing' | 'Media' | 'Consulting & Ops';
  defaultHourlyRate: number;
  silverHours: number;
  discountPct: number;
  rolloverRule: string;
  includedScopeSummary: string;
  relatedSowSlug: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const RETAINER_PACKAGES: RetainerPackageTemplate[] = [
  {
    slug: 'seo-retainer',
    name: 'SEO Monthly Retainer Pricing',
    category: 'Marketing',
    defaultHourlyRate: 135,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: 'Zero infinite rollover—up to 15% unused monthly hours carry over strictly for 30 days.',
    includedScopeSummary: 'Technical SEO audits, keyword briefs, on-page optimizations, internal linking & monthly Search Console reporting.',
    relatedSowSlug: 'seo-monthly-retainer',
    faqs: [
      {
        question: 'What does a typical B2B SEO monthly retainer cost?',
        answer: 'Most B2B SEO retainers range between $1,500 and $4,500/month across 12–30 hours depending on technical backlog and content velocity.',
      },
      {
        question: 'How should SEO agencies handle slow months?',
        answer: 'Anchor clients on Bronze/Silver/Gold tiers with a 90-day minimum commitment so technical sprints compound without start-stop churn.',
      },
    ],
  },
  {
    slug: 'web-maintenance',
    name: 'Website Maintenance Retainer Pricing',
    category: 'Development',
    defaultHourlyRate: 110,
    silverHours: 10,
    discountPct: 10,
    rolloverRule: 'Use-it-or-lose-it monthly reserved engineering window; out-of-scope builds bill via Change Order.',
    includedScopeSummary: 'Core/plugin security patching, daily offsite backups, uptime monitoring, bug fixes & small layout tweaks.',
    relatedSowSlug: 'wordpress-maintenance-retainer',
    faqs: [
      {
        question: 'How much do agencies charge for monthly website care plans?',
        answer: 'WordPress/Webflow care retainers typically price from $450–$1,800/month depending on SLA response times and dev hours included.',
      },
      {
        question: 'Are full page redesigns included in maintenance retainers?',
        answer: 'No—specify that care plans cover updates and minor fixes up to the monthly hour cap, while major features require a scoped quote.',
      },
    ],
  },
  {
    slug: 'social-media-management',
    name: 'Social Media Management Retainer Pricing',
    category: 'Marketing',
    defaultHourlyRate: 85,
    silverHours: 25,
    discountPct: 10,
    rolloverRule: 'Monthly post deliverables expire at month-end if client delays content approvals.',
    includedScopeSummary: 'Monthly content calendar, branded post copy/creative, scheduling & engagement KPI summary.',
    relatedSowSlug: 'social-media-brand-kit',
    faqs: [
      {
        question: 'How should social media managers structure retainer tiers?',
        answer: 'Tie Bronze/Silver/Gold tiers directly to platform count and weekly post cadence (e.g., 3x/wk vs. 5x/wk + short-form video).',
      },
      {
        question: 'Are paid social ad budgets included in the retainer fee?',
        answer: 'No—keep media spend billed directly to the client’s ad account credit card separate from your service fee.',
      },
    ],
  },
  {
    slug: 'ppc-paid-ads',
    name: 'Paid Ads & PPC Management Retainer Pricing',
    category: 'Marketing',
    defaultHourlyRate: 150,
    silverHours: 15,
    discountPct: 10,
    rolloverRule: 'Reserved campaign optimization capacity resets cleanly on the 1st of each billing cycle.',
    includedScopeSummary: 'Google/Meta/LinkedIn bid management, negative keyword hygiene, ad copy refresh & ROAS/CAC reporting.',
    relatedSowSlug: 'paid-ads-management',
    faqs: [
      {
        question: 'Is fixed-tier or % of ad spend better for PPC retainers?',
        answer: 'Fixed Silver/Gold tiers anchored on hours/campaigns prevent awkward client disputes whenever ad spend scales seasonally.',
      },
      {
        question: 'How do you price multi-channel PPC (Google + Meta)?',
        answer: 'Use Silver for single-channel optimization and Gold (+50% capacity) for cross-channel creative testing and landing-page CRO.',
      },
    ],
  },
  {
    slug: 'fractional-cfo',
    name: 'Fractional CFO Retainer Pricing',
    category: 'Consulting & Ops',
    defaultHourlyRate: 250,
    silverHours: 15,
    discountPct: 10,
    rolloverRule: 'Executive advisory access is sold as monthly priority governance capacity, not bankable hours.',
    includedScopeSummary: '13-week rolling cash model, monthly financial close review, board deck metrics & CEO/founder strategy calls.',
    relatedSowSlug: 'fractional-cfo-advisory',
    faqs: [
      {
        question: 'What is typical Fractional CFO monthly pricing?',
        answer: 'Growth-stage startups commonly pay $2,500–$6,500/month across Bronze (board prep), Silver (cash + KPI ops), and Gold (fundraising/M&A support).',
      },
      {
        question: 'Does a Fractional CFO include daily bookkeeping?',
        answer: 'Typically no—keep daily categorization/reconciliation separate or priced as a distinct bookkeeping add-on.',
      },
    ],
  },
  {
    slug: 'fractional-cmo',
    name: 'Fractional CMO Retainer Pricing',
    category: 'Consulting & Ops',
    defaultHourlyRate: 240,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: 'Weekly leadership meeting cadence and team management reserve do not accumulate across months.',
    includedScopeSummary: 'GTM positioning, quarterly demand plan, agency vendor oversight & pipeline attribution governance.',
    relatedSowSlug: 'fractional-cmo-retainer',
    faqs: [
      {
        question: 'How do Fractional CMOs package monthly retainers?',
        answer: 'Structure Bronze (8–12h advisory), Silver (20h active leadership), and Gold (30h+ GTM sprint oversight) anchored against a $200k+ full-time CMO salary.',
      },
      {
        question: 'What term length fits Fractional CMO contracts?',
        answer: 'Quarterly (90-day initial term) followed by rolling 30-day notice works well for demand-generation timelines.',
      },
    ],
  },
  {
    slug: 'fractional-cto',
    name: 'Fractional CTO Retainer Pricing',
    category: 'Consulting & Ops',
    defaultHourlyRate: 260,
    silverHours: 15,
    discountPct: 10,
    rolloverRule: 'Architecture review and engineering leadership capacity expires cleanly each month.',
    includedScopeSummary: 'System architecture guidance, PR/security standards, engineering hiring & vendor technical due diligence.',
    relatedSowSlug: 'fractional-cto-advisory',
    faqs: [
      {
        question: 'How much does a Fractional CTO retainer cost?',
        answer: 'Common Bronze/Silver/Gold tiers span roughly $2,500 to $7,000/month depending on engineering team size and board reporting needs.',
      },
      {
        question: 'Does Fractional CTO cover hands-on feature coding?',
        answer: 'Usually advisory/architecture only—bill hands-on sprint implementation separately or under Gold capacity.',
      },
    ],
  },
  {
    slug: 'bookkeeping',
    name: 'Monthly Bookkeeping Retainer Pricing',
    category: 'Consulting & Ops',
    defaultHourlyRate: 95,
    silverHours: 10,
    discountPct: 10,
    rolloverRule: 'Covers monthly close cycles; catch-up cleanups for prior months bill as a one-time onboarding fee.',
    includedScopeSummary: 'Bank/Stripe/credit card reconciliations, AP/AR coding & monthly P&L + Balance Sheet packet.',
    relatedSowSlug: 'bookkeeping-monthly-retainer',
    faqs: [
      {
        question: 'How do bookkeepers size Bronze, Silver, and Gold tiers?',
        answer: 'Anchor tiers by monthly transaction count, number of bank/merchant feeds, and whether payroll/sales-tax filings are included.',
      },
      {
        question: 'How should catch-up bookkeeping be priced?',
        answer: 'Always price historical cleanup months separately before starting the ongoing recurring retainer.',
      },
    ],
  },
  {
    slug: 'executive-assistant',
    name: 'Virtual Executive Assistant Retainer Pricing',
    category: 'Consulting & Ops',
    defaultHourlyRate: 55,
    silverHours: 30,
    discountPct: 10,
    rolloverRule: 'Strictly non-rollover reserved weekly calendar blocks so client scheduling remains balanced.',
    includedScopeSummary: 'Executive calendar management, inbox triage, travel logistics, CRM updates & vendor follow-ups.',
    relatedSowSlug: 'virtual-executive-assistant',
    faqs: [
      {
        question: 'Why enforce a no-rollover rule on Virtual Assistant retainers?',
        answer: 'Otherwise a client hoarding unused hours for 3 months can demand 60 hours in one week—breaking your capacity for other clients.',
      },
      {
        question: 'What weekly hour blocks are most popular for EAs?',
        answer: 'Part-time Bronze (~5h/wk), Growth Silver (~8–10h/wk), and Embedded Gold (~12–15h/wk).',
      },
    ],
  },
  {
    slug: 'content-marketing',
    name: 'Content Marketing Retainer Pricing',
    category: 'Marketing',
    defaultHourlyRate: 120,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: 'Monthly editorial briefs and published articles expire cleanly if SME review takes over 14 days.',
    includedScopeSummary: 'Editorial calendar, 4–6 SEO articles/case studies, SME interviews & newsletter repurposing.',
    relatedSowSlug: 'content-marketing-seo-retainer',
    faqs: [
      {
        question: 'What drives content marketing retainer value?',
        answer: 'Tie deliverable tiers directly to monthly long-form piece count plus distribution assets (LinkedIn posts, email snippets).',
      },
      {
        question: 'Should graphic design be bundled into content retainers?',
        answer: 'Include simple blog thumbnails/charts in Silver and add custom illustrations or video clips inside Gold.',
      },
    ],
  },
  {
    slug: 'copywriting',
    name: 'Copywriting Monthly Retainer Pricing',
    category: 'Marketing',
    defaultHourlyRate: 130,
    silverHours: 15,
    discountPct: 10,
    rolloverRule: 'Reserved sprint queue refreshes on the 1st of every month with 2-round revision caps per asset.',
    includedScopeSummary: 'Landing page variations, lifecycle email campaigns, ad copy sprints & messaging testing.',
    relatedSowSlug: 'copywriting-landing-page',
    faqs: [
      {
        question: 'When should a client switch from per-project copy to a retainer?',
        answer: 'Whenever a SaaS or ecommerce team ships weekly experiments, product launches, and email campaigns continuously.',
      },
      {
        question: 'How fast should copy retainer turnaround SLAs be?',
        answer: 'Define clear 3–5 business day draft turnaround SLAs per queued brief so workload stays predictable.',
      },
    ],
  },
  {
    slug: 'video-editing',
    name: 'Video Editing Monthly Retainer Pricing',
    category: 'Media',
    defaultHourlyRate: 95,
    silverHours: 25,
    discountPct: 10,
    rolloverRule: 'Footage uploads due by the 20th to guarantee same-month cut delivery without rollover overflow.',
    includedScopeSummary: 'Short-form Reels/TikToks/Shorts, YouTube pacing cuts, motion captions, audio polish & thumbnails.',
    relatedSowSlug: 'video-editing-retainer',
    faqs: [
      {
        question: 'How do video editors convert single edits into retainers?',
        answer: 'Present Bronze (4–6 short edits), Silver (12–16 edits + 1 YouTube cut), and Gold (daily short-form + custom motion) right next to each quote.',
      },
      {
        question: 'How many revision passes should be included per edited video?',
        answer: 'Two timecoded revision rounds per cut keeps post-production profitable.',
      },
    ],
  },
  {
    slug: 'podcast-production',
    name: 'Podcast Production Retainer Pricing',
    category: 'Media',
    defaultHourlyRate: 110,
    silverHours: 18,
    discountPct: 10,
    rolloverRule: 'Covers 4 weekly episodes per cycle; skipped recording weeks convert into extra clip cutdowns.',
    includedScopeSummary: 'Multi-track audio/video editing, loudness mastering, show notes, RSS publishing & vertical clips.',
    relatedSowSlug: 'podcast-production-retainer',
    faqs: [
      {
        question: 'What is standard B2B podcast production retainer pricing?',
        answer: 'Weekly B2B podcast packages typically cost $1,200–$3,000/month depending on video recording and social clip count.',
      },
      {
        question: 'Should show notes and social video clips be separate tiers?',
        answer: 'Bundle core audio editing in Bronze, add video + show notes in Silver, and add 8–12 vertical clips in Gold.',
      },
    ],
  },
  {
    slug: 'webflow-support',
    name: 'Webflow Design & Dev Retainer Pricing',
    category: 'Development',
    defaultHourlyRate: 125,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: '1 active task queued at a time with 48-hour sprint turnarounds; unused monthly hours expire cleanly.',
    includedScopeSummary: 'New campaign landing pages, CMS collection upgrades, Lottie interactions & technical SEO fixes.',
    relatedSowSlug: 'webflow-website-build',
    faqs: [
      {
        question: 'Why do SaaS teams pay $2,000+/mo for Webflow retainers?',
        answer: 'Marketing leaders ship campaign pages 5× faster without waiting on internal product engineering queues.',
      },
      {
        question: 'Do Webflow retainers work better as unlimited queues or hour tiers?',
        answer: 'Clear hour tiers (12h Bronze / 20h Silver / 30h Gold) prevent endless scope piling better than vague "unlimited" promises.',
      },
    ],
  },
  {
    slug: 'shopify-growth',
    name: 'Shopify CRO & Store Retainer Pricing',
    category: 'Development',
    defaultHourlyRate: 135,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: 'Bi-weekly sprint cadence with 10% max rollover for 30 days on Silver/Gold plans.',
    includedScopeSummary: 'PDP/Cart A/B tests, Liquid theme customization, checkout speed tuning & Klaviyo sync fixes.',
    relatedSowSlug: 'shopify-cro-redesign',
    faqs: [
      {
        question: 'How do Shopify developers justify ongoing retainers?',
        answer: 'Ongoing PDP conversion testing, seasonal promo landing sections, and speed audits routinely lift revenue far beyond the monthly fee.',
      },
      {
        question: 'What discount should 6-month Shopify retainers carry?',
        answer: '5%–10% off standard hourly rate rewards committed recurring revenue without eroding net profit.',
      },
    ],
  },
  {
    slug: 'graphic-design',
    name: 'Graphic Design Retainer Pricing',
    category: 'Design',
    defaultHourlyRate: 95,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: 'Queued requests execute sequentially; unused capacity does not accumulate beyond month-end.',
    includedScopeSummary: 'Paid social creatives, sales decks, one-pagers, event signage & brand template maintenance.',
    relatedSowSlug: 'sales-collateral-deck-design',
    faqs: [
      {
        question: 'How do graphic designers prevent retainer scope creep?',
        answer: 'Use a single Kanban intake queue and commit to clear turnaround windows on active tasks rather than simultaneous rush requests.',
      },
      {
        question: 'Are stock licenses or printing costs included in design retainers?',
        answer: 'Always exclude third-party stock, fonts, and physical print runs as pre-approved reimbursables.',
      },
    ],
  },
  {
    slug: 'ui-ux-design',
    name: 'Product UX/UI Retainer Pricing',
    category: 'Design',
    defaultHourlyRate: 130,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: 'Aligned with two-week product sprints; unused hours expire cleanly at sprint close.',
    includedScopeSummary: 'Figma feature flows, design system components, user feedback reviews & developer handoff.',
    relatedSowSlug: 'saas-design-system',
    faqs: [
      {
        question: 'Who buys monthly Product UI/UX retainers?',
        answer: 'Seed/Series A SaaS startups with engineers shipping every week who need senior Figma design capacity without a $160k+ full-time hire.',
      },
      {
        question: 'What hours work best for SaaS UX retainers?',
        answer: 'Bronze (12h design QA), Silver (20h active feature sprints), and Gold (30h full product + design system ownership).',
      },
    ],
  },
  {
    slug: 'software-engineering',
    name: 'Software Engineering Retainer Pricing',
    category: 'Development',
    defaultHourlyRate: 150,
    silverHours: 25,
    discountPct: 10,
    rolloverRule: 'Covers dedicated weekly PR capacity and on-call dependency upgrades without unbounded rollover.',
    includedScopeSummary: 'API integrations, bug triage, test coverage, cloud cost optimization & incremental feature releases.',
    relatedSowSlug: 'laravel-web-app-development',
    faqs: [
      {
        question: 'How do solo software engineers price ongoing support retainers?',
        answer: 'Offer Bronze (SLA monitoring + small PRs), Silver (dedicated weekly sprint capacity), and Gold (embedded senior feature delivery).',
      },
      {
        question: 'Should emergency weekend production fixes cost extra?',
        answer: 'Yes—define normal business-hour SLA windows and list emergency out-of-hours multipliers clearly.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    name: 'AI Automation & Ops Retainer Pricing',
    category: 'Development',
    defaultHourlyRate: 175,
    silverHours: 15,
    discountPct: 10,
    rolloverRule: 'Monthly model/prompt optimization window resets monthly; API token costs sit on client accounts.',
    includedScopeSummary: 'Prompt evals, new n8n/Zapier/webhook automations, RAG index syncs & model upgrade migrations.',
    relatedSowSlug: 'n8n-ai-workflow-automation',
    faqs: [
      {
        question: 'Why do clients buy retainers after an AI automation build?',
        answer: 'API endpoints, model versions, and internal CRM schemas change quarterly—ongoing retainers keep accuracy and error alerts healthy.',
      },
      {
        question: 'Should token usage be bundled into an AI retainer?',
        answer: 'No—connect the client’s own OpenAI/Anthropic/OpenRouter billing key directly so usage spikes never cut your profit.',
      },
    ],
  },
  {
    slug: 'pr-communications',
    name: 'PR & Media Relations Retainer Pricing',
    category: 'Marketing',
    defaultHourlyRate: 160,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: 'Monthly journalist outreach, briefing prep & press release drafting do not roll over.',
    includedScopeSummary: 'Media list outreach, founder thought-leadership pitches, press releases & crisis comms advisory.',
    relatedSowSlug: 'pr-launch-campaign',
    faqs: [
      {
        question: 'Should PR retainers guarantee Tier-1 press placements?',
        answer: 'Never guarantee editorial third-party placements; package concrete monthly outreach angles, pitches, and executive prep.',
      },
      {
        question: 'What minimum term do PR agencies enforce?',
        answer: 'Most PR retainers require a 90-day initial runway since journalist relationship building rarely pays off inside 30 days.',
      },
    ],
  },
  {
    slug: 'email-marketing',
    name: 'Email Marketing & Lifecycle Retainer Pricing',
    category: 'Marketing',
    defaultHourlyRate: 120,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: 'Monthly send calendar and A/B flow split tests reset cleanly at month-end.',
    includedScopeSummary: 'Weekly newsletter campaigns, Klaviyo/HubSpot flow A/B tests, deliverability checks & segmentation.',
    relatedSowSlug: 'hubspot-email-nurture-flows',
    faqs: [
      {
        question: 'How do lifecycle marketers structure email retainers?',
        answer: 'Bronze covers 4 monthly campaigns + deliverability, Silver adds 2 flow optimizations/mo, and Gold adds full SMS + multi-segment testing.',
      },
      {
        question: 'Who pays for Klaviyo/HubSpot ESP subscription seats?',
        answer: 'The client owns their ESP billing account directly for full data continuity.',
      },
    ],
  },
  {
    slug: 'it-support',
    name: 'Managed IT & DevOps Retainer Pricing',
    category: 'Development',
    defaultHourlyRate: 145,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: 'Covers continuous CI/CD, security patching & uptime monitoring; hardware/cloud bills remain client-paid.',
    includedScopeSummary: 'Cloud infrastructure monitoring, GitHub Actions CI/CD, access reviews & incident recovery.',
    relatedSowSlug: 'cloud-devops-cicd-setup',
    faqs: [
      {
        question: 'What makes DevOps & IT retainers profitable?',
        answer: 'Automated monitoring scripts plus crisp SLA response windows let one senior engineer support 4–6 stable client retainers reliably.',
      },
      {
        question: 'What discount fits annual DevOps retainers?',
        answer: 'Keep commitment discounts around 10%–15% max so emergency response capacity always stays well compensated.',
      },
    ],
  },
  {
    slug: 'hr-consulting',
    name: 'HR & People Ops Retainer Pricing',
    category: 'Consulting & Ops',
    defaultHourlyRate: 145,
    silverHours: 15,
    discountPct: 10,
    rolloverRule: 'Monthly people-ops advisory window expires monthly; bulk recruiting fees bill separately.',
    includedScopeSummary: 'Onboarding playbooks, policy handbooks, manager coaching & employee compliance check-ins.',
    relatedSowSlug: 'hr-onboarding-system',
    faqs: [
      {
        question: 'How do HR consultants structure Bronze/Silver/Gold tiers?',
        answer: 'Package policy/compliance advisory in Bronze, active onboarding ops in Silver, and leadership hiring ops in Gold.',
      },
      {
        question: 'Should full-cycle executive recruiting sit inside a monthly HR retainer?',
        answer: 'Price dedicated recruiting placements separately or reserve them for top Gold capacity tiers.',
      },
    ],
  },
  {
    slug: 'revops-crm',
    name: 'RevOps & HubSpot/Salesforce Retainer Pricing',
    category: 'Consulting & Ops',
    defaultHourlyRate: 160,
    silverHours: 20,
    discountPct: 10,
    rolloverRule: 'Bi-weekly CRM workflow sprints expire cleanly at billing close.',
    includedScopeSummary: 'HubSpot/Salesforce pipeline automation, attribution dashboards, lead routing & team training.',
    relatedSowSlug: 'revops-crm-pipeline-overhaul',
    faqs: [
      {
        question: 'Why do B2B sales teams retain RevOps consultants monthly?',
        answer: 'Sales comp changes, new territory rules, and marketing integrations continuously break brittle CRMs without active RevOps oversight.',
      },
      {
        question: 'What hourly benchmark fits HubSpot/Salesforce RevOps retainers?',
        answer: 'Senior RevOps specialists typically anchor monthly retainers around $140–$185/hr across 15–30 monthly hours.',
      },
    ],
  },
  {
    slug: 'legal-ops',
    name: 'Operations & Compliance Retainer Pricing',
    category: 'Consulting & Ops',
    defaultHourlyRate: 175,
    silverHours: 15,
    discountPct: 10,
    rolloverRule: 'Monthly compliance SOP reviews & vendor questionnaire turns reset each billing month.',
    includedScopeSummary: 'Vendor security/privacy questionnaires, GDPR/SOC 2 SOP upkeep, audit prep & process documentation.',
    relatedSowSlug: 'gdpr-privacy-compliance-audit',
    faqs: [
      {
        question: 'How do operations & compliance consultants avoid ad-hoc fire drills?',
        answer: 'Set a firm 24–48 business-hour intake SLA and define monthly security questionnaire caps cleanly by tier.',
      },
      {
        question: 'Can clients upgrade tiers for audit crunch months?',
        answer: 'Yes—publishing transparent Bronze/Silver/Gold pricing lets clients flex up to Gold during quarterly SOC 2 or audit sprints.',
      },
    ],
  },
];
