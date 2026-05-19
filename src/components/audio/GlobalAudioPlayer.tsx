'use client';

import { useEffect, useRef } from 'react';
import { useAudioStore } from '@/stores/audioStore';

/**
 * GlobalAudioPlayer — Persistent <audio> element that lives in the root layout.
 * Never unmounts during navigation, ensuring uninterrupted playback.
 */
export default function GlobalAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const isPlaying = useAudioStore((s) => s.isPlaying);
  const currentTrackIndex = useAudioStore((s) => s.currentTrackIndex);
  const volume = useAudioStore((s) => s.volume);
  const trackList = useAudioStore((s) => s.trackList);
  const nextTrack = useAudioStore((s) => s.nextTrack);

  const currentTrack = trackList[currentTrackIndex];

  // Sync play/pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => {
        // Autoplay blocked by browser — user must interact first
        useAudioStore.getState().pause();
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  // Sync volume
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

  // Sync track source
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    audio.src = currentTrack.url;
    audio.load();

    if (isPlaying) {
      audio.play().catch(() => {
        useAudioStore.getState().pause();
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrackIndex]);

  return (
    <audio
      ref={audioRef}
      loop
      preload="auto"
      onEnded={() => nextTrack()}
      className="hidden"
    />
  );
}
