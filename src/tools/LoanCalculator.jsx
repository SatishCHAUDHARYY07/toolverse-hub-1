import React, { useMemo, useState } from 'react';

const fmtCurrency = (val) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(val) ? val : 0);

export default function LoanCalculator() {
  const [amount, setAmount] = useState(1000000);
  const [rate, setRate] = useState(9.0);
  const [years, setYears] = useState(10);
  const [extraMonthly, setExtraMonthly] = useState(2500);

  const analysis = useMemo(() => {
    const p = Math.max(0, Number(amount) || 0);
    const r = Math.max(0, Number(rate) || 0) / 12 / 100;
    const months = Math.max(1, Math.round((Number(years) || 1) * 12));
    const extra = Math.max(0, Number(extraMonthly) || 0);

    const emi =
      r === 0
        ? p / months
        : (p * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);

    const stdTotal = emi * months;
    const stdInterest = Math.max(0, stdTotal - p);

    // Simulate accelerated payoff with extra monthly prepayment
    let balance = p;
    let accelMonths = 0;
    let accelInterest = 0;
    while (balance > 0.01 && accelMonths < 1200) {
      accelMonths += 1;
      const interest = balance * r;
      accelInterest += interest;
      const pay = Math.min(balance + interest, emi + extra);
      balance = Math.max(0, balance + interest - pay);
    }

    const monthsSaved = Math.max(0, months - accelMonths);
    const interestSaved = Math.max(0, stdInterest - accelInterest);

    return {
      emi,
      months,
      stdInterest,
      stdTotal,
      accelMonths,
      accelInterest,
      monthsSaved,
      interestSaved,
    };
  }, [amount, rate, years, extraMonthly]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="space-y-5">
        <div>
          <label htmlFor="loan-amt" className="block text-sm font-semibold text-slate-700">
            Loan Principal Amount (₹)
          </label>
          <input
            id="loan-amt"
            type="number"
            min="1000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="loan-rate" className="block text-sm font-semibold text-slate-700">
              Interest Rate (% p.a.)
            </label>
            <input
              id="loan-rate"
              type="number"
              min="0"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="loan-years" className="block text-sm font-semibold text-slate-700">
              Loan Term (Years)
            </label>
            <input
              id="loan-years"
              type="number"
              min="1"
              max="40"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="loan-extra" className="block text-sm font-semibold text-slate-700">
            Optional Extra Monthly Prepayment (₹)
          </label>
          <input
            id="loan-extra"
            type="number"
            min="0"
            step="500"
            value={extraMonthly}
            onChange={(e) => setExtraMonthly(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          />
          <p className="mt-1 text-xs text-slate-500">
            See how paying a little extra each month shrinks your interest and tenure.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Standard Monthly Payment
          </p>
          <p className="mt-1 text-3xl font-extrabold text-slate-900">
            {fmtCurrency(analysis.emi)}
            <span className="text-sm font-normal text-slate-500"> / month</span>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 text-sm">
            <div>
              <p className="text-slate-500">Total Interest</p>
              <p className="font-bold text-slate-900">{fmtCurrency(analysis.stdInterest)}</p>
            </div>
            <div>
              <p className="text-slate-500">Total Cost</p>
              <p className="font-bold text-slate-900">{fmtCurrency(analysis.stdTotal)}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            With +{fmtCurrency(extraMonthly)} / mo Prepayment
          </p>
          <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-emerald-800/80">Interest Saved</p>
              <p className="text-xl font-extrabold text-emerald-700">
                {fmtCurrency(analysis.interestSaved)}
              </p>
            </div>
            <div>
              <p className="text-emerald-800/80">Time Saved</p>
              <p className="text-xl font-extrabold text-emerald-700">
                {Math.floor(analysis.monthsSaved / 12)}y {analysis.monthsSaved % 12}m
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-emerald-800">
            Payoff completed in <strong>{analysis.accelMonths} months</strong> instead of{' '}
            {analysis.months} months.
          </p>
        </div>
      </div>
    </div>
  );
}
