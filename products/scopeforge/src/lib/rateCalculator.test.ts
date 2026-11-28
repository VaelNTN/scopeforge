import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFreelanceRates } from './rateCalculator.ts';

test('calculateFreelanceRates factors tax reserve, overhead, vacation, and utilization buffer', () => {
  const res = calculateFreelanceRates({
    targetNetIncome: 90000,
    utilizationPct: 60,
    vacationWeeks: 4,
    annualOverhead: 6000,
    taxReservePct: 25,
  });

  // 48 working weeks * 40h * 0.60 = 1,152 billable hours
  assert.equal(res.workingWeeks, 48);
  assert.equal(res.billableHoursPerYear, 1152);
  // Gross needed = 90000 / 0.75 + 6000 = 126000
  assert.equal(res.grossRevenueNeeded, 126000);
  // Min hourly = ceil(126000 / 1152) = 110; Recommended = ceil(110 * 1.2) = 132
  assert.equal(res.minHourlyRate, 110);
  assert.equal(res.recommendedHourlyRate, 132);
  assert.equal(res.dayRate, 1056);
  assert.equal(res.project40hQuote, 5280);
});
