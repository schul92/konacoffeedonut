import { Metadata } from 'next';

const siteUrl = 'https://www.konacoffeedonut.com';

const meta = {
  en: {
    title: 'Mochi Donuts in Waikīkī, Honolulu: Where to Buy and Prices',
    description:
      'Mochi donuts in Waikīkī at 2142 Kalākaua Ave: $3.95 each, $11.25 for three, $22.50 for six. How to fill a mixed box and when the choice is widest.',
  },
  ja: {
    title: 'ワイキキのモチドーナツ｜買える場所と値段、味の選び方',
    description:
      'ワイキキでモチドーナツを買うなら2142 Kalākaua Aveへ。1個$3.95、3個$11.25、6個$22.50、12個$45.00。味の組み合わせ方と種類が多い時間帯も紹介。ビーチから徒歩約5分、毎日7時〜21時営業。',
  },
  ko: {
    title: '와이키키 모찌도넛 파는 곳과 가격, 맛 고르는 법',
    description:
      '와이키키 모찌도넛은 2142 Kalākaua Ave에서. 1개 $3.95, 3개 $11.25, 6개 $22.50, 12개 $45.00. 여러 맛으로 상자 채우는 법과 맛이 가장 다양한 시간을 정리했습니다. 매일 오전 7시~오후 9시.',
  },
  zh: {
    title: '威基基麻糬甜甜圈：哪里买、价格和口味搭配',
    description:
      '威基基麻糬甜甜圈，地址2142 Kalākaua Ave。1个$3.95，3个$11.25，6个$22.50，12个$45.00。介绍一盒怎么混搭口味、几点来选择最多。距海滩步行约5分钟，每天7点至21点营业。',
  },
  es: {
    title: 'Mochi donuts en Waikīkī: dónde comprarlos y precios',
    description:
      'Mochi donuts en Waikīkī, en 2142 Kalākaua Ave: $3.95 cada uno, $11.25 por tres, $22.50 por seis. Cómo armar una caja surtida y a qué hora hay más sabores.',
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
    es: 'es_ES',
  };

  return {
    title: t.title,
    description: t.description,
    keywords: [
      'best mochi donuts waikiki', 'mochi donuts waikiki', 'mochi donuts near me',
      'mochi donuts honolulu', 'pon de ring waikiki', 'rice flour donuts hawaii',
      'mochi donut flavors', 'ube mochi donut waikiki', 'chewy donuts waikiki',
      'モチドーナツ ワイキキ', 'ポンデリング ハワイ',
      '모찌도넛 와이키키', '와이키키 도넛 맛집', '麻糬甜甜圈 威基基',
    ],
    openGraph: {
      type: 'article',
      locale: localeMap[locale] || 'en_US',
      url: `${siteUrl}/${locale}/blog/best-mochi-donuts-waikiki`,
      siteName: 'Kona Coffee Donut',
      title: t.title,
      description: t.description,
      images: [
        {
          url: '/images/blog/best-mochi-donuts-waikiki.jpeg',
          width: 1200,
          height: 675,
          alt: 'Five mochi donuts on a plate (matcha, strawberry, dark chocolate, ube, cookies & creme) next to an iced coffee',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.title,
      description: t.description,
      images: ['/images/blog/best-mochi-donuts-waikiki.jpeg'],
    },
    alternates: {
      canonical: `${siteUrl}/${locale}/blog/best-mochi-donuts-waikiki`,
      languages: {
        'en-US': `${siteUrl}/en/blog/best-mochi-donuts-waikiki`,
        'ja-JP': `${siteUrl}/ja/blog/best-mochi-donuts-waikiki`,
        'ko-KR': `${siteUrl}/ko/blog/best-mochi-donuts-waikiki`,
        'zh-CN': `${siteUrl}/zh/blog/best-mochi-donuts-waikiki`,
        'es-ES': `${siteUrl}/es/blog/best-mochi-donuts-waikiki`,
        'x-default': `${siteUrl}/en/blog/best-mochi-donuts-waikiki`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default function BestMochiDonutsWaikikiLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
