import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { getArticleBySlug } from '../../shared/articles.js';
import { getToolBySlug } from '../../shared/catalog.js';
import AdSlot from '../components/AdSlot.jsx';
import ToolCard from '../components/ToolCard.jsx';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  useEffect(() => {
    if (article) {
      document.title = `${article.title} | ToolVerse`;
    }
    window.scrollTo(0, 0);
  }, [article]);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Article Not Found</h1>
        <Link to="/articles" className="mt-4 inline-block text-sm font-semibold text-indigo-600">
          ← Back to all articles
        </Link>
      </div>
    );
  }

  const relatedTools = (article.relatedTools || []).map((s) => getToolBySlug(s)).filter(Boolean);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/articles"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-600"
      >
        <ArrowLeft className="h-4 w-4" /> All Articles
      </Link>

      <article className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10">
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
          {article.category}
        </span>
        <h1 className="mt-4 text-2xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
          {article.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-5 border-b border-slate-100 pb-6 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" /> {article.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" /> {article.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {article.readTime}
          </span>
        </div>

        <p className="mt-6 rounded-2xl bg-slate-50 p-4 text-base font-medium leading-relaxed text-slate-700">
          {article.excerpt}
        </p>

        <div className="my-6">
          <AdSlot slotName="Article In-Content Banner" variant="inline" />
        </div>

        <div className="space-y-8">
          {article.sections.map((sec, idx) => (
            <section key={idx}>
              <h2 className="text-xl font-bold text-slate-900">{sec.heading}</h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-600">
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </article>

      {relatedTools.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-extrabold text-slate-900">Try Related Tools</h2>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
