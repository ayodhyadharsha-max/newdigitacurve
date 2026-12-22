import Link from 'next/link';
import { ArrowUpRight, Check, Zap, ShieldCheck } from 'lucide-react';
import QuickAuditForm from '@/components/QuickAuditForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Pricing & Packages | Web Dev, SEO & Ads Agency India',
  description:
    'Transparent pricing packages from ₹24,999 for Next.js website development, SEO, and Google/Meta Ads management. Fixed scopes and founder-led execution.',
  path: '/pricing',
});


const pricingFaqs = [
  {
    q: 'Are there any hidden maintenance or code lock-in fees in the ₹24,999 or ₹49,999 packages?',
    a: 'No. Packages carry fixed written scopes, full source repository and domain ownership for your business, and transparent invoicing in INR, AED, or USD.',
  },
  {
    q: 'Does the ₹49,999 Business Scaler plan include Google Ads & Meta Ads media spend?',
    a: 'No—ad spend goes directly from your own billing card to Google/Meta so you retain 100% ad account ownership and billing transparency.',
  },
];

const pricingSchema = {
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
          name: 'Pricing & Packages',
          item: 'https://www.digitacurve.com/pricing',
        },
      ],
    },
    {
      '@type': 'OfferCatalog',
      name: 'Digitacurve Growth Packages',
      url: 'https://www.digitacurve.com/pricing',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Essential Growth',
          price: '24999',
          priceCurrency: 'INR',
          description: '5–7 Page Custom Next.js Website, Sub-Second LCP, Google Business Profile & Local SEO, WhatsApp & Lead Form Integration.',
        },
        {
          '@type': 'Offer',
          name: 'Business Scaler',
          price: '49999',
          priceCurrency: 'INR',
          description: 'Up to 12 Page High-Converting Web Portal, Google Ads & Meta Ads Funnel Setup, Targeted Keyword SEO & CRM Routing.',
        },
        {
          '@type': 'Offer',
          name: 'Enterprise Custom',
          priceCurrency: 'INR',
          description: 'Unlimited Next.js Pages, Omnichannel PPC + SEO, E-Commerce & Payment Gateway API Integration (custom scoped quote).',
        },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': 'https://www.digitacurve.com/pricing#webpage',
      url: 'https://www.digitacurve.com/pricing',
      name: 'Pricing & Packages | Web Dev, SEO & Ads Agency India',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.aeo-direct-answer'] },
    },
    {
      '@type': 'FAQPage',
      mainEntity: pricingFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

export default function PricingPage() {
  const plans = [
    {
      name: 'Essential Growth',
      tagline: 'Perfect for local businesses, cafes, doctors, and startups establishing digital authority.',
      price: '₹24,999',
      billing: 'Fixed One-Time Build',
      highlighted: false,
      features: [
        '5–7 Page Custom Next.js 14 Website',
        'Mobile Responsive & Sub-Second LCP',
        'Google Business Profile & Local SEO Setup',
        'WhatsApp & Lead Form Integration',
        'Basic On-Page SEO & Schema Markup',
        '1 Year Hosting & Domain Guidance',
      ],
    },
    {
      name: 'Business Scaler',
      tagline: 'Complete digital engine with website + paid ads + local search dominance.',
      price: '₹49,999',
      billing: 'Fixed Build + 1st Month Growth',
      highlighted: true,
      badge: 'MOST POPULAR',
      features: [
        'Up to 12 Page High-Converting Web Portal',
        'Google Ads & Meta Ads Funnel Setup',
        'Targeted Keyword SEO Strategy',
        'Dynamic CRM & WhatsApp Auto-Lead Route',
        'Custom Motion Graphics & Identity',
        'Weekly Conversion Optimization & Analytics',
        'Direct Founder (RJ) Access',
      ],
    },
    {
      name: 'Enterprise Custom',
      tagline: 'Bespoke web applications, multi-location brands, and scalable lead engines.',
      price: 'Custom',
      billing: 'Tailored Monthly / Project Scope',
      highlighted: false,
      features: [
        'Unlimited Next.js Pages & Custom Backend',
        'Full Omnichannel PPC + SEO Dominance',
        'E-Commerce & Payment Gateway API Integration',
        'SOC2 & HIPAA Security Compliance Ready',
        'Dedicated Growth Manager in Noida',
        '24/7 Slack / WhatsApp Direct Channel',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }} />
      <section className="relative pt-24 pb-20 overflow-hidden border-b border-slate-200 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-mono text-xs font-bold">
            <Zap className="w-3.5 h-3.5" />
            <span>TRANSPARENT PRICING</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.95] uppercase text-slate-900">
            SIMPLE, VALUE-DRIVEN <br />
            <span className="text-blue-600 italic">
              PRICING TIERS.
            </span>
          </h1>
          <p className="text-slate-600 text-lg sm:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            No hidden costs. Clear scope, deliverables, and high ROI engineered directly into every tier.
          </p>
        </div>

        <div className="mt-16 max-w-4xl mx-auto space-y-4">
          <h2 className="text-2xl font-black uppercase text-slate-900">Pricing &amp; Ownership FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pricingFaqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-light">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="aeo-direct-answer mb-12 p-6 rounded-2xl bg-blue-50/70 border border-blue-200 max-w-4xl mx-auto text-left">
          <p className="text-[11px] font-mono font-bold text-blue-700 uppercase tracking-wider mb-1">AEO PRICING SUMMARY</p>
          <p className="text-slate-800 text-xs sm:text-sm font-medium leading-relaxed">
            Digitacurve offers transparent fixed packages: Essential Growth at ₹24,999 (approx. AED 1,100 / USD $299) for a 5–7 page custom Next.js website with local SEO, Business Scaler at ₹49,999 (approx. AED 2,200 / USD $599) combining a 12-page portal with Google &amp; Meta Ads setup, and custom monthly retainers from AED 3,000 / USD $1,000.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-blue-50/80 border-2 border-blue-600 shadow-xl scale-105 z-10'
                  : 'bg-white border border-slate-200 hover:border-blue-400 shadow-md'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-black tracking-widest px-4 py-1.5 rounded-full uppercase shadow-md">
                  {plan.badge}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-black tracking-tight uppercase text-slate-900">{plan.name}</h2>
                  <p className="text-slate-600 text-xs mt-2 leading-relaxed font-light">{plan.tagline}</p>
                </div>

                <div className="border-t border-b border-slate-200 py-6">
                  <div className="text-4xl font-black text-slate-900">{plan.price}</div>
                  <div className="text-[11px] font-mono text-slate-500 mt-1 font-semibold">
                    {plan.price === '₹24,999'
                      ? 'Approx. AED 1,100 / USD $299 (Dubai & Global)'
                      : plan.price === '₹49,999'
                      ? 'Approx. AED 2,200 / USD $599 (Dubai & Global)'
                      : 'International Retainers from AED 3,000 / USD $1,000 per mo'}
                  </div>
                  <div className="text-xs font-mono text-blue-600 mt-1 uppercase font-bold">{plan.billing}</div>
                </div>

                <ul className="space-y-3 text-xs text-slate-700 font-light">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <a
                  href="#pricing-audit-form"
                  className={`w-full inline-flex items-center justify-center gap-2 font-bold text-xs px-6 py-4 rounded-full transition-all ${
                    plan.highlighted
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/30'
                      : 'bg-slate-900 hover:bg-black text-white'
                  }`}
                >
                  SELECT PACKAGE <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto space-y-4">
          <h2 className="text-2xl font-black uppercase text-slate-900">Pricing &amp; Ownership FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pricingFaqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-light">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Package Inquiry Section */}
      <section id="pricing-audit-form" className="py-20 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <ShieldCheck className="w-10 h-10 text-blue-600 mx-auto" />
            <h2 className="text-3xl font-black uppercase text-slate-900">LOCK IN YOUR PACKAGE OR GET A CUSTOM QUOTE</h2>
            <p className="text-slate-600 text-sm font-light">
              Not sure whether Essential Growth (₹24,999), Business Scaler (₹49,999), or a custom scope fits best? Request a quick recommendation below.
            </p>
          </div>
          <QuickAuditForm
            sourcePage="/pricing"
            defaultService="Website Development & SEO"
            heading="REQUEST PACKAGE RECOMMENDATION"
            subheading="Direct scope, timeline, and zero hidden charges."
            ctaLabel="BOOK MY PACKAGE CONSULTATION"
            compact
          />
        </div>

        <div className="mt-16 max-w-4xl mx-auto space-y-4">
          <h2 className="text-2xl font-black uppercase text-slate-900">Pricing &amp; Ownership FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pricingFaqs.map((faq, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-light">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
