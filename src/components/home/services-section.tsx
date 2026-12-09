'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ContactButton } from '@/components/ui/contact-button';
import { SERVICES } from '@/data/marketing';
import { SITE_CTA_LABELS } from '@/data/site';
import { ctaStyles, sectionStyles } from '@/lib/design';
import { cn } from '@/lib/utils';

export function ServicesSection() {
  const [primaryService, nutrition, accountability, weekly] = SERVICES;

  return (
    <section
      id="services"
      className={cn(sectionStyles.muted, 'rounded-t-[3rem] sm:rounded-t-[5rem]')}
    >
      <div className="container mx-auto px-5 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <h2 className="text-foreground max-w-xl text-5xl leading-[0.98] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                Training, nutrition and someone in your corner.
              </h2>
              <p className="text-muted-foreground mt-6 max-w-lg text-base leading-7 sm:text-lg">
                One coaching system built around training structure, nutrition clarity, and
                consistent support.
              </p>
              <h3 className="text-foreground mt-9 text-2xl font-semibold">
                {primaryService.title}
              </h3>
              <p className="text-muted-foreground mt-3 max-w-lg text-sm leading-7 sm:text-base">
                {primaryService.description}
              </p>
              <ul className="text-foreground mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                {primaryService.includes.map(item => (
                  <li key={item} className="border-action/40 border-b pb-1">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ContactButton className={cn('min-h-12 rounded-full px-6', ctaStyles.primary)}>
                  {SITE_CTA_LABELS.callback}
                </ContactButton>
                <Button
                  variant="outline"
                  className={cn('min-h-12 rounded-full px-6', ctaStyles.outline)}
                  asChild
                >
                  <Link href="#pricing">Compare Plans</Link>
                </Button>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg pb-8 pl-5 sm:pl-10">
              <div
                className="bg-action/15 absolute inset-x-0 top-10 bottom-0 rounded-t-full rounded-b-[3rem]"
                aria-hidden="true"
              />
              <div className="bg-muted relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem]">
                <Image
                  src={primaryService.image}
                  alt={primaryService.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-16 grid gap-10 sm:mt-24 md:grid-cols-2 md:gap-16">
            {[nutrition, accountability].map(service => (
              <article
                key={service.title}
                className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-5 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-6"
              >
                <div className="bg-muted relative aspect-[3/4] overflow-hidden rounded-full">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-muted-foreground mb-2 text-sm">{service.outcome}</p>
                  <h3 className="text-foreground text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-7">
                    {service.description}
                  </p>
                  <ul className="text-foreground mt-4 space-y-1 text-sm">
                    {service.includes.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <article className="bg-background relative mt-16 overflow-hidden rounded-[2rem] px-6 py-9 sm:mt-24 sm:px-10 sm:py-12 lg:px-14">
            <div
              aria-hidden="true"
              className="bg-action/25 absolute top-0 bottom-0 left-7 w-px sm:left-10"
            />
            <div className="relative grid gap-8 pl-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <p className="text-action text-sm font-medium">Your coaching log</p>
                <p className="text-foreground mt-3 text-6xl leading-none font-semibold tracking-tight sm:text-7xl">
                  Monday.
                </p>
                <h3 className="text-foreground mt-5 text-2xl font-semibold">{weekly.title}</h3>
                <p className="text-muted-foreground mt-3 max-w-sm text-sm leading-7">
                  {weekly.description}
                </p>
                <div className="bg-muted relative mt-6 aspect-[2/1] max-w-xs overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={weekly.image}
                    alt={weekly.alt}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
              </div>
              <ol className="self-center">
                {[
                  { title: weekly.includes[0], detail: 'Review the past week’s data together.' },
                  {
                    title: weekly.includes[1],
                    detail: 'Talk through your goals and accomplishments.',
                  },
                  { title: weekly.includes[2], detail: 'Create a plan for the week ahead.' },
                ].map((entry, index) => (
                  <li
                    key={entry.title}
                    className="border-border grid grid-cols-[2rem_minmax(0,1fr)] gap-4 border-b py-6 last:border-0 sm:py-8"
                  >
                    <span className="text-action pt-1 text-sm font-medium">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4 className="text-foreground text-xl font-semibold sm:text-2xl">
                        {entry.title}
                      </h4>
                      <p className="text-muted-foreground mt-2 text-sm leading-6">{entry.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
