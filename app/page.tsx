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
  title: {
    absolute: 'Digitacurve™ | Digital Marketing Agency India, Web Dev & SEO',
  },
  description:
    'Trusted Digital Marketing Agency in India & Noida offering Next.js, WordPress & Shopify websites (from ₹24,999), SEO services, and Google/Meta lead generation.',
  keywords: [
    'Digital Marketing Agency India',
    'SEO Company India',
    'Website Development Company India',
    'Google Ads Agency India',
    'Lead Generation Agency India',
    'Social Media Marketing Agency India',
    'Digital Marketing Agency Noida',
  ],
  alternates: {
    canonical: 'https://www.digitacurve.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.digitacurve.com',
    siteName: 'Digitacurve',
    title: 'Digitacurve™ | Digital Marketing Agency India, Web Dev & SEO',
    description:
      'Trusted Digital Marketing Agency in India & Noida offering Next.js, WordPress & Shopify websites (from ₹24,999), SEO services, and Google/Meta lead generation.',
    images: [
      {
        url: '/media/og-cover.png',
        width: 1200,
        height: 630,
        alt: 'Digitacurve — Next.js Web Development, SEO & Lead Systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digitacurve™ | Digital Marketing Agency India, Web Dev & SEO',
    description:
      'Next.js, WordPress & Shopify websites from ₹24,999, technical SEO, and Google/Meta lead generation.',
    images: ['/media/og-cover.png'],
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
      name: 'Do you provide SEO, web development & digital marketing in Ahmedabad, Surat, Pune, Jaipur, Indore & Lucknow?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Digitacurve operates dedicated digital growth sprints for regional powerhouses including Ahmedabad, Surat, Vadodara, Pune, Jaipur, Indore, and Lucknow. We build localized Google Maps 3-Pack authority, city-specific landing pages, and targeted local ad funnels tailored to each regional commercial market.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer influencer marketing, creator brand collaborations & social media management?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely. As a full-service influencer marketing agency and social media management company in India, we connect businesses with verified micro, macro, and celebrity creators. We handle end-to-end contracts, content direction, Instagram Reels, Facebook Ads campaigns, and ROI attribution.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you deliver Shopify and WordPress website development alongside bespoke Next.js builds?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. In addition to high-performance Next.js custom software, our web development team specializes in full-stack Shopify development (Shopify Plus, custom themes, conversion checkouts) and enterprise WordPress website development with headless architectures.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does the free business report include?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You receive a private 68/100 digital readiness diagnostic score covering your positioning, conversion setup, search visibility, and actionable 30-day priority recommendations.',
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
    {
      '@type': 'Question',
      name: 'Do you work with local businesses and cafés?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We have built digital identity and local search systems for hospitality brands, salons, real estate, clinics, and national digital brands.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are your pricing structures?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We offer fixed project pricing for websites starting from ₹24,999 and monthly retainers for growth systems (SEO + Google/Meta Ads). No hidden fees.',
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
