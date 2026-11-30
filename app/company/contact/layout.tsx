import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Digitacurve Digital Agency Noida',
  description: 'Get in touch with Digitacurve for custom Next.js web application development, SEO, PPC performance marketing, and digital growth consultation.',
  alternates: {
    canonical: 'https://www.digitacurve.com/company/contact',
  },
};


const contactSchema = {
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
          name: 'Contact Us',
          item: 'https://www.digitacurve.com/company/contact',
        },
      ],
    },
    {
      '@type': 'ContactPage',
      '@id': 'https://www.digitacurve.com/company/contact#webpage',
      url: 'https://www.digitacurve.com/company/contact',
      name: 'Contact Digitacurve Digital Agency',
      description: 'Get in touch with Digitacurve for custom Next.js web application development, SEO, PPC performance marketing, and digital growth consultation.',
      mainEntity: {
        '@type': 'ProfessionalService',
        name: 'Digitacurve',
        url: 'https://www.digitacurve.com',
        telephone: '+91-9315822996',
        email: 'contact@digitacurve.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sector 62 IT Corridor',
          addressLocality: 'Noida',
          addressRegion: 'Uttar Pradesh',
          postalCode: '201301',
          addressCountry: 'IN',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '20:00',
          },
        ],
      },
    },
  ],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      {children}
    </>
  );
}
