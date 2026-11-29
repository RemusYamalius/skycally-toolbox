import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { calcCarLoan, calcLoan, calcMonthlyPayment, formatCurrency } from "./amortization";
import type { LoanTab } from "./types";

/* All example numbers on these pages are computed with the same functions the
 * calculator itself uses, so the tables can never disagree with the tool.
 * Rates and prices are illustrative, not current market offers. */

const usd = (v: number) => formatCurrency(v, "USD");
/** Whole-dollar format for round example amounts and large differences. */
const usd0 = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
const num = (v: number) => Math.round(v).toLocaleString("en-US");
const pct = (v: number) => `${v.toFixed(1)}%`;

/** Annual rate (in %) at which a reducing-balance loan has the given monthly payment. */
function effectiveAnnualRate(principal: number, months: number, payment: number): number {
  let lo = 0;
  let hi = 100;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (calcMonthlyPayment(principal, mid, months) < payment) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/* ------------------------- Cross-links ------------------------- */

const CALCULATORS: { tab: LoanTab; label: string; path: string }[] = [
  { tab: "personal", label: "Loan Calculator", path: "/tools/loan-calculator" },
  { tab: "emi", label: "EMI Calculator", path: "/tools/emi-calculator" },
  { tab: "mortgage", label: "Mortgage Calculator", path: "/tools/mortgage-calculator" },
  { tab: "car", label: "Car Loan Calculator", path: "/tools/car-loan-calculator" },
];

export function OtherCalculators({ tab }: { tab: LoanTab }) {
  return (
    <nav aria-label="Other loan calculators" className="flex flex-wrap items-center gap-2 mb-6 text-sm">
      <span className="text-muted-foreground">Other calculators:</span>
      {CALCULATORS.filter((c) => c.tab !== tab).map((c) => (
        <Link
          key={c.tab}
          to={c.path}
          className="rounded-full border border-border bg-card px-3 py-1.5 font-medium hover:border-[var(--cyan-brand)] transition-colors"
        >
          {c.label}
        </Link>
      ))}
      <Link
        to="/tools/student-loan-calculator"
        className="rounded-full border border-border bg-card px-3 py-1.5 font-medium hover:border-[var(--cyan-brand)] transition-colors"
      >
        Student Loan Calculator
      </Link>
    </nav>
  );
}

/* ------------------------- Per-page how-to steps ------------------------- */

export const HOW_TO_STEPS: Record<LoanTab, string[]> = {
  personal: [
    "Enter the loan amount and the annual interest rate your lender quoted",
    "Set the term in months or years, then pick your currency",
    "Read the monthly payment, total interest and full schedule, then try a shorter or longer term to compare",
  ],
  emi: [
    "Enter the principal and the annual rate on a reducing balance basis",
    "Set the tenure in months or years to see how many EMIs you will pay",
    "Check the EMI, total interest and schedule, and compare tenures before you choose one",
  ],
  mortgage: [
    "Enter the home price and your down payment, then the rate and term",
    "Add yearly property tax and home insurance, and a PMI rate if your down payment is below 20%",
    "Read your total monthly payment (PITI) and see how the first years split between interest and principal",
  ],
  car: [
    "Enter the vehicle price, your down payment and any trade-in value",
    "Add the sales tax rate, the interest rate and the loan term",
    "See the amount you actually finance, the monthly payment and the total cost of the loan",
  ],
};

/* ------------------------- Extra FAQs (not repeated on other pages) ------------------------- */

export const EXTRA_FAQS: Record<LoanTab, { question: string; answer: string }[]> = {
  personal: [
    {
      question: "Does a lower monthly payment mean a cheaper loan?",
      answer:
        "No. A lower payment usually comes from a longer term, and a longer term means more months of interest. Compare the total interest and total cost, not just the monthly figure. The comparison tables on this page show the effect with real numbers.",
    },
    {
      question: "What should I compare besides the interest rate?",
      answer:
        "Compare the APR (which includes fees), any origination or processing fee, whether the rate is fixed or variable, and whether the lender charges a penalty for early repayment. Two loans with the same rate can have very different real costs.",
    },
    {
      question: "Which calculator should I use for a mortgage, a car or an EMI?",
      answer:
        "This page works for any standard loan with fixed payments. For a home loan with property tax, insurance and PMI use the Mortgage Calculator. For a car purchase with sales tax and a trade-in use the Car Loan Calculator. For flat-rate quotes and EMI terminology use the EMI Calculator.",
    },
  ],
  emi: [
    {
      question: "What is a flat-rate quote and how do I compare it with a bank's rate?",
      answer:
        "A flat rate charges interest on the original principal for the whole tenure, even though you repay part of it every month. The same number on a reducing-balance loan is much cheaper. The table on this page converts a flat quote into the equivalent reducing-balance annual rate so the two can be compared fairly.",
    },
    {
      question: "Why can my lender's EMI differ slightly from this calculator?",
      answer:
        "Common reasons are rounding rules, interest charged for a part-month before the first instalment, processing fees or insurance added to the loan, and a rate that resets on a floating-rate loan. Ask the lender for the repayment schedule and compare it row by row with the one here.",
    },
    {
      question: "Is the EMI paid at the start or the end of the month?",
      answer:
        "This calculator uses the standard formula, which assumes each instalment is paid at the end of the month. Some lenders collect the first instalment earlier or later, which can change the total slightly.",
    },
  ],
  mortgage: [
    {
      question: "When can I stop paying PMI?",
      answer:
        "In the United States, on most conventional loans the lender must cancel PMI automatically when the balance is scheduled to reach 78% of the home's original value, and you can ask for cancellation at 80% if your payments are up to date. Rules differ for FHA loans and for other countries, so check your loan documents.",
    },
    {
      question: "What is an escrow account?",
      answer:
        "Many lenders collect one-twelfth of your yearly property tax and insurance with each payment and pay those bills for you from an escrow account. That is why the PITI figure is the amount that leaves your bank account each month.",
    },
    {
      question: "How does this calculator handle property tax and insurance?",
      answer:
        "You enter the yearly amount and the calculator divides it by 12. It does not estimate local tax rates for you, so use the figures from your tax bill or your insurer's quote.",
    },
    {
      question: "Does the result include HOA fees or closing costs?",
      answer:
        "No. The result covers principal, interest, property tax, insurance and PMI. HOA dues, utilities, maintenance and one-time closing costs are not included, so budget for them separately.",
    },
  ],
  car: [
    {
      question: "What does being 'underwater' on a car loan mean?",
      answer:
        "It means you owe more than the car is worth. It happens most often with a small down payment and a long loan term, because cars lose value quickly in the first years. A larger down payment and a shorter term reduce the risk.",
    },
    {
      question: "Is 0% financing always the better deal?",
      answer:
        "Not always. Manufacturers often offer either 0% financing or a cash rebate. Run both options through the calculator: a rebate with a low-rate bank loan can cost less in total than 0% financing without the rebate.",
    },
    {
      question: "Does a trade-in lower the sales tax?",
      answer:
        "That depends on where you live. Some US states tax only the difference between the new price and the trade-in value, others tax the full price. This calculator applies the tax to the full vehicle price and then subtracts the down payment and trade-in, which is the cautious case.",
    },
    {
      question: "What costs are not included in the payment?",
      answer:
        "Registration, documentation or dealer fees, insurance, and optional extras such as GAP cover or extended warranties are not included unless you add them to the vehicle price field.",
    },
  ],
};

/* ------------------------- Layout helpers ------------------------- */

function Table({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border my-4">
      <table className="w-full text-sm">
        <caption className="text-left text-xs text-muted-foreground px-4 pt-3 pb-1">{caption}</caption>
        <thead>
          <tr className="text-left text-xs text-muted-foreground">
            {head.map((h) => (
              <th key={h} className="px-4 py-2 font-medium whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border">
              {r.map((c, j) => (
                <td key={j} className={`px-4 py-2 whitespace-nowrap ${j === 0 ? "font-medium" : "font-mono"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="max-w-2xl mx-auto mt-14 text-sm text-muted-foreground leading-relaxed space-y-3">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      {children}
    </section>
  );
}

const Note = ({ children }: { children: ReactNode }) => <p className="text-xs italic">{children}</p>;

/* ------------------------- Per-page guides ------------------------- */

function PersonalGuide() {
  const P = 10000;
  const terms = [24, 36, 48, 60];
  const byTerm = terms.map((m) => ({ m, r: calcLoan(P, 8.5, m) }));
  const rates = [6.5, 8.5, 10.5, 12.5];
  const byRate = rates.map((x) => ({ x, r: calcLoan(P, x, 36) }));
  const short = byTerm[0].r;
  const long = byTerm[byTerm.length - 1].r;
  return (
    <>
      <Section title="How the loan term changes what you pay">
        <p>
          The same {usd0(P)} loan at the same 8.5% rate costs very different amounts depending on how long you take to
          repay it. Going from {terms[0]} to {terms[terms.length - 1]} months lowers the monthly payment by{" "}
          {usd(short.monthlyPayment - long.monthlyPayment)}, but adds {usd0(long.totalInterest - short.totalInterest)} in
          interest.
        </p>
        <Table
          caption={`${usd0(P)} at 8.5% a year, monthly payments`}
          head={["Term", "Monthly payment", "Total interest", "Total cost"]}
          rows={byTerm.map(({ m, r }) => [
            `${m} months`,
            usd(r.monthlyPayment),
            usd(r.totalInterest),
            usd(r.totalCost),
          ])}
        />
      </Section>
      <Section title="How the interest rate changes what you pay">
        <p>
          Rate matters most on larger or longer loans. Here is the same {usd0(P)} loan over 36 months at four different
          rates.
        </p>
        <Table
          caption={`${usd0(P)} over 36 months`}
          head={["Annual rate", "Monthly payment", "Total interest"]}
          rows={byRate.map(({ x, r }) => [pct(x), usd(r.monthlyPayment), usd(r.totalInterest)])}
        />
        <Note>Rates in these tables are examples, not current offers from any lender.</Note>
      </Section>
    </>
  );
}

function EmiGuide() {
  const P = 100000;
  const annual = 10;
  const years = 3;
  const n = years * 12;
  const reducing = calcLoan(P, annual, n);
  const flatEmi = (P + P * (annual / 100) * years) / n;
  const flatInterest = flatEmi * n - P;
  const flatEffective = effectiveAnnualRate(P, n, flatEmi);
  const tenures = [12, 24, 36, 60, 120];
  const byTenure = tenures.map((m) => ({ m, r: calcLoan(P, annual, m) }));
  return (
    <>
      <Section title="Flat rate vs reducing balance: the same quote, a very different cost">
        <p>
          Many lenders advertise a flat rate. It sounds the same as a normal annual rate, but interest is charged on the
          full original amount for the whole tenure, even as you repay it. For {num(P)} at {annual}% over {years} years
          the two methods give this:
        </p>
        <Table
          caption={`${num(P)} at ${annual}% a year for ${n} months (no currency, so it applies to INR, MAD, SAR, AED or any other)`}
          head={["Method", "EMI", "Total interest", "Equivalent reducing-balance rate"]}
          rows={[
            ["Reducing balance", num(reducing.monthlyPayment), num(reducing.totalInterest), pct(annual)],
            ["Flat rate", num(flatEmi), num(flatInterest), pct(flatEffective)],
          ]}
        />
        <p>
          A {annual}% flat rate is therefore close to {pct(flatEffective)} on a reducing balance. When you compare
          offers, ask which method the rate uses. This calculator always uses the reducing-balance method, so enter the
          equivalent rate if you only have a flat quote.
        </p>
      </Section>
      <Section title="How the tenure changes your EMI">
        <p>
          A longer tenure gives a smaller EMI but more total interest. The same {num(P)} at {annual}%:
        </p>
        <Table
          caption={`${num(P)} at ${annual}% a year, reducing balance`}
          head={["Tenure", "Number of EMIs", "EMI", "Total interest"]}
          rows={byTenure.map(({ m, r }) => [
            m % 12 === 0 ? `${m / 12} ${m === 12 ? "year" : "years"}` : `${m} months`,
            String(m),
            num(r.monthlyPayment),
            num(r.totalInterest),
          ])}
        />
        <Note>Rates in these tables are examples, not current offers from any lender.</Note>
      </Section>
    </>
  );
}

function MortgageGuide() {
  const P = 300000;
  const rate = 6.5;
  const terms = [15, 20, 30];
  const byTerm = terms.map((y) => ({ y, r: calcLoan(P, rate, y * 12) }));
  const price = 400000;
  const pmiRate = 0.5;
  const downs = [5, 10, 20];
  const byDown = downs.map((d) => {
    const loan = price * (1 - d / 100);
    const pi = calcMonthlyPayment(loan, rate, 360);
    const pmi = d < 20 ? (loan * (pmiRate / 100)) / 12 : 0;
    return { d, loan, pi, pmi };
  });
  return (
    <>
      <Section title="15, 20 or 30 years? What the term does to a $300,000 loan">
        <p>
          A shorter mortgage has a higher payment but costs far less interest. At {rate}% a year, the {terms[0]}-year
          loan costs {usd0(byTerm[2].r.totalInterest - byTerm[0].r.totalInterest)} less in interest than the{" "}
          {terms[2]}-year loan, in exchange for a payment that is {usd(byTerm[0].r.monthlyPayment - byTerm[2].r.monthlyPayment)}{" "}
          higher each month.
        </p>
        <Table
          caption={`${usd0(P)} at ${rate}% a year, principal and interest only`}
          head={["Term", "Monthly (P&I)", "Total interest", "Total cost"]}
          rows={byTerm.map(({ y, r }) => [
            `${y} years`,
            usd(r.monthlyPayment),
            usd(r.totalInterest),
            usd(r.totalCost),
          ])}
        />
      </Section>
      <Section title="How your down payment changes the monthly cost">
        <p>
          A smaller down payment means a bigger loan and, below 20%, usually PMI as well. For a {usd0(price)} home with a
          30-year loan at {rate}% and PMI at {pmiRate}% of the loan per year:
        </p>
        <Table
          caption={`${usd0(price)} home, 30 years, ${rate}%; property tax and insurance not included`}
          head={["Down payment", "Loan amount", "Principal & interest", "PMI per month", "Total per month"]}
          rows={byDown.map(({ d, loan, pi, pmi }) => [
            `${d}% (${usd0((price * d) / 100)})`,
            usd0(loan),
            usd(pi),
            pmi > 0 ? usd(pmi) : "None",
            usd(pi + pmi),
          ])}
        />
        <Note>
          Rates and the PMI percentage are examples. Real PMI depends on your credit score and the lender. Your total
          monthly payment will also include property tax and home insurance.
        </Note>
      </Section>
    </>
  );
}

function CarGuide() {
  const F = 25000;
  const rate = 7;
  const terms = [48, 60, 72, 84];
  const byTerm = terms.map((m) => ({ m, r: calcLoan(F, rate, m) }));
  const price = 30000;
  const taxPct = 8;
  const down = 3000;
  const trade = 5000;
  const car = calcCarLoan({
    vehiclePrice: price,
    salesTaxPct: taxPct,
    downPayment: down,
    tradeIn: trade,
    annualRatePct: rate,
    months: 60,
  });
  return (
    <>
      <Section title="How the loan length changes the real cost of a car">
        <p>
          A longer loan makes the payment look easier, but you pay interest for more months and stay in debt while the
          car loses value. Here is a {usd0(F)} car loan at {rate}% over four common terms.
        </p>
        <Table
          caption={`${usd0(F)} financed at ${rate}% a year`}
          head={["Term", "Monthly payment", "Total interest", "Total cost"]}
          rows={byTerm.map(({ m, r }) => [
            `${m} months (${m / 12} years)`,
            usd(r.monthlyPayment),
            usd(r.totalInterest),
            usd(r.totalCost),
          ])}
        />
      </Section>
      <Section title="From sticker price to the amount you actually finance">
        <p>The calculator works out the financed amount in three steps. Using a {usd0(price)} car as an example:</p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>
            Add sales tax: {usd0(price)} + {taxPct}% = <strong className="text-foreground">{usd0(car.taxedPrice)}</strong>
          </li>
          <li>
            Subtract your down payment ({usd0(down)}) and trade-in ({usd0(trade)}):{" "}
            <strong className="text-foreground">{usd0(car.financed)}</strong> financed
          </li>
          <li>
            At {rate}% over 60 months the payment is{" "}
            <strong className="text-foreground">{usd(car.monthlyPayment)}</strong> a month, with{" "}
            {usd(car.totalInterest)} in total interest.
          </li>
        </ol>
        <Note>Prices, tax and rates are examples. Fees such as registration are not included.</Note>
      </Section>
    </>
  );
}

export function LoanGuideContent({ tab }: { tab: LoanTab }) {
  switch (tab) {
    case "personal":
      return <PersonalGuide />;
    case "emi":
      return <EmiGuide />;
    case "mortgage":
      return <MortgageGuide />;
    case "car":
      return <CarGuide />;
  }
}
