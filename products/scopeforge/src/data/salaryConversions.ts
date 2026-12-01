export interface SalaryConversion {
  slug: string;
  kind: 'hourly-to-annual' | 'annual-to-hourly';
  hourlyRate: number;
  annualFullTime: number;
  label: string;
  headline: string;
  seoTitle: string;
  metaDescription: string;
  daily8h: number;
  weekly40h: number;
  biweekly: number;
  monthly: number;
  freelanceRealisticAnnual: number;
  freelanceW2Equivalent: number;
  contractorRecommendedHourly: number;
  faqs: Array<{ question: string; answer: string }>;
}

function fmtUsd(val: number, decimals = 0): string {
  return '$' + val.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function makeHourlyEntry(rate: number): SalaryConversion {
  const annualFullTime = Math.round(rate * 2080);
  const daily8h = Number((rate * 8).toFixed(2));
  const weekly40h = Number((rate * 40).toFixed(2));
  const biweekly = Number((rate * 80).toFixed(2));
  const monthly = Number((annualFullTime / 12).toFixed(2));
  const freelanceRealisticAnnual = Math.round(rate * 32 * 48);
  const freelanceW2Equivalent = Math.round(freelanceRealisticAnnual * 0.85);
  const contractorRecommendedHourly = Math.round(annualFullTime / (1536 * 0.85));

  return {
    slug: `${rate}-an-hour`,
    kind: 'hourly-to-annual',
    hourlyRate: rate,
    annualFullTime,
    label: `$${rate}/hr → ${fmtUsd(annualFullTime)}/yr`,
    headline: `$${rate} an Hour Is ${fmtUsd(annualFullTime)} a Year`,
    seoTitle: `$${rate} an Hour Is How Much a Year? (${fmtUsd(annualFullTime)}/yr Breakdown) | ScopeForge`,
    metaDescription: `$${rate}/hr equals ${fmtUsd(annualFullTime)} per year full-time (2,080 hrs), ${fmtUsd(monthly, 2)}/month, or ${fmtUsd(freelanceRealisticAnnual)}/yr realistically at 32 billable hrs/wk.`,
    daily8h,
    weekly40h,
    biweekly,
    monthly,
    freelanceRealisticAnnual,
    freelanceW2Equivalent,
    contractorRecommendedHourly,
    faqs: [
      {
        question: `How much is $${rate} an hour per month and bi-weekly before taxes?`,
        answer: `At 40 hours per week (2,080 hours/year), $${rate}/hr equals ${fmtUsd(biweekly)} bi-weekly (80 hours), ${fmtUsd(monthly, 2)} per month on average (${fmtUsd(annualFullTime)} ÷ 12), and ${fmtUsd(weekly40h)} per week before taxes.`,
      },
      {
        question: `What 1099 freelance rate equals a ${fmtUsd(annualFullTime)} W-2 salary?`,
        answer: `After factoring 20% non-billable sales/admin time (1,536 billable hours across 48 weeks) and 15% self-employment overhead, an independent contractor typically charges around $${contractorRecommendedHourly}/hr to match a ${fmtUsd(annualFullTime)} salaried W-2 package.`,
      },
    ],
  };
}

function makeAnnualEntry(kValue: number): SalaryConversion {
  const annualFullTime = kValue * 1000;
  const hourlyRate = Number((annualFullTime / 2080).toFixed(2));
  const daily8h = Number((hourlyRate * 8).toFixed(2));
  const weekly40h = Number((annualFullTime / 52).toFixed(2));
  const biweekly = Number((annualFullTime / 26).toFixed(2));
  const monthly = Number((annualFullTime / 12).toFixed(2));
  const freelanceRealisticAnnual = Math.round(hourlyRate * 32 * 48);
  const freelanceW2Equivalent = Math.round(freelanceRealisticAnnual * 0.85);
  const contractorRecommendedHourly = Math.round(annualFullTime / (1536 * 0.85));

  return {
    slug: `${kValue}k-a-year`,
    kind: 'annual-to-hourly',
    hourlyRate,
    annualFullTime,
    label: `$${kValue}k/yr → $${hourlyRate.toFixed(2)}/hr`,
    headline: `${fmtUsd(annualFullTime)} a Year Is $${hourlyRate.toFixed(2)} an Hour`,
    seoTitle: `${fmtUsd(annualFullTime)} a Year Is How Much an Hour? ($${hourlyRate.toFixed(2)}/hr Breakdown) | ScopeForge`,
    metaDescription: `A ${fmtUsd(annualFullTime)} annual salary equals $${hourlyRate.toFixed(2)}/hr (2,080 hrs), ${fmtUsd(monthly, 2)}/month, or $${contractorRecommendedHourly}/hr as an independent 1099 contractor.`,
    daily8h,
    weekly40h,
    biweekly,
    monthly,
    freelanceRealisticAnnual,
    freelanceW2Equivalent,
    contractorRecommendedHourly,
    faqs: [
      {
        question: `How much is $${kValue},000 a year per month and bi-weekly before taxes?`,
        answer: `Dividing ${fmtUsd(annualFullTime)} by 12 months yields ${fmtUsd(monthly, 2)}/month, ${fmtUsd(biweekly, 2)} every two weeks (26 paychecks), and $${hourlyRate.toFixed(2)}/hr across a standard 2,080-hour work year.`,
      },
      {
        question: `What 1099 freelance rate equals a ${fmtUsd(annualFullTime)} W-2 salary?`,
        answer: `Because independent consultants cover self-employment taxes, health insurance, PTO, and ~20% unbillable business development (1,536 billable hrs/yr), matching ${fmtUsd(annualFullTime)} W-2 compensation requires roughly $${contractorRecommendedHourly}/hr.`,
      },
    ],
  };
}

const HOURLY_RATES = [15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 80, 100, 125, 150, 200];
const ANNUAL_SALARIES_K = [50, 60, 70, 75, 80, 90, 100, 120, 150, 200];

export const SALARY_CONVERSIONS: SalaryConversion[] = [
  ...HOURLY_RATES.map(makeHourlyEntry),
  ...ANNUAL_SALARIES_K.map(makeAnnualEntry),
];
