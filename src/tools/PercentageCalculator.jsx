import React, { useState } from 'react';

const fmt = (v) => (Number.isFinite(v) ? Number(v.toFixed(4)).toString() : '0');

export default function PercentageCalculator() {
  const [p1Percent, setP1Percent] = useState(15);
  const [p1Of, setP1Of] = useState(2500);

  const [p2Part, setP2Part] = useState(420);
  const [p2Whole, setP2Whole] = useState(600);

  const [p3From, setP3From] = useState(1200);
  const [p3To, setP3To] = useState(1500);

  const r1 = ((Number(p1Percent) || 0) / 100) * (Number(p1Of) || 0);
  const r2 = Number(p2Whole) ? ((Number(p2Part) || 0) / Number(p2Whole)) * 100 : 0;
  const r3 = Number(p3From)
    ? (((Number(p3To) || 0) - Number(p3From)) / Math.abs(Number(p3From))) * 100
    : 0;

  return (
    <div className="space-y-6">
      {/* Mode 1 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
        <h3 className="text-sm font-bold text-slate-800">1. What is X% of Y?</h3>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-sm text-slate-600">What is</span>
          <input
            type="number"
            value={p1Percent}
            onChange={(e) => setP1Percent(e.target.value)}
            className="w-28 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          />
          <span className="text-sm text-slate-600">% of</span>
          <input
            type="number"
            value={p1Of}
            onChange={(e) => setP1Of(e.target.value)}
            className="w-32 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          />
          <span className="text-sm font-semibold text-slate-600">=</span>
          <div className="rounded-xl bg-indigo-600 px-4 py-2 text-base font-extrabold text-white">
            {fmt(r1)}
          </div>
        </div>
      </div>

      {/* Mode 2 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
        <h3 className="text-sm font-bold text-slate-800">2. X is what percent of Y?</h3>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <input
            type="number"
            value={p2Part}
            onChange={(e) => setP2Part(e.target.value)}
            className="w-28 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          />
          <span className="text-sm text-slate-600">is what % of</span>
          <input
            type="number"
            value={p2Whole}
            onChange={(e) => setP2Whole(e.target.value)}
            className="w-32 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          />
          <span className="text-sm font-semibold text-slate-600">=</span>
          <div className="rounded-xl bg-emerald-600 px-4 py-2 text-base font-extrabold text-white">
            {fmt(r2)}%
          </div>
        </div>
      </div>

      {/* Mode 3 */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
        <h3 className="text-sm font-bold text-slate-800">3. Percentage Increase / Decrease</h3>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-sm text-slate-600">From</span>
          <input
            type="number"
            value={p3From}
            onChange={(e) => setP3From(e.target.value)}
            className="w-28 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          />
          <span className="text-sm text-slate-600">to</span>
          <input
            type="number"
            value={p3To}
            onChange={(e) => setP3To(e.target.value)}
            className="w-32 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          />
          <span className="text-sm font-semibold text-slate-600">=</span>
          <div
            className={`rounded-xl px-4 py-2 text-base font-extrabold text-white ${
              r3 >= 0 ? 'bg-indigo-600' : 'bg-rose-600'
            }`}
          >
            {r3 >= 0 ? `+${fmt(r3)}% Increase` : `${fmt(r3)}% Decrease`}
          </div>
        </div>
      </div>
    </div>
  );
}
