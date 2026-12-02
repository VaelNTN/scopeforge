import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildOnboardingChecklist,
  buildProposalDraft,
  buildQuoteMarkdown,
  calculateBreakEven,
  calculateCrossBorderFx,
  calculateDepositKillFee,
  calculateFreelanceTax,
  calculateHourlyToSalary,
  calculateLateFee,
  calculateMilestoneSchedule,
  calculatePlatformFee,
  calculateProjectPricing,
  calculateProjectProfitMargin,
  calculateProjectTimeline,
  calculateQuoteTotals,
  calculateRetainerTiers,
  calculateTimesheet,
  calculateUs1099StateTax,
  calculateVatGst,
  generateContractMarkdown,
  generateNdaMarkdown,
} from './freeTools.ts';
import { CURRENCIES } from '../data/currencies.ts';
import { NICHES } from '../data/niches.ts';
import { VAT_COUNTRIES } from '../data/vatCountries.ts';
import { FREELANCE_ROLES } from '../data/freelanceRoles.ts';
import { LOCALIZED_TOOLS, LOCALE_HUBS } from '../data/locales.ts';
import { US_STATES } from '../data/usStates.ts';
import { FEE_PLATFORMS } from '../data/feePlatforms.ts';
import { CANADA_PROVINCES } from '../data/canadaProvinces.ts';
import { SALARY_CONVERSIONS } from '../data/salaryConversions.ts';
import { INVOICE_TEMPLATES } from '../data/invoiceTemplates.ts';
import { CONTRACT_TEMPLATES } from '../data/contractTemplates.ts';
import { PROPOSAL_TEMPLATES } from '../data/proposalTemplates.ts';
import { FREELANCE_TAX_COUNTRIES } from '../data/freelanceTaxCountries.ts';
import { NDA_TEMPLATES } from '../data/ndaTemplates.ts';
import { RETAINER_PACKAGES } from '../data/retainerPackages.ts';
import { US_1099_STATES } from '../data/us1099States.ts';
import { EMAIL_TEMPLATES } from '../data/emailTemplates.ts';
import { CURRENCY_CORRIDORS } from '../data/currencyCorridors.ts';

test('calculateRetainerTiers produces Bronze, Silver, and Gold monthly tiers with volume discounts', () => {
  const tiers = calculateRetainerTiers({ baseHourlyRate: 100, monthlyHours: 20, discountPct: 10 });
  assert.equal(tiers.length, 3);
  assert.equal(tiers[0].hours, 12);
  assert.equal(tiers[0].monthlyPrice, 1200);
  assert.equal(tiers[1].hours, 20);
  assert.equal(tiers[1].effectiveHourlyRate, 90);
  assert.equal(tiers[1].monthlyPrice, 1800);
  assert.equal(tiers[2].hours, 30);
  assert.equal(tiers[2].effectiveHourlyRate, 85);
  assert.equal(tiers[2].monthlyPrice, 2550);
  assert.equal(tiers[2].annualValue, 30600);
});

test('calculateLateFee calculates flat fee + prorated monthly interest accurately', () => {
  const zeroDays = calculateLateFee({ invoiceAmount: 3000, daysOverdue: 0, monthlyInterestPct: 1.5, flatFee: 50 });
  assert.equal(zeroDays.totalLateFee, 0);
  assert.equal(zeroDays.newTotalDue, 3000);

  const overdue = calculateLateFee({ invoiceAmount: 3000, daysOverdue: 30, monthlyInterestPct: 2, flatFee: 50 });
  assert.equal(overdue.interestAccrued, 60);
  assert.equal(overdue.totalLateFee, 110);
  assert.equal(overdue.newTotalDue, 3110);
});

