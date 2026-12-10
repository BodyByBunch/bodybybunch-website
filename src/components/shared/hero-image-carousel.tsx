'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroImageCarouselProps {
  images: readonly string[];
  className: string;
  priority?: boolean;
  fullBleed?: boolean;
  firstPhotoAlt?: string;
}

export function HeroImageCarousel({ images, className, priority, fullBleed, firstPhotoAlt }: HeroImageCarouselProps) {
  const [index, setIndex] = useState(0);
  if (!images.length) return null;

  const control = 'grid size-10 place-items-center rounded-md hover:bg-current/10 focus-visible:outline-2';

  return (
    <div className={fullBleed ? 'scene-carousel' : undefined}>
      <div className={fullBleed ? `${className} scene-frame` : className}
        data-group-photo={fullBleed && index === 0 || undefined}>
        <Image src={images[index]} alt={index === 0 && firstPhotoAlt ? firstPhotoAlt : `Body By Bunch coaching photo ${index + 1}`} fill
          className="object-cover" priority={priority && index === 0} sizes={fullBleed ? '100vw' : '(max-width: 1023px) 100vw, 50vw'} />
      </div>
      {images.length > 1 && (
        <div className={fullBleed
          ? 'scene-controls'
          : 'mt-2 flex items-center justify-between border-b border-border pb-2 text-sm text-muted-foreground'}>
          <span aria-live="polite" className="tabular-nums">Photo {index + 1} of {images.length}</span>
          <div className="flex gap-1">
            <button type="button" aria-label="Previous photo" className={control} onClick={() => setIndex((index + images.length - 1) % images.length)}><ChevronLeft size={18} /></button>
            <button type="button" aria-label="Next photo" className={control} onClick={() => setIndex((index + 1) % images.length)}><ChevronRight size={18} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
