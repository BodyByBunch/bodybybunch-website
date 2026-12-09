'use client';

import { ClientPrint } from '@/components/testimonials/client-print';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { featuredTestimonials, transformationItems } from '@/data/testimonials';
import { ctaStyles, sectionStyles } from '@/lib/design';
import { cn } from '@/lib/utils';

const featuredStory = featuredTestimonials[2];
const proofItems = transformationItems.slice(0, 6);
const outcomeStats = [
  { value: '1% better', label: 'daily mindset' },
  { value: 'Custom', label: 'meal + training plan' },
  { value: 'Weekly', label: 'accountability' },
] as const;

export function TestimonialsSectionEnhanced() {
  return (
    <section id="testimonials" className={sectionStyles.default}>
      <div className="container mx-auto px-5 sm:px-8">
        <div className="mx-auto mb-12 grid max-w-6xl gap-6 sm:mb-16 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <h2 className="text-foreground max-w-xl text-5xl leading-[0.95] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            The work adds up.
          </h2>
          <p className="text-muted-foreground max-w-sm text-base leading-7 sm:text-lg md:justify-self-end">
            Clients share their training photos and describe what changed.
          </p>
        </div>

        <article className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-center lg:gap-16">
          <div className="flex justify-center">
            <ClientPrint src={featuredStory.image} alt={`${featuredStory.name} transformation`} />
          </div>

          <div>
            <blockquote className="text-foreground text-3xl leading-[1.15] font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              <p>&ldquo;{featuredStory.quote}&rdquo;</p>
            </blockquote>
            <p className="text-foreground mt-6 text-base font-semibold">{featuredStory.name}</p>
            <p className="text-muted-foreground mt-1 text-sm">{featuredStory.achievement}</p>
            <p className="text-muted-foreground mt-2 text-sm leading-6">
              {featuredStory.program}
              {featuredStory.timeFrame ? ` / ${featuredStory.timeFrame}` : ''}
            </p>
            <dl className="border-border mt-8 grid grid-cols-3 gap-3 border-t pt-5">
              {outcomeStats.map(stat => (
                <div key={stat.value}>
                  <dt className="text-foreground text-2xl font-semibold sm:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="text-muted-foreground mt-1 text-xs leading-5">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 items-start gap-x-4 gap-y-9 sm:gap-x-8 md:grid-cols-3 lg:mt-20 lg:gap-x-10">
          {proofItems.map((item, index) => (
            <Link
              key={item.id}
              href="/testimonials"
              className={cn(
                'group focus-visible:outline-action block min-w-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4',
                index % 3 === 1 && 'md:translate-y-12',
                index % 2 === 1 && 'max-md:translate-y-8'
              )}
            >
              <ClientPrint src={item.img} alt={item.name ?? 'Client progress photo'} />
              <h3 className="text-foreground mt-4 text-xl leading-tight font-semibold underline-offset-4 group-hover:underline sm:text-2xl">
                {item.name}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-6">{item.description}</p>
            </Link>
          ))}
        </div>

        <div className="mx-auto mt-20 flex max-w-6xl flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between md:mt-24">
          <p className="text-muted-foreground max-w-lg text-sm leading-6">
            See more client photos, long-form stories, and the training context behind each result.
          </p>
          <Button
            variant="outline"
            size="lg"
            className={cn('min-h-12 shrink-0 rounded-full', ctaStyles.outline)}
            asChild
          >
            <Link href="/testimonials">
              View All Success Stories
              <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
