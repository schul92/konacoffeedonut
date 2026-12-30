import { Metadata } from 'next';

const siteUrl = 'https://www.konacoffeedonut.com';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const titles: Record<string, string> = {
    en: 'Best Acai Bowl in Waikiki? 3 Bowls, Toppings and Prices',
    ja: 'ワイキキのアサイーボウルおすすめ3種：具材・値段・営業時間',
    ko: '와이키키 아사이볼 맛집 찾는다면: 3가지 메뉴와 토핑, 가격',
    zh: '威基基巴西莓碗怎么选：3款配料、价格与营业时间',
    es: 'Acai bowl en Waikiki: 3 opciones, ingredientes y precios',
  };
  const descriptions: Record<string, string> = {
    en: 'Three acai bowls at 2142 Kalākaua Ave, Waikiki, from $14.95 each. See the base and toppings, which suits breakfast or dessert. Open daily 7 AM to 9 PM.',
    ja: 'ワイキキのカラカウア通り2142番地で食べられるアサイーボウル3種、各$14.95から。ベースと具材、朝食向きとデザート向きの選び方を紹介。毎日7時〜21時、ビーチから徒歩約5分。',
    ko: '와이키키 칼라카우아 2142번지 아사이볼 3가지, 각 $14.95부터. 베이스와 토핑, 아침용과 디저트용 고르는 법을 정리했습니다. 매일 오전 7시~오후 9시, 해변에서 걸어서 약 5분.',
    zh: '威基基卡拉卡瓦大道2142号的三款巴西莓碗，每碗$14.95起。看清底料和配料，早餐选哪款、甜品选哪款。每天7点至21点营业，离海滩步行约5分钟。',
    es: 'Tres acai bowls en 2142 Kalākaua Ave, Waikiki, desde $14.95 cada uno. Qué base y toppings llevan, cuál elegir para desayunar y cuál de postre. De 7 AM a 9 PM.',
  };
  const title = titles[locale] || titles.en;
  const description = descriptions[locale] || descriptions.en;
  const localeMap: Record<string, string> = { en: 'en_US', ja: 'ja_JP', ko: 'ko_KR', zh: 'zh_CN', es: 'es_ES' };
  return {
    title, description,
    keywords: [
      'best acai bowl waikiki', 'acai bowl waikiki', 'acai bowl honolulu',
      'best acai bowl waikiki beach', 'acai bowl waikiki open now', 'acai near me waikiki',
      'ワイキキ アサイーボウル', '와이키키 아사이볼',
    ],
    openGraph: {
      type: 'article', locale: localeMap[locale] || 'en_US',
      url: `${siteUrl}/${locale}/blog/best-acai-bowls-waikiki`,
      siteName: 'Kona Coffee Donut', title, description,
      images: [{ url: '/images/blog/best-desserts-waikiki.png', width: 1200, height: 675, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/blog/best-desserts-waikiki.png'] },
    alternates: {
      canonical: `${siteUrl}/${locale}/blog/best-acai-bowls-waikiki`,
      languages: {
        'en-US': `${siteUrl}/en/blog/best-acai-bowls-waikiki`,
        'ja-JP': `${siteUrl}/ja/blog/best-acai-bowls-waikiki`,
        'ko-KR': `${siteUrl}/ko/blog/best-acai-bowls-waikiki`,
        'zh-CN': `${siteUrl}/zh/blog/best-acai-bowls-waikiki`,
        'x-default': `${siteUrl}/en/blog/best-acai-bowls-waikiki`,
      },
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
