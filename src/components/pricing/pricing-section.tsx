import Link from 'next/link';
import { ArrowRight, Check, Minus } from 'lucide-react';

import { ContactButton } from '@/components/ui/contact-button';
import { PRICING_PLANS } from '@/data/pricing';
import { SITE_CTA_LABELS } from '@/data/site';
import { ctaStyles, sectionStyles } from '@/lib/design';
import { cn } from '@/lib/utils';

type PricingPlan = (typeof PRICING_PLANS)[number];
type PricingFeature = PricingPlan['features'][number];

function FeatureRow({ feature }: { feature: PricingFeature }) {
  const Icon = feature.included ? Check : Minus;

  return (
    <div className="flex items-start gap-2.5">
      <Icon
        aria-hidden="true"
        className={cn(
          'mt-0.5 h-4 w-4 flex-shrink-0',
          feature.included ? 'text-action' : 'text-muted-foreground'
        )}
      />
      <span className={cn('text-sm leading-6', !feature.included && 'text-muted-foreground')}>
        {feature.label}
      </span>
    </div>
  );
}

function CoachingOption({ plan }: { plan: PricingPlan }) {
  const includedFeatures = plan.features.filter(feature => feature.included);
  const excludedFeatures = plan.features.filter(feature => !feature.included);

  return (
    <article
      className={cn(
        'grid min-w-0 gap-5 py-6 sm:gap-7 sm:py-12 lg:py-7 lg:grid-cols-[1fr_1.15fr_0.75fr] lg:gap-12',
        plan.featured ? 'border-action/50 border-y-2' : 'border-border border-t first:border-0'
      )}
    >
      <div>
        <p className="text-action mb-3 text-sm font-medium">
          {plan.featured ? 'Training + nutrition' : plan.eyebrow}
        </p>
        <h3 className="text-foreground max-w-xs text-3xl leading-[1.05] font-semibold tracking-tight sm:text-4xl">
          {plan.title}
        </h3>
        <p className="text-foreground mt-4 max-w-sm text-sm leading-6 font-medium">
          {plan.bestFor}
        </p>
        <p className="text-muted-foreground mt-2 max-w-sm text-sm leading-6">{plan.outcome}</p>
      </div>
      <div className="flex flex-col items-start lg:order-last lg:items-end">
        <ContactButton
          className={cn(
            'mt-4 min-h-12 sm:mt-6 w-full rounded-full px-5 sm:w-auto lg:w-full',
            plan.featured ? ctaStyles.primary : ctaStyles.outline
          )}
        >
          Ask about pricing
          <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
        </ContactButton>
      </div>
      <div>
        <div className="space-y-3">
          {includedFeatures.map(feature => (
            <FeatureRow key={feature.label} feature={feature} />
          ))}
        </div>
        {excludedFeatures.length > 0 ? (
          <div className="mt-5">
            <p className="text-muted-foreground mb-2 text-xs font-medium">Not included</p>
            <div className="space-y-2">
              {excludedFeatures.map(feature => (
                <FeatureRow key={feature.label} feature={feature} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function PricingSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section id="pricing" className={cn(sectionStyles.default, 'max-sm:pt-8 lg:pt-12')}>
      <div className="container mx-auto px-5 sm:px-8">
        <div className="mx-auto mb-5 grid max-w-6xl gap-4 sm:mb-6 md:grid-cols-[1.15fr_1fr] md:items-end">
          <div>
            <Heading className="text-foreground max-w-2xl text-5xl leading-[0.95] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Coaching options
            </Heading>
          </div>
          <p className="text-muted-foreground max-w-md text-base leading-7 sm:text-lg md:justify-self-end">
            Pricing depends on your program and the support you need. Talk with a Body By Bunch
            trainer about your goals and pricing.
          </p>
        </div>

        <div className="mx-auto max-w-6xl">
          <article className="flex flex-wrap items-center justify-between gap-5 border-y border-action/50 py-7">
            <div>
              <h3 className="text-3xl font-semibold tracking-tight">Race preparation</h3>
              <p className="mt-2 max-w-xl leading-7 text-muted-foreground">
                Training for a 5K, 10K, half marathon, marathon, Spartan race, or HYROX? Work with Lane to prepare for your event.
              </p>
              <Link href="/about/#race-training" className="mt-2 inline-block underline underline-offset-4">Explore race training</Link>
            </div>
            <ContactButton className={cn('min-h-12 rounded-full px-6', ctaStyles.primary)}>Ask about race coaching</ContactButton>
          </article>
          {PRICING_PLANS.map(plan => (
            <CoachingOption key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="border-border mx-auto mt-12 flex max-w-6xl flex-col gap-5 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-foreground text-lg font-semibold">Not sure which plan fits?</p>
            <p className="text-muted-foreground mt-1 text-sm leading-6">
              Use the intake form and Lane can point you to the right coaching level.
            </p>
          </div>
          <ContactButton
            size="default"
            variant="outline"
            className={cn('min-h-12 shrink-0 rounded-full px-6', ctaStyles.outline)}
          >
            {SITE_CTA_LABELS.callback}
          </ContactButton>
        </div>
      </div>
    </section>
  );
}
