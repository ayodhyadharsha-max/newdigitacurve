import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Digital Marketing Agency in Ayodhya | SEO & Web Design',
  description:
    'Digital marketing agency in Ayodhya helping hotels, real estate builders, hospitals, and local brands scale via Google Maps 3-Pack SEO, Ads, and fast websites.',
  path: '/ayodhya',
});

const config: ServiceLandingConfig = {
  slug: '/ayodhya',
  badge: 'UTTAR PRADESH GROWTH HUB · AYODHYA',
  h1Prefix: 'DIGITAL MARKETING AGENCY',
  h1Highlight: 'IN AYODHYA.',
  intro:
    'Helping Ayodhya’s rapidly growing hotels, homestays, real estate developers, hospitals, coaching institutes, and local businesses capture high-intent visitors through Google Maps 3-Pack SEO, Google Ads, and fast websites.',
  directAnswer:
    'Digitacurve helps Ayodhya hotels, homestays, real estate projects, clinics, and local showrooms generate direct customer calls and bookings using Google Business Profile SEO, bilingual search and Meta ads, and mobile-first Next.js websites starting at ₹24,999.',
  comparisonTable: {
    title: 'Ayodhya Growth & Digital Package Comparison',
    headers: ['Ayodhya Business Category', 'Primary Growth Channel', 'Typical Deliverable', 'Starting Package'],
    rows: [
      ['Hotels, Homestays & Guest Houses', 'Google Maps 3-Pack + Hotel Search Ads', 'Direct booking site & WhatsApp desk', '₹24,999 Build'],
      ['Real Estate & Plot Developers', 'Outstation Search + Meta Lead Funnels', 'Project microsite & budget filter form', '₹49,999 Scaler'],
      ['Clinics, Diagnostics & Coaching', 'Local Maps SEO + Radius Ads', 'Appointment portal & call tracking', '₹24,999 Build'],
    ],
  },
  primaryCtaText: 'GET AYODHYA GROWTH PLAN',
  waMessage: 'Hi Rishabh, I am looking for digital marketing, SEO, or website development in Ayodhya.',
  serviceName: 'Digital Marketing Agency Ayodhya',
  serviceType: 'Local SEO, Google Ads, Website Development & Social Media in Ayodhya',
  areaServed: ['Ayodhya', 'Faizabad', 'Uttar Pradesh', 'India'],
  sectionLabel: 'AYODHYA BUSINESS SOLUTIONS',
  sectionHeading: 'CAPTURE PILGRIM, LOCAL & INVESTOR DEMAND IN AYODHYA',
  highlights: [
    {
      title: 'Hotel & Homestay Direct Bookings',
      desc: 'Fast booking-ready websites, Google Hotel/Maps optimization, and search ads so travelers book directly without high OTA commissions.',
    },
    {
      title: 'Ayodhya Real Estate & Plot Lead Funnels',
      desc: 'Targeted Google & Meta Ads filtering serious homebuyers and NRI/outstation investors looking for residential and commercial plots.',
    },
    {
      title: 'Google Business Profile & Maps SEO',
      desc: 'Rank accurately across high-intent local searches in Ayodhya Dham & Faizabad with proper categories, reviews workflow, and local schema.',
    },
    {
      title: 'Clinics, Hospitals & Coaching Centers',
      desc: 'WhatsApp appointment funnels, local search visibility, and bilingual Hindi/English ad creatives built for local trust.',
    },
    {
      title: 'Fast Mobile-First Websites (From ₹24,999)',
      desc: 'Custom Next.js and WordPress sites engineered to load under 1 second even on busy tourist mobile networks.',
    },
    {
      title: 'Direct Founder Support in UP Corridor',
      desc: 'Work directly with Founder Rishabh Jaiswal and our Uttar Pradesh / Noida digital team with clear pricing and zero middlemen.',
    },
  ],
  processSteps: [
    { step: '01', title: 'Local Market & Competitor Check', desc: 'Audit how customers search for your business in Ayodhya and nearby UP cities.' },
    { step: '02', title: 'Website & Google Maps Upgrade', desc: 'Fix your Google Business Profile, mobile website speed, and WhatsApp CTA.' },
    { step: '03', title: 'Targeted Search & Meta Campaigns', desc: 'Launch geo-fenced ads targeting local residents and incoming visitors/investors.' },
    { step: '04', title: 'Call & Booking Tracking', desc: 'Measure real phone calls, WhatsApp inquiries, and bookings every week.' },
  ],
  faqs: [
    {
      question: 'Which businesses in Ayodhya benefit most from digital marketing and SEO?',
      answer:
        'Hotels, guest houses, tour operators, real estate developers, hospitals/clinics, restaurants, coaching institutes, and local showrooms benefit fastest because search and map volume in Ayodhya has surged.',
    },
    {
      question: 'Can you run campaigns targeting outside investors (Delhi, Lucknow, Mumbai) looking at Ayodhya?',
      answer:
        'Yes. Especially for real estate and hospitality, we configure geo-targeted Google Search and Meta campaigns reaching buyers across Lucknow, Delhi NCR, and pan-India.',
    },
    {
      question: 'What is the starting budget for a website or local SEO in Ayodhya?',
      answer:
        'Fixed website builds with local SEO setup start at ₹24,999, and full growth plans combining website, Google/Meta Ads, and CRM routing start at ₹49,999.',
    },
  ],
  relatedLinks: [
    { label: 'Digital Marketing Agency Lucknow', href: '/lucknow' },
    { label: 'Travel Agency Digital Marketing', href: '/solutions/travel-tourism' },
    { label: 'Real Estate Lead Generation', href: '/solutions/real-estate' },
    { label: 'Transparent Pricing (₹24,999+)', href: '/pricing' },
  ],
  formDefaultService: 'SEO & Google Maps Ranking',
  formHeading: 'GROW YOUR BUSINESS IN AYODHYA',
  formSubheading: 'Share your Ayodhya business details to receive a custom local SEO, website, or ad plan.',
};

export default function AyodhyaAgencyPage() {
  return <ServiceLandingTemplate config={config} />;
}
