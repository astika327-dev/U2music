'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useAudioStore } from '@/stores/audioStore';

type Phase = 'work' | 'break';

const WORK_DURATION = 25 * 60; // 25 minutes in seconds
const BREAK_DURATION = 5 * 60; // 5 minutes in seconds

export default function PomodoroTimer() {
  const [phase, setPhase] = useState<Phase>('work');
  const [timeLeft, setTimeLeft] = useState(WORK_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const isPlaying = useAudioStore((s) => s.isPlaying);
  const play = useAudioStore((s) => s.play);
  const pause = useAudioStore((s) => s.pause);

  const totalDuration = phase === 'work' ? WORK_DURATION : BREAK_DURATION;
  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const switchPhase = useCallback(() => {
    if (phase === 'work') {
      setPhase('break');
      setTimeLeft(BREAK_DURATION);
      setSessions((s) => s + 1);
    } else {
      setPhase('work');
      setTimeLeft(WORK_DURATION);
    }
  }, [phase]);

  // Timer tick
  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          switchPhase();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, switchPhase]);

  const handleStartPause = () => {
    const newRunning = !isRunning;
    setIsRunning(newRunning);

    // Integrate with audio player
    if (newRunning && !isPlaying) {
      play();
    } else if (!newRunning && isPlaying) {
      pause();
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setPhase('work');
    setTimeLeft(WORK_DURATION);
  };

  // SVG circle dimensions
  const size = 280;
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      {/* Phase indicator */}
      <div className="mb-6 flex items-center gap-3">
        <span
          className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-widest uppercase transition-all duration-500 ${
            phase === 'work'
              ? 'bg-purple-500/20 text-purple-400 shadow-lg shadow-purple-500/10'
              : 'bg-emerald-500/20 text-emerald-400 shadow-lg shadow-emerald-500/10'
          }`}
        >
          {phase === 'work' ? '🎯 Focus' : '☕ Break'}
        </span>
        <span className="text-xs text-gray-500">
          Session #{sessions + 1}
        </span>
      </div>

      {/* Timer ring */}
      <div className="relative mb-8">
        <svg width={size} height={size} className="-rotate-90">
          {/* Background ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={strokeWidth}
          />
          {/* Progress ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={phase === 'work' ? '#8b5cf6' : '#10b981'}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-linear"
            style={{
              filter: `drop-shadow(0 0 8px ${phase === 'work' ? 'rgba(139,92,246,0.4)' : 'rgba(16,185,129,0.4)'})`,
            }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl font-extralight tracking-tight text-white tabular-nums">
            {formatTime(timeLeft)}
          </span>
          <span className="mt-2 text-xs tracking-wider text-gray-500 uppercase">
            {phase === 'work' ? 'Time to focus' : 'Take a rest'}
          </span>
        </div>

        {/* Pulse effect when running */}
        {isRunning && (
          <div
            className={`absolute inset-0 animate-ping rounded-full opacity-5 ${
              phase === 'work' ? 'bg-purple-500' : 'bg-emerald-500'
            }`}
            style={{ animationDuration: '3s' }}
          />
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleReset}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-400 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white"
          aria-label="Reset timer"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>

        <button
          onClick={handleStartPause}
          className={`flex h-16 w-16 items-center justify-center rounded-full border-2 text-white transition-all duration-300 ${
            isRunning
              ? phase === 'work'
                ? 'border-purple-500 bg-purple-500/20 shadow-xl shadow-purple-500/20'
                : 'border-emerald-500 bg-emerald-500/20 shadow-xl shadow-emerald-500/20'
              : 'border-white/20 bg-white/5 hover:border-purple-500/50 hover:bg-purple-500/10'
          }`}
          aria-label={isRunning ? 'Pause' : 'Start'}
        >
          {isRunning ? (
            <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <button
          onClick={() => {
            switchPhase();
            setIsRunning(false);
          }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-400 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white"
          aria-label="Skip phase"
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
