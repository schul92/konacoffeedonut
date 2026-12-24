import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Enable image optimization for better performance
    unoptimized: false,
    remotePatterns: [],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  compress: true,
  poweredByHeader: false,
  // Target modern browsers to reduce polyfills and bundle size
  compiler: {
    // Remove console.log in production
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Generate sitemap and robots.txt automatically
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  // Public ordering entry point (linked from Google Business Profile, print,
  // etc). Non-permanent so the provider can change without browsers caching
  // the old target. Keep the URL in sync with src/lib/orderLinks.ts.
  async redirects() {
    const orderOnlineUrl = 'https://kona-coffee-donut-honolulu.cloveronline.com';
    // Pages merged on 2026-12-24: each said the same as a stronger page and Google had left most of them out.
    const merged = {
      'fresh-donuts': 'menu/mochi-donuts',
      'gourmet-donuts': 'menu/mochi-donuts',
      'malasada-hawaii': 'menu/malasada',
      'breakfast-waikiki': 'blog/best-breakfast-waikiki',
      'farm-to-donut': 'about-kona-coffee',
    };
    return [
      ...Object.entries(merged).map(([from, to]) => ({ source: `/:locale(en|ja|ko|zh|es)/${from}`, destination: `/:locale/${to}`, permanent: true })),
      { source: '/order', destination: orderOnlineUrl, permanent: false },
      { source: '/:locale(en|ja|ko|zh|es)/order', destination: orderOnlineUrl, permanent: false },
    ];
  },
};

export default withNextIntl(nextConfig);