test('generateContractMarkdown formats fees, deposit split, IP transfer, and kill fee', () => {
  const md = generateContractMarkdown({
    providerName: 'Northstar Studio',
    clientName: 'Acme Corp',
    projectTitle: 'Shopify Plus Replatform',
    currency: 'USD',
    fee: 6000,
    depositPct: 50,
    revisionRounds: 2,
    killFeePct: 25,
    governingLaw: 'State of New York',
  });
  assert.match(md, /Northstar Studio/);
  assert.match(md, /Acme Corp/);
  assert.match(md, /\$6,000\.00/);
  assert.match(md, /\$3,000\.00/);
  assert.match(md, /25% cancellation kill fee/);
  assert.match(md, /State of New York/);
});

test('generateNdaMarkdown handles both mutual and one-way confidentiality terms', () => {
  const mutual = generateNdaMarkdown({
    disclosingParty: 'Studio Alpha',
    receivingParty: 'Beta Health',
    type: 'mutual',
    purpose: 'AI architecture review',
    termYears: 3,
    governingLaw: 'England and Wales',
  });
  assert.match(mutual, /Mutual Non-Disclosure Agreement/);
  assert.match(mutual, /apply equally to Confidential Information shared by either party/);
  assert.match(mutual, /3 year\(s\)/);

  const oneWay = generateNdaMarkdown({
    disclosingParty: 'Beta Health',
    receivingParty: 'Contractor',
    type: 'one-way',
    purpose: 'security audit',
    termYears: 2,
    governingLaw: 'Delaware',
  });
  assert.match(oneWay, /One-Way Non-Disclosure Agreement/);
  assert.match(oneWay, /disclosed by \*\*Beta Health\*\* to \*\*Contractor\*\*/);
});

test('calculateProjectTimeline skips weekends accurately across phases', () => {
  // 2026-11-30 is Monday
  const res = calculateProjectTimeline({
    startDate: '2026-11-30',
    phases: [
      { name: 'Discovery', days: 3 }, // Mon Nov 30 - Wed Dec 02
      { name: 'Build Sprint', days: 4 }, // Thu Dec 03, Fri Dec 04, Mon Dec 07, Tue Dec 08
    ],
  });
  assert.equal(res.totalBusinessDays, 7);
  assert.equal(res.phases[0].startDate, '2026-11-30');
  assert.equal(res.phases[0].endDate, '2026-12-02');
  assert.equal(res.phases[1].startDate, '2026-12-03');
  assert.equal(res.phases[1].endDate, '2026-12-08');
  assert.equal(res.estimatedLaunchDate, '2026-12-08');
});

test('calculateProjectProfitMargin computes cost, net profit, margin %, and health status', () => {
  const res = calculateProjectProfitMargin({
    fixedFee: 10000,
    teamHours: 40,
    internalHourlyCost: 75,
    contractorCosts: 1500,
    softwareOverhead: 500,
  });
  assert.equal(res.totalCost, 5000);
  assert.equal(res.netProfit, 5000);
  assert.equal(res.marginPct, 50);
  assert.equal(res.effectiveHourlyRate, 200);
  assert.equal(res.status, 'healthy');
});

test('calculateMilestoneSchedule splits totals accurately with final rounding reconciliation', () => {
  const rows = calculateMilestoneSchedule({ totalFee: 3333.33, preset: '40-30-30' });
  assert.equal(rows.length, 3);
  const sum = Number((rows[0].amount + rows[1].amount + rows[2].amount).toFixed(2));
  assert.equal(sum, 3333.33);
});

test('calculateDepositKillFee calculates kickoff deposit and cancellation payout protection', () => {
  const res = calculateDepositKillFee({
    projectFee: 8000,
    depositPct: 50,
    killFeePct: 25,
    completedPct: 50,
  });
  assert.equal(res.depositAmount, 4000);
  assert.equal(res.remainingBalance, 4000);
  assert.equal(res.killFeeAmount, 1000);
  assert.equal(res.terminationPayout, 5000);
});

