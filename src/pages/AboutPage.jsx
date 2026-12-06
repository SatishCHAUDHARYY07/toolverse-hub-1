import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Cpu, HeartHandshake, Award, MapPin, Mail } from 'lucide-react';
import { SITE_INFO } from '../config/adsense.js';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Us | ToolVerse';
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          About ToolVerse
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Fast, Reliable Everyday Utilities Built for Everyone
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          ToolVerse was created with a simple goal: bring the most frequently needed financial
          calculators, PDF document workflows, image optimization tools, and writing utilities into
          one clean, distraction-free web platform.
        </p>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Instead of forcing users to install bulky desktop apps, register accounts, or navigate
          cluttered pop-ups, every tool on ToolVerse opens instantly in your browser on desktop,
          tablet, and mobile devices.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-6">
            <Cpu className="h-6 w-6 text-indigo-600" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">Verified Formulas</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Our EMI, SIP, GST, Loan, Percentage, and Age calculators follow standard banking and
              mathematical formulas so you can plan budgets with confidence.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-6">
            <ShieldCheck className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">Privacy-Conscious Design</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Image compression, resizing, PDF-to-JPG rendering, and text analysis run directly in
              your browser, while server-assisted PDF merges process files purely in memory.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-6">
            <Award className="h-6 w-6 text-amber-600" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">Original Editorial Guides</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Alongside every tool, our editorial team publishes original tutorials and FAQs
              explaining how calculations work in real-world scenarios.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-6">
            <HeartHandshake className="h-6 w-6 text-rose-600" />
            <h2 className="mt-3 text-lg font-bold text-slate-900">Transparent Operations</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Questions or feedback? Reach us via our{' '}
              <Link to="/contact" className="font-semibold text-indigo-600 hover:underline">
                Contact page
              </Link>{' '}
              or read our{' '}
              <Link to="/privacy-policy" className="font-semibold text-indigo-600 hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-base font-bold text-slate-900">Publisher &amp; Contact Details</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600 sm:flex-row sm:items-center sm:gap-6">
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 text-indigo-600" />
              <a href={`mailto:${SITE_INFO.email}`} className="font-semibold text-slate-800 hover:text-indigo-600">
                {SITE_INFO.email}
              </a>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-indigo-600" />
              <span>{SITE_INFO.location}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
