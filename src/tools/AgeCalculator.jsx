import React, { useMemo, useState } from 'react';

function todayIso() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

export default function AgeCalculator() {
  const [dob, setDob] = useState('1998-06-15');
  const [targetDate, setTargetDate] = useState(todayIso());

  const stats = useMemo(() => {
    const start = new Date(dob + 'T00:00:00');
    const end = new Date(targetDate + 'T00:00:00');
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
      return { invalid: true };
    }

    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const diffMs = end.getTime() - start.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;

    // Next birthday countdown relative to targetDate
    let nextBday = new Date(end.getFullYear(), start.getMonth(), start.getDate());
    if (nextBday < end) {
      nextBday = new Date(end.getFullYear() + 1, start.getMonth(), start.getDate());
    }
    const daysToNextBday = Math.ceil((nextBday.getTime() - end.getTime()) / (1000 * 60 * 60 * 24));

    const bornDayName = start.toLocaleDateString('en-US', { weekday: 'long' });

    return {
      invalid: false,
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      totalDays,
      totalHours,
      daysToNextBday,
      bornDayName,
    };
  }, [dob, targetDate]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="dob-input" className="block text-sm font-semibold text-slate-700">
            Date of Birth
          </label>
          <input
            id="dob-input"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="target-input" className="block text-sm font-semibold text-slate-700">
            Calculate Age As Of Date
          </label>
          <input
            id="target-input"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      {stats.invalid ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          Target date must be on or after your Date of Birth.
        </div>
      ) : (
        <>
          <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-100">
              Exact Chronological Age
            </p>
            <p className="mt-2 text-3xl font-extrabold sm:text-4xl">
              {stats.years} Years, {stats.months} Months, {stats.days} Days
            </p>
            <p className="mt-2 text-sm text-indigo-100">
              Born on a <strong className="text-white">{stats.bornDayName}</strong> • Next birthday
              in <strong className="text-white">{stats.daysToNextBday} days</strong>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Total Months</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {stats.totalMonths.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Total Weeks</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {stats.totalWeeks.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Total Days</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {stats.totalDays.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Total Hours</p>
              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {stats.totalHours.toLocaleString()}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