test('buildProposalDraft formats client proposal with deliverables and milestone deposit split', () => {
  const md = buildProposalDraft({
    studioName: 'Northstar Studio',
    clientName: 'Acme Corp',
    projectTitle: 'Webflow Redesign',
    currency: 'USD',
    fee: 8000,
    timelineWeeks: 4,
    summary: 'Boost landing conversion.',
    deliverablesText: 'Wireframes\nWebflow Build',
    depositPct: 50,
  });
  assert.match(md, /PROJECT PROPOSAL: WEBFLOW REDESIGN/);
  assert.match(md, /Acme Corp/);
  assert.match(md, /\$8,000\.00/);
  assert.match(md, /\$4,000\.00/);
  assert.match(md, /1\. Wireframes/);
});

test('calculateFreelanceTax computes US self-employment tax, quarterly reserve, and take-home net', () => {
  const res = calculateFreelanceTax({
    annualRevenue: 120000,
    deductibleExpenses: 20000,
    mode: 'us-se',
    incomeTaxPct: 18,
  });
  assert.equal(res.netProfit, 100000);
  assert.equal(res.seTax, 14129.55);
  assert.ok(res.quarterlyReserve > 7000);
  assert.equal(res.totalTax, Number((res.seTax + res.incomeTax).toFixed(2)));
  assert.equal(res.takeHomeNet, Number((res.netProfit - res.totalTax).toFixed(2)));
});

test('calculateProjectPricing anchors 3 tiers above the hourly floor', () => {
  const res = calculateProjectPricing({
    estimatedHours: 40,
    baseHourlyRate: 125,
    estimatedClientValue: 50000,
  });
  assert.equal(res.hourlyFloor, 5000);
  assert.equal(res.tiers.length, 3);
  assert.ok(res.tiers[0].price >= res.hourlyFloor);
  assert.ok(res.tiers[1].price > res.tiers[0].price);
  assert.ok(res.tiers[2].price > res.tiers[1].price);
});

test('buildOnboardingChecklist toggles sections cleanly and includes single approver', () => {
  const md = buildOnboardingChecklist({
    clientName: 'Beta Labs',
    projectTitle: 'API Migration',
    kickoffDate: '2026-12-07',
    approverName: 'Alex Rivera',
    includeBilling: true,
    includeAccess: false,
    includeComm: true,
  });
  assert.match(md, /Beta Labs/);
  assert.match(md, /Alex Rivera/);
  assert.match(md, /Commercial & Kickoff Clearance/);
  assert.doesNotMatch(md, /Technical Access & Brand Assets/);
  assert.match(md, /Communication SLA/);
});

test('calculateHourlyToSalary converts hourly rate into billable gross and W-2 equivalent', () => {
  const res = calculateHourlyToSalary({
    hourlyRate: 100,
    hoursPerWeek: 40,
    billableWeeksPerYear: 48,
    unbillablePct: 25,
    freelanceOverheadPct: 15,
  });
  assert.equal(res.dailyRate8h, 800);
  assert.equal(res.billableHoursPerWeek, 30);
  assert.equal(res.effectiveBillableHoursPerYear, 1440);
  assert.equal(res.annualGross, 144000);
  assert.equal(res.monthlyGross, 12000);
  assert.equal(res.equivalentW2Salary, 122400);
});

test('calculateVatGst supports forward add and reverse remove tax extraction', () => {
  const added = calculateVatGst({ amount: 1000, taxRatePct: 21, mode: 'add' });
  assert.equal(added.netAmount, 1000);
  assert.equal(added.taxAmount, 210);
  assert.equal(added.grossAmount, 1210);

  const removed = calculateVatGst({ amount: 1210, taxRatePct: 21, mode: 'remove' });
  assert.equal(removed.netAmount, 1000);
  assert.equal(removed.taxAmount, 210);
  assert.equal(removed.grossAmount, 1210);
});

