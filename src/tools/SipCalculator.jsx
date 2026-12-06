import React, { useMemo, useState } from 'react';

const formatINR = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);

export default function SipCalculator() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(10000);
  const [annualReturn, setAnnualReturn] = useState(12);
  const [years, setYears] = useState(15);

  const summary = useMemo(() => {
    const p = Math.max(0, Number(monthlyInvestment) || 0);
    const rate = Math.max(0, Number(annualReturn) || 0);
    const yr = Math.max(1, Math.min(50, Number(years) || 1));
    const i = rate / 12 / 100;
    const n = yr * 12;

    const futureValue =
      i === 0 ? p * n : p * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    const investedAmount = p * n;
    const estReturns = Math.max(0, futureValue - investedAmount);
    const investedPct = futureValue > 0 ? (investedAmount / futureValue) * 100 : 100;

    const projections = [];
    for (let y = 1; y <= yr; y += 1) {
      const m = y * 12;
      const val = i === 0 ? p * m : p * ((Math.pow(1 + i, m) - 1) / i) * (1 + i);
      const inv = p * m;
      projections.push({
        year: y,
        invested: inv,
        gain: Math.max(0, val - inv),
        total: val,
      });
    }

    return { futureValue, investedAmount, estReturns, investedPct, projections };
  }, [monthlyInvestment, annualReturn, years]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm font-semibold text-slate-700">
              <label htmlFor="sip-monthly">Monthly SIP Investment (₹)</label>
              <span className="text-indigo-600">{formatINR(monthlyInvestment)}</span>
            </div>
            <input
              id="sip-monthly"
              type="number"
              min="500"
              max="1000000"
              step="500"
              value={monthlyInvestment}
              onChange={(e) => setMonthlyInvestment(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="range"
              min="500"
              max="200000"
              step="500"
              value={Math.min(200000, Number(monthlyInvestment) || 500)}
              onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold text-slate-700">
              <label htmlFor="sip-rate">Expected Return Rate (% p.a.)</label>
              <span className="text-indigo-600">{annualReturn}%</span>
            </div>
            <input
              id="sip-rate"
              type="number"
              min="1"
              max="35"
              step="0.5"
              value={annualReturn}
              onChange={(e) => setAnnualReturn(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="range"
              min="1"
              max="30"
              step="0.5"
              value={Math.min(30, Number(annualReturn) || 1)}
              onChange={(e) => setAnnualReturn(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold text-slate-700">
              <label htmlFor="sip-years">Investment Duration (Years)</label>
              <span className="text-indigo-600">{years} Years</span>
            </div>
            <input
              id="sip-years"
              type="number"
              min="1"
              max="45"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="range"
              min="1"
              max="40"
              value={Math.min(40, Number(years) || 1)}
              onChange={(e) => setYears(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Projected Maturity Value
            </p>
            <p className="mt-1 text-4xl font-extrabold text-slate-900">
              {formatINR(summary.futureValue)}
            </p>

            <div className="mt-6 space-y-3 border-t border-emerald-100 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Total Invested Capital</span>
                <span className="font-bold text-slate-900">
                  {formatINR(summary.investedAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Estimated Wealth Gain</span>
                <span className="font-bold text-emerald-700">
                  +{formatINR(summary.estReturns)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
              <span>Invested ({summary.investedPct.toFixed(1)}%)</span>
              <span>Returns ({(100 - summary.investedPct).toFixed(1)}%)</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-emerald-500">
              <div
                className="h-full bg-slate-800 transition-all"
                style={{ width: `${summary.investedPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-base font-bold text-slate-900 mb-3">Compounding Growth Milestones</h3>
        <div className="max-h-64 overflow-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-slate-100 text-xs font-bold uppercase text-slate-600">
              <tr>
                <th className="px-4 py-2.5">Year</th>
                <th className="px-4 py-2.5">Invested</th>
                <th className="px-4 py-2.5">Wealth Gain</th>
                <th className="px-4 py-2.5">Total Corpus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {summary.projections.map((p) => (
                <tr key={p.year} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-semibold">Year {p.year}</td>
                  <td className="px-4 py-2 text-slate-700">{formatINR(p.invested)}</td>
                  <td className="px-4 py-2 text-emerald-700">+{formatINR(p.gain)}</td>
                  <td className="px-4 py-2 font-bold text-slate-900">{formatINR(p.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
