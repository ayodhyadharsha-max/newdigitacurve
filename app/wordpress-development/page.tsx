import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'WordPress Website Developer & Solutions India',
  description:
    'Fast WordPress website developer & development solutions in India (from ₹24,999): custom themes, WooCommerce stores, speed cleanup, and Next.js SEO migrations.',
  path: '/wordpress-development',
});

const config: ServiceLandingConfig = {
  slug: '/wordpress-development',
  badge: 'CUSTOM WORDPRESS · WOOCOMMERCE · SPEED OPTIMIZATION',
  h1Prefix: 'WORDPRESS DEVELOPMENT',
  h1Highlight: 'COMPANY INDIA.',
  intro:
    'Clean, fast, and easy-to-manage WordPress websites engineered without bloated page-builder lag. Whether you need a new WordPress business site, WooCommerce store, or a speed/SEO overhaul, Digitacurve delivers full ownership.',
  directAnswer:
    'Digitacurve provides WordPress website development, speed cleanup, WooCommerce engineering, and zero-downtime WordPress-to-Next.js migrations in India from ₹24,999—eliminating bloated multi-plugin themes to improve Core Web Vitals, security hardening, and SEO permalink hygiene.',
  comparisonTable: {
    title: 'Heavy Page-Builder WordPress vs Clean Custom WordPress / Next.js',
    headers: ['Criteria', 'Bloated Page-Builder Site', 'Digitacurve Custom WordPress / Next.js'],
    rows: [
      ['Page Speed & Core Vitals', 'Slow TTFB with stacked CSS/JS plugins', 'Minimal plugins, compressed WebP assets & edge caching'],
      ['SEO Permalinks & Schema', 'Duplicate tag archives & broken canonicals', 'Clean canonical hierarchy, XML sitemap & structured JSON-LD'],
      ['Upgrade Path', 'Locked into fragile builder shortcodes', 'SEO-safe 301 redirect migration ready for Next.js anytime'],
    ],
  },
  primaryCtaText: 'REQUEST WORDPRESS QUOTE',
  waMessage: 'Hi Rishabh, I am looking for a WordPress development company in India for my website.',
  serviceName: 'WordPress Development Company India',
  serviceType: 'WordPress Website Development, WooCommerce & Speed Optimization',
  areaServed: ['India', 'Noida', 'Delhi NCR', 'Lucknow', 'Ayodhya', 'United States', 'United Kingdom'],
  sectionLabel: 'WORDPRESS CAPABILITIES',
  sectionHeading: 'FAST, SECURE WORDPRESS ARCHITECTURE BUILT TO CONVERT',
  highlights: [
    {
      title: 'Lightweight Custom WordPress Builds',
      desc: 'Clean block-based and custom themes designed for fast mobile loads instead of heavy 30-plugin templates.',
    },
    {
      title: 'WooCommerce Store Setup',
      desc: 'Custom product pages, Razorpay/Stripe checkout flows, shipping rules, and mobile-first cart UX.',
    },
    {
      title: 'Core Web Vitals & Speed Cleanup',
      desc: 'Image compression, script deferral, caching configuration, and database optimization for sluggish existing WordPress sites.',
    },
    {
      title: 'SEO-Ready Permalinks & Schema',
      desc: 'Clean URL taxonomy, XML sitemaps, RankMath/Yoast setup, canonical tags, and structured metadata.',
    },
    {
      title: 'Security Hardening & Backups',
      desc: 'SSL setup, login protection, malware cleanup, and automated off-site backup workflows.',
    },
    {
      title: 'Zero-Downtime Next.js Modernization',
      desc: 'Ready to outgrow PHP? We also execute 1-to-1 URL-mapped WordPress-to-Next.js migrations while keeping SEO equity intact.',
    },
  ],
  processSteps: [
    { step: '01', title: 'Scope & Content Blueprint', desc: 'Map pages, target SEO keywords, and conversion paths before design starts.' },
    { step: '02', title: 'Custom UI & Responsive Build', desc: 'Build clean, mobile-friendly templates with WhatsApp and CRM lead capture.' },
    { step: '03', title: 'Speed, Security & SEO QA', desc: 'Optimize Core Web Vitals, canonicals, sitemaps, and form testing.' },
    { step: '04', title: 'Launch & Team Handover', desc: 'Deploy live with full admin access and walkthrough documentation for your team.' },
  ],
  faqs: [
    {
      question: 'Can you redesign and speed up my slow existing WordPress website?',
      answer:
        'Yes. We audit heavy plugins, replace bloated page builders, optimize images and scripts, and clean up SEO tags without breaking your existing indexed URLs.',
    },
    {
      question: 'Will I have full admin and hosting ownership?',
      answer:
        'Yes. You retain 100% ownership of your domain, WordPress admin credentials, hosting account, and theme/content assets.',
    },
    {
      question: 'Should I choose WordPress, Shopify, or Next.js?',
      answer:
        'WordPress suits content-heavy teams wanting familiar CMS editing; Shopify excels for D2C e-commerce checkouts; Next.js delivers maximum edge speed and security. We help you pick honestly based on your business.',
    },
  ],
  relatedLinks: [
    { label: 'Website Development Company India', href: '/web-development' },
    { label: 'Shopify Website Development Company', href: '/shopify-development' },
    { label: 'SEO Company India', href: '/seo-services' },
    { label: 'Transparent Pricing (₹24,999+)', href: '/pricing' },
  ],
  formDefaultService: 'Website Development & SEO',
  formHeading: 'GET YOUR WORDPRESS PROJECT ESTIMATE',
  formSubheading: 'Share whether you need a new build, speed cleanup, or WooCommerce store.',
};

export default function WordPressDevelopmentPage() {
  return <ServiceLandingTemplate config={config} />;
}
