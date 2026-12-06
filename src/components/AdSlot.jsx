import React, { useEffect, useRef } from 'react';
import { ADSENSE_CONFIG } from '../config/adsense.js';

/**
 * Google AdSense-compliant responsive container.
 * Renders nothing pre-approval (`ADSENSE_CONFIG.enabled === false`) to prevent
 * empty "under construction" ad boxes during AdSense review.
 */
export default function AdSlot({
  slotId = ADSENSE_CONFIG.defaultSlotId,
  slotName = 'Responsive Display Ad',
  variant = 'banner',
  className = '',
}) {
  const adRef = useRef(null);

  useEffect(() => {
    if (!ADSENSE_CONFIG.enabled) return;
    try {
      const consent = localStorage.getItem('toolverse_cookie_consent');
      if (window.adsbygoogle) {
        if (consent === 'essential') {
          window.adsbygoogle.requestNonPersonalizedAds = 1;
        }
        window.adsbygoogle.push({});
      }
    } catch {
      // Ignore duplicate push or blocked ad script
    }
  }, [slotId]);

  if (!ADSENSE_CONFIG.enabled) {
    return null;
  }

  const heightClass =
    variant === 'sidebar'
      ? 'min-h-[250px]'
      : variant === 'inline'
      ? 'min-h-[100px]'
      : 'min-h-[90px] sm:min-h-[100px]';

  return (
    <aside
      aria-label={`Advertisement - ${slotName}`}
      className={`my-6 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-center ${heightClass} ${className}`}
    >
      <span className="mb-1 block text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        Advertisement
      </span>
      <ins
        ref={adRef}
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CONFIG.publisherId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
