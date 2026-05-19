'use client';

import { useEffect, useRef } from 'react';

interface AdSenseSlotProps {
  slotId?: string;
  format?: 'horizontal' | 'rectangle';
  className?: string;
}

/**
 * Reusable AdSense slot component.
 *
 * - Checks for NEXT_PUBLIC_ADSENSE_CLIENT_ID before attempting to load ads.
 * - In dev/missing-credentials mode, renders a gray placeholder with
 *   the same dimensions to prevent CLS.
 */
export default function AdSenseSlot({
  slotId,
  format = 'rectangle',
  className = '',
}: AdSenseSlotProps) {
  const adRef = useRef<HTMLModElement>(null);
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  const isAdReady = Boolean(clientId);

  const sizeClasses =
    format === 'horizontal'
      ? 'min-h-[90px] min-w-[320px] w-full'
      : 'min-h-[250px] min-w-[300px]';

  useEffect(() => {
    if (!isAdReady || !adRef.current) return;

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const adsbygoogle = (window as any).adsbygoogle || [];
      adsbygoogle.push({});
    } catch {
      // AdSense not available
    }
  }, [isAdReady]);

  // Dev placeholder — no AdSense credentials
  if (!isAdReady) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg border border-white/5 bg-white/2 ${sizeClasses} ${className}`}
      >
        <span className="text-xs tracking-wider text-gray-600 uppercase select-none">
          Ad Space
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${sizeClasses} ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
