'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAudioStore } from '@/stores/audioStore';

const navLinks = [
  { href: '/', label: 'Focus' },
  { href: '/store', label: 'Store' },
];

export default function Navbar() {
  const pathname = usePathname();
  const isPlaying = useAudioStore((s) => s.isPlaying);

  return (
    <nav className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          {/* Animated music icon */}
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-purple-500 to-cyan-500">
            <div className="flex items-end gap-[2px]">
              {[12, 16, 10, 14].map((h, i) => (
                <span
                  key={i}
                  className={`inline-block w-[3px] rounded-full bg-white transition-all duration-300 ${
                    isPlaying ? 'animate-bounce' : ''
                  }`}
                  style={{
                    height: `${h}px`,
                    animationDelay: `${i * 100}ms`,
                    animationDuration: '0.6s',
                  }}
                />
              ))}
            </div>
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            U2<span className="text-purple-400">music</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
