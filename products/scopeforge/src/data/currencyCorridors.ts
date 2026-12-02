export interface CurrencyCorridor {
  slug: string;
  fromCode: string;
  toCode: string;
  fromName: string;
  toName: string;
  regionLabel: string;
  referenceRate: number;
  defaultInvoiceAmount: number;
  billingTip: string;
  faqs: Array<{ question: string; answer: string }>;
}

interface CorridorSeed {
  slug: string;
  fromCode: string;
  toCode: string;
  fromName: string;
  toName: string;
  regionLabel: string;
  referenceRate: number;
  defaultInvoiceAmount: number;
  billingTip: string;
}

const CORRIDOR_SEEDS: CorridorSeed[] = [
  { slug: 'usd-to-eur', fromCode: 'USD', toCode: 'EUR', fromName: 'US Dollar', toName: 'Euro', regionLabel: 'US → Europe', referenceRate: 0.92, defaultInvoiceAmount: 5000, billingTip: 'Receive USD into a local US ACH account (Wise/Mercury) before converting to EUR to avoid 3.5%–4% PayPal/bank wire FX spreads.' },
  { slug: 'eur-to-usd', fromCode: 'EUR', toCode: 'USD', fromName: 'Euro', toName: 'US Dollar', regionLabel: 'Europe → US', referenceRate: 1.09, defaultInvoiceAmount: 4500, billingTip: 'Give EU clients a SEPA IBAN so they pay zero domestic wire fees, then convert EUR → USD at mid-market.' },
  { slug: 'usd-to-gbp', fromCode: 'USD', toCode: 'GBP', fromName: 'US Dollar', toName: 'British Pound', regionLabel: 'US → UK', referenceRate: 0.79, defaultInvoiceAmount: 5000, billingTip: 'UK Ltd contractors billing US clients save ~$180+ per $5,000 invoice by avoiding high-street bank SWIFT FX markups.' },
  { slug: 'gbp-to-usd', fromCode: 'GBP', toCode: 'USD', fromName: 'British Pound', toName: 'US Dollar', regionLabel: 'UK → US', referenceRate: 1.27, defaultInvoiceAmount: 4000, billingTip: 'Provide UK Faster Payments sort code & account number to British clients for instant, zero-fee settlement before converting.' },
  { slug: 'usd-to-cad', fromCode: 'USD', toCode: 'CAD', fromName: 'US Dollar', toName: 'Canadian Dollar', regionLabel: 'US → Canada', referenceRate: 1.38, defaultInvoiceAmount: 5000, billingTip: 'Canadian freelancers billing US startups lose 2.5%–4% on big-bank auto-conversion—hold USD in a cross-border account and convert on demand.' },
  { slug: 'cad-to-usd', fromCode: 'CAD', toCode: 'USD', fromName: 'Canadian Dollar', toName: 'US Dollar', regionLabel: 'Canada → US', referenceRate: 0.72, defaultInvoiceAmount: 6500, billingTip: 'Specify CAD or USD explicitly in your Scope of Work currency clause so exchange swings do not shrink your margin.' },
  { slug: 'usd-to-aud', fromCode: 'USD', toCode: 'AUD', fromName: 'US Dollar', toName: 'Australian Dollar', regionLabel: 'US → Australia', referenceRate: 1.53, defaultInvoiceAmount: 5000, billingTip: 'Australian agencies billing US clients can accept domestic US ACH transfers and convert to AUD via Wise for ~0.5%.' },
  { slug: 'aud-to-usd', fromCode: 'AUD', toCode: 'USD', fromName: 'Australian Dollar', toName: 'US Dollar', regionLabel: 'Australia → US', referenceRate: 0.65, defaultInvoiceAmount: 7500, billingTip: 'Include BSB/Account details for Australian clients and verify GST export zero-rating on offshore B2B services.' },
  { slug: 'usd-to-inr', fromCode: 'USD', toCode: 'INR', fromName: 'US Dollar', toName: 'Indian Rupee', regionLabel: 'US → India', referenceRate: 84.5, defaultInvoiceAmount: 3500, billingTip: 'Indian exporters should request FIRC/e-FIRA documentation automatically with every USD → INR settlement for GST LUT zero-rating.' },
  { slug: 'eur-to-gbp', fromCode: 'EUR', toCode: 'GBP', fromName: 'Euro', toName: 'British Pound', regionLabel: 'Europe → UK', referenceRate: 0.86, defaultInvoiceAmount: 4500, billingTip: 'Post-Brexit EU↔UK B2B invoices are generally outside UK/EU VAT under reverse-charge rules—save on FX by pairing SEPA + Faster Payments.' },
  { slug: 'gbp-to-eur', fromCode: 'GBP', toCode: 'EUR', fromName: 'British Pound', toName: 'Euro', regionLabel: 'UK → Europe', referenceRate: 1.16, defaultInvoiceAmount: 4000, billingTip: 'Quote European clients in EUR when selling fixed-scope packages and lock your net GBP target after ~0.5% conversion.' },
  { slug: 'usd-to-jpy', fromCode: 'USD', toCode: 'JPY', fromName: 'US Dollar', toName: 'Japanese Yen', regionLabel: 'US → Japan', referenceRate: 152.0, defaultInvoiceAmount: 5000, billingTip: 'Japanese Yen uses zero decimal places—always round JPY line items cleanly on client invoices and SOWs.' },
  { slug: 'usd-to-mxn', fromCode: 'USD', toCode: 'MXN', fromName: 'US Dollar', toName: 'Mexican Peso', regionLabel: 'US → Mexico', referenceRate: 19.8, defaultInvoiceAmount: 4000, billingTip: 'Nearshore developers in Mexico billing US clients via USD ACH → SPEI save up to 3.5% vs. traditional SWIFT bank wires.' },
  { slug: 'usd-to-brl', fromCode: 'USD', toCode: 'BRL', fromName: 'US Dollar', toName: 'Brazilian Real', regionLabel: 'US → Brazil', referenceRate: 5.75, defaultInvoiceAmount: 4000, billingTip: 'Brazilian PJ contractors exporting tech services should track IOF and bank spread separately on USD → BRL settlements.' },
  { slug: 'usd-to-pln', fromCode: 'USD', toCode: 'PLN', fromName: 'US Dollar', toName: 'Polish Zloty', regionLabel: 'US → Poland', referenceRate: 4.02, defaultInvoiceAmount: 5000, billingTip: 'Polish B2B JDG contractors billing US clients typically issue NP (reverse-charge) invoices and save thousands annually using mid-market FX.' },
  { slug: 'usd-to-chf', fromCode: 'USD', toCode: 'CHF', fromName: 'US Dollar', toName: 'Swiss Franc', regionLabel: 'US → Switzerland', referenceRate: 0.88, defaultInvoiceAmount: 6000, billingTip: 'Swiss consultants billing USD clients should monitor CHF strength and add a 3% FX buffer on multi-month fixed quotes.' },
  { slug: 'eur-to-chf', fromCode: 'EUR', toCode: 'CHF', fromName: 'Euro', toName: 'Swiss Franc', regionLabel: 'Europe → Switzerland', referenceRate: 0.95, defaultInvoiceAmount: 5000, billingTip: 'Cross-border EU ↔ Switzerland B2B invoicing avoids high SWIFT fees when settled through local EUR SEPA and CHF IBAN rails.' },
  { slug: 'eur-to-pln', fromCode: 'EUR', toCode: 'PLN', fromName: 'Euro', toName: 'Polish Zloty', regionLabel: 'Europe → Poland', referenceRate: 4.35, defaultInvoiceAmount: 4500, billingTip: 'EU reverse-charge B2B invoices settled in EUR into a multi-currency account avoid automatic bank PLN conversion spreads.' },
  { slug: 'usd-to-php', fromCode: 'USD', toCode: 'PHP', fromName: 'US Dollar', toName: 'Philippine Peso', regionLabel: 'US → Philippines', referenceRate: 58.2, defaultInvoiceAmount: 2500, billingTip: 'Remote freelancers in the Philippines save 3%–4% per invoice switching from PayPal auto-conversion to local USD ACH + mid-market payout.' },
  { slug: 'usd-to-sgd', fromCode: 'USD', toCode: 'SGD', fromName: 'US Dollar', toName: 'Singapore Dollar', regionLabel: 'US → Singapore', referenceRate: 1.34, defaultInvoiceAmount: 5000, billingTip: 'Singapore agencies billing international clients can zero-rate exported services for GST and settle USD via multi-currency accounts.' },
  { slug: 'usd-to-aed', fromCode: 'USD', toCode: 'AED', fromName: 'US Dollar', toName: 'UAE Dirham', regionLabel: 'US → UAE', referenceRate: 3.67, defaultInvoiceAmount: 6000, billingTip: 'AED is pegged closely to USD (3.6725), making cross-border fixed-fee proposals highly predictable—just watch out for bank SWIFT lifting fees.' },
  { slug: 'usd-to-zar', fromCode: 'USD', toCode: 'ZAR', fromName: 'US Dollar', toName: 'South African Rand', regionLabel: 'US → South Africa', referenceRate: 18.1, defaultInvoiceAmount: 3500, billingTip: 'South African contractors billing US clients should factor SARB BoP reporting codes and compare FX spreads before withdrawing.' },
  { slug: 'usd-to-nzd', fromCode: 'USD', toCode: 'NZD', fromName: 'US Dollar', toName: 'New Zealand Dollar', regionLabel: 'US → New Zealand', referenceRate: 1.68, defaultInvoiceAmount: 5000, billingTip: 'New Zealand consultants billing overseas clients typically zero-rate GST (0%) and keep 3%+ more net income by avoiding SWIFT FX markups.' },
  { slug: 'usd-to-sek', fromCode: 'USD', toCode: 'SEK', fromName: 'US Dollar', toName: 'Swedish Krona', regionLabel: 'US → Sweden', referenceRate: 10.65, defaultInvoiceAmount: 5000, billingTip: 'Swedish AB & enskild firma consultants avoid 3% Nordic bank FX spreads by holding USD payouts and converting at mid-market.' },
  { slug: 'usd-to-nok', fromCode: 'USD', toCode: 'NOK', fromName: 'US Dollar', toName: 'Norwegian Krone', regionLabel: 'US → Norway', referenceRate: 10.95, defaultInvoiceAmount: 5000, billingTip: 'Norwegian consultants exporting digital services outside Norway generally invoice without 25% MVA and convert USD via low-fee FX rails.' },
  { slug: 'usd-to-dkk', fromCode: 'USD', toCode: 'DKK', fromName: 'US Dollar', toName: 'Danish Krone', regionLabel: 'US → Denmark', referenceRate: 6.86, defaultInvoiceAmount: 5000, billingTip: 'DKK tracks EUR tightly; billing US clients via a USD receiving account saves both wire lifting fees and bank conversion spreads.' },
  { slug: 'eur-to-cad', fromCode: 'EUR', toCode: 'CAD', fromName: 'Euro', toName: 'Canadian Dollar', regionLabel: 'Europe → Canada', referenceRate: 1.50, defaultInvoiceAmount: 4500, billingTip: 'Canadian studios working with European brands can provide a local EUR IBAN so clients pay by free SEPA transfer.' },
  { slug: 'eur-to-aud', fromCode: 'EUR', toCode: 'AUD', fromName: 'Euro', toName: 'Australian Dollar', regionLabel: 'Europe → Australia', referenceRate: 1.66, defaultInvoiceAmount: 4500, billingTip: 'Avoid double currency conversion (EUR → USD → AUD) by accepting EUR directly on SEPA rails before converting.' },
  { slug: 'eur-to-inr', fromCode: 'EUR', toCode: 'INR', fromName: 'Euro', toName: 'Indian Rupee', regionLabel: 'Europe → India', referenceRate: 91.8, defaultInvoiceAmount: 3500, billingTip: 'Provide EU clients a Euro SEPA IBAN to eliminate $25–$45 correspondent bank deductions before INR settlement.' },
  { slug: 'eur-to-jpy', fromCode: 'EUR', toCode: 'JPY', fromName: 'Euro', toName: 'Japanese Yen', regionLabel: 'Europe → Japan', referenceRate: 165.0, defaultInvoiceAmount: 4500, billingTip: 'Keep Japanese client quotes rounded to whole Yen and specify whether bank lifting charges are borne by the sender (OUR).' },
  { slug: 'gbp-to-cad', fromCode: 'GBP', toCode: 'CAD', fromName: 'British Pound', toName: 'Canadian Dollar', regionLabel: 'UK → Canada', referenceRate: 1.74, defaultInvoiceAmount: 4000, billingTip: 'Accept GBP via UK Faster Payments into a multi-currency balance before converting to CAD at mid-market.' },
  { slug: 'gbp-to-aud', fromCode: 'GBP', toCode: 'AUD', fromName: 'British Pound', toName: 'Australian Dollar', regionLabel: 'UK → Australia', referenceRate: 1.93, defaultInvoiceAmount: 4000, billingTip: 'UK ↔ Australia remote teams save 3%+ on recurring monthly retainers using mid-market FX accounts instead of PayPal.' },
  { slug: 'gbp-to-inr', fromCode: 'GBP', toCode: 'INR', fromName: 'British Pound', toName: 'Indian Rupee', regionLabel: 'UK → India', referenceRate: 107.0, defaultInvoiceAmount: 3000, billingTip: 'UK agencies paying Indian developers or vice versa cut transfer costs from ~4% down to ~0.5% using local Faster Payments + INR rails.' },
  { slug: 'cad-to-eur', fromCode: 'CAD', toCode: 'EUR', fromName: 'Canadian Dollar', toName: 'Euro', regionLabel: 'Canada → Europe', referenceRate: 0.67, defaultInvoiceAmount: 6000, billingTip: 'European consultants billing Canadian clients avoid international wire fees by giving clients domestic CAD EFT routing details.' },
  { slug: 'aud-to-eur', fromCode: 'AUD', toCode: 'EUR', fromName: 'Australian Dollar', toName: 'Euro', regionLabel: 'Australia → Europe', referenceRate: 0.60, defaultInvoiceAmount: 7000, billingTip: 'Quote fixed milestones in EUR or add a 3% FX clause when invoicing Australian clients in AUD.' },
  { slug: 'usd-to-krw', fromCode: 'USD', toCode: 'KRW', fromName: 'US Dollar', toName: 'South Korean Won', regionLabel: 'US → South Korea', referenceRate: 1385.0, defaultInvoiceAmount: 4000, billingTip: 'South Korean Won uses zero decimals—format KRW totals cleanly and compare local bank wire fees against fintech FX payouts.' },
  { slug: 'usd-to-try', fromCode: 'USD', toCode: 'TRY', fromName: 'US Dollar', toName: 'Turkish Lira', regionLabel: 'US → Turkey', referenceRate: 34.8, defaultInvoiceAmount: 3500, billingTip: 'Software & design exporters in Turkey often qualify for substantial export-income tax incentives when invoicing foreign clients in USD.' },
  { slug: 'usd-to-vnd', fromCode: 'USD', toCode: 'VND', fromName: 'US Dollar', toName: 'Vietnamese Dong', regionLabel: 'US → Vietnam', referenceRate: 25300, defaultInvoiceAmount: 3000, billingTip: 'Vietnamese Dong is a zero-decimal currency—always confirm exact USD invoice amounts and compare FX payout spreads.' },
  { slug: 'usd-to-idr', fromCode: 'USD', toCode: 'IDR', fromName: 'US Dollar', toName: 'Indonesian Rupiah', regionLabel: 'US → Indonesia', referenceRate: 15850, defaultInvoiceAmount: 3000, billingTip: 'Indonesian remote designers & engineers save ~3.5% per invoice by avoiding PayPal FX conversion on USD → IDR payouts.' },
  { slug: 'usd-to-uah', fromCode: 'USD', toCode: 'UAH', fromName: 'US Dollar', toName: 'Ukrainian Hryvnia', regionLabel: 'US → Ukraine', referenceRate: 41.4, defaultInvoiceAmount: 4000, billingTip: 'Ukrainian FOP contractors billing foreign clients in USD should keep signed SOWs & invoices matching exact bank remittance descriptions.' },
];

export const CURRENCY_CORRIDORS: CurrencyCorridor[] = CORRIDOR_SEEDS.map((c) => ({
  ...c,
  faqs: [
    {
      question: `How much do freelancers lose converting ${c.fromCode} to ${c.toCode} via PayPal or bank wire?`,
      answer: `PayPal typically charges ~3.5%–4.5% in hidden currency conversion markups above mid-market, while traditional SWIFT bank wires often take 3%–4% plus $15–$45 in lifting fees. Using a mid-market FX provider (~0.5%) preserves hundreds of dollars per project.`,
    },
    {
      question: `Can I edit the ${c.fromCode}/${c.toCode} exchange rate above?`,
      answer: `Yes. The reference rate (${c.referenceRate}) is pre-filled for instant planning, and you can type today's exact spot rate to compare Wise, Bank Wire, and PayPal payouts to the cent.`,
    },
  ],
}));
