import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'SEO Company India | Technical & Small Business SEO',
  description:
    'Trusted SEO company in India providing technical SEO, Google Business Profile optimization, and practical SEO services for small businesses seeking real enquiries.',
  path: '/seo-services',
});

const config: ServiceLandingConfig = {
  slug: '/seo-services',
  badge: 'TECHNICAL SEO · LOCAL SEO · SMALL BUSINESS GROWTH',
  h1Prefix: 'SEO COMPANY',
  h1Highlight: 'INDIA.',
  intro:
    'Practical, transparent SEO services for small businesses and growing brands across India. We fix technical bottlenecks, structure commercial service pages, and strengthen local search visibility without spammy backlink shortcuts.',
  directAnswer:
    'Digitacurve provides white-hat technical SEO, small-business local SEO (Google Business Profile 3-Pack), Schema.org entity engineering, and Answer/Generative Engine Optimization (AEO/GEO) across India. Every sprint fixes crawlability, Core Web Vitals, and 1-to-1 commercial page intent without toxic link schemes.',
  comparisonTable: {
    title: 'Spam Backlink Packages vs Digitacurve White-Hat SEO Engineering',
    headers: ['SEO Signal', 'Cheap Automated Packages', 'Digitacurve Technical & Local SEO'],
    rows: [
      ['Technical Foundation', 'Ignored canonicals, duplicate H1s & slow mobile CWV', 'Clean SSR HTML, valid canonicals, XML sitemap & fast LCP'],
      ['Search & AI Readiness', 'Thin keyword-stuffed pages', '45–60 word AEO direct answers, tables & Schema.org JSON-LD'],
      ['Local & Commercial Links', 'Directory/PBN link blasts', 'Verified GBP categories, city hubs & descriptive internal anchors'],
    ],
  },
  primaryCtaText: 'REQUEST FREE WEBSITE SEO AUDIT',
  waMessage: 'Hi Rishabh, I want to discuss SEO services for my business website.',
  serviceName: 'SEO Company India',
  serviceType: 'SEO Services for Small Business, Technical SEO & Local SEO',
  areaServed: ['India', 'Noida', 'Delhi NCR', 'Ayodhya', 'Lucknow', 'Pune', 'Jaipur'],
  sectionLabel: 'SEO CAPABILITIES',
  sectionHeading: 'CLEAN WHITE-HAT SEO DESIGNED FOR QUALIFIED ORGANIC ENQUIRIES',
  highlights: [
    {
      title: 'SEO Services for Small Business',
      desc: 'Right-sized monthly SEO sprints prioritizing your highest-margin local and commercial buyer keywords first.',
    },
    {
      title: 'Technical SEO & Core Web Vitals',
      desc: 'Resolve canonical conflicts, duplicate URLs, broken redirects, sitemap hygiene, and mobile speed issues that block indexing.',
    },
    {
      title: 'Google Business Profile & Maps SEO',
      desc: 'Optimize categories, local citations, NAP consistency, and service areas to improve visibility in city-level Map packs.',
    },
    {
      title: 'Service Page & Content Architecture',
      desc: 'Dedicated, clear landing pages mapped 1-to-1 with real search intent—eliminating keyword cannibalization.',
    },
    {
      title: 'Schema.org & AI Search Readiness (GEO)',
      desc: 'Clean Organization, Service, BreadcrumbList, and FAQPage JSON-LD markup so search and AI answer engines parse your services clearly.',
    },
    {
      title: 'Conversion-Focused Organic Pages',
      desc: 'Every ranking page includes crisp offers, FAQs, WhatsApp triggers, and inline lead forms so organic visitors convert.',
    },
  ],
  processSteps: [
    { step: '01', title: 'Crawl & Search Console Audit', desc: 'Identify indexation blockers, duplicate pages, broken links, and speed bottlenecks.' },
    { step: '02', title: 'Keyword-to-Page Mapping', desc: 'Map commercial buyer keywords to dedicated service and local pages with clear intent.' },
    { step: '03', title: 'On-Page, Schema & Local Fixes', desc: 'Optimize titles, headings, internal links, Google Business Profile, and structured data.' },
    { step: '04', title: 'Content Expansion & Tracking', desc: 'Publish helpful guides, track qualified organic enquiries in GA4/GSC, and iterate monthly.' },
  ],
  faqs: [
    {
      question: 'How long do SEO services for small businesses take to show results?',
      answer:
        'Technical fixes and Google Search Console re-indexing typically take 2–4 weeks, while meaningful ranking momentum and steady organic enquiries usually build over 3 to 6 months depending on niche competition.',
    },
    {
      question: 'Do you guarantee #1 Google rankings in 7 days?',
      answer:
        'No. Ethical SEO never uses guaranteed overnight tricks that risk Google manual penalties. We focus on clean technical foundations, helpful service pages, local authority, and measurable enquiry tracking.',
    },
    {
      question: 'Do you also provide offshore or white-label SEO for international agencies?',
      answer:
        'Yes. You can explore our dedicated Offshore SEO Services page for US, UK, Canada, UAE, and Australian businesses and partner agencies.',
    },
  ],
  relatedLinks: [
    { label: 'Offshore SEO Services', href: '/offshore-seo-services' },
    { label: 'Website Development Company India', href: '/web-development' },
    { label: 'Google Ads Agency India', href: '/google-ads-agency' },
    { label: 'Digital Marketing Agency Ayodhya', href: '/ayodhya' },
  ],
  formDefaultService: 'SEO & Google Maps Ranking',
  formHeading: 'GET YOUR FREE TECHNICAL SEO AUDIT',
  formSubheading: 'Share your domain below to receive a practical list of SEO and conversion fixes.',
};

export default function SeoServicesPage() {
  return <ServiceLandingTemplate config={config} />;
}
