import { formatCurrency, roundMoney } from './calculator.ts';
import type { CurrencyCode } from '../data/types.ts';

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

export interface ContractInput {
  providerName: string;
  clientName: string;
  projectTitle: string;
  currency: CurrencyCode;
  fee: number;
  depositPct: number;
  revisionRounds: number;
  killFeePct: number;
  governingLaw: string;
}

/** Generate a print-ready freelance service agreement Markdown document with scope, IP transfer, and kill-fee protections. */
export function generateContractMarkdown(input: ContractInput): string {
  const provider = input.providerName.trim() || 'Independent Contractor';
  const client = input.clientName.trim() || 'Client Organization';
  const project = input.projectTitle.trim() || 'Consulting & Delivery Services';
  const fee = Math.max(0, roundMoney(Number(input.fee) || 0));
  const depositPct = Math.min(100, Math.max(0, Math.round(Number(input.depositPct) || 50)));
  const balancePct = 100 - depositPct;
  const depositAmt = roundMoney((fee * depositPct) / 100);
  const balanceAmt = roundMoney(fee - depositAmt);
  const revisions = Math.max(0, Math.round(Number(input.revisionRounds) || 2));
  const killPct = Math.min(100, Math.max(0, Math.round(Number(input.killFeePct) || 25)));
  const law = input.governingLaw.trim() || 'State of Delaware, USA';

  return `# Independent Contractor Service Agreement

**Project:** ${project}
**Service Provider ("Contractor"):** ${provider}
**Client ("Client"):** ${client}

## 1. Scope of Work & Deliverables
Contractor agrees to deliver the milestones and deliverables defined for **${project}** in good faith. Any work outside the documented deliverables requires a written Change Order signed by both parties before work begins.

## 2. Compensation & Payment Schedule
- **Total Fixed Project Fee:** ${formatCurrency(fee, input.currency)}
- **Initial Deposit (${depositPct}%):** ${formatCurrency(depositAmt, input.currency)} due prior to project kickoff.
- **Final Balance (${balancePct}%):** ${formatCurrency(balanceAmt, input.currency)} due Net-7 upon final milestone delivery.
- Overdue balances accrue 1.5% monthly interest (or maximum permitted under ${law}).

## 3. Revisions & Client Review Window
This engagement includes up to **${revisions} consolidated round(s) of revisions** per milestone. Client shall provide consolidated written feedback within 5 business days of each milestone submission. Client pauses exceeding 14 business days release Contractor's reserved sprint capacity.

## 4. Intellectual Property Ownership
Upon receipt of **100% full and cleared payment**, Contractor assigns to Client all worldwide copyright and IP rights in the final accepted deliverables (excluding Contractor's pre-existing frameworks and reusable utilities).

## 5. Early Termination (Kill Fee)
Either party may terminate this Agreement with 7 days written notice. Upon Client termination without material breach by Contractor, Client shall pay for all completed milestones plus a **${killPct}% cancellation kill fee** on remaining unbilled scope (${formatCurrency(roundMoney((fee * killPct) / 100), input.currency)} max on full contract value).

## 6. Limitation of Liability & Governing Law
Contractor's total cumulative liability under this Agreement shall not exceed the total fees actually paid by Client under this SOW. Governed by the laws of **${law}**.

---
**Accepted for ${client}:** _______________________   Date: __________
**Accepted for ${provider}:** _______________________   Date: __________`;
}

export interface NdaInput {
  disclosingParty: string;
  receivingParty: string;
  type: 'mutual' | 'one-way';
  purpose: string;
  termYears: number;
  governingLaw: string;
}

