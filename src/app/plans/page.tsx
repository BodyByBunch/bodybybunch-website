import type { Metadata } from 'next';
import { PricingSection } from '@/components/pricing/pricing-section';

const title = 'Coaching Options';
const description = 'Explore training, nutrition, and combined coaching. Contact a Body By Bunch trainer for pricing based on your goals and program.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/plans/' },
  openGraph: { title, description, url: '/plans/', images: ['/og-image.jpg'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
};

export default function PlansPage() {
  return <PricingSection standalone />;
}
