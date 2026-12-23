import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Digitacurve | Noida Digital Marketing & Web Studio',
  description:
    'Contact Digitacurve in Noida, India for Next.js web development, SEO, GEO/AEO, Google Ads, and qualified lead generation. Direct founder consultation within 24 hours.',
  path: '/company/contact',
});

const contactSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.digitacurve.com' },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://www.digitacurve.com/company/contact' },
      ],
    },
    {
      '@type': 'ContactPage',
      '@id': 'https://www.digitacurve.com/company/contact#webpage',
      url: 'https://www.digitacurve.com/company/contact',
      name: 'Contact Digitacurve Digital Agency',
      isPartOf: { '@id': 'https://www.digitacurve.com/#website' },
      about: { '@id': 'https://www.digitacurve.com/#organization' },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1'],
      },
    },
    {
      '@type': 'LocalBusiness',
      '@id': 'https://www.digitacurve.com/#noida-studio',
      name: 'Digitacurve Digital Agency',
      url: 'https://www.digitacurve.com',
      telephone: '+91-93158-22996',
      email: 'contact@digitacurve.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201301',
        addressCountry: 'IN',
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '20:00',
      },
    },
  ],
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      {children}
    </>
  );
}
