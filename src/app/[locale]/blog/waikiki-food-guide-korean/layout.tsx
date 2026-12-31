import { Metadata } from 'next';

const siteUrl = 'https://www.konacoffeedonut.com';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;

  const titles: Record<string, string> = {
    ko: '와이키키 커피 맛집과 카페: 메뉴, 가격, 주문 방법',
    en: 'Waikiki Cafe Guide for Korean Visitors: Menu and Prices',
    ja: 'ワイキキのカフェ案内：メニュー、値段、注文のしかた',
    zh: '威基基咖啡馆指南：点什么、多少钱、怎么点',
  };

  const descriptions: Record<string, string> = {
    ko: '와이키키 카페에서 라떼($6.35부터), 코나 커피($7.00), 말라사다, 아사이볼, 빙수를 주문하는 방법. 세금과 팁 계산, 해변 근처 카페 위치까지 정리했습니다. 매일 오전 7시부터.',
    en: 'What to order at a Waikiki cafe and what it costs: lattes from $6.35, Kona coffee, malasadas, açaí and shave ice, with tax and tips explained.',
    ja: 'ワイキキのカフェでの頼み方と値段。ラテ$6.35〜、コナコーヒー$7.00、マラサダ$3.95〜、アサイーボウル、かき氷。税金とチップの計算、ビーチに近いカフェの場所も。毎日7時開店。',
    zh: '威基基咖啡馆点单指南：拿铁$6.35起，科纳咖啡$7.00，马拉萨达$3.95起，还有巴西莓碗和刨冰。税和小费怎么算，海滩附近的咖啡馆在哪里。每天7点开门。',
  };

  const title = titles[locale] || titles.ko;
  const description = descriptions[locale] || descriptions.ko;

  const localeMap: Record<string, string> = {
    en: 'en_US',
    ja: 'ja_JP',
    ko: 'ko_KR',
    zh: 'zh_CN',
  };

  return {
    title,
    description,
    keywords: [
      '와이키키 커피 맛집',
      '와이키키 카페',
      '와이키키 커피숍',
      '와이키키 해변 카페',
      '하와이 말라사다 맛집',
      '와이키키 맛집 지도',
      '와이키키 맛집',
      '코나 커피',
      '와이키키 아사이볼',
      '와이키키 빙수',
      'waikiki cafe guide',
      'kona coffee waikiki',
      'malasada waikiki',
    ],
    openGraph: {
      type: 'article',
      locale: localeMap[locale] || 'ko_KR',
      url: `${siteUrl}/${locale}/blog/waikiki-food-guide-korean`,
      siteName: 'Kona Coffee Donut',
      title,
      description,
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: '와이키키 맛집 가이드 2026 - Waikiki Food Guide for Korean Tourists',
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
      canonical: `${siteUrl}/${locale}/blog/waikiki-food-guide-korean`,
      languages: {
        'ko-KR': `${siteUrl}/ko/blog/waikiki-food-guide-korean`,
        'en-US': `${siteUrl}/en/blog/waikiki-food-guide-korean`,
        'ja-JP': `${siteUrl}/ja/blog/waikiki-food-guide-korean`,
        'zh-CN': `${siteUrl}/zh/blog/waikiki-food-guide-korean`,
        'x-default': `${siteUrl}/ko/blog/waikiki-food-guide-korean`,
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

export default function WaikikiFoodGuideKoreanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