test('calculateQuoteTotals and buildQuoteMarkdown handle discounts, taxes, and JPY zero decimals', () => {
  const totals = calculateQuoteTotals({
    items: [
      { title: 'Architecture', qty: 1, unitPrice: 100000 },
      { title: 'QA Sprint', qty: 2, unitPrice: 25000 },
    ],
    discountPct: 10,
    taxPct: 10,
  });
  assert.equal(totals.subtotal, 150000);
  assert.equal(totals.discountAmount, 15000);
  assert.equal(totals.taxableSubtotal, 135000);
  assert.equal(totals.taxAmount, 13500);
  assert.equal(totals.grandTotal, 148500);

  const md = buildQuoteMarkdown({
    studioName: 'Tokyo Craft',
    clientName: 'Kumo KK',
    projectTitle: 'API Portal',
    currency: 'JPY',
    items: [{ title: 'Architecture', qty: 1, unitPrice: 100000 }],
    taxPct: 10,
  });
  assert.match(md, /¥110,000/);
  assert.doesNotMatch(md, /¥110,000\.00/);
});

test('calculateTimesheet deducts unpaid breaks and splits regular vs overtime pay', () => {
  const res = calculateTimesheet({
    hourlyRate: 80,
    overtimeThresholdHours: 40,
    overtimeMultiplier: 1.5,
    days: [
      { label: 'Mon', hours: 9, breakMinutes: 30 },
      { label: 'Tue', hours: 9, breakMinutes: 30 },
      { label: 'Wed', hours: 9, breakMinutes: 30 },
      { label: 'Thu', hours: 9, breakMinutes: 30 },
      { label: 'Fri', hours: 10, breakMinutes: 0 },
    ],
  });
  // 4*8.5 + 10 = 44h total -> 40 regular, 4 overtime
  assert.equal(res.totalBillableHours, 44);
  assert.equal(res.totalRegularHours, 40);
  assert.equal(res.totalOvertimeHours, 4);
  assert.equal(res.regularPay, 3200);
  assert.equal(res.overtimePay, 480);
  assert.equal(res.totalPay, 3680);
});

test('VAT_COUNTRIES has 30 unique slugs with valid ISO currency codes', () => {
  assert.equal(VAT_COUNTRIES.length, 30);
  const slugs = new Set(VAT_COUNTRIES.map((c) => c.slug));
  assert.equal(slugs.size, 30);
  const currencyCodes = new Set(CURRENCIES.map((c) => c.code));
  for (const c of VAT_COUNTRIES) {
    assert.ok(currencyCodes.has(c.currency), `Invalid VAT currency ${c.currency} for ${c.slug}`);
    assert.ok(c.altRates.length >= 1, `Missing altRates for ${c.slug}`);
  }
});

test('FREELANCE_ROLES has 30 unique slugs, increasing tiers, and valid niche template slugs', () => {
  assert.equal(FREELANCE_ROLES.length, 30);
  const slugs = new Set(FREELANCE_ROLES.map((r) => r.slug));
  assert.equal(slugs.size, 30);
  const nicheSlugs = new Set(NICHES.map((n) => n.slug));
  for (const r of FREELANCE_ROLES) {
    assert.ok(r.juniorHourlyUsd < r.midHourlyUsd, `${r.slug}: junior < mid`);
    assert.ok(r.midHourlyUsd < r.seniorHourlyUsd, `${r.slug}: mid < senior`);
    assert.ok(r.seniorHourlyUsd < r.principalHourlyUsd, `${r.slug}: senior < principal`);
    assert.ok(r.relatedTemplateSlugs.length >= 2, `${r.slug}: relatedTemplateSlugs`);
    for (const tplSlug of r.relatedTemplateSlugs) {
      assert.ok(nicheSlugs.has(tplSlug), `${r.slug}: missing template slug ${tplSlug}`);
    }
  }
});

