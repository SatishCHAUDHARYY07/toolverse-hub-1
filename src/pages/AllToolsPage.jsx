import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { TOOLS_CATALOG, TOOL_CATEGORIES } from '../../shared/catalog.js';
import ToolCard from '../components/ToolCard.jsx';
import AdSlot from '../components/AdSlot.jsx';

export default function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCat = searchParams.get('category') || 'all';
  const [query, setQuery] = useState('');
  const [tools, setTools] = useState(TOOLS_CATALOG.map((t) => ({ ...t, uses: t.initialUses })));

  useEffect(() => {
    document.title = 'All 15 Free Online Tools | ToolVerse';
    fetch('/api/tools')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.tools) setTools(data.tools);
      })
      .catch(() => {});
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      const catOk = activeCat === 'all' || t.category === activeCat;
      const qOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [tools, activeCat, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="text-3xl font-extrabold text-slate-900">All Online Tools (15)</h1>
        <p className="mt-2 text-sm text-slate-600">
          Browse our complete suite of Calculator, PDF, Image, and Text utilities.
        </p>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                activeCat === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All ({tools.length})
            </button>
            {TOOL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSearchParams({ category: cat.id })}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  activeCat === cat.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter tools..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <AdSlot slotName="All Tools Directory Leaderboard" variant="banner" />
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} showUses />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center text-slate-500">
          No matching tools found. Try clearing your filter.
        </div>
      )}
    </div>
  );
}
