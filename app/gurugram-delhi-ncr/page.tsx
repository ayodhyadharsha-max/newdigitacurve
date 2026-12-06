import type { Metadata } from 'next';
import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';

export const metadata: Metadata = {
  title: 'Performance Marketing & SEO Agency in Gurugram, Noida & Delhi NCR',
  description:
    'ROI-focused Digital Marketing, Performance Marketing, SEO, Google Ads & Next.js Web Development Agency serving Gurugram Cyber City, Noida & South Delhi NCR.',
  alternates: {
    canonical: 'https://www.digitacurve.com/gurugram-delhi-ncr',
  },
};

const config: ServiceLandingConfig = {
  slug: '/gurugram-delhi-ncr',
  badge: 'DELHI NCR · GURUGRAM CYBER CITY · NOIDA · SOUTH DELHI',
  h1Prefix: 'PERFORMANCE MARKETING & SEO',
  h1Highlight: 'GURUGRAM & DELHI NCR.',
  intro:
    'Headquartered in Noida and serving Gurugram Cyber City, South Delhi, and Greater Noida businesses with measurable performance marketing, technical SEO, Google Ads PPC, and sub-second Next.js web development.',
  directAnswer:
    'Digitacurve serves businesses across Gurugram, Noida, and Delhi NCR with performance marketing, Google Ads PPC management, technical SEO, and fast Next.js website development. From Cyber City B2B teams to South Delhi clinics and real estate brands, we build transparent lead pipelines backed by direct founder oversight.',
  primaryCtaText: 'BOOK DELHI NCR STRATEGY CALL',
  waMessage: 'Hi Rishabh, we are based in Gurugram / Delhi NCR and want to discuss SEO, Google Ads, or web development.',
  serviceName: 'Performance Marketing & SEO Agency Gurugram & Delhi NCR',
  serviceType: 'Performance Marketing, Google Ads, SEO & Web Development in Gurugram and Delhi NCR',
  areaServed: ['Gurugram', 'Noida', 'Delhi', 'Delhi NCR', 'Greater Noida', 'Faridabad'],
  sectionLabel: 'DELHI NCR CAPABILITIES',
  sectionHeading: 'BUILT FOR GURUGRAM, NOIDA & DELHI COMMERCIAL COMPETITION',
  highlights: [
    {
      title: 'Performance Marketing Agency Gurugram',
      desc: 'Structured Google Search and Meta lead acquisition designed to compete efficiently in high-CPC NCR auctions without wasted spend.',
    },
    {
      title: 'SEO Agency Delhi NCR & Local 3-Pack',
      desc: 'Capture local intent across Cyber City, Udyog Vihar, Golf Course Road, Noida Sector 62, and South Delhi business districts.',
    },
    {
      title: 'Real Estate & PropTech Lead Systems',
      desc: 'High-ticket buyer and investor filtering funnels built specifically for Dwarka Expressway, Golf Course Extension, and Noida Expressway.',
    },
    {
      title: 'Web Development Company Delhi NCR',
      desc: 'Replace sluggish agency WordPress templates with custom Next.js, WordPress, and Shopify builds engineered for mobile speed.',
    },
    {
      title: 'B2B SaaS, Healthcare & Luxury Services',
      desc: 'Dedicated demand generation and LinkedIn/Google Search funnels tailored for NCR clinics, consultancies, and enterprise teams.',
    },
    {
      title: 'Direct Access Without Agency Bloat',
      desc: 'Skip inflated Gurugram corporate retainer minimums—work directly with Founder Rishabh Jaiswal with transparent packages.',
    },
  ],
  comparisonTable: {
    title: 'Delhi NCR Legacy Agencies vs Digitacurve Execution Model',
    headers: ['Comparison Area', 'Traditional NCR Agencies', 'Digitacurve (Noida & Gurugram)'],
    rows: [
      ['Account Ownership', 'Handed off to junior account executives after onboarding', 'Direct founder strategy & execution review with Rishabh Jaiswal'],
      ['Pricing Transparency', 'Opaque retainers with hidden add-on charges', 'Clear fixed tiers starting from ₹24,999 with documented deliverables'],
      ['Technology Stack', 'Slow template WordPress sites hurting Quality Score', 'Sub-second Next.js 15 edge builds + clean WordPress/Shopify options'],
      ['Lead Quality Focus', 'Vanity clicks and unfiltered form junk', 'Negative keyword scrubbing + budget & role lead qualification'],
    ],
  },
  processSteps: [
    { step: '01', title: 'NCR Competitor & CPC Audit', desc: 'Benchmark live search auctions and local Maps rankings in Gurugram, Noida & Delhi.' },
    { step: '02', title: 'Fast Landing Page Upgrade', desc: 'Tighten mobile speed, offer messaging, and lead qualification before scaling ads.' },
    { step: '03', title: 'Multi-Channel Acquisition', desc: 'Deploy targeted Google Ads, Meta Ads, and local SEO schema across target micro-markets.' },
    { step: '04', title: 'Weekly Pipeline Reviews', desc: 'Optimize spend weekly based on site visits, qualified calls, and revenue outcomes.' },
  ],
  faqs: [
    {
      question: 'Does Digitacurve work directly with clients in Gurugram Cyber City and South Delhi?',
      answer:
        'Yes. Based in Noida right in Delhi NCR, we actively serve real estate firms, B2B companies, healthcare clinics, and D2C brands across Gurugram, Noida, South Delhi, and Greater Noida.',
    },
    {
      question: 'Can you manage high-CPC niches in NCR like Real Estate and Healthcare without burning budget?',
      answer:
        'Yes. By combining tight micro-market keyword targeting, weekly negative keyword cleanup, high-speed landing pages, and form qualification filters, we minimize wasted clicks on job seekers and irrelevant regions.',
    },
    {
      question: 'Do you build websites as well as run Google and Meta Ads in Delhi NCR?',
      answer:
        'Yes. Clients can engage us for standalone website engineering (Next.js, WordPress, Shopify), standalone SEO/PPC, or an integrated website + ads growth sprint.',
    },
  ],
  relatedLinks: [
    { label: 'Google Ads Agency India', href: '/google-ads-agency' },
    { label: 'Real Estate Lead Generation Agency', href: '/solutions/real-estate' },
    { label: 'SEO Company India', href: '/seo-services' },
    { label: 'Digital Marketing Agency Lucknow', href: '/lucknow' },
  ],
  formDefaultService: 'Full Growth Retainer',
  formHeading: 'SCALE YOUR DELHI NCR BUSINESS LEADS',
  formSubheading: 'Share your Gurugram, Noida, or Delhi business details for a free funnel audit.',
};

export default function GurugramDelhiNcrPage() {
  return <ServiceLandingTemplate config={config} />;
}