test('LOCALE_HUBS (17 languages) and LOCALIZED_TOOLS (68 localized pages) have valid paths and ISO currencies', () => {
  assert.equal(LOCALE_HUBS.length, 17);
  assert.equal(LOCALIZED_TOOLS.length, 68);
  const currencyCodes = new Set(CURRENCIES.map((c) => c.code));
  const paths = new Set(LOCALIZED_TOOLS.map((t) => `${t.lang}/${t.tool}`));
  assert.equal(paths.size, 68);
  for (const h of LOCALE_HUBS) {
    assert.ok(currencyCodes.has(h.defaultCurrency));
  }
  for (const t of LOCALIZED_TOOLS) {
    assert.ok(currencyCodes.has(t.defaultCurrency));
    assert.ok(['vat', 'hourly', 'quote', 'invoice'].includes(t.kind));
  }
});

test('calculateBreakEven computes required revenue, break-even hours, and monthly surplus', () => {
  const res = calculateBreakEven({
    monthlyOverhead: 1200,
    monthlyTargetTakeHome: 6000,
    taxReservePct: 25,
    billableRatePerHour: 100,
    billableHoursPerMonth: 110,
  });
  // 1200 + 6000 / 0.75 = 9200 -> 92 hours -> 110*100 = 11000 -> +1800 surplus
  assert.equal(res.requiredPreTaxRevenue, 9200);
  assert.equal(res.breakEvenHoursPerMonth, 92);
  assert.equal(res.projectedRevenue, 11000);
  assert.equal(res.projectedMonthlySurplus, 1800);
  assert.equal(res.status, 'profitable');
});

test('US_STATES has 51 unique entries (50 states + DC) with valid tax rates and USD presets', () => {
  assert.equal(US_STATES.length, 51);
  const slugs = new Set(US_STATES.map((s) => s.slug));
  const abbrs = new Set(US_STATES.map((s) => s.abbr));
  assert.equal(slugs.size, 51);
  assert.equal(abbrs.size, 51);
  for (const s of US_STATES) {
    assert.ok(s.stateRate >= 0 && s.stateRate <= 10, `${s.slug}: invalid stateRate ${s.stateRate}`);
    assert.ok(s.avgCombinedRate >= 0 && s.avgCombinedRate <= 15, `${s.slug}: invalid avgCombinedRate ${s.avgCombinedRate}`);
    assert.ok(s.presets.length >= 2, `${s.slug}: missing presets`);
    assert.ok(s.faqs.length >= 2, `${s.slug}: missing faqs`);
    for (const p of s.presets) {
      assert.equal(p.currency, 'USD', `${s.slug}: preset currency must be USD`);
    }
  }
});

test('calculatePlatformFee computes forward fees, reverse target-net gross charge, and fee caps accurately', () => {
  const fwd = calculatePlatformFee({ amount: 100, feePct: 2.9, fixedFee: 0.3, mode: 'charge' });
  assert.equal(fwd.grossCharge, 100);
  assert.equal(fwd.feeAmount, 3.2);
  assert.equal(fwd.netPayout, 96.8);
  assert.equal(fwd.effectiveFeePct, 3.2);

  const rev = calculatePlatformFee({ amount: 1000, feePct: 2.9, fixedFee: 0.3, mode: 'receive' });
  assert.equal(rev.grossCharge, 1030.18);
  assert.equal(rev.netPayout, 1000);
  assert.equal(rev.feeAmount, 30.18);

  const ach = calculatePlatformFee({ amount: 10000, feePct: 0.8, fixedFee: 0, mode: 'charge', feeCap: 5 });
  assert.equal(ach.feeAmount, 5);
  assert.equal(ach.netPayout, 9995);
});

