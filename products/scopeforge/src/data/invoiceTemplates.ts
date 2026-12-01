export interface InvoiceTemplateItem {
  title: string;
  hours: number;
  rate: number;
}

export interface InvoiceTemplate {
  slug: string;
  name: string;
  category: 'Development' | 'Design' | 'Marketing' | 'Media' | 'Consulting & Ops';
  projectTitle: string;
  defaultCurrency: string;
  defaultDueDays: number;
  defaultTaxPct: number;
  defaultItems: InvoiceTemplateItem[];
  billingTips: string;
  paymentTermsTip: string;
  relatedSowSlug: string;
  faqs: Array<{ question: string; answer: string }>;
}

interface InvoiceSeed {
  slug: string;
  name: string;
  category: 'Development' | 'Design' | 'Marketing' | 'Media' | 'Consulting & Ops';
  projectTitle: string;
  defaultDueDays: number;
  defaultItems: InvoiceTemplateItem[];
  billingTips: string;
  paymentTermsTip: string;
  relatedSowSlug: string;
}

const SEEDS: InvoiceSeed[] = [
  {
    slug: 'web-developer',
    name: 'Web Developer Invoice Template',
    category: 'Development',
    projectTitle: 'Custom Website Build & Production Launch',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Frontend Component Architecture & Responsive Templates', hours: 20, rate: 110 },
      { title: 'CMS Schema Setup, Forms & Payment Integrations', hours: 10, rate: 110 },
      { title: 'Core Web Vitals QA & Production Deployment', hours: 4, rate: 110 },
    ],
    billingTips: 'Split custom web builds into a 50% kickoff deposit and 50% staging sign-off milestone so hosting handoff happens immediately after final settlement.',
    paymentTermsTip: 'State clearly on every web dev invoice that production repo transfer and DNS cutover follow final invoice clearance.',
    relatedSowSlug: 'freelance-web-developer',
  },
  {
    slug: 'graphic-design',
    name: 'Graphic Design Invoice Template',
    category: 'Design',
    projectTitle: 'Visual Brand Identity & Print Collateral Package',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Logo Concepts & Typography Exploration (2 Directions)', hours: 12, rate: 95 },
      { title: 'Brand Style Guide, Color Palette & Print Assets', hours: 8, rate: 95 },
      { title: 'Final Vector Source Export (SVG, EPS, PDF)', hours: 3, rate: 95 },
    ],
    billingTips: 'Itemize concept rounds, final print production prep, and stock font/image licensing separately to protect creative margins.',
    paymentTermsTip: 'Specify that high-resolution vector source files and commercial copyright transfer trigger only upon payment in full.',
    relatedSowSlug: 'brand-identity-design',
  },
  {
    slug: 'consulting',
    name: 'Consultant Invoice Template',
    category: 'Consulting & Ops',
    projectTitle: 'Operational Strategy & Advisory Retainer',
    defaultDueDays: 15,
    defaultItems: [
      { title: 'Executive Discovery Workshops & Stakeholder Interviews', hours: 6, rate: 200 },
      { title: 'Operational Audit & Strategic Roadmap Deliverable', hours: 10, rate: 200 },
      { title: 'Leadership Readout & Implementation Handoff', hours: 3, rate: 200 },
    ],
    billingTips: 'Anchor consulting invoices on milestone deliverables or monthly advisory blocks rather than raw call minutes whenever possible.',
    paymentTermsTip: 'Require Net-15 ACH/wire instructions and include the client AP PO number directly below the invoice header.',
    relatedSowSlug: 'agency-margin-profit-audit',
  },
  {
    slug: 'freelance-writer',
    name: 'Freelance Writer Invoice Template',
    category: 'Marketing',
    projectTitle: 'Long-Form B2B Editorial & Case Study Package',
    defaultDueDays: 14,
    defaultItems: [
      { title: '4x SEO Long-Form Pillar Articles (2,000 words each)', hours: 4, rate: 450 },
      { title: 'SME Interview & Customer Case Study Draft', hours: 1, rate: 650 },
      { title: 'Editorial Revisions Round & Final Formatting', hours: 2, rate: 100 },
    ],
    billingTips: 'Bill per-article or per-package unit pricing (Hours/Qty = articles) so efficiency rewards your income instead of cutting it.',
    paymentTermsTip: 'Clarify two included editorial revision rounds and note Net-14 payment regardless of internal client publication delays.',
    relatedSowSlug: 'b2b-linkedin-ghostwriting',
  },
  {
    slug: 'photography',
    name: 'Photography Invoice Template',
    category: 'Media',
    projectTitle: 'Commercial Brand & Product Photography Shoot',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Full-Day On-Location Photography Shoot (8 hrs)', hours: 1, rate: 1600 },
      { title: 'Color Grading, Retouching & 30 Final Hi-Res Stills', hours: 6, rate: 95 },
      { title: 'Commercial Web & Paid Social Usage License (2 Years)', hours: 1, rate: 550 },
    ],
    billingTips: 'Always break out day rate, studio/equipment rentals, retouching hours, and commercial usage licensing cleanly as separate lines.',
    paymentTermsTip: 'Take 50% studio booking deposit upfront and deliver watermark-free final hi-res stills once the balance settles.',
    relatedSowSlug: 'product-photography-shoot',
  },
  {
    slug: 'video-editing',
    name: 'Video Editor Invoice Template',
    category: 'Media',
    projectTitle: 'Short-Form & Launch Video Post-Production',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'A-Roll Assembly, B-Roll Pacing & Motion Titles (4x Reels)', hours: 4, rate: 325 },
      { title: 'Audio Mastering, Color Grade & Subtitles Package', hours: 5, rate: 90 },
      { title: '4K & Vertical 9:16 Master Exports', hours: 2, rate: 90 },
    ],
    billingTips: 'List deliverable count (e.g., 4 reels + 1 hero cut) and aspect ratios explicitly so extra platform formats become clean add-ons.',
    paymentTermsTip: 'Send watermarked frame.io/Loom review previews during edits; release clean 4K master files upon invoice payment.',
    relatedSowSlug: 'video-editing-retainer',
  },
  {
    slug: 'seo-agency',
    name: 'SEO Agency Invoice Template',
    category: 'Marketing',
    projectTitle: 'Monthly Technical SEO & Organic Growth Retainer',
    defaultDueDays: 7,
    defaultItems: [
      { title: 'Technical Crawl Audit, Schema Markup & Core Web Vitals', hours: 8, rate: 135 },
      { title: 'On-Page Optimization & Content Briefs (8 Target Pages)', hours: 10, rate: 135 },
      { title: 'Monthly Search Console & Conversion KPI Report', hours: 3, rate: 135 },
    ],
    billingTips: 'Bill SEO retainers in advance on the 1st of each month with clearly scoped deliverables rather than vague "hours banked."',
    paymentTermsTip: 'Use Net-7 or Auto-ACH billing on recurring retainers so editorial and outreach sprints never stall mid-month.',
    relatedSowSlug: 'seo-monthly-retainer',
  },
  {
    slug: 'social-media-manager',
    name: 'Social Media Manager Invoice Template',
    category: 'Marketing',
    projectTitle: 'Monthly Social Content Calendar & Community Retainer',
    defaultDueDays: 7,
    defaultItems: [
      { title: 'Content Calendar Strategy & 16 Branded Posts', hours: 14, rate: 85 },
      { title: 'Short-Form Video Scheduling & Caption Copywriting', hours: 6, rate: 85 },
      { title: 'Community Engagement & Monthly Analytics Recap', hours: 5, rate: 85 },
    ],
    billingTips: 'Separate paid ad spend budgets completely from your management fee line items so clients never confuse pass-through spend with profit.',
    paymentTermsTip: 'Invoice monthly in advance (1st of month, Net-7) alongside an approved 30-day content calendar.',
    relatedSowSlug: 'social-media-brand-kit',
  },
  {
    slug: 'software-engineer',
    name: 'Software Engineer Invoice Template',
    category: 'Development',
    projectTitle: 'Full-Stack SaaS Feature Sprint & API Engineering',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Backend API Endpoints, Database Schema & Auth Logic', hours: 24, rate: 145 },
      { title: 'TypeScript Frontend UI & Unit Test Coverage', hours: 16, rate: 145 },
      { title: 'CI/CD Pipeline Review & Staging Deployment', hours: 4, rate: 145 },
    ],
    billingTips: 'Pair sprint/bi-weekly invoices with a brief bullet summary of merged PRs or sprint stories to eliminate AP approval delays.',
    paymentTermsTip: 'Include W-9/W-8BEN availability note and direct Wise/ACH coordinates for zero-fee corporate disbursements.',
    relatedSowSlug: 'nextjs-saas-mvp',
  },
  {
    slug: 'ux-ui-designer',
    name: 'UX/UI Designer Invoice Template',
    category: 'Design',
    projectTitle: 'SaaS Product UX Research & Figma UI Design System',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'User Flow Wireframes & Core Screen Prototypes (12 Views)', hours: 18, rate: 120 },
      { title: 'Reusable Figma Auto-Layout Components & Design Tokens', hours: 12, rate: 120 },
      { title: 'Developer Handoff Specs & Edge-State Screens', hours: 4, rate: 120 },
    ],
    billingTips: 'Keep design exploration and responsive desktop/mobile breakpoints cleanly itemized to prevent late-stage screen bloat.',
    paymentTermsTip: 'Bill 50% upon Figma kickoff and 50% before unlocking edit/export permissions on the master Figma library.',
    relatedSowSlug: 'ui-ux-product-design',
  },
  {
    slug: 'marketing-agency',
    name: 'Marketing Agency Invoice Template',
    category: 'Marketing',
    projectTitle: 'Growth Marketing Retainer & Paid Acquisition Sprint',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Paid Search & Meta Ad Campaign Management', hours: 15, rate: 150 },
      { title: 'Conversion Landing Page Copy & Creative Variants', hours: 10, rate: 150 },
      { title: 'Attribution Tracking, UTM Hygiene & Executive Report', hours: 4, rate: 150 },
    ],
    billingTips: 'Keep ad platform media charges on the client’s own credit card so your agency invoice cleanly reflects pure service revenue.',
    paymentTermsTip: 'Attach a summary KPI snapshot with each monthly invoice to reinforce ROI directly to the client CFO.',
    relatedSowSlug: 'paid-ads-management',
  },
  {
    slug: 'copywriting',
    name: 'Copywriter Invoice Template',
    category: 'Marketing',
    projectTitle: 'High-Converting Website & Launch Email Copy',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Customer Voice Research & Messaging Hierarchy Doc', hours: 6, rate: 125 },
      { title: 'Homepage + 4 Core Product Pages Wireframe Copy', hours: 14, rate: 125 },
      { title: '5-Part Onboarding & Launch Email Sequence', hours: 6, rate: 125 },
    ],
    billingTips: 'Price conversion copywriting per project asset (homepage, sales page, email sequence) rather than per word.',
    paymentTermsTip: 'Clarify that conversion copy rights transfer upon final payment and exclude post-launch A/B rewrites unless scoped.',
    relatedSowSlug: 'copywriting-landing-page',
  },
  {
    slug: 'bookkeeping',
    name: 'Bookkeeping Invoice Template',
    category: 'Consulting & Ops',
    projectTitle: 'Monthly Bookkeeping Close & Reconciliation',
    defaultDueDays: 7,
    defaultItems: [
      { title: 'Monthly Bank, Stripe & Credit Card Reconciliation', hours: 6, rate: 95 },
      { title: 'Accounts Payable/Receivable Categorization & Close', hours: 4, rate: 95 },
      { title: 'Monthly P&L, Balance Sheet & Cash Flow Packet', hours: 2, rate: 95 },
    ],
    billingTips: 'Tier monthly bookkeeping packages by monthly transaction volume and entity count so scaling clients adjust automatically.',
    paymentTermsTip: 'Bill monthly via recurring ACH authorization on the 1st before closing the prior month’s books.',
    relatedSowSlug: 'bookkeeping-monthly-retainer',
  },
  {
    slug: 'virtual-assistant',
    name: 'Virtual Assistant Invoice Template',
    category: 'Consulting & Ops',
    projectTitle: 'Executive Inbox, Calendar & Operations Support',
    defaultDueDays: 7,
    defaultItems: [
      { title: 'Executive Calendar, Travel & Inbox Triage (20 hrs)', hours: 20, rate: 55 },
      { title: 'CRM Data Hygiene & Client Onboarding Follow-Ups', hours: 8, rate: 55 },
      { title: 'Weekly SOP Updates & Team Coordination Notes', hours: 4, rate: 55 },
    ],
    billingTips: 'Use a weekly or monthly retainer cap with a strict 0-rollover policy for unused administrative hours.',
    paymentTermsTip: 'Invoice bi-weekly or on the 1st for pre-purchased monthly hour blocks with 7-day settlement.',
    relatedSowSlug: 'virtual-executive-assistant',
  },
  {
    slug: 'shopify-developer',
    name: 'Shopify Developer Invoice Template',
    category: 'Development',
    projectTitle: 'Shopify Online Store 2.0 Theme & Conversion Build',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Custom Liquid Sections, PDP & Cart Drawer Customization', hours: 22, rate: 125 },
      { title: 'App Stack Setup (Reviews, Klaviyo, Subscriptions)', hours: 8, rate: 125 },
      { title: 'Checkout QA, Speed Audit & Live Store Cutover', hours: 5, rate: 125 },
    ],
    billingTips: 'Keep third-party Shopify app subscription costs on the merchant’s billing profile rather than passing them through your invoice.',
    paymentTermsTip: 'Require 50% deposit prior to Collaborator theme access and 50% on password-protected staging approval.',
    relatedSowSlug: 'shopify-store-setup',
  },
  {
    slug: 'webflow-developer',
    name: 'Webflow Developer Invoice Template',
    category: 'Development',
    projectTitle: 'Figma-to-Webflow Marketing Site & CMS Build',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Client-First Class Architecture & Responsive Webflow Build', hours: 24, rate: 115 },
      { title: 'Webflow CMS Collections, SEO Meta & Redirect Map', hours: 8, rate: 115 },
      { title: 'Lottie Interactions, Form Routing & Editor Training', hours: 4, rate: 115 },
    ],
    billingTips: 'Build in your agency Workspace and trigger Webflow Site Transfer immediately after final invoice settlement.',
    paymentTermsTip: 'State clearly that Webflow hosting plan fees remain billed directly to the client Workspace after transfer.',
    relatedSowSlug: 'webflow-website-build',
  },
  {
    slug: 'mobile-app-developer',
    name: 'Mobile App Developer Invoice Template',
    category: 'Development',
    projectTitle: 'iOS & Android React Native MVP Sprint',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Cross-Platform Navigation, State & Auth Screens', hours: 30, rate: 135 },
      { title: 'REST/Supabase API Sync & Push Notifications', hours: 14, rate: 135 },
      { title: 'TestFlight & Play Console Internal Release Build', hours: 6, rate: 135 },
    ],
    billingTips: 'Break mobile builds into 3 clear milestones (40% Kickoff, 30% TestFlight Beta, 30% App Store Release Submission).',
    paymentTermsTip: 'Verify Apple Developer & Google Play fees sit on the client’s own developer organization account.',
    relatedSowSlug: 'mobile-app-mvp',
  },
  {
    slug: 'ai-consultant',
    name: 'AI Consultant Invoice Template',
    category: 'Development',
    projectTitle: 'AI Workflow Automation & RAG Agent Deployment',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Internal Workflow Audit & Prompt Evaluation Harness', hours: 10, rate: 185 },
      { title: 'LLM API Pipeline, Vector Retrieval & Guardrails Build', hours: 16, rate: 185 },
      { title: 'Team Playbook, Cost Caps & Monitoring Handover', hours: 4, rate: 185 },
    ],
    billingTips: 'Separate one-time engineering build fees from optional monthly prompt-tuning & model monitoring retainers.',
    paymentTermsTip: 'Have the client connect their own OpenAI/Anthropic/OpenRouter billing keys so token spend never sits on your card.',
    relatedSowSlug: 'ai-automation-agency',
  },
  {
    slug: 'fractional-cfo',
    name: 'Fractional CFO Invoice Template',
    category: 'Consulting & Ops',
    projectTitle: 'Monthly Fractional CFO & Cash Forecast Advisory',
    defaultDueDays: 7,
    defaultItems: [
      { title: 'Rolling 13-Week Cash Flow & Runway Model Maintenance', hours: 8, rate: 250 },
      { title: 'Monthly Board Deck Financials & Variance Review', hours: 6, rate: 250 },
      { title: 'Executive Finance Calls & Scenario Planning', hours: 4, rate: 250 },
    ],
    billingTips: 'Frame invoices around strategic finance governance rather than hourly bookkeeping execution.',
    paymentTermsTip: 'Bill monthly in advance via ACH debit on the 1st to align directly with client payroll/close cycles.',
    relatedSowSlug: 'fractional-cfo-advisory',
  },
  {
    slug: 'brand-strategy',
    name: 'Brand Strategist Invoice Template',
    category: 'Design',
    projectTitle: 'Brand Positioning, Naming & Messaging Playbook',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Competitor Audit & Customer Positioning Interviews', hours: 12, rate: 150 },
      { title: 'Core Value Proposition, Tone of Voice & Naming Shortlist', hours: 14, rate: 150 },
      { title: 'Executive Brand Strategy Deck & Rollout Brief', hours: 4, rate: 150 },
    ],
    billingTips: 'Invoice 50% at kickoff and 50% prior to final strategy deck presentation.',
    paymentTermsTip: 'Note explicitly that trademark legal clearance rests with the client’s IP counsel prior to domain/brand launch.',
    relatedSowSlug: 'brand-naming-messaging-guide',
  },
  {
    slug: 'podcast-production',
    name: 'Podcast Producer Invoice Template',
    category: 'Media',
    projectTitle: 'Monthly B2B Podcast Editing & Show Notes Package',
    defaultDueDays: 7,
    defaultItems: [
      { title: '4x Full Episode Audio/Video Editing & Loudness Mastering', hours: 4, rate: 275 },
      { title: 'Show Notes, Timestamps & SEO Episode Summaries', hours: 4, rate: 75 },
      { title: '8x Vertical Social Video Clips with Captions', hours: 4, rate: 110 },
    ],
    billingTips: 'Bundle episodes per month (e.g., 4-episode monthly tier) so predictable production capacity stays covered.',
    paymentTermsTip: 'Invoice monthly in advance on the 1st and clarify a 48–72 hour turnaround SLA per raw recording upload.',
    relatedSowSlug: 'podcast-production-retainer',
  },
  {
    slug: 'cybersecurity-audit',
    name: 'Cybersecurity Consultant Invoice Template',
    category: 'Consulting & Ops',
    projectTitle: 'Web App Penetration Test & Compliance Gap Audit',
    defaultDueDays: 15,
    defaultItems: [
      { title: 'External & Authenticated Web App Penetration Testing', hours: 20, rate: 195 },
      { title: 'Executive Vulnerability Report & Remediation Steps', hours: 8, rate: 195 },
      { title: '1x Post-Fix Re-Test & Attestation Letter', hours: 4, rate: 195 },
    ],
    billingTips: 'Include one post-remediation verification pass in the package price so enterprise SOC2 procurement signs faster.',
    paymentTermsTip: 'Require signed Rules of Engagement authorization and 50% deposit prior to active security scanning.',
    relatedSowSlug: 'cybersecurity-pentest-scope',
  },
  {
    slug: 'interior-design',
    name: 'Interior Designer Invoice Template',
    category: 'Design',
    projectTitle: 'Commercial & Residential Interior Design Concept Phase',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Space Planning, Floor Layouts & Mood Boards', hours: 16, rate: 135 },
      { title: 'FF&E Sourcing Schedule & Finish Specifications', hours: 12, rate: 135 },
      { title: 'Vendor Coordination & Site Walkthroughs', hours: 6, rate: 135 },
    ],
    billingTips: 'Keep design/procurement fees strictly separate from client-funded furniture/contractor purchase orders.',
    paymentTermsTip: 'State clearly that vendor deposits and trade orders are placed only after cleared client funds arrive.',
    relatedSowSlug: 'architectural-interior-photography',
  },
  {
    slug: 'architecture',
    name: 'Architect & Drafting Invoice Template',
    category: 'Design',
    projectTitle: 'Schematic Design & CAD Permit Drawing Set',
    defaultDueDays: 15,
    defaultItems: [
      { title: 'Site Measure, As-Built Drawings & Code Review', hours: 14, rate: 155 },
      { title: 'Schematic Floor Plans, Elevations & 3D Massing', hours: 22, rate: 155 },
      { title: 'Municipal Submittal Coordination & Revisions', hours: 6, rate: 155 },
    ],
    billingTips: 'Map invoice lines directly to AIA/RIBA project stages (Schematic, Design Development, Construction Docs).',
    paymentTermsTip: 'Exclude municipal permit filing fees and third-party structural engineering stamps unless itemized as reimbursables.',
    relatedSowSlug: 'architectural-interior-photography',
  },
  {
    slug: 'independent-contractor',
    name: 'Independent Contractor 1099 Invoice Template',
    category: 'Consulting & Ops',
    projectTitle: 'Independent Contractor Monthly Services Statement',
    defaultDueDays: 14,
    defaultItems: [
      { title: 'Dedicated Specialist Delivery (Bi-Weekly / Monthly Sprint)', hours: 40, rate: 95 },
      { title: 'Documentation, Asynchronous Updates & Handover', hours: 4, rate: 95 },
    ],
    billingTips: 'List specific deliverables completed alongside dates of service to satisfy enterprise audit and 1099 compliance checks cleanly.',
    paymentTermsTip: 'Include entity name/EIN/VAT ID and direct ACH/Wise banking details for uninterrupted B2B contractor payouts.',
    relatedSowSlug: 'freelance-web-developer',
  },
];

