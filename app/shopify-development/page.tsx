import type { Metadata } from 'next';
import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';

export const metadata: Metadata = {
  title: 'Shopify Website Development Company | High-Converting D2C Stores India',
  description:
    'Specialized Shopify website development company in India building fast custom Shopify storefronts, product conversion funnels, Razorpay/Cashfree checkouts, and Shopify SEO.',
  alternates: {
    canonical: 'https://www.digitacurve.com/shopify-development',
  },
};

const config: ServiceLandingConfig = {
  slug: '/shopify-development',
  badge: 'SHOPIFY LIQUID · D2C CONVERSION · HEADLESS STOREFRONTS',
  h1Prefix: 'SHOPIFY WEBSITE',
  h1Highlight: 'DEVELOPMENT COMPANY.',
  intro:
    'Launch or scale a fast, conversion-engineered Shopify store tailored for Indian and global D2C shoppers. Digitacurve builds clean Liquid themes, frictionless UPI/COD checkouts, and SEO-structured product catalogs.',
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
