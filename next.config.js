/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/about', destination: '/company/contact', permanent: true },
      { source: '/about-us', destination: '/company/contact', permanent: true },
      { source: '/contact', destination: '/company/contact', permanent: true },
      { source: '/contact-us', destination: '/company/contact', permanent: true },
      { source: '/services', destination: '/web-development', permanent: true },
      { source: '/services/web-development', destination: '/web-development', permanent: true },
      { source: '/services/digital-marketing', destination: '/digital-marketing', permanent: true },
      { source: '/services/app-development', destination: '/app-development', permanent: true },
      { source: '/work', destination: '/portfolio', permanent: true },
      { source: '/case-studies', destination: '/portfolio', permanent: true },
      { source: '/projects', destination: '/portfolio', permanent: true },
      { source: '/home', destination: '/', permanent: true },
      { source: '/index', destination: '/', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/solutions', destination: '/web-development', permanent: true },
      { source: '/performance-marketing.php', destination: '/performance-marketing', permanent: true },
      { source: '/performance-marketing.html', destination: '/performance-marketing', permanent: true },
      { source: '/performance-marketing/index.html', destination: '/performance-marketing', permanent: true },
      { source: '/blogs.html', destination: '/blog', permanent: true },
      { source: '/performance-marketing/blogs.html', destination: '/blog', permanent: true },
      { source: '/builder.html', destination: '/solutions/real-estate', permanent: true },
      { source: '/real-estate.html', destination: '/solutions/real-estate', permanent: true },
      { source: '/performance-marketing/builder.html', destination: '/solutions/real-estate', permanent: true },
      { source: '/performance-marketing/real-estate.html', destination: '/solutions/real-estate', permanent: true },
      { source: '/e-commerce.html', destination: '/web-development', permanent: true },
      { source: '/performance-marketing/e-commerce.html', destination: '/web-development', permanent: true },
      { source: '/travel-company.html', destination: '/solutions/travel-tourism', permanent: true },
      { source: '/performance-marketing/travel-company.html', destination: '/solutions/travel-tourism', permanent: true },
      { source: '/privacy.html', destination: '/privacy', permanent: true },
      { source: '/performance-marketing/privacy.html', destination: '/privacy', permanent: true },
      { source: '/terms.html', destination: '/terms', permanent: true },
      { source: '/performance-marketing/terms.html', destination: '/terms', permanent: true },
      { source: '/thank-you.html', destination: '/thank-you', permanent: true },
      { source: '/performance-marketing/thank-you.html', destination: '/thank-you', permanent: true },
    ];
  },
};

module.exports = nextConfig;
