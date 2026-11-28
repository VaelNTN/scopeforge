import { roundMoney } from './calculator.ts';

export interface FreelanceRateInput {
  targetNetIncome: number;
  utilizationPct: number;
  vacationWeeks: number;
  annualOverhead: number;
  taxReservePct: number;
}

export interface FreelanceRateOutput {
  workingWeeks: number;
  billableHoursPerYear: number;
  grossRevenueNeeded: number;
  minHourlyRate: number;
  recommendedHourlyRate: number;
  dayRate: number;
  project40hQuote: number;
}

/** Calculate sustainable freelance hourly, day, and 40h project rates after overhead and tax reserves. */
export function calculateFreelanceRates(input: FreelanceRateInput): FreelanceRateOutput {
  const targetNet = Math.max(0, Number(input.targetNetIncome) || 0);
  const utilization = Math.min(95, Math.max(20, Number(input.utilizationPct) || 60));
  const vacationWeeks = Math.min(20, Math.max(0, Number(input.vacationWeeks) || 0));
  const overhead = Math.max(0, Number(input.annualOverhead) || 0);
  const taxPct = Math.min(55, Math.max(0, Number(input.taxReservePct) || 0));

  const workingWeeks = Math.max(1, 52 - vacationWeeks);
  const billableHoursPerYear = Math.max(1, Math.round(workingWeeks * 40 * (utilization / 100)));
  const taxDivisor = Math.max(0.25, 1 - taxPct / 100);
  const grossRevenueNeeded = roundMoney(targetNet / taxDivisor + overhead);
  const minHourlyRate = Math.ceil(grossRevenueNeeded / billableHoursPerYear);
  const recommendedHourlyRate = Math.ceil(minHourlyRate * 1.2);
  const dayRate = recommendedHourlyRate * 8;
  const project40hQuote = recommendedHourlyRate * 40;

  return {
    workingWeeks,
    billableHoursPerYear,
    grossRevenueNeeded,
    minHourlyRate,
    recommendedHourlyRate,
    dayRate,
    project40hQuote,
  };
}
