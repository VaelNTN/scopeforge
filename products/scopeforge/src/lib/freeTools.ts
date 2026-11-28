import { roundMoney } from './calculator.ts';

export interface RetainerTierInput {
  baseHourlyRate: number;
  monthlyHours: number;
  discountPct: number;
}

export interface RetainerTierResult {
  name: string;
  hours: number;
  effectiveHourlyRate: number;
  monthlyPrice: number;
  annualValue: number;
}

/** Generate 3-tier Bronze/Silver/Gold monthly retainer packages from hourly base rate and anchor volume. */
export function calculateRetainerTiers(input: RetainerTierInput): RetainerTierResult[] {
  const rate = Math.max(10, Number(input.baseHourlyRate) || 100);
  const hours = Math.max(4, Number(input.monthlyHours) || 20);
  const discount = Math.min(35, Math.max(0, Number(input.discountPct) || 0));

  const defs = [
    { name: 'Bronze (Maintenance)', mult: 0.6, tierDiscount: 0 },
    { name: 'Silver (Core Growth)', mult: 1.0, tierDiscount: discount },
    { name: 'Gold (Priority Dedicated)', mult: 1.5, tierDiscount: Math.min(35, discount + 5) },
  ];

  return defs.map((d) => {
    const tierHours = Math.max(2, Math.round(hours * d.mult));
    const effRate = roundMoney(rate * (1 - d.tierDiscount / 100));
    const monthlyPrice = roundMoney(tierHours * effRate);
    return {
      name: d.name,
      hours: tierHours,
      effectiveHourlyRate: effRate,
      monthlyPrice,
      annualValue: roundMoney(monthlyPrice * 12),
    };
  });
}

export interface LateFeeInput {
  invoiceAmount: number;
  daysOverdue: number;
  monthlyInterestPct: number;
  flatFee: number;
}

export interface LateFeeResult {
  flatFee: number;
  interestAccrued: number;
  totalLateFee: number;
  newTotalDue: number;
  dailyAccrual: number;
}

/** Calculate overdue invoice late fees, prorated daily compounding/simple interest, and updated balance due. */
export function calculateLateFee(input: LateFeeInput): LateFeeResult {
  const amount = Math.max(0, Number(input.invoiceAmount) || 0);
  const days = Math.max(0, Math.round(Number(input.daysOverdue) || 0));
  const monthlyPct = Math.max(0, Number(input.monthlyInterestPct) || 0);
  const flatFee = days > 0 ? roundMoney(Math.max(0, Number(input.flatFee) || 0)) : 0;

  const dailyAccrual = roundMoney(amount * (monthlyPct / 100 / 30));
  const interestAccrued = roundMoney(amount * (monthlyPct / 100) * (days / 30));
  const totalLateFee = roundMoney(flatFee + interestAccrued);
  const newTotalDue = roundMoney(amount + totalLateFee);

  return {
    flatFee,
    interestAccrued,
    totalLateFee,
    newTotalDue,
    dailyAccrual,
  };
}
