import type { Metadata } from 'next';
import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';

export const metadata: Metadata = {
  title: 'GEO Agency & AEO Services India | AI SEO & ChatGPT Search Optimization',
  description:
    'Digitacurve is an AI SEO, Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO) agency in India helping brands win citations in ChatGPT, Gemini & Perplexity.',
  alternates: {
    canonical: 'https://www.digitacurve.com/geo-aeo-agency',
  },
};

const config: ServiceLandingConfig = {
  slug: '/geo-aeo-agency',
  badge: 'GENERATIVE ENGINE OPTIMIZATION · AEO · AI SEARCH VISIBILITY',
  h1Prefix: 'GEO & AEO',
  h1Highlight: 'AI SEO AGENCY INDIA.',
  intro:
    'Earn structured brand visibility inside ChatGPT Search, Google AI Overviews, Perplexity, and Gemini. Digitacurve pairs traditional technical SEO with entity-graph schema, concise direct answers, and AI-crawler accessibility.',
  directAnswer:
    'Digitacurve is a Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), and AI SEO agency in India helping brands earn visibility across ChatGPT Search, Google AI Overviews, Perplexity, and Gemini through structured Schema.org entity graphs, clean direct answers, technical crawlability, and conversational ad readiness for high-intent buyers.',
  primaryCtaText: 'REQUEST AI SEARCH & GEO AUDIT',
  waMessage: 'Hi Rishabh, I want to discuss GEO, AEO, and AI SEO visibility for my brand.',
  serviceName: 'GEO Agency & AEO Services India',
  serviceType: 'Generative Engine Optimization (GEO), Answer Engine Optimization (AEO) & AI SEO',
  areaServed: ['India', 'Noida', 'Gurugram', 'Delhi NCR', 'United States', 'United Kingdom', 'UAE'],
  sectionLabel: 'AI SEARCH & GEO CAPABILITIES',
  sectionHeading: 'STRUCTURED TO BE CRAWLED, UNDERSTOOD & CITED BY AI SEARCH ENGINES',
  highlights: [
    {
      title: 'Generative Engine Optimization (GEO)',
      desc: 'Restructure service and pillar pages around clear definitions, factual comparisons, and unambiguous brand entity claims preferred by LLMs.',
    },
    {
      title: 'Answer Engine Optimization (AEO)',
      desc: 'Write crisp 45–60 word inverted-pyramid direct answers with SpeakableSpecification and FAQPage markup for voice and AI Overviews.',
    },
    {
      title: 'AI Crawler Access & llms.txt Hygiene',
      desc: 'Clean robots.txt permissions for GPTBot, OAI-SearchBot, PerplexityBot, and Google-Extended alongside structured service summaries.',
    },
    {
      title: 'Entity Knowledge Graph & JSON-LD',
      desc: 'Consistent Organization, Service, AreaServed, and OfferCatalog schemas connecting your brand cleanly to commercial categories.',
    },
    {
      title: 'Conversational & ChatGPT Ads Readiness',
      desc: 'Align high-converting comparison tables, transparent pricing tiers, and direct inquiry flows as conversational AI ad formats expand.',
    },
    {
      title: 'SEO + GEO Unified Foundation',
      desc: 'Never sacrifice traditional Google rankings—every GEO upgrade reinforces Core Web Vitals, clean canonicals, and helpful search UX.',
    },
  ],
  comparisonTable: {
    title: 'Traditional SEO vs GEO & AEO Framework',
    headers: ['Dimension', 'Traditional SEO Only', 'Digitacurve SEO + GEO + AEO'],
    rows: [
      ['Primary Goal', 'Blue-link rankings on Google SERPs', 'Rank on Google SERPs + get cited in AI Overviews, ChatGPT & Perplexity'],
      ['Content Structure', 'Long keyword-focused prose paragraphs', '45–60 word direct answers (.aeo-direct-answer) + scannable tables'],
      ['Technical Schema', 'Basic meta title and description tags', 'Connected Organization, Service, FAQPage & Speakable JSON-LD'],
      ['Bot Crawlability', 'Slow JS rendering or generic robots rules', 'Sub-second SSR/SSG HTML + clean AI search crawler allowances'],
      ['Conversion Path', 'Wait for generic blog click-throughs', 'Direct comparison offers + inline qualification & WhatsApp routing'],
    ],
  },
  processSteps: [
    { step: '01', title: 'AI Visibility & Crawl Audit', desc: 'Check how Search engines and AI bots currently parse your domain, robots.txt, and schema.' },
    { step: '02', title: 'Entity & Schema Engineering', desc: 'Deploy valid Organization, Service, FAQPage, and BreadcrumbList JSON-LD across money pages.' },
    { step: '03', title: 'AEO Pillar Content Formatting', desc: 'Add inverted-pyramid answers, comparison tables, and clear factual pricing scopes.' },
    { step: '04', title: 'Search & Referral Tracking', desc: 'Monitor Google Search Console impressions alongside AI referral traffic in GA4.' },
  ],
  faqs: [
    {
      question: 'What is the difference between SEO, AEO, and GEO?',
      answer:
        'Traditional SEO optimizes pages to rank in Google search listings. Answer Engine Optimization (AEO) formats concise answers for featured snippets and voice assistants, while Generative Engine Optimization (GEO) structures entities, facts, and comparisons so AI platforms like ChatGPT, Perplexity, and Google AI Overviews can accurately cite your brand.',
    },
    {
      question: 'Does Digitacurve guarantee instant #1 ChatGPT citations?',
      answer:
        'No ethical agency can guarantee AI citations or rankings. We implement verifiable technical foundations—clean SSR HTML, explicit AI crawler rules, valid Schema.org graphs, and high-utility comparison content—that maximize eligibility across search and AI engines.',
    },
    {
      question: 'Can you prepare our ad funnel for ChatGPT and conversational AI ads?',
      answer:
        'Yes. We structure transparent offers, landing pages, and conversion tracking so your campaigns are ready for conversational AI discovery and paid search channels.',
    },
  ],
  relatedLinks: [
    { label: 'SEO Company India', href: '/seo-services' },
    { label: 'SEO vs GEO Guide', href: '/blog/seo-vs-geo-aeo-ai-search-guide-2026' },
    { label: 'ChatGPT Ads & AI Marketing Guide', href: '/blog/chatgpt-ads-ai-performance-marketing-india-2026' },
    { label: 'Conversion Rate Optimization (CRO)', href: '/conversion-rate-optimization' },
  ],
  formDefaultService: 'SEO & Google Maps Ranking',
  formHeading: 'REQUEST YOUR AI SEARCH & GEO AUDIT',
  formSubheading: 'Get an actionable review of your schema, AI bot crawlability, and organic funnel.',
};

export default function GeoAeoAgencyPage() {
  return <ServiceLandingTemplate config={config} />;
}
