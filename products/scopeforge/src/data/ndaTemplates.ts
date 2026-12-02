export interface NdaTemplate {
  slug: string;
  name: string;
  defaultType: 'mutual' | 'one-way';
  defaultTermYears: number;
  defaultPurpose: string;
  defaultLaw: string;
  clauseTip: string;
  pitfallTip: string;
  relatedContractSlug: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const NDA_TEMPLATES: NdaTemplate[] = [
  {
    slug: 'freelancer-client',
    name: 'Freelancer & Client NDA Template',
    defaultType: 'mutual',
    defaultTermYears: 2,
    defaultPurpose: 'evaluating and executing a freelance product, creative, or consulting scope',
    defaultLaw: 'State of Delaware, USA',
    clauseTip: 'Choose a Mutual NDA so both the client’s product roadmap and your proprietary pricing frameworks or studio boilerplates stay protected.',
    pitfallTip: 'Ensure the NDA excludes skills, general know-how, and non-confidential code concepts so you can still serve future non-competing clients.',
    relatedContractSlug: 'web-development',
    faqs: [
      {
        question: 'Should a freelancer ask for a Mutual NDA instead of a One-Way NDA?',
        answer: 'Yes—a Mutual NDA protects both your client’s internal materials and your studio’s discovery frameworks, pricing calculators, and reusable methodology.',
      },
      {
        question: 'How long should a standard freelancer NDA last?',
        answer: 'Two years is market standard for B2B freelance projects; software/roadmap specs rarely stay sensitive beyond 24–36 months.',
      },
    ],
  },
  {
    slug: 'mutual-business',
    name: 'Mutual Non-Disclosure Agreement (MNDA) Template',
    defaultType: 'mutual',
    defaultTermYears: 3,
    defaultPurpose: 'evaluating a potential strategic B2B partnership or vendor engagement',
    defaultLaw: 'State of Delaware, USA',
    clauseTip: 'Keep reciprocal definitions identical for both companies so legal counsel approves the document in one pass without redlines.',
    pitfallTip: 'Confirm public-domain and independently developed information carve-outs remain intact for both signatories.',
    relatedContractSlug: 'consulting-agreement',
    faqs: [
      {
        question: 'When is a Mutual NDA required before sharing proposals?',
        answer: 'Use a Mutual NDA before discovery calls where both parties share pricing structures, customer metrics, architecture diagrams, or revenue benchmarks.',
      },
      {
        question: 'Can both parties sign a Mutual NDA without hiring a lawyer for initial discovery?',
        answer: 'Most small-business B2B discovery calls use a concise plain-English Mutual NDA; always have counsel review high-value M&A or regulated healthcare/defense deals.',
      },
    ],
  },
  {
    slug: 'software-development',
    name: 'Software Development NDA Template',
    defaultType: 'mutual',
    defaultTermYears: 3,
    defaultPurpose: 'scoping and engineering custom application software, APIs, and proprietary source code',
    defaultLaw: 'State of Delaware, USA',
    clauseTip: 'Carve out open-source libraries, MIT utilities, and general algorithmic techniques explicitly from Confidential Information.',
    pitfallTip: 'Never confuse an NDA with an IP assignment clause—your Master Service Agreement must specify code ownership transfers after final invoice settlement.',
    relatedContractSlug: 'software-development',
    faqs: [
      {
        question: 'Does a software NDA protect my existing agency code libraries?',
        answer: 'Only if you define pre-existing boilerplates cleanly—always keep studio frameworks protected alongside client source repositories.',
      },
      {
        question: 'Can you share portfolio screenshots of NDA software projects?',
        answer: 'Unless written permission is added later in your Service Contract, NDA confidentiality bars public UI screenshots or architecture breakdowns.',
      },
    ],
  },
  {
    slug: 'ai-data-consulting',
    name: 'AI & Data Consulting NDA Template',
    defaultType: 'mutual',
    defaultTermYears: 3,
    defaultPurpose: 'auditing proprietary datasets, internal SOPs, and LLM/RAG pipeline architectures',
    defaultLaw: 'State of Delaware, USA',
    clauseTip: 'Specify clearly that client datasets will never be used to train public foundation models or third-party AI providers.',
    pitfallTip: 'Run scoping assessments using the client’s own zero-data-retention API keys (or offline local models) to honor strict enterprise security clauses.',
    relatedContractSlug: 'ai-consulting',
    faqs: [
      {
        question: 'Why do enterprise buyers require strict NDAs for AI consulting?',
        answer: 'Buyers need assurance that internal PDFs, transcripts, and customer datasets used in RAG pipelines are isolated from third-party LLM model training.',
      },
      {
        question: 'Should AI consulting NDAs run 2 or 3 years?',
        answer: 'Three years is common for proprietary business logic and internal workflow data audits.',
      },
    ],
  },
  {
    slug: 'graphic-design',
    name: 'Graphic Design & Branding NDA Template',
    defaultType: 'one-way',
    defaultTermYears: 2,
    defaultPurpose: 'reviewing unreleased brand positioning, packaging prototypes, and campaign visuals',
    defaultLaw: 'State of New York, USA',
    clauseTip: 'Useful when agencies subcontract freelance illustrators, packaging designers, or motion artists under strict pre-launch embargo.',
    pitfallTip: 'Add a portfolio case-study release date trigger (e.g., 30 days after public launch) inside your follow-on design agreement.',
    relatedContractSlug: 'graphic-design',
    faqs: [
      {
        question: 'Can designers show NDA client work in a private portfolio?',
        answer: 'Not without written client sign-off—request public launch portfolio clearance once the rebrand or product ships.',
      },
      {
        question: 'One-way vs mutual NDA for freelance designers?',
        answer: 'One-way works when reviewing only client assets before launch; mutual works better if you pitch unreleased creative methodology.',
      },
    ],
  },
  {
    slug: 'startup-investor-pitch',
    name: 'Startup Pitch & Product Demo NDA Template',
    defaultType: 'one-way',
    defaultTermYears: 2,
    defaultPurpose: 'evaluating early-stage product architecture, unit economics, and customer traction data',
    defaultLaw: 'State of Delaware, USA',
    clauseTip: 'Use cleanly with outside vendors, fractional executives, or acquirer diligence—institutional VCs usually decline NDAs at first pitch.',
    pitfallTip: 'Keep the scope narrowly tied to non-public financial metrics and unlaunched source/design prototypes.',
    relatedContractSlug: 'software-development',
    faqs: [
      {
        question: 'Who should sign a startup NDA?',
        answer: 'Outside contractors, dev agencies, offshore engineers, and strategic M&A buyers should sign NDAs; angel/VC investors generally expect pitch-deck discussions without an NDA.',
      },
      {
        question: 'What term works best for pre-launch startup NDAs?',
        answer: 'A 2-year confidentiality term covers product build through go-to-market launch without scaring off senior advisors.',
      },
    ],
  },
  {
    slug: 'contractor-onboarding',
    name: 'Independent Contractor NDA Template',
    defaultType: 'one-way',
    defaultTermYears: 3,
    defaultPurpose: 'onboarding an independent specialist with access to client systems, staging repos, and CRM records',
    defaultLaw: 'State of Delaware, USA',
    clauseTip: 'Include immediate credential revocation and local file deletion duties upon termination or contract wrap-up.',
    pitfallTip: 'Pair your contractor NDA with an Independent Contractor Agreement clarifying 1099 tax status and deliverable milestones.',
    relatedContractSlug: 'independent-contractor',
    faqs: [
      {
        question: 'Do subcontractors working for an agency need their own NDA?',
        answer: 'Yes—client MSAs almost always require agencies to bind every subcontractor under equivalent confidentiality obligations.',
      },
      {
        question: 'What information counts as confidential for contractors?',
        answer: 'Staging credentials, API keys, CRM contact exports, pricing sheets, and unreleased feature plans.',
      },
    ],
  },
  {
    slug: 'marketing-agency',
    name: 'Marketing Agency Client NDA Template',
    defaultType: 'mutual',
    defaultTermYears: 2,
    defaultPurpose: 'auditing ad accounts, CAC/LTV unit economics, conversion analytics, and growth playbooks',
    defaultLaw: 'State of New York, USA',
    clauseTip: 'A Mutual NDA protects client attribution metrics while shielding your agency’s proprietary creative testing matrices.',
    pitfallTip: 'Clarify anonymized performance benchmarks (e.g., "+42% ROAS") can be cited without naming the brand if agreed.',
    relatedContractSlug: 'marketing-agency',
    faqs: [
      {
        question: 'Why do ad agencies sign a Mutual NDA during account audits?',
        answer: 'Clients share sensitive ad spend and CRM revenue figures, while agencies share audit frameworks and campaign playbooks.',
      },
      {
        question: 'How fast can you prepare a marketing NDA before an ad account audit?',
        answer: 'Under 60 seconds—enter both entity names above and print or share cleanly before receiving Manager access.',
      },
    ],
  },
  {
    slug: 'video-production',
    name: 'Video Production & Post-Production NDA Template',
    defaultType: 'one-way',
    defaultTermYears: 2,
    defaultPurpose: 'editing unreleased product reveal footage, founder interviews, and pre-launch ad campaigns',
    defaultLaw: 'State of California, USA',
    clauseTip: 'Ensure editors store raw proxy files on encrypted local drives and disable public sharing on review links.',
    pitfallTip: 'Include archival purge timelines (e.g., deleting client raw footage 60 days post-delivery unless retained).',
    relatedContractSlug: 'video-production',
    faqs: [
      {
        question: 'Why do video editors sign NDAs for launch films?',
        answer: 'Pre-launch hardware, SaaS UI captures, and executive announcements often leak months before public release if raw footage isn’t embargoed.',
      },
      {
        question: 'Does an NDA stop a video editor from using finished public ads in a reel?',
        answer: 'Once an ad campaign launches publicly, ask for written clearance in your production agreement to feature the public clip in your demo reel.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile App Development NDA Template',
    defaultType: 'mutual',
    defaultTermYears: 3,
    defaultPurpose: 'scoping an iOS/Android application architecture, backend APIs, and TestFlight prototypes',
    defaultLaw: 'State of Delaware, USA',
    clauseTip: 'Cover Figma prototypes, App Store Connect API tokens, and user-testing transcripts under covered Confidential Information.',
    pitfallTip: 'Keep third-party SDKs and Flutter/React Native boilerplate modules explicitly exempt as studio tooling.',
    relatedContractSlug: 'software-development',
    faqs: [
      {
        question: 'What term fits mobile app development NDAs?',
        answer: 'Two to three years safely spans discovery, TestFlight beta testing, and post-launch v1.1 iterations.',
      },
      {
        question: 'Should we sign the NDA before estimating app hours?',
        answer: 'Yes—if the founder requires detailed API or screen-flow sharing to produce an accurate fixed-fee SOW, sign a Mutual NDA first.',
      },
    ],
  },
  {
    slug: 'website-redesign',
    name: 'Website Redesign & SEO Migration NDA Template',
    defaultType: 'mutual',
    defaultTermYears: 2,
    defaultPurpose: 'auditing analytics traffic, conversion funnels, and unreleased brand messaging for a website redesign',
    defaultLaw: 'State of Texas, USA',
    clauseTip: 'Covers GA4 revenue funnels, Search Console exports, CRM form leads, and unpublished brand guidelines.',
    pitfallTip: 'Verify staging subdomains are password-protected or `noindex` so Google never indexes pre-launch redesign pages.',
    relatedContractSlug: 'web-development',
    faqs: [
      {
        question: 'Do web redesign audits require an NDA?',
        answer: 'When buyers share Google Analytics revenue, checkout conversion rates, or unannounced rebrands, a quick 2-year Mutual NDA speeds up access approvals.',
      },
      {
        question: 'What happens after the website redesign NDA is signed?',
        answer: 'Immediately attach a priced Scope of Work + Service Contract defining exact page count, redirect mapping, and milestone deposits.',
      },
    ],
  },
  {
    slug: 'saas-partnership',
    name: 'SaaS API & Integration Partnership NDA Template',
    defaultType: 'mutual',
    defaultTermYears: 3,
    defaultPurpose: 'exploring a joint SaaS API integration, co-marketing bundle, or technical OEM partnership',
    defaultLaw: 'State of Delaware, USA',
    clauseTip: 'Standardize 3-year confidentiality across both engineering and commercial teams.',
    pitfallTip: 'Confirm neither party faces an exclusivity trap—evaluating an integration shouldn’t block competing integrations.',
    relatedContractSlug: 'software-development',
    faqs: [
      {
        question: 'Why use a Mutual NDA for SaaS API partnerships?',
        answer: 'Both product teams exchange private API docs, customer overlap counts, and co-sell pricing models.',
      },
      {
        question: 'What governing law is most neutral for US SaaS partnerships?',
        answer: 'State of Delaware is the most widely accepted neutral commercial jurisdiction across US technology startups.',
      },
    ],
  },
  {
    slug: 'ecommerce-vendor',
    name: 'Ecommerce & Shopify Store NDA Template',
    defaultType: 'one-way',
    defaultTermYears: 2,
    defaultPurpose: 'accessing merchant SKU margins, supplier costs, Klaviyo customer lists, and storefront checkout code',
    defaultLaw: 'State of New York, USA',
    clauseTip: 'Protect supplier cost sheets and VIP customer CRM exports cleanly under strict collaborator secrecy.',
    pitfallTip: 'Use minimal Shopify Collaborator permissions instead of full store-owner logins whenever possible.',
    relatedContractSlug: 'web-development',
    faqs: [
      {
        question: 'Why do Shopify Plus merchants ask for an NDA before granting Collaborator access?',
        answer: 'Collaborator accounts expose wholesale COGS margins, vendor pricing, and high-LTV customer lists.',
      },
      {
        question: 'Can agencies still use custom CRO frameworks across multiple stores?',
        answer: 'Yes—general CRO hypotheses and UI layout patterns remain studio expertise, while client SKU numbers stay confidential.',
      },
    ],
  },
  {
    slug: 'executive-advisory',
    name: 'Fractional CFO / Executive Advisory NDA Template',
    defaultType: 'one-way',
    defaultTermYears: 5,
    defaultPurpose: 'reviewing cap tables, board financials, payroll records, and M&A readiness data',
    defaultLaw: 'State of Delaware, USA',
    clauseTip: 'Fractional CFO/CTO advisors handling cap tables, payroll, and investor data rooms often use 3–5 year terms.',
    pitfallTip: 'Exclude publicly filed SEC/corporate registry documents and keep professional liability capped cleanly in the consulting MSA.',
    relatedContractSlug: 'fractional-executive',
    faqs: [
      {
        question: 'Why do Fractional CFOs use longer 3–5 year confidentiality terms?',
        answer: 'Board decks, salary tables, banking covenants, and fundraising term sheets carry higher long-tail sensitivity than marketing copy.',
      },
      {
        question: 'What should follow an executive NDA?',
        answer: 'A concise Fractional Executive Retainer Contract clarifying advisory boundaries, monthly fee, and 30-day notice.',
      },
    ],
  },
  {
    slug: 'non-compete-confidentiality',
    name: 'Simple Confidentiality & Non-Disclosure Agreement Template',
    defaultType: 'mutual',
    defaultTermYears: 2,
    defaultPurpose: 'sharing proprietary business workflows, pricing strategies, and client lists during project evaluation',
    defaultLaw: 'State of California, USA',
    clauseTip: 'Keep discovery NDAs strictly focused on confidentiality rather than broad non-compete clauses (many jurisdictions ban non-competes for contractors).',
    pitfallTip: 'Consult qualified employment/commercial counsel before adding non-solicitation or non-compete language.',
    relatedContractSlug: 'consulting-agreement',
    faqs: [
      {
        question: 'Is an NDA the same as a non-compete agreement?',
        answer: 'No—an NDA stops unauthorized disclosure of private information, whereas a non-compete restricts who you can work for (and is often unenforceable or illegal for 1099 freelancers).',
      },
      {
        question: 'Can I edit Party A, Party B, and Jurisdiction live?',
        answer: 'Yes—change any field on the left and download or copy Markdown immediately with zero signup.',
      },
    ],
  },
];
