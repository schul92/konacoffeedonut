import { Metadata } from 'next';

const siteUrl = 'https://www.konacoffeedonut.com';

const meta = {
  en: {
    title: 'Malasadas in Waikiki: From $3.95, Six Cream Fillings',
    description: 'Malasadas in Waikiki at 2142 Kalākaua Ave: classic $3.95, cream $4.95, packs of 3, 6 and 12, six fillings. Open 7 AM to 9 PM every day.',
  },
  ja: {
    title: 'ワイキキのマラサダ：おすすめと値段（1個$3.95から）',
    description: 'ワイキキビーチから徒歩約5分、カラカウア通り2142番地で買えるマラサダ。クラシック$3.95、クリーム入り$4.95、フィリング6種類と3・6・12個の値段、おすすめの頼み方。毎日7時〜21時営業。',
  },
  ko: {
    title: '와이키키 말라사다: 가격과 추천 메뉴 (1개 $3.95부터)',
    description: '와이키키 비치에서 걸어서 약 5분, 칼라카우아 2142번지에서 파는 말라사다. 클래식 $3.95, 크림 $4.95, 크림 맛 6가지와 3·6·12개 가격, 추천 주문. 매일 오전 7시~밤 9시.',
  },
  zh: {
    title: '威基基马拉萨达：哪里买、价格与口味（$3.95起）',
    description: '离威基基海滩步行约5分钟，卡拉卡瓦大道2142号就能买到马拉萨达。经典款$3.95，奶油夹心$4.95，6种夹心口味，3个、6个、12个装价格和点单建议。每天早上7点至晚上9点。',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;

  const t = meta[locale as keyof typeof meta] || meta.en;

  const localeMap: Record<string, string> = {
    en: 'en_US',
    ja: 'ja_JP',
    ko: 'ko_KR',
    zh: 'zh_CN',
  };

  return {
    title: t.title,
    description: t.description,
    keywords: [
      'malasadas waikiki', 'malasadas in waikiki', 'malasada waikiki', 'best malasadas waikiki',
      'where to get malasadas in waikiki', 'malasadas near me',
      'malasada', 'famous malasadas in honolulu', 'portuguese donut hawaii',
      'hawaiian malasada', 'ube malasada', 'coconut malasada',
      'custard malasada', 'malasada kalakaua', 'kona coffee donut',
      'best donuts waikiki', 'マラサダ', 'ワイキキ マラサダ', '말라사다', '马拉萨达',
    ],
    openGraph: {
      type: 'article',
      locale: localeMap[locale] || 'en_US',
      url: `${siteUrl}/${locale}/blog/best-malasadas-waikiki`,
      siteName: 'Kona Coffee Donut',
      title: t.title,
      description: t.description,
      images: [
        {
          url: '/images/blog/best-malasadas-waikiki.jpeg',
          width: 1200,
          height: 630,
          alt: 'Malasadas at Kona Coffee Donut? in Waikiki',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.title,
      description: t.description,
      images: ['/images/blog/best-malasadas-waikiki.jpeg'],
    },
    alternates: {
      canonical: `${siteUrl}/${locale}/blog/best-malasadas-waikiki`,
      languages: {
        'en-US': `${siteUrl}/en/blog/best-malasadas-waikiki`,
        'ja-JP': `${siteUrl}/ja/blog/best-malasadas-waikiki`,
        'ko-KR': `${siteUrl}/ko/blog/best-malasadas-waikiki`,
        'zh-CN': `${siteUrl}/zh/blog/best-malasadas-waikiki`,
        'x-default': `${siteUrl}/en/blog/best-malasadas-waikiki`,
      },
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
  };
}

export default function BestMalasadasWaikikiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
