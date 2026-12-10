import Image from 'next/image';
import { SHOP_URL } from '@/data/site';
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
      <section id="merch" className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-16 sm:px-10 md:grid-cols-[1.4fr_1fr]">
        <div className="grid grid-cols-2 items-center gap-3 sm:gap-5">
          <Image src="/images/merch/hoodie.jpg" width={400} height={600} alt="White Body By Bunch hoodie reflected in the gym mirror" className="photo-arch h-auto w-full" />
          <Image src="/images/merch/group-shirts.jpg" width={400} height={600} alt="Three people wearing Body By Bunch shirts in the gym" className="photo-sweep mt-8 h-auto w-full" />
        </div>
        <div>
          <h2 className="text-5xl font-semibold tracking-tight sm:text-6xl">Body By Bunch merch</h2>
          <a href={SHOP_URL} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-action px-6 font-semibold text-action-foreground hover:underline">Shop the collection</a>
        </div>
      </section>
      <CTASection />
    </div>
  );
}
