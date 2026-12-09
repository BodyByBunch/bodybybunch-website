import { Separator } from '@/components/ui/separator';
import {
  HeroSection,
  WhySection,
  ServicesSection,
  TestimonialsSectionEnhanced,
} from '@/components/home';
import { CTASection } from '@/components/cta';
import { PricingSection } from '@/components/pricing/pricing-section';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <WhySection />
      <ServicesSection />
      <Separator />
      <PricingSection />
      <TestimonialsSectionEnhanced />
      <CTASection />
    </div>
  );
}
