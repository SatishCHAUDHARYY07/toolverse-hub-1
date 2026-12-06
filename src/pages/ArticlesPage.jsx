import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { ARTICLES_DATA } from '../../shared/articles.js';
import AdSlot from '../components/AdSlot.jsx';

export default function ArticlesPage() {
  const [articles, setArticles] = useState(ARTICLES_DATA);

  useEffect(() => {
    document.title = 'Latest Guides & Articles | ToolVerse';
    fetch('/api/articles')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.articles) setArticles(d.articles);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          Knowledge Center
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Latest Articles &amp; Guides</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Practical tutorials on personal finance, tax math, PDF workflows, web image compression,
          and writing productivity.
        </p>
      </div>

      <div className="mt-6">
        <AdSlot slotName="Articles Directory Banner" variant="banner" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <article
            key={article.slug}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 tool-card-shadow"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-indigo-700">
                  {article.category}
                </span>
                <span className="text-slate-400">{article.readTime}</span>
              </div>
              <h2 className="mt-3 text-lg font-bold text-slate-900">
                <Link to={`/articles/${article.slug}`} className="hover:text-indigo-600">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
              <span className="text-slate-400">{article.publishedAt}</span>
              <Link
                to={`/articles/${article.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-indigo-600 hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" /> Read Full Guide
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
