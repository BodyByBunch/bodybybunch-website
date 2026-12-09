'use client';

import { useState } from 'react';
import Image from 'next/image';

import { CTASection } from '@/components/cta/cta-section';
import { Button } from '@/components/ui/button';

const trainingImages = [
  { src: '/images/training/IMG_0560.jpeg', height: 1761 },
  { src: '/images/training/IMG_0561.jpeg', height: 1754 },
  { src: '/images/training/IMG_0562.jpeg', height: 776 },
  { src: '/images/training/IMG_0563.jpeg', height: 1764 },
  { src: '/images/training/IMG_0564.jpeg', height: 1742 },
  { src: '/images/training/IMG_0565.jpeg', height: 1763 },
  { src: '/images/training/IMG_0566.jpeg', height: 787 },
  { src: '/images/training/IMG_0567.jpeg', height: 1757 },
  { src: '/images/training/IMG_0568.jpeg', height: 1780 },
  { src: '/images/training/IMG_0569.jpeg', height: 1766 },
  { src: '/images/training/IMG_0570.jpeg', height: 786 },
  { src: '/images/training/IMG_0571.jpeg', height: 1758 },
  { src: '/images/training/IMG_0572.jpeg', height: 786 },
  { src: '/images/training/IMG_0573.jpeg', height: 1763 },
  { src: '/images/training/IMG_0574.jpeg', height: 1772 },
  { src: '/images/training/IMG_0575.jpeg', height: 1760 },
  { src: '/images/training/IMG_0576.jpeg', height: 726 },
  { src: '/images/training/IMG_0577.jpeg', height: 1757 },
  { src: '/images/training/IMG_0488.jpeg', height: 1697 },
  { src: '/images/training/IMG_0485.jpeg', height: 1723 },
  { src: '/images/training/IMG_0483.jpeg', height: 1689 },
  { src: '/images/training/IMG_0481.jpeg', height: 1698 },
  { src: '/images/training/IMG_0480.jpeg', height: 1683 },
  { src: '/images/training/IMG_0478.jpeg', height: 1705 },
] as const;

const INITIAL_COUNT = 9;

export function TrainingGallery() {
  const [showAll, setShowAll] = useState(false);
  const visibleImages = showAll ? trainingImages : trainingImages.slice(0, INITIAL_COUNT);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:py-24">
        <div>
          <header className="mb-10 max-w-xl">
            <h2 className="text-5xl font-semibold leading-none tracking-tight sm:text-7xl">Inside the gym</h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              The private San Antonio gym, client sessions, and everyday training behind Body By Bunch.
            </p>
          </header>
          <div className="gym-photo-gallery columns-2 gap-3 sm:gap-6 lg:columns-3">
            {visibleImages.map(({ src, height }, index) => (
              <Image key={src} src={src} width={1179} height={height}
                alt={`Body By Bunch training environment ${index + 1}`}
                sizes="(min-width: 1024px) 32vw, 48vw"
                className="mb-3 block h-auto w-full break-inside-avoid sm:mb-6" />
            ))}
          </div>

          {!showAll && trainingImages.length > INITIAL_COUNT ? (
            <div className="mt-10 text-center">
              <p className="mb-4 text-sm text-muted-foreground">
                Showing {visibleImages.length} of {trainingImages.length} training photos
              </p>
              <Button type="button" variant="outline" className="min-h-11 border-action text-action hover:bg-action hover:text-action-foreground" onClick={() => setShowAll(true)}>
                View More Training Photos
              </Button>
            </div>
          ) : null}
        </div>
      </section>

      <CTASection />
    </>
  );
}
