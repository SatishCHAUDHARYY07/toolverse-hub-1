import React, { useState } from 'react';
import { ArrowUp, ArrowDown, Trash2, Upload, Download, Loader2 } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';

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

export default function PdfMergeTool() {
  const [files, setFiles] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddFiles = (e) => {
    setError('');
    setSuccessMsg('');
    const picked = Array.from(e.target.files || []).filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (picked.length === 0) {
      setError('Please select valid PDF files.');
      return;
    }
    setFiles((prev) => [...prev, ...picked]);
    e.target.value = '';
  };

  const move = (idx, dir) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= files.length) return;
    const copy = [...files];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setFiles(copy);
  };

  const removeAt = (idx) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      setError('Please upload at least 2 PDF files to merge.');
      return;
    }
    setProcessing(true);
    setError('');
    setSuccessMsg('');

    try {
      const formData = new FormData();
      files.forEach((f) => formData.append('files', f));

      const res = await fetch('/api/pdf/merge', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        const blob = await res.blob();
        downloadBlob(blob, 'toolverse-merged.pdf');
        setSuccessMsg(`Merged ${files.length} PDF files successfully!`);
        return;
      }

      // Fallback client merge if backend returns error/unavailable
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || 'Server merge failed');
    } catch (serverErr) {
      try {
        const mergedPdf = await PDFDocument.create();
        for (const f of files) {
          const buf = await f.arrayBuffer();
          const pdf = await PDFDocument.load(buf, { ignoreEncryption: true });
          const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
          pages.forEach((p) => mergedPdf.addPage(p));
        }
        const bytes = await mergedPdf.save();
        downloadBlob(new Blob([bytes], { type: 'application/pdf' }), 'toolverse-merged.pdf');
        setSuccessMsg(`Merged ${files.length} PDF files successfully!`);
      } catch {
        setError(serverErr.message || 'Could not merge these PDF files.');
      }
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
        <Upload className="h-9 w-9 text-indigo-600" />
        <span className="mt-3 text-sm font-bold text-slate-800">
          Click to upload PDF files (2 or more)
        </span>
        <span className="mt-1 text-xs text-slate-500">Maximum 25MB per file • Ordered queue</span>
        <input
          type="file"
          accept="application/pdf,.pdf"
          multiple
          onChange={handleAddFiles}
          className="hidden"
        />
      </label>

      {files.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Merge Order ({files.length} files)
          </p>
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {files.map((file, idx) => (
              <li key={`${file.name}-${idx}`} className="flex items-center justify-between px-4 py-3">
                <div className="min-w-0 pr-3">
                  <p className="truncate text-sm font-semibold text-slate-800">
                    {idx + 1}. {file.name}
                  </p>
                  <p className="text-xs text-slate-400">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => move(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                    title="Move up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(idx, 1)}
                    disabled={idx === files.length - 1}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                    title="Move down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeAt(idx)}
                    className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                    title="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
          {error}
        </div>
      )}
      {successMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-700">
          {successMsg}
        </div>
      )}

      <button
        type="button"
        onClick={handleMerge}
        disabled={processing || files.length < 2}
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
      >
        {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        {processing ? 'Merging PDFs...' : 'Merge & Download PDF'}
      </button>
    </div>
  );
}
