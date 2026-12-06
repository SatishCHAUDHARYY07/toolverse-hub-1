import React, { useMemo, useState } from 'react';

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(val) ? val : 0);

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState(1500000);
  const [rate, setRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(15);

  const result = useMemo(() => {
    const p = Math.max(0, Number(principal) || 0);
    const annualRate = Math.max(0, Number(rate) || 0);
    const months = Math.max(1, Math.round((Number(tenureYears) || 1) * 12));
    const r = annualRate / 12 / 100;

    let emi = 0;
    if (r === 0) {
      emi = p / months;
    } else {
      const factor = Math.pow(1 + r, months);
      emi = (p * r * factor) / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = Math.max(0, totalPayment - p);
    const principalPct = totalPayment > 0 ? (p / totalPayment) * 100 : 100;

    // Yearly amortization summary
    const yearly = [];
    let balance = p;
    for (let yr = 1; yr <= Math.ceil(months / 12); yr += 1) {
      let yrPrincipal = 0;
      let yrInterest = 0;
      const mInYear = Math.min(12, months - (yr - 1) * 12);
      for (let m = 0; m < mInYear; m += 1) {
        const interestM = balance * r;
        const principalM = Math.min(balance, emi - interestM);
        yrInterest += interestM;
        yrPrincipal += principalM;
        balance = Math.max(0, balance - principalM);
      }
      yearly.push({
        year: yr,
        principalPaid: yrPrincipal,
        interestPaid: yrInterest,
        endingBalance: balance,
      });
    }

    return { emi, totalPayment, totalInterest, principalPct, yearly };
  }, [principal, rate, tenureYears]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm font-semibold text-slate-700">
              <label htmlFor="emi-principal">Loan Amount (₹)</label>
              <span className="text-indigo-600">{formatCurrency(principal)}</span>
            </div>
            <input
              id="emi-principal"
              type="number"
              min="10000"
              max="100000000"
              step="10000"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="range"
              min="50000"
              max="20000000"
              step="50000"
              value={Math.min(20000000, Number(principal) || 50000)}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold text-slate-700">
              <label htmlFor="emi-rate">Interest Rate (% p.a.)</label>
              <span className="text-indigo-600">{rate}%</span>
            </div>
            <input
              id="emi-rate"
              type="number"
              min="0.1"
              max="36"
              step="0.1"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="range"
              min="1"
              max="24"
              step="0.1"
              value={Math.min(24, Number(rate) || 1)}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold text-slate-700">
              <label htmlFor="emi-tenure">Loan Tenure (Years)</label>
              <span className="text-indigo-600">{tenureYears} Years</span>
            </div>
            <input
              id="emi-tenure"
              type="number"
              min="1"
              max="40"
              value={tenureYears}
              onChange={(e) => setTenureYears(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={Math.min(30, Number(tenureYears) || 1)}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </div>
        </div>

        {/* Results */}
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Monthly EMI Payable
            </p>
            <p className="mt-1 text-4xl font-extrabold text-slate-900">
              {formatCurrency(result.emi)}
            </p>

            <div className="mt-6 space-y-3 border-t border-indigo-100 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Principal Amount</span>
                <span className="font-bold text-slate-900">{formatCurrency(principal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Total Interest Payable</span>
                <span className="font-bold text-rose-600">
                  {formatCurrency(result.totalInterest)}
                </span>
              </div>
              <div className="flex justify-between border-t border-indigo-100 pt-2">
                <span className="font-semibold text-slate-800">Total Amount Payable</span>
                <span className="font-extrabold text-slate-900">
                  {formatCurrency(result.totalPayment)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
              <span>Principal ({result.principalPct.toFixed(1)}%)</span>
              <span>Interest ({(100 - result.principalPct).toFixed(1)}%)</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-rose-400">
              <div
                className="h-full bg-indigo-600 transition-all"
                style={{ width: `${result.principalPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Yearly Breakdown */}
      <div>
        <h3 className="text-base font-bold text-slate-900 mb-3">Year-by-Year Amortization Schedule</h3>
        <div className="max-h-72 overflow-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-slate-100 text-xs font-bold uppercase text-slate-600">
              <tr>
                <th className="px-4 py-2.5">Year</th>
                <th className="px-4 py-2.5">Principal Paid</th>
                <th className="px-4 py-2.5">Interest Paid</th>
                <th className="px-4 py-2.5">Ending Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {result.yearly.map((row) => (
                <tr key={row.year} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-semibold text-slate-800">Year {row.year}</td>
                  <td className="px-4 py-2 text-indigo-700">{formatCurrency(row.principalPaid)}</td>
                  <td className="px-4 py-2 text-rose-600">{formatCurrency(row.interestPaid)}</td>
                  <td className="px-4 py-2 text-slate-700">{formatCurrency(row.endingBalance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
