'use client';

import { useState } from 'react';
import { ClientPrint } from '@/components/testimonials/client-print';

import { Button } from '@/components/ui/button';
import { transformationItems } from '@/data/testimonials';
import { ctaStyles } from '@/lib/design';
import { cn } from '@/lib/utils';

const INITIAL_COUNT = 12;

export function TransformationsGrid() {
  const [showAllItems, setShowAllItems] = useState(false);
  const displayItems = showAllItems ? transformationItems : transformationItems.slice(0, INITIAL_COUNT);

  return (
    <section className="bg-muted/50">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:py-24">
        <header className="mb-12 max-w-2xl">
          <h2 className="text-5xl font-semibold leading-[.95] tracking-tight sm:text-7xl">Transformation Archive</h2>
          <p className="mt-5 text-lg text-muted-foreground">{transformationItems.length} progress photos from Body By Bunch clients.</p>
        </header>
        <div className="grid items-start gap-x-[6%] gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {displayItems.map((item, index) => (
            <figure key={item.id} className={cn('min-w-0', index % 3 === 1 && 'lg:pt-14', index % 3 === 2 && 'lg:pt-7')}>
              <div className="flex justify-center">
                <ClientPrint src={item.img} alt={item.name ?? 'Client progress photo'} />
              </div>
              <figcaption className="mx-auto mt-4 max-w-sm">
                <h3 className="text-xl font-semibold leading-tight">{item.name}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {!showAllItems && transformationItems.length > INITIAL_COUNT ? (
          <div className="mt-10 text-center">
            <p className="mb-4 text-sm text-muted-foreground">
              Showing {displayItems.length} of {transformationItems.length} transformations
            </p>
            <Button type="button" className={ctaStyles.primary} onClick={() => setShowAllItems(true)}>
              View All Transformations
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
