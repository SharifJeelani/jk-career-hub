// file: components/public/HeroBanner.tsx
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Banner { id: string; title: string; image_url: string; link_url: string; }

export default function HeroBanner({ banners }: { banners: Banner[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => setCurrent(c => (c + 1) % banners.length), 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  if (!banners || banners.length === 0) return null;

  return (
    <div className="relative rounded-xl overflow-hidden aspect-[21/9] sm:aspect-[3/1] bg-dark-800">
      {banners.map((b, i) => (
        <div key={b.id} className={`absolute inset-0 transition-opacity duration-500 ${i === current ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          {b.link_url ? (
            <Link href={b.link_url} className="block w-full h-full">
              <img src={b.image_url} alt={b.title} className="w-full h-full object-cover" />
            </Link>
          ) : (
            <img src={b.image_url} alt={b.title} className="w-full h-full object-cover" />
          )}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
            <p className="text-white font-semibold text-sm sm:text-base">{b.title}</p>
          </div>
        </div>
      ))}
      {banners.length > 1 && (
        <>
          <button onClick={() => setCurrent(c => (c - 1 + banners.length) % banners.length)} className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 z-10">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button onClick={() => setCurrent(c => (c + 1) % banners.length)} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 text-white hover:bg-black/60 z-10">
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {banners.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-white' : 'bg-white/40'}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
