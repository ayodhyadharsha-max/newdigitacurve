import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Digitacurve Digital Agency',
  description: 'Privacy Policy and data handling practices for Digitacurve Digital Agency (www.digitacurve.com).',
  alternates: {
    canonical: 'https://www.digitacurve.com/privacy',
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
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
