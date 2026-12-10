import Link from 'next/link';
import { HeroImageCarousel } from '@/components/shared/hero-image-carousel';
import { ContactButton } from '@/components/ui/contact-button';
import { ABOUT_HERO_IMAGES, SITE_CTA_LABELS } from '@/data/site';

export function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-[39%] bg-cyan-300/30 [clip-path:polygon(65%_0,100%_0,100%_100%,0_100%)] dark:bg-cyan-400/15" />
      <div className="mx-auto grid max-w-7xl gap-9 px-6 py-12 sm:px-10 lg:grid-cols-[1.05fr_1fr] lg:gap-x-12 lg:gap-y-5 lg:py-6">
        <div className="self-end lg:w-full lg:max-w-md lg:justify-self-end">
          <h1 className="text-[clamp(4.25rem,8.7vw,8.4rem)] font-bold leading-[.86] tracking-[-.045em] lg:text-[clamp(3.5rem,10svh,7rem)]">
            Meet<br />Lane Bunch
          </h1>
          <p className="mt-7 lg:mt-4 max-w-md text-lg leading-7 text-muted-foreground">
            I founded Body By Bunch to coach people in my private gym in San Antonio and online across the country.
          </p>
          <div className="mt-6 lg:mt-4 flex flex-wrap items-center gap-5">
            <ContactButton className="min-h-11 px-5">{SITE_CTA_LABELS.consultation}</ContactButton>
            <Link href="/#pricing" className="text-sm font-medium underline underline-offset-4">View programs</Link>
          </div>
        </div>
        <figure className="relative mx-auto w-[88%] self-center lg:max-w-[clamp(12rem,calc(75svh_-_12rem),30rem)] lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <HeroImageCarousel images={ABOUT_HERO_IMAGES} priority firstPhotoAlt="Lane Bunch holding his finisher medal after a road race"
            className="relative aspect-[3/4] -rotate-2 bg-muted shadow-[8px_8px_0_#28cde7] [&_img]:object-[50%_35%]" />
          <figcaption className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            ISSA certified personal trainer · PN1 nutritionist · Weight loss specialist
          </figcaption>
        </figure>
        <div className="max-w-md self-start lg:w-full lg:justify-self-end">
          <blockquote className="border-l-4 border-cyan-400 pl-5 font-serif text-2xl italic leading-tight sm:text-3xl lg:text-[clamp(1.5rem,3.5svh,1.875rem)]">
            “I founded BodybyBunch so I could bring the joy and love for fitness and health back into society.”
          </blockquote>
          <p className="mt-5 lg:mt-3 text-base leading-7 text-muted-foreground">
            I’m a forever student. I keep learning about training and nutrition so I can help each person I coach.
            We design your program together and stay in touch as you work through it.
          </p>
        </div>
      </div>
    </section>
  );
}
