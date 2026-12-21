import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Terms & Conditions of Service',
  description:
    'Review Digitacurve Terms and Conditions for custom Next.js website development, technical SEO, and performance advertising engagements.',
  path: '/terms',
});

const termsSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.digitacurve.com' },
        { '@type': 'ListItem', position: 2, name: 'Terms & Conditions', item: 'https://www.digitacurve.com/terms' },
      ],
    },
    {
      '@type': 'WebPage',
      name: 'Terms & Conditions | Digitacurve Digital Agency',
      url: 'https://www.digitacurve.com/terms',
    },
  ],
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 py-24 px-4 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(termsSchema) }} />
      <div className="max-w-3xl mx-auto space-y-6">
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Terms &amp; Conditions</span>
        </nav>
        <h1 className="text-4xl font-black uppercase tracking-tight">Terms &amp; Conditions</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          All website development, SEO, and performance advertising engagements with Digitacurve operate on mutually agreed written scopes, milestone deliverables, and transparent pricing before project kickoff.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Client assets, source repositories, and ad accounts created under active service agreements remain owned by the client upon full milestone settlement. For questions, contact{' '}
          <a href="mailto:contact@digitacurve.com" className="text-blue-600 font-semibold underline">
            contact@digitacurve.com
          </a>{' '}
          or visit{' '}
          <Link href="/company/contact" className="text-blue-600 font-semibold underline">
            our contact studio
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
