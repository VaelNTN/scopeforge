export interface FeePreset {
  label: string;
  feePct: number;
  fixedFee: number;
  feeCap?: number;
  currency: string;
}

export interface FeePlatform {
  slug: string;
  name: string;
  category: 'Payment Processors' | 'Freelance Marketplaces' | 'Creator & MoR Platforms';
  defaultCurrency: string;
  defaultFeePct: number;
  defaultFixedFee: number;
  headlineRate: string;
  presets: FeePreset[];
  feeTips: string;
  invoiceStrategyNote: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const FEE_PLATFORMS: FeePlatform[] = [
  {
    slug: 'stripe',
    name: 'Stripe',
    category: 'Payment Processors',
    defaultCurrency: 'USD',
    defaultFeePct: 2.9,
    defaultFixedFee: 0.3,
    headlineRate: '2.9% + $0.30 US Card / 0.8% ACH ($5 Cap)',
    presets: [
      { label: 'US Domestic Card (2.9% + $0.30)', feePct: 2.9, fixedFee: 0.3, currency: 'USD' },
      { label: 'International Card (3.9% + $0.30)', feePct: 3.9, fixedFee: 0.3, currency: 'USD' },
      { label: 'Intl + FX Conversion (4.9% + $0.30)', feePct: 4.9, fixedFee: 0.3, currency: 'USD' },
      { label: 'US ACH Bank Transfer (0.8%, $5 Cap)', feePct: 0.8, fixedFee: 0, feeCap: 5, currency: 'USD' },
    ],
    feeTips: 'Stripe adds +1.5% for international cards and another +1% when currency conversion is required, turning a $5,000 invoice into a $270+ deduction if not priced in.',
    invoiceStrategyNote: 'Offer free ACH/SEPA/Wire transfers on invoices over $1,500 alongside Stripe card links so high-ticket retainers stay capped at $5 or $0 processing cost.',
    faqs: [
      {
        question: 'How much should I charge on Stripe to receive $1,000 net?',
        answer: 'At Stripe’s standard 2.9% + $0.30 US card rate, divide ($1,000 + $0.30) by 0.971 to get $1,030.18 gross—leaving $1,000.00 after the $30.18 processing fee.',
      },
      {
        question: 'Why does Stripe US ACH cap fees at $5?',
        answer: 'Stripe charges 0.8% per ACH Direct Debit settlement capped at $5.00, making invoices above $625 dramatically cheaper via ACH than credit cards.',
      },
    ],
  },
  {
    slug: 'paypal',
    name: 'PayPal',
    category: 'Payment Processors',
    defaultCurrency: 'USD',
    defaultFeePct: 3.49,
    defaultFixedFee: 0.49,
    headlineRate: '3.49% + $0.49 Goods & Services',
    presets: [
      { label: 'Goods & Services (3.49% + $0.49)', feePct: 3.49, fixedFee: 0.49, currency: 'USD' },
      { label: 'Standard Card Checkout (2.99% + $0.49)', feePct: 2.99, fixedFee: 0.49, currency: 'USD' },
      { label: 'Cross-Border / International (4.99% + $0.49)', feePct: 4.99, fixedFee: 0.49, currency: 'USD' },
    ],
    feeTips: 'PayPal Business commercial transactions carry 3.49% + $0.49 domestically, plus +1.5% international surcharges and FX spread markups on cross-border invoices.',
    invoiceStrategyNote: 'When clients request PayPal for convenience on B2B scopes, switch the mode above to Reverse Target Net or quote international milestones in Wise/ACH.',
    faqs: [
      {
        question: 'What is PayPal’s standard invoice fee in 2026?',
        answer: 'PayPal Goods & Services and PayPal Checkout typically charge 3.49% + $0.49 USD per domestic US transaction, and 4.99% + $0.49 for international payments.',
      },
      {
        question: 'How do I calculate PayPal fees backwards to receive an exact net payout?',
        answer: 'Select Reverse Target Net mode, enter your desired payout, and compute (Target + FixedFee) / (1 - FeePct / 100) cleanly across any currency.',
      },
    ],
  },
  {
    slug: 'upwork',
    name: 'Upwork',
    category: 'Freelance Marketplaces',
    defaultCurrency: 'USD',
    defaultFeePct: 10,
    defaultFixedFee: 0,
    headlineRate: '10% Freelancer Service Fee (5% Direct)',
    presets: [
      { label: 'Standard Marketplace (10%)', feePct: 10, fixedFee: 0, currency: 'USD' },
      { label: 'Direct Contracts (5%)', feePct: 5, fixedFee: 0, currency: 'USD' },
      { label: 'Bring Your Own Client (0%)', feePct: 0, fixedFee: 0, currency: 'USD' },
    ],
    feeTips: 'Upwork applies a flat 10% service fee across hourly and fixed-price marketplace contracts, plus contract initiation fees and withdrawal FX spreads if converting out of USD.',
    invoiceStrategyNote: 'Factor the 10% platform margin directly into hourly bids (multiply target net rate by 1.1111) so take-home pay matches direct off-platform SOW contracts.',
    faqs: [
      {
        question: 'How much must I bid on Upwork to take home $1,000?',
        answer: 'At the 10% standard freelancer fee, quote $1,111.11 so $1,000.00 remains after Upwork deducts its $111.11 fee.',
      },
      {
        question: 'What fee does Upwork Direct Contracts charge?',
        answer: 'Upwork Direct Contracts for non-Upwork clients typically charge a lower 5% flat fee (and 0% for eligible Bring Your Own Client Freelancer Plus contracts).',
      },
    ],
  },
  {
    slug: 'fiverr',
    name: 'Fiverr',
    category: 'Freelance Marketplaces',
    defaultCurrency: 'USD',
    defaultFeePct: 20,
    defaultFixedFee: 0,
    headlineRate: '20% Flat Seller Commission',
    presets: [
      { label: 'Standard Gig / Order (20%)', feePct: 20, fixedFee: 0, currency: 'USD' },
      { label: 'Order + Seller Plus / Tip (20%)', feePct: 20, fixedFee: 0, currency: 'USD' },
    ],
    feeTips: 'Fiverr deducts a flat 20% commission on all order totals—including extras, custom offers, and buyer tips—making gross pricing critical.',
    invoiceStrategyNote: 'To net 100% of your intended project fee after a 20% commission, price packages at 1.25× your target net amount.',
    faqs: [
      {
        question: 'How do you calculate your gross Fiverr quote to net $1,000?',
        answer: 'Divide $1,000 by (1 - 0.20) = $1,250.00. Fiverr retains $250.00 (20%) and credits $1,000.00 to your seller balance.',
      },
      {
        question: 'Does Fiverr charge 20% on buyer tips as well?',
        answer: 'Yes—Fiverr applies the same 20% seller commission to gig extras, milestone payments, and client tips.',
      },
    ],
  },
  {
    slug: 'wise',
    name: 'Wise Business',
    category: 'Payment Processors',
    defaultCurrency: 'USD',
    defaultFeePct: 0.43,
    defaultFixedFee: 0,
    headlineRate: '0% Local Receive / ~0.43% FX Conversion',
    presets: [
      { label: 'USD → EUR Low-Cost FX (~0.43%)', feePct: 0.43, fixedFee: 0, currency: 'USD' },
      { label: 'Global Multi-Currency FX (~0.65%)', feePct: 0.65, fixedFee: 0, currency: 'USD' },
      { label: 'Local Bank Details Receive (0%)', feePct: 0, fixedFee: 0, currency: 'USD' },
    ],
    feeTips: 'Receiving payments via local Wise USD, EUR, GBP, CAD, or AUD bank details is usually 0% free for same-currency transfers, with transparent ~0.35%–0.75% mid-market FX conversion.',
    invoiceStrategyNote: 'Include Wise local account coordinates on high-value ScopeForge invoices to save 2.5%–4% per payment versus card processors.',
    faqs: [
      {
        question: 'Why do freelancers prefer Wise Business for international invoices?',
        answer: 'Wise gives you native US ACH/routing, Eurozone IBAN, and UK sort codes so international clients pay locally without 3%–5% wire/card markups.',
      },
      {
        question: 'Does Wise charge a percentage fee to receive USD via ACH?',
        answer: 'Receiving same-currency domestic ACH or SEPA bank transfers into Wise Business accounts generally carries $0 percentage fee (small flat domestic wire fees apply only to incoming SWIFT/Fedwire).',
      },
    ],
  },
  {
    slug: 'square',
    name: 'Square',
    category: 'Payment Processors',
    defaultCurrency: 'USD',
    defaultFeePct: 2.9,
    defaultFixedFee: 0.3,
    headlineRate: '2.9% + $0.30 Online / 3.3% + $0.30 Invoice',
    presets: [
      { label: 'Square Online Checkout (2.9% + $0.30)', feePct: 2.9, fixedFee: 0.3, currency: 'USD' },
      { label: 'Square Invoices Card (3.3% + $0.30)', feePct: 3.3, fixedFee: 0.3, currency: 'USD' },
      { label: 'In-Person Tap / Chip (2.6% + $0.10)', feePct: 2.6, fixedFee: 0.1, currency: 'USD' },
      { label: 'Manually Keyed Card (3.5% + $0.15)', feePct: 3.5, fixedFee: 0.15, currency: 'USD' },
    ],
    feeTips: 'Square charges higher rates for Invoices (3.3% + $0.30) and manually keyed cards (3.5% + $0.15) than standard online checkout or in-person tap.',
    invoiceStrategyNote: 'Model Square’s 3.3% + $0.30 invoice tier directly in Reverse mode before accepting credit cards on $3,000+ project milestones.',
    faqs: [
      {
        question: 'What is the fee for Square Invoices vs. Square Online?',
        answer: 'Standard Square Invoices generally process cards at 3.3% + $0.30 on the free plan, compared to 2.9% + $0.30 for Square Online checkout links.',
      },
      {
        question: 'How do I offset Square card processing fees?',
        answer: 'Either bake the 3.3% + $0.30 margin into your flat milestone fee or offer fee-free ACH bank transfer as the primary invoice method.',
      },
    ],
  },
  {
    slug: 'payoneer',
    name: 'Payoneer',
    category: 'Payment Processors',
    defaultCurrency: 'USD',
    defaultFeePct: 3.0,
    defaultFixedFee: 0,
    headlineRate: '3% Card Request / 1% ACH / 2% FX Withdrawal',
    presets: [
      { label: 'Client Credit Card Request (3.0%)', feePct: 3.0, fixedFee: 0, currency: 'USD' },
      { label: 'US ACH Local Receiving (1.0%)', feePct: 1.0, fixedFee: 0, currency: 'USD' },
      { label: 'Non-Local Bank Withdrawal FX (2.0%)', feePct: 2.0, fixedFee: 0, currency: 'USD' },
    ],
    feeTips: 'Payoneer charges up to 3% when clients pay a request by credit card, 0%–1% on local receiving accounts, and up to 2%–3% on non-local currency bank withdrawals.',
    invoiceStrategyNote: 'Specify whether the sender or recipient pays the 3% request fee on Payoneer Billing Service requests, or add it proactively via Reverse mode.',
    faqs: [
      {
        question: 'How much does Payoneer charge to receive client payments?',
        answer: 'Credit card payments sent through Payoneer Billing Service typically carry a 3% fee, while ACH bank debits run 1% (or 0%–1% via Global Payment Service).',
      },
      {
        question: 'How much do I invoice via Payoneer card to keep $1,000?',
        answer: 'At 3%, divide $1,000 by 0.97 = $1,030.93 gross so your Payoneer balance receives $1,000.00 net.',
      },
    ],
  },
  {
    slug: 'gumroad',
    name: 'Gumroad',
    category: 'Creator & MoR Platforms',
    defaultCurrency: 'USD',
    defaultFeePct: 10,
    defaultFixedFee: 0.5,
    headlineRate: '10% + $0.50 Direct / 30% Discover',
    presets: [
      { label: 'Direct Link Sale (10% + $0.50)', feePct: 10, fixedFee: 0.5, currency: 'USD' },
      { label: 'Gumroad Discover Marketplace (30%)', feePct: 30, fixedFee: 0, currency: 'USD' },
    ],
    feeTips: 'Gumroad charges 10% + $0.50 on direct customer links (plus card/PayPal processing where applicable) and 30% flat on Gumroad Discover marketplace referrals.',
    invoiceStrategyNote: 'Digital template creators selling above $20 often net significantly higher margins using a 4% MoR like Polar.sh for direct web traffic.',
    faqs: [
      {
        question: 'How much does Gumroad take on a $100 direct sale?',
        answer: 'At the 10% + $0.50 direct rate, Gumroad’s platform fee is $10.50, leaving $89.50 before any additional payment processor or payout FX fees.',
      },
      {
        question: 'Why does Gumroad Discover cost 30%?',
        answer: 'When buyers purchase through Gumroad’s marketplace search, recommendations, or affiliate discovery channel, Gumroad takes a 30% marketplace fee.',
      },
    ],
  },
  {
    slug: 'polar',
    name: 'Polar.sh',
    category: 'Creator & MoR Platforms',
    defaultCurrency: 'USD',
    defaultFeePct: 4.0,
    defaultFixedFee: 0.4,
    headlineRate: '4% + $0.40 Merchant of Record (Global VAT Handled)',
    presets: [
      { label: 'Standard MoR Checkout (4.0% + $0.40)', feePct: 4.0, fixedFee: 0.4, currency: 'USD' },
      { label: 'Intl Card + Currency Surcharge (5.5% + $0.40)', feePct: 5.5, fixedFee: 0.4, currency: 'USD' },
    ],
    feeTips: 'Polar.sh acts as Merchant of Record—handling EU VAT, UK VAT, US sales tax, license keys, and Stripe payouts automatically for 4% + $0.40 per transaction (+1.5% international cards).',
    invoiceStrategyNote: 'Ideal for selling digital tools, SaaS licenses, and offline bundles globally without registering for 30+ foreign VAT numbers.',
    faqs: [
      {
        question: 'How much do you keep on a $24 Polar.sh sale?',
        answer: 'On a $24.00 domestic card purchase at 4% + $0.40 ($1.36 fee), you net $22.64 before payout transfer fees—with global sales tax & VAT compliance included.',
      },
      {
        question: 'Does Polar.sh handle international VAT automatically?',
        answer: 'Yes—as a Merchant of Record, Polar collects and remits VAT/GST/sales tax in supported jurisdictions on your behalf.',
      },
    ],
  },
  {
    slug: 'paddle',
    name: 'Paddle',
    category: 'Creator & MoR Platforms',
    defaultCurrency: 'USD',
    defaultFeePct: 5.0,
    defaultFixedFee: 0.5,
    headlineRate: '5% + $0.50 All-In SaaS MoR',
    presets: [
      { label: 'Paddle Standard MoR (5.0% + $0.50)', feePct: 5.0, fixedFee: 0.5, currency: 'USD' },
      { label: 'Reverse-Charge / B2B Net Check (5.0% + $0.50)', feePct: 5.0, fixedFee: 0.5, currency: 'USD' },
    ],
    feeTips: 'Paddle prices at 5% + $0.50 all-inclusive for SaaS subscriptions and invoicing, absorbing international card, PayPal, and global sales tax remittance overhead.',
    invoiceStrategyNote: 'Factor the $0.50 fixed portion carefully on low-ARPU plans ($5–$10/mo), where effective fee climbs from ~5.5% to 10%+.',
    faqs: [
      {
        question: 'What is Paddle’s transaction fee rate?',
        answer: 'Paddle’s standard published Merchant of Record rate is 5% + $0.50 per completed checkout or invoice payment.',
      },
      {
        question: 'How much must a SaaS invoice be on Paddle to net $500?',
        answer: 'At 5% + $0.50, charge ($500 + $0.50) / 0.95 = $526.84 so you receive $500.00 net after Paddle’s $26.84 fee.',
      },
    ],
  },
  {
    slug: 'etsy',
    name: 'Etsy',
    category: 'Creator & MoR Platforms',
    defaultCurrency: 'USD',
    defaultFeePct: 9.5,
    defaultFixedFee: 0.45,
    headlineRate: '~9.5% + $0.45 Combined Seller Fees (21.5% w/ Offsite Ads)',
    presets: [
      { label: 'US Seller Standard (6.5% Tx + 3% Pay + $0.45)', feePct: 9.5, fixedFee: 0.45, currency: 'USD' },
      { label: 'With 12% Offsite Ads (21.5% + $0.45)', feePct: 21.5, fixedFee: 0.45, currency: 'USD' },
      { label: 'With 15% Offsite Ads (24.5% + $0.45)', feePct: 24.5, fixedFee: 0.45, currency: 'USD' },
    ],
    feeTips: 'US Etsy sellers combine a 6.5% transaction fee, 3% + $0.25 Etsy Payments fee, and $0.20 listing renewal fee (~9.5% + $0.45 total before shipping/ads).',
    invoiceStrategyNote: 'Always test both standard orders (9.5%) and Offsite Ads orders (+12% or +15%) so digital/print margins stay profitable.',
    faqs: [
      {
        question: 'What are Etsy’s combined transaction and payment fees in 2026?',
        answer: 'For US shops, standard Etsy fees combine 6.5% transaction fee + 3.0% + $0.25 Etsy Payments + $0.20 listing fee = 9.5% + $0.45 on a single-item order.',
      },
      {
        question: 'How do Offsite Ads affect Etsy profit margins?',
        answer: 'Offsite Ads add 15% (for shops under $10k/yr, optional) or 12% (mandatory above $10k/yr) onto total order revenue including shipping.',
      },
    ],
  },
  {
    slug: 'shopify-payments',
    name: 'Shopify Payments',
    category: 'Payment Processors',
    defaultCurrency: 'USD',
    defaultFeePct: 2.9,
    defaultFixedFee: 0.3,
    headlineRate: '2.9% + $0.30 Basic / 2.6% Grow / 2.4% Advanced',
    presets: [
      { label: 'Shopify Basic (2.9% + $0.30)', feePct: 2.9, fixedFee: 0.3, currency: 'USD' },
      { label: 'Shopify Grow (2.6% + $0.30)', feePct: 2.6, fixedFee: 0.3, currency: 'USD' },
      { label: 'Shopify Advanced (2.4% + $0.30)', feePct: 2.4, fixedFee: 0.3, currency: 'USD' },
      { label: 'Intl / Amex Card (3.9% + $0.30)', feePct: 3.9, fixedFee: 0.3, currency: 'USD' },
    ],
    feeTips: 'Upgrading from Shopify Basic (2.9%) to Grow (2.6%) saves 0.30% per dollar—breaking even quickly once monthly card GMV crosses ~$17k–$20k.',
    invoiceStrategyNote: 'Use third-party gateways carefully on Shopify—external processors incur an extra 0.6%–2% Shopify transaction surcharge that Shopify Payments waives.',
    faqs: [
      {
        question: 'What are Shopify Payments online credit card rates?',
        answer: 'US Shopify stores typically pay 2.9% + $0.30 on Basic, 2.6% + $0.30 on Grow, and 2.4% + $0.30 on Advanced for domestic online cards.',
      },
      {
        question: 'Does Shopify add a fee if you disable Shopify Payments?',
        answer: 'Yes—using external gateways like PayPal or Stripe without Shopify Payments usually triggers an additional 0.6% to 2.0% third-party transaction fee.',
      },
    ],
  },
  {
    slug: 'venmo-business',
    name: 'Venmo Business',
    category: 'Payment Processors',
    defaultCurrency: 'USD',
    defaultFeePct: 1.9,
    defaultFixedFee: 0.1,
    headlineRate: '1.9% + $0.10 Business Profile',
    presets: [
      { label: 'Business Profile Standard (1.9% + $0.10)', feePct: 1.9, fixedFee: 0.1, currency: 'USD' },
      { label: 'Tap to Pay Card (2.29% + $0.10)', feePct: 2.29, fixedFee: 0.1, currency: 'USD' },
    ],
    feeTips: 'Venmo Business profiles deduct 1.9% + $0.10 automatically from every buyer-to-business payment above $1—cheaper than PayPal Goods & Services (3.49%) for US domestic clients.',
    invoiceStrategyNote: 'For US solo consultants billing under $2,000, Venmo Business saves ~1.59% versus standard PayPal commercial invoicing.',
    faqs: [
      {
        question: 'What is the Venmo Business seller fee?',
        answer: 'Venmo charges 1.9% + $0.10 on standard payments received by US Business Profiles, or 2.29% + $0.10 for Tap to Pay contactless cards.',
      },
      {
        question: 'Can you use Venmo Business internationally?',
        answer: 'No—Venmo operates exclusively within the United States in USD; use Wise, Stripe, or PayPal for international client retainers.',
      },
    ],
  },
  {
    slug: 'freelancer-com',
    name: 'Freelancer.com',
    category: 'Freelance Marketplaces',
    defaultCurrency: 'USD',
    defaultFeePct: 10,
    defaultFixedFee: 0,
    headlineRate: '10% Project Fee (20% Preferred / Contests)',
    presets: [
      { label: 'Standard Project Fee (10%)', feePct: 10, fixedFee: 0, currency: 'USD' },
      { label: 'Preferred / Contest Fee (20%)', feePct: 20, fixedFee: 0, currency: 'USD' },
    ],
    feeTips: 'Freelancer.com deducts 10% (or a $5 minimum on small fixed projects) from standard awards, and 20% on Preferred Freelancer or contest payouts.',
    invoiceStrategyNote: 'Factor the 10%–20% platform commission into milestone quotes before accepting fixed-price awards.',
    faqs: [
      {
        question: 'How much does Freelancer.com deduct from fixed-price projects?',
        answer: 'Standard fixed-price awards carry a 10% fee (or $5 minimum), while Preferred Freelancer engagements and contests generally carry a 20% fee.',
      },
      {
        question: 'How do you price a $1,000 net payout on a 10% marketplace?',
        answer: 'Divide $1,000 by 0.90 = $1,111.11 gross contract award.',
      },
    ],
  },
  {
    slug: 'credit-card',
    name: 'Credit Card Processing',
    category: 'Payment Processors',
    defaultCurrency: 'USD',
    defaultFeePct: 2.9,
    defaultFixedFee: 0.3,
    headlineRate: '2.9% + $0.30 Online / 3.5% + $0.15 Keyed',
    presets: [
      { label: 'Online Visa/MC Standard (2.9% + $0.30)', feePct: 2.9, fixedFee: 0.3, currency: 'USD' },
      { label: 'Amex / Keyed-In High Risk (3.5% + $0.15)', feePct: 3.5, fixedFee: 0.15, currency: 'USD' },
      { label: 'Card-Present Retail POS (2.5% + $0.10)', feePct: 2.5, fixedFee: 0.1, currency: 'USD' },
    ],
    feeTips: 'Every merchant credit card transaction combines a percentage discount rate (2.4%–3.5%) plus a fixed authorization fee ($0.10–$0.30).',
    invoiceStrategyNote: 'Where permitted by local law and card network rules, use Reverse Target Net mode to see exact processing overhead or offer fee-free bank transfer.',
    faqs: [
      {
        question: 'What is the effective fee % on a $50 credit card charge at 2.9% + $0.30?',
        answer: 'The fee is $1.45 + $0.30 = $1.75, which equals a 3.50% effective rate because the $0.30 fixed fee hits harder on smaller ticket sizes.',
      },
      {
        question: 'Why does Reverse mode divide by (1 - feePct) instead of adding feePct?',
        answer: 'Because the processor takes its percentage off the final gross charge—so adding a flat 2.9% falls slightly short of netting 100% of your invoice.',
      },
    ],
  },
];
