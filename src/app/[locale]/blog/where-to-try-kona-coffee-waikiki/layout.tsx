import { Metadata } from 'next';

const siteUrl = 'https://www.konacoffeedonut.com';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const titles: Record<string, string> = {
    en: 'Kona Coffee in Waikiki: Where to Drink It and What to Order',
    ja: 'コナコーヒーをワイキキで飲むなら：値段と100%コナの見分け方',
    ko: '하와이 와이키키 코나커피: 마실 곳, 가격, 100% 코나 구별법',
    zh: '威基基科纳咖啡：哪里喝、多少钱、怎么认100%科纳',
    es: 'Café Kona en Waikiki: dónde tomarlo, precios y qué pedir',
  };
  const descriptions: Record<string, string> = {
    en: 'Kona coffee in Waikiki from 7 AM at 2142 Kalākaua Ave: a cup is $7.00, cold brew from $6.95, pour over from $10.95. How to tell 100% Kona from a blend.',
    ja: 'ワイキキビーチから徒歩約5分、カラカウア通りのKona Coffee Donut。コナコーヒー1杯$7.00、コールドブリュー$6.95から、プアオーバー$10.95から。100%コナとブレンドの見分け方も紹介。毎日朝7時〜夜9時。',
    ko: '칼라카우아 거리 Kona Coffee Donut. 코나커피 한 잔 $7.00, 콜드브루 $6.95부터, 푸어오버 $10.95부터. 메뉴판에서 100% 코나 구별하는 법까지. 와이키키 비치에서 걸어서 약 5분, 매일 아침 7시~밤 9시.',
    zh: '卡拉考阿大道2142号 Kona Coffee Donut。科纳咖啡一杯$7.00，冷萃$6.95起，手冲$10.95起。教你从菜单上分辨100%科纳和拼配。距威基基海滩步行约5分钟，每天早7点到晚9点。',
    es: 'Kona Coffee Donut, 2142 Kalākaua Ave. Taza de café Kona a $7.00, cold brew desde $6.95 y pour over desde $10.95. Cómo reconocer el 100% Kona. De 7 AM a 9 PM.',
  };
  const title = titles[locale] || titles.en;
  const description = descriptions[locale] || descriptions.en;
  const localeMap: Record<string, string> = { en: 'en_US', ja: 'ja_JP', ko: 'ko_KR', zh: 'zh_CN', es: 'es_ES' };
  return {
    title,
    description,
    keywords: [
      'kona coffee waikiki',
      'where to get kona coffee',
      'kona coffee near me',
      'real kona coffee',
      'honolulu coffee waikiki',
      'kona coffee shop near me',
      'authentic hawaiian coffee',
      'pour over kona coffee',
      'kona coffee beans waikiki',
    ],
    openGraph: {
      type: 'article',
      locale: localeMap[locale] || 'en_US',
      url: `${siteUrl}/${locale}/blog/where-to-try-kona-coffee-waikiki`,
      siteName: 'Kona Coffee Donut',
      title,
      description,
      images: [{ url: '/images/blog/where-to-try-kona-coffee-waikiki.jpeg', width: 1200, height: 675, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/blog/where-to-try-kona-coffee-waikiki.jpeg'] },
    alternates: {
      canonical: `${siteUrl}/${locale}/blog/where-to-try-kona-coffee-waikiki`,
      languages: {
        'en-US': `${siteUrl}/en/blog/where-to-try-kona-coffee-waikiki`,
        'ja-JP': `${siteUrl}/ja/blog/where-to-try-kona-coffee-waikiki`,
        'ko-KR': `${siteUrl}/ko/blog/where-to-try-kona-coffee-waikiki`,
        'zh-CN': `${siteUrl}/zh/blog/where-to-try-kona-coffee-waikiki`,
        'x-default': `${siteUrl}/en/blog/where-to-try-kona-coffee-waikiki`,
      },
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
