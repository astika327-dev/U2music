import AdSenseSlot from '@/components/ads/AdSenseSlot';

/**
 * Fixed bottom ad banner — sticks to the bottom of the viewport.
 * Semi-transparent backdrop so it doesn't fully obscure content.
 */
export default function BottomAdBanner() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/5 bg-[#0a0a0f]/90 px-4 py-2 backdrop-blur-md">
      <div className="mx-auto max-w-4xl">
        <AdSenseSlot
          slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_BANNER}
          format="horizontal"
        />
      </div>
    </div>
  );
}
