import { NICHES } from '../data/niches.ts';
import { COMPETITORS } from '../data/competitors.ts';
import { GUIDES } from '../data/guides.ts';
import { VAT_COUNTRIES } from '../data/vatCountries.ts';
import { FREELANCE_ROLES } from '../data/freelanceRoles.ts';
import { LOCALE_HUBS, LOCALIZED_TOOLS } from '../data/locales.ts';
import { FEE_PLATFORMS } from '../data/feePlatforms.ts';
import { CANADA_PROVINCES } from '../data/canadaProvinces.ts';
import { SALARY_CONVERSIONS } from '../data/salaryConversions.ts';
import { INVOICE_TEMPLATES } from '../data/invoiceTemplates.ts';
import { CONTRACT_TEMPLATES } from '../data/contractTemplates.ts';
import { PROPOSAL_TEMPLATES } from '../data/proposalTemplates.ts';
import { FREELANCE_TAX_COUNTRIES } from '../data/freelanceTaxCountries.ts';
import { NDA_TEMPLATES } from '../data/ndaTemplates.ts';
import { RETAINER_PACKAGES } from '../data/retainerPackages.ts';

function escapeXml(value: string): string {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

interface FeedItem {
  title: string;
  link: string;
  description: string;
  category: string;
}

const SITE = 'https://scopeforge.app';
const PUB_DATE = 'Fri, 28 Nov 2026 12:00:00 GMT';

export function GET(): Response {
  const freeTools: FeedItem[] = [
    {
      title: 'Free Scope-Creep Cost Calculator',
      link: `${SITE}/scope-creep-calculator/`,
      description: 'Calculate how many thousands of dollars per year unpaid client favors and extra revision rounds quietly drain from your margin.',
      category: 'Free Tools',
    },
    {
      title: 'Free Freelance Hourly & Day Rate Calculator',
      link: `${SITE}/freelance-rate-calculator/`,
      description: 'Back-calculate your minimum hourly rate, day rate, and 40-hour sprint quote after taxes, expenses, and non-billable time.',
      category: 'Free Tools',
    },
    {
      title: 'Free Scope Change Order Generator',
      link: `${SITE}/change-order-generator/`,
      description: 'Turn mid-project client requests into a signed Change Order addendum in 60 seconds with transparent pricing.',
      category: 'Free Tools',
    },
    {
      title: 'Free Freelance & Agency Invoice Generator',
      link: `${SITE}/invoice-generator/`,
      description: 'Build print-ready invoices with custom line items, tax percentages, and Stripe, Wise, or IBAN payment details—zero signup.',
      category: 'Free Tools',
    },
    {
      title: 'Free Industry Invoice Templates (25 Freelance & Agency Niches)',
      link: `${SITE}/invoice-templates/`,
      description: 'Pre-filled invoice templates for web developers, designers, consultants, writers, photographers & 20 more niches.',
      category: 'Invoice Templates',
    },
    ...INVOICE_TEMPLATES.slice(0, 4).map((t) => ({
      title: `Free ${t.name}`,
      link: `${SITE}/invoice-templates/${t.slug}/`,
      description: t.billingTips,
      category: 'Invoice Templates',
    })),
    {
      title: 'Free Monthly Retainer Pricing Calculator',
      link: `${SITE}/retainer-calculator/`,
      description: 'Compare 3 monthly retainer tiers (Core Support, Growth Partner, Dedicated Embedded) with automatic rollover hour caps.',
      category: 'Free Tools',
    },
    {
      title: 'Monthly Retainer Packages by Niche (25 Industries)',
      link: `${SITE}/retainer-packages/`,
      description: 'Pre-tuned 3-tier Bronze, Silver & Gold monthly retainer packages across SEO, web care, fractional executives & agencies.',
      category: 'Retainer Packages',
    },
    ...RETAINER_PACKAGES.slice(0, 4).map((rp) => ({
      title: rp.name,
      link: `${SITE}/retainer-packages/${rp.slug}/`,
      description: rp.includedScopeSummary,
      category: 'Retainer Packages',
    })),
    {
      title: 'Free Overdue Invoice Late Fee Calculator',
      link: `${SITE}/late-fee-calculator/`,
      description: 'Compute compounding monthly late fees on overdue freelance invoices and launch a 1-click firm payment reminder email.',
      category: 'Free Tools',
    },
    {
      title: 'Free Freelance Contract & Service Agreement Generator',
      link: `${SITE}/contract-generator/`,
      description: 'Generate a plain-English Service Agreement with deposit milestones, revision caps, IP transfer upon full payment, and kill fees.',
      category: 'Free Tools',
    },
    {
      title: 'Free Freelance Contract Templates (15 Industry Agreements)',
      link: `${SITE}/contract-templates/`,
      description: 'Industry-specific service agreements with IP ownership, revision round limits, and kill-fee clauses.',
      category: 'Contract Templates',
    },
    ...CONTRACT_TEMPLATES.slice(0, 4).map((c) => ({
      title: `Free ${c.name}`,
      link: `${SITE}/contract-templates/${c.slug}/`,
      description: c.ipClauseTip,
      category: 'Contract Templates',
    })),
    {
      title: 'Free Mutual & One-Way NDA Generator',
      link: `${SITE}/nda-generator/`,
      description: 'Create clean Mutual or One-Way Non-Disclosure Agreements for client discovery calls in seconds—zero signup.',
      category: 'Free Tools',
    },
    {
      title: 'Free NDA Templates (15 Use Cases — Mutual & One-Way)',
      link: `${SITE}/nda-templates/`,
      description: 'Customizable NDA templates for freelancers, software devs, AI consulting, designers, startups & marketing agencies.',
      category: 'NDA Templates',
    },
    ...NDA_TEMPLATES.slice(0, 4).map((nt) => ({
      title: `Free ${nt.name}`,
      link: `${SITE}/nda-templates/${nt.slug}/`,
      description: nt.clauseTip,
      category: 'NDA Templates',
    })),
    {
      title: 'Free Project Timeline & Milestone Schedule Generator',
      link: `${SITE}/project-timeline-generator/`,
      description: 'Convert delivery phases and business days into visual milestone timelines skipping weekends automatically.',
      category: 'Free Tools',
    },
    {
      title: 'Free Project Profit Margin Calculator',
      link: `${SITE}/project-profit-margin-calculator/`,
      description: 'Calculate net project profit margin %, delivery cost, and effective hourly rate before sending any fixed-fee proposal.',
      category: 'Free Tools',
    },
    {
      title: 'Free Milestone Payment Schedule Calculator',
      link: `${SITE}/milestone-payment-calculator/`,
      description: 'Split any project fee across 50/50, 40/30/30, 30/30/20/20, or 25/25/25/25 billing milestones cleanly.',
      category: 'Free Tools',
    },
    {
      title: 'Free Kickoff Deposit & Kill Fee Calculator',
      link: `${SITE}/deposit-invoice-calculator/`,
      description: 'Model upfront kickoff deposits and early-termination kill-fee payouts before signing freelance contracts.',
      category: 'Free Tools',
    },
    {
      title: 'Free Project Proposal Generator',
      link: `${SITE}/proposal-generator/`,
      description: 'Generate structured B2B client proposals with executive summary, deliverables, timeline, and deposit terms—zero signup.',
      category: 'Free Tools',
    },
    {
      title: 'Free B2B Proposal Templates (20 Freelance & Agency Niches)',
      link: `${SITE}/proposal-templates/`,
      description: 'Pre-filled client proposal templates for web design, Shopify, SEO, mobile apps, AI automation & consulting.',
      category: 'Proposal Templates',
    },
    ...PROPOSAL_TEMPLATES.slice(0, 4).map((p) => ({
      title: `Free ${p.name}`,
      link: `${SITE}/proposal-templates/${p.slug}/`,
      description: p.defaultSummary,
      category: 'Proposal Templates',
    })),
    {
      title: 'Free 2026 Freelance Quarterly Tax Calculator',
      link: `${SITE}/freelance-tax-calculator/`,
      description: 'Estimate self-employment tax, income tax, net take-home pay, and quarterly IRS/estimated tax reserves in seconds.',
      category: 'Free Tools',
    },
    {
      title: 'Global Self-Employed Tax Calculators (15 Countries)',
      link: `${SITE}/freelance-tax/`,
      description: 'Country-specific freelance tax & quarterly reserve calculators across US, UK, Canada, Australia, EU, India, Singapore & UAE.',
      category: 'Freelance Tax',
    },
    ...FREELANCE_TAX_COUNTRIES.slice(0, 4).map((ft) => ({
      title: `${ft.country} Freelance Tax Calculator (${ft.defaultCurrency})`,
      link: `${SITE}/freelance-tax/${ft.slug}/`,
      description: ft.deadlineNote,
      category: 'Freelance Tax',
    })),
    {
      title: 'Free Value-Based Project Pricing Calculator',
      link: `${SITE}/project-pricing-calculator/`,
      description: 'Anchor every fixed-fee proposal with 3 strategic tiers above your hourly floor and ROI multiples.',
      category: 'Free Tools',
    },
    {
      title: 'Free Client Onboarding Checklist Generator',
      link: `${SITE}/client-onboarding-checklist/`,
      description: 'Build customized client kickoff checklists covering deposit clearance, credentials handoff, and approval SLAs.',
      category: 'Free Tools',
    },
    {
      title: 'Free Hourly to Salary & Day Rate Calculator',
      link: `${SITE}/hourly-to-salary-calculator/`,
      description: 'Convert hourly rates across 152 currencies into day rates, monthly/annual gross revenue, and W-2 equivalent salary.',
      category: 'Free Tools',
    },
    {
      title: 'Free VAT / GST & Sales Tax Calculator',
      link: `${SITE}/vat-gst-calculator/`,
      description: 'Add or reverse-extract VAT, GST, and sales tax cleanly across 152 currencies with 1-click country presets.',
      category: 'Free Tools',
    },
    {
      title: 'Free Client Quote & Estimate Generator',
      link: `${SITE}/quote-generator/`,
      description: 'Create itemized project price quotes with discounts, tax/VAT, printable layout, and Markdown export—zero signup.',
      category: 'Free Tools',
    },
    {
      title: 'Free Weekly Timesheet & Overtime Calculator',
      link: `${SITE}/timesheet-calculator/`,
      description: 'Calculate weekly billable hours after unpaid breaks, overtime pay, and export client CSV logs.',
      category: 'Free Tools',
    },
    {
      title: 'US Sales Tax Calculators by State (All 50 States + DC)',
      link: `${SITE}/sales-tax/`,
      description: 'State base & metro combined US sales tax calculators for every state + DC with reverse receipt extraction.',
      category: 'Free Tools',
    },
    {
      title: 'Canada Tax Calculators by Province (All 13 Provinces & Territories)',
      link: `${SITE}/ca-tax/`,
      description: 'Province-specific Canadian GST, HST, QST, and PST forward & reverse tax calculators in CAD.',
      category: 'Free Tools',
    },
    {
      title: 'Stripe, PayPal, Upwork & Freelance Fee Calculators (15 Platforms)',
      link: `${SITE}/fees/`,
      description: 'Forward payout & reverse target-net fee calculators across 15 payment processors and freelance marketplaces.',
      category: 'Free Tools',
    },
    {
      title: 'Hourly & Annual Salary Conversion Tables (25 Rates)',
      link: `${SITE}/salary/`,
      description: 'Convert $15–$200/hr and $50k–$200k annual salaries cleanly with W-2 vs 1099 freelance utilization benchmarks.',
      category: 'Salary Tables',
    },
    ...SALARY_CONVERSIONS.filter((s) => ['25-an-hour', '50-an-hour', '75-an-hour', '100-an-hour', '100k-a-year', '150k-a-year'].includes(s.slug)).map((s) => ({
      title: s.headline,
      link: `${SITE}/salary/${s.slug}/`,
      description: s.metaDescription,
      category: 'Salary Tables',
    })),
    ...FEE_PLATFORMS.slice(0, 6).map((fp) => ({
      title: `${fp.name} Fee Calculator (${fp.headlineRate})`,
      link: `${SITE}/fees/${fp.slug}/`,
      description: `Forward net payout and reverse target-net invoice calculator for ${fp.name}.`,
      category: 'Fee Calculators',
    })),
    ...CANADA_PROVINCES.slice(0, 4).map((cp) => ({
      title: `${cp.name} ${cp.taxSystem} Calculator (${cp.totalRate}%)`,
      link: `${SITE}/ca-tax/${cp.slug}/`,
      description: `${cp.name} (${cp.abbr}) ${cp.taxSystem} forward & reverse tax calculator in CAD.`,
      category: 'Canada Tax Calculators',
    })),
    {
      title: 'Agency Protection Vault (Pushback Scripts & MSA Clauses)',
      link: `${SITE}/vault/`,
      description: 'Copy battle-tested scope pushback scripts, Change Order templates, kill-fee clauses, and overdue invoice reminders.',
      category: 'Free Tools',
    },
  ];

  const guideItems: FeedItem[] = GUIDES.map((g) => ({
    title: g.title,
    link: `${SITE}/guides/${g.slug}/`,
    description: g.summary,
    category: `Guides — ${g.category}`,
  }));

  const competitorItems: FeedItem[] = COMPETITORS.map((c) => ({
    title: `ScopeForge vs ${c.name} (${c.monthlyPriceLabel} vs $24 Once)`,
    link: `${SITE}/vs/${c.slug}/`,
    description: c.metaDescription,
    category: 'Comparisons',
  }));

  const latestNiches: FeedItem[] = NICHES.slice(-40)
    .reverse()
    .map((n) => ({
      title: `${n.name} (${n.typicalBudgetRange})`,
      link: `${SITE}/templates/${n.slug}/`,
      description: n.metaDescription,
      category: `SOW Templates — ${n.category}`,
    }));

  const vatItems: FeedItem[] = VAT_COUNTRIES.slice(0, 15).map((v) => ({
    title: `${v.country} ${v.taxName} Calculator (${v.standardRate}% · ${v.currency})`,
    link: `${SITE}/vat/${v.slug}/`,
    description: `${v.localSearchAlias} — add or remove ${v.standardRate}% tax cleanly in ${v.currency}.`,
    category: 'Country VAT Calculators',
  }));

  const roleItems: FeedItem[] = FREELANCE_ROLES.slice(0, 15).map((r) => ({
    title: `${r.roleName} Hourly & Day Rates ($${r.juniorHourlyUsd}–$${r.principalHourlyUsd}/hr)`,
    link: `${SITE}/rates/${r.slug}/`,
    description: r.pricingTip,
    category: 'Freelance Rate Benchmarks',
  }));

  const localeItems: FeedItem[] = [
    {
      title: 'Free Embeddable Calculator Widgets (152 Currencies)',
      link: `${SITE}/embed/`,
      description: 'Embed zero-signup VAT/GST, Hourly-to-Salary, and Scope-Creep widgets cleanly on your blog or agency site.',
      category: 'Widgets',
    },
    ...LOCALE_HUBS.map((l) => ({
      title: l.title,
      link: `${SITE}/${l.lang}/`,
      description: l.metaDescription,
      category: `Localized Tools — ${l.languageName}`,
    })),
    ...LOCALIZED_TOOLS.slice(0, 10).map((lt) => ({
      title: lt.h1,
      link: `${SITE}/${lt.lang}/${lt.tool}/`,
      description: lt.metaDescription,
      category: `Localized Tools — ${lt.lang.toUpperCase()}`,
    })),
  ];

  const allItems = [...freeTools, ...guideItems, ...competitorItems, ...vatItems, ...roleItems, ...localeItems, ...latestNiches];

  const itemsXml = allItems
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <pubDate>${PUB_DATE}</pubDate>
      <category>${escapeXml(item.category)}</category>
      <description>${escapeXml(item.description)}</description>
    </item>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ScopeForge — Scope of Work Templates, Free Freelance Tools &amp; Margin Guides</title>
    <link>${SITE}/</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Free zero-signup Scope of Work (SOW) templates across ${NICHES.length} niches, 16 interactive pricing/contract/tax/margin tools, ${GUIDES.length} SOW playbooks, and ${COMPETITORS.length} CRM cost comparisons.</description>
    <language>en-us</language>
    <lastBuildDate>${PUB_DATE}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
