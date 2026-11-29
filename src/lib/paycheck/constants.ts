/**
 * PAYCHECK CALCULATOR — TAX CONSTANTS
 *
 * ✅ Updated to verified 2026 figures for: federal brackets (all filing
 * statuses), federal standard deduction, Social Security wage base, Ohio,
 * North Carolina, and Georgia — cross-checked against IRS.gov (Rev. Proc.
 * 2025-32), Tax Foundation, SSA, ATR, and TurboTax as of this update.
 *
 * ⚠️ STILL VERIFY BEFORE LAUNCH ⚠️
 * - MFS federal brackets are derived from a documented IRS pattern, not an
 *   independently located citation — confirm against Rev. Proc. 2025-32 §1(f).
 * - Georgia: confirmed at 4.99% for 2026 on the Georgia DOR "Important Tax
 *   Updates" page (an earlier 5.09% figure was a stale intermediate step).
 * - California: updated to the 2026 indexed amounts published by the FTB in
 *   its October 2026 Tax News (3.4% inflation factor). The FTB says the full
 *   schedules will also be posted on its site in late December; re-check
 *   then.
 * - New York: updated to the 2026 rates in Tax Law section 601 and Form
 *   IT-2105-I (2026). The five lowest rates fell by 0.1 point (3.9% to
 *   5.9%); thresholds and standard deductions did not change.
 * - NJ: the NJ Division of Taxation lists one set of rate schedules for
 *   2020 and after, and the values here match it. VA: no rate or bracket
 *   change for 2026 (its legislative summary moves the higher standard
 *   deduction to 2027). MI: 4.25% confirmed for 2026 by Michigan Treasury.
 * - Local/city taxes (e.g. NYC, Ohio municipal income tax) are still not
 *   modeled anywhere in this file — this remains a known simplification.
 *
 * All calculations are estimates for informational purposes only.
 */

export type FilingStatus = "single" | "mfj" | "mfs" | "hoh";

export type PayFrequency = "weekly" | "biweekly" | "semimonthly" | "monthly" | "annual";

export const PERIODS_PER_YEAR: Record<PayFrequency, number> = {
  weekly: 52,
  biweekly: 26,
  semimonthly: 24,
  monthly: 12,
  annual: 1,
};

export const FILING_LABELS: Record<FilingStatus, string> = {
  single: "Single",
  mfj: "Married filing jointly",
  mfs: "Married filing separately",
  hoh: "Head of household",
};

export const FREQUENCY_LABELS: Record<PayFrequency, string> = {
  weekly: "Weekly (52/yr)",
  biweekly: "Biweekly (26/yr)",
  semimonthly: "Semi-monthly (24/yr)",
  monthly: "Monthly (12/yr)",
  annual: "Annual (1/yr)",
};

/** Federal standard deduction — 2026 IRS Rev. Proc. 2025-32 (confirmed via IRS.gov). */
export const STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 16100,
  mfj: 32200,
  mfs: 16100,
  hoh: 24150,
};

export interface Bracket {
  rate: number; // decimal, e.g. 0.22 for 22%
  upTo: number; // upper bound of this bracket; Infinity for top bracket
}

/** 2026 federal income tax brackets — confirmed via Tax Foundation, citing IRS Rev. Proc. 2025-32. */
export const FEDERAL_BRACKETS: Record<FilingStatus, Bracket[]> = {
  single: [
    { rate: 0.1, upTo: 12400 },
    { rate: 0.12, upTo: 50400 },
    { rate: 0.22, upTo: 105700 },
    { rate: 0.24, upTo: 201775 },
    { rate: 0.32, upTo: 256225 },
    { rate: 0.35, upTo: 640600 },
    { rate: 0.37, upTo: Infinity },
  ],
  mfj: [
    { rate: 0.1, upTo: 24800 },
    { rate: 0.12, upTo: 100800 },
    { rate: 0.22, upTo: 211400 },
    { rate: 0.24, upTo: 403550 },
    { rate: 0.32, upTo: 512450 },
    { rate: 0.35, upTo: 768700 },
    { rate: 0.37, upTo: Infinity },
  ],
  // MFS is not published as a separate table by Tax Foundation. Derived using
  // the IRS's documented convention (confirmed against the 2025 baseline
  // previously in this file): MFS matches Single through the 32% bracket,
  // then caps the 35% bracket at exactly half of the MFJ threshold. Verify
  // against IRS Rev. Proc. 2025-32 §1(f) directly before launch — this is a
  // high-confidence pattern match, not an independently located citation.
  mfs: [
    { rate: 0.1, upTo: 12400 },
    { rate: 0.12, upTo: 50400 },
    { rate: 0.22, upTo: 105700 },
    { rate: 0.24, upTo: 201775 },
    { rate: 0.32, upTo: 256225 },
    { rate: 0.35, upTo: 384350 },
    { rate: 0.37, upTo: Infinity },
  ],
  hoh: [
    { rate: 0.1, upTo: 17700 },
    { rate: 0.12, upTo: 67450 },
    { rate: 0.22, upTo: 105700 },
    { rate: 0.24, upTo: 201775 },
    { rate: 0.32, upTo: 256200 },
    { rate: 0.35, upTo: 640600 },
    { rate: 0.37, upTo: Infinity },
  ],
};

