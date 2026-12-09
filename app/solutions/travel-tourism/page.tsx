import Link from 'next/link';
import { ArrowUpRight, Plane, Compass, CreditCard, Globe } from 'lucide-react';
import QuickAuditForm from '@/components/QuickAuditForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Travel Agency Digital Marketing & Booking Websites India',
  description:
    'Specialized Travel Agency Digital Marketing in India: tour package booking portals, Google Search Ads, SEO, and automated WhatsApp itinerary lead funnels.',
  path: '/solutions/travel-tourism',
});

const travelSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.digitacurve.com' },
        { '@type': 'ListItem', position: 2, name: 'Travel Agency Digital Marketing', item: 'https://www.digitacurve.com/solutions/travel-tourism' },
      ],
    },
    {
      '@type': 'Service',
      name: 'Travel Agency Digital Marketing India',
      serviceType: 'Tour Operator Websites, Travel Google Ads & Holiday Booking Funnels',
      url: 'https://www.digitacurve.com/solutions/travel-tourism',
      provider: { '@type': 'Organization', name: 'Digitacurve', url: 'https://www.digitacurve.com' },
    },
  ],
};

export default function TravelTourismPage() {
  const features = [
    {
      icon: Compass,
      title: 'Interactive Tour & Package Catalog',
      desc: 'Dynamic itinerary layouts, day-wise tour breakdown widgets, photo carousels, and instant WhatsApp inquiry triggers.',
    },
    {
      icon: CreditCard,
      title: 'Payment Gateway & Razorpay Integration',
      desc: 'Secure deposit collection, multi-currency pricing, and automated booking confirmation receipts.',
    },
    {
      icon: Globe,
      title: 'Global Performance Marketing',
      desc: 'Targeted PPC campaigns designed to capture seasonal holiday bookings, honeymooners, and corporate retreats.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(travelSchema) }} />
      <section className="relative pt-24 pb-20 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 font-mono text-xs font-bold">
              <Plane className="w-3.5 h-3.5" />
              <span>INDUSTRY SOLUTION / TRAVEL &amp; TOURISM</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.95] uppercase text-slate-900">
              TRAVEL AGENCY <br />
              <span className="text-cyan-600 italic">
                DIGITAL MARKETING.
              </span>
            </h1>
            <p className="text-slate-600 text-lg sm:text-xl font-light leading-relaxed">
              Capture seasonal holiday bookings, honeymoon packages, and corporate tours with fast travel websites, SEO, Google Ads, and automated WhatsApp inquiry funnels.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/company/contact"
                className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm px-8 py-4 rounded-full shadow-lg shadow-cyan-600/30 transition-all hover:scale-105"
              >
                BUILD TRAVEL PLATFORM <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-cyan-700 tracking-widest uppercase font-bold">FEATURES</p>
          <h2 className="text-4xl font-black tracking-tight uppercase text-slate-900">EVERYTHING YOUR TRAVEL AGENCY NEEDS TO SCALE</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-cyan-500 transition-all space-y-4 shadow-md">
                <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-600">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900">SCALE YOUR TRAVEL AGENCY BOOKINGS</h2>
            <p className="text-slate-600 text-sm font-light">Share your destination focus below to get a custom travel website, SEO &amp; Google Ads lead plan.</p>
          </div>
          <QuickAuditForm
            sourcePage="/solutions/travel-tourism"
            defaultService="Website Development & SEO"
            heading="REQUEST TRAVEL MARKETING AUDIT"
            subheading="Custom tour package websites, Google Search Ads, and direct WhatsApp lead routing."
            ctaLabel="GET TRAVEL GROWTH PLAN"
            compact
          />
        </div>
      </section>
    </div>
  );
}
