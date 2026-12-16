import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Digital Marketing, SEO & Web Agency in Dubai, UAE',
  description:
    'Dubai & UAE SEO, Google Ads PPC, Real Estate buyer funnels, and Next.js / Shopify web development engineered from India for Dubai Marina, Business Bay & Abu Dhabi brands.',
  path: '/dubai-uae',
  keywords: [
    'Digital Marketing Agency Dubai',
    'SEO Company Dubai',
    'SEO Agency UAE',
    'Web Development Company Dubai',
    'Google Ads Agency Dubai',
    'Real Estate Digital Marketing Dubai',
    'Shopify Development Dubai',
    'Performance Marketing Agency UAE',
  ],
});

const config: ServiceLandingConfig = {
  slug: '/dubai-uae',
  badge: 'DUBAI · ABU DHABI · SHARJAH · GCC GROWTH HUB',
  h1Prefix: 'DIGITAL MARKETING & SEO',
  h1Highlight: 'FOR DUBAI & UAE.',
  intro:
    'Capture high-net-worth buyers across Dubai, Abu Dhabi, and the GCC without paying inflated local agency retainers. Digitacurve builds sub-second Next.js and Shopify websites paired with Arabic/English-ready SEO and intent-filtered Google & Meta lead funnels.',
  directAnswer:
    'Digitacurve serves Dubai and UAE real estate brokerages, aesthetic and dental clinics, hospitality brands, and AED e-commerce stores with dedicated Google Ads management, technical local SEO, and fast Next.js or Shopify builds delivered from India with export billing clarity, 1.5-hour IST–GST overlap, and WhatsApp lead routing.',
  primaryCtaText: 'REQUEST DUBAI / UAE GROWTH PLAN',
  waMessage: 'Hi Rishabh, I am based in Dubai / UAE and want to discuss SEO, Google Ads, or website development for my business.',
  serviceName: 'Digital Marketing & SEO Agency Dubai UAE',
  serviceType: 'Dubai SEO, Google Ads PPC, Real Estate Lead Funnels & Next.js / Shopify Development',
  areaServed: ['Dubai', 'Abu Dhabi', 'Sharjah', 'United Arab Emirates'],
  sectionLabel: 'UAE COMMERCIAL CAPABILITIES',
  sectionHeading: 'BUILT FOR HIGH-COMPETITION DUBAI & GCC MARKETS',
  highlights: [
    {
      title: 'Dubai Real Estate & Off-Plan Lead Funnels',
      desc: 'Dedicated single-project landing pages for Business Bay, Dubai Marina, Palm Jumeirah & Downtown launches with budget filters and instant WhatsApp sales routing.',
    },
    {
      title: 'Google Ads & Meta Ads (Zero Junk Calls)',
      desc: 'High-intent Search campaigns targeting UAE investor/buyer keywords with strict location-presence controls, negative lists, and Arabic/English ad testing.',
    },
    {
      title: 'Dubai Google Maps & Local SEO',
      desc: 'Technical site optimization, English/Arabic hreflang readiness, and local schema structured to grow organic visibility for clinics, DMCs, and B2B firms.',
    },
    {
      title: 'UAE Shopify & AED Checkout Builds',
      desc: 'Fast Shopify storefronts configured for AED multi-currency, Apple Pay, Tabby/Tamara BNPL, and Emirates delivery zones.',
    },
    {
      title: 'Healthcare, Dental & Aesthetic Clinics',
      desc: 'Trust-first clinic websites and treatment SEO pages built for Dubai Healthcare City, Jumeirah, and Marina practices.',
    },
    {
      title: 'Smart Export Economics (1.5h Time Overlap)',
      desc: 'Work directly with Founder Rishabh Jaiswal during UAE office hours (9:30 AM – 6:30 PM GST) at transparent AED/USD milestone pricing.',
    },
  ],
  comparisonTable: {
    title: 'Local Dubai Retainer vs Digitacurve India-to-UAE Growth Model',
    headers: ['Comparison Factor', 'Typical Dubai Local Agency', 'Digitacurve UAE Export Partner'],
    rows: [
      ['Monthly Retainer Overhead', 'High local office & visa markups (AED 8,000–20,000+)', 'Lean engineering + performance team (AED 3,000–7,500 range)'],
      ['Web Stack & Mobile Speed', 'Slow multi-plugin WordPress templates', 'Sub-second Next.js 15 & optimized Shopify storefronts'],
      ['Lead Quality Control', 'Broad PMax forms with high spam ratio', 'Intent-filtered Search Ads + budget qualifier + WhatsApp route'],
      ['Communication & Time Zone', 'Passed to junior account coordinators', 'Direct Founder RJ access (IST–GST 1.5 hr difference)'],
    ],
  },
  processLabel: 'UAE LAUNCH SPRINT',
  processHeading: 'HOW WE LAUNCH FOR DUBAI & GCC BRANDS',
  processSteps: [
    { step: '01', title: 'UAE Market & Keyword Audit', desc: 'Map Dubai/Abu Dhabi buyer search terms, negative keyword exclusions, and landing speed gaps.' },
    { step: '02', title: 'AED / English-Arabic Funnel Build', desc: 'Deploy fast Next.js or Shopify landing pages with GTM conversion tracking and WhatsApp routing.' },
    { step: '03', title: 'Search, Maps & Meta Launch', desc: 'Launch presence-locked UAE ad campaigns and local technical SEO schema.' },
    { step: '04', title: 'Weekly CPQL Optimization', desc: 'Prune non-buyer queries weekly and optimize bids toward verified WhatsApp & CRM inquiries.' },
  ],
  faqs: [
    {
      question: 'Can a Dubai or Abu Dhabi business work smoothly with Digitacurve from India?',
      answer:
        'Yes. India (IST) is only 1.5 hours ahead of Dubai (GST), so we collaborate live during full UAE business hours via WhatsApp, Google Meet, and Slack, with transparent AED or USD invoicing.',
    },
    {
      question: 'How do you stop irrelevant overseas clicks in Dubai Google Ads campaigns?',
      answer:
        'We configure Location Presence ("People in or regularly in your targeted locations" instead of "Search interest"), exclude non-target countries, separate luxury buyer keywords from job-seeker searches, and add budget qualification fields on landing pages.',
    },
    {
      question: 'Do you support Shopify UAE features like AED pricing, Tabby/Tamara, and Apple Pay?',
      answer:
        'Yes. We build and optimize Shopify and Next.js e-commerce stores tailored for UAE shoppers with AED currency rules, Tabby/Tamara BNPL, Apple Pay, and Meta CAPI conversion tracking.',
    },
    {
      question: 'What starting budget should UAE companies plan for website + ads?',
      answer:
        'Website builds start from AED 1,100–AED 2,200 equivalent (₹24,999–₹49,999 base), while ongoing monthly growth & ad management engagements typically fit AED 3,000–AED 7,500/month plus Google/Meta media spend.',
    },
  ],
  relatedLinks: [
    { label: 'Real Estate Lead Generation', href: '/solutions/real-estate' },
    { label: 'Google Ads Agency', href: '/google-ads-agency' },
    { label: 'Shopify Website Development', href: '/shopify-development' },
    { label: 'International Growth Agency (UK/US/AU)', href: '/international-growth-agency' },
    { label: 'Offshore SEO Services', href: '/offshore-seo-services' },
  ],
  formDefaultService: 'Google Ads & Meta Ads Leads',
  formHeading: 'REQUEST YOUR DUBAI / UAE AUDIT',
  formSubheading: 'Share your Dubai or GCC target market & website for a custom SEO, Ads & landing funnel plan.',
};

export default function DubaiUaePage() {
  return <ServiceLandingTemplate config={config} />;
}