/** FICA constants — 2026. */
export const SS_RATE = 0.062;
export const SS_WAGE_BASE = 184500; // 2026 SSA wage base (confirmed via SSA October 2025 announcement)
export const MEDICARE_RATE = 0.0145;
export const ADDITIONAL_MEDICARE_RATE = 0.009;
export const ADDITIONAL_MEDICARE_THRESHOLD: Record<FilingStatus, number> = {
  single: 200000,
  mfj: 250000,
  mfs: 125000,
  hoh: 200000,
};

/** IRS supplemental wage flat rate — 22% federal on amounts up to $1M. */
export const SUPPLEMENTAL_FED_RATE = 0.22;

/** Self-employment tax: 15.3% total on 92.35% of net SE earnings, SS portion capped. */
export const SE_INCOME_ADJUSTMENT = 0.9235;
export const SE_SS_RATE = 0.124; // employer + employee
export const SE_MEDICARE_RATE = 0.029;

/* -------------------------------------------------------------------------- */
/*  STATE INCOME TAX                                                          */
/* -------------------------------------------------------------------------- */

export type StateTax =
  | { kind: "none" }
  | { kind: "flat"; rate: number }
  | { kind: "brackets"; brackets: Record<FilingStatus, Bracket[]>; stdDeduction?: Record<FilingStatus, number> };

export interface StateInfo {
  code: string;
  name: string;
  tax: StateTax;
}

/**
 * Ten highest-population income-tax states with progressive/flat data +
 * the nine no-income-tax states. State brackets are simplified: some
 * states use their own AGI / std deduction rules that we approximate
 * against federal taxable income for a ballpark estimate. Verify each
 * state's DOR page before launch.
 */
