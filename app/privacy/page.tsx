import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy & Data Protection',
  description:
    'Read the Privacy Policy and client data protection practices for Digitacurve Digital Agency (www.digitacurve.com), serving clients in India and globally.',
  path: '/privacy',
});

const privacySchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.digitacurve.com' },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://www.digitacurve.com/privacy' },
      ],
    },
    {
      '@type': 'WebPage',
      name: 'Privacy Policy | Digitacurve Digital Agency',
      url: 'https://www.digitacurve.com/privacy',
    },
  ],
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 py-24 px-4 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(privacySchema) }} />
      <div className="max-w-3xl mx-auto space-y-6">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Privacy Policy</span>
        </nav>
        <h1 className="text-4xl font-black uppercase tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Digitacurve respects your privacy. Information submitted through our consultation and audit forms (including your name, phone number, email, website, and project goals) is used solely to prepare your project roadmap and contact you regarding requested services.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          We never sell or rent contact details to third-party brokers. For privacy or data deletion requests, write to{' '}
          <a href="mailto:contact@digitacurve.com" className="text-blue-600 font-semibold underline">
            contact@digitacurve.com
          </a>{' '}
          or reach us via{' '}
          <Link href="/company/contact" className="text-blue-600 font-semibold underline">
            our contact page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
