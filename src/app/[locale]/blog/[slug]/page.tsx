import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import RevenueBlogPost, { type BlogContent, type Locale } from '@/components/RevenueBlogPost';
import { dailyCards, dailyPost } from '@/lib/dailyPosts';

export const dynamicParams = false;
export const generateStaticParams = () => dailyCards.map(({ slug }) => ({ slug }));

const SITE = 'https://www.konacoffeedonut.com';
const HREFLANG: Record<Locale, string> = { en: 'en-US', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN', es: 'es-ES' };
const LABELS: Record<Locale, { menu: string; directions: string; visit: string; call: string; published: string; read: (m: number) => string }> = {
  en: { menu: 'See the Full Menu', directions: 'Get Directions', visit: 'Visit Us Today', call: 'Call (808) 260-1835', published: 'Published', read: (m) => `${m} min read` },
  ja: { menu: 'メニューを見る', directions: '行き方を確認', visit: '今日来店', call: '電話 (808) 260-1835', published: '公開日', read: (m) => `読了${m}分` },
  ko: { menu: '메뉴 보기', directions: '길찾기', visit: '오늘 방문하기', call: '전화 (808) 260-1835', published: '발행', read: (m) => `${m}분 분량` },
  zh: { menu: '查看菜单', directions: '获取路线', visit: '今天就来', call: '致电 (808) 260-1835', published: '发布于', read: (m) => `阅读约${m}分钟` },
  es: { menu: 'Ver el menú', directions: 'Cómo llegar', visit: 'Visítanos hoy', call: 'Llamar (808) 260-1835', published: 'Publicado', read: (m) => `${m} min de lectura` },
};
type Params = { params: Promise<{ locale: string; slug: string }> };
const asLocale = (l: string) => (l in HREFLANG ? l : 'en') as Locale;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const post = await dailyPost(slug);
  if (!post) return {};
  const { title, description } = post.text[locale];
  const image = `/images/blog/${slug}.jpeg`;
  return {
    title,
    description,
    keywords: post.keywords,
    openGraph: {
      type: 'article',
      locale: HREFLANG[locale].replace('-', '_'),
      url: `${SITE}/${locale}/blog/${slug}`,
      siteName: 'Kona Coffee Donut',
      title,
      description,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      images: [{ url: image, width: 1200, height: 675, alt: post.imageAlt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    alternates: {
      canonical: `${SITE}/${locale}/blog/${slug}`,
      languages: {
        ...Object.fromEntries(Object.entries(HREFLANG).map(([k, tag]) => [tag, `${SITE}/${k}/blog/${slug}`])),
        'x-default': `${SITE}/en/blog/${slug}`,
      },
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default async function DailyPostPage({ params }: Params) {
  const { locale: l, slug } = await params;
  const locale = asLocale(l);
  const post = await dailyPost(slug);
  if (!post) notFound();
  const c = post.text[locale];
  const label = LABELS[locale];
  const body = JSON.stringify([c.intro, c.sections, c.faq]);
  const minutes = Math.max(3, Math.round(locale === 'en' || locale === 'es' ? body.split(/\s+/).length / 210 : body.length / 450));
  const date = new Intl.DateTimeFormat(HREFLANG[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${post.date}T00:00:00Z`));
  const content: BlogContent = {
    hero: { title: c.h1, subtitle: c.subtitle, badge: c.badge, date: `${label.published} ${date}`, readTime: label.read(minutes) },
    intro: c.intro,
    visitCTA: { ...c.cta, menuLabel: label.menu, directionsLabel: label.directions },
    sections: c.sections,
    faq: c.faq,
    finalCTA: { ...c.final, visitLabel: label.visit, callLabel: label.call },
  };
  return (
    <RevenueBlogPost
      locale={locale}
      config={{
        slug,
        imageSrc: `/images/blog/${slug}.jpeg`,
        imageAlt: post.imageAlt,
        schemaHeadline: c.title,
        schemaDescription: c.description,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        related: post.related,
        sources: post.sources,
      }}
      content={content}
    />
  );
}
