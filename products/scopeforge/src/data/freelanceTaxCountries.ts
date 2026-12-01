export interface FreelanceTaxCountry {
  slug: string;
  country: string;
  localTerm: string;
  defaultCurrency: string;
  regimeMode: 'us-se' | 'custom';
  defaultIncomeTaxPct: number;
  defaultRevenue: number;
  defaultExpenses: number;
  deadlineNote: string;
  deductionTip: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const FREELANCE_TAX_COUNTRIES: FreelanceTaxCountry[] = [
  {
    slug: 'united-states',
    country: 'United States',
    localTerm: '1099 Self-Employment Tax & Quarterly Estimated IRS',
    defaultCurrency: 'USD',
    regimeMode: 'us-se',
    defaultIncomeTaxPct: 18,
    defaultRevenue: 120000,
    defaultExpenses: 18000,
    deadlineNote: 'IRS Form 1040-ES quarterly estimated due dates fall on April 15, June 15, September 15, and January 15 (plus applicable state income tax).',
    deductionTip: 'Deduct 50% of SE tax, QBI (up to 20% Section 199A where eligible), health insurance premiums, Solo 401(k)/SEP IRA, home office, and software tools.',
    faqs: [
      {
        question: 'What percentage should US 1099 freelancers set aside for taxes?',
        answer: 'Setting aside 25%–30% of net profit (15.3% SE tax on 92.35% of net profit plus federal/state income tax) protects most solo consultants from April surprises.',
      },
      {
        question: 'When are US quarterly estimated taxes due?',
        answer: 'Federal Form 1040-ES installments are generally due April 15, June 15, September 15, and January 15 of the following year.',
      },
    ],
  },
  {
    slug: 'united-kingdom',
    country: 'United Kingdom',
    localTerm: 'HMRC Self Assessment & Class 4 National Insurance',
    defaultCurrency: 'GBP',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 28,
    defaultRevenue: 85000,
    defaultExpenses: 10000,
    deadlineNote: 'UK Self Assessment filing & balancing payment due January 31; Payments on Account due January 31 and July 31.',
    deductionTip: 'Track allowable sole-trader expenses, home-working allowances, pension contributions, and check whether contracts fall Inside or Outside IR35.',
    faqs: [
      {
        question: 'How do HMRC Payments on Account work for UK freelancers?',
        answer: 'Once your annual Self Assessment bill exceeds £1,000, HMRC collects two advance installments equal to 50% of the prior bill on January 31 and July 31.',
      },
      {
        question: 'What taxes do UK sole traders pay above £50,270?',
        answer: 'Above the £50,270 threshold, marginal Income Tax steps up to 40% alongside Class 4 National Insurance (6% up to £50,270, 2% above)—pension contributions can reduce taxable profit.',
      },
    ],
  },
  {
    slug: 'canada',
    country: 'Canada',
    localTerm: 'CRA T2125 Self-Employment & CPP Contributions',
    defaultCurrency: 'CAD',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 28,
    defaultRevenue: 110000,
    defaultExpenses: 14000,
    deadlineNote: 'Self-employed T1/T2125 return deadline is June 15, though any CRA tax balance owing is still due April 30 (quarterly installments if net tax > $3,000 CAD).',
    deductionTip: 'Remember sole proprietors pay both employee and employer CPP portions (up to ~11.9% max on pensionable earnings), offset partly by RRSP/FHSA deductions.',
    faqs: [
      {
        question: 'Do Canadian freelancers need to register for GST/HST separately from income tax?',
        answer: 'Yes—GST/HST registration becomes mandatory above $30,000 CAD trailing revenue and is tracked completely separately from T2125 income tax.',
      },
      {
        question: 'Why does June 15 vs. April 30 matter for Canadian contractors?',
        answer: 'CRA gives sole proprietors until June 15 to file paperwork, but interest on unpaid balances still begins accruing May 1.',
      },
    ],
  },
  {
    slug: 'australia',
    country: 'Australia',
    localTerm: 'ATO Sole Trader Income Tax, Medicare & PAYG Installments',
    defaultCurrency: 'AUD',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 30,
    defaultRevenue: 130000,
    defaultExpenses: 15000,
    deadlineNote: 'Individual/sole-trader lodgment is October 31 (later with a registered tax agent); ATO PAYG installments typically run quarterly via BAS.',
    deductionTip: 'Concessional Superannuation contributions (up to annual cap) reduce assessable income cleanly alongside instant asset/software write-offs.',
    faqs: [
      {
        question: 'What rate should Australian ABN contractors reserve?',
        answer: 'Factoring progressive ATO Stage 3 brackets + 2% Medicare Levy + optional Super contributions, reserving ~28%–35% of net ABN profit keeps quarterly BAS settlements funded.',
      },
      {
        question: 'When is GST registration required for Australian sole traders?',
        answer: 'Registration for 10% Australian GST is mandatory once annual turnover reaches $75,000 AUD.',
      },
    ],
  },
  {
    slug: 'netherlands',
    country: 'Netherlands',
    localTerm: 'ZZP Inkomstenbelasting, Zvw & Zelfstandigenaftrek',
    defaultCurrency: 'EUR',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 32,
    defaultRevenue: 95000,
    defaultExpenses: 12000,
    deadlineNote: 'Annual Inkomstenbelasting return runs March 1–May 1 (or via voorlopige aanslag monthly installments); quarterly BTW filings run Jan/Apr/Jul/Oct.',
    deductionTip: 'Meeting the 1,225-hour urencriterium unlocks Zelfstandigenaftrek & Startersaftrek alongside 12.7% MKB-winstvrijstelling before Box 1 brackets.',
    faqs: [
      {
        question: 'How much tax reserve do Dutch ZZP freelancers typically hold?',
        answer: 'With MKB-winstvrijstelling and urencriterium deductions lowering taxable profit, setting aside 28%–35% covers Box 1 income tax plus ~5.26% Zvw healthcare contribution.',
      },
      {
        question: 'Should ZZP reserve BTW separately from income tax?',
        answer: 'Always—21% BTW collected on Dutch B2B invoices belongs to the Belastingdienst and is never business profit.',
      },
    ],
  },
  {
    slug: 'germany',
    country: 'Germany',
    localTerm: 'Freiberufler Einkommensteuer & Vorauszahlung',
    defaultCurrency: 'EUR',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 34,
    defaultRevenue: 100000,
    defaultExpenses: 14000,
    deadlineNote: 'Finanzamt quarterly income tax prepayments (Einkommensteuer-Vorauszahlung) fall on March 10, June 10, September 10, and December 10.',
    deductionTip: 'Keep clean EÜR receipts for Arbeitszimmer/home-office Pauschale, Rürup-Rente, private/GKV health insurance, and hardware depreciation.',
    faqs: [
      {
        question: 'Do Freiberufler pay Gewerbesteuer (trade tax) in Germany?',
        answer: 'Pure liberal professions (Freiberufler such as engineers, designers, consultants under §18 EStG) are generally exempt from Gewerbesteuer unlike commercial Gewerbe.',
      },
      {
        question: 'When are Finanzamt quarterly prepayments due?',
        answer: 'German quarterly Vorauszahlungen are assessed on the 10th of March, June, September, and December.',
      },
    ],
  },
  {
    slug: 'france',
    country: 'France',
    localTerm: 'Micro-Entrepreneur URSSAF & Impôt sur le Revenu',
    defaultCurrency: 'EUR',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 32,
    defaultRevenue: 72000,
    defaultExpenses: 6000,
    deadlineNote: 'URSSAF social contributions declare monthly or quarterly; annual Impôt sur le Revenu filing opens April–June (with prélèvement à la source acomptes).',
    deductionTip: 'Compare Micro-BNC (flat 34% expense abatement + ~24.6% URSSAF) vs. Régime Réel / SASU once actual expenses exceed 34% of turnover.',
    faqs: [
      {
        question: 'What social charges apply to French Micro-Entrepreneurs in BNC?',
        answer: 'BNC liberal professionals pay roughly 23%–25% of gross revenue in URSSAF cotisations sociales plus income tax (via prélèvement forfaitaire libératoire or progressive scale).',
      },
      {
        question: 'Do Micro-Entrepreneurs pay tax on expenses under the Micro regime?',
        answer: 'No actual receipts are deducted in Micro-BNC—the tax office automatically subtracts a flat 34% abatement for income tax calculation.',
      },
    ],
  },
  {
    slug: 'spain',
    country: 'Spain',
    localTerm: 'Autónomo IRPF (Modelo 130) & Cuota RETA',
    defaultCurrency: 'EUR',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 30,
    defaultRevenue: 65000,
    defaultExpenses: 9000,
    deadlineNote: 'Quarterly IRPF Modelo 130 (20% of net cumulative yield) and Modelo 303 IVA are filed within 20 days after each quarter (Apr 20, Jul 20, Oct 20, Jan 30).',
    deductionTip: 'Factor monthly tramo-based RETA social security cuota alongside the 5%–7% gastos de difícil justificación deduction under Estimación Directa Simplificada.',
    faqs: [
      {
        question: 'How does Spain Modelo 130 quarterly tax work for Autónomos?',
        answer: 'Autónomos without 70%+ Spanish IRPF client withholdings prepay 20% of cumulative net profit quarterly via Modelo 130, reconciled in the annual Renta return.',
      },
      {
        question: 'Is the Autónomo Cuota deductible?',
        answer: 'Yes—your monthly Seguridad Social RETA contributions count as a full deductible business expense before IRPF.',
      },
    ],
  },
  {
    slug: 'belgium',
    country: 'Belgium',
    localTerm: 'Zelfstandige Sociale Bijdragen & Personenbelasting',
    defaultCurrency: 'EUR',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 38,
    defaultRevenue: 85000,
    defaultExpenses: 14000,
    deadlineNote: 'Quarterly sociale bijdragen (~20.5% on net income) + Voorafbetalingen (VA1–VA4: Apr 10, Jul 10, Oct 10, Dec 20) prevent Belgian tax surcharges.',
    deductionTip: 'Use VAPZ (Vrij Aanvullend Pensioen voor Zelfstandigen) contributions to lower both net taxable income AND future sociale bijdragen simultaneously.',
    faqs: [
      {
        question: 'Why do Belgian freelancers make Voorafbetalingen every quarter?',
        answer: 'Prepaying estimated income tax across Apr 10, Jul 10, Oct 10, and Dec 20 avoids the ~6.75%–9% federal tax surcharge levied for no prepayments.',
      },
      {
        question: 'What are Belgian social security contributions for hoofdberoep?',
        answer: 'Main-occupation freelancers pay roughly 20.5% on net taxable income up to the ceiling (~€73k), plus small fund admin fees—fully tax-deductible.',
      },
    ],
  },
  {
    slug: 'poland',
    country: 'Poland',
    localTerm: 'JDG PIT Ryczałt / Liniowy 19% & ZUS',
    defaultCurrency: 'PLN',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 22,
    defaultRevenue: 240000,
    defaultExpenses: 24000,
    deadlineNote: 'Monthly PIT and ZUS (social + health składka zdrowotna) payments are due by the 20th of the following month (annual PIT-36/PIT-28 by April 30).',
    deductionTip: 'IT developers and engineers frequently compare 12% Ryczałt (no cost deductions) vs. 19% Podatek Liniowy + IP Box (5%) when R&D expenses matter.',
    faqs: [
      {
        question: 'What is the deadline for Polish JDG monthly ZUS and PIT?',
        answer: 'Monthly ZUS social/health contributions and PIT advances are generally due by the 20th of each following month.',
      },
      {
        question: 'Can you deduct business expenses under Ryczałt in Poland?',
        answer: 'No—Ryczałt taxes gross revenue at fixed category rates (e.g., 12% IT dev, 15% consulting, 8.5% services) without cost deductions, whereas Podatek Liniowy 19% taxes net profit.',
      },
    ],
  },
  {
    slug: 'ireland',
    country: 'Ireland',
    localTerm: 'Revenue Form 11 Income Tax, USC & Class S PRSI',
    defaultCurrency: 'EUR',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 31,
    defaultRevenue: 90000,
    defaultExpenses: 11000,
    deadlineNote: 'Pay and File deadline for Form 11 + Preliminary Tax is October 31 (mid-November for ROS online filers).',
    deductionTip: 'Factor 20%/40% Income Tax brackets alongside Universal Social Charge (USC) and 4.1%+ Class S PRSI—pension PRSA contributions save tax at your marginal rate.',
    faqs: [
      {
        question: 'How does Irish Preliminary Tax work on Form 11?',
        answer: 'By October 31 / mid-November via ROS, self-employed contractors settle last year’s balance AND prepay current-year Preliminary Tax (100% of prior year or 90% of current year).',
      },
      {
        question: 'Do Irish sole traders pay PRSI?',
        answer: 'Yes—self-employed individuals pay Class S PRSI (4.1%+), contributing toward State Pension eligibility.',
      },
    ],
  },
  {
    slug: 'switzerland',
    country: 'Switzerland',
    localTerm: 'Einzelfirma AHV/IV/EO & Kantons-/Bundessteuer',
    defaultCurrency: 'CHF',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 22,
    defaultRevenue: 140000,
    defaultExpenses: 18000,
    deadlineNote: 'Cantonal/municipal tax filings generally run March 31 (extensions available); AHV Ausgleichskasse bills quarterly installments.',
    deductionTip: 'Self-employed persons without a BVG pension fund can contribute up to 20% of net earned income into Pillar 3a (tax-deductible up to annual statutory cap).',
    faqs: [
      {
        question: 'How much are AHV/IV/EO social contributions for Swiss freelancers?',
        answer: 'Self-employed workers generally pay ~10% of net business income above the full threshold to the AHV compensation fund (reduced scale below CHF 60,500).',
      },
      {
        question: 'Why does effective income tax vary across Switzerland?',
        answer: 'Swiss tax combines federal tax plus widely varying Cantonal and Municipal (Gemeinde) multipliers—Zug, Schwyz, and Zurich carry dramatically different effective burdens.',
      },
    ],
  },
  {
    slug: 'india',
    country: 'India',
    localTerm: 'Section 44ADA Presumptive Tax (50% Profit) & Advance Tax',
    defaultCurrency: 'INR',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 15,
    defaultRevenue: 2400000,
    defaultExpenses: 300000,
    deadlineNote: 'Section 44ADA taxpayers pay 100% Advance Tax by March 15 (other businesses pay quarterly Jun 15, Sep 15, Dec 15, Mar 15); ITR due July 31.',
    deductionTip: 'Eligible professionals (tech, design, consulting under ₹75L digital receipts) can declare flat 50% taxable profit under Section 44ADA without detailed bookkeeping audits.',
    faqs: [
      {
        question: 'How does Section 44ADA cut taxes for Indian freelancers?',
        answer: 'Under Section 44ADA (limit up to ₹75 lakh when 95%+ receipts are digital), only 50% of gross receipts are taxed as profit without maintaining complex audit ledgers.',
      },
      {
        question: 'What about GST on software exports from India?',
        answer: 'Zero-rated export of services under a free annual Letter of Undertaking (LUT) lets freelancers export to US/EU clients at 0% GST above the ₹20 lakh threshold.',
      },
    ],
  },
  {
    slug: 'singapore',
    country: 'Singapore',
    localTerm: 'IRAS Sole Proprietor Income Tax & CPF MediSave',
    defaultCurrency: 'SGD',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 12,
    defaultRevenue: 120000,
    defaultExpenses: 12000,
    deadlineNote: 'IRAS Form B/B1 e-filing closes April 18 each year; CPF MediSave contributions apply once annual Net Trade Income exceeds S$6,000.',
    deductionTip: 'Singapore has zero capital gains tax and low progressive resident rates (0% up to S$20k, ~7%–15% middle bands), making expense + CPF MediSave tracking straightforward.',
    faqs: [
      {
        question: 'Does Singapore charge social security on freelancers beyond MediSave?',
        answer: 'Self-employed persons in Singapore must contribute mandatory CPF MediSave (up to statutory ceiling), while Ordinary/Special Account contributions remain optional.',
      },
      {
        question: 'When does IRAS GST apply to Singapore freelancers?',
        answer: 'Compulsory 9% GST registration triggers only if taxable turnover exceeds S$1 million over 12 months.',
      },
    ],
  },
  {
    slug: 'united-arab-emirates',
    country: 'United Arab Emirates',
    localTerm: '0% Personal Income Tax / UAE Freelance Permit & Corporate Tax Threshold',
    defaultCurrency: 'AED',
    regimeMode: 'custom',
    defaultIncomeTaxPct: 0,
    defaultRevenue: 450000,
    defaultExpenses: 40000,
    deadlineNote: 'UAE levies 0% personal income tax; FTA Corporate Tax (9% above AED 375,000 net profit) triggers only above AED 1,000,000 annual business turnover for natural persons.',
    deductionTip: 'Factor annual freelance visa / free-zone license fees and mandatory UAE VAT registration (5% above AED 375,000 domestic taxable supplies; export services outside GCC are typically 0%-rated).',
    faqs: [
      {
        question: 'Do freelancers in Dubai / UAE pay 0% income tax?',
        answer: 'Yes—personal freelance income remains at 0% tax, and UAE Corporate Tax (9% over AED 375k profit) applies to individuals only when annual business turnover crosses AED 1,000,000.',
      },
      {
        question: 'When must UAE freelancers register for 5% VAT?',
        answer: 'Mandatory FTA VAT registration applies once taxable supplies and imports exceed AED 375,000 over any 12-month period.',
      },
    ],
  },
];