export const STATES: StateInfo[] = [
  // No income tax
  { code: "AK", name: "Alaska", tax: { kind: "none" } },
  { code: "FL", name: "Florida", tax: { kind: "none" } },
  { code: "NH", name: "New Hampshire", tax: { kind: "none" } }, // wages exempt (interest/div tax repealed)
  { code: "NV", name: "Nevada", tax: { kind: "none" } },
  { code: "SD", name: "South Dakota", tax: { kind: "none" } },
  { code: "TN", name: "Tennessee", tax: { kind: "none" } },
  { code: "TX", name: "Texas", tax: { kind: "none" } },
  { code: "WA", name: "Washington", tax: { kind: "none" } },
  { code: "WY", name: "Wyoming", tax: { kind: "none" } },

  // Top-10 populous income-tax states — 2026 figures where noted below
  {
    code: "CA",
    name: "California",
    // 2026 indexed amounts from the FTB (Tax News, October 2026, 3.4% inflation factor).
    tax: {
      kind: "brackets",
      stdDeduction: { single: 5900, mfj: 11800, mfs: 5900, hoh: 11800 },
      brackets: {
        single: [
          { rate: 0.01, upTo: 11456 },
          { rate: 0.02, upTo: 27157 },
          { rate: 0.04, upTo: 42861 },
          { rate: 0.06, upTo: 59498 },
          { rate: 0.08, upTo: 75197 },
          { rate: 0.093, upTo: 384109 },
          { rate: 0.103, upTo: 460927 },
          { rate: 0.113, upTo: 768213 },
          { rate: 0.123, upTo: Infinity },
        ],
        mfj: [
          { rate: 0.01, upTo: 22912 },
          { rate: 0.02, upTo: 54314 },
          { rate: 0.04, upTo: 85722 },
          { rate: 0.06, upTo: 118996 },
          { rate: 0.08, upTo: 150394 },
          { rate: 0.093, upTo: 768218 },
          { rate: 0.103, upTo: 921854 },
          { rate: 0.113, upTo: 1536426 },
          { rate: 0.123, upTo: Infinity },
        ],
        mfs: [
          { rate: 0.01, upTo: 11456 },
          { rate: 0.02, upTo: 27157 },
          { rate: 0.04, upTo: 42861 },
          { rate: 0.06, upTo: 59498 },
          { rate: 0.08, upTo: 75197 },
          { rate: 0.093, upTo: 384109 },
          { rate: 0.103, upTo: 460927 },
          { rate: 0.113, upTo: 768213 },
          { rate: 0.123, upTo: Infinity },
        ],
        hoh: [
          { rate: 0.01, upTo: 22927 },
          { rate: 0.02, upTo: 54316 },
          { rate: 0.04, upTo: 70018 },
          { rate: 0.06, upTo: 86654 },
          { rate: 0.08, upTo: 102356 },
          { rate: 0.093, upTo: 522385 },
          { rate: 0.103, upTo: 626864 },
          { rate: 0.113, upTo: 1044771 },
          { rate: 0.123, upTo: Infinity },
        ],
      },
    },
  },
  {
    code: "NY",
    name: "New York",
    // 2026 rates: NY Tax Law section 601 and Form IT-2105-I (2026). Thresholds and
    // standard deductions are unchanged from 2025. NYC/Yonkers tax is not modelled.
    tax: {
      kind: "brackets",
      stdDeduction: { single: 8000, mfj: 16050, mfs: 8000, hoh: 11200 },
      brackets: {
        single: [
          { rate: 0.039, upTo: 8500 },
          { rate: 0.044, upTo: 11700 },
          { rate: 0.0515, upTo: 13900 },
          { rate: 0.054, upTo: 80650 },
          { rate: 0.059, upTo: 215400 },
          { rate: 0.0685, upTo: 1077550 },
          { rate: 0.0965, upTo: 5000000 },
          { rate: 0.103, upTo: 25000000 },
          { rate: 0.109, upTo: Infinity },
        ],
        mfj: [
          { rate: 0.039, upTo: 17150 },
          { rate: 0.044, upTo: 23600 },
          { rate: 0.0515, upTo: 27900 },
          { rate: 0.054, upTo: 161550 },
          { rate: 0.059, upTo: 323200 },
          { rate: 0.0685, upTo: 2155350 },
          { rate: 0.0965, upTo: 5000000 },
          { rate: 0.103, upTo: 25000000 },
          { rate: 0.109, upTo: Infinity },
        ],
        mfs: [
          { rate: 0.039, upTo: 8500 },
          { rate: 0.044, upTo: 11700 },
          { rate: 0.0515, upTo: 13900 },
          { rate: 0.054, upTo: 80650 },
          { rate: 0.059, upTo: 215400 },
          { rate: 0.0685, upTo: 1077550 },
          { rate: 0.0965, upTo: 5000000 },
          { rate: 0.103, upTo: 25000000 },
          { rate: 0.109, upTo: Infinity },
        ],
        hoh: [
          { rate: 0.039, upTo: 12800 },
          { rate: 0.044, upTo: 17650 },
          { rate: 0.0515, upTo: 20900 },
          { rate: 0.054, upTo: 107650 },
          { rate: 0.059, upTo: 269300 },
          { rate: 0.0685, upTo: 1616450 },
          { rate: 0.0965, upTo: 5000000 },
          { rate: 0.103, upTo: 25000000 },
          { rate: 0.109, upTo: Infinity },
        ],
      },
    },
  },
  { code: "PA", name: "Pennsylvania", tax: { kind: "flat", rate: 0.0307 } },
  { code: "IL", name: "Illinois", tax: { kind: "flat", rate: 0.0495 } },
  {
    code: "OH",
    name: "Ohio",
    // Ohio completed its transition to a flat tax for 2026 (HB96): 0% up to
    // $26,050, then a single flat 2.75% on all non-business income above
    // that — the prior 3.5% top tier no longer exists.
    tax: {
      kind: "brackets",
      brackets: {
        single: [
          { rate: 0, upTo: 26050 },
          { rate: 0.0275, upTo: Infinity },
        ],
        mfj: [
          { rate: 0, upTo: 26050 },
          { rate: 0.0275, upTo: Infinity },
        ],
        mfs: [
          { rate: 0, upTo: 26050 },
          { rate: 0.0275, upTo: Infinity },
        ],
        hoh: [
          { rate: 0, upTo: 26050 },
          { rate: 0.0275, upTo: Infinity },
        ],
      },
    },
  },
  {
    code: "GA",
    // Georgia's flat rate dropped to 4.99% for tax year 2026 (per TurboTax
    // and CountryTaxCalc; one source cites an intermediate 5.09% step —
    // confirm against the Georgia DOR directly before launch).
    name: "Georgia",
    tax: { kind: "flat", rate: 0.0499 },
  },
  {
    code: "NC",
    // North Carolina's phased-down flat rate reached its final step of
    // 3.99% for tax year 2026 (confirmed by 7+ independent sources).
    name: "North Carolina",
    tax: { kind: "flat", rate: 0.0399 },
  },
  {
    code: "MI",
    name: "Michigan",
    tax: { kind: "flat", rate: 0.0425 },
  },
  {
    code: "NJ",
    name: "New Jersey",
    tax: {
      kind: "brackets",
      brackets: {
        single: [
          { rate: 0.014, upTo: 20000 },
          { rate: 0.0175, upTo: 35000 },
          { rate: 0.035, upTo: 40000 },
          { rate: 0.05525, upTo: 75000 },
          { rate: 0.0637, upTo: 500000 },
          { rate: 0.0897, upTo: 1000000 },
          { rate: 0.1075, upTo: Infinity },
        ],
        mfj: [
          { rate: 0.014, upTo: 20000 },
          { rate: 0.0175, upTo: 50000 },
          { rate: 0.0245, upTo: 70000 },
          { rate: 0.035, upTo: 80000 },
          { rate: 0.05525, upTo: 150000 },
          { rate: 0.0637, upTo: 500000 },
          { rate: 0.0897, upTo: 1000000 },
          { rate: 0.1075, upTo: Infinity },
        ],
        mfs: [
          { rate: 0.014, upTo: 20000 },
          { rate: 0.0175, upTo: 35000 },
          { rate: 0.035, upTo: 40000 },
          { rate: 0.05525, upTo: 75000 },
          { rate: 0.0637, upTo: 500000 },
          { rate: 0.0897, upTo: 1000000 },
          { rate: 0.1075, upTo: Infinity },
        ],
        hoh: [
          { rate: 0.014, upTo: 20000 },
          { rate: 0.0175, upTo: 50000 },
          { rate: 0.0245, upTo: 70000 },
          { rate: 0.035, upTo: 80000 },
          { rate: 0.05525, upTo: 150000 },
          { rate: 0.0637, upTo: 500000 },
          { rate: 0.0897, upTo: 1000000 },
          { rate: 0.1075, upTo: Infinity },
        ],
      },
    },
  },
  {
    code: "VA",
    name: "Virginia",
    tax: {
      kind: "brackets",
      brackets: {
        single: [
          { rate: 0.02, upTo: 3000 },
          { rate: 0.03, upTo: 5000 },
          { rate: 0.05, upTo: 17000 },
          { rate: 0.0575, upTo: Infinity },
        ],
        mfj: [
          { rate: 0.02, upTo: 3000 },
          { rate: 0.03, upTo: 5000 },
          { rate: 0.05, upTo: 17000 },
          { rate: 0.0575, upTo: Infinity },
        ],
        mfs: [
          { rate: 0.02, upTo: 3000 },
          { rate: 0.03, upTo: 5000 },
          { rate: 0.05, upTo: 17000 },
          { rate: 0.0575, upTo: Infinity },
        ],
        hoh: [
          { rate: 0.02, upTo: 3000 },
          { rate: 0.03, upTo: 5000 },
          { rate: 0.05, upTo: 17000 },
          { rate: 0.0575, upTo: Infinity },
        ],
      },
    },
  },
];

export function findState(code: string): StateInfo {
  return STATES.find((s) => s.code === code) ?? STATES[0];
}
