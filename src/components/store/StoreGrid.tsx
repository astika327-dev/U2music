'use client';

import ProductCard from './ProductCard';
import { useAudioStore } from '@/stores/audioStore';

const AUDIO_BASE = process.env.NEXT_PUBLIC_AUDIO_BASE_URL || 'https://your-r2-bucket.r2.dev/audio';

// Sample products — replace with real data
const products = [
  {
    id: 'prod-01',
    title: 'Midnight Flow — Full Beat Pack',
    artist: 'Studio Session',
    price: 'Rp 149.000',
    cover: '/covers/cover-1.jpg',
    checkoutUrl: '#',
    previewTrack: `${AUDIO_BASE}/kanye-style/beat-01.mp3`,
  },
  {
    id: 'prod-02',
    title: 'Neon Dreams — WAV + Stems',
    artist: 'Studio Session',
    price: 'Rp 249.000',
    cover: '/covers/cover-2.jpg',
    checkoutUrl: '#',
    previewTrack: `${AUDIO_BASE}/kanye-style/beat-02.mp3`,
  },
  {
    id: 'prod-03',
    title: 'Golden Hour — Exclusive License',
    artist: 'Studio Session',
    price: 'Rp 499.000',
    cover: '/covers/cover-3.jpg',
    checkoutUrl: '#',
    previewTrack: `${AUDIO_BASE}/kanye-style/beat-03.mp3`,
  },
  {
    id: 'prod-04',
    title: 'Deep Focus — Loop Pack',
    artist: 'Studio Session',
    price: 'Rp 99.000',
    cover: '/covers/cover-4.jpg',
    checkoutUrl: '#',
    previewTrack: `${AUDIO_BASE}/kanye-style/beat-04.mp3`,
  },
  {
    id: 'prod-05',
    title: 'Astral Drift — Hi-Res Audio',
    artist: 'Studio Session',
    price: 'Rp 349.000',
    cover: '/covers/cover-5.jpg',
    checkoutUrl: '#',
    previewTrack: `${AUDIO_BASE}/kanye-style/beat-01.mp3`,
  },
  {
    id: 'prod-06',
    title: 'Urban Pulse — Sample Kit',
    artist: 'Studio Session',
    price: 'Rp 199.000',
    cover: '/covers/cover-6.jpg',
    checkoutUrl: '#',
    previewTrack: `${AUDIO_BASE}/kanye-style/beat-02.mp3`,
  },
];

export default function StoreGrid() {
  const setTrack = useAudioStore((s) => s.setTrack);
  const trackList = useAudioStore((s) => s.trackList);

  const handlePreview = (previewUrl: string) => {
    // Find the matching track in the playlist, or just play the first
    const idx = trackList.findIndex((t) => t.url === previewUrl);
    if (idx !== -1) {
      setTrack(idx);
    } else {
      setTrack(0);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          title={product.title}
          artist={product.artist}
          price={product.price}
          cover={product.cover}
          checkoutUrl={product.checkoutUrl}
          onPreview={() => handlePreview(product.previewTrack)}
          priority={index === 0}
        />
      ))}
    </div>
  );
}
