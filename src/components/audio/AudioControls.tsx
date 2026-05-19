'use client';

import { useAudioStore } from '@/stores/audioStore';

export default function AudioControls() {
  const isPlaying = useAudioStore((s) => s.isPlaying);
  const toggle = useAudioStore((s) => s.toggle);
  const volume = useAudioStore((s) => s.volume);
  const setVolume = useAudioStore((s) => s.setVolume);
  const nextTrack = useAudioStore((s) => s.nextTrack);
  const prevTrack = useAudioStore((s) => s.prevTrack);
  const currentTrackIndex = useAudioStore((s) => s.currentTrackIndex);
  const trackList = useAudioStore((s) => s.trackList);

  const currentTrack = trackList[currentTrackIndex];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      {/* Glassmorphism glow */}
      <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-purple-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-cyan-500/15 blur-2xl" />

      {/* Track info */}
      <div className="relative mb-4 text-center">
        <p className="text-sm font-medium tracking-wide text-purple-400 uppercase">
          Now Playing
        </p>
        <h3 className="mt-1 text-lg font-bold text-white">
          {currentTrack?.title || 'No Track'}
        </h3>
        <p className="text-xs text-gray-400">{currentTrack?.artist || ''}</p>
      </div>

      {/* Controls */}
      <div className="relative flex items-center justify-center gap-4">
        {/* Prev */}
        <button
          onClick={prevTrack}
          className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:border-purple-500/50 hover:bg-purple-500/10"
          aria-label="Previous track"
        >
          <svg
            className="h-4 w-4 text-gray-300 transition-colors group-hover:text-purple-400"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
          </svg>
        </button>

        {/* Play/Pause */}
        <button
          onClick={toggle}
          className={`group flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-300 ${
            isPlaying
              ? 'border-purple-500 bg-purple-500/20 shadow-lg shadow-purple-500/25'
              : 'border-white/20 bg-white/5 hover:border-purple-500/50 hover:bg-purple-500/10'
          }`}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg
              className="h-6 w-6 text-purple-400"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg
              className="h-6 w-6 text-gray-200 transition-colors group-hover:text-purple-400"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Next */}
        <button
          onClick={nextTrack}
          className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all hover:border-purple-500/50 hover:bg-purple-500/10"
          aria-label="Next track"
        >
          <svg
            className="h-4 w-4 text-gray-300 transition-colors group-hover:text-purple-400"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
          </svg>
        </button>
      </div>

      {/* Volume slider */}
      <div className="relative mt-4 flex items-center gap-3">
        <svg
          className="h-4 w-4 shrink-0 text-gray-400"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
        </svg>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-purple-500
                     [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:appearance-none
                     [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-purple-500 [&::-webkit-slider-thumb]:shadow-lg
                     [&::-webkit-slider-thumb]:shadow-purple-500/50 [&::-webkit-slider-thumb]:transition-transform
                     [&::-webkit-slider-thumb]:hover:scale-125"
          aria-label="Volume"
        />
        <span className="w-8 text-right text-xs tabular-nums text-gray-400">
          {Math.round(volume * 100)}
        </span>
      </div>

      {/* Track list */}
      <div className="relative mt-4 space-y-1">
        {trackList.map((track, i) => (
          <button
            key={track.id}
            onClick={() => useAudioStore.getState().setTrack(i)}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-all ${
              i === currentTrackIndex
                ? 'bg-purple-500/15 text-purple-300'
                : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
            }`}
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                i === currentTrackIndex
                  ? 'bg-purple-500/30 text-purple-300'
                  : 'bg-white/5 text-gray-500'
              }`}
            >
              {i === currentTrackIndex && isPlaying ? (
                <span className="flex items-center gap-[2px]">
                  <span className="inline-block h-2 w-[2px] animate-pulse rounded-full bg-purple-400" />
                  <span className="inline-block h-3 w-[2px] animate-pulse rounded-full bg-purple-400 [animation-delay:150ms]" />
                  <span className="inline-block h-1.5 w-[2px] animate-pulse rounded-full bg-purple-400 [animation-delay:300ms]" />
                </span>
              ) : (
                i + 1
              )}
            </span>
            <span className="truncate font-medium">{track.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
