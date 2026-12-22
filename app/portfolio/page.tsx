import Link from 'next/link';
import { ExternalLink, FolderGit2 } from 'lucide-react';
import QuickAuditForm from '@/components/QuickAuditForm';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Portfolio & Vertical Capabilities | Next.js & SEO - Digitacurve',
  description:
    'Explore Digitacurve capability builds across Real Estate lead systems, Healthcare booking portals, Solar ROI calculators, and E-Commerce growth.',
  path: '/portfolio',
});

const portfolioSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.digitacurve.com' },
        { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://www.digitacurve.com/portfolio' },
      ],
    },
    {
      '@type': 'CollectionPage',
      name: 'Digitacurve Capabilities & Work Roster',
      url: 'https://www.digitacurve.com/portfolio',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.aeo-direct-answer'] },
    },
  ],
};

export default function PortfolioPage() {
  const projects = [
    {
      title: 'Luxury Real Estate Lead Generation Engine',
      category: 'Real Estate Solution',
      metric: '3.4x Conversion Lift',
      desc: 'Next.js 14 property showcase portal integrated with WhatsApp Instant Route, dynamic location filters, and high-converting floorplan downloads.',
      tech: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'WhatsApp API'],
      link: '/solutions/real-estate',
    },
    {
      title: 'Multi-Specialty Clinic Patient Booking System',
      category: 'Healthcare & Clinics',
      metric: '850+ Monthly Inquiries',
      desc: 'Sub-second doctor appointment booking portal with HIPAA compliant lead routing, doctor profiles, and local SEO Google Map dominance.',
      tech: ['React', 'Next.js', 'Local SEO', 'CRM Webhook'],
      link: '/solutions/healthcare',
    },
    {
      title: 'Rooftop Solar ROI Calculator & Funnel',
      category: 'Clean Energy & Solar',
      metric: '₹42L Monthly Pipeline Generated',
      desc: 'Solar ROI savings calculator widget and landing page suite targeting residential and industrial rooftop solar buyers.',
      tech: ['React', 'Tailwind CSS', 'Meta Ads', 'Google Ads'],
      link: '/solutions/solar-energy',
    },
    {
      title: 'E-Commerce Growth & Performance',
      category: 'Digital Marketing & SEO',
      metric: '+410% Organic Traffic Growth',
      desc: 'Full-funnel digital marketing strategy combining high-intent Google PPC, technical SEO, and retargeting ads.',
      tech: ['Google Ads', 'SEO Audit', 'Analytics 4', 'Meta PPC'],
      link: '/digital-marketing',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }} />
      <section className="relative pt-24 pb-20 overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-mono text-xs font-bold">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO &amp; CASE STUDIES</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.95] uppercase text-slate-900">
            OUR PROVEN <br />
            <span className="text-blue-600 italic">
              WORK ROSTER.
            </span>
          </h1>
          <p className="text-slate-600 text-lg sm:text-xl font-light leading-relaxed max-w-2xl">
            A selection of web platforms, performance campaigns, and industry solutions built by Digitacurve.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="aeo-direct-answer mb-12 p-6 rounded-2xl bg-blue-50/70 border border-blue-200 max-w-4xl">
          <p className="text-[11px] font-mono font-bold text-blue-700 uppercase tracking-wider mb-1">WORK CAPABILITIES SUMMARY</p>
          <p className="text-slate-800 text-xs sm:text-sm font-medium leading-relaxed">
            Digitacurve designs and builds production web applications and performance funnels across real estate, multi-specialty clinics, rooftop solar calculators, travel itinerary engines, and Shopify/Next.js D2C ecommerce across India and international markets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-blue-500 transition-all duration-300 flex flex-col justify-between space-y-6 group shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-blue-600 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full font-bold">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-emerald-600 font-bold">{project.metric}</span>
                </div>
                <h2 className="text-2xl font-black tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed font-light">{project.desc}</p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-[10px] font-mono text-slate-700 bg-slate-100 px-2.5 py-1 rounded border border-slate-200">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={project.link}
                  className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors pt-2"
                >
                  VIEW PROJECT DETAILS <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA & Quick Inquiry */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900">BUILD YOUR NEXT HIGH-CONVERTING PLATFORM</h2>
            <p className="text-slate-600 text-sm font-light">Share your industry and goals below to get a tailored roadmap and transparent timeline from Founder Rishabh Jaiswal.</p>
          </div>
          <QuickAuditForm
            sourcePage="/portfolio"
            defaultService="Website Development & SEO"
            heading="START A PROJECT LIKE THESE"
            subheading="Tell us what you want to build or scale — get a custom scope within 24 hours."
            compact
          />
        </div>
      </section>
    </div>
  );
}
