import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Shopify Website Development Company India | D2C Stores',
  description:
    'Specialized Shopify website development company in India building fast custom storefronts, UPI/COD conversion checkouts, and technical Shopify SEO.',
  path: '/shopify-development',
});

const config: ServiceLandingConfig = {
  slug: '/shopify-development',
  badge: 'SHOPIFY LIQUID · D2C CONVERSION · HEADLESS STOREFRONTS',
  h1Prefix: 'SHOPIFY WEBSITE',
  h1Highlight: 'DEVELOPMENT COMPANY.',
  intro:
    'Launch or scale a fast, conversion-engineered Shopify store tailored for Indian and global D2C shoppers. Digitacurve builds clean Liquid themes, frictionless UPI/COD checkouts, and SEO-structured product catalogs.',
  directAnswer:
    'Digitacurve builds fast Shopify and Shopify Plus D2C stores engineered for Indian and UAE/global ecommerce—combining lean Liquid themes without heavy app bloat, UPI/COD and AED Apple Pay/Tabby checkouts, structured Product Schema, and Meta CAPI + Google Shopping conversion tracking.',
  comparisonTable: {
    title: 'App-Heavy Template vs Digitacurve Conversion Shopify Build',
    headers: ['Store Layer', 'Generic App-Bloated Theme', 'Digitacurve Shopify Build'],
    rows: [
      ['Mobile Performance', '15–25 blocking app scripts slowing PDPs', 'Clean custom Liquid sections & lazy-loaded collection media'],
      ['Checkout Localization', 'Default card-heavy checkout', 'Razorpay/Cashfree UPI + COD filters (or UAE AED/Tabby)'],
      ['SEO & Rich Snippets', 'Duplicate collection filter URLs', 'Clean canonicals + Product JSON-LD + Google Shopping feed'],
    ],
  },
  primaryCtaText: 'REQUEST SHOPIFY STORE QUOTE',
  waMessage: 'Hi Rishabh, I want to discuss Shopify website development for my brand.',
  serviceName: 'Shopify Website Development Company',
  serviceType: 'Shopify Store Setup, Custom Liquid Themes & E-Commerce CRO',
  areaServed: ['India', 'Noida', 'Delhi NCR', 'Surat', 'Ahmedabad', 'Mumbai', 'United States', 'United Kingdom'],
  sectionLabel: 'SHOPIFY CAPABILITIES',
  sectionHeading: 'CONVERSION-FIRST SHOPIFY STORES BUILT FOR LOWER CAC',
  highlights: [
    {
      title: 'Custom Shopify Theme Design',
      desc: 'Mobile-first store layouts focused on fast product discovery, clean trust badges, and sticky add-to-cart UX.',
    },
    {
      title: 'Indian Payment, UPI & COD Flows',
      desc: 'Seamless Razorpay, Cashfree, Shiprocket, and OTP-verified COD checkout integrations to reduce RTO.',
    },
    {
      title: 'Product & Collection SEO',
      desc: 'Clean URL architecture, Product JSON-LD schema, optimized alt tags, and high-intent collection copy.',
    },
    {
      title: 'Meta CAPI & GA4 Ecommerce Tracking',
      desc: 'Accurate ViewContent, AddToCart, InitiateCheckout, and Purchase events for profitable Meta and Google PMax ads.',
    },
    {
      title: 'WhatsApp Cart Recovery & Support',
      desc: 'Direct WhatsApp product inquiry and abandoned-cart follow-up integrations built into your store.',
    },
    {
      title: 'App Bloat Cleanup & Speed Tuning',
      desc: 'Remove slow third-party script conflicts so your Shopify mobile store loads fast on 4G connections.',
    },
  ],
  processSteps: [
    { step: '01', title: 'Store & Catalog Architecture', desc: 'Organize collections, filters, shipping zones, and payment workflows.' },
    { step: '02', title: 'Theme & Product Page CRO', desc: 'Customize storefront design for quick mobile browsing and higher cart conversion.' },
    { step: '03', title: 'Tracking, Shipping & QA', desc: 'Test Razorpay/UPI checkout, Shiprocket sync, GA4 ecommerce events, and Meta CAPI.' },
    { step: '04', title: 'Launch & Ad Readiness', desc: 'Hand over live store ready for Google Shopping, Meta Catalog Ads, and organic SEO.' },
  ],
  faqs: [
    {
      question: 'Can you build a Shopify store from scratch including product uploads and payments?',
      answer:
        'Yes. We handle complete store setup, theme customization, collections, shipping rules, Indian payment gateways (Razorpay/Cashfree/UPI), and launch QA.',
    },
    {
      question: 'Can you optimize an existing Shopify store for higher conversion rate and speed?',
      answer:
        'Yes. We audit slow Shopify apps, tighten product page layout above the fold, fix tracking pixels/CAPI, and improve collection SEO.',
    },
    {
      question: 'Do you also run Google Shopping and Meta Ads for Shopify brands?',
      answer:
        'Yes. Once your store conversion tracking is solid, our Google Ads and Meta Ads teams can manage full-funnel customer acquisition.',
    },
  ],
  relatedLinks: [
    { label: 'Website Development Company India', href: '/web-development' },
    { label: 'WordPress Development Company India', href: '/wordpress-development' },
    { label: 'Google Ads Agency India', href: '/google-ads-agency' },
    { label: 'Social Media Marketing Agency India', href: '/social-media-marketing' },
  ],
  formDefaultService: 'E-Commerce / Shopify Store',
  formHeading: 'BUILD OR UPGRADE YOUR SHOPIFY STORE',
  formSubheading: 'Share your brand category and goals to get a clear Shopify timeline and quote.',
};

export default function ShopifyDevelopmentPage() {
  return <ServiceLandingTemplate config={config} />;
}
