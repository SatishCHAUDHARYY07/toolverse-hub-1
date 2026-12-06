import React, { useMemo, useState } from 'react';
import { Copy, Trash2, Check } from 'lucide-react';

const SAMPLE_TEXT =
  'ToolVerse makes daily calculations, PDF editing, image compression, and text analysis effortless. Clear writing improves reader engagement, boosts search visibility, and saves valuable time.';

export default function WordCounterTool() {
  const [text, setText] = useState(SAMPLE_TEXT);
  const [copied, setCopied] = useState(false);

  const metrics = useMemo(() => {
    const trimmed = text.trim();
    const wordsArray = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
    const wordCount = wordsArray.length;
    const charsWithSpaces = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim().length > 0).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n+/).filter((p) => p.trim().length > 0).length : 0;

    const readingMin = Math.max(wordCount > 0 ? 1 : 0, Math.ceil(wordCount / 200));
    const speakingMin = Math.max(wordCount > 0 ? 1 : 0, Math.ceil(wordCount / 130));

    // Top keywords (exclude tiny common words)
    const stopWords = new Set(['the', 'and', 'for', 'that', 'with', 'this', 'from', 'your', 'are', 'was', 'have', 'has', 'but', 'not', 'you', 'all', 'can', 'her', 'his', 'its', 'one', 'our', 'out', 'use', 'into']);
    const freq = {};
    for (const w of wordsArray) {
      const clean = w.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (clean.length >= 3 && !stopWords.has(clean)) {
        freq[clean] = (freq[clean] || 0) + 1;
      }
    }
    const topKeywords = Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    return {
      wordCount,
      charsWithSpaces,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingMin,
      speakingMin,
      topKeywords,
    };
  }, [text]);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          ['Words', metrics.wordCount],
          ['Characters', metrics.charsWithSpaces],
          ['No Spaces', metrics.charsNoSpaces],
          ['Sentences', metrics.sentences],
          ['Paragraphs', metrics.paragraphs],
          ['Read Time', `${metrics.readingMin} min`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-center">
            <p className="text-xs font-medium text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-500">
            Estimated Speaking Time: ~{metrics.speakingMin} min
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy Text'}
            </button>
            <button
              type="button"
              onClick={() => setText('')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          </div>
        </div>
        <textarea
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
          className="w-full rounded-2xl border border-slate-300 p-4 text-sm leading-relaxed text-slate-800 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {metrics.topKeywords.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Top Keywords
          </p>
          <div className="flex flex-wrap gap-2">
            {metrics.topKeywords.map(([word, count]) => (
              <span
                key={word}
                className="rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
              >
                {word} <span className="text-indigo-600">({count})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
