import { addMonths, format } from "date-fns";

export type RepaymentPlan = "standard" | "graduated" | "idr";
export type LoanType = "federal-subsidized" | "federal-unsubsidized" | "graduate-plus" | "private";

/**
 * Repayment Assistance Plan (RAP) — the income-driven plan that replaced SAVE
 * (SAVE was ended by a court order in March 2026). Rules as published by
 * Federal Student Aid and the U.S. Department of Education (2026):
 *  - annual payment = % of adjusted gross income (AGI) by $10,000 band:
 *    AGI up to $10,000 pays a flat $120 a year; $10,001-$20,000 pays 1%;
 *    each further $10,000 band adds 1 point, up to 9% for $90,001-$100,000;
 *    above $100,000 pays 10%
 *  - minus $50 per month for each dependent, with a $10 monthly minimum
 *  - unpaid monthly interest is waived when the payment is made on time
 *  - remaining balance is forgiven after 360 qualifying payments (30 years)
 * Not modelled: the principal match of up to $50 a month the Department adds
 * for low payments (so real balances can fall slightly faster than shown).
 */
export const RAP_FLAT_ANNUAL = 120;
export const RAP_BAND = 10_000;
export const RAP_MAX_RATE_PCT = 10;
export const RAP_DEPENDENT_REDUCTION = 50;
export const RAP_MIN_PAYMENT = 10;
export const RAP_FORGIVENESS_MONTHS = 360;

export interface LoanInput {
  balance: number;
  rate: number;
  termYears: number;
  plan: RepaymentPlan;
  /** Adjusted gross income, used by the RAP plan. */
  grossIncome?: number;
  /** Dependents claimed on the tax return, used by the RAP plan. */
  dependents?: number;
}

