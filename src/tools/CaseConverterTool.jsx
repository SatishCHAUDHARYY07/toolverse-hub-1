import React, { useState } from 'react';
import { Copy, Download, Trash2, Check } from 'lucide-react';

function toSentenceCase(str) {
  return str
    .toLowerCase()
    .replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
}

function toTitleCase(str) {
  const minor = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'nor', 'of', 'on', 'or', 'so', 'the', 'to', 'up', 'yet']);
  return str
    .toLowerCase()
    .split(/\b/)
    .map((word, idx, arr) => {
      if (!/[a-z]/i.test(word)) return word;
      if (idx > 0 && idx < arr.length - 1 && minor.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join('');
}

function toCamelCase(str) {
  const words = str.trim().split(/[^a-zA-Z0-9]+/).filter(Boolean);
  return words
    .map((w, i) =>
      i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
    )
    .join('');
}

function toSnakeCase(str) {
  return str
    .trim()
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase())
    .join('_');
}

function toKebabCase(str) {
  return str
    .trim()
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase())
    .join('-');
}

function toAlternatingCase(str) {
  return str
    .split('')
    .map((ch, i) => (i % 2 === 0 ? ch.toLowerCase() : ch.toUpperCase()))
    .join('');
}

export default function CaseConverterTool() {
  const [text, setText] = useState('Welcome to ToolVerse case converter utility for writers and developers.');
  const [copied, setCopied] = useState(false);

  const transform = (fn) => {
    setText((prev) => fn(prev));
    fetch('/api/tools/case-converter/track', { method: 'POST' }).catch(() => {});
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'converted-text.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const buttons = [
    ['Sentence case', toSentenceCase],
    ['lowercase', (s) => s.toLowerCase()],
    ['UPPERCASE', (s) => s.toUpperCase()],
    ['Title Case', toTitleCase],
    ['aLtErNaTiNg cAsE', toAlternatingCase],
    ['camelCase', toCamelCase],
    ['snake_case', toSnakeCase],
    ['kebab-case', toKebabCase],
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {buttons.map(([label, fn]) => (
          <button
            key={label}
            type="button"
            onClick={() => transform(fn)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700"
          >
            {label}
          </button>
        ))}
      </div>

      <textarea
        rows={8}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text here..."
        className="w-full rounded-2xl border border-slate-300 p-4 text-sm leading-relaxed text-slate-800 focus:border-indigo-500 focus:outline-none"
      />

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Copied!' : 'Copy Result'}
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Download className="h-4 w-4" /> Download .TXT
        </button>
        <button
          type="button"
          onClick={() => setText('')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50"
        >
          <Trash2 className="h-4 w-4" /> Clear
        </button>
      </div>
    </div>
  );
}
