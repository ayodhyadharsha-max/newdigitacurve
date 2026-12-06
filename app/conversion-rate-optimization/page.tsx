import type { Metadata } from 'next';
import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';

export const metadata: Metadata = {
  title: 'Conversion Rate Optimization (CRO) & Landing Page Agency India',
  description:
    'Data-driven Conversion Rate Optimization (CRO) and landing page optimization services in India. Turn existing website & ad clicks into more qualified inquiries and lower CPL.',
  alternates: {
    canonical: 'https://www.digitacurve.com/conversion-rate-optimization',
  },
};

const config: ServiceLandingConfig = {
  slug: '/conversion-rate-optimization',
  badge: 'CRO · LANDING PAGE OPTIMIZATION · ATTRIBUTION & FUNNEL AUDIT',
  h1Prefix: 'CONVERSION RATE',
  h1Highlight: 'OPTIMIZATION (CRO).',
  intro:
    'Before increasing your ad budget, plug the conversion leaks costing you leads every day. Digitacurve audits mobile UX, form friction, speed, and attribution to lift qualified inquiry rates from existing traffic.',
  directAnswer:
    'Conversion Rate Optimization (CRO) and landing page optimization from Digitacurve turn existing paid and organic website clicks into verified leads without increasing ad budgets. We combine sub-second Next.js page engineering, above-the-fold clarity, multi-channel attribution tracking, form friction removal, and instant WhatsApp sales routing across India.',
  primaryCtaText: 'REQUEST FREE CRO FUNNEL AUDIT',
  waMessage: 'Hi Rishabh, I want to improve our landing page conversion rate and stop wasting ad clicks.',
  serviceName: 'Conversion Rate Optimization (CRO) & Landing Page Optimization',
  serviceType: 'CRO Audits, High-Converting Landing Pages & Analytics Attribution',
  areaServed: ['India', 'Noida', 'Gurugram', 'Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune'],
  sectionLabel: 'CRO & ATTRIBUTION CAPABILITIES',
  sectionHeading: 'GET MORE LEADS FROM THE TRAFFIC YOU ALREADY PAY FOR',
  highlights: [
    {
      title: 'Above-the-Fold Value Clarity',
      desc: 'Rewrite confusing headlines and cluttered hero sections so buyers grasp what you sell and what to do in under 3 seconds.',
    },
    {
      title: 'Smart Form Friction Balancing',
      desc: 'Eliminate mobile autofill bugs, overly strict regex traps, and confusing multi-step dropoffs while keeping spam filters tight.',
    },
    {
      title: 'Sub-Second Speed Optimization',
      desc: 'Cut heavy render-blocking scripts and images because every extra second of mobile load time slashes paid ad conversions.',
    },
    {
      title: 'GA4, GTM & Attribution Models',
      desc: 'Track form starts, validated submissions, WhatsApp clicks, and traffic sources cleanly—never firing false conversion events.',
    },
    {
      title: 'WhatsApp & Call Fast-Track UX',
      desc: 'Automated post-submit handoffs with pre-filled inquiry summaries so your sales team catches prospects instantly.',
    },
    {
      title: 'Trust & Pricing Hierarchy',
      desc: 'Remove contradictory price pills, broken links, and exit leaks that distract ad clicks away from completing the inquiry.',
    },
  ],
  comparisonTable: {
    title: 'Leaky Funnel vs Digitacurve CRO-Engineered Funnel',
    headers: ['Funnel Stage', 'Common Conversion Killer', 'Digitacurve CRO Solution'],
    rows: [
      ['Hero Viewport', 'Vague slogans and buried CTA on mobile', 'Outcome-driven headline + visible CTA & form above the fold'],
      ['Mobile Form UX', 'Autofill broken by strict HTML pattern/maxlength', 'Flexible normalization (+91/0/Intl) + polite inline validation'],
      ['Page Speed', '3–5s WordPress page builders on 4G mobile', 'Sub-second static/edge Next.js landing pages'],
      ['Measurement', 'Raw button clicks counted as conversions', 'Server-verified submission events pushed cleanly to GTM/GA4'],
    ],
  },
  processSteps: [
    { step: '01', title: 'Heuristic & UX Leak Audit', desc: 'Inspect mobile viewports, forms, error states, broken links, and speed bottlenecks.' },
    { step: '02', title: 'Tracking & Funnel Instrumentation', desc: 'Separate CTA clicks from verified lead events inside Google Tag Manager and GA4.' },
    { step: '03', title: 'High-Velocity Page Redesign', desc: 'Deploy clean Next.js landing layouts with clear offers and zero exit-link distractions.' },
    { step: '04', title: 'Post-Launch Conversion QA', desc: 'Test real mobile autofill, edge browsers, and WhatsApp routing end to end.' },
  ],
  faqs: [
    {
      question: 'When should a business invest in CRO before scaling Google or Meta Ads?',
      answer:
        'If you are getting clicks and impressions but very few inquiries—or mostly low-quality inquiries—fixing landing page speed, messaging clarity, and form friction immediately lowers your effective Cost Per Lead.',
    },
    {
      question: 'Do you rebuild slow landing pages or edit our existing WordPress/Shopify site?',
      answer:
        'Both. We can optimize forms and layout inside your existing CMS or deploy dedicated sub-second Next.js landing pages alongside your main website.',
    },
    {
      question: 'How do you track whether CRO changes actually improved lead quality?',
      answer:
        'We separate simple link clicks from confirmed server-verified form submissions and source tags (Google Ads vs SEO vs Meta) so you can compare qualified lead volume directly.',
    },
  ],
  relatedLinks: [
    { label: 'Performance Marketing Funnel', href: '/performance-marketing' },
    { label: 'Lead Generation Agency India', href: '/lead-generation' },
    { label: 'Ecommerce Performance Marketing', href: '/ecommerce-performance-marketing' },
    { label: 'B2B Content & Attribution Playbook', href: '/blog/b2b-content-marketing-cro-attribution-playbook-india' },
  ],
  formDefaultService: 'Full Growth Retainer',
  formHeading: 'REQUEST A CONVERSION & FUNNEL AUDIT',
  formSubheading: 'Share your current landing page URL to receive a practical list of CRO fixes.',
};

export default function ConversionRateOptimizationPage() {
  return <ServiceLandingTemplate config={config} />;
}