test('FEE_PLATFORMS has 15 unique platforms with valid currencies, presets, and FAQs', () => {
  assert.equal(FEE_PLATFORMS.length, 15);
  const slugs = new Set(FEE_PLATFORMS.map((p) => p.slug));
  assert.equal(slugs.size, 15);
  const currencyCodes = new Set(CURRENCIES.map((c) => c.code));
  for (const p of FEE_PLATFORMS) {
    assert.ok(currencyCodes.has(p.defaultCurrency), `${p.slug}: invalid currency`);
    assert.ok(p.presets.length >= 2, `${p.slug}: presets < 2`);
    assert.ok(p.faqs.length >= 2, `${p.slug}: faqs < 2`);
    for (const pr of p.presets) {
      assert.ok(currencyCodes.has(pr.currency), `${p.slug}: preset invalid currency ${pr.currency}`);
    }
  }
});

test('CANADA_PROVINCES has 13 unique provinces/territories with valid rates and CAD presets', () => {
  assert.equal(CANADA_PROVINCES.length, 13);
  const slugs = new Set(CANADA_PROVINCES.map((p) => p.slug));
  const abbrs = new Set(CANADA_PROVINCES.map((p) => p.abbr));
  assert.equal(slugs.size, 13);
  assert.equal(abbrs.size, 13);
  for (const p of CANADA_PROVINCES) {
    assert.ok(p.totalRate >= 5 && p.totalRate <= 15, `${p.slug}: invalid rate ${p.totalRate}`);
    assert.ok(p.presets.length >= 2, `${p.slug}: presets < 2`);
    assert.ok(p.faqs.length >= 2, `${p.slug}: faqs < 2`);
    for (const pr of p.presets) {
      assert.equal(pr.currency, 'CAD', `${p.slug}: preset currency must be CAD`);
    }
  }
});

test('SALARY_CONVERSIONS has 25 unique entries (15 hourly + 10 annual) with consistent 2080h math', () => {
  assert.equal(SALARY_CONVERSIONS.length, 25);
  const slugs = new Set(SALARY_CONVERSIONS.map((s) => s.slug));
  assert.equal(slugs.size, 25);
  assert.equal(SALARY_CONVERSIONS.filter((s) => s.kind === 'hourly-to-annual').length, 15);
  assert.equal(SALARY_CONVERSIONS.filter((s) => s.kind === 'annual-to-hourly').length, 10);
  for (const s of SALARY_CONVERSIONS) {
    assert.ok(s.hourlyRate > 0, `${s.slug}: hourlyRate > 0`);
    assert.ok(s.annualFullTime > 0, `${s.slug}: annualFullTime > 0`);
    assert.ok(Math.abs(s.annualFullTime - s.hourlyRate * 2080) <= 25, `${s.slug}: 2080h reconciliation`);
    assert.ok(s.faqs.length >= 2, `${s.slug}: missing faqs`);
  }
});

test('INVOICE_TEMPLATES has 25 unique niches with valid currencies, items, and existing SOW slugs', () => {
  assert.equal(INVOICE_TEMPLATES.length, 25);
  const slugs = new Set(INVOICE_TEMPLATES.map((t) => t.slug));
  assert.equal(slugs.size, 25);
  const nicheSlugs = new Set(NICHES.map((n) => n.slug));
  const currencyCodes = new Set(CURRENCIES.map((c) => c.code));
  for (const t of INVOICE_TEMPLATES) {
    assert.ok(currencyCodes.has(t.defaultCurrency), `${t.slug}: invalid currency`);
    assert.ok(t.defaultItems.length >= 2, `${t.slug}: defaultItems < 2`);
    assert.ok(nicheSlugs.has(t.relatedSowSlug), `${t.slug}: missing relatedSowSlug ${t.relatedSowSlug}`);
    assert.ok(t.faqs.length >= 2, `${t.slug}: faqs < 2`);
  }
});

