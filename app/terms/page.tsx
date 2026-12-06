import Link from 'next/link';

export const metadata = {
  title: 'Terms & Conditions | Digitacurve Digital Agency',
  description: 'Terms and conditions for engaging Digitacurve web development, SEO, and performance marketing services.',
  alternates: {
    canonical: 'https://www.digitacurve.com/terms',
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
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
