import Link from 'next/link';
import { ArrowUpRight, TrendingUp, Search, Target, BarChart3, Megaphone, Share2, CheckCircle2, Users, Sparkles, MapPin } from 'lucide-react';
import QuickAuditForm from '@/components/QuickAuditForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Digital Marketing & SEO Agency India | PPC & Lead Gen',
  description:
    'ROI-driven digital marketing agency in Noida and India offering technical SEO, Google Ads PPC, Meta lead generation, and creator marketing across major cities.',
  path: '/digital-marketing',
  keywords: [
    'digital marketing agency india',
    'digital marketing company india',
    'seo agency india',
    'google ads agency india',
    'meta ads agency india',
    'influencer marketing agency india',
    'lead generation agency india',
    'performance marketing agency india',
  ],
});


const digitalMarketingSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.digitacurve.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Digital Marketing & SEO',
          item: 'https://www.digitacurve.com/digital-marketing',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://www.digitacurve.com/digital-marketing#service',
      name: 'Digital Marketing & SEO Agency India',
      serviceType: 'Search Engine Optimization, Google Ads, Meta Ads, Influencer Marketing, Social Media Marketing',
      provider: {
        '@type': 'Organization',
        name: 'Digitacurve',
        url: 'https://www.digitacurve.com',
        logo: 'https://www.digitacurve.com/media/logo-v2.png',
        telephone: '+91-9315822996',
        founder: {
          '@type': 'Person',
          name: 'Rishabh Jaiswal',
        },
      },
      areaServed: [
        { '@type': 'Country', name: 'India', sameAs: 'https://en.wikipedia.org/wiki/India' },
        { '@type': 'City', name: 'Ahmedabad', sameAs: 'https://en.wikipedia.org/wiki/Ahmedabad' },
        { '@type': 'City', name: 'Surat', sameAs: 'https://en.wikipedia.org/wiki/Surat' },
        { '@type': 'City', name: 'Vadodara', sameAs: 'https://en.wikipedia.org/wiki/Vadodara' },
        { '@type': 'City', name: 'Pune', sameAs: 'https://en.wikipedia.org/wiki/Pune' },
        { '@type': 'City', name: 'Jaipur', sameAs: 'https://en.wikipedia.org/wiki/Jaipur' },
        { '@type': 'City', name: 'Indore', sameAs: 'https://en.wikipedia.org/wiki/Indore' },
        { '@type': 'City', name: 'Lucknow', sameAs: 'https://en.wikipedia.org/wiki/Lucknow' },
        { '@type': 'City', name: 'Noida', sameAs: 'https://en.wikipedia.org/wiki/Noida' },
        { '@type': 'AdministrativeArea', name: 'Delhi NCR', sameAs: 'https://en.wikipedia.org/wiki/National_Capital_Region_(India)' },
      ],
      description:
        'Digitacurve is India leading data-driven digital marketing and SEO agency specializing in Google Ads, Meta ads, influencer marketing, local Google Maps 3-pack dominance, and accountable B2B lead generation.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What digital marketing services does Digitacurve deliver in India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Digitacurve delivers 360-degree digital marketing services including Technical SEO audits, local Google Maps 3-Pack optimization, certified Google PPC Search & Performance Max management, Meta (Instagram/Facebook) advertising, influencer marketing campaigns, and conversion rate optimization (CRO).',
          },
        },
        {
          '@type': 'Question',
          name: 'How does Digitacurve filter out junk or unqualified leads from ad campaigns?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Digitacurve employs a strict pre-qualification funnel: disabling low-quality placements like Audience Network, setting minimum budget qualifiers (₹30k+/mo), enforcing 10-digit phone verification, excluding non-business age groups, and implementing server-side Meta Conversions API (CAPI) to optimize ad algorithms for verified buyers.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long does it take to see results from SEO and performance marketing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Performance advertising (Google Ads and Meta Ads) generates qualified inbound inquiries within 48 to 72 hours of campaign launch. Technical SEO and local Google Maps rankings typically show measurable keyword rank improvements and organic traffic gains within 45 to 90 days.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which regional cities does Digitacurve provide SEO and social media marketing for?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We provide specialized regional SEO, influencer marketing, and paid ad management across Ahmedabad, Surat, Vadodara, Pune, Jaipur, Indore, Lucknow, Delhi NCR, Noida, Gurugram, and pan-India with local language ad variants and geotargeted radius bids.',
          },
        },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': 'https://www.digitacurve.com/digital-marketing#webpage',
      url: 'https://www.digitacurve.com/digital-marketing',
      name: 'Digital Marketing & SEO Agency India | PPC & Lead Gen',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
    },
  ],
};

