import React, { useState } from 'react';
import { Upload, Download, Lock, Unlock } from 'lucide-react';

const PRESETS = [
  { label: 'Instagram Square (1080×1080)', w: 1080, h: 1080 },
  { label: 'YouTube Thumb (1280×720)', w: 1280, h: 720 },
  { label: 'Full HD (1920×1080)', w: 1920, h: 1080 },
  { label: 'Avatar (512×512)', w: 512, h: 512 },
];

export default function ImageResizerTool() {
  const [file, setFile] = useState(null);
  const [srcUrl, setSrcUrl] = useState('');
  const [orig, setOrig] = useState({ w: 0, h: 0 });
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [lockAspect, setLockAspect] = useState(true);
  const [format, setFormat] = useState('image/png');
  const [resultUrl, setResultUrl] = useState('');

  const handleFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (srcUrl) URL.revokeObjectURL(srcUrl);
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      setOrig({ w: img.naturalWidth, h: img.naturalHeight });
      setWidth(img.naturalWidth);
      setHeight(img.naturalHeight);
    };
    img.src = url;
    setFile(f);
    setSrcUrl(url);
    setResultUrl('');
  };

  const handleWidthChange = (val) => {
    const w = Math.max(1, Number(val) || 1);
    setWidth(w);
    if (lockAspect && orig.w > 0) {
      setHeight(Math.max(1, Math.round((w * orig.h) / orig.w)));
    }
  };

  const handleHeightChange = (val) => {
    const h = Math.max(1, Number(val) || 1);
    setHeight(h);
    if (lockAspect && orig.h > 0) {
      setWidth(Math.max(1, Math.round((h * orig.w) / orig.h)));
    }
  };

  const applyPreset = (w, h) => {
    setLockAspect(false);
    setWidth(w);
    setHeight(h);
  };

  const handleResize = () => {
    if (!srcUrl) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
      }
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          if (resultUrl) URL.revokeObjectURL(resultUrl);
          setResultUrl(URL.createObjectURL(blob));
          fetch('/api/tools/image-resizer/track', { method: 'POST' }).catch(() => {});
        },
        format,
        0.92
      );
    };
    img.src = srcUrl;
  };

  const ext = format === 'image/jpeg' ? 'jpg' : format === 'image/webp' ? 'webp' : 'png';

  return (
    <div className="space-y-6">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-9 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
        <Upload className="h-9 w-9 text-indigo-600" />
        <span className="mt-3 text-sm font-bold text-slate-800">
          {file ? `${file.name} (${orig.w} × ${orig.h} px)` : 'Click to upload an image to resize'}
        </span>
        <span className="mt-1 text-xs text-slate-500">Supports PNG, JPG, WebP</span>
        <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
      </label>

      {file && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => applyPreset(p.w, p.h)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-600"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 items-end">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Width (px)</label>
              <input
                type="number"
                min="1"
                max="10000"
                value={width}
                onChange={(e) => handleWidthChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Height (px)</label>
              <input
                type="number"
                min="1"
                max="10000"
                value={height}
                onChange={(e) => handleHeightChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:outline-none"
              />
            </div>
            <div>
              <button
                type="button"
                onClick={() => setLockAspect((v) => !v)}
                className={`w-full inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-semibold ${
                  lockAspect
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-slate-300 bg-white text-slate-600'
                }`}
              >
                {lockAspect ? <Lock className="h-4 w-4" /> : <Unlock className="h-4 w-4" />}
                {lockAspect ? 'Ratio Locked' : 'Free Ratio'}
              </button>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Format</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:outline-none"
              >
                <option value="image/png">PNG</option>
                <option value="image/jpeg">JPG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResize}
            className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Resize Image ({width}×{height})
          </button>
        </div>
      )}

      {resultUrl && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <img src={resultUrl} alt="Resized output" className="mx-auto max-h-72 object-contain" />
          </div>
          <a
            href={resultUrl}
            download={`resized-${width}x${height}.${ext}`}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Download className="h-4 w-4" /> Download Resized Image
          </a>
        </div>
      )}
    </div>
  );
}
