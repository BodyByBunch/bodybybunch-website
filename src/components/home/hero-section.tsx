import { ArrowUpRight } from 'lucide-react';
import { HeroImageCarousel } from '@/components/shared/hero-image-carousel';
import { ContactButton } from '@/components/ui/contact-button';
import { HERO_IMAGES, SITE_CTA_LABELS } from '@/data/site';

export function HeroSection() {
  return (
    <section className="training-intro">
      <div className="training-stage">
        <div className="training-stage-photo">
          <HeroImageCarousel images={HERO_IMAGES} fullBleed priority className="relative h-full overflow-hidden"
            firstPhotoAlt="Three men in the gym wearing blue, black, and white Body By Bunch shirts" />
        </div>
        <div className="training-intro-copy">
          <h1><span className="training-invitation">Train with</span>Lane <em>Bunch</em></h1>
          <p className="training-intro-lead">Personal training and nutrition coaching, in San Antonio and online. Every Monday, we look at your week and adjust your plan.</p>
          <div className="training-actions">
            <ContactButton className="training-contact">{SITE_CTA_LABELS.callback}<ArrowUpRight size={16} /></ContactButton>
            <a href="#why">How coaching works</a>
          </div>
        </div>
      </div>
      <dl className="training-intro-facts">
        <div><dt>Coaching credentials</dt><dd>ISSA personal trainer · PN1 nutritionist</dd></div>
        <div><dt>Experience</dt><dd>5+ years · 100+ clients</dd></div>
      </dl>
    </section>
  );
}
