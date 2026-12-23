import Link from 'next/link';
import { ArrowUpRight, HeartPulse, Stethoscope, CalendarCheck, Activity } from 'lucide-react';
import QuickAuditForm from '@/components/QuickAuditForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Healthcare & Clinic Website Design & Local SEO India',
  description:
    'Custom clinic & hospital websites, appointment booking workflows, and Google Maps local SEO for doctors and healthcare brands in Noida & India.',
  path: '/solutions/healthcare',
});

const healthcareFaqs = [
  {
    q: 'How can clinics and hospitals rank higher on Google Maps near me searches?',
    a: 'We optimize your Google Business Profile categories, treatment-specific pages, NAP citations, doctor schema markup, and fast mobile booking pages so patients find your clinic in the Google Maps 3-Pack.',
  },
  {
    q: 'Do you integrate WhatsApp appointment booking and OPD reminders?',
    a: 'Yes. Patients can pick a specialty or doctor slot and send instant booking requests directly to your clinic front-desk WhatsApp or CRM without complicated multi-step registrations.',
  },
  {
    q: 'Can you handle multi-specialty hospitals as well as single-doctor clinics?',
    a: 'Yes. We structure dedicated treatment URLs (such as orthopaedics, IVF, dental, dermatology, or diagnostics) so each specialty ranks organically and runs focused Google Search campaigns.',
  },
];

const healthcareSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.digitacurve.com' },
        { '@type': 'ListItem', position: 2, name: 'Healthcare Solution', item: 'https://www.digitacurve.com/solutions/healthcare' },
      ],
    },
    {
      '@type': 'Service',
      name: 'Healthcare & Clinic Digital Marketing & Web Development',
      serviceType: 'Clinic Websites, Patient Appointment Funnels & Local Healthcare SEO',
      url: 'https://www.digitacurve.com/solutions/healthcare',
      provider: { '@type': 'Organization', name: 'Digitacurve', url: 'https://www.digitacurve.com' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: healthcareFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'WebPage',
      '@id': 'https://www.digitacurve.com/solutions/healthcare#webpage',
      url: 'https://www.digitacurve.com/solutions/healthcare',
      name: 'Healthcare & Clinic Website Design & Local SEO India',
      isPartOf: { '@id': 'https://www.digitacurve.com/#website' },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
    },
  ],
};

export default function HealthcarePage() {
  const features = [
    {
      icon: Stethoscope,
      title: 'Doctor Profile & Speciality Showcases',
      desc: 'Clean physician bio pages, treatment details, patient testimonials, and verified credentials.',
    },
    {
      icon: CalendarCheck,
      title: 'Seamless Patient Booking',
      desc: 'Simple, friction-free appointment request engines with instant SMS and WhatsApp confirmation alerts.',
    },
    {
      icon: Activity,
      title: 'Local SEO for Hospitals & Clinics',
      desc: 'Dominate local healthcare search queries, Google Maps citations, and emergency clinic searches.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(healthcareSchema) }} />
      <section className="relative pt-24 pb-20 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-xs font-bold">
              <HeartPulse className="w-3.5 h-3.5" />
              <span>INDUSTRY SOLUTION / HEALTHCARE</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.95] uppercase text-slate-900">
              HEALTHCARE <br />
              <span className="text-emerald-600 italic">
                DIGITAL ECOSYSTEM.
              </span>
            </h1>
            <p className="text-slate-600 text-lg sm:text-xl font-light leading-relaxed">
              Build patient trust, streamline appointment scheduling, and expand your healthcare facility’s reach across digital channels.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/company/contact"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-8 py-4 rounded-full shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
              >
                DISCUSS HEALTHCARE SYSTEM <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="aeo-direct-answer mb-12 p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 max-w-4xl mx-auto">
          <p className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider mb-1.5">
            HEALTHCARE DIGITAL SUMMARY
          </p>
          <p className="text-slate-800 text-sm sm:text-base font-medium leading-relaxed">
            Digitacurve builds fast patient-first clinic and hospital websites paired with specialty local SEO, Google Business Profile optimization, and instant WhatsApp OPD booking workflows so doctors and diagnostics centers capture local patient appointments consistently.
          </p>
        </div>

        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="text-xs font-mono text-emerald-700 tracking-widest uppercase font-bold">SOLUTIONS</p>
          <h2 className="text-4xl font-black tracking-tight uppercase text-slate-900">DESIGNED FOR CLINICS, HOSPITALS &amp; WELLNESS BRANDS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 transition-all space-y-4 shadow-md">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 max-w-4xl mx-auto space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-slate-900">Healthcare SEO &amp; Booking FAQs</h2>
          {healthcareFaqs.map((faq, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-base font-bold text-slate-900">{faq.q}</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-light">{faq.a}</p>
            </div>
          ))}
          <div className="flex flex-wrap gap-2.5 pt-4 text-xs font-bold">
            <Link href="/seo-services" className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-emerald-600 text-slate-700 hover:text-emerald-700">Local &amp; Technical SEO →</Link>
            <Link href="/web-development" className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-emerald-600 text-slate-700 hover:text-emerald-700">Custom Web Development →</Link>
            <Link href="/pricing" className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-emerald-600 text-slate-700 hover:text-emerald-700">View Pricing →</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900">ELEVATE YOUR CLINIC OR HOSPITAL GROWTH</h2>
            <p className="text-slate-600 text-sm font-light">Share your practice specialty and city below to get a patient booking &amp; local SEO plan.</p>
          </div>
          <QuickAuditForm
            sourcePage="/solutions/healthcare"
            defaultService="Real Estate / Healthcare Portal"
            heading="REQUEST HEALTHCARE GROWTH PLAN"
            subheading="Patient appointment booking portals, local Maps SEO, and Google Search ads."
            ctaLabel="GET HEALTHCARE STRATEGY"
            compact
          />
        </div>
      </section>
    </div>
  );
}
