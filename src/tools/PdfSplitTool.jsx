import React, { useState } from 'react';
import { Upload, Scissors, Loader2 } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function PdfSplitTool() {
  const [file, setFile] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  const [splitMode, setSplitMode] = useState('range'); // range | all
  const [ranges, setRanges] = useState('1-2');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  const handleFileChange = async (e) => {
    setError('');
    setStatus('');
    const picked = e.target.files?.[0];
    if (!picked) return;
    try {
      const buf = await picked.arrayBuffer();
      const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
      const count = doc.getPageCount();
      setFile(picked);
      setPageCount(count);
      setRanges(count > 1 ? `1-${Math.min(2, count)}` : '1');
    } catch {
      setError('Could not read this PDF file. Please choose a valid PDF.');
    }
  };

  const handleSplit = async () => {
    if (!file) return;
    setProcessing(true);
    setError('');
    setStatus('');

    try {
      if (splitMode === 'range') {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('ranges', ranges);
        const res = await fetch('/api/pdf/split', {
          method: 'POST',
          body: formData,
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || 'Failed to extract pages.');
        }
        const blob = await res.blob();
        downloadBlob(blob, 'toolverse-split.pdf');
        setStatus(`Extracted pages (${ranges}) into toolverse-split.pdf!`);
      } else {
        const buf = await file.arrayBuffer();
        const srcDoc = await PDFDocument.load(buf, { ignoreEncryption: true });
        const zip = new JSZip();
        const total = srcDoc.getPageCount();
        for (let i = 0; i < total; i += 1) {
          const single = await PDFDocument.create();
          const [copied] = await single.copyPages(srcDoc, [i]);
          single.addPage(copied);
          const bytes = await single.save();
          zip.file(`page-${i + 1}.pdf`, bytes);
        }
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        downloadBlob(zipBlob, 'toolverse-split-pages.zip');
        fetch('/api/tools/pdf-split/track', { method: 'POST' }).catch(() => {});
        setStatus(`Split all ${total} pages into toolverse-split-pages.zip!`);
      }
    } catch (err) {
      setError(err.message || 'Split failed.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-9 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
        <Upload className="h-9 w-9 text-indigo-600" />
        <span className="mt-3 text-sm font-bold text-slate-800">
          {file ? `${file.name} (${pageCount} pages)` : 'Click to upload a PDF file'}
        </span>
        <span className="mt-1 text-xs text-slate-500">Select a single PDF to split or extract pages</span>
        <input type="file" accept="application/pdf,.pdf" onChange={handleFileChange} className="hidden" />
      </label>

      {file && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setSplitMode('range')}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold border transition ${
                splitMode === 'range'
                  ? 'border-indigo-600 bg-white text-indigo-700 shadow-sm'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              Extract Page Range (Single PDF)
            </button>
            <button
              type="button"
              onClick={() => setSplitMode('all')}
              className={`rounded-xl px-4 py-2.5 text-sm font-semibold border transition ${
                splitMode === 'all'
                  ? 'border-indigo-600 bg-white text-indigo-700 shadow-sm'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              Split All {pageCount} Pages (ZIP)
            </button>
          </div>

          {splitMode === 'range' && (
            <div>
              <label htmlFor="pdf-range" className="block text-sm font-semibold text-slate-700">
                Page Numbers / Ranges (1 to {pageCount})
              </label>
              <input
                id="pdf-range"
                type="text"
                value={ranges}
                onChange={(e) => setRanges(e.target.value)}
                placeholder="e.g. 1-3, 5"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
              />
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
          {error}
        </div>
      )}
      {status && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-700">
          {status}
        </div>
      )}

      <button
        type="button"
        onClick={handleSplit}
        disabled={!file || processing}
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
      >
        {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Scissors className="h-4 w-4" />}
        {processing ? 'Splitting PDF...' : 'Split & Download'}
      </button>
    </div>
  );
}
