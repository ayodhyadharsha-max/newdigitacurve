import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MeetAiWidget from '@/components/MeetAiWidget';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.digitacurve.com'),
  title: {
    default: 'Digitacurve: Next.js Web Development Agency | SEO & GEO Company',
    template: '%s | Digitacurve',
  },
  description:
    'Digitacurve stands at the forefront of digital transformation, offering custom Next.js web applications, digital marketing, SEO, PPC, and 360° lead generation systems based in Noida, serving clients across India.',
  keywords: [
    'Digitacurve',
    'Web Development Agency Noida',
    'Next.js Web Development Company India',
    'SEO Agency Delhi NCR',
    'SEO Company India',
    'Digital Marketing Agency Noida',
    'Google Ads Agency India',
    'Meta Ads & Lead Generation Agency',
    'Shopify & E-Commerce Website Development',
    'Performance Marketing Agency India',
  ],
  alternates: {
    canonical: 'https://www.digitacurve.com',
    types: {
      'text/plain': 'https://www.digitacurve.com/llms.txt',
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=6' },
      { url: '/icon.png?v=6', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=6',
    apple: '/apple-icon.png?v=6',
  },
  verification: {
    google: [
      'googlee0f549c8d1a8a1cd',
      'WbnglHYC1zWfihaNiEeyOMTupfOh3iHF8h8tKPa07II',
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.digitacurve.com',
    siteName: 'Digitacurve',
    title: 'Digitacurve: Next.js Web Development Agency | SEO & GEO Company',
    description:
      'Digitacurve offers custom Next.js web applications, SEO, PPC, and 360° lead generation systems based in Noida, serving clients across India.',
    images: [
      {
        url: '/media/og-cover.png',
        width: 1200,
        height: 630,
        alt: 'Digitacurve — Next.js Web Development, SEO & Lead Systems',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digitacurve: Next.js Web Development Agency | SEO & GEO Company',
    description: 'Custom Next.js web development, SEO, PPC & digital growth systems.',
    images: ['/media/og-cover.png'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.digitacurve.com/#organization',
      name: 'Digitacurve',
      url: 'https://www.digitacurve.com',
      logo: 'https://www.digitacurve.com/media/logo-v2.png',
      founder: {
        '@type': 'Person',
        name: 'Rishabh Jaiswal',
        jobTitle: 'Founder & Strategy Lead',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-9315822996',
        contactType: 'customer service',
        email: 'contact@digitacurve.com',
        availableLanguage: ['English', 'Hindi'],
      },
      sameAs: ['https://www.instagram.com/digitacurve/'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.digitacurve.com/#website',
      url: 'https://www.digitacurve.com',
      name: 'Digitacurve',
      description: 'Next.js Web Development Agency, Technical SEO, GEO/AEO & Performance Marketing Studio',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.aeo-direct-answer'],
      },
      publisher: {
        '@id': 'https://www.digitacurve.com/#organization',
      },
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://www.digitacurve.com/#service',
      name: 'Digitacurve Digital Agency',
      image: 'https://www.digitacurve.com/media/logo-v2.png',
      priceRange: '₹₹',
      telephone: '+919315822996',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 28.5355,
        longitude: 77.3910,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '20:00',
        },
      ],
      areaServed: [
        {
          '@type': 'City',
          name: 'Ahmedabad',
          sameAs: 'https://en.wikipedia.org/wiki/Ahmedabad',
        },
        {
          '@type': 'City',
          name: 'Surat',
          sameAs: 'https://en.wikipedia.org/wiki/Surat',
        },
        {
          '@type': 'City',
          name: 'Vadodara',
          sameAs: 'https://en.wikipedia.org/wiki/Vadodara',
        },
        {
          '@type': 'City',
          name: 'Jaipur',
          sameAs: 'https://en.wikipedia.org/wiki/Jaipur',
        },
        {
          '@type': 'City',
          name: 'Pune',
          sameAs: 'https://en.wikipedia.org/wiki/Pune',
        },
        {
          '@type': 'City',
          name: 'Indore',
          sameAs: 'https://en.wikipedia.org/wiki/Indore',
        },
        {
          '@type': 'City',
          name: 'Lucknow',
          sameAs: 'https://en.wikipedia.org/wiki/Lucknow',
        },
        {
          '@type': 'City',
          name: 'Ayodhya',
          sameAs: 'https://en.wikipedia.org/wiki/Ayodhya',
        },
        {
          '@type': 'City',
          name: 'Noida',
          sameAs: 'https://en.wikipedia.org/wiki/Noida',
        },
        {
          '@type': 'City',
          name: 'Gurugram',
          sameAs: 'https://en.wikipedia.org/wiki/Gurgaon',
        },
        {
          '@type': 'City',
          name: 'Delhi NCR',
          sameAs: 'https://en.wikipedia.org/wiki/National_Capital_Region_(India)',
        },
        {
          '@type': 'Country',
          name: 'India',
          sameAs: 'https://en.wikipedia.org/wiki/India',
        },
        {
          '@type': 'Country',
          name: 'United States',
        },
        {
          '@type': 'Country',
          name: 'United Kingdom',
        },
        {
          '@type': 'Country',
          name: 'Canada',
        },
        {
          '@type': 'Country',
          name: 'UAE',
        },
        {
          '@type': 'Country',
          name: 'Australia',
        },
        {
          '@type': 'Country',
          name: 'Ireland',
        },
      ],
      founder: {
        '@type': 'Person',
        name: 'Rishabh Jaiswal',
        jobTitle: 'Founder & CEO',
        telephone: '+919315822996',
      },
      knowsAbout: [
        'Next.js Web Development & E-Commerce Portals',
        'Technical SEO & Google Maps 3-Pack Optimization',
        'Google Ads PPC Management & Conversion Tracking',
        'Meta Ads & Server-Side CAPI Lead Generation',
        'Real Estate, Healthcare, Solar & Travel Growth Funnels',
        'Shopify & WordPress Website Modernization',
        'Generative Engine Optimization (GEO & AEO)',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Digital Growth Services',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Essential Growth Plan',
            price: '24999',
            priceCurrency: 'INR',
            description: 'Custom 5–7 Page Next.js 15 Website, Sub-second LCP, Google Maps 3-Pack SEO & WhatsApp integration',
            itemOffered: {
              '@type': 'Service',
              name: 'Essential Web Development & Local SEO',
            },
          },
          {
            '@type': 'Offer',
            name: 'Business Scaler Plan',
            price: '49999',
            priceCurrency: 'INR',
            description: 'Up to 12-Page Next.js Portal, Google & Meta Ads setup with Server-Side CAPI, CRM routing & SEO strategy',
            itemOffered: {
              '@type': 'Service',
              name: 'Business Scaler Web & Performance Marketing',
            },
          },
          {
            '@type': 'Offer',
            name: 'Enterprise Custom Growth',
            priceCurrency: 'INR',
            description: 'Bespoke Next.js microservices, AI Agent APIs, machine-readable manifests, headless commerce & DPDP compliance (custom scoped quote)',
            itemOffered: {
              '@type': 'Service',
              name: 'Enterprise Custom Software & AEO/GEO Engineering',
            },
          },
          {
            '@type': 'Offer',
            name: 'WordPress to Next.js 15 Migration',
            priceCurrency: 'INR',
            description: 'Zero-downtime re-platforming from legacy WordPress to sub-second Next.js 15, retaining 100% SEO rank equity (custom scoped quote)',
            itemOffered: {
              '@type': 'Service',
              name: 'WordPress to Next.js Modernization',
            },
          },
          {
            '@type': 'Offer',
            name: 'Real Estate & PropTech Lead Engine',
            priceCurrency: 'INR',
            description: 'High-ticket luxury buyer acquisition funnels for Gurugram & Noida real estate developers and channel partners (custom scoped quote)',
            itemOffered: {
              '@type': 'Service',
              name: 'Real Estate PropTech Performance Marketing',
            },
          },
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N7823KZG"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-N7823KZG');`}
        </Script>
        <SmoothScroll>
          <Header />
          <main className="relative z-10">{children}</main>
          <Footer />
          <MeetAiWidget />
        </SmoothScroll>
      </body>
    </html>
  );
}
