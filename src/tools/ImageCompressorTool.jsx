import React, { useEffect, useState } from 'react';
import { Upload, Download } from 'lucide-react';

function formatBytes(bytes) {
  if (!bytes) return '0 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageCompressorTool() {
  const [sourceFile, setSourceFile] = useState(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [quality, setQuality] = useState(0.75);
  const [format, setFormat] = useState('image/jpeg');
  const [maxWidth, setMaxWidth] = useState(1920);
  const [outputUrl, setOutputUrl] = useState('');
  const [outputSize, setOutputSize] = useState(0);
  const [dimensions, setDimensions] = useState({ w: 0, h: 0 });

  useEffect(() => {
    if (!sourceUrl) return;
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      let targetW = img.naturalWidth;
      let targetH = img.naturalHeight;
      if (maxWidth > 0 && targetW > maxWidth) {
        targetH = Math.round((targetH * maxWidth) / targetW);
        targetW = maxWidth;
      }
      setDimensions({ w: targetW, h: targetH });

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, targetW, targetH);
      }
      ctx.drawImage(img, 0, 0, targetW, targetH);
      canvas.toBlob(
        (blob) => {
          if (cancelled || !blob) return;
          setOutputSize(blob.size);
          setOutputUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
        },
        format,
        Number(quality)
      );
    };
    img.src = sourceUrl;
    return () => {
      cancelled = true;
    };
  }, [sourceUrl, quality, format, maxWidth]);

  const handleSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    setSourceFile(file);
    setSourceUrl(URL.createObjectURL(file));
    fetch('/api/tools/image-compressor/track', { method: 'POST' }).catch(() => {});
  };

  const savedPct =
    sourceFile && outputSize > 0
      ? Math.max(0, Math.round(((sourceFile.size - outputSize) / sourceFile.size) * 100))
      : 0;

  const ext = format === 'image/webp' ? 'webp' : 'jpg';

  return (
    <div className="space-y-6">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-9 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
        <Upload className="h-9 w-9 text-indigo-600" />
        <span className="mt-3 text-sm font-bold text-slate-800">
          {sourceFile ? sourceFile.name : 'Click to upload JPG, PNG, or WebP image'}
        </span>
        <span className="mt-1 text-xs text-slate-500">Instant client-side compression</span>
        <input type="file" accept="image/*" onChange={handleSelect} className="hidden" />
      </label>

      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600">
            Quality ({Math.round(quality * 100)}%)
          </label>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.05"
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            className="mt-3 w-full accent-indigo-600"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600">Output Format</label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:outline-none"
          >
            <option value="image/jpeg">JPG / JPEG</option>
            <option value="image/webp">WebP (Smallest)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600">Max Width (px)</label>
          <select
            value={maxWidth}
            onChange={(e) => setMaxWidth(Number(e.target.value))}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold focus:outline-none"
          >
            <option value={0}>Keep Original</option>
            <option value={1920}>1920px (Full HD)</option>
            <option value={1280}>1280px (Web Hero)</option>
            <option value={800}>800px (Blog Post)</option>
          </select>
        </div>
      </div>

      {sourceFile && outputUrl && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">Original Size</p>
              <p className="text-lg font-extrabold text-slate-900">{formatBytes(sourceFile.size)}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">
                Compressed ({dimensions.w}×{dimensions.h})
              </p>
              <p className="text-lg font-extrabold text-indigo-600">{formatBytes(outputSize)}</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs text-emerald-700">Space Saved</p>
              <p className="text-lg font-extrabold text-emerald-700">{savedPct}% smaller</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4">
            <img
              src={outputUrl}
              alt="Compressed preview"
              className="mx-auto max-h-80 rounded-lg object-contain"
            />
          </div>

          <a
            href={outputUrl}
            download={`compressed-${sourceFile.name.replace(/\.[^.]+$/, '')}.${ext}`}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Download className="h-4 w-4" /> Download Compressed Image
          </a>
        </div>
      )}
    </div>
  );
}