test('CONTRACT_TEMPLATES has 15 unique niches with valid terms and existing SOW slugs', () => {
  assert.equal(CONTRACT_TEMPLATES.length, 15);
  const slugs = new Set(CONTRACT_TEMPLATES.map((c) => c.slug));
  assert.equal(slugs.size, 15);
  const nicheSlugs = new Set(NICHES.map((n) => n.slug));
  for (const c of CONTRACT_TEMPLATES) {
    assert.ok(c.defaultDepositPct >= 10 && c.defaultDepositPct <= 100, `${c.slug}: deposit range`);
    assert.ok(c.defaultKillFeePct >= 10 && c.defaultKillFeePct <= 100, `${c.slug}: killFee range`);
    assert.ok(nicheSlugs.has(c.relatedSowSlug), `${c.slug}: missing relatedSowSlug ${c.relatedSowSlug}`);
    assert.ok(c.faqs.length >= 2, `${c.slug}: faqs < 2`);
  }
});

test('PROPOSAL_TEMPLATES has 20 unique niches with valid deliverables and existing SOW slugs', () => {
  assert.equal(PROPOSAL_TEMPLATES.length, 20);
  const slugs = new Set(PROPOSAL_TEMPLATES.map((p) => p.slug));
  assert.equal(slugs.size, 20);
  const nicheSlugs = new Set(NICHES.map((n) => n.slug));
  for (const p of PROPOSAL_TEMPLATES) {
    assert.ok(p.defaultFee > 0, `${p.slug}: fee > 0`);
    assert.ok(p.defaultDeliverables.length >= 3, `${p.slug}: deliverables >= 3`);
    assert.ok(nicheSlugs.has(p.relatedSowSlug), `${p.slug}: missing relatedSowSlug ${p.relatedSowSlug}`);
    assert.ok(p.faqs.length >= 2, `${p.slug}: faqs < 2`);
  }
});

test('FREELANCE_TAX_COUNTRIES has 15 unique countries with valid ISO currencies and rates', () => {
  assert.equal(FREELANCE_TAX_COUNTRIES.length, 15);
  const slugs = new Set(FREELANCE_TAX_COUNTRIES.map((c) => c.slug));
  assert.equal(slugs.size, 15);
  const currencyCodes = new Set(CURRENCIES.map((c) => c.code));
  for (const c of FREELANCE_TAX_COUNTRIES) {
    assert.ok(currencyCodes.has(c.defaultCurrency), `${c.slug}: invalid currency ${c.defaultCurrency}`);
    assert.ok(c.defaultIncomeTaxPct >= 0 && c.defaultIncomeTaxPct <= 55, `${c.slug}: tax rate range`);
    assert.ok(c.faqs.length >= 2, `${c.slug}: faqs < 2`);
  }
});

test('NDA_TEMPLATES has 15 unique entries with valid related contract slugs', () => {
  assert.equal(NDA_TEMPLATES.length, 15);
  const slugs = new Set(NDA_TEMPLATES.map((n) => n.slug));
  assert.equal(slugs.size, 15);
  const contractSlugs = new Set(CONTRACT_TEMPLATES.map((c) => c.slug));
  for (const n of NDA_TEMPLATES) {
    assert.ok(n.defaultTermYears >= 1 && n.defaultTermYears <= 10, `${n.slug}: termYears`);
    assert.ok(contractSlugs.has(n.relatedContractSlug), `${n.slug}: missing relatedContractSlug ${n.relatedContractSlug}`);
    assert.ok(n.faqs.length >= 2, `${n.slug}: faqs < 2`);
  }
});

test('RETAINER_PACKAGES has 25 unique niches with valid hourly rates and existing SOW slugs', () => {
  assert.equal(RETAINER_PACKAGES.length, 25);
  const slugs = new Set(RETAINER_PACKAGES.map((r) => r.slug));
  assert.equal(slugs.size, 25);
  const nicheSlugs = new Set(NICHES.map((n) => n.slug));
  for (const r of RETAINER_PACKAGES) {
    assert.ok(r.defaultHourlyRate >= 20, `${r.slug}: rate >= 20`);
    assert.ok(r.silverHours >= 5, `${r.slug}: silverHours >= 5`);
    assert.ok(nicheSlugs.has(r.relatedSowSlug), `${r.slug}: missing relatedSowSlug ${r.relatedSowSlug}`);
    assert.ok(r.faqs.length >= 2, `${r.slug}: faqs < 2`);
  }
});

