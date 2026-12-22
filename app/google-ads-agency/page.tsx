import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Google Ads Management Company & PPC Agency India',
  description:
    'ROI-focused Google Ads management company in India cutting wasted ad spend with exact Search PPC, negative keywords, GTM conversion tracking, and buyer funnels.',
  path: '/google-ads-agency',
});

const config: ServiceLandingConfig = {
  slug: '/google-ads-agency',
  badge: 'CERTIFIED GOOGLE ADS MANAGEMENT SERVICES',
  h1Prefix: 'GOOGLE ADS AGENCY',
  h1Highlight: 'INDIA.',
  intro:
    'Turn high-intent Google searches into qualified sales calls. Digitacurve delivers structured Google Ads management services built around exact-match keywords, conversion tracking, and landing page optimization.',
  directAnswer:
    'Digitacurve is a Google Ads management company in India running exact and phrase-match Search PPC campaigns, weekly negative-keyword pruning, Google Tag Manager (GTM) conversion verification, and sub-second Next.js landing pages to reduce wasted ad clicks and lower Cost Per Lead for Indian and Dubai/global brands.',
  comparisonTable: {
    title: 'Broad Ad Wastage vs Digitacurve Google Search Intent System',
    headers: ['PPC Layer', 'Unfiltered Account Setup', 'Digitacurve Managed Google Ads'],
    rows: [
      ['Keyword Targeting', 'Broad match + Display Network expansion enabled', 'Exact & Phrase match ad groups with Search Partners off'],
      ['Search Terms Hygiene', 'Rarely audited monthly', 'Weekly negative keyword exclusions stopping job/free/spam clicks'],
      ['Landing Destination', 'Slow multi-purpose homepage', 'Intent-matched landing page with budget qualifier & GTM conversion tag'],
    ],
  },
  primaryCtaText: 'REQUEST FREE GOOGLE ADS AUDIT',
  waMessage: 'Hi Rishabh, I want to discuss Google Ads management services for my business.',
  serviceName: 'Google Ads Agency India',
  serviceType: 'Google Ads Management Services & Search PPC',
  areaServed: ['India', 'Noida', 'Delhi NCR', 'Lucknow', 'Ayodhya', 'Mumbai', 'Bengaluru'],
  sectionLabel: 'PPC CAPABILITIES',
  sectionHeading: 'GOOGLE ADS MANAGEMENT BUILT FOR COST PER LEAD CONTROL',
  highlights: [
    {
      title: 'High-Intent Search Campaigns',
      desc: 'Exact and phrase-match keyword campaigns focused on commercial buyer queries rather than broad informational clicks.',
    },
    {
      title: 'Weekly Negative Keyword Scrubbing',
      desc: 'Continuous search-term audits to block job seekers, freebie hunters, and irrelevant locations before budget leaks.',
    },
    {
      title: 'GA4, GTM & Conversion Attribution',
      desc: 'Clean tracking of form submissions, WhatsApp click-throughs, and qualified calls so bidding algorithms optimize for real buyers.',
    },
    {
      title: 'Dedicated Landing Page Alignment',
      desc: 'Fast Next.js landing pages aligned with ad copy to lift Quality Score, reduce CPC, and filter unqualified inquiries.',
    },
    {
      title: 'Performance Max & Remarketing',
      desc: 'Structured remarketing and visual campaigns designed to re-engage high-value prospects who visited pricing or solution pages.',
    },
    {
      title: 'Direct Founder & Strategist Access',
      desc: 'Your Google Ads account stays 100% under your ownership with transparent weekly reviews directly with Rishabh Jaiswal.',
    },
  ],
  processSteps: [
    { step: '01', title: 'Account & Funnel Audit', desc: 'Review historical wasted spend, search term reports, landing page speed, and tracking gaps.' },
    { step: '02', title: 'Keyword & Negative Architecture', desc: 'Build tightly themed ad groups with commercial buyer keywords and upfront negative lists.' },
    { step: '03', title: 'Tracking & Launch', desc: 'Configure Google Tag Manager conversion triggers, WhatsApp routing, and mobile-first landing forms.' },
    { step: '04', title: 'Weekly Bid & CPL Optimization', desc: 'Refine bids, pause underperforming ads, and scale high-converting campaigns based on lead quality.' },
  ],
  faqs: [
    {
      question: 'What is included in your Google Ads management services in India?',
      answer:
        'Our Google Ads management includes keyword research, ad copywriting, negative keyword filtering, GTM conversion setup, landing page conversion recommendations, and transparent weekly reporting.',
    },
    {
      question: 'Do I own my Google Ads account and pay Google directly?',
      answer:
        'Yes. Your Google Ads billing and account ownership remain 100% with your business—we never lock clients into agency-owned ad accounts.',
    },
    {
      question: 'How soon can Google Ads start generating inquiries?',
      answer:
        'Search campaigns typically start receiving impressions and clicks within 24–48 hours of launch, while conversion efficiency improves over the first 2–4 weeks as negative keywords and bids are tuned.',
    },
  ],
  relatedLinks: [
    { label: 'Performance Marketing Funnel', href: '/performance-marketing' },
    { label: 'Lead Generation Agency India', href: '/lead-generation' },
    { label: 'SEO Company India', href: '/seo-services' },
    { label: 'Real Estate Lead Generation', href: '/solutions/real-estate' },
  ],
  formDefaultService: 'Google Ads & Meta Ads Leads',
  formHeading: 'GET YOUR GOOGLE ADS ACCOUNT AUDIT',
  formSubheading: 'Share your website and monthly ad goals to receive a tailored Google PPC strategy.',
};

export default function GoogleAdsAgencyPage() {
  return <ServiceLandingTemplate config={config} />;
}
