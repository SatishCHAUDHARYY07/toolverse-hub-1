import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import ToolIcon from './ToolIcon.jsx';

const ACCENT_CLASSES = {
  calculator: {
    badge: 'bg-indigo-50 text-indigo-700',
    iconBox: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white',
  },
  pdf: {
    badge: 'bg-rose-50 text-rose-700',
    iconBox: 'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white',
  },
  image: {
    badge: 'bg-emerald-50 text-emerald-700',
    iconBox: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
  },
  text: {
    badge: 'bg-amber-50 text-amber-700',
    iconBox: 'bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white',
  },
};

export default function ToolCard({ tool, showUses = false }) {
  const styles = ACCENT_CLASSES[tool.category] || ACCENT_CLASSES.calculator;

  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 tool-card-shadow"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${styles.iconBox}`}
          >
            <ToolIcon name={tool.icon} className="h-5 w-5" />
          </div>
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles.badge}`}>
            {tool.categoryLabel.replace(' Tools', '')}
          </span>
        </div>

        <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500 line-clamp-2">
          {tool.shortDesc}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-semibold">
        {showUses && tool.uses ? (
          <span className="inline-flex items-center gap-1 text-slate-400">
            <Flame className="h-3.5 w-3.5 text-orange-500" />
            {tool.uses.toLocaleString()} uses
          </span>
        ) : (
          <span className="text-slate-400">Free Online Tool</span>
        )}
        <span className="inline-flex items-center gap-1 text-indigo-600 group-hover:translate-x-0.5 transition-transform">
          Open <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
