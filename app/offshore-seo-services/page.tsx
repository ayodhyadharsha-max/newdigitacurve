import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Offshore SEO Services India | Technical & White-Label SEO',
  description:
    'Reliable offshore SEO services from India for US, UK, Canada, UAE, and Australia brands and partner agencies. Technical SEO, Next.js speed, and clean schema.',
  path: '/offshore-seo-services',
});

const config: ServiceLandingConfig = {
  slug: '/offshore-seo-services',
  badge: 'OFFSHORE & WHITE-LABEL SEO · US · UK · CA · AU · UAE',
  h1Prefix: 'OFFSHORE SEO',
  h1Highlight: 'SERVICES INDIA.',
  intro:
    'Partner with an engineering-first Indian SEO team that speaks clean English, understands Core Web Vitals, writes white-hat content, and delivers reliable offshore SEO & web execution for global businesses and agencies.',
  directAnswer:
    'Digitacurve delivers white-hat offshore SEO services from India for US, UK, Canada, Australia, and UAE companies and partner agencies—handling code-level Next.js, WordPress, and Shopify technical fixes, clean US/UK English AEO/GEO content, Schema.org markup, and unbranded white-label reporting without spam backlinks.',
  comparisonTable: {
    title: 'Low-Cost Link Farms vs Engineering-Led Offshore SEO',
    headers: ['Offshore Factor', 'Generic Link Vendor', 'Digitacurve Technical Offshore SEO'],
    rows: [
      ['Technical Implementation', 'PDF checklist only—your devs fix it', 'Direct GitHub/CMS fixes for canonicals, schema & CWV'],
      ['Content & Links', 'Spam directory backlinks & AI fluff', 'Clean US/UK English guides & structured comparison assets'],
      ['Agency White-Label', 'Opaque reporting', 'NDA-protected unbranded deliverables synced to your timezone'],
    ],
  },
  primaryCtaText: 'BOOK OFFSHORE SEO CONSULTATION',
  waMessage: 'Hi Rishabh, I want to discuss Offshore SEO Services for my international business/agency.',
  serviceName: 'Offshore SEO Services',
  serviceType: 'International Technical SEO, Content SEO & White-Label Execution',
  areaServed: ['United States', 'United Kingdom', 'Canada', 'Australia', 'United Arab Emirates', 'India'],
  sectionLabel: 'INTERNATIONAL & AGENCY SUPPORT',
  sectionHeading: 'TRANSPARENT OFFSHORE SEO WITHOUT SPAM BACKLINK RISKS',
  highlights: [
    {
      title: 'Technical SEO & Code-Level Fixes',
      desc: 'Direct implementation in Next.js, React, WordPress, or Shopify—fixing canonicals, sitemaps, crawl errors, and LCP/INP directly.',
    },
    {
      title: 'White-Label Partner Execution',
      desc: 'Seamless backend SEO audits, on-page optimization, and unbranded reports built for US, UK, CA, and AU marketing agencies.',
    },
    {
      title: 'Local & Multi-Location SEO (GBP)',
      desc: 'Structured city/service landing pages, Schema.org LocalBusiness markup, and citation cleanup for international service businesses.',
    },
    {
      title: 'Clean US/UK English Content',
      desc: 'Human-edited commercial service pages and comparison guides structured for Search and AI Overviews without generic fluff.',
    },
    {
      title: 'Time-Zone Aligned Communication',
      desc: 'Clear async Slack/WhatsApp updates plus scheduled overlap calls tailored to UK, UAE, US EST, and Australian business hours.',
    },
    {
      title: 'Direct Accountability with Founder RJ',
      desc: 'No outsourced call-center layers. You coordinate directly with our Noida core engineering & SEO leadership.',
    },
  ],
  processSteps: [
    { step: '01', title: 'Technical & GSC Audit', desc: 'Audit international rankings, canonical structure, Core Web Vitals, and competitor gaps.' },
    { step: '02', title: 'Roadmap & Deliverable Scope', desc: 'Lock clear monthly hours/deliverables across technical fixes, pages, and schema.' },
    { step: '03', title: 'Direct Implementation', desc: 'Ship approved on-page, code, speed, and internal-linking updates every sprint.' },
    { step: '04', title: 'Monthly Outcome Reporting', desc: 'Track indexed pages, non-branded clicks, conversions, and Search Console growth.' },
  ],
  faqs: [
    {
      question: 'Why hire Digitacurve for offshore SEO services instead of a generic outsourcing vendor?',
      answer:
        'Most low-cost offshore vendors sell automated directory backlinks that hurt domains. Digitacurve combines senior Next.js/WordPress engineering with clean white-hat technical SEO, structured schema, and transparent deliverables.',
    },
    {
      question: 'Do you offer white-label SEO partnerships for US, UK, Canadian, or Australian agencies?',
      answer:
        'Yes. We can work under NDA as your behind-the-scenes technical SEO, speed optimization, and web development partner with clean unbranded documentation.',
    },
    {
      question: 'Which CMS platforms can your offshore SEO team implement fixes on directly?',
      answer:
        'Our developers work directly inside Next.js, React, WordPress, WooCommerce, Shopify, Webflow, and custom repositories via GitHub.',
    },
  ],
  relatedLinks: [
    { label: 'SEO Company India', href: '/seo-services' },
    { label: 'Website Development Company India', href: '/web-development' },
    { label: 'WordPress Development Company', href: '/wordpress-development' },
    { label: 'Shopify Website Development', href: '/shopify-development' },
  ],
  formDefaultService: 'SEO & Google Maps Ranking',
  formHeading: 'DISCUSS OFFSHORE SEO PARTNERSHIP',
  formSubheading: 'Share your website or agency volume requirements for a tailored offshore retainer.',
};

export default function OffshoreSeoServicesPage() {
  return <ServiceLandingTemplate config={config} />;
}
