import React, { useState } from 'react';
import { Upload, Download, Loader2, Archive } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import JSZip from 'jszip';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export default function PdfToJpgTool() {
  const [file, setFile] = useState(null);
  const [scale, setScale] = useState(1.5);
  const [quality, setQuality] = useState(0.9);
  const [pages, setPages] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = async (pickedFile = file) => {
    if (!pickedFile) return;
    setProcessing(true);
    setError('');
    setPages([]);

    try {
      const arrayBuffer = await pickedFile.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const rendered = [];

      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
        const page = await pdf.getPage(pageNum);
        const viewport = page.getViewport({ scale: Number(scale) });
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        await page.render({ canvasContext: ctx, viewport }).promise;
        const dataUrl = canvas.toDataURL('image/jpeg', Number(quality));
        rendered.push({ pageNum, dataUrl });
      }

      setPages(rendered);
      fetch('/api/tools/pdf-to-jpg/track', { method: 'POST' }).catch(() => {});
    } catch (err) {
      setError(`Could not render PDF pages: ${err.message}`);
    } finally {
      setProcessing(false);
    }
  };

  const handleFileSelect = (e) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    setFile(picked);
    handleConvert(picked);
  };

  const downloadAllZip = async () => {
    const zip = new JSZip();
    for (const p of pages) {
      const base64 = p.dataUrl.split(',')[1];
      zip.file(`page-${p.pageNum}.jpg`, base64, { base64: true });
    }
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'toolverse-pdf-pages.zip';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-slate-700">Resolution Scale</label>
          <select
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          >
            <option value={1}>1.0x (Standard)</option>
            <option value={1.5}>1.5x (High Clarity)</option>
            <option value={2}>2.0x (Ultra HD)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">
            JPG Quality ({Math.round(quality * 100)}%)
          </label>
          <input
            type="range"
            min="0.5"
            max="1"
            step="0.05"
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="mt-3 w-full accent-indigo-600"
          />
        </div>
      </div>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-9 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
        <Upload className="h-9 w-9 text-indigo-600" />
        <span className="mt-3 text-sm font-bold text-slate-800">
          {file ? file.name : 'Click to upload a PDF to convert to JPG'}
        </span>
        <span className="mt-1 text-xs text-slate-500">
          Processed privately inside your browser — zero server upload
        </span>
        <input type="file" accept="application/pdf,.pdf" onChange={handleFileSelect} className="hidden" />
      </label>

      {file && !processing && (
        <button
          type="button"
          onClick={() => handleConvert(file)}
          className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600"
        >
          Re-render with Current Settings
        </button>
      )}

      {processing && (
        <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600">
          <Loader2 className="h-4 w-4 animate-spin" /> Rendering PDF pages to JPG...
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
          {error}
        </div>
      )}

      {pages.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-bold text-slate-800">
              Converted {pages.length} Page{pages.length > 1 ? 's' : ''}
            </p>
            <button
              type="button"
              onClick={downloadAllZip}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Archive className="h-4 w-4" /> Download All (ZIP)
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((p) => (
              <div key={p.pageNum} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <img
                  src={p.dataUrl}
                  alt={`PDF page ${p.pageNum}`}
                  className="h-52 w-full bg-slate-100 object-contain p-2"
                />
                <div className="flex items-center justify-between border-t border-slate-100 px-3 py-2.5">
                  <span className="text-xs font-bold text-slate-700">Page {p.pageNum}</span>
                  <a
                    href={p.dataUrl}
                    download={`page-${p.pageNum}.jpg`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" /> Save JPG
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