export interface MonthlySnapshot {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export interface SimResult {
  plan: RepaymentPlan;
  monthlyPayment: number;
  totalPaid: number;
  totalInterest: number;
  payoffMonths: number;
  forgiven?: number;
  schedule: MonthlySnapshot[];
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/** RAP percentage of AGI for the income band (0 when AGI is within the flat $120 band). */
export function rapRatePct(agi: number): number {
  const income = Math.max(0, agi || 0);
  if (income <= RAP_BAND) return 0;
  return Math.min(RAP_MAX_RATE_PCT, Math.ceil(income / RAP_BAND) - 1);
}

export function rapMonthlyPayment(agi: number, dependents: number): number {
  const income = Math.max(0, agi || 0);
  const annual = income <= RAP_BAND ? RAP_FLAT_ANNUAL : (income * rapRatePct(income)) / 100;
  const deps = Math.max(0, Math.floor(dependents || 0));
  return Math.max(RAP_MIN_PAYMENT, annual / 12 - RAP_DEPENDENT_REDUCTION * deps);
}

/** Standard PMT: balance × r(1+r)^n / ((1+r)^n − 1). */
export function standardPayment(balance: number, rate: number, termYears: number): number {
  const n = Math.max(1, Math.round(termYears * 12));
  if (balance <= 0) return 0;
  const r = rate / 100 / 12;
  if (r === 0) return balance / n;
  const pow = Math.pow(1 + r, n);
  return (balance * r * pow) / (pow - 1);
}

interface AmortOptions {
  /** payment(monthIndex1Based, currentBalance) → payment for that month */
  paymentFor: (month: number, balance: number) => number;
  maxMonths: number;
  /** RAP: unpaid interest is waived instead of accruing. */
  waiveUnpaidInterest?: boolean;
}

function amortize(balance0: number, rate: number, opts: AmortOptions) {
  const r = rate / 100 / 12;
  let balance = balance0;
  let totalPaid = 0;
  let totalInterest = 0;
  const schedule: MonthlySnapshot[] = [];
  let month = 0;
  while (balance > 0.005 && month < opts.maxMonths) {
    month += 1;
    const interest = balance * r;
    let payment = Math.max(0, opts.paymentFor(month, balance));
    let principal = payment - interest;
    if (principal >= balance) {
      principal = balance;
      payment = principal + interest;
    }
    if (principal < 0) {
      // Payment doesn't cover interest.
      principal = 0;
      if (!opts.waiveUnpaidInterest) {
        balance += interest - payment;
      }
    } else {
      balance -= principal;
    }
    totalPaid += payment;
    totalInterest += Math.min(payment, interest);
    schedule.push({
      month,
      payment: round2(payment),
      principal: round2(principal),
      interest: round2(Math.min(payment, interest)),
      balance: round2(Math.max(0, balance)),
    });
  }
  return { balance: Math.max(0, balance), totalPaid, totalInterest, schedule, months: month };
}

function graduatedPaymentFactory(balance: number, rate: number, termYears: number) {
  const n = Math.max(1, Math.round(termYears * 12));
  const r = rate / 100 / 12;
  const std = standardPayment(balance, rate, termYears);
  const minFirst = Math.max(std * 0.5, balance * r * 1.0001);
  const steps = Math.max(1, Math.ceil(n / 24));

  // Present value of the graduated stream for a given step-up growth factor g.
  const pv = (g: number) => {
    let value = 0;
    let discount = 1;
    for (let m = 1; m <= n; m++) {
      discount /= 1 + r;
      const stepIndex = Math.min(steps - 1, Math.floor((m - 1) / 24));
      value += minFirst * Math.pow(g, stepIndex) * discount;
    }
    return value;
  };

  let lo = 1;
  let hi = 4;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (pv(mid) < balance) lo = mid;
    else hi = mid;
  }
  const growth = (lo + hi) / 2;
  return {
    growth,
    first: minFirst,
    paymentFor: (month: number) => {
      const stepIndex = Math.min(steps - 1, Math.floor((month - 1) / 24));
      return minFirst * Math.pow(growth, stepIndex);
    },
  };
}

export function simulate(input: LoanInput): SimResult {
  const balance = Math.max(0, input.balance || 0);
  const rate = Math.max(0, input.rate || 0);
  const termYears = Math.max(1, input.termYears || 10);
  const n = Math.round(termYears * 12);

  if (balance <= 0) {
    return {
      plan: input.plan,
      monthlyPayment: 0,
      totalPaid: 0,
      totalInterest: 0,
      payoffMonths: 0,
      schedule: [],
    };
  }

  if (input.plan === "standard") {
    const pmt = standardPayment(balance, rate, termYears);
    const a = amortize(balance, rate, { paymentFor: () => pmt, maxMonths: n });
    return {
      plan: "standard",
      monthlyPayment: round2(pmt),
      totalPaid: round2(a.totalPaid),
      totalInterest: round2(a.totalInterest),
      payoffMonths: a.months,
      schedule: a.schedule,
    };
  }

  if (input.plan === "graduated") {
    const g = graduatedPaymentFactory(balance, rate, termYears);
    const a = amortize(balance, rate, { paymentFor: (m) => g.paymentFor(m), maxMonths: n });
    return {
      plan: "graduated",
      monthlyPayment: round2(g.first),
      totalPaid: round2(a.totalPaid),
      totalInterest: round2(a.totalInterest),
      payoffMonths: a.months,
      schedule: a.schedule,
    };
  }

  // IDR (RAP)
  const pmt = rapMonthlyPayment(input.grossIncome ?? 0, input.dependents ?? 0);
  const a = amortize(balance, rate, {
    paymentFor: () => pmt,
    maxMonths: RAP_FORGIVENESS_MONTHS,
    waiveUnpaidInterest: true,
  });
  return {
    plan: "idr",
    monthlyPayment: round2(pmt),
    totalPaid: round2(a.totalPaid),
    totalInterest: round2(a.totalInterest),
    payoffMonths: a.months,
    forgiven: a.balance > 0.005 ? round2(a.balance) : undefined,
    schedule: a.schedule,
  };
}

export function compareAll(input: LoanInput): Record<RepaymentPlan, SimResult> {
  return {
    standard: simulate({ ...input, plan: "standard" }),
    graduated: simulate({ ...input, plan: "graduated" }),
    idr: simulate({ ...input, plan: "idr" }),
  };
}

export function payoffDateLabel(months: number): string {
  return format(addMonths(new Date(), Math.max(0, months)), "MMM yyyy");
}

export function fmtUSD(n: number, opts: { decimals?: 0 | 2 } = {}): string {
  const decimals = opts.decimals ?? 0;
  return (Number.isFinite(n) ? n : 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtMonths(m: number): string {
  if (m < 12) return `${m} mo`;
  const y = Math.floor(m / 12);
  const rem = m % 12;
  return rem === 0 ? `${y} yr` : `${y} yr ${rem} mo`;
}

export const PLAN_LABELS: Record<RepaymentPlan, string> = {
  standard: "Standard",
  graduated: "Graduated",
  idr: "IDR (RAP)",
};
