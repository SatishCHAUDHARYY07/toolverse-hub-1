import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

/**
 * Clean 404 page with NO advertisements (compliant with Google AdSense
 * policy against placing ads on error or no-content screens).
 */
export default function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found (404) | ToolVerse';
  }, []);

  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">404 Error</p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Page Not Found</h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        The page you requested does not exist or may have been moved. Explore our 15 free tools or
        return to the homepage.
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Go to Home
        </Link>
        <Link
          to="/tools"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Browse All Tools
        </Link>
      </div>
    </div>
  );
}
