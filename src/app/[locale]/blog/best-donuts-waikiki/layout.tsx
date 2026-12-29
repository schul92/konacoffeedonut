import { Metadata } from 'next';

const siteUrl = 'https://www.konacoffeedonut.com';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<string, string> = {
    en: 'Donuts in Waikiki: Mochi Donuts & Malasadas, Prices & Hours',
    ja: 'ワイキキ ドーナツのおすすめ｜モチドーナツ・マラサダの値段 | Kona Coffee Donut?',
    ko: '와이키키 도넛｜모찌 도넛·말라사다 가격과 영업시간 | Kona Coffee Donut?',
    zh: '威基基甜甜圈｜麻糬甜甜圈・马拉萨达价格与营业时间 | Kona Coffee Donut?',
  };
  const descriptions: Record<string, string> = {
    en: 'Mochi donuts and malasadas on Kalākaua Ave in Waikīkī from $3.95, 12 for $45. Open 7 AM to 9 PM daily, a 5-minute walk from the beach. Prices for 1, 3, 6, 12.',
    ja: 'ワイキキのKona Coffee Donut?ではモチドーナツとマラサダが1個$3.95から、12個$45。毎日朝7時〜夜9時営業、ビーチまで徒歩5分。ホノルルの老舗ベーカリーも紹介。',
    ko: '와이키키 Kona Coffee Donut?의 모찌 도넛과 말라사다는 1개 $3.95부터, 12개 $45. 매일 오전 7시~오후 9시, 해변까지 걸어서 5분. 개수별 가격을 정리했습니다.',
    zh: '威基基Kona Coffee Donut?的麻糬甜甜圈和马拉萨达单个$3.95起，12个$45。每天早上7点到晚上9点营业，步行到海滩5分钟。附1、3、6、12个的价格。',
  };
  const title = titles[locale] || titles.en;
  const description = descriptions[locale] || descriptions.en;

  const localeMap: Record<string, string> = {
    en: 'en_US',
    ja: 'ja_JP',
    ko: 'ko_KR',
    zh: 'zh_CN',
    es: 'es_ES',
  };

  return {
    title,
    description,
    keywords: [
      'donuts waikiki',
      'waikiki donuts',
      'donuts near me',
      'mochi donuts honolulu',
      'famous donuts in waikiki',
      'mochi donuts waikiki',
      'malasada waikiki',
      'malasada ice cream sandwich',
      'donut shops near waikiki beach',
      'ハワイ ドーナツ 有名',
      'ワイキキ ドーナツ おすすめ',
      'ワイキキ ドーナツ',
      '와이키키 도넛',
      '威基基甜甜圈',
    ],
    openGraph: {
      type: 'article',
      locale: localeMap[locale] || 'en_US',
      url: `${siteUrl}/${locale}/blog/best-donuts-waikiki`,
      siteName: 'Kona Coffee Donut',
      title,
      description,
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: 'Mochi donuts and malasadas at Kona Coffee Donut? in Waikiki',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.jpg'],
    },
    alternates: {
      canonical: `${siteUrl}/${locale}/blog/best-donuts-waikiki`,
      languages: {
        'en-US': `${siteUrl}/en/blog/best-donuts-waikiki`,
        'ja-JP': `${siteUrl}/ja/blog/best-donuts-waikiki`,
        'ko-KR': `${siteUrl}/ko/blog/best-donuts-waikiki`,
        'zh-CN': `${siteUrl}/zh/blog/best-donuts-waikiki`,
        'x-default': `${siteUrl}/en/blog/best-donuts-waikiki`,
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

export default function BestDonutsWaikikiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
