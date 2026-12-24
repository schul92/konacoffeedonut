import { MetadataRoute } from 'next';
import { locales } from '@/i18n';
import { dailyCards as posts } from '@/lib/dailyPosts';
import refreshed from '../../content/blog-refreshed.json';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.konacoffeedonut.com';
  const defaultLastModified = new Date('2026-06-06T00:00:00.000Z');
  const routeLastModified: Record<string, Date> = {
    '': new Date('2026-11-02T00:00:00.000Z'), // meta + JSON-LD scope refresh
    '/menu': new Date('2026-06-27T00:00:00.000Z'), // menu-board price sync
    '/menu/kona-coffee': new Date('2026-06-27T00:00:00.000Z'),
    '/menu/bingsu': new Date('2026-06-27T00:00:00.000Z'),
    '/blog/what-is-bingsu': new Date('2026-06-09T00:00:00.000Z'),
    // Competitor-conquest batch (published Jun 26, 2026)
    '/blog/best-coffee-shops-waikiki': new Date('2026-06-26T00:00:00.000Z'),
    '/blog/island-vintage-vs-kona-coffee-donut': new Date('2026-06-26T00:00:00.000Z'),
    '/blog/kona-coffee-purveyors-vs-kona-coffee-donut': new Date('2026-06-26T00:00:00.000Z'),
    '/blog/honolulu-coffee-waikiki': new Date('2026-06-26T00:00:00.000Z'),
    '/blog/shaved-ice-in-korean': new Date('2026-07-14T00:00:00.000Z'),
    '/blog/bingsu-vs-shaved-ice-kakigori': new Date('2026-07-05T00:00:00.000Z'),
    '/blog/bingsu-origin-history': new Date('2026-07-05T00:00:00.000Z'),
    // Matcha / hojicha cluster (published Jul 1, 2026)
    '/blog/matcha-story-waikiki': new Date('2026-07-01T00:00:00.000Z'),
    '/blog/matcha-vs-hojicha-waikiki': new Date('2026-07-01T00:00:00.000Z'),
    '/blog/best-matcha-drinks-waikiki': new Date('2026-10-31T00:00:00.000Z'),
    '/blog/matcha-vs-coffee-waikiki': new Date('2026-07-01T00:00:00.000Z'),
    '/blog/matcha-benefits-waikiki': new Date('2026-07-01T00:00:00.000Z'),
    '/blog/iced-matcha-latte-waikiki': new Date('2026-07-01T00:00:00.000Z'),
    '/blog/hojicha-latte-waikiki': new Date('2026-07-01T00:00:00.000Z'),
    // Sep 2026 batch (published Sep 9, 2026)
    '/blog': new Date('2026-11-02T00:00:00.000Z'),
    '/blog/korean-corn-dog-honolulu-viral': new Date('2026-09-09T00:00:00.000Z'),
    '/blog/must-try-foods-waikiki': new Date('2026-09-09T00:00:00.000Z'),
    '/blog/best-poke-waikiki': new Date('2026-11-02T00:00:00.000Z'),
    // Daily blog (Sep 15, 2026)
    '/blog/late-night-dessert-waikiki': new Date('2026-10-31T00:00:00.000Z'),
    '/blog/what-is-ube-waikiki': new Date('2026-09-15T00:00:00.000Z'),
    '/blog/mochi-donut-vs-regular-donut': new Date('2026-09-15T00:00:00.000Z'),
    // Oct 2026 batch (published Oct 11, 2026)
    '/blog/malasada-ice-cream-sandwich-waikiki': new Date('2026-10-31T00:00:00.000Z'),
    '/blog/best-iced-drinks-waikiki': new Date('2026-10-11T00:00:00.000Z'),
    // Oct 2026 batch 2 (published Oct 15, 2026)
    '/blog/rainy-day-waikiki-cafe': new Date('2026-10-15T00:00:00.000Z'),
    '/blog/family-kids-cafe-waikiki': new Date('2026-10-31T00:00:00.000Z'),
    // Refreshed Oct 15, 2026 (POS prices + CTR titles)
    '/blog/best-malasadas-waikiki': new Date('2026-11-02T00:00:00.000Z'),
    '/blog/best-donuts-waikiki': new Date('2026-10-15T00:00:00.000Z'),
    // Oct 31, 2026: POS accuracy fixes + CTR titles
    '/bingsu-waikiki': new Date('2026-10-31T00:00:00.000Z'),
    '/blog/best-desserts-waikiki': new Date('2026-10-31T00:00:00.000Z'),
    '/blog/boba-waikiki': new Date('2026-11-02T00:00:00.000Z'),
    // Nov 2026 batch (published Oct 31, 2026)
    '/blog/waikiki-snacks-grab-and-go': new Date('2026-10-31T00:00:00.000Z'),
    '/blog/hawaii-omiyage-treats': new Date('2026-10-31T00:00:00.000Z'),
    // Nov 2 2026: gained internal links to the newest posts
    '/blog/coffee-near-waikiki-beach': new Date('2026-11-02T00:00:00.000Z'),
    '/blog/best-smoothies-waikiki': new Date('2026-11-02T00:00:00.000Z'),
    '/blog/musubi-waikiki': new Date('2026-11-02T00:00:00.000Z'),
    '/blog/what-is-a-malasada': new Date('2026-11-02T00:00:00.000Z'),
    '/blog/buy-kona-coffee-waikiki': new Date('2026-11-02T00:00:00.000Z'),
    // Nov 2026 batch 2 (published Nov 2, 2026)
    '/blog/spam-musubi-vs-onigiri': new Date('2026-11-02T00:00:00.000Z'),
    '/blog/thai-tea-waikiki': new Date('2026-11-02T00:00:00.000Z'),
    '/blog/what-is-lilikoi': new Date('2026-11-02T00:00:00.000Z'),
  };

  // Older posts rewritten by the daily blog: { "<slug>": "YYYY-MM-DD" }
  for (const [slug, day] of Object.entries(refreshed as Record<string, string>)) routeLastModified[`/blog/${slug}`] = new Date(day);

  const routes = [
    '',
    '/menu',
    '/about-kona-coffee',
    '/careers',
    '/faq',
    '/privacy-policy',
    '/terms-of-service',
    // SEO landing pages for high-value keywords
    '/fresh-donuts',
    '/gourmet-donuts',
    '/breakfast-waikiki',
    '/farm-to-donut',
    '/malasada-hawaii',
    '/bingsu-waikiki',
    '/korean-corn-dog-waikiki',
    '/mochi-donuts-waikiki',
    // Blog pages
    '/blog',
    '/blog/best-donuts-waikiki',
    '/blog/what-is-bingsu',
    '/blog/kona-coffee-guide',
    '/blog/korean-food-waikiki',
    '/blog/cheap-eats-waikiki',
    '/blog/malasada-vs-mochi-donut',
    '/blog/kona-coffee-chinese-guide',
    '/blog/best-desserts-waikiki',
    '/blog/waikiki-food-guide-korean',
    '/blog/waikiki-cafe-guide-japanese',
    // New revenue-focused blog posts (May 2026)
    '/blog/best-bingsu-waikiki',
    '/blog/mochi-donut-flavors-waikiki',
    '/blog/best-smoothies-waikiki',
    '/blog/where-to-try-kona-coffee-waikiki',
    '/blog/malasada-vs-mochi-donut-waikiki',
    '/blog/kona-affogato-waikiki',
    // Third batch (June 2026)
    '/blog/best-mochi-donuts-waikiki',
    // Menu-explainer batch (June 2026)
    '/blog/hawaiian-shave-ice',
    '/blog/what-is-a-malasada',
    '/blog/what-is-a-mochi-donut',
    '/blog/what-is-kona-coffee',
    '/blog/is-kona-coffee-worth-it',
    '/blog/best-kona-coffee-waikiki',
    '/blog/buy-kona-coffee-waikiki',
    '/blog/kona-coffee-and-donut-waikiki',
    '/blog/best-malasadas-waikiki',
    '/blog/matcha-mochi-donut-waikiki',
    '/blog/matcha-waikiki',
    '/blog/what-is-hojicha-waikiki',
    '/blog/strawberry-matcha-latte-waikiki',
    // Competitor-conquest batch (June 2026)
    '/blog/honolulu-coffee-waikiki',
    '/blog/best-coffee-shops-waikiki',
    '/blog/island-vintage-vs-kona-coffee-donut',
    '/blog/kona-coffee-purveyors-vs-kona-coffee-donut',
    // Bingsu cluster expansion (July 2026)
    '/blog/shaved-ice-in-korean',
    '/blog/bingsu-vs-shaved-ice-kakigori',
    '/blog/bingsu-origin-history',
    // Matcha / hojicha cluster (June 2026)
    '/blog/matcha-story-waikiki',
    '/blog/matcha-vs-hojicha-waikiki',
    '/blog/best-matcha-drinks-waikiki',
    '/blog/matcha-vs-coffee-waikiki',
    '/blog/matcha-benefits-waikiki',
    '/blog/iced-matcha-latte-waikiki',
    '/blog/hojicha-latte-waikiki',
    // Second batch (May 2026)
    '/blog/how-to-eat-bingsu',
    '/blog/best-budget-eats-waikiki',
    '/blog/best-acai-bowls-waikiki',
    '/blog/korean-corn-dog-waikiki-guide',
    '/blog/ube-mochi-donut-waikiki',
    // Third batch (August 2026)
    '/blog/best-breakfast-waikiki',
    '/blog/boba-waikiki',
    '/blog/musubi-waikiki',
    '/blog/coffee-near-waikiki-beach',
    // Sep 2026 batch
    '/blog/korean-corn-dog-honolulu-viral',
    '/blog/must-try-foods-waikiki',
    '/blog/best-poke-waikiki',
    // Daily blog (Sep 15, 2026)
    '/blog/late-night-dessert-waikiki',
    '/blog/what-is-ube-waikiki',
    '/blog/mochi-donut-vs-regular-donut',
    // Oct 2026 batch
    '/blog/malasada-ice-cream-sandwich-waikiki',
    '/blog/best-iced-drinks-waikiki',
    // Oct 2026 batch 2
    '/blog/rainy-day-waikiki-cafe',
    '/blog/family-kids-cafe-waikiki',
    // Nov 2026 batch
    '/blog/waikiki-snacks-grab-and-go',
    '/blog/hawaii-omiyage-treats',
    '/blog/spam-musubi-vs-onigiri',
    '/blog/thai-tea-waikiki',
    '/blog/what-is-lilikoi',
    // Individual menu item pages for SEO
    '/menu/mochi-donuts',
    '/menu/kona-coffee',
    '/menu/malasada',
    '/menu/bingsu',
    '/menu/acai-bowl',
    '/menu/korean-corn-dog',
  ];
  const sitemap: MetadataRoute.Sitemap = [];

  // Priority map for different routes
  const priorityMap: Record<string, number> = {
    '': 1.0,
    '/about-kona-coffee': 0.9,
    '/careers': 0.95, // Higher priority for job postings
    '/faq': 0.8,
    '/privacy-policy': 0.3,
    '/terms-of-service': 0.3,
    '/fresh-donuts': 0.85, // High-value SEO keyword page
    '/gourmet-donuts': 0.85, // High-value SEO keyword page
    '/breakfast-waikiki': 0.85, // High-value local SEO keyword page
    '/farm-to-donut': 0.8, // Story/brand page
    '/malasada-hawaii': 0.85, // High-value product SEO keyword page
    '/bingsu-waikiki': 0.85, // High-value product SEO keyword page
    '/korean-corn-dog-waikiki': 0.85, // High-value product SEO keyword page
    '/mochi-donuts-waikiki': 0.85, // High-value product SEO keyword page
    '/blog': 0.8,
    '/blog/best-donuts-waikiki': 0.85, // Blog post
    '/blog/what-is-bingsu': 0.85, // Blog post
    '/blog/kona-coffee-guide': 0.85,
    '/blog/korean-food-waikiki': 0.85,
    '/blog/cheap-eats-waikiki': 0.85,
    '/blog/malasada-vs-mochi-donut': 0.85,
    '/blog/kona-coffee-chinese-guide': 0.85,
    '/blog/best-desserts-waikiki': 0.85,
    '/blog/waikiki-food-guide-korean': 0.85,
    '/blog/waikiki-cafe-guide-japanese': 0.85,
    '/blog/best-bingsu-waikiki': 0.9, // High-priority revenue post
    '/blog/mochi-donut-flavors-waikiki': 0.9,
    '/blog/best-smoothies-waikiki': 0.85,
    '/blog/where-to-try-kona-coffee-waikiki': 0.9,
    '/blog/malasada-vs-mochi-donut-waikiki': 0.85,
    '/blog/kona-affogato-waikiki': 0.8,
    '/blog/best-mochi-donuts-waikiki': 0.9, // buyer-intent: "best mochi donuts waikiki"
    '/blog/hawaiian-shave-ice': 0.85,
    '/blog/what-is-a-malasada': 0.85,
    '/blog/what-is-a-mochi-donut': 0.85,
    '/blog/what-is-kona-coffee': 0.85,
    '/blog/is-kona-coffee-worth-it': 0.85,
    '/blog/best-kona-coffee-waikiki': 0.9,
    '/blog/buy-kona-coffee-waikiki': 0.85,
    '/blog/kona-coffee-and-donut-waikiki': 0.9,
    '/blog/best-malasadas-waikiki': 0.9,
    '/blog/matcha-mochi-donut-waikiki': 0.85,
    '/blog/matcha-waikiki': 0.9,
    '/blog/what-is-hojicha-waikiki': 0.85,
    '/blog/strawberry-matcha-latte-waikiki': 0.85,
    '/blog/honolulu-coffee-waikiki': 0.9, // conquest: Honolulu Coffee (we pour their beans)
    '/blog/best-coffee-shops-waikiki': 0.9, // "best coffee waikiki" — beats all 3 rivals
    '/blog/island-vintage-vs-kona-coffee-donut': 0.9, // conquest: Island Vintage / açaí
    '/blog/kona-coffee-purveyors-vs-kona-coffee-donut': 0.9, // conquest: Purveyors / best kona coffee
    '/blog/bingsu-vs-shaved-ice-kakigori': 0.9, // captures 'bingsu vs shaved ice' cluster
    '/blog/bingsu-origin-history': 0.9, // captures 'bingsu origin' 234 impr @ pos 5.6
    '/blog/matcha-story-waikiki': 0.85, // matcha cluster
    '/blog/matcha-vs-hojicha-waikiki': 0.85,
    '/blog/best-matcha-drinks-waikiki': 0.9, // buyer: best matcha waikiki
    '/blog/matcha-vs-coffee-waikiki': 0.85,
    '/blog/matcha-benefits-waikiki': 0.85,
    '/blog/iced-matcha-latte-waikiki': 0.9, // buyer: iced matcha latte
    '/blog/hojicha-latte-waikiki': 0.85, // builds under-ordered hojicha
    '/blog/how-to-eat-bingsu': 0.9, // captures 1,464 mo "how to eat bingsu" impressions
    '/blog/best-budget-eats-waikiki': 0.9, // pos #1 for "best places to eat in waikiki on a budget"
    '/blog/best-acai-bowls-waikiki': 0.85,
    '/blog/korean-corn-dog-waikiki-guide': 0.85,
    '/blog/best-breakfast-waikiki': 0.85,
    '/blog/boba-waikiki': 0.85,
    '/blog/musubi-waikiki': 0.85,
    '/blog/coffee-near-waikiki-beach': 0.85,
    '/blog/korean-corn-dog-honolulu-viral': 0.85,
    '/blog/must-try-foods-waikiki': 0.9,
    '/blog/best-poke-waikiki': 0.85,
    '/blog/late-night-dessert-waikiki': 0.85,
    '/blog/what-is-ube-waikiki': 0.85,
    '/blog/mochi-donut-vs-regular-donut': 0.85,
    '/blog/malasada-ice-cream-sandwich-waikiki': 0.9,
    '/blog/best-iced-drinks-waikiki': 0.85,
    '/blog/rainy-day-waikiki-cafe': 0.85,
    '/blog/family-kids-cafe-waikiki': 0.85,
    '/blog/waikiki-snacks-grab-and-go': 0.85,
    '/blog/hawaii-omiyage-treats': 0.85,
    '/blog/spam-musubi-vs-onigiri': 0.85,
    '/blog/thai-tea-waikiki': 0.85,
    '/blog/what-is-lilikoi': 0.85,
    '/blog/ube-mochi-donut-waikiki': 0.85,
    '/menu': 0.8,
    '/menu/mochi-donuts': 0.85,
    '/menu/kona-coffee': 0.85,
    '/menu/malasada': 0.85,
    '/menu/bingsu': 0.8,
    '/menu/acai-bowl': 0.8,
    '/menu/korean-corn-dog': 0.8,
  };

  // Change frequency map
  const changeFreqMap: Record<string, 'daily' | 'weekly' | 'monthly'> = {
    '': 'daily',
    '/about-kona-coffee': 'weekly',
    '/careers': 'daily', // Job postings change frequently
    '/faq': 'monthly',
    '/privacy-policy': 'monthly',
    '/terms-of-service': 'monthly',
    '/fresh-donuts': 'weekly',
    '/gourmet-donuts': 'weekly',
    '/breakfast-waikiki': 'weekly',
    '/farm-to-donut': 'monthly',
    '/malasada-hawaii': 'weekly',
    '/bingsu-waikiki': 'weekly',
    '/korean-corn-dog-waikiki': 'weekly',
    '/mochi-donuts-waikiki': 'weekly',
    '/blog': 'weekly',
    '/blog/best-donuts-waikiki': 'weekly',
    '/blog/what-is-bingsu': 'weekly',
    '/blog/kona-coffee-guide': 'weekly',
    '/blog/korean-food-waikiki': 'weekly',
    '/blog/cheap-eats-waikiki': 'weekly',
    '/blog/malasada-vs-mochi-donut': 'weekly',
    '/blog/kona-coffee-chinese-guide': 'weekly',
    '/blog/best-desserts-waikiki': 'weekly',
    '/blog/waikiki-food-guide-korean': 'weekly',
    '/blog/waikiki-cafe-guide-japanese': 'weekly',
    '/blog/best-bingsu-waikiki': 'weekly',
    '/blog/mochi-donut-flavors-waikiki': 'weekly',
    '/blog/best-smoothies-waikiki': 'weekly',
    '/blog/where-to-try-kona-coffee-waikiki': 'weekly',
    '/blog/malasada-vs-mochi-donut-waikiki': 'weekly',
    '/blog/kona-affogato-waikiki': 'weekly',
    '/blog/best-mochi-donuts-waikiki': 'weekly',
    '/blog/honolulu-coffee-waikiki': 'weekly',
    '/blog/best-coffee-shops-waikiki': 'weekly',
    '/blog/island-vintage-vs-kona-coffee-donut': 'weekly',
    '/blog/kona-coffee-purveyors-vs-kona-coffee-donut': 'weekly',
    '/blog/bingsu-vs-shaved-ice-kakigori': 'weekly',
    '/blog/bingsu-origin-history': 'weekly',
    '/blog/matcha-story-waikiki': 'weekly',
    '/blog/matcha-vs-hojicha-waikiki': 'weekly',
    '/blog/best-matcha-drinks-waikiki': 'weekly',
    '/blog/matcha-vs-coffee-waikiki': 'weekly',
    '/blog/matcha-benefits-waikiki': 'weekly',
    '/blog/iced-matcha-latte-waikiki': 'weekly',
    '/blog/hojicha-latte-waikiki': 'weekly',
    '/blog/how-to-eat-bingsu': 'weekly',
    '/blog/best-budget-eats-waikiki': 'weekly',
    '/blog/best-acai-bowls-waikiki': 'weekly',
    '/blog/korean-corn-dog-waikiki-guide': 'weekly',
    '/blog/best-breakfast-waikiki': 'weekly',
    '/blog/boba-waikiki': 'weekly',
    '/blog/musubi-waikiki': 'weekly',
    '/blog/coffee-near-waikiki-beach': 'weekly',
    '/blog/korean-corn-dog-honolulu-viral': 'weekly',
    '/blog/must-try-foods-waikiki': 'weekly',
    '/blog/best-poke-waikiki': 'weekly',
    '/blog/late-night-dessert-waikiki': 'weekly',
    '/blog/what-is-ube-waikiki': 'weekly',
    '/blog/mochi-donut-vs-regular-donut': 'weekly',
    '/blog/malasada-ice-cream-sandwich-waikiki': 'weekly',
    '/blog/best-iced-drinks-waikiki': 'weekly',
    '/blog/rainy-day-waikiki-cafe': 'weekly',
    '/blog/family-kids-cafe-waikiki': 'weekly',
    '/blog/waikiki-snacks-grab-and-go': 'weekly',
    '/blog/hawaii-omiyage-treats': 'weekly',
    '/blog/spam-musubi-vs-onigiri': 'weekly',
    '/blog/thai-tea-waikiki': 'weekly',
    '/blog/what-is-lilikoi': 'weekly',
    '/blog/ube-mochi-donut-waikiki': 'weekly',
    '/menu': 'weekly',
    '/menu/mochi-donuts': 'weekly',
    '/menu/kona-coffee': 'weekly',
    '/menu/malasada': 'weekly',
    '/menu/bingsu': 'weekly',
    '/menu/acai-bowl': 'weekly',
    '/menu/korean-corn-dog': 'weekly',
  };

  // Blog POST bodies are translated only into en/ja/ko/zh — the /blog index and
  // every other route (home, /menu, /menu/*, landing pages) are fully localized
  // incl. Spanish. So /es/blog/<slug> falls back to English and would be a
  // duplicate of /en/blog/<slug>. Don't list those es URLs (the post pages
  // already omit es from their hreflang); this keeps the sitemap and the pages'
  // canonical/hreflang signals consistent and avoids duplicate-content flags.
  const isBlogPost = (route: string) => route.startsWith('/blog/');
  // Landing pages whose copy is English on every locale: only /en is canonical.
  const englishOnly = new Set(['/fresh-donuts', '/gourmet-donuts']);
  const localesForRoute = (route: string) =>
    englishOnly.has(route)
      ? locales.filter((loc) => loc === 'en')
      : isBlogPost(route) ? locales.filter((loc) => loc !== 'es') : [...locales];

  // Add all routes for each (translated) locale with enhanced metadata
  routes.forEach((route) => {
    const routeLocales = localesForRoute(route);
    const languageAlternates = Object.fromEntries(
      routeLocales.map((loc) => [loc, `${baseUrl}/${loc}${route}`])
    );
    languageAlternates['x-default'] = `${baseUrl}/en${route}`;

    routeLocales.forEach((locale) => {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: routeLastModified[route] || defaultLastModified,
        changeFrequency: changeFreqMap[route] || 'weekly',
        priority: priorityMap[route] || 0.8,
        alternates: {
          languages: languageAlternates,
        },
      });
    });
  });

  // Daily posts (content/blog/*.json) are written in all five languages, Spanish included.
  for (const post of posts) {
    const languages = Object.fromEntries([...locales, 'x-default'].map((l) => [l, `${baseUrl}/${l === 'x-default' ? 'en' : l}/blog/${post.slug}`]));
    for (const locale of locales)
      sitemap.push({
        url: `${baseUrl}/${locale}/blog/${post.slug}`,
        lastModified: new Date(post.updated ?? post.date),
        changeFrequency: 'weekly',
        priority: 0.85,
        alternates: { languages },
      });
  }
  if (posts[0]) for (const e of sitemap) if (/\/\w\w(\/blog)?$/.test(e.url)) e.lastModified = new Date(posts[0].date);

  // Note: Anchor-linked sections (#menu, #location, #about) are NOT included
  // in sitemap as they share the same canonical URL as their parent pages,
  // which causes SEO issues (non-canonical pages in sitemap).

  return sitemap;
}
