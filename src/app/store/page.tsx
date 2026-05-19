import type { Metadata } from 'next';
import StoreGrid from '@/components/store/StoreGrid';
import AdSenseSlot from '@/components/ads/AdSenseSlot';

export const metadata: Metadata = {
  title: 'Store — U2music',
  description:
    'Browse and purchase high-quality beats, sample packs, and exclusive audio licenses. Direct checkout — no cart needed.',
};

export default function StorePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background ambient */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-purple-500/8 blur-[120px]" />
        <div className="absolute bottom-0 -left-40 h-72 w-72 rounded-full bg-cyan-500/6 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-12 lg:py-16">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Beat <span className="gradient-text">Store</span>
          </h1>
          <p className="mt-2 max-w-lg text-gray-400">
            High-quality beats & audio packs. Preview, pick, and purchase directly — no cart, no hassle.
          </p>
        </div>

        {/* Layout: Grid + Sidebar ad */}
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <StoreGrid />
          </div>

          {/* Sidebar ad */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <AdSenseSlot
                slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_RECT}
                format="rectangle"
              />
            </div>
          </div>
        </div>

        {/* Mobile ad below grid */}
        <div className="mt-8 lg:hidden">
          <AdSenseSlot
            slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_RECT}
            format="horizontal"
          />
        </div>
      </div>
    </div>
  );
}
