import React, { useState } from 'react';
import { Upload, Download, Archive } from 'lucide-react';
import JSZip from 'jszip';

export default function PngToJpgTool() {
  const [items, setItems] = useState([]);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [quality, setQuality] = useState(0.9);
  const [converted, setConverted] = useState([]);

  const handleSelect = (e) => {
    const files = Array.from(e.target.files || []).filter(
      (f) => f.type === 'image/png' || f.name.toLowerCase().endsWith('.png')
    );
    if (files.length === 0) return;
    setItems(files);
    convertBatch(files, bgColor, quality);
  };

  const convertBatch = async (files, bg, qual) => {
    const out = [];
    for (const file of files) {
      const url = URL.createObjectURL(file);
      const result = await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
          const jpgDataUrl = canvas.toDataURL('image/jpeg', Number(qual));
          URL.revokeObjectURL(url);
          resolve({
            name: file.name.replace(/\.png$/i, '.jpg'),
            dataUrl: jpgDataUrl,
            w: img.naturalWidth,
            h: img.naturalHeight,
          });
        };
        img.src = url;
      });
      out.push(result);
    }
    setConverted(out);
    if (out.length > 0) {
      fetch('/api/tools/png-to-jpg/track', { method: 'POST' }).catch(() => {});
    }
  };

  const downloadZip = async () => {
    const zip = new JSZip();
    converted.forEach((c) => {
      zip.file(c.name, c.dataUrl.split(',')[1], { base64: true });
    });
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'toolverse-png-to-jpg.zip';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-600">
            Transparency Fill Background
          </label>
          <div className="mt-2 flex items-center gap-2">
            {['#ffffff', '#000000', '#f1f5f9'].map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => {
                  setBgColor(hex);
                  if (items.length) convertBatch(items, hex, quality);
                }}
                className={`h-8 w-8 rounded-lg border ${
                  bgColor === hex ? 'ring-2 ring-indigo-600' : 'border-slate-300'
                }`}
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
            <input
              type="color"
              value={bgColor}
              onChange={(e) => {
                setBgColor(e.target.value);
                if (items.length) convertBatch(items, e.target.value, quality);
              }}
              className="h-8 w-12 cursor-pointer rounded border border-slate-300 bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600">
            JPG Quality ({Math.round(quality * 100)}%)
          </label>
          <input
            type="range"
            min="0.5"
            max="1"
            step="0.05"
            value={quality}
            onChange={(e) => {
              const q = Number(e.target.value);
              setQuality(q);
              if (items.length) convertBatch(items, bgColor, q);
            }}
            className="mt-3 w-full accent-indigo-600"
          />
        </div>
      </div>

      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-6 py-9 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30">
        <Upload className="h-9 w-9 text-indigo-600" />
        <span className="mt-3 text-sm font-bold text-slate-800">
          Click to upload one or more PNG images
        </span>
        <span className="mt-1 text-xs text-slate-500">Batch PNG to JPG conversion</span>
        <input type="file" accept="image/png,.png" multiple onChange={handleSelect} className="hidden" />
      </label>

      {converted.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-800">
              Converted {converted.length} image(s)
            </p>
            {converted.length > 1 && (
              <button
                type="button"
                onClick={downloadZip}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Archive className="h-4 w-4" /> Download All (ZIP)
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {converted.map((item, idx) => (
              <div key={idx} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <img src={item.dataUrl} alt={item.name} className="h-44 w-full object-contain bg-slate-100 p-2" />
                <div className="flex items-center justify-between border-t border-slate-100 px-3 py-2.5">
                  <span className="truncate text-xs font-semibold text-slate-700 pr-2">
                    {item.name}
                  </span>
                  <a
                    href={item.dataUrl}
                    download={item.name}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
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
