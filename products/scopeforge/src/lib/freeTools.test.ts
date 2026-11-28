import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDepositKillFee,
  calculateLateFee,
  calculateMilestoneSchedule,
  calculateProjectProfitMargin,
  calculateProjectTimeline,
  calculateRetainerTiers,
  generateContractMarkdown,
  generateNdaMarkdown,
} from './freeTools.ts';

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
