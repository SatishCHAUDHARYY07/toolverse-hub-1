import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE_INFO } from '../config/adsense.js';

function LegalShell({ title, updated, children }) {
  useEffect(() => {
    document.title = `${title} | ToolVerse`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          Legal &amp; Compliance
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">{title}</h1>
        <p className="mt-1 text-xs text-slate-400">Last Updated: {updated}</p>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600">{children}</div>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy" updated="December 6, 2026">
      <section>
        <h2 className="text-lg font-bold text-slate-900">1. Overview &amp; Data Controller</h2>
        <p className="mt-2">
          ToolVerse (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), operated from{' '}
          {SITE_INFO.location}, is committed to protecting visitor privacy. You can use all 15
          calculators, PDF tools, image utilities, and text tools on ToolVerse without creating an
          account or logging in.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">2. Information We Collect</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            <strong>Voluntary Contact &amp; Newsletter Information:</strong> When you submit our
            Contact form or subscribe to our newsletter, we collect the name, email address,
            subject, and message content you voluntarily provide so we can reply or send updates.
          </li>
          <li>
            <strong>Aggregate Usage Counters:</strong> We record anonymous, non-personally
            identifiable tool-open counts to power the &ldquo;Popular Tools&rdquo; section.
          </li>
          <li>
            <strong>Server Log Data:</strong> Standard web server logs (such as browser type,
            referring page, and timestamp) may be processed temporarily for security and uptime
            monitoring.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">3. File &amp; Calculation Processing</h2>
        <p className="mt-2">
          Image Compressor, Image Resizer, PNG to JPG, PDF to JPG, Word Counter, Case Converter, and
          all financial/math calculators run locally inside your browser. Server-assisted PDF Merge,
          PDF Split, and JPG to PDF requests are processed strictly in volatile server memory and
          discarded immediately after returning the output PDF. We do not archive, sell, or share
          user files.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          4. Google AdSense &amp; Third-Party Advertising Cookies
        </h2>
        <p className="mt-2">
          ToolVerse partners with third-party advertising networks, including Google AdSense, to
          keep our tools free for everyone. Third-party vendors, including Google, use cookies to
          serve ads based on a user&rsquo;s prior visits to this website or other websites on the
          Internet.
        </p>
        <p className="mt-2">
          Google&rsquo;s use of advertising cookies enables it and its partners to serve ads to
          users based on their visit to ToolVerse and/or other sites. Users may opt out of
          personalized advertising at any time by visiting{' '}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 underline"
          >
            Google Ads Settings
          </a>
          , reviewing{' '}
          <a
            href="https://policies.google.com/technologies/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 underline"
          >
            How Google uses information from sites that use our services
          </a>
          , or opting out via{' '}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 underline"
          >
            www.aboutads.info/choices
          </a>{' '}
          (US) and{' '}
          <a
            href="https://www.youronlinechoices.eu/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 underline"
          >
            www.youronlinechoices.eu
          </a>{' '}
          (EEA/UK).
        </p>
        <p className="mt-2">
          You can also update your consent preference on ToolVerse anytime using our{' '}
          <Link to="/cookie-policy" className="font-semibold text-indigo-600 underline">
            Cookie Policy
          </Link>{' '}
          or the <strong>Cookie Settings</strong> button in the site footer.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          5. GDPR (EEA/UK) &amp; CCPA/CPRA Privacy Rights
        </h2>
        <p className="mt-2">
          Depending on your jurisdiction, you have the right to request access to, correction of, or
          deletion of any personal information you submitted via our Contact or Newsletter forms,
          withdraw advertising cookie consent, or opt out of personalized ad targeting. We do not
          sell user personal data for monetary consideration.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">6. Children&rsquo;s Privacy (COPPA)</h2>
        <p className="mt-2">
          ToolVerse does not knowingly collect personally identifiable information from children
          under the age of 13. If you believe a child has submitted personal data through our
          contact form, please email us immediately so we can erase it.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">7. Contact Us</h2>
        <p className="mt-2">
          For privacy questions, data deletion requests, or policy inquiries, contact us directly at{' '}
          <a
            href={`mailto:${SITE_INFO.email}`}
            className="font-semibold text-indigo-600 underline"
          >
            {SITE_INFO.email}
          </a>{' '}
          ({SITE_INFO.location}) or via our{' '}
          <Link to="/contact" className="font-semibold text-indigo-600 underline">
            Contact Us page
          </Link>
          .
        </p>
      </section>
    </LegalShell>
  );
}

export function CookiePolicyPage() {
  const openCookieModal = () => {
    window.dispatchEvent(new CustomEvent('open-cookie-settings'));
  };

  return (
    <LegalShell title="Cookie Policy" updated="December 6, 2026">
      <section>
        <h2 className="text-lg font-bold text-slate-900">1. What Are Cookies?</h2>
        <p className="mt-2">
          Cookies and browser local storage are small text files stored by your web browser to
          remember your preferences and enable third-party services such as advertising.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">2. Categories of Cookies Used</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            <strong>Essential Storage:</strong> Stores your consent choice (
            <code>toolverse_cookie_consent</code>) so the consent prompt does not reappear on every
            page visit.
          </li>
          <li>
            <strong>Advertising Cookies (Google AdSense):</strong> When enabled, Google and its
            certified ad technology providers use cookies to deliver relevant or non-personalized
            advertisements, cap ad frequency, and detect invalid click traffic.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">3. Managing Your Preferences</h2>
        <p className="mt-2">
          You can control or delete cookies through your browser settings, opt out via{' '}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 underline"
          >
            Google Ads Settings
          </a>
          , or change your site preference below:
        </p>
        <button
          type="button"
          onClick={openCookieModal}
          className="mt-4 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Manage Cookie Preferences
        </button>
      </section>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  return (
    <LegalShell title="Disclaimer" updated="December 6, 2026">
      <section>
        <h2 className="text-lg font-bold text-slate-900">1. Educational &amp; Informational Use</h2>
        <p className="mt-2">
          All calculators, converters, and articles published on ToolVerse are provided strictly for
          general informational and educational purposes. While we take care to verify standard
          mathematical formulas, ToolVerse makes no warranties regarding completeness, accuracy, or
          fitness for a particular legal, tax, or commercial purpose.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">2. Not Financial, Tax, or Legal Advice</h2>
        <p className="mt-2">
          Outputs from our EMI Calculator, SIP Calculator, Loan Calculator, and GST Calculator are
          mathematical estimates based solely on user inputs. Actual bank EMIs, processing fees,
          prepayment penalties, mutual fund NAV returns, and statutory tax liabilities vary by
          institution and regulation. Consult a qualified financial advisor, chartered accountant,
          or lender before making financial decisions.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          3. Third-Party Advertisements &amp; External Links
        </h2>
        <p className="mt-2">
          ToolVerse may display advertisements served by Google AdSense and links to external
          resources. Advertisements are clearly labeled and do not constitute an endorsement,
          recommendation, or guarantee by ToolVerse of any third-party product or service.
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">4. Document &amp; File Backups</h2>
        <p className="mt-2">
          Users should keep backup copies of important PDFs and images before merging, splitting,
          resizing, compressing, or converting files.
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell title="Terms & Conditions" updated="December 6, 2026">
      <section>
        <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
        <p className="mt-2">
          By accessing and using ToolVerse, you agree to comply with these Terms &amp; Conditions,
          our{' '}
          <Link to="/privacy-policy" className="font-semibold text-indigo-600 underline">
            Privacy Policy
          </Link>
          , and our{' '}
          <Link to="/disclaimer" className="font-semibold text-indigo-600 underline">
            Disclaimer
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">2. Permitted &amp; Prohibited Use</h2>
        <p className="mt-2">
          You may use ToolVerse utilities freely for lawful personal, academic, and business tasks.
          You agree not to:
        </p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>Run automated scraping, denial-of-service floods, or abusive API bots.</li>
          <li>
            Engage in invalid ad-click activity, automated ad impressions, or manipulation of
            advertisements.
          </li>
          <li>Upload malicious executables, unlawful content, or copyrighted material you do not have rights to process.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">
          3. Intellectual Property &amp; Copyright Complaints
        </h2>
        <p className="mt-2">
          Website source code, design, and original editorial guides belong to ToolVerse. Users
          retain full ownership of any files or text processed using our tools. For copyright or
          DMCA inquiries, contact{' '}
          <a
            href={`mailto:${SITE_INFO.email}`}
            className="font-semibold text-indigo-600 underline"
          >
            {SITE_INFO.email}
          </a>
          .
        </p>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-900">4. Limitation of Liability &amp; Governing Law</h2>
        <p className="mt-2">
          ToolVerse is provided &ldquo;as is&rdquo; without warranties of uninterrupted uptime.
          Under no circumstances shall ToolVerse be liable for indirect or consequential damages
          arising from tool outputs or service availability. These terms are governed by the laws of
          India, with operational contact in {SITE_INFO.location}.
        </p>
      </section>
    </LegalShell>
  );
}
