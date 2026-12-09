import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ContactButton } from '@/components/ui/contact-button';
import { SITE_CTA_LABELS } from '@/data/site';

export function CTASection() {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-14 sm:px-10 md:grid-cols-2 md:items-end md:gap-12 md:py-20">
        <h2 className="max-w-xl text-5xl font-semibold leading-none sm:text-7xl">Talk to Lane<br />about coaching</h2>
        <div>
          <p className="max-w-md text-lg leading-7 text-muted-foreground">
            Tell me where you train, what you want to work on, and where you could use more support.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <ContactButton className="min-h-11 px-5">{SITE_CTA_LABELS.callback}<ArrowUpRight size={16} /></ContactButton>
            <Link href="/#pricing" className="text-sm font-medium underline underline-offset-4">Compare plans</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
