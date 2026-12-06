import React, { useState } from 'react';
import { Upload, Trash2, Download, Loader2, ArrowUp, ArrowDown } from 'lucide-react';

export default function JpgToPdfTool() {
  const [images, setImages] = useState([]);
  const [pageSize, setPageSize] = useState('a4');
  const [margin, setMargin] = useState(24);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFiles = (e) => {
    setError('');
    setSuccess('');
    const picked = Array.from(e.target.files || []).filter((f) =>
      ['image/jpeg', 'image/jpg', 'image/png'].includes(f.type) ||
      /\.(jpe?g|png)$/i.test(f.name)
    );
    if (picked.length === 0) {
      setError('Please select JPG or PNG images.');
      return;
    }
    const items = picked.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages((prev) => [...prev, ...items]);
    e.target.value = '';
  };

  const move = (idx, dir) => {
    const next = idx + dir;
    if (next < 0 || next >= images.length) return;
    const copy = [...images];
    [copy[idx], copy[next]] = [copy[next], copy[idx]];
    setImages(copy);
  };

  const remove = (idx) => {
    setImages((prev) => {
      URL.revokeObjectURL(prev[idx].preview);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleCreatePdf = async () => {
    if (images.length === 0) return;
    setProcessing(true);
    setError('');
    setSuccess('');

    try {
      const formData = new FormData();
      images.forEach((item) => formData.append('files', item.file));
      formData.append('pageSize', pageSize);
      formData.append('margin', String(margin));

      const res = await fetch('/api/pdf/jpg-to-pdf', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to generate PDF.');
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'toolverse-images.pdf';
      a.click();
      URL.revokeObjectURL(url);
      setSuccess(`Compiled ${images.length} image(s) into toolverse-images.pdf!`);
    } catch (err) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-semibold text-slate-700">PDF Page Size</label>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
          >
            <option value="a4">A4 (Standard Print)</option>
            <option value="letter">US Letter</option>
            <option value="fit">Fit to Image Size</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-slate-700">
            Page Margin ({margin}px)
          </label>
          <input
            type="range"
            min="0"
            max="60"
            step="6"
            value={margin}
            onChange={(e) => setMargin(Number(e.target.value))}
            className="mt-3 w-full accent-indigo-600"
          />
        </div>
      </div>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-9 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
        <Upload className="h-9 w-9 text-indigo-600" />
        <span className="mt-3 text-sm font-bold text-slate-800">
          Click to upload JPG or PNG images
        </span>
        <span className="mt-1 text-xs text-slate-500">Add one or multiple photos</span>
        <input
          type="file"
          accept="image/jpeg,image/png,.jpg,.jpeg,.png"
          multiple
          onChange={handleFiles}
          className="hidden"
        />
      </label>

      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {images.map((item, idx) => (
            <div key={idx} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <img src={item.preview} alt={item.file.name} className="h-32 w-full object-cover" />
              <div className="flex items-center justify-between px-2.5 py-2">
                <span className="truncate text-xs font-semibold text-slate-700">#{idx + 1}</span>
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    onClick={() => move(idx, -1)}
                    disabled={idx === 0}
                    className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(idx, 1)}
                    disabled={idx === images.length - 1}
                    className="rounded p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(idx)}
                    className="rounded p-1 text-rose-500 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-700">
          {success}
        </div>
      )}

      <button
        type="button"
        onClick={handleCreatePdf}
        disabled={processing || images.length === 0}
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
      >
        {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        {processing ? 'Building PDF...' : 'Create & Download PDF'}
      </button>
    </div>
  );
}
