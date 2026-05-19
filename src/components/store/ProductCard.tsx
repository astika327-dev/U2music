import Image from 'next/image';

interface ProductCardProps {
  title: string;
  artist: string;
  price: string;
  cover: string;
  checkoutUrl: string;
  onPreview?: () => void;
  priority?: boolean;
}

export default function ProductCard({
  title,
  artist,
  price,
  cover,
  checkoutUrl,
  onPreview,
  priority = false,
}: ProductCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/3 transition-all duration-300 hover:border-purple-500/30 hover:bg-white/5">
      {/* Cover image */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={cover}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {onPreview && (
            <button
              onClick={onPreview}
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 text-white backdrop-blur-sm transition-all hover:border-white/60 hover:bg-white/20"
              aria-label={`Preview ${title}`}
            >
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="truncate text-sm font-bold text-white">{title}</h3>
        <p className="mt-0.5 text-xs text-gray-500">{artist}</p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-purple-400">{price}</span>
          <a
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-linear-to-r from-purple-600 to-purple-500 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-purple-500/25 transition-all duration-200 hover:shadow-purple-500/40 hover:brightness-110 active:scale-95"
          >
            Beli Sekarang
          </a>
        </div>
      </div>
    </div>
  );
}
