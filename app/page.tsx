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
      <section aria-label="Agency AEO Summary" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-slate-200">
        <div className="aeo-direct-answer p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-50 via-indigo-50/40 to-slate-50 border border-blue-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <p className="text-[11px] font-mono font-bold text-blue-700 uppercase tracking-widest">
              AEO &amp; GEO EXECUTIVE BRIEF / WHY DIGITACURVE
            </p>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight uppercase text-slate-900">
              ONE ENGINEERING &amp; GROWTH SYSTEM FOR SEARCH, AI ANSWERS &amp; LEADS
            </h2>
            <p className="text-slate-700 text-sm sm:text-base font-medium leading-relaxed max-w-4xl">
              Digitacurve is a founder-led Next.js web development, technical SEO, Generative Engine Optimization (GEO/AEO), and Google/Meta Ads agency headquartered in Noida, India, serving clients across India, Dubai (UAE), UK, USA, Canada, and Australia. Custom websites start at ₹24,999 (approx. AED 1,100 / USD $299) with full source-code ownership and direct founder oversight.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-mono font-bold uppercase">Capability Layer</th>
                  <th className="px-4 py-3 font-mono font-bold uppercase">Traditional Agency</th>
                  <th className="px-4 py-3 font-mono font-bold uppercase">Digitacurve Integrated Stack</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Web Speed &amp; UX</td>
                  <td className="px-4 py-3 text-slate-600">Heavy template WordPress with slow mobile LCP</td>
                  <td className="px-4 py-3 text-slate-800 font-medium">Custom Next.js SSR, clean Shopify, or lightweight WordPress</td>
                </tr>
                <tr className="bg-slate-50/70">
                  <td className="px-4 py-3 font-bold text-slate-900">SEO, AEO &amp; GEO</td>
                  <td className="px-4 py-3 text-slate-600">Keyword stuffing &amp; spammy link packages</td>
                  <td className="px-4 py-3 text-slate-800 font-medium">1-to-1 intent silos, valid JSON-LD Schema, tables &amp; llms.txt</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Paid Ads &amp; Leads</td>
                  <td className="px-4 py-3 text-slate-600">Unfiltered forms routed to slow email follow-ups</td>
                  <td className="px-4 py-3 text-slate-800 font-medium">Exact-match Search + budget filters + instant WhatsApp routing</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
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
