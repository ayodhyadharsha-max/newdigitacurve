import Link from 'next/link';
import { ArrowUpRight, Sun, Calculator, ShieldCheck, TrendingUp } from 'lucide-react';
import QuickAuditForm from '@/components/QuickAuditForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Solar Energy Website & Lead Generation Agency India',
  description:
    'Custom solar rooftop websites, solar savings calculator tools, Google PPC ads, and lead generation funnels for solar EPCs across India.',
  path: '/solutions/solar-energy',
});

const solarFaqs = [
  {
    q: 'Why do solar EPC companies get higher conversions with a rooftop ROI calculator?',
    a: 'Homeowners and factory managers hesitate when pricing feels opaque. An interactive bill-to-kW calculator gives an immediate estimated payback period and subsidy breakdown in exchange for verified site details.',
  },
  {
    q: 'How do you target commercial & industrial (C&I) solar buyers separately from residential?',
    a: 'We separate residential PM Surya Ghar campaigns from high-load commercial rooftop campaigns using distinct ad copy, state-level industrial search terms, and electricity-bill qualifiers.',
  },
  {
    q: 'Can you target specific states or districts across India?',
    a: 'Yes. We run hyper-local geo campaigns across Uttar Pradesh, Gujarat, Rajasthan, Maharashtra, Delhi NCR, and Madhya Pradesh matched to your installation team footprint.',
  },
];

const solarSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.digitacurve.com' },
        { '@type': 'ListItem', position: 2, name: 'Solar Energy Solution', item: 'https://www.digitacurve.com/solutions/solar-energy' },
      ],
    },
    {
      '@type': 'Service',
      name: 'Solar Energy Website & Lead Generation Platform',
      serviceType: 'Solar EPC Websites, ROI Calculators & Solar Lead Generation Ads',
      url: 'https://www.digitacurve.com/solutions/solar-energy',
      provider: { '@type': 'Organization', name: 'Digitacurve', url: 'https://www.digitacurve.com' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: solarFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'WebPage',
      '@id': 'https://www.digitacurve.com/solutions/solar-energy#webpage',
      url: 'https://www.digitacurve.com/solutions/solar-energy',
      name: 'Solar Energy Website & Lead Generation Agency India',
      isPartOf: { '@id': 'https://www.digitacurve.com/#website' },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
    },
  ],
};

export default function SolarEnergyPage() {
  const features = [
    {
      icon: Calculator,
      title: 'Interactive Solar Savings Calculator',
      desc: 'Embeddable dynamic ROI widget letting homeowners and factory owners estimate rooftop monthly solar bill savings.',
    },
    {
      icon: ShieldCheck,
      title: 'Subsidy & Financial Scheme Guides',
      desc: 'Trust-building landing page modules detailing PM Surya Ghar Yojana, subsidies, net metering, and EMI options.',
    },
    {
      icon: TrendingUp,
      title: 'Hyper-Local Google & Meta Ads',
      desc: 'Geo-targeted ad campaigns focusing on high-electricity consumers and industrial rooftop solar decision makers.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(solarSchema) }} />
      <section className="relative pt-24 pb-20 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-mono text-xs font-bold">
              <Sun className="w-3.5 h-3.5" />
              <span>INDUSTRY SOLUTION / SOLAR ENERGY</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.95] uppercase text-slate-900">
              SOLAR ENERGY <br />
              <span className="text-amber-600 italic">
                LEAD PLATFORM.
              </span>
            </h1>
            <p className="text-slate-600 text-lg sm:text-xl font-light leading-relaxed">
              Capture high-volume residential and commercial solar inquiries with interactive calculators and high-converting marketing funnels.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/company/contact"
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm px-8 py-4 rounded-full shadow-lg shadow-amber-600/30 transition-all hover:scale-105"
              >
                BUILD SOLAR WEBPAGE <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="aeo-direct-answer mb-12 p-6 rounded-2xl bg-amber-50/70 border border-amber-200 max-w-4xl mx-auto">
          <p className="text-[11px] font-mono font-bold text-amber-800 uppercase tracking-wider mb-1.5">
            SOLAR EPC LEAD ENGINE SUMMARY
          </p>
          <p className="text-slate-800 text-sm sm:text-base font-medium leading-relaxed">
            Digitacurve builds conversion-engineered solar EPC websites featuring interactive bill-savings calculators, PM Surya Ghar subsidy guides, and district-targeted Google and Meta lead campaigns filtered by monthly electricity spend.
          </p>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-amber-700 tracking-widest uppercase font-bold">SOLAR TOOLS &amp; MARKETING</p>
          <h2 className="text-4xl font-black tracking-tight uppercase text-slate-900">SCALE YOUR SOLAR INSTALLATION BUSINESS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-amber-500 transition-all space-y-4 shadow-md">
                <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 max-w-4xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-slate-900">Solar Lead Generation FAQs</h2>
          {solarFaqs.map((faq, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-base font-bold text-slate-900">{faq.q}</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-light">{faq.a}</p>
            </div>
          ))}
          <div className="flex flex-wrap gap-2.5 pt-4 text-xs font-bold">
            <Link href="/lead-generation" className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-amber-600 text-slate-700 hover:text-amber-700">B2B &amp; Consumer Lead Gen →</Link>
            <Link href="/lucknow" className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-amber-600 text-slate-700 hover:text-amber-700">UP / Lucknow Solar Growth →</Link>
            <Link href="/pricing" className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-amber-600 text-slate-700 hover:text-amber-700">View Pricing →</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900">START GENERATING QUALIFIED SOLAR LEADS</h2>
            <p className="text-slate-600 text-sm font-light">Share your target states/cities below to launch a residential or C&amp;I rooftop solar lead funnel.</p>
          </div>
          <QuickAuditForm
            sourcePage="/solutions/solar-energy"
            defaultService="Google Ads & Meta Ads Leads"
            heading="REQUEST SOLAR LEAD FUNNEL PLAN"
            subheading="Custom solar ROI calculators, subsidy landing pages, and verified buyer inquiries."
            ctaLabel="GET SOLAR GROWTH ROADMAP"
            compact
          />
        </div>
      </section>
    </div>
  );
}
