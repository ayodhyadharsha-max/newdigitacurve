import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'International Web Dev, SEO & Ads | UK, USA, SG & AU',
  description:
    'Dedicated Next.js web development, Shopify stores, technical SEO, and Google Ads management from India for UK, US, Canada, Australia, Ireland & Singapore businesses.',
  path: '/international-growth-agency',
  keywords: [
    'Outsource Web Development to India',
    'Digital Marketing Agency UK USA Australia',
    'Offshore Next.js Development Agency',
    'SEO and Google Ads Partner India',
    'Remote Web and Growth Team India',
    'Shopify Development Agency International',
  ],
});

const config: ServiceLandingConfig = {
  slug: '/international-growth-agency',
  badge: 'UK · USA · CANADA · AUSTRALIA · SINGAPORE · IRELAND',
  h1Prefix: 'GLOBAL WEB ENGINEERING',
  h1Highlight: '& SEO PARTNER.',
  intro:
    'Scale your UK, US, Australian, Canadian, or Singapore business with senior Next.js engineering, technical SEO, and Google/Meta lead systems from India—without agency layers, template bloat, or inflated domestic retainers.',
  directAnswer:
    'Digitacurve partners with businesses and startups across the United Kingdom, United States, Canada, Australia, Ireland, and Singapore to deliver sub-second Next.js and Shopify websites, white-hat technical SEO, and high-intent Google Search campaigns with full GitHub/ad-account ownership and direct founder communication.',
  primaryCtaText: 'BOOK GLOBAL DISCOVERY CALL',
  waMessage: 'Hi Rishabh, I am reaching out from outside India (UK/US/AU/CA/SG) to discuss web development, SEO, or Google Ads.',
  serviceName: 'International Digital Marketing & Web Development Agency',
  serviceType: 'International Next.js Web Engineering, Technical SEO & Google Ads Management',
  areaServed: ['United Kingdom', 'United States', 'Canada', 'Australia', 'Singapore', 'Ireland'],
  sectionLabel: 'CROSS-BORDER DELIVERY ADVANTAGE',
  sectionHeading: 'SENIOR CODE & SEARCH GROWTH ACROSS 6+ GLOBAL MARKETS',
  highlights: [
    {
      title: 'US, UK & Australia Time-Zone Overlap',
      desc: 'Dedicated overlap slots for London GMT/BST mornings, US East Coast mornings, Singapore SGT, and Australian AEST afternoons via Slack, Meet & WhatsApp.',
    },
    {
      title: 'Sub-Second Next.js, Shopify & Headless Builds',
      desc: 'Clean TypeScript/React, Tailwind, and Shopify Liquid engineering built to pass Core Web Vitals globally on Edge CDNs.',
    },
    {
      title: 'High-Intent Search PPC & Lead Qualification',
      desc: 'Exact/Phrase Google Ads campaigns paired with GTM Enhanced Conversions and pre-qualified forms for local service, SaaS, and B2B companies.',
    },
    {
      title: 'Clean Technical SEO & AEO/GEO Structure',
      desc: 'Self-referencing canonicals, region-accurate Schema.org JSON-LD, clean English copy, and zero toxic link schemes.',
    },
    {
      title: 'GDPR & DPDP-Aware Analytics Setup',
      desc: 'First-party GTM dataLayer instrumentation and clean form consent practices built for international compliance.',
    },
    {
      title: '100% Client IP & Ad Account Ownership',
      desc: 'Your Stripe/Razorpay, GitHub repository, Google Ads account, and GA4 property stay strictly in your legal entity name.',
    },
  ],
  comparisonTable: {
    title: 'Domestic Western Agency vs Digitacurve Direct Global Desk',
    headers: ['Dimension', 'Typical UK/US/AU Agency', 'Digitacurve Global Desk'],
    rows: [
      ['Engineering + SEO Retainer', 'USD $4,000–$10,000+/mo', 'USD $1,000–$3,000/mo milestone or monthly'],
      ['Code Ownership', 'Proprietary CMS lock-in common', '100% clean GitHub repo & Next.js/Shopify ownership'],
      ['SEO Practice', 'Outsourced low-quality link blasts', 'On-site Core Web Vitals, schema & intent content'],
      ['Decision Speed', 'Multi-week ticket queues', 'Direct access to Founder & lead engineers'],
    ],
  },
  processLabel: 'GLOBAL DELIVERY CADENCE',
  processHeading: 'TRANSPARENT CROSS-BORDER EXECUTION',
  processSteps: [
    { step: '01', title: 'Live Discovery & Site Audit', desc: 'Review your target country SERPs, ad waste, Core Web Vitals, and conversion drop-offs.' },
    { step: '02', title: 'Fixed USD/GBP/AUD Scope', desc: 'Lock clear milestones, deliverables, and weekly sprint check-in times.' },
    { step: '03', title: 'Build, Migrate & Instrument', desc: 'Ship fast web pages, schema, GTM tracking, and intent-filtered Google/Meta campaigns.' },
    { step: '04', title: 'Revenue & CPQL Reporting', desc: 'Track organic non-branded clicks, conversion rate lift, and qualified pipeline monthly.' },
  ],
  faqs: [
    {
      question: 'Which currencies and countries do you support for international projects?',
      answer:
        'We actively serve businesses across the UK (GBP), United States (USD), Canada (CAD), Australia (AUD), UAE (AED), Ireland (EUR), and Singapore (SGD) with export-compliant invoicing.',
    },
    {
      question: 'How is this different from your Offshore SEO Services page?',
      answer:
        'Our Offshore SEO Services page focuses on white-label SEO & technical audits for partner marketing agencies, while International Growth Agency serves direct business owners needing combined Next.js/Shopify web builds, SEO, and Google Ads.',
    },
    {
      question: 'Do we keep ownership of our Google Ads account and website source code?',
      answer:
        'Yes. You retain 100% ownership of your domain, GitHub repository, hosting, GA4, and Google Ads billing at all times.',
    },
  ],
  relatedLinks: [
    { label: 'Dubai & UAE Growth Hub', href: '/dubai-uae' },
    { label: 'Offshore SEO Services', href: '/offshore-seo-services' },
    { label: 'Next.js Web Development', href: '/web-development' },
    { label: 'Google Ads Agency', href: '/google-ads-agency' },
    { label: 'Conversion Rate Optimization', href: '/conversion-rate-optimization' },
  ],
  formDefaultService: 'Full Growth Retainer',
  formHeading: 'REQUEST INTERNATIONAL GROWTH PROPOSAL',
  formSubheading: 'Tell us your country, website URL, and target KPIs — get a custom USD/GBP/AUD roadmap in 24 hours.',
};

export default function InternationalGrowthAgencyPage() {
  return <ServiceLandingTemplate config={config} />;
}
