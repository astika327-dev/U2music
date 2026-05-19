import PomodoroTimer from '@/components/pomodoro/PomodoroTimer';
import AudioControls from '@/components/audio/AudioControls';
import AdSenseSlot from '@/components/ads/AdSenseSlot';

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background ambient effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-purple-500/10 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-80 w-80 rounded-full bg-cyan-500/8 blur-[100px]" />
        <div className="absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-purple-600/5 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-12 lg:py-20">
        {/* Hero text */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Focus. Flow.{' '}
            <span className="gradient-text">Music.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base text-gray-400 sm:text-lg">
            Curated beats paired with a Pomodoro timer to keep you in the zone.
            Press play and start your deep work session.
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Timer — takes up 3 cols */}
          <div className="flex items-center justify-center lg:col-span-3">
            <div className="w-full max-w-md rounded-3xl border border-white/5 bg-white/2 p-8 backdrop-blur-sm">
              <PomodoroTimer />
            </div>
          </div>

          {/* Sidebar — takes up 2 cols */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <AudioControls />

            {/* Ad slot below audio controls */}
            <AdSenseSlot
              slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_RECT}
              format="rectangle"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
