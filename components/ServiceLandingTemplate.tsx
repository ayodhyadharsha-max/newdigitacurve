import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Phone } from 'lucide-react';
import QuickAuditForm from './QuickAuditForm';

export interface ServiceHighlight {
  title: string;
  desc: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface RelatedServiceLink {
  label: string;
  href: string;
}

export interface ComparisonTableConfig {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ServiceLandingConfig {
  slug: string;
  badge: string;
  h1Prefix: string;
  h1Highlight: string;
  intro: string;
  directAnswer?: string;
  comparisonTable?: ComparisonTableConfig;
  primaryCtaText: string;
  waMessage: string;
  serviceName: string;
  serviceType: string;
  areaServed: string[];
  sectionLabel: string;
  sectionHeading: string;
  highlights: ServiceHighlight[];
  processLabel?: string;
  processHeading?: string;
  processSteps: Array<{ step: string; title: string; desc: string }>;
  faqs: ServiceFaq[];
  relatedLinks: RelatedServiceLink[];
  formDefaultService: string;
  formHeading: string;
  formSubheading: string;
}

export default function ServiceLandingTemplate({ config }: { config: ServiceLandingConfig }) {
  const canonicalUrl = `https://www.digitacurve.com${config.slug}`;

  const schemaGraph = {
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
            name: config.serviceName,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: config.serviceName,
        serviceType: config.serviceType,
        url: canonicalUrl,
        description: config.directAnswer || config.intro,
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
        areaServed: config.areaServed,
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: config.serviceName,
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.aeo-direct-answer'],
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-slate-500">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{config.serviceName}</span>
          </nav>

          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-mono text-xs font-bold uppercase">
              <span>{config.badge}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.96] uppercase text-slate-900">
              {config.h1Prefix}{' '}
              <span className="text-blue-600 italic">{config.h1Highlight}</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-xl font-light leading-relaxed">
              {config.intro}
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href="#service-audit-form"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-7 py-4 rounded-full shadow-lg shadow-blue-600/25 transition-all"
              >
                {config.primaryCtaText} <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/919315822996?text=${encodeURIComponent(config.waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-7 py-4 rounded-full shadow-md transition-all"
              >
                <Phone className="w-4 h-4" /> WHATSAPP FOUNDER RJ
              </a>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 bg-white border border-slate-300 hover:border-slate-900 text-slate-900 font-bold text-xs sm:text-sm px-7 py-4 rounded-full transition-all"
              >
                VIEW PRICING
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities / Service Scope */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        {config.directAnswer && (
          <div className="aeo-direct-answer mb-12 p-6 rounded-2xl bg-gradient-to-br from-blue-50 via-indigo-50/40 to-slate-50 border border-blue-200 shadow-sm max-w-4xl">
            <div className="text-[11px] font-mono font-bold text-blue-700 uppercase tracking-wider mb-2">
              QUICK EXECUTIVE SUMMARY (AEO / GEO DIRECT ANSWER)
            </div>
            <p className="text-slate-800 text-sm sm:text-base font-medium leading-relaxed">
              {config.directAnswer}
            </p>
          </div>
        )}

        <div className="max-w-3xl mb-12 space-y-3">
          <p className="text-xs font-mono text-blue-600 tracking-widest uppercase font-bold">
            {config.sectionLabel}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-slate-900">
            {config.sectionHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.highlights.map((item, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 transition-all space-y-3 shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        {config.comparisonTable && (
          <div className="mt-14 space-y-4">
            <h3 className="text-2xl font-black tracking-tight uppercase text-slate-900">
              {config.comparisonTable.title}
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    {config.comparisonTable.headers.map((header, i) => (
                      <th key={i} className="px-4 py-3.5 font-mono font-bold uppercase tracking-wider">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {config.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3.5 leading-relaxed ${
                            cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-600 font-light'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Execution Process */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono text-blue-600 tracking-widest uppercase font-bold">
              {config.processLabel || 'EXECUTION FRAMEWORK'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight uppercase text-slate-900">
              {config.processHeading || 'HOW DIGITACURVE DELIVERS RESULTS'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {config.processSteps.map((step, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-sm">
                <span className="inline-block text-xs font-mono text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 font-bold">
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed font-light">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200 space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-mono text-blue-600 tracking-widest uppercase font-bold">FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="text-3xl font-black tracking-tight uppercase text-slate-900">CLEAR ANSWERS BEFORE YOU START</h2>
        </div>

        <div className="space-y-4">
          {config.faqs.map((faq, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2 shadow-sm">
              <h3 className="text-base font-bold text-slate-900">{faq.question}</h3>
              <p className="text-sm text-slate-600 font-light leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Services + Inline Audit Form */}
      <section id="service-audit-form" className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-wrap justify-center gap-2.5 text-xs font-bold">
            {config.relatedLinks.map((rel, idx) => (
              <Link
                key={idx}
                href={rel.href}
                className="px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-blue-600 text-slate-700 hover:text-blue-600 transition-colors"
              >
                {rel.label} →
              </Link>
            ))}
          </div>

          <QuickAuditForm
            sourcePage={config.slug}
            defaultService={config.formDefaultService}
            heading={config.formHeading}
            subheading={config.formSubheading}
            ctaLabel={config.primaryCtaText}
            compact
          />
        </div>
      </section>
    </div>
  );
}
