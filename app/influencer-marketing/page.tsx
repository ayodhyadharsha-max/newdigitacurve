import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Influencer Marketing & Creator Collaboration Agency India',
  description:
    'ROI-focused influencer marketing and brand collaboration agency in India connecting D2C, real estate, and consumer brands with vetted Instagram & YouTube creators.',
  path: '/influencer-marketing',
  keywords: [
    'Influencer Marketing Agency India',
    'Creator Brand Collaboration India',
    'Best Influencer Marketing Agencies',
    'Instagram Reels Creator Marketing',
    'Micro Influencer Campaign Management',
    'UGC Creator Agency India',
  ],
});

const config: ServiceLandingConfig = {
  slug: '/influencer-marketing',
  badge: 'CREATOR PARTNERSHIPS · UGC REELS · ATTRIBUTION',
  h1Prefix: 'INFLUENCER MARKETING',
  h1Highlight: '& CREATOR AGENCY.',
  intro:
    'Move past vanity likes and bot-inflated follower counts. Digitacurve pairs Indian and global consumer brands with vetted micro, macro, and niche YouTube & Instagram creators backed by usage rights, Reels scripting, and paid amplification.',
  directAnswer:
    'Digitacurve manages end-to-end influencer marketing and creator brand collaborations in India—covering audience quality vetting, Reels and YouTube Shorts scripting, creator contracts with paid whitelisting rights, UTM/promo attribution, and Meta CAPI amplification starting from structured 10-creator pilot pods.',
  primaryCtaText: 'REQUEST CREATOR CAMPAIGN PLAN',
  waMessage: 'Hi Rishabh, I am looking for creators and influencer marketing brand collaborations for my business.',
  serviceName: 'Influencer Marketing Agency India',
  serviceType: 'Influencer Marketing, Creator Sourcing, Brand Collaborations & UGC Whitelisting',
  areaServed: ['India', 'Delhi NCR', 'Mumbai', 'Bengaluru', 'Ahmedabad', 'Pune', 'Dubai'],
  sectionLabel: 'CREATOR CAMPAIGN SYSTEM',
  sectionHeading: 'VETTED CREATORS TIED TO REAL CONVERSIONS',
  highlights: [
    {
      title: 'Audience Authenticity & Engagement Vetting',
      desc: 'Filter out engagement pods and fake followers—shortlisting creators based on real city demographics, comment intent, and past product reach.',
    },
    {
      title: 'Brand Collaboration Contracts & Usage Rights',
      desc: 'Clear creator agreements covering deliverable timelines, revision rounds, raw footage delivery, and paid ad whitelisting permissions.',
    },
    {
      title: 'High-Retention Reels & YouTube Integrations',
      desc: 'Hook-tested script briefs for Instagram Reels, YouTube Shorts, and long-form product reviews built to trigger buyer curiosity rather than scripted reads.',
    },
    {
      title: 'Paid Ad Amplification (Whitelisting / Spark)',
      desc: 'Promote top-performing organic creator videos inside targeted Meta Ads & Google Demand Gen campaigns to lower CPA.',
    },
    {
      title: 'UTM, Promo Code & WhatsApp Attribution',
      desc: 'Track clicks, cart adds, and inbound WhatsApp enquiries per creator cohort instead of relying on screenshot vanity metrics.',
    },
    {
      title: 'Direct Strategy Oversight',
      desc: 'Coordinate directly with Digitacurve campaign strategists across D2C, beauty, fashion, food/hospitality, tech, and regional city launches.',
    },
  ],
  comparisonTable: {
    title: 'Vanity PR Influencer Blast vs Digitacurve Creator Performance Model',
    headers: ['Campaign Layer', 'Typical Vanity Agency', 'Digitacurve Creator Engine'],
    rows: [
      ['Creator Selection', 'Chosen by follower count only', 'Filtered by audience geography, comments & niche buyer fit'],
      ['Content Usage Rights', 'Single organic post only', 'Organic Reel + raw UGC files + paid ad whitelisting rights'],
      ['Measurement', 'Likes & impressions screenshot', 'UTM tracking, promo attribution & paid ROAS testing'],
    ],
  },
  processSteps: [
    { step: '01', title: 'Brand Brief & Niche Mapping', desc: 'Define target buyer persona, city/language focus, product hooks, and budget tier.' },
    { step: '02', title: 'Shortlist & Authenticity Audit', desc: 'Share curated micro/macro creator profiles with audience checks for your approval.' },
    { step: '03', title: 'Scripting, Shoot & Go-Live', desc: 'Manage creator coordination, briefing, content review, and timed publishing.' },
    { step: '04', title: 'Reporting & Ad Scaling', desc: 'Measure per-creator referral performance and amplify winners through Meta Ads.' },
  ],
  faqs: [
    {
      question: 'How do brands start with creator collaborations without risking a large budget?',
      answer:
        'Start with a focused 8–10 micro-creator pilot pod across one product hero or regional city, pair each creator with a unique UTM/code, and whitelist only the top 2–3 winning Reels into paid ads.',
    },
    {
      question: 'Do we get rights to reuse influencer videos in our Meta and Instagram Ads?',
      answer:
        'Yes. We structure collaboration terms upfront to include raw video delivery and paid usage/whitelisting rights so winning creator content keeps generating ROI after the organic post.',
    },
    {
      question: 'Can you source regional language creators across Tier-1 and Tier-2 Indian cities?',
      answer:
        'Yes. We match Hindi, English, Gujarati, Marathi, Tamil, Telugu, and regional lifestyle creators across Delhi NCR, Mumbai, Bengaluru, Ahmedabad, Surat, Pune, Jaipur, and Lucknow.',
    },
  ],
  relatedLinks: [
    { label: 'Social Media Marketing Agency', href: '/social-media-marketing' },
    { label: 'Ecommerce & D2C ROAS Agency', href: '/ecommerce-performance-marketing' },
    { label: 'Creator ROI Guide (Blog)', href: '/blog/influencer-marketing-agency-india-brand-collaborations-roi-2026' },
    { label: 'Transparent Pricing', href: '/pricing' },
  ],
  formDefaultService: 'Google Ads & Meta Ads Leads',
  formHeading: 'LAUNCH YOUR CREATOR COLLABORATION CAMPAIGN',
  formSubheading: 'Share your brand category, target cities, and monthly creator budget for a vetted shortlist.',
};

export default function InfluencerMarketingPage() {
  return <ServiceLandingTemplate config={config} />;
}
