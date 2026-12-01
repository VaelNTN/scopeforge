export interface CanadaProvinceTax {
  slug: string;
  name: string;
  abbr: string;
  taxSystem: 'HST' | 'GST + PST' | 'GST + QST' | 'GST Only';
  totalRate: number;
  presets: Array<{ label: string; rate: number; currency: 'CAD' }>;
  serviceTaxNote: string;
  registrationNote: string;
  faqs: Array<{ question: string; answer: string }>;
}

interface ProvinceSeed {
  slug: string;
  name: string;
  abbr: string;
  taxSystem: 'HST' | 'GST + PST' | 'GST + QST' | 'GST Only';
  totalRate: number;
  presets: Array<{ label: string; rate: number }>;
  serviceTaxNote: string;
  registrationNote: string;
}

const PROVINCE_SEEDS: ProvinceSeed[] = [
  {
    slug: 'alberta',
    name: 'Alberta',
    abbr: 'AB',
    taxSystem: 'GST Only',
    totalRate: 5,
    presets: [
      { label: 'Alberta Federal GST 5%', rate: 5 },
      { label: 'No Provincial Sales Tax 0%', rate: 0 },
    ],
    serviceTaxNote: 'Alberta has 0% provincial sales tax—freelancers and agencies registered for GST charge only 5% federal GST to Alberta clients (and place-of-supply HST/GST rates for out-of-province Canadian clients).',
    registrationNote: 'GST/HST registration becomes mandatory once worldwide taxable revenues exceed $30,000 CAD over four consecutive calendar quarters.',
  },
  {
    slug: 'british-columbia',
    name: 'British Columbia',
    abbr: 'BC',
    taxSystem: 'GST + PST',
    totalRate: 12,
    presets: [
      { label: 'BC Combined GST+PST 12%', rate: 12 },
      { label: 'Federal GST Only 5%', rate: 5 },
      { label: 'BC PST Only 7%', rate: 7 },
    ],
    serviceTaxNote: 'Most pure B2B consulting and custom design services in BC attract 5% GST only, while software licenses, SaaS, and tangible goods attract both 5% GST and 7% BC PST (12%).',
    registrationNote: 'In British Columbia, GST (CRA) and BC PST (BC Ministry of Finance) are filed on separate returns with separate registration numbers.',
  },
  {
    slug: 'manitoba',
    name: 'Manitoba',
    abbr: 'MB',
    taxSystem: 'GST + PST',
    totalRate: 12,
    presets: [
      { label: 'Manitoba GST+RST 12%', rate: 12 },
      { label: 'Federal GST Only 5%', rate: 5 },
      { label: 'Manitoba RST Only 7%', rate: 7 },
    ],
    serviceTaxNote: 'Manitoba applies 5% federal GST plus 7% Retail Sales Tax (RST) on taxable goods and specified software/services (12% combined), while many consulting services owe 5% GST only.',
    registrationNote: 'Manitoba RST is administered separately from CRA federal GST and applies to taxable sales into Manitoba.',
  },
  {
    slug: 'new-brunswick',
    name: 'New Brunswick',
    abbr: 'NB',
    taxSystem: 'HST',
    totalRate: 15,
    presets: [
      { label: 'New Brunswick HST 15%', rate: 15 },
      { label: 'Federal GST Portion 5%', rate: 5 },
      { label: 'Zero-Rated Export 0%', rate: 0 },
    ],
    serviceTaxNote: 'New Brunswick operates under the unified 15% Harmonized Sales Tax (5% federal + 10% provincial), applying to consulting, software, design retainers, and digital goods.',
    registrationNote: 'Registered suppliers bill 15% HST on a single line item (showing their CRA Business Number RT0001) and zero-rate (0%) eligible non-Canadian export invoices.',
  },
  {
    slug: 'newfoundland-and-labrador',
    name: 'Newfoundland and Labrador',
    abbr: 'NL',
    taxSystem: 'HST',
    totalRate: 15,
    presets: [
      { label: 'NL Harmonized HST 15%', rate: 15 },
      { label: 'Zero-Rated Export 0%', rate: 0 },
    ],
    serviceTaxNote: 'All taxable freelance services, retainers, SaaS subscriptions, and deliverables billed to clients in Newfoundland and Labrador carry the unified 15% HST.',
    registrationNote: 'One single CRA HST return covers both federal and NL provincial components once revenue crosses the $30,000 CAD small-supplier threshold.',
  },
  {
    slug: 'northwest-territories',
    name: 'Northwest Territories',
    abbr: 'NT',
    taxSystem: 'GST Only',
    totalRate: 5,
    presets: [
      { label: 'NWT Federal GST 5%', rate: 5 },
      { label: 'Zero-Rated Export 0%', rate: 0 },
    ],
    serviceTaxNote: 'Northwest Territories has no territorial sales tax, so GST-registered contractors invoice 5% federal GST on taxable Canadian engagements.',
    registrationNote: 'Note that CRA place-of-supply rules base your invoice rate on the client’s business address, not strictly where you reside.',
  },
  {
    slug: 'nova-scotia',
    name: 'Nova Scotia',
    abbr: 'NS',
    taxSystem: 'HST',
    totalRate: 14,
    presets: [
      { label: 'Nova Scotia HST 14% (2025+)', rate: 14 },
      { label: 'Legacy NS HST 15% (Pre-Apr 2025)', rate: 15 },
      { label: 'Zero-Rated Export 0%', rate: 0 },
    ],
    serviceTaxNote: 'Nova Scotia reduced its Harmonized Sales Tax rate from 15% to 14% effective April 1, 2025—applying uniformly across B2B consulting, software, and creative deliverables.',
    registrationNote: 'Use the 14% preset for current Nova Scotia invoices or switch to 15% when reconciling pre-April 2025 historical receipts.',
  },
  {
    slug: 'nunavut',
    name: 'Nunavut',
    abbr: 'NU',
    taxSystem: 'GST Only',
    totalRate: 5,
    presets: [
      { label: 'Nunavut Federal GST 5%', rate: 5 },
      { label: 'Zero-Rated Export 0%', rate: 0 },
    ],
    serviceTaxNote: 'Nunavut charges no territorial sales tax—only the 5% federal GST applies to registered suppliers serving Nunavut clients.',
    registrationNote: 'Foreign US/EU clients outside Canada are typically zero-rated (0%) while still allowing input tax credit (ITC) claims on business expenses.',
  },
  {
    slug: 'ontario',
    name: 'Ontario',
    abbr: 'ON',
    taxSystem: 'HST',
    totalRate: 13,
    presets: [
      { label: 'Ontario HST 13%', rate: 13 },
      { label: 'Federal GST Portion 5%', rate: 5 },
      { label: 'Zero-Rated US/EU Export 0%', rate: 0 },
    ],
    serviceTaxNote: 'Ontario’s 13% HST (5% federal + 8% provincial) applies to virtually all domestic freelance services, consulting, software development, and SaaS delivered to Ontario clients.',
    registrationNote: 'Above $30,000 CAD trailing revenue, CRA HST registrants collect 13% HST on Ontario invoices and offset HST paid on studio software/equipment via Input Tax Credits.',
  },
  {
    slug: 'prince-edward-island',
    name: 'Prince Edward Island',
    abbr: 'PE',
    taxSystem: 'HST',
    totalRate: 15,
    presets: [
      { label: 'PEI Harmonized HST 15%', rate: 15 },
      { label: 'Zero-Rated Export 0%', rate: 0 },
    ],
    serviceTaxNote: 'Prince Edward Island charges a single 15% HST on taxable B2B and consumer services, software, and project milestones.',
    registrationNote: 'List your CRA HST registration number (`RT0001`) clearly on every invoice over $30/$150 CAD so B2B clients can claim Input Tax Credits.',
  },
  {
    slug: 'quebec',
    name: 'Quebec',
    abbr: 'QC',
    taxSystem: 'GST + QST',
    totalRate: 14.975,
    presets: [
      { label: 'Quebec GST+QST 14.975%', rate: 14.975 },
      { label: 'Federal GST Only 5%', rate: 5 },
      { label: 'Quebec QST Only 9.975%', rate: 9.975 },
      { label: 'Zero-Rated Export 0%', rate: 0 },
    ],
    serviceTaxNote: 'Quebec applies 5% GST plus 9.975% QST independently on the pre-tax subtotal—giving an exact 14.975% combined rate on consulting, agencies, SaaS, and retail invoices.',
    registrationNote: 'Both GST and QST are administered jointly in Quebec by Revenu Québec (`revenuquebec.ca`) once taxable sales cross $30,000 CAD.',
  },
  {
    slug: 'saskatchewan',
    name: 'Saskatchewan',
    abbr: 'SK',
    taxSystem: 'GST + PST',
    totalRate: 11,
    presets: [
      { label: 'Saskatchewan GST+PST 11%', rate: 11 },
      { label: 'Federal GST Only 5%', rate: 5 },
      { label: 'Saskatchewan PST Only 6%', rate: 6 },
    ],
    serviceTaxNote: 'Saskatchewan applies 5% GST alongside 6% PST (11% combined) on taxable goods, SaaS, and several enumerated professional/IT services—verify current SK PST bulletins.',
    registrationNote: 'Unlike HST provinces, Saskatchewan PST is collected and remitted directly to Saskatchewan Finance without standard buyer Input Tax Credits.',
  },
  {
    slug: 'yukon',
    name: 'Yukon',
    abbr: 'YT',
    taxSystem: 'GST Only',
    totalRate: 5,
    presets: [
      { label: 'Yukon Federal GST 5%', rate: 5 },
      { label: 'Zero-Rated Export 0%', rate: 0 },
    ],
    serviceTaxNote: 'Yukon levies 0% territorial sales tax; registered freelancers and agencies charge only the 5% federal GST to Yukon clients.',
    registrationNote: 'If you bill clients in Ontario (13% HST) or Quebec (14.975% GST+QST), CRA place-of-supply rules require charging the client’s province rate.',
  },
];

export const CANADA_PROVINCES: CanadaProvinceTax[] = PROVINCE_SEEDS.map((p) => ({
  slug: p.slug,
  name: p.name,
  abbr: p.abbr,
  taxSystem: p.taxSystem,
  totalRate: p.totalRate,
  presets: p.presets.map((pr) => ({ label: pr.label, rate: pr.rate, currency: 'CAD' as const })),
  serviceTaxNote: p.serviceTaxNote,
  registrationNote: p.registrationNote,
  faqs: [
    {
      question: `How do you extract ${p.name} ${p.totalRate}% ${p.taxSystem} from a total receipt?`,
      answer: `Switch mode to Reverse Extract and divide the tax-included CAD total by ${(1 + p.totalRate / 100).toFixed(5)}. On $1,000.00 included, the pre-tax base is $${(1000 / (1 + p.totalRate / 100)).toFixed(2)} CAD.`,
    },
    {
      question: `Do freelancers charge ${p.name} (${p.abbr}) tax to US or international clients?`,
      answer: `Generally no—B2B digital, consulting, and software services exported to non-resident US/EU clients outside Canada are typically zero-rated (0%) under CRA Excise Tax Act rules.`,
    },
  ],
}));
