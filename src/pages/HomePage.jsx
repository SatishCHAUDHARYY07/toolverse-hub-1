import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Sparkles,
  ArrowRight,
  Calculator,
  FileText,
  Image as ImageIcon,
  Type,
  BookOpen,
  ShieldCheck,
  Zap,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { TOOLS_CATALOG, TOOL_CATEGORIES } from '../../shared/catalog.js';
import { ARTICLES_DATA } from '../../shared/articles.js';
import ToolCard from '../components/ToolCard.jsx';
import AdSlot from '../components/AdSlot.jsx';

const CATEGORY_ICONS = {
  calculator: Calculator,
  pdf: FileText,
  image: ImageIcon,
  text: Type,
};

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [toolsWithUses, setToolsWithUses] = useState(
    TOOLS_CATALOG.map((t) => ({ ...t, uses: t.initialUses }))
  );
  const [popularTools, setPopularTools] = useState(
    TOOLS_CATALOG.filter((t) => t.popular).map((t) => ({ ...t, uses: t.initialUses }))
  );
  const [articles, setArticles] = useState(ARTICLES_DATA.slice(0, 6));
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState({ type: '', text: '' });

  useEffect(() => {
    document.title = 'ToolVerse — Free Online Calculators, PDF, Image & Text Tools';

    fetch('/api/tools')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.tools) setToolsWithUses(data.tools);
      })
      .catch(() => {});

    fetch('/api/tools/popular?limit=6')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.tools) setPopularTools(data.tools);
      })
      .catch(() => {});

    fetch('/api/articles?limit=6')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.articles) setArticles(data.articles);
      })
      .catch(() => {});
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return toolsWithUses.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [searchQuery, toolsWithUses]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      navigate(`/tools/${searchResults[0].slug}`);
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setSubStatus({ type: '', text: '' });
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubStatus({ type: 'error', text: data.error || 'Could not subscribe.' });
      } else {
        setSubStatus({ type: 'success', text: data.message });
        setEmail('');
      }
    } catch {
      setSubStatus({ type: 'error', text: 'Network error. Please try again.' });
    }
  };

  return (
    <div>
      {/* Hero + Search Bar */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-indigo-50/70 via-white to-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              15 Essential Free Tools • Fast, Accurate &amp; Private
            </span>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Smart Calculators, PDF, Image &amp; Text Tools{' '}
              <span className="text-indigo-600">Built for Everyday Work</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Calculate EMIs, SIP returns, and GST, merge or split PDFs, compress images, and format
              content — all in one fast workspace without signups or watermarks.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative mx-auto mt-8 max-w-2xl">
              <div className="relative flex items-center rounded-2xl border border-slate-300 bg-white p-1.5 shadow-lg shadow-slate-200/60 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-100">
                <Search className="ml-3.5 h-5 w-5 shrink-0 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search any tool (e.g., EMI, PDF Merge, Image Compressor, Word Counter)..."
                  aria-label="Search any tool"
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none sm:text-base"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  Search
                </button>
              </div>

              {/* Quick search suggestions */}
              {!searchQuery && (
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
                  <span>Quick picks:</span>
                  {['EMI Calculator', 'PDF Merge', 'Image Compressor', 'Word Counter'].map((label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setSearchQuery(label)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </form>
          </div>

          {/* Live Search Results Panel */}
          {searchQuery.trim() && (
            <div className="mx-auto mt-8 max-w-5xl rounded-2xl border border-indigo-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-sm font-bold text-slate-800">
                  Search Results for &ldquo;{searchQuery}&rdquo; ({searchResults.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Clear search
                </button>
              </div>

              {searchResults.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {searchResults.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} showUses />
                  ))}
                </div>
              ) : (
                <p className="py-6 text-center text-sm text-slate-500">
                  No tools matched &ldquo;{searchQuery}&rdquo;. Try searching EMI, SIP, PDF, JPG, PNG,
                  or Word Counter.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top AdSense Slot */}
        <div className="mt-8">
          <AdSlot slotName="Homepage Top Responsive Leaderboard" variant="banner" />
        </div>

        {/* Popular Tools Section */}
        <section className="mt-12" aria-labelledby="popular-tools-heading">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Most Used This Week
              </span>
              <h2 id="popular-tools-heading" className="text-2xl font-extrabold text-slate-900">
                Popular Tools
              </h2>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Browse all 15 tools <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} showUses />
            ))}
          </div>
        </section>

        {/* 4 Category Sections: Calculator Tools, PDF Tools, Image Tools, Text Tools */}
        {TOOL_CATEGORIES.map((category) => {
          const catTools = toolsWithUses.filter((t) => t.category === category.id);
          const CatIcon = CATEGORY_ICONS[category.id] || Calculator;

          return (
            <section
              key={category.id}
              id={`section-${category.id}`}
              className="mt-14"
              aria-labelledby={`heading-${category.id}`}
            >
              <div className="flex flex-col gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <CatIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 id={`heading-${category.id}`} className="text-2xl font-extrabold text-slate-900">
                      {category.label}
                    </h2>
                    <p className="text-sm text-slate-500">{category.description}</p>
                  </div>
                </div>
                <Link
                  to={`/tools?category=${category.id}`}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline"
                >
                  View {catTools.length} tools <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {catTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          );
        })}

        {/* Mid-Page AdSense Slot */}
        <div className="mt-14">
          <AdSlot slotName="Homepage Mid-Content Banner" variant="inline" />
        </div>

        {/* Trust & Platform Features */}
        <section className="mt-14 rounded-3xl border border-slate-200 bg-white p-8 sm:p-10">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Built for Accuracy, Speed, and User Privacy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Every calculator formula and file utility on ToolVerse is tested for precision and
              engineered to work cleanly across desktop and mobile devices.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-5">
              <Zap className="h-6 w-6 text-indigo-600" />
              <h3 className="mt-3 text-base font-bold text-slate-900">Instant Processing</h3>
              <p className="mt-1 text-sm text-slate-600">
                Real-time calculations and rapid in-browser &amp; server-backed PDF/image conversions.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <ShieldCheck className="h-6 w-6 text-emerald-600" />
              <h3 className="mt-3 text-base font-bold text-slate-900">Privacy First</h3>
              <p className="mt-1 text-sm text-slate-600">
                No account creation required. Uploaded files are processed in memory and never stored.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5">
              <Globe className="h-6 w-6 text-violet-600" />
              <h3 className="mt-3 text-base font-bold text-slate-900">100% Free &amp; Accessible</h3>
              <p className="mt-1 text-sm text-slate-600">
                Supported by non-intrusive advertising so every utility stays free for everyone.
              </p>
            </div>
          </div>
        </section>

        {/* Latest Articles Section */}
        <section className="mt-14" aria-labelledby="latest-articles-heading">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Guides &amp; Financial Insights
              </span>
              <h2 id="latest-articles-heading" className="text-2xl font-extrabold text-slate-900">
                Latest Articles
              </h2>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:underline"
            >
              Read all articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-indigo-200 tool-card-shadow"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-indigo-700">
                      {article.category}
                    </span>
                    <span className="text-slate-400">{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
                    <Link to={`/articles/${article.slug}`} className="hover:text-indigo-600">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span className="text-slate-400">{article.publishedAt}</span>
                  <Link
                    to={`/articles/${article.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> Read Guide
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section className="mt-14 rounded-3xl bg-slate-900 px-6 py-10 text-white sm:px-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-xl font-bold sm:text-2xl">
                Get New Tools &amp; Practical Guides in Your Inbox
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Join our newsletter for finance tips, document productivity guides, and new utility
                releases. Zero spam.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="w-full max-w-md">
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400"
                >
                  Subscribe
                </button>
              </div>
              {subStatus.text && (
                <p
                  className={`mt-2 flex items-center gap-1.5 text-xs ${
                    subStatus.type === 'success' ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {subStatus.type === 'success' && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {subStatus.text}
                </p>
              )}
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
