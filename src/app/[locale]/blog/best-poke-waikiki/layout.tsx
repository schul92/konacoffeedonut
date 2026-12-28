import { Metadata } from 'next';

const siteUrl = 'https://www.konacoffeedonut.com';
const slug = 'best-poke-waikiki';
const image = '/images/blog/best-poke-waikiki.jpg';

const meta = {
  en: {
    title: 'Best Poke in Waikiki: Where to Buy It and What to Order',
    description:
      'Where to get a poke bowl or poke by the pound in Waikiki: counters with addresses, which style to order first, and how to keep it cold at the beach.',
  },
  ja: {
    title: 'ワイキキのポケおすすめ：買えるお店の住所と頼み方',
    description:
      'ワイキキでポケボウルや量り売りのポケが買えるお店を住所つきで紹介。初めてなら醤油アヒから。英語での頼み方、ビーチで食べるときの注意、日曜に買えるお店もまとめました。',
  },
  ko: {
    title: '와이키키 포케 맛집: 파는 곳 주소와 주문하는 법',
    description:
      '와이키키에서 포케볼과 무게 단위 포케를 파는 곳을 주소와 함께 정리했습니다. 처음 먹기 좋은 맛, 영어 주문 표현, 해변에서 먹을 때 주의할 점, 일요일에 여는 곳까지.',
  },
  zh: {
    title: '威基基哪里吃poke：店铺地址、口味和点单方法',
    description:
      '威基基哪里能买到poke盖饭和按磅卖的poke：店铺地址、第一次该点哪种口味、用英语怎么点、带去海滩要注意什么，还有周日开门的店。',
  },
  es: {
    title: 'El mejor poke en Waikiki: dónde comprarlo y qué pedir',
    description:
      'Dónde comer un poke bowl o comprar poke por libra en Waikiki: direcciones, qué sabor pedir primero, cómo pedir en inglés y cómo llevarlo a la playa.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = meta[locale as keyof typeof meta] || meta.en;
  const localeMap: Record<string, string> = { en: 'en_US', ja: 'ja_JP', ko: 'ko_KR', zh: 'zh_CN', es: 'es_ES' };
  return {
    title: t.title,
    description: t.description,
    keywords: [
      'best poke waikiki', 'poke waikiki', 'poke near me waikiki', 'best poke honolulu', 'ahi poke waikiki',
      'poke bowl waikiki', 'hawaiian poke vs poke bowl', 'ono seafood', 'maguro brothers', 'foodland poke',
      'ワイキキ ポケ', '와이키키 포케', '威基基 poke',
    ],
    openGraph: {
      type: 'article',
      locale: localeMap[locale] || 'en_US',
      url: `${siteUrl}/${locale}/blog/${slug}`,
      siteName: 'Kona Coffee Donut',
      title: t.title,
      description: t.description,
      publishedTime: '2026-09-09T00:00:00+00:00',
      images: [{ url: image, width: 1376, height: 768, alt: t.title }],
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.description, images: [image] },
    alternates: {
      canonical: `${siteUrl}/${locale}/blog/${slug}`,
      languages: {
        'en-US': `${siteUrl}/en/blog/${slug}`,
        'ja-JP': `${siteUrl}/ja/blog/${slug}`,
        'ko-KR': `${siteUrl}/ko/blog/${slug}`,
        'zh-CN': `${siteUrl}/zh/blog/${slug}`,
        'es-ES': `${siteUrl}/es/blog/${slug}`,
        'x-default': `${siteUrl}/en/blog/${slug}`,
      },
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
