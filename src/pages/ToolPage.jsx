import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, HelpCircle, ListChecks } from 'lucide-react';
import { TOOLS_CATALOG, getToolBySlug } from '../../shared/catalog.js';
import AdSlot from '../components/AdSlot.jsx';
import ToolCard from '../components/ToolCard.jsx';
import ToolIcon from '../components/ToolIcon.jsx';

import EmiCalculator from '../tools/EmiCalculator.jsx';
import SipCalculator from '../tools/SipCalculator.jsx';
import GstCalculator from '../tools/GstCalculator.jsx';
import AgeCalculator from '../tools/AgeCalculator.jsx';
import PercentageCalculator from '../tools/PercentageCalculator.jsx';
import LoanCalculator from '../tools/LoanCalculator.jsx';
import PdfMergeTool from '../tools/PdfMergeTool.jsx';
import PdfSplitTool from '../tools/PdfSplitTool.jsx';
import PdfToJpgTool from '../tools/PdfToJpgTool.jsx';
import JpgToPdfTool from '../tools/JpgToPdfTool.jsx';
import ImageCompressorTool from '../tools/ImageCompressorTool.jsx';
import ImageResizerTool from '../tools/ImageResizerTool.jsx';
import PngToJpgTool from '../tools/PngToJpgTool.jsx';
import WordCounterTool from '../tools/WordCounterTool.jsx';
import CaseConverterTool from '../tools/CaseConverterTool.jsx';

const TOOL_COMPONENTS = {
  'emi-calculator': EmiCalculator,
  'sip-calculator': SipCalculator,
  'gst-calculator': GstCalculator,
  'age-calculator': AgeCalculator,
  'percentage-calculator': PercentageCalculator,
  'loan-calculator': LoanCalculator,
  'pdf-merge': PdfMergeTool,
  'pdf-split': PdfSplitTool,
  'pdf-to-jpg': PdfToJpgTool,
  'jpg-to-pdf': JpgToPdfTool,
  'image-compressor': ImageCompressorTool,
  'image-resizer': ImageResizerTool,
  'png-to-jpg': PngToJpgTool,
  'word-counter': WordCounterTool,
  'case-converter': CaseConverterTool,
};

export default function ToolPage() {
  const { slug } = useParams();
  const tool = getToolBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (tool) {
      document.title = `${tool.name} — Free Online ${tool.categoryLabel} | ToolVerse`;
      fetch(`/api/tools/${tool.slug}/track`, { method: 'POST' }).catch(() => {});
    }
  }, [tool]);

  if (!tool) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Tool Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested utility could not be located.
        </p>
        <Link
          to="/tools"
          className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Browse All 15 Tools
        </Link>
      </div>
    );
  }

  const ToolComponent = TOOL_COMPONENTS[tool.slug];
  const related = TOOLS_CATALOG.filter(
    (t) => t.category === tool.category && t.slug !== tool.slug
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
        <Link to="/" className="hover:text-indigo-600">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/tools?category=${tool.category}`} className="hover:text-indigo-600">
          {tool.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-slate-800">{tool.name}</span>
      </nav>

      {/* Top Ad */}
      <div className="mt-5">
        <AdSlot slotName={`${tool.name} Top Leaderboard`} variant="banner" />
      </div>

      {/* Main Tool Container */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-start gap-4 border-b border-slate-100 pb-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white">
                <ToolIcon name={tool.icon} className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {tool.categoryLabel}
                </span>
                <h1 className="mt-0.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {tool.name}
                </h1>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{tool.longDesc}</p>
              </div>
            </div>

            <div className="mt-6">{ToolComponent ? <ToolComponent /> : null}</div>
          </div>

          {/* How To Use */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
              <ListChecks className="h-5 w-5 text-indigo-600" />
              How to Use {tool.name}
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-slate-600">
              {tool.howToUse.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQs */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
              <HelpCircle className="h-5 w-5 text-indigo-600" />
              Frequently Asked Questions
            </h2>
            <div className="mt-5 space-y-5">
              {tool.faqs.map((faq, i) => (
                <div key={i} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                  <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <AdSlot slotName={`${tool.name} Sidebar 300x250`} variant="sidebar" />

          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-base font-extrabold text-slate-900">
              More in {tool.categoryLabel}
            </h3>
            <div className="mt-4 space-y-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/tools/${rel.slug}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 transition hover:border-indigo-200 hover:bg-indigo-50/40"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm">
                    <ToolIcon name={rel.icon} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">{rel.name}</p>
                    <p className="truncate text-xs text-slate-500">{rel.shortDesc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Related Tools */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-extrabold text-slate-900">Related Tools You May Like</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