test('calculateUs1099StateTax computes IRS 15.3% SE tax, half-SE deduction, federal and state taxes accurately', () => {
  const tx = calculateUs1099StateTax({
    annualRevenue: 100000,
    deductibleExpenses: 20000,
    federalIncomeTaxPct: 14,
    stateIncomeTaxPct: 0,
  });
  assert.equal(tx.netProfit, 80000);
  // 80000 * 0.9235 * 0.153 = 11303.64
  assert.equal(tx.selfEmploymentTax, 11303.64);
  assert.equal(tx.stateIncomeTax, 0);
  assert.ok(tx.quarterlyPayment > 5000 && tx.takeHomeNet > 55000);

  const ca = calculateUs1099StateTax({
    annualRevenue: 100000,
    deductibleExpenses: 20000,
    federalIncomeTaxPct: 14,
    stateIncomeTaxPct: 6.5,
  });
  assert.ok(ca.stateIncomeTax > 4500);
  assert.ok(ca.totalTax > tx.totalTax);
});

test('US_1099_STATES covers all 50 states plus DC (51 unique slugs)', () => {
  assert.equal(US_1099_STATES.length, 51);
  assert.equal(new Set(US_1099_STATES.map((s) => s.slug)).size, 51);
  assert.equal(new Set(US_1099_STATES.map((s) => s.abbr)).size, 51);
  for (const s of US_1099_STATES) {
    assert.ok(s.topRate >= 0 && s.topRate <= 15, `${s.slug}: topRate`);
    assert.ok(s.faqs.length >= 2, `${s.slug}: faqs`);
  }
});

test('EMAIL_TEMPLATES has 30 unique freelance email templates with placeholders and FAQs', () => {
  assert.equal(EMAIL_TEMPLATES.length, 30);
  assert.equal(new Set(EMAIL_TEMPLATES.map((e) => e.slug)).size, 30);
  for (const e of EMAIL_TEMPLATES) {
    assert.ok(e.defaultBody.includes('{{client}}'), `${e.slug}: missing {{client}}`);
    assert.ok(e.defaultBody.includes('{{sender}}'), `${e.slug}: missing {{sender}}`);
    assert.ok(e.faqs.length >= 2, `${e.slug}: faqs`);
  }
});

test('calculateCrossBorderFx compares Wise, Bank Wire, and PayPal payouts accurately', () => {
  const res = calculateCrossBorderFx({ invoiceAmount: 5000, midMarketRate: 0.92 });
  assert.equal(res.midMarketTarget, 4600);
  assert.equal(res.providers.length, 3);
  assert.ok(res.providers[0].receivedTarget > res.providers[2].receivedTarget);
  assert.ok(res.maxSavingsTarget > 150);
});

test('CURRENCY_CORRIDORS has 40 unique billing corridors with valid ISO codes', () => {
  assert.equal(CURRENCY_CORRIDORS.length, 40);
  assert.equal(new Set(CURRENCY_CORRIDORS.map((c) => c.slug)).size, 40);
  const currencyCodes = new Set(CURRENCIES.map((c) => c.code));
  for (const c of CURRENCY_CORRIDORS) {
    assert.ok(currencyCodes.has(c.fromCode), `${c.slug}: invalid fromCode ${c.fromCode}`);
    assert.ok(currencyCodes.has(c.toCode), `${c.slug}: invalid toCode ${c.toCode}`);
    assert.ok(c.referenceRate > 0, `${c.slug}: positive referenceRate`);
    assert.ok(c.faqs.length >= 2, `${c.slug}: faqs`);
  }
});
