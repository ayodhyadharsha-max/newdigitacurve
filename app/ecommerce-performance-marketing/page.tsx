import type { Metadata } from 'next';
import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';

export const metadata: Metadata = {
  title: 'Ecommerce & D2C Performance Marketing Agency India | Scale ROAS',
  description:
    'Specialized D2C and ecommerce performance marketing agency in India combining Meta Ads media buying, Google Shopping/PMax, creative testing, and Meta CAPI tracking.',
  alternates: {
    canonical: 'https://www.digitacurve.com/ecommerce-performance-marketing',
  },
};

const config: ServiceLandingConfig = {
  slug: '/ecommerce-performance-marketing',
  badge: 'D2C GROWTH · META CAPI · GOOGLE SHOPPING & MEDIA BUYING',
  h1Prefix: 'ECOMMERCE & D2C',
  h1Highlight: 'PERFORMANCE MARKETING.',
  intro:
    'Scale online orders profitably without burning ad spend on unattributed clicks. Digitacurve aligns creative media buying, Google Shopping/PMax, Shopify product UX, and server-side CAPI tracking into one growth engine.',
  directAnswer:
    'Digitacurve provides D2C and e-commerce performance marketing services in India uniting Meta Ads media buying, Google Shopping and Performance Max campaigns, creative hook testing, server-side Meta Conversions API (CAPI) tracking, and Shopify checkout optimization to lower customer acquisition costs and scale measurable online revenue sustainably across competitive categories.',
  primaryCtaText: 'REQUEST D2C GROWTH AUDIT',
  waMessage: 'Hi Rishabh, I want to scale ROAS and sales for my D2C / Ecommerce brand.',
  serviceName: 'Ecommerce & D2C Performance Marketing Agency India',
  serviceType: 'D2C Media Buying, Meta Ads, Google Shopping & Ecommerce Growth',
  areaServed: ['India', 'Noida', 'Gurugram', 'Delhi NCR', 'Mumbai', 'Bengaluru', 'Surat', 'Ahmedabad'],
  sectionLabel: 'D2C MEDIA BUYING & SCALING',
  sectionHeading: 'PROFITABLE ECOMMERCE ACQUISITION FROM FIRST CLICK TO CHECKOUT',
  highlights: [
    {
      title: 'Performance Creatives & Hook Testing',
      desc: 'Systematic video hook, static angle, and UGC testing frameworks designed to beat ad fatigue on Instagram and Facebook.',
    },
    {
      title: 'Google Shopping & PMax Architecture',
      desc: 'Clean Merchant Center product feeds, negative keyword exclusions on brand vs non-brand search, and margin-segmented asset groups.',
    },
    {
      title: 'Server-Side Meta CAPI & GA4 Tracking',
      desc: 'Capture complete Purchase, AddToCart, and InitiateCheckout events even when iOS privacy blockers strip browser cookies.',
    },
    {
      title: 'Product Page & Cart CRO',
      desc: 'Optimize mobile buy-boxes, trust signals, prepaid incentives, and OTP/UPI checkout velocity to cut RTO and boost conversion rate.',
    },
    {
      title: 'Retention & Remarketing Funnels',
      desc: 'Dynamic catalog retargeting and WhatsApp recovery flows that lift repeat purchase rate and customer lifetime value.',
    },
    {
      title: 'Transparent Unit Economics Reporting',
      desc: 'Track Blended MER, CAC, Cost per Purchase, and net ROAS clearly instead of misleading platform screenshots.',
    },
  ],
  comparisonTable: {
    title: 'Generic Ad Management vs Digitacurve D2C Performance Stack',
    headers: ['Growth Lever', 'Typical Agency Approach', 'Digitacurve D2C Stack'],
    rows: [
      ['Attribution', 'Browser pixels losing 30–50% iOS/ad-block events', 'Server-side Meta CAPI + GA4 Ecommerce dataLayer validation'],
      ['Creative Strategy', 'Boosted static catalog posts without hook rotation', 'Weekly problem-solution UGC, comparison & offer creative sprints'],
      ['Google PMax', 'Unsegmented all-product PMax eating branded search', 'SKU margin segmentation + negative keyword & feed optimization'],
      ['Checkout Experience', 'Sends paid traffic to slow, cluttered product pages', 'Mobile-optimized Shopify/Next.js product pages + CRO audits'],
    ],
  },
  processSteps: [
    { step: '01', title: 'Store & Tracking Audit', desc: 'Verify Meta CAPI, GA4 purchase events, Merchant Center feed health, and store speed.' },
    { step: '02', title: 'Offer & Creative Matrix', desc: 'Build hero product bundles, winning hooks, and high-converting PDP improvements.' },
    { step: '03', title: 'Structured Media Buying', desc: 'Deploy segmented testing and scaling campaigns across Meta and Google Shopping.' },
    { step: '04', title: 'MER & Margin Scaling', desc: 'Reallocate daily spend toward top-ROAS SKUs while cutting high-RTO placements.' },
  ],
  faqs: [
    {
      question: 'Which e-commerce platforms do you support for performance marketing?',
      answer:
        'We work extensively with Shopify, WooCommerce, and custom Next.js storefronts—and can fix your store speed or checkout friction directly in-house.',
    },
    {
      question: 'Do you help improve ROAS by fixing the store itself, not just changing ad bids?',
      answer:
        'Yes. Ads only bring qualified shoppers to your product page; improving load speed, mobile imagery, offer clarity, and UPI checkout directly lifts ROAS on the exact same ad spend.',
    },
    {
      question: 'What ad budget should a D2C brand start with?',
      answer:
        'For meaningful Meta and Google Shopping creative/audience testing, we recommend starting with ₹40,000–₹75,000/month in ad spend alongside a clean product-market offer.',
    },
  ],
  relatedLinks: [
    { label: 'Shopify Website Development Company', href: '/shopify-development' },
    { label: 'Conversion Rate Optimization (CRO)', href: '/conversion-rate-optimization' },
    { label: 'Google Ads Agency India', href: '/google-ads-agency' },
    { label: 'Social Media Marketing Agency India', href: '/social-media-marketing' },
  ],
  formDefaultService: 'E-Commerce / Shopify Store',
  formHeading: 'GET YOUR D2C ROAS & STORE AUDIT',
  formSubheading: 'Share your store URL and category to receive a practical creative & funnel audit.',
};

export default function EcommercePerformancePage() {
  return <ServiceLandingTemplate config={config} />;
}
