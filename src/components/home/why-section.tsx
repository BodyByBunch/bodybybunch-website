'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ContactButton } from '@/components/ui/contact-button';
import { Button } from '@/components/ui/button';
import { SITE_CTA_LABELS } from '@/data/site';
import { WHY_POINTS } from '@/data/marketing';
import { ctaStyles, sectionStyles } from '@/lib/design';
import { cn } from '@/lib/utils';

const photoPositions = [
  'col-span-7 rounded-t-[7rem] rounded-b-[2rem]',
  'col-span-5 mt-14 rounded-[2rem]',
  'col-span-5 -mt-8 rounded-[2rem] border-[6px] border-background',
  'col-span-7 -mt-4 ml-5 rounded-b-[5rem] rounded-t-[2rem] border-[6px] border-background',
];

export function WhySection() {
  return (
    <section id="why" className={sectionStyles.default}>
      <div className="container mx-auto px-5 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl sm:mb-16">
            <h2 className="text-foreground text-5xl leading-[0.98] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Your life. Your goals. Your kind of coaching.
            </h2>
            <p className="text-muted-foreground mt-6 max-w-xl text-base leading-7 sm:text-lg">
              Every fitness journey is unique. Here&apos;s why clients choose our personalized
              approach over generic programs and restrictive meal plans.
            </p>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
            <div
              className="grid grid-cols-12 items-start gap-3 pr-2 sm:gap-4 lg:sticky lg:top-28"
              aria-label="Training and everyday coaching with Lane"
            >
              {WHY_POINTS.map((point, index) => (
                <div
                  key={point.image}
                  className={cn(
                    'bg-muted relative aspect-[3/4] overflow-hidden',
                    photoPositions[index]
                  )}
                >
                  <Image
                    src={point.image}
                    alt={point.alt}
                    fill
                    sizes="(min-width: 1024px) 26vw, 60vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="space-y-9 sm:space-y-11 lg:pt-10">
              {WHY_POINTS.map(point => (
                <article key={point.title} className="max-w-lg">
                  <h3 className="text-foreground text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-7 sm:text-base">
                    {point.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-6 lg:mt-16 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-muted-foreground max-w-md text-lg leading-7">
              Ready to experience a truly personalized approach to fitness?
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ContactButton className={cn('min-h-12 rounded-full px-6', ctaStyles.primary)}>
                {SITE_CTA_LABELS.callback}
              </ContactButton>
              <Button
                variant="outline"
                className={cn('min-h-12 rounded-full px-6', ctaStyles.outline)}
                asChild
              >
                <Link href="#services">Explore services</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
