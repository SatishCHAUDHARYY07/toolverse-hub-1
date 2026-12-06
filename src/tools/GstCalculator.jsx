import React, { useMemo, useState } from 'react';

const formatNum = (n) =>
  new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(n) ? n : 0);

const SLABS = [3, 5, 12, 18, 28];

export default function GstCalculator() {
  const [mode, setMode] = useState('exclusive'); // exclusive | inclusive
  const [amount, setAmount] = useState(10000);
  const [gstRate, setGstRate] = useState(18);

  const calc = useMemo(() => {
    const val = Math.max(0, Number(amount) || 0);
    const rate = Math.max(0, Number(gstRate) || 0);

    let netAmount = 0;
    let gstAmount = 0;
    let totalAmount = 0;

    if (mode === 'exclusive') {
      netAmount = val;
      gstAmount = (val * rate) / 100;
      totalAmount = netAmount + gstAmount;
    } else {
      totalAmount = val;
      netAmount = val / (1 + rate / 100);
      gstAmount = totalAmount - netAmount;
    }

    return {
      netAmount,
      gstAmount,
      cgst: gstAmount / 2,
      sgst: gstAmount / 2,
      totalAmount,
    };
  }, [mode, amount, gstRate]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div className="space-y-6">
        <div>
          <span className="block text-sm font-semibold text-slate-700 mb-2">Tax Calculation Mode</span>
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setMode('exclusive')}
              className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                mode === 'exclusive' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'
              }`}
            >
              Add GST (Exclusive)
            </button>
            <button
              type="button"
              onClick={() => setMode('inclusive')}
              className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                mode === 'inclusive' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'
              }`}
            >
              Remove GST (Inclusive)
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="gst-amount" className="block text-sm font-semibold text-slate-700">
            {mode === 'exclusive' ? 'Original Net Amount (₹)' : 'GST-Inclusive Gross Amount (₹)'}
          </label>
          <input
            id="gst-amount"
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-base font-semibold focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            GST Slab Rate (%)
          </label>
          <div className="flex flex-wrap gap-2">
            {SLABS.map((slab) => (
              <button
                key={slab}
                type="button"
                onClick={() => setGstRate(slab)}
                className={`rounded-xl px-4 py-2 text-sm font-bold border transition ${
                  Number(gstRate) === slab
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {slab}%
              </button>
            ))}
            <input
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={gstRate}
              onChange={(e) => setGstRate(e.target.value)}
              aria-label="Custom GST percentage"
              className="w-24 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <span className="text-sm font-medium text-slate-600">Net Base Price (Excl. GST)</span>
          <span className="text-lg font-bold text-slate-900">₹{formatNum(calc.netAmount)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-600">CGST ({(Number(gstRate) / 2).toFixed(2)}%)</span>
          <span className="text-sm font-semibold text-slate-800">₹{formatNum(calc.cgst)}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-600">SGST ({(Number(gstRate) / 2).toFixed(2)}%)</span>
          <span className="text-sm font-semibold text-slate-800">₹{formatNum(calc.sgst)}</span>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-3">
          <span className="text-sm font-semibold text-slate-700">Total GST ({gstRate}%)</span>
          <span className="text-lg font-bold text-indigo-600">₹{formatNum(calc.gstAmount)}</span>
        </div>

        <div className="rounded-xl bg-indigo-600 p-4 text-white flex items-center justify-between">
          <span className="text-sm font-semibold">Final Invoice Amount</span>
          <span className="text-2xl font-extrabold">₹{formatNum(calc.totalAmount)}</span>
        </div>
      </div>
    </div>
  );
}
