import ServiceLandingTemplate, { ServiceLandingConfig } from '@/components/ServiceLandingTemplate';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Social Media Marketing Agency India | Reels & Meta Ads',
  description:
    'ROI-driven social media marketing agency in India offering Instagram Reels strategy, Facebook & Instagram Ads, content production, and WhatsApp DM funnels.',
  path: '/social-media-marketing',
});

const config: ServiceLandingConfig = {
  slug: '/social-media-marketing',
  badge: 'INSTAGRAM REELS · META ADS · SOCIAL MEDIA MANAGEMENT',
  h1Prefix: 'SOCIAL MEDIA MARKETING',
  h1Highlight: 'AGENCY INDIA.',
  intro:
    'Move beyond static template posts that get ignored. Digitacurve blends high-retention Reels, brand storytelling, Meta Ads amplification, and automated DM/WhatsApp lead capture for Indian businesses.',
  directAnswer:
    'Digitacurve runs conversion-focused social media marketing across India and UAE—uniting hook-tested Instagram Reels and YouTube Shorts, targeted Meta Ads audience testing, creator whitelisting, and WhatsApp/DM lead capture designed to lower acquisition cost rather than chase empty reach.',
  comparisonTable: {
    title: 'Static Calendar Posting vs Performance Social Growth',
    headers: ['Social Layer', 'Static Template Agency', 'Digitacurve Social + Paid Funnel'],
    rows: [
      ['Creative Format', 'Generic Canva posts with zero hooks', 'Short-form Reels & UGC ads scripted around buyer pain points'],
      ['Paid Amplification', 'Random "Boost Post" clicks', 'Structured Meta Ads sets with CAPI & retargeting funnels'],
      ['Lead Capture', 'Untracked inbox comments', 'Automated DM + WhatsApp routing & UTM conversion tracking'],
    ],
  },
  primaryCtaText: 'REQUEST SOCIAL GROWTH AUDIT',
  waMessage: 'Hi Rishabh, I want to discuss social media marketing and Instagram growth for my business.',
  serviceName: 'Social Media Marketing Agency India',
  serviceType: 'Social Media Management, Instagram Marketing & Meta Ads',
  areaServed: ['India', 'Noida', 'Delhi NCR', 'Lucknow', 'Ayodhya', 'Ahmedabad', 'Pune', 'Jaipur'],
  sectionLabel: 'SOCIAL CAPABILITIES',
  sectionHeading: 'CONTENT + PAID AMPLIFICATION THAT DRIVES REAL INQUIRIES',
  highlights: [
    {
      title: 'Instagram Reels & Short Video Strategy',
      desc: 'Hook-driven scripts, dynamic editing, and educational/product reels engineered for organic reach and shares.',
    },
    {
      title: 'Meta Ads (Instagram & Facebook)',
      desc: 'Targeted awareness, retargeting, and lead-generation ad campaigns paired with Meta Conversions API tracking.',
    },
    {
      title: 'Profile & Bio Conversion Optimization',
      desc: 'Turn profile visitors into WhatsApp inquiries and website clicks with structured highlights, pinned reels, and clear offers.',
    },
    {
      title: 'Creator & Influencer Collaborations',
      desc: 'Identify niche regional creators and turn high-performing creator UGC into paid Meta ad creatives.',
    },
    {
      title: 'LinkedIn & B2B Brand Positioning',
      desc: 'Executive founder content, case breakdowns, and service credibility assets for B2B decision makers.',
    },
    {
      title: 'DM & WhatsApp Lead Capture',
      desc: 'Connect Instagram ad clicks and story CTAs directly into structured WhatsApp conversations.',
    },
  ],
  processSteps: [
    { step: '01', title: 'Account & Competitor Audit', desc: 'Review your profile positioning, content gaps, and local buyer hooks.' },
    { step: '02', title: 'Monthly Content & Hook Plan', desc: 'Map out reel hooks, carousel scripts, and promotional offers aligned with sales.' },
    { step: '03', title: 'Production & Meta Ad Boost', desc: 'Design, edit, schedule, and amplify winning creatives with targeted Meta Ads.' },
    { step: '04', title: 'Inquiry & Reach Reporting', desc: 'Track saves, shares, profile visits, ad clicks, and real WhatsApp/form enquiries.' },
  ],
  faqs: [
    {
      question: 'Do you handle both organic social media management and paid Meta Ads?',
      answer:
        'Yes. Organic content builds brand trust and lowers retargeting costs, while targeted Meta Ads accelerate qualified leads and D2C sales.',
    },
    {
      question: 'Can you help businesses that do not have an in-house video team?',
      answer:
        'Yes. We provide simple shooting guidelines and scripts so founders or staff can record short clips on a phone, and our team handles editing, hooks, captions, and posting.',
    },
    {
      question: 'Which platforms do you manage?',
      answer:
        'We focus primarily on Instagram, Facebook, YouTube Shorts, and LinkedIn depending on whether your audience is B2C or B2B.',
    },
  ],
  relatedLinks: [
    { label: 'Lead Generation Agency India', href: '/lead-generation' },
    { label: 'Google Ads Agency India', href: '/google-ads-agency' },
    { label: 'Shopify Website Development', href: '/shopify-development' },
    { label: 'Digital Marketing Agency India', href: '/digital-marketing' },
  ],
  formDefaultService: 'Full Growth Retainer',
  formHeading: 'SCALE YOUR SOCIAL MEDIA & META ADS',
  formSubheading: 'Share your Instagram handle or brand details for a custom content + ads roadmap.',
};

export default function SocialMediaMarketingPage() {
  return <ServiceLandingTemplate config={config} />;
}
