export interface Us1099State {
  slug: string;
  name: string;
  abbr: string;
  region: 'Northeast' | 'Midwest' | 'South' | 'West';
  taxType: 'none' | 'flat' | 'progressive';
  topRate: number;
  defaultStateEffectivePct: number;
  agency: string;
  stateSummary: string;
  quarterlyNote: string;
  faqs: Array<{ question: string; answer: string }>;
}

interface StateTaxSeed {
  slug: string;
  name: string;
  abbr: string;
  region: 'Northeast' | 'Midwest' | 'South' | 'West';
  taxType: 'none' | 'flat' | 'progressive';
  topRate: number;
  defaultStateEffectivePct: number;
  agency: string;
  note: string;
}

const SEEDS: StateTaxSeed[] = [
  { slug: 'alabama', name: 'Alabama', abbr: 'AL', region: 'South', taxType: 'progressive', topRate: 5.0, defaultStateEffectivePct: 4.5, agency: 'Alabama Department of Revenue', note: 'Alabama allows a unique deduction for federal income taxes paid, slightly softening its 5.0% top bracket.' },
  { slug: 'alaska', name: 'Alaska', abbr: 'AK', region: 'West', taxType: 'none', topRate: 0, defaultStateEffectivePct: 0, agency: 'Alaska Department of Revenue', note: 'Alaska levies 0% personal state income tax on 1099 freelance earnings—you only owe federal income and 15.3% self-employment tax.' },
  { slug: 'arizona', name: 'Arizona', abbr: 'AZ', region: 'West', taxType: 'flat', topRate: 2.5, defaultStateEffectivePct: 2.5, agency: 'Arizona Department of Revenue', note: 'Arizona enforces a low 2.5% flat state income tax across all 1099 contractor net income.' },
  { slug: 'arkansas', name: 'Arkansas', abbr: 'AR', region: 'South', taxType: 'progressive', topRate: 3.9, defaultStateEffectivePct: 3.6, agency: 'Arkansas DFA', note: 'Arkansas reduced its top progressive income tax bracket to 3.9%, with quarterly Form AR1000ES estimated filings.' },
  { slug: 'california', name: 'California', abbr: 'CA', region: 'West', taxType: 'progressive', topRate: 13.3, defaultStateEffectivePct: 6.5, agency: 'California Franchise Tax Board (FTB)', note: 'California taxes 1099 income progressively from 1% to 13.3% (+1% mental health surcharge over $1M) and requires an uneven 30%/40%/0%/30% quarterly schedule (Form 540-ES). LLCs also owe the $800 annual franchise fee.' },
  { slug: 'colorado', name: 'Colorado', abbr: 'CO', region: 'West', taxType: 'flat', topRate: 4.4, defaultStateEffectivePct: 4.4, agency: 'Colorado Department of Revenue', note: 'Colorado applies a straightforward 4.4% flat income tax rate on federal taxable income.' },
  { slug: 'connecticut', name: 'Connecticut', abbr: 'CT', region: 'Northeast', taxType: 'progressive', topRate: 6.99, defaultStateEffectivePct: 5.2, agency: 'Connecticut DRS', note: 'Connecticut uses progressive brackets up to 6.99% and requires Form CT-1040ES quarterly payments if state tax due exceeds $1,000.' },
  { slug: 'delaware', name: 'Delaware', abbr: 'DE', region: 'South', taxType: 'progressive', topRate: 6.6, defaultStateEffectivePct: 5.2, agency: 'Delaware Division of Revenue', note: 'Delaware pairs progressive personal income tax (up to 6.6%) with a state business license & gross receipts tax for in-state service providers.' },
  { slug: 'district-of-columbia', name: 'District of Columbia', abbr: 'DC', region: 'South', taxType: 'progressive', topRate: 10.75, defaultStateEffectivePct: 7.2, agency: 'DC Office of Tax and Revenue (OTR)', note: 'DC levies progressive income tax rates from 4% up to 10.75% plus an Unincorporated Business Franchise Tax if gross receipts exceed $12,000 (with personal-service exemptions).' },
  { slug: 'florida', name: 'Florida', abbr: 'FL', region: 'South', taxType: 'none', topRate: 0, defaultStateEffectivePct: 0, agency: 'Florida Department of Revenue', note: 'Florida has 0% state personal income tax—1099 freelancers only pay federal income tax and 15.3% IRS self-employment tax.' },
  { slug: 'georgia', name: 'Georgia', abbr: 'GA', region: 'South', taxType: 'flat', topRate: 5.39, defaultStateEffectivePct: 5.39, agency: 'Georgia Department of Revenue', note: 'Georgia transitioned to a flat income tax rate (scheduled downward toward 4.99%) with quarterly Form 500-ES filings.' },
  { slug: 'hawaii', name: 'Hawaii', abbr: 'HI', region: 'West', taxType: 'progressive', topRate: 11.0, defaultStateEffectivePct: 7.5, agency: 'Hawaii Department of Taxation', note: 'Hawaii combines high progressive income tax brackets (up to 11%) with the Hawaii General Excise Tax (GET ~4%–4.5%) on gross freelance receipts.' },
  { slug: 'idaho', name: 'Idaho', abbr: 'ID', region: 'West', taxType: 'flat', topRate: 5.695, defaultStateEffectivePct: 5.7, agency: 'Idaho State Tax Commission', note: 'Idaho applies a single flat rate (~5.695%) on taxable 1099 contractor income above the standard deduction.' },
  { slug: 'illinois', name: 'Illinois', abbr: 'IL', region: 'Midwest', taxType: 'flat', topRate: 4.95, defaultStateEffectivePct: 4.95, agency: 'Illinois Department of Revenue', note: 'Illinois levies a 4.95% flat state income tax (Form IL-1040-ES quarterly) with no local city wage tax in Chicago.' },
  { slug: 'indiana', name: 'Indiana', abbr: 'IN', region: 'Midwest', taxType: 'flat', topRate: 3.0, defaultStateEffectivePct: 4.5, agency: 'Indiana Department of Revenue', note: 'Indiana combines a ~3.0% flat state tax with mandatory county income taxes (typically 1.0%–2.9%, averaging ~4.5% combined).' },
  { slug: 'iowa', name: 'Iowa', abbr: 'IA', region: 'Midwest', taxType: 'flat', topRate: 3.8, defaultStateEffectivePct: 3.8, agency: 'Iowa Department of Revenue', note: 'Iowa streamlined its brackets into a single 3.8% flat personal income tax rate for 1099 freelancers.' },
  { slug: 'kansas', name: 'Kansas', abbr: 'KS', region: 'Midwest', taxType: 'progressive', topRate: 5.58, defaultStateEffectivePct: 4.9, agency: 'Kansas Department of Revenue', note: 'Kansas uses two progressive brackets (5.2% and 5.58%) with quarterly Form K-40ES estimated payments.' },
  { slug: 'kentucky', name: 'Kentucky', abbr: 'KY', region: 'South', taxType: 'flat', topRate: 4.0, defaultStateEffectivePct: 4.0, agency: 'Kentucky Department of Revenue', note: 'Kentucky levies a flat 4.0% state income tax; check whether your city/county also collects a local occupational license fee (e.g., Louisville/Lexington).' },
  { slug: 'louisiana', name: 'Louisiana', abbr: 'LA', region: 'South', taxType: 'flat', topRate: 3.0, defaultStateEffectivePct: 3.0, agency: 'Louisiana Department of Revenue', note: 'Louisiana moved to a 3.0% flat personal income tax rate with a higher standard deduction for independent contractors.' },
  { slug: 'maine', name: 'Maine', abbr: 'ME', region: 'Northeast', taxType: 'progressive', topRate: 7.15, defaultStateEffectivePct: 5.9, agency: 'Maine Revenue Services', note: 'Maine taxes 1099 net income across three progressive brackets (5.8%, 6.75%, and 7.15%).' },
  { slug: 'maryland', name: 'Maryland', abbr: 'MD', region: 'South', taxType: 'progressive', topRate: 5.75, defaultStateEffectivePct: 7.5, agency: 'Comptroller of Maryland', note: 'Maryland pairs state progressive brackets (up to 5.75%) with mandatory county income taxes (2.25%–3.2%), making combined state+local rates ~7.5%–8.95%.' },
  { slug: 'massachusetts', name: 'Massachusetts', abbr: 'MA', region: 'Northeast', taxType: 'flat', topRate: 5.0, defaultStateEffectivePct: 5.0, agency: 'Massachusetts DOR', note: 'Massachusetts applies a 5.0% flat income tax on freelance earnings (plus a 4% Fair Share surtax on taxable income over $1M).' },
  { slug: 'michigan', name: 'Michigan', abbr: 'MI', region: 'Midwest', taxType: 'flat', topRate: 4.25, defaultStateEffectivePct: 4.25, agency: 'Michigan Department of Treasury', note: 'Michigan charges a 4.25% flat state income tax; residents of Detroit and 23 other cities also owe local municipal income tax (1%–2.4%).' },
  { slug: 'minnesota', name: 'Minnesota', abbr: 'MN', region: 'Midwest', taxType: 'progressive', topRate: 9.85, defaultStateEffectivePct: 6.4, agency: 'Minnesota Department of Revenue', note: 'Minnesota uses progressive brackets from 5.35% up to 9.85% with quarterly Form M14 estimated tax vouchers.' },
  { slug: 'mississippi', name: 'Mississippi', abbr: 'MS', region: 'South', taxType: 'flat', topRate: 4.4, defaultStateEffectivePct: 4.0, agency: 'Mississippi Department of Revenue', note: 'Mississippi exempts the first $10,000 of taxable income and taxes amounts above that at a flat rate phasing down toward 4.0%.' },
  { slug: 'missouri', name: 'Missouri', abbr: 'MO', region: 'Midwest', taxType: 'progressive', topRate: 4.7, defaultStateEffectivePct: 4.2, agency: 'Missouri Department of Revenue', note: 'Missouri tops out at 4.7% state income tax; Kansas City and St. Louis additionally levy a 1% local earnings tax.' },
  { slug: 'montana', name: 'Montana', abbr: 'MT', region: 'West', taxType: 'progressive', topRate: 5.9, defaultStateEffectivePct: 5.1, agency: 'Montana Department of Revenue', note: 'Montana simplified into two brackets (4.7% and 5.9%) aligned directly with federal taxable income.' },
  { slug: 'nebraska', name: 'Nebraska', abbr: 'NE', region: 'Midwest', taxType: 'progressive', topRate: 5.2, defaultStateEffectivePct: 4.5, agency: 'Nebraska Department of Revenue', note: 'Nebraska is phasing down its top progressive income tax rate toward 3.99% with quarterly Form 1040N-ES filings.' },
  { slug: 'nevada', name: 'Nevada', abbr: 'NV', region: 'West', taxType: 'none', topRate: 0, defaultStateEffectivePct: 0, agency: 'Nevada Department of Taxation', note: 'Nevada imposes 0% personal state income tax on 1099 contractors (only a state business license renewal fee applies to LLCs/sole proprietors).' },
  { slug: 'new-hampshire', name: 'New Hampshire', abbr: 'NH', region: 'Northeast', taxType: 'none', topRate: 0, defaultStateEffectivePct: 0, agency: 'NH Department of Revenue Administration', note: 'New Hampshire levies 0% personal income tax on 1099 earned income (note: Business Profits Tax applies only above high gross-receipts thresholds).' },
  { slug: 'new-jersey', name: 'New Jersey', abbr: 'NJ', region: 'Northeast', taxType: 'progressive', topRate: 10.75, defaultStateEffectivePct: 5.4, agency: 'New Jersey Division of Taxation', note: 'New Jersey applies progressive income tax brackets from 1.4% up to 10.75% with quarterly Form NJ-1040-ES payments.' },
  { slug: 'new-mexico', name: 'New Mexico', abbr: 'NM', region: 'West', taxType: 'progressive', topRate: 5.9, defaultStateEffectivePct: 4.7, agency: 'NM Taxation & Revenue Department', note: 'New Mexico levies progressive income tax (up to 5.9%) AND a Gross Receipts Tax (GRT) on most in-state professional services.' },
  { slug: 'new-york', name: 'New York', abbr: 'NY', region: 'Northeast', taxType: 'progressive', topRate: 10.9, defaultStateEffectivePct: 6.2, agency: 'NY State Department of Taxation & Finance', note: 'New York taxes 1099 income from 4% to 10.9%. NYC residents must also add NYC local income tax (~3.078%–3.876%) and check NYC Unincorporated Business Tax (UBT) above $95k net.' },
  { slug: 'north-carolina', name: 'North Carolina', abbr: 'NC', region: 'South', taxType: 'flat', topRate: 4.25, defaultStateEffectivePct: 4.25, agency: 'NC Department of Revenue', note: 'North Carolina levies a clean flat state income tax (phasing down from 4.5% to 4.25% / 3.99%) with Form NC-40 quarterly estimates.' },
  { slug: 'north-dakota', name: 'North Dakota', abbr: 'ND', region: 'Midwest', taxType: 'progressive', topRate: 2.5, defaultStateEffectivePct: 1.9, agency: 'Office of State Tax Commissioner', note: 'North Dakota has one of the lowest income tax structures in the US: 0% on the first ~$44k and a 1.95%–2.5% top rate above.' },
  { slug: 'ohio', name: 'Ohio', abbr: 'OH', region: 'Midwest', taxType: 'progressive', topRate: 3.5, defaultStateEffectivePct: 3.5, agency: 'Ohio Department of Taxation', note: 'Ohio exempts up to $250,000 of qualified pass-through business income under the Business Income Deduction (BID), though municipal income taxes (1%–2.5%) still apply locally.' },
  { slug: 'oklahoma', name: 'Oklahoma', abbr: 'OK', region: 'South', taxType: 'progressive', topRate: 4.75, defaultStateEffectivePct: 4.4, agency: 'Oklahoma Tax Commission', note: 'Oklahoma taxes net 1099 profit up to a 4.75% top rate with Form OW-8-ES quarterly estimated payments.' },
  { slug: 'oregon', name: 'Oregon', abbr: 'OR', region: 'West', taxType: 'progressive', topRate: 9.9, defaultStateEffectivePct: 8.2, agency: 'Oregon Department of Revenue', note: 'Oregon has 0% sales tax but high progressive income tax (8.75% kicks in quickly, topping at 9.9%), plus Portland/Multnomah local business & Metro taxes.' },
  { slug: 'pennsylvania', name: 'Pennsylvania', abbr: 'PA', region: 'Northeast', taxType: 'flat', topRate: 3.07, defaultStateEffectivePct: 4.1, agency: 'PA Department of Revenue', note: 'Pennsylvania charges a low 3.07% flat state tax plus local Earned Income Tax (typically ~1%, or ~3.75% in Philadelphia + BIRT).' },
  { slug: 'rhode-island', name: 'Rhode Island', abbr: 'RI', region: 'Northeast', taxType: 'progressive', topRate: 5.99, defaultStateEffectivePct: 4.6, agency: 'RI Division of Taxation', note: 'Rhode Island uses three progressive brackets (3.75%, 4.75%, 5.99%) with quarterly Form RI-1040ES payments.' },
  { slug: 'south-carolina', name: 'South Carolina', abbr: 'SC', region: 'South', taxType: 'progressive', topRate: 6.2, defaultStateEffectivePct: 5.2, agency: 'SC Department of Revenue', note: 'South Carolina taxes active pass-through business income up to ~6.2% (and offers an optional 3% active trade/business rate on eligible LLC/S-Corp pass-throughs).' },
  { slug: 'south-dakota', name: 'South Dakota', abbr: 'SD', region: 'Midwest', taxType: 'none', topRate: 0, defaultStateEffectivePct: 0, agency: 'SD Department of Revenue', note: 'South Dakota imposes 0% personal state income tax on 1099 contractors (note: state sales tax broadly covers in-state services).' },
  { slug: 'tennessee', name: 'Tennessee', abbr: 'TN', region: 'South', taxType: 'none', topRate: 0, defaultStateEffectivePct: 0, agency: 'Tennessee Department of Revenue', note: 'Tennessee has 0% personal state income tax—1099 freelancers only owe federal income & 15.3% IRS self-employment tax.' },
  { slug: 'texas', name: 'Texas', abbr: 'TX', region: 'South', taxType: 'none', topRate: 0, defaultStateEffectivePct: 0, agency: 'Texas Comptroller of Public Accounts', note: 'Texas levies 0% state personal income tax on 1099 freelancers and exempts LLCs under $2.47M revenue from Texas Franchise Tax.' },
  { slug: 'utah', name: 'Utah', abbr: 'UT', region: 'West', taxType: 'flat', topRate: 4.55, defaultStateEffectivePct: 4.55, agency: 'Utah State Tax Commission', note: 'Utah levies a flat ~4.55% state income tax with a taxpayer tax credit that lowers effective rates for modest incomes.' },
  { slug: 'vermont', name: 'Vermont', abbr: 'VT', region: 'Northeast', taxType: 'progressive', topRate: 8.75, defaultStateEffectivePct: 6.0, agency: 'Vermont Department of Taxes', note: 'Vermont uses progressive brackets from 3.35% to 8.75% with quarterly Form IN-114 estimated payments.' },
  { slug: 'virginia', name: 'Virginia', abbr: 'VA', region: 'South', taxType: 'progressive', topRate: 5.75, defaultStateEffectivePct: 5.3, agency: 'Virginia Tax', note: 'Virginia reaches its 5.75% top rate at $17,000 of taxable income, so most full-time 1099 contractors pay ~5.2%–5.5% effective state tax.' },
  { slug: 'washington', name: 'Washington', abbr: 'WA', region: 'West', taxType: 'none', topRate: 0, defaultStateEffectivePct: 0, agency: 'Washington Department of Revenue', note: 'Washington has 0% personal state income tax on 1099 earnings, though freelancers operating in-state should check WA B&O gross receipts tax above small-business credit thresholds.' },
  { slug: 'west-virginia', name: 'West Virginia', abbr: 'WV', region: 'South', taxType: 'progressive', topRate: 4.82, defaultStateEffectivePct: 4.2, agency: 'WV Tax Division', note: 'West Virginia lowered its progressive brackets (topping near 4.82%) with quarterly Form IT-140ES filings.' },
  { slug: 'wisconsin', name: 'Wisconsin', abbr: 'WI', region: 'Midwest', taxType: 'progressive', topRate: 7.65, defaultStateEffectivePct: 5.1, agency: 'Wisconsin Department of Revenue', note: 'Wisconsin uses four progressive brackets (3.5%, 4.4%, 5.3%, 7.65%) with quarterly Form 1-ES estimated tax payments.' },
  { slug: 'wyoming', name: 'Wyoming', abbr: 'WY', region: 'West', taxType: 'none', topRate: 0, defaultStateEffectivePct: 0, agency: 'Wyoming Department of Revenue', note: 'Wyoming levies 0% personal or corporate state income tax—1099 freelancers pay federal income and 15.3% IRS self-employment tax only.' },
];

