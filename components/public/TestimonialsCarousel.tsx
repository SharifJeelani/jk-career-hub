// file: components/public/TestimonialsCarousel.tsx
'use client';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

interface Testimonial { id: string; name: string; role: string; content: string; avatar_url: string; rating: number; }

export default function TestimonialsCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <div className="relative">
      <div className="overflow-hidden">
        {testimonials.map((t, i) => (
          <div key={t.id} className={`transition-all duration-500 ${i === current ? 'block' : 'hidden'}`}>
            <div className="card text-center max-w-lg mx-auto">
              <Quote className="h-8 w-8 text-primary-400/30 mx-auto mb-3" />
              <p className="text-dark-200 italic">&ldquo;{t.content}&rdquo;</p>
              <div className="flex justify-center gap-0.5 mt-3">
                {Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
              </div>
              <div className="mt-3">
                {t.avatar_url && <img src={t.avatar_url} alt={t.name} className="h-10 w-10 rounded-full mx-auto mb-2 object-cover" />}
                <p className="font-semibold text-sm">{t.name}</p>
                {t.role && <p className="text-xs text-dark-400">{t.role}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>
      {testimonials.length > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          <button onClick={() => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)} className="p-1.5 rounded-full bg-dark-700 text-dark-400 hover:text-white">
            <ChevronLeft className="h-4 w-4" />
          </button>
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full ${i === current ? 'bg-primary-400' : 'bg-dark-600'}`} />
          ))}
          <button onClick={() => setCurrent(c => (c + 1) % testimonials.length)} className="p-1.5 rounded-full bg-dark-700 text-dark-400 hover:text-white">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
