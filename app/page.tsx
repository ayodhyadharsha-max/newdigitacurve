import HeroSection from '@/components/HeroSection';
import MarqueeBanner from '@/components/MarqueeBanner';
import RosterPulse from '@/components/RosterPulse';
import FreeReportFeature from '@/components/FreeReportFeature';
import ServicesGrid from '@/components/ServicesGrid';
import RegionalCityHubs from '@/components/RegionalCityHubs';
import LivingStudio from '@/components/LivingStudio';
import ManifestoSection from '@/components/ManifestoSection';
import ProcessSystem from '@/components/ProcessSystem';
import BrandUniverse from '@/components/BrandUniverse';
import WorkingStandards from '@/components/WorkingStandards';
import FaqSection from '@/components/FaqSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Digitacurve™ | Web Development, SEO & Performance Ads Agency Noida',
  description:
    'Sub-second Next.js websites, Google Maps 3-Pack SEO & high-intent Google/Meta Ads in Noida, Delhi NCR & Pan-India. Packages from ₹24,999 with direct Founder access.',
  keywords: [
    'Web Development Agency Noida',
    'Next.js Website Development India',
    'SEO Agency Delhi NCR',
    'Digital Marketing Company India',
    'Google Ads Agency Noida',
    'Real Estate Lead Generation Agency',
    'Shopify Website Development India',
  ],
  alternates: {
    canonical: 'https://www.digitacurve.com',
  },
};

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where is Digitacurve based?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Digitacurve and its core leadership team led by Rishabh Jaiswal are based in Noida, serving businesses and brands across India with zero location friction.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I get direct access to the founder?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Rishabh Jaiswal oversees strategy and execution directly on every project. No junior account manager pass-offs.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are your pricing structures?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We offer fixed project pricing for websites starting from ₹24,999 and monthly retainers for growth systems (SEO + Google/Meta Ads) with zero hidden fees.',
      },
    },
    {
      '@type': 'Question',
      name: 'How fast can we launch a website or campaign?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'High-conversion landing pages and ad campaigns launch in 7–14 days. Full multi-page web builds typically take 3–4 weeks.',
      },
    },
  ],
};

export default function Home() {
  return (
    <div className="bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <HeroSection />
      <MarqueeBanner />
      <RosterPulse />
      <FreeReportFeature />
      <ServicesGrid />
      <RegionalCityHubs />
      <LivingStudio />
      <ManifestoSection />
      <ProcessSystem />
      <BrandUniverse />
      <WorkingStandards />
      <FaqSection />
    </div>
  );
}
