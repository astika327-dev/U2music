'use client';

import { create } from 'zustand';

const AUDIO_BASE = process.env.NEXT_PUBLIC_AUDIO_BASE_URL || 'https://your-r2-bucket.r2.dev/audio';

export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover?: string;
}

// Default track list — local testing file (move to Cloudflare R2 for production)
const defaultTracks: Track[] = [
  {
    id: 'paper-crowns',
    title: 'Paper Crowns',
    artist: 'U2music',
    url: '/audio/Paper_Crowns.mp3',
  },
];

interface AudioState {
  // State
  isPlaying: boolean;
  currentTrackIndex: number;
  volume: number;
  trackList: Track[];

  // Computed
  currentTrack: () => Track;

  // Actions
  play: () => void;
  pause: () => void;
  toggle: () => void;
  setTrack: (index: number) => void;
  setVolume: (v: number) => void;
  nextTrack: () => void;
  prevTrack: () => void;
}

export const useAudioStore = create<AudioState>((set, get) => ({
  isPlaying: false,
  currentTrackIndex: 0,
  volume: 0.7,
  trackList: defaultTracks,

  currentTrack: () => {
    const state = get();
    return state.trackList[state.currentTrackIndex];
  },

  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  toggle: () => set((s) => ({ isPlaying: !s.isPlaying })),

  setTrack: (index: number) =>
    set({ currentTrackIndex: index, isPlaying: true }),

  setVolume: (v: number) => set({ volume: Math.max(0, Math.min(1, v)) }),

  nextTrack: () =>
    set((s) => ({
      currentTrackIndex: (s.currentTrackIndex + 1) % s.trackList.length,
      isPlaying: true,
    })),

  prevTrack: () =>
    set((s) => ({
      currentTrackIndex:
        (s.currentTrackIndex - 1 + s.trackList.length) % s.trackList.length,
      isPlaying: true,
    })),
}));
