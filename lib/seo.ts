import type { Metadata } from 'next';

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildPageMetadata({ title, description, path, keywords }: PageSeoInput): Metadata {
  const url = `https://www.digitacurve.com${path}`;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url,
      siteName: 'Digitacurve',
      title,
      description,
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
      title,
      description,
      images: ['/media/og-cover.png'],
    },
  };
}