export const INVOICE_TEMPLATES: InvoiceTemplate[] = SEEDS.map((s) => {
  const sampleTotal = s.defaultItems.reduce((sum, item) => sum + item.hours * item.rate, 0);
  return {
    slug: s.slug,
    name: s.name,
    category: s.category,
    projectTitle: s.projectTitle,
    defaultCurrency: 'USD',
    defaultDueDays: s.defaultDueDays,
    defaultTaxPct: 0,
    defaultItems: s.defaultItems,
    billingTips: s.billingTips,
    paymentTermsTip: s.paymentTermsTip,
    relatedSowSlug: s.relatedSowSlug,
    faqs: [
      {
        question: `What should a ${s.name.replace(' Invoice Template', '')} invoice include?`,
        answer: `Include a unique invoice number (e.g., INV-2026-001), issue and Net-${s.defaultDueDays} due dates, itemized scope lines (pre-loaded here totaling $${sampleTotal.toLocaleString('en-US')}), tax/VAT line if applicable, and direct ACH/Stripe/Wise payment instructions.`,
      },
      {
        question: `Can I export this ${s.name.replace(' Invoice Template', '')} template without creating an account?`,
        answer: `Yes—customize every field above locally in your browser, print clean PDFs free with zero signup, or unlock ScopeForge Pro ($24 once) for unbranded PDFs, Word (.doc) export, and the Offline Desktop App.`,
      },
    ],
  };
});