/** Generate a clean Mutual or One-Way Non-Disclosure Agreement (NDA) in Markdown. */
export function generateNdaMarkdown(input: NdaInput): string {
  const partyA = input.disclosingParty.trim() || 'Disclosing Party LLC';
  const partyB = input.receivingParty.trim() || 'Receiving Party Inc.';
  const purpose = input.purpose.trim() || 'evaluating and executing a proposed commercial consulting engagement';
  const years = Math.min(10, Math.max(1, Math.round(Number(input.termYears) || 2)));
  const law = input.governingLaw.trim() || 'State of Delaware, USA';
  const isMutual = input.type === 'mutual';

  return `# ${isMutual ? 'Mutual' : 'One-Way'} Non-Disclosure Agreement (NDA)

**Party A${isMutual ? ' (Mutual Discloser/Recipient)' : ' ("Disclosing Party")'}:** ${partyA}
**Party B${isMutual ? ' (Mutual Discloser/Recipient)' : ' ("Receiving Party")'}:** ${partyB}
**Evaluated Business Purpose:** ${purpose}

## 1. Definition of Confidential Information
"Confidential Information" includes non-public technical specifications, source code, product roadmaps, customer lists, financial models, pricing sheets, and commercial strategy shared in connection with **${purpose}**.
${isMutual ? 'Obligations apply equally to Confidential Information shared by either party.' : `Obligations apply to Confidential Information disclosed by **${partyA}** to **${partyB}**.`}

## 2. Standard Exclusions
Confidential Information does not include information that: (a) becomes publicly available without breach, (b) was lawfully known prior to disclosure, (c) is independently developed without reference to Confidential Information, or (d) is received lawfully from a third party without restriction.

## 3. Non-Use & Standard of Care
The Recipient shall use Confidential Information strictly for **${purpose}** and protect it with at least reasonable commercial care, restricting access to personnel and advisors bound by written confidentiality obligations.

## 4. Term & Survival
Confidentiality obligations remain in effect for **${years} year(s)** from the date of disclosure. Upon written request, Recipient will promptly return or destroy all copies of Confidential Information.

## 5. Governing Law
This NDA grants no license or IP transfer. Governed by the laws of **${law}**.

---
**${partyA}:** _______________________   Date: __________
**${partyB}:** _______________________   Date: __________`;
}

export interface TimelinePhaseInput {
  name: string;
  days: number;
}

export interface TimelineInput {
  startDate: string;
  phases: TimelinePhaseInput[];
}

export interface TimelinePhaseResult {
  name: string;
  days: number;
  startDate: string;
  endDate: string;
}

export interface TimelineResult {
  phases: TimelinePhaseResult[];
  totalBusinessDays: number;
  estimatedLaunchDate: string;
}

function parseUtcDate(raw: string): Date {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((raw || '').trim());
  if (!m) return new Date(Date.UTC(2026, 10, 30));
  return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
}

function formatUtcDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function nextWeekday(date: Date): Date {
  const d = new Date(date.getTime());
  while (d.getUTCDay() === 0 || d.getUTCDay() === 6) {
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return d;
}

function addBusinessDaysInclusive(start: Date, businessDays: number): Date {
  const count = Math.max(1, Math.round(businessDays));
  let cur = nextWeekday(start);
  let remaining = count - 1;
  while (remaining > 0) {
    cur.setUTCDate(cur.getUTCDate() + 1);
    if (cur.getUTCDay() !== 0 && cur.getUTCDay() !== 6) {
      remaining -= 1;
    }
  }
  return cur;
}

/** Calculate weekday-only sequential project milestone dates and estimated launch date. */
export function calculateProjectTimeline(input: TimelineInput): TimelineResult {
  let cursor = nextWeekday(parseUtcDate(input.startDate));
  const out: TimelinePhaseResult[] = [];
  let totalBusinessDays = 0;

  for (const rawPhase of input.phases) {
    const days = Math.max(1, Math.min(90, Math.round(Number(rawPhase.days) || 1)));
    const phaseStart = nextWeekday(cursor);
    const phaseEnd = addBusinessDaysInclusive(phaseStart, days);
    out.push({
      name: rawPhase.name.trim() || 'Delivery Phase',
      days,
      startDate: formatUtcDate(phaseStart),
      endDate: formatUtcDate(phaseEnd),
    });
    totalBusinessDays += days;
    const nextDay = new Date(phaseEnd.getTime());
    nextDay.setUTCDate(nextDay.getUTCDate() + 1);
    cursor = nextWeekday(nextDay);
  }

  return {
    phases: out,
    totalBusinessDays,
    estimatedLaunchDate: out.length ? out[out.length - 1].endDate : formatUtcDate(cursor),
  };
}

export interface ProfitMarginInput {
  fixedFee: number;
  teamHours: number;
  internalHourlyCost: number;
  contractorCosts: number;
  softwareOverhead: number;
}

export interface ProfitMarginResult {
  totalCost: number;
  netProfit: number;
  marginPct: number;
  effectiveHourlyRate: number;
  status: 'healthy' | 'tight' | 'loss';
}

/** Calculate net project margin, delivery cost, and effective hourly return after contractor & tool overhead. */
export function calculateProjectProfitMargin(input: ProfitMarginInput): ProfitMarginResult {
  const fee = Math.max(0, roundMoney(Number(input.fixedFee) || 0));
  const hours = Math.max(1, Number(input.teamHours) || 1);
  const internalCost = Math.max(0, Number(input.internalHourlyCost) || 0);
  const contractors = Math.max(0, Number(input.contractorCosts) || 0);
  const overhead = Math.max(0, Number(input.softwareOverhead) || 0);

  const totalCost = roundMoney(hours * internalCost + contractors + overhead);
  const netProfit = roundMoney(fee - totalCost);
  const marginPct = fee > 0 ? roundMoney((netProfit / fee) * 100) : 0;
  const effectiveHourlyRate = roundMoney((fee - contractors - overhead) / hours);
  const status: 'healthy' | 'tight' | 'loss' = netProfit < 0 ? 'loss' : marginPct >= 35 ? 'healthy' : 'tight';

  return { totalCost, netProfit, marginPct, effectiveHourlyRate, status };
}

export type MilestonePreset = '50-50' | '40-30-30' | '30-30-20-20' | '25-25-25-25';

export interface MilestoneSplitRow {
  label: string;
  pct: number;
  amount: number;
  trigger: string;
}

const PRESET_SPLITS: Record<MilestonePreset, Array<{ label: string; pct: number; trigger: string }>> = {
  '50-50': [
    { label: 'Milestone 1 — Kickoff Deposit', pct: 50, trigger: 'Upon SOW approval prior to kickoff' },
    { label: 'Milestone 2 — Final Delivery', pct: 50, trigger: 'Upon final approval before repo/file handover' },
  ],
  '40-30-30': [
    { label: 'Milestone 1 — Kickoff Deposit', pct: 40, trigger: 'Upon SOW signature' },
    { label: 'Milestone 2 — Midpoint Staging Review', pct: 30, trigger: 'Upon staging prototype delivery' },
    { label: 'Milestone 3 — Final Launch Balance', pct: 30, trigger: 'Prior to production DNS/asset transfer' },
  ],
  '30-30-20-20': [
    { label: 'Milestone 1 — Strategy Deposit', pct: 30, trigger: 'Upon SOW approval' },
    { label: 'Milestone 2 — Design Sign-Off', pct: 30, trigger: 'Upon approved visual system' },
    { label: 'Milestone 3 — Staging QA Build', pct: 20, trigger: 'Upon live staging verification' },
    { label: 'Milestone 4 — Final Cutover', pct: 20, trigger: 'Prior to live launch transfer' },
  ],
  '25-25-25-25': [
    { label: 'Milestone 1 — Sprint 1 Kickoff', pct: 25, trigger: 'Upon SOW signature' },
    { label: 'Milestone 2 — Sprint 2 Checkpoint', pct: 25, trigger: 'End of Week 2 milestone' },
    { label: 'Milestone 3 — Staging UAT', pct: 25, trigger: 'Upon user acceptance build' },
    { label: 'Milestone 4 — Final Handover', pct: 25, trigger: 'Prior to production go-live' },
  ],
};

/** Split a total project fee across standard agency milestone presets, reconciling rounding on the final milestone. */
export function calculateMilestoneSchedule(input: { totalFee: number; preset: MilestonePreset }): MilestoneSplitRow[] {
  const totalFee = Math.max(0, roundMoney(Number(input.totalFee) || 0));
  const defs = PRESET_SPLITS[input.preset] ?? PRESET_SPLITS['40-30-30'];
  let allocated = 0;

  return defs.map((d, idx) => {
    const isLast = idx === defs.length - 1;
    const amount = isLast ? roundMoney(totalFee - allocated) : roundMoney((totalFee * d.pct) / 100);
    allocated = roundMoney(allocated + amount);
    return {
      label: d.label,
      pct: d.pct,
      amount,
      trigger: d.trigger,
    };
  });
}

export interface DepositKillFeeResult {
  depositAmount: number;
  remainingBalance: number;
  killFeeAmount: number;
  terminationPayout: number;
}

/** Calculate upfront kickoff deposit, remaining balance, and cancellation kill-fee payout protection. */
export function calculateDepositKillFee(input: {
  projectFee: number;
  depositPct: number;
  killFeePct: number;
  completedPct: number;
}): DepositKillFeeResult {
  const fee = Math.max(0, roundMoney(Number(input.projectFee) || 0));
  const depPct = Math.min(100, Math.max(0, Number(input.depositPct) || 0));
  const killPct = Math.min(100, Math.max(0, Number(input.killFeePct) || 0));
  const compPct = Math.min(100, Math.max(0, Number(input.completedPct) || 0));

  const depositAmount = roundMoney((fee * depPct) / 100);
  const remainingBalance = roundMoney(fee - depositAmount);
  const earnedWork = roundMoney((fee * compPct) / 100);
  const uncompletedScope = roundMoney(Math.max(0, fee - earnedWork));
  const killFeeAmount = roundMoney((uncompletedScope * killPct) / 100);
  const terminationPayout = roundMoney(Math.max(depositAmount, earnedWork + killFeeAmount));

  return { depositAmount, remainingBalance, killFeeAmount, terminationPayout };
}