export default function DigitalMarketingPage() {
  const services = [
    {
      icon: Search,
      title: 'Search Engine Optimization (SEO)',
      desc: 'Technical SEO audits, keyword clusters, high-authority editorial backlinks, and local Google Maps 3-Pack optimization to rank #1 across India and targeted regional cities.',
    },
    {
      icon: Target,
      title: 'Google Ads & Certified PPC Management',
      desc: 'High-intent Google Search, Performance Max, and YouTube ad campaigns focused on minimum Cost Per Lead (CPL), strict negative keyword pruning, and high conversion quality.',
    },
    {
      icon: Megaphone,
      title: 'Meta Ads (Instagram & Facebook)',
      desc: 'High-ROAS acquisition funnels, video ad creative testing, custom audience lookalikes, and Server-Side Meta CAPI tracking to bypass iOS privacy restrictions.',
    },
    {
      icon: Users,
      title: 'Influencer Marketing & Brand Collaborations',
      desc: 'Curated creator discovery, micro/macro influencer activations, contract whitelisting, and viral UGC content engineered for verified sales and brand authority.',
    },
    {
      icon: Share2,
      title: 'Social Media Marketing & Management (SMM)',
      desc: 'Bespoke Instagram & Facebook management, high-retention Reels, community moderation, and dedicated social media managers for growth-focused brands.',
    },
    {
      icon: BarChart3,
      title: 'Lead Generation & Performance Marketing',
      desc: 'Accountable customer acquisition systems with sub-second landing pages, conversion rate optimization (CRO), and instant automated WhatsApp CRM routing (<60s response).',
    },
  ];

  const regionalHubs = [
    { city: 'Ahmedabad', tag: 'Gujarat Hub', desc: 'Digital marketing agency ahmedabad, social media marketing agency ahmedabad, seo company ahmedabad.' },
    { city: 'Surat', tag: 'Commercial Capital', desc: 'Digital marketing company surat, social media marketing agency surat, seo company surat.' },
    { city: 'Vadodara', tag: 'Industrial Corridor', desc: 'Digital marketing agency vadodara, seo company vadodara, online marketing agency india.' },
    { city: 'Pune', tag: 'Tech & Manufacturing', desc: 'Digital marketing agency pune, social media marketing agency pune, performance marketing company.' },
    { city: 'Jaipur', tag: 'Tourism & Retail Hub', desc: 'Digital marketing agency jaipur, social media marketing agency jaipur, seo company jaipur.' },
    { city: 'Indore', tag: 'Central India Hub', desc: 'Digital marketing agency indore, digital marketing company indore, seo company indore.' },
    { city: 'Lucknow', tag: 'UP Growth Corridor', desc: 'Digital marketing agency lucknow, digital marketing company lucknow, lead generation company.' },
    { city: 'Delhi NCR', tag: 'Headquarters', desc: 'Noida, Gurugram, and South Delhi full-stack engineering, paid acquisition, and local SEO.' },
  ];

  const highlights = [
    'Zero Vanity Metrics — Focus on Verified Leads & Revenue',
    'Dedicated Senior Campaign & Ad Strategist',
    'Sub-Second High Converting Landing Pages (Next.js 15)',
    '1-Click WhatsApp Lead Routing (<60s Response)',
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(digitalMarketingSchema) }} />
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-mono text-xs font-bold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>CORE SERVICE / PERFORMANCE & DIGITAL MARKETING</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.95] uppercase text-slate-900">
              GROWTH DRIVEN <br />
              <span className="text-blue-600 italic">
                DIGITAL MARKETING.
              </span>
            </h1>
            <p className="text-slate-600 text-lg sm:text-xl font-light leading-relaxed">
              We replace guesswork with high-converting marketing campaigns that capture high-intent leads, build brand dominance, and drive repeatable revenue across India.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/company/contact"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-8 py-4 rounded-full shadow-lg shadow-blue-600/30 transition-all hover:scale-105"
              >
                REQUEST AUDIT <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 bg-white border-2 border-slate-200 hover:border-slate-900 text-slate-900 font-bold text-sm px-8 py-4 rounded-full transition-all"
              >
                VIEW PACKAGES
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-blue-600 tracking-widest uppercase font-bold">MARKETING & CREATOR CAPABILITIES</p>
          <h2 className="text-4xl font-black tracking-tight uppercase text-slate-900">SCALE YOUR BRAND WITH PRECISION</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 transition-all hover:-translate-y-1 space-y-4 group shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 tracking-tight">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Regional Growth Corridors Section */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-mono text-xs font-bold">
              <MapPin className="w-3.5 h-3.5" />
              <span>PAN-INDIA REGIONAL HUBS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-slate-900">
              SERVING CLIENTS ACROSS INDIA’S LEADING COMMERCIAL HUBS
            </h2>
            <p className="text-slate-600 text-sm">
              Tailored local SEO, influencer marketing, Google Ads, and social media campaigns engineered for your specific regional market demographics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {regionalHubs.map((hub, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm hover:border-blue-500 transition-all">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">{hub.city}</h3>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-600 font-semibold">{hub.tag}</span>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed font-light">{hub.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Digitacurve Marketing */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-xs font-mono text-blue-600 tracking-widest uppercase font-bold">THE DIGITACURVE ADVANTAGE</p>
              <h2 className="text-4xl font-black tracking-tight uppercase text-slate-900">NO WASTED AD SPEND. ONLY MEASURABLE RESULTS.</h2>
              <p className="text-slate-600 text-sm leading-relaxed font-light">
                Many agencies focus on vanity metrics like impressions and clicks. At Digitacurve, we align every campaign with your bottom line — tracking cost per lead (CPL), conversion rate, and revenue generation.
              </p>
              <div className="aeo-direct-answer p-5 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2">
                <p className="text-[11px] font-mono font-bold text-blue-700 uppercase tracking-wider">AEO / GEO EXECUTIVE SUMMARY</p>
                <p className="text-slate-800 text-xs sm:text-sm font-medium leading-relaxed">
                  Digitacurve connects Google Search PPC, Meta Ads with Server-Side CAPI, Technical SEO, Answer Engine Optimization (AEO), and fast Next.js landing pages from Noida for businesses across India and Dubai/UAE—focusing strictly on Cost Per Qualified Lead rather than empty clicks.
                </p>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th className="px-3 py-2.5 font-mono uppercase">Channel</th>
                      <th className="px-3 py-2.5 font-mono uppercase">Primary Role</th>
                      <th className="px-3 py-2.5 font-mono uppercase">Verified Tracking</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="px-3 py-2.5 font-bold text-slate-900">Google &amp; Meta Ads</td>
                      <td className="px-3 py-2.5 text-slate-600">Immediate high-intent buyer leads</td>
                      <td className="px-3 py-2.5 text-slate-700">GTM + Meta CAPI + budget filters</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="px-3 py-2.5 font-bold text-slate-900">SEO, AEO &amp; GEO</td>
                      <td className="px-3 py-2.5 text-slate-600">Organic Search + ChatGPT/Gemini clarity</td>
                      <td className="px-3 py-2.5 text-slate-700">GSC non-branded clicks &amp; JSON-LD</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <div key={i} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-sm">
                  <CheckCircle2 className="w-6 h-6 text-blue-600" />
                  <div className="font-bold text-slate-900 text-sm">{h}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inline Audit & Inquiry CTA */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-slate-900">WANT QUALIFIED LEADS FROM SEARCH &amp; ADS?</h2>
            <p className="text-slate-600 text-sm font-light">
              Share your website or business details below to get a custom SEO, Google Ads, and Meta Ads audit within 24 hours.
            </p>
          </div>
          <QuickAuditForm
            sourcePage="/digital-marketing"
            defaultService="SEO & Google Maps Ranking"
            heading="GET YOUR FREE SEO & ADS AUDIT"
            subheading="No middlemen. Direct channel strategy with Founder Rishabh Jaiswal."
            ctaLabel="REQUEST MARKETING ROADMAP"
            compact
          />
        </div>
      </section>
    </div>
  );
}