export const US_1099_STATES: Us1099State[] = SEEDS.map((s) => ({
  slug: s.slug,
  name: s.name,
  abbr: s.abbr,
  region: s.region,
  taxType: s.taxType,
  topRate: s.topRate,
  defaultStateEffectivePct: s.defaultStateEffectivePct,
  agency: s.agency,
  stateSummary: s.note,
  quarterlyNote:
    s.taxType === 'none'
      ? `Because ${s.name} has 0% state income tax, you only make federal IRS Form 1040-ES quarterly payments (April 15, June 15, September 15, and January 15).`
      : `File federal IRS Form 1040-ES alongside ${s.name} (${s.agency}) quarterly estimated tax payments on April 15, June 15, September 15, and January 15 (check safe-harbor rules if prior-year tax was lower).`,
  faqs: [
    {
      question: `How much should a 1099 freelancer set aside for taxes in ${s.name}?`,
      answer:
        s.taxType === 'none'
          ? `In ${s.name} (0% state income tax), most full-time 1099 contractors set aside 25%–30% of net profit to cover 15.3% federal self-employment tax plus federal income tax.`
          : `In ${s.name} (top state rate ${s.topRate}%), most full-time 1099 contractors set aside ${Math.round(25 + s.defaultStateEffectivePct)}%–${Math.round(30 + s.defaultStateEffectivePct)}% of net profit to cover 15.3% IRS self-employment tax, federal income tax, and ${s.abbr} state tax.`,
    },
    {
      question: `Do 1099 contractors in ${s.name} pay the 15.3% self-employment tax?`,
      answer: `Yes. Federal Self-Employment Tax (12.4% Social Security up to the annual wage base + 2.9% Medicare) applies nationwide to 92.35% of net Schedule C profit, and you can deduct half of your SE tax when calculating adjusted gross income.`,
    },
    {
      question: `What business expenses can I deduct on Schedule C in ${s.name}?`,
      answer: `Ordinary and necessary business costs—software subscriptions, laptops, home-office percentage, contractor fees, business insurance, Stripe/PayPal processing fees, and qualified health insurance premiums—directly reduce both your federal and ${s.name} taxable profit.`,
    },
  ],
}));
