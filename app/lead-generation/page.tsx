import type { Metadata } from 'next';
import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';

export const metadata: Metadata = {
  title: 'Lead Generation Agency India | B2B, Real Estate & High-Intent Funnels',
  description:
    'Accountable lead generation agency in India combining high-converting landing pages, Google & Meta Ads, form qualification filters, and instant WhatsApp routing.',
  alternates: {
    canonical: 'https://www.digitacurve.com/lead-generation',
  },
};

const config: ServiceLandingConfig = {
  slug: '/lead-generation',
  badge: 'QUALIFIED LEADS · CRO LANDING PAGES · WHATSAPP CRM ROUTING',
  h1Prefix: 'LEAD GENERATION',
  h1Highlight: 'AGENCY INDIA.',
  intro:
    'Stop burning ad budget on junk inquiries. Digitacurve builds complete lead generation systems combining exact-match Google Search, targeted Meta funnels, smart qualification forms, and instant WhatsApp sales routing.',
  primaryCtaText: 'GET LEAD GENERATION PLAN',
  waMessage: 'Hi Rishabh, I want to build a qualified lead generation system for my business.',
  serviceName: 'Lead Generation Agency India',
  serviceType: 'High-Intent B2B, Real Estate & Local Business Lead Generation',
  areaServed: ['India', 'Noida', 'Delhi NCR', 'Lucknow', 'Ayodhya', 'Mumbai', 'Pune', 'Ahmedabad'],
  sectionLabel: 'FUNNEL ARCHITECTURE',
  sectionHeading: 'SYSTEMS BUILT FOR BUYER INTENT, NOT JUNK CLICKS',
  highlights: [
    {
      title: 'Smart Lead Qualification Forms',
      desc: 'Filter out spam and window shoppers using role, city, budget, and honeypot checks before routing to your sales desk.',
    },
    {
      title: 'Instant WhatsApp Lead Routing',
      desc: 'Connect verified inquiries straight to your sales team WhatsApp within seconds while buyer intent is highest.',
    },
    {
      title: 'Google Search + Meta Multi-Channel',
      desc: 'Capture active demand on Google Search and build high-intent retargeting pipelines across Instagram and Facebook.',
    },
    {
      title: 'Sub-Second Next.js Landing Pages',
      desc: 'Fast, persuasive offer pages engineered to convert mobile clicks higher than slow multi-purpose homepages.',
    },
    {
      title: 'Industry-Specific Funnel Playbooks',
      desc: 'Tailored acquisition setups for Real Estate builders, Clinics, Travel agencies, B2B manufacturers, and Solar EPCs.',
    },
    {
      title: 'Lead Quality Feedback Loops',
      desc: 'We track qualified vs junk lead ratios weekly and optimize ad targeting around actual booked meetings and sales.',
    },
  ],
  processSteps: [
    { step: '01', title: 'Buyer & Offer Mapping', desc: 'Define your ideal ticket size, target geographies, and qualifying questions.' },
    { step: '02', title: 'Landing Page & Form Build', desc: 'Launch a focused conversion page with spam filtering and WhatsApp fast-track.' },
    { step: '03', title: 'Targeted Ad Deployment', desc: 'Launch tightly controlled Google Search and Meta lead campaigns with GTM tracking.' },
    { step: '04', title: 'Lead Quality Optimization', desc: 'Prune low-intent terms and creatives weekly to lower Cost Per Qualified Lead.' },
  ],
  faqs: [
    {
      question: 'How do you reduce fake or low-quality inquiries?',
      answer:
        'We combine high-intent search keywords, strict negative keyword exclusions, clear pricing/eligibility messaging on the landing page, honeypot bot filters, and qualifying form questions.',
    },
    {
      question: 'Which industries work best with Digitacurve lead generation systems?',
      answer:
        'High-ticket local and pan-India services including Real Estate developers/brokers, Healthcare clinics, B2B industrial suppliers, Travel agencies, Solar EPCs, and Coaching/EdTech institutes.',
    },
    {
      question: 'Can you integrate leads directly into our CRM or WhatsApp?',
      answer:
        'Yes. We configure instant email alerts, webhook/CRM sync, and automatic WhatsApp handoff so your sales team responds within minutes.',
    },
  ],
  relatedLinks: [
    { label: 'Real Estate Lead Generation', href: '/solutions/real-estate' },
    { label: 'Google Ads Agency India', href: '/google-ads-agency' },
    { label: 'Performance Marketing Funnel', href: '/performance-marketing' },
    { label: 'Digital Marketing Agency India', href: '/digital-marketing' },
  ],
  formDefaultService: 'Google Ads & Meta Ads Leads',
  formHeading: 'REQUEST YOUR LEAD GENERATION BLUEPRINT',
  formSubheading: 'Tell us your target city, service, and monthly capacity to receive a custom plan.',
};

export default function LeadGenerationPage() {
  return <ServiceLandingTemplate config={config} />;
}
