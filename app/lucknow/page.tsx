import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Digital Marketing Agency in Lucknow | SEO & Google Ads',
  description:
    'Digital Marketing Agency in Lucknow serving Gomti Nagar, Hazratganj, and Uttar Pradesh with Next.js websites, Google Maps 3-Pack SEO, and qualified lead generation.',
  path: '/lucknow',
});

const config: ServiceLandingConfig = {
  slug: '/lucknow',
  badge: 'UTTAR PRADESH CAPITAL · LUCKNOW',
  h1Prefix: 'DIGITAL MARKETING AGENCY',
  h1Highlight: 'IN LUCKNOW.',
  intro:
    'Helping Lucknow businesses across Gomti Nagar, Hazratganj, Indira Nagar, and Shaheed Path scale qualified inquiries through technical SEO, Google Ads, social media marketing, and sub-second websites.',
  directAnswer:
    'Digitacurve delivers technical SEO, Google Maps 3-Pack optimization, high-intent Google and Meta lead campaigns, and custom Next.js, Shopify, or WordPress websites for Lucknow real estate builders, healthcare clinics, coaching institutes, and retail brands from ₹24,999.',
  comparisonTable: {
    title: 'Lucknow Sector Strategy & Package Matrix',
    headers: ['Lucknow Corridor & Sector', 'Recommended Strategy', 'Lead Qualification Setup', 'Starting Scope'],
    rows: [
      ['Gomti Nagar & Hazratganj B2B / Clinics', 'Local Maps SEO + Exact Search Ads', 'WhatsApp & CRM appointment routing', '₹24,999 Build'],
      ['Shaheed Path & Real Estate Townships', 'Google Search + Instagram Reels Ads', 'Budget & location pre-qualified forms', '₹49,999 Scaler'],
      ['Lucknow D2C, Jewellery & Showrooms', 'Shopify / WooCommerce + Meta CAPI', 'Catalog checkout & store visit tracking', 'Custom / ₹49,999'],
    ],
  },
  primaryCtaText: 'GET LUCKNOW GROWTH AUDIT',
  waMessage: 'Hi Rishabh, I am looking for digital marketing, SEO, or website development in Lucknow.',
  serviceName: 'Digital Marketing Agency Lucknow',
  serviceType: 'Digital Marketing, SEO, Google Ads & Website Development in Lucknow',
  areaServed: ['Lucknow', 'Gomti Nagar', 'Uttar Pradesh', 'India'],
  sectionLabel: 'LUCKNOW GROWTH CAPABILITIES',
  sectionHeading: 'BUILT FOR LUCKNOW REAL ESTATE, HEALTHCARE, EDTECH & RETAIL',
  highlights: [
    {
      title: 'Lucknow Local SEO & Google 3-Pack',
      desc: 'Capture neighborhood searches across Gomti Nagar, Aliganj, Hazratganj, and Kanpur Road with structured local SEO.',
    },
    {
      title: 'Real Estate & Township Lead Funnels',
      desc: 'Qualified buyer campaigns for flats, villas, and plotted projects across Shaheed Path, Amar Shaheed Path, and Sultanpur Road.',
    },
    {
      title: 'Next.js, WordPress & Shopify Websites',
      desc: 'Modern, fast websites built from ₹24,999 with clean UI, WhatsApp lead routing, and technical SEO ready out of the box.',
    },
    {
      title: 'Google Search Ads & Meta Reels Ads',
      desc: 'Reach decision makers and families in Lucknow with bilingual creative hooks and strict negative keyword waste control.',
    },
    {
      title: 'Clinics, Diagnostics & Educational Institutes',
      desc: 'Consistent patient bookings and student admission inquiries with landing pages designed for high mobile conversion.',
    },
    {
      title: 'Direct Founder Strategy Access',
      desc: 'Clear scope, weekly metric transparency, and direct communication with Founder Rishabh Jaiswal.',
    },
  ],
  processSteps: [
    { step: '01', title: 'Lucknow SERP & Funnel Audit', desc: 'Analyze local search rankings, ad costs, and competitor landing pages in your niche.' },
    { step: '02', title: 'Conversion & Tracking Setup', desc: 'Upgrade site speed, WhatsApp inquiry tracking, and Google Tag Manager events.' },
    { step: '03', title: 'SEO & Paid Ads Execution', desc: 'Deploy targeted search campaigns, Meta creatives, and local Maps optimization.' },
    { step: '04', title: 'Weekly Lead Quality Reviews', desc: 'Refine targeting based on actual site visits, calls, and booked appointments.' },
  ],
  faqs: [
    {
      question: 'Do you work with businesses across all areas of Lucknow?',
      answer:
        'Yes. We work with clinics, builders, coaching centers, D2C brands, and B2B firms across Gomti Nagar, Hazratganj, Alambagh, Indira Nagar, and outer Lucknow corridors.',
    },
    {
      question: 'Can you help both with building a website and running Google/Meta Ads in Lucknow?',
      answer:
        'Yes. Our Business Scaler package (₹49,999) combines a conversion-focused website build with Google and Meta Ads setup so your campaigns launch on a fast funnel.',
    },
    {
      question: 'How do you prevent junk or out-of-area leads in Lucknow ad campaigns?',
      answer:
        'We configure radius/pin-code geo-targeting, exclude irrelevant search terms weekly, and add clear budget/location qualifiers inside the inquiry form.',
    },
  ],
  relatedLinks: [
    { label: 'Digital Marketing Agency Ayodhya', href: '/ayodhya' },
    { label: 'Website Development Company India', href: '/web-development' },
    { label: 'SEO Company India', href: '/seo-services' },
    { label: 'Lead Generation Agency India', href: '/lead-generation' },
  ],
  formDefaultService: 'Full Growth Retainer',
  formHeading: 'REQUEST YOUR LUCKNOW MARKETING ROADMAP',
  formSubheading: 'Share your business category and target area in Lucknow for a free audit.',
};

export default function LucknowAgencyPage() {
  return <ServiceLandingTemplate config={config} />;
}
