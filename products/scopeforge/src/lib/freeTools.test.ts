import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateLateFee, calculateRetainerTiers } from './freeTools.ts';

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
