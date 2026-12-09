import type { Metadata } from 'next';
import { PricingSection } from '@/components/pricing/pricing-section';

const title = 'Coaching Plans and Prices';
const description = 'Compare monthly rates and commitment lengths for training, nutrition, and combined coaching with Lane Bunch.';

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
