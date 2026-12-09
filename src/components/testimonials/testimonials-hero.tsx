'use client';

import { useEffect, useState } from 'react';
import { ClientPrint } from '@/components/testimonials/client-print';
import { ArrowRight, Star, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { featuredTestimonials, type FeaturedTestimonial } from '@/data/testimonials';
import { cn } from '@/lib/utils';

function StoryCard({
  testimonial,
  index,
  onRead,
}: {
  testimonial: FeaturedTestimonial;
  index: number;
  onRead: (testimonial: FeaturedTestimonial) => void;
}) {
  const featured = index === 0;

  return (
    <article className={cn('min-w-0', featured ? 'grid items-center gap-0 md:col-span-2 md:grid-cols-[.85fr_1.15fr] md:gap-14' : index % 2 === 0 && 'md:pt-24')}>
      <div className={featured ? 'order-1 mx-auto mt-6 min-w-0 max-w-full md:order-none md:mt-0' : 'ml-4 sm:ml-8'}>
        <ClientPrint src={testimonial.image} alt={`${testimonial.name} progress photos`} priority={featured} />
      </div>
      <div className={featured ? 'contents md:block md:pb-6' : 'mt-8 max-w-lg'}>
        <p className="text-sm font-medium text-muted-foreground">{testimonial.name}</p>
        <h2 className={cn('mt-2 font-semibold leading-[.96] tracking-tight', featured ? 'text-5xl sm:text-6xl lg:text-7xl' : 'text-4xl sm:text-5xl')}>{testimonial.achievement}</h2>
        <blockquote className="order-2 mt-5 max-w-xl font-serif text-xl italic leading-snug sm:text-2xl">“{testimonial.quote}”</blockquote>
        {!featured && <p className="order-3 mt-4 text-sm text-muted-foreground">{testimonial.program}{testimonial.timeFrame && ` · ${testimonial.timeFrame}`}</p>}
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <Button type="button" variant={featured ? "default" : "link"} className={cn("min-h-11", !featured && "px-0")} onClick={() => onRead(testimonial)}>
            Read full story <ArrowRight size={16} />
          </Button>
          <span className="flex gap-0.5 text-action" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
            {Array.from({ length: testimonial.rating }, (_, i) => <Star key={i} size={14} className="fill-current" />)}
          </span>
        </div>
      </div>
    </article>
  );
}

function StoryModal({
  testimonial,
  onClose,
}: {
  testimonial: FeaturedTestimonial | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!testimonial) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [testimonial, onClose]);

  if (!testimonial) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end bg-section-strong/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="testimonial-story-title"
      onMouseDown={onClose}
    >
      <div
        className="max-h-[92vh] w-full overflow-hidden rounded-t-lg border border-border bg-background shadow-2xl sm:mx-auto sm:max-w-5xl sm:rounded-lg"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-xs font-semibold text-proof">
              Full client story
            </p>
            <h2 id="testimonial-story-title" className="mt-1 text-xl font-semibold text-foreground">
              {testimonial.name}
            </h2>
          </div>
          <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="Close story">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="grid max-h-[calc(92vh-73px)] overflow-y-auto lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex items-center justify-center bg-muted/50 p-5">
            <ClientPrint src={testimonial.image} alt={`${testimonial.name} client result`} />
          </div>

          <div className="p-5 sm:p-7 lg:p-8">
            <p className="mb-5 text-lg font-semibold text-action">
              {testimonial.achievement}
            </p>
            <blockquote className="text-2xl font-semibold leading-tight text-foreground">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <p className="mt-4 text-sm font-semibold text-muted-foreground">
              {testimonial.program}
              {testimonial.timeFrame ? ` / ${testimonial.timeFrame}` : ''}
            </p>
            <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">
              {testimonial.fullText.split('\n').map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsHero() {
  const [selectedStory, setSelectedStory] = useState<FeaturedTestimonial | null>(null);

  return (
    <section className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:py-20">
      <div>
        <header className="mb-8 flex flex-wrap items-end justify-between gap-5 lg:mb-16">
          <h1 className="text-[clamp(4rem,9vw,8.5rem)] font-bold leading-[.86] tracking-[-.06em]">Client stories</h1>
          <p className="max-w-sm text-lg leading-7 text-muted-foreground">
            In the gym and online, clients share their training milestones in their own words.
          </p>
        </header>
        <div className="mx-auto grid max-w-6xl items-start gap-y-16 md:grid-cols-2 md:gap-x-[12%] lg:gap-y-24">
          {featuredTestimonials.map((testimonial, index) => (
            <StoryCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
              onRead={setSelectedStory}
            />
          ))}
        </div>
      </div>

      <StoryModal testimonial={selectedStory} onClose={() => setSelectedStory(null)} />
    </section>
  );
}
