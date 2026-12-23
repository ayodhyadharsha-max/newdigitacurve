import Link from 'next/link';
import { ArrowUpRight, Building2, MapPin, MessageSquare, Layers } from 'lucide-react';
import QuickAuditForm from '@/components/QuickAuditForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Real Estate Lead Generation Agency India | Websites & Ads',
  description:
    'Real Estate Lead Generation Agency in India building property landing portals, Google & Meta buyer funnels, and instant WhatsApp qualification for builders.',
  path: '/solutions/real-estate',
});

const realEstateFaqs = [
  {
    q: 'How does Digitacurve filter out junk and broker inquiries in real estate ads?',
    a: 'We separate direct buyer intent from low-budget searches using exact-match geo keywords, negative keyword lists, dedicated single-project Next.js landing pages, budget-bracket dropdowns, and phone validation before leads enter your CRM or WhatsApp.',
  },
  {
    q: 'Should real estate developers run Google Search Ads, Meta Ads, or both?',
    a: 'High-intent Google Search captures buyers actively researching specific expressways, plot sizes, or RERA projects, while Meta Ads (Instagram/Facebook) scales inventory awareness and retargets brochure downloaders at lower cost per impression.',
  },
  {
    q: 'How fast can a project landing page and lead campaign go live?',
    a: 'Dedicated single-project Next.js landing pages with brochure download, floor-plan highlights, and Google/Meta conversion tracking typically launch within 7 to 14 days.',
  },
];

const realEstateSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.digitacurve.com' },
        { '@type': 'ListItem', position: 2, name: 'Real Estate Lead Generation', item: 'https://www.digitacurve.com/solutions/real-estate' },
      ],
    },
    {
      '@type': 'Service',
      name: 'Real Estate Lead Generation Agency India',
      serviceType: 'Real Estate Websites, Property Buyer Ads & CRM Lead Filtering',
      url: 'https://www.digitacurve.com/solutions/real-estate',
      provider: { '@type': 'Organization', name: 'Digitacurve', url: 'https://www.digitacurve.com' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: realEstateFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'WebPage',
      '@id': 'https://www.digitacurve.com/solutions/real-estate#webpage',
      url: 'https://www.digitacurve.com/solutions/real-estate',
      name: 'Real Estate Lead Generation Agency India | Websites & Ads',
      isPartOf: { '@id': 'https://www.digitacurve.com/#website' },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
    },
  ],
};

export default function RealEstatePage() {
  const features = [
    {
      icon: MapPin,
      title: 'Location & Floor Plan Showcases',
      desc: 'Interactive property layout viewers, high-resolution photo galleries, location maps, and downloadable brochure widgets.',
    },
    {
      icon: MessageSquare,
      title: 'Instant WhatsApp Lead Capture',
      desc: 'Direct click-to-WhatsApp lead routing so your sales team connects with serious homebuyers within seconds of inquiry.',
    },
    {
      icon: Layers,
      title: 'Google & Meta Ads Funnels',
      desc: 'Hyper-targeted ad campaigns targeting property buyers and investors in specific micro-markets and cities.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateSchema) }} />
      <section className="relative pt-24 pb-20 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-mono text-xs font-bold">
              <Building2 className="w-3.5 h-3.5" />
              <span>INDUSTRY SOLUTION / REAL ESTATE</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.95] uppercase text-slate-900">
              REAL ESTATE <br />
              <span className="text-blue-600 italic">
                LEAD GENERATION AGENCY.
              </span>
            </h1>
            <p className="text-slate-600 text-lg sm:text-xl font-light leading-relaxed">
              Generate verified property buyer &amp; investor inquiries with custom real estate websites, targeted Google &amp; Meta Ads, and instant WhatsApp qualification funnels.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/company/contact"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-8 py-4 rounded-full shadow-lg shadow-blue-600/30 transition-all hover:scale-105"
              >
                REQUEST REAL ESTATE DEMO <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="aeo-direct-answer mb-12 p-6 rounded-2xl bg-blue-50/70 border border-blue-200 max-w-4xl mx-auto">
          <p className="text-[11px] font-mono font-bold text-blue-700 uppercase tracking-wider mb-1.5">
            REAL ESTATE GROWTH SUMMARY
          </p>
          <p className="text-slate-800 text-sm sm:text-base font-medium leading-relaxed">
            Digitacurve engineers dedicated real estate buyer acquisition systems combining sub-second Next.js project landing pages, micro-market Google Search and Meta Ads, mandatory budget/role qualification filters, and instant WhatsApp routing for developers and channel partners across Noida, Gurugram, Ayodhya, Lucknow, and Pan-India.
          </p>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-blue-600 tracking-widest uppercase font-bold">TAILORED FEATURES</p>
          <h2 className="text-4xl font-black tracking-tight uppercase text-slate-900">BUILT FOR REAL ESTATE DEVELOPERS &amp; BROKERS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 transition-all space-y-4 shadow-md">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="px-4 py-3 font-mono font-bold uppercase">Stage</th>
                <th className="px-4 py-3 font-mono font-bold uppercase">Typical Portal / Agency</th>
                <th className="px-4 py-3 font-mono font-bold uppercase">Digitacurve Buyer Engine</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">Landing Destination</td>
                <td className="px-4 py-3 text-slate-600">Multi-project homepage with slow 4G load</td>
                <td className="px-4 py-3 text-slate-800 font-medium">Single-project Next.js page with RERA &amp; floor plans</td>
              </tr>
              <tr className="bg-slate-50/70">
                <td className="px-4 py-3 font-bold text-slate-900">Lead Filtering</td>
                <td className="px-4 py-3 text-slate-600">Name + phone only (high broker spam)</td>
                <td className="px-4 py-3 text-slate-800 font-medium">Budget bracket + configuration + role selector</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-bold text-slate-900">Tracking &amp; Handoff</td>
                <td className="px-4 py-3 text-slate-600">CSV export next morning</td>
                <td className="px-4 py-3 text-slate-800 font-medium">Server-side GTM/CAPI + instant WhatsApp CRM trigger</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-16 max-w-4xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-slate-900">Real Estate Lead Generation FAQs</h2>
          {realEstateFaqs.map((faq, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-base font-bold text-slate-900">{faq.q}</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-light">{faq.a}</p>
            </div>
          ))}
          <div className="flex flex-wrap gap-2.5 pt-4 text-xs font-bold">
            <Link href="/google-ads-agency" className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-blue-600 text-slate-700 hover:text-blue-600">Google Ads Agency →</Link>
            <Link href="/gurugram-delhi-ncr" className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-blue-600 text-slate-700 hover:text-blue-600">Gurugram &amp; Noida Hub →</Link>
            <Link href="/conversion-rate-optimization" className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-blue-600 text-slate-700 hover:text-blue-600">CRO Landing Audits →</Link>
            <Link href="/pricing" className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-blue-600 text-slate-700 hover:text-blue-600">View Pricing →</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900">LAUNCH YOUR REAL ESTATE PORTAL &amp; BUYER FUNNEL</h2>
            <p className="text-slate-600 text-sm font-light">Share your project or brokerage details below to receive a custom real estate website and site-visit ad plan.</p>
          </div>
          <QuickAuditForm
            sourcePage="/solutions/real-estate"
            defaultService="Real Estate / Healthcare Portal"
            heading="REQUEST REAL ESTATE FUNNEL PLAN"
            subheading="Custom property portals, Google Search Ads, and WhatsApp lead filtering."
            ctaLabel="GET REAL ESTATE STRATEGY"
            compact
          />
        </div>
      </section>
    </div>
  );
}
