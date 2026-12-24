import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import titles from '../../content/post-titles.json';
import { dailyCards, dailyPost } from '@/lib/dailyPosts';
import { DETAIL_LOCALES, UI, detail } from '@/lib/menuDetail';

const SITE = 'https://www.konacoffeedonut.com';
const MAPS = 'https://maps.google.com/?q=2142+Kalakaua+Ave+Honolulu+HI+96815';
const TAG = { en: 'en-US', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN', es: 'es-ES' } as const;

export function menuDetailMetadata(slug: string, locale: string): Metadata {
  const { title, description, hero, l } = detail(slug, locale);
  const url = `${SITE}/${l}/menu/${slug}`;
  return {
    title,
    description,
    openGraph: { type: 'website', url, siteName: 'Kona Coffee Donut?', title, description, locale: TAG[l].replace('-', '_'), images: [{ url: hero }] },
    twitter: { card: 'summary_large_image', title, description, images: [hero] },
    alternates: { canonical: url, languages: { ...Object.fromEntries(DETAIL_LOCALES.map((x) => [TAG[x], `${SITE}/${x}/menu/${slug}`])), 'x-default': `${SITE}/en/menu/${slug}` } },
  };
}

const postTitle = async (slug: string, l: keyof typeof TAG) =>
  dailyCards.some((c) => c.slug === slug) ? (await dailyPost(slug))?.text[l].title : (titles as Record<string, Record<string, string>>)[slug]?.[l];

/** One of the five /menu/<slug> pages: what it is, every item with its price, short answers. All of it is in the server HTML. */
export default async function MenuDetail({ slug, locale }: { slug: string; locale: string }) {
  const d = detail(slug, locale);
  const { l } = d;
  const posts = (await Promise.all(d.posts.map(async (p) => [p, await postTitle(p, l)] as const))).filter((p) => p[1]);
  const money = (v?: string) => v?.match(/\$([\d.]+)/)?.[1];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Menu', name: d.h1, url: `${SITE}/${l}/menu/${slug}`, inLanguage: TAG[l],
        hasMenuSection: d.groups.map((g) => ({
          '@type': 'MenuSection', name: g.title,
          hasMenuItem: g.items.map((i) => {
            const price = money(i.price ?? g.prices?.[0][1]);
            return { '@type': 'MenuItem', name: i.name, ...(i.note ? { description: i.note } : {}), ...(i.image ? { image: SITE + i.image } : {}), ...(price ? { offers: { '@type': 'Offer', price, priceCurrency: 'USD' } } : {}) };
          }),
        })),
      },
      { '@type': 'FAQPage', mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [[UI.also[l], '/menu'], [d.h1, `/menu/${slug}`]].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}/${l}${path}` })) },
    ],
  };
  const h2 = 'text-2xl font-light tracking-tight md:text-3xl';
  const link = 'inline-flex min-h-11 items-center underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900';
  return (
    <main className={`bg-white pb-24 pt-24 text-neutral-900 md:pt-32 ${l === 'en' || l === 'es' ? '' : '[&_dd]:font-normal [&_li]:font-normal [&_p]:font-normal [&_a]:font-normal'}`}>
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <div className="md:order-2">
            <Image src={d.hero} alt={d.h1} width={900} height={900} priority sizes="(min-width: 768px) 460px, 92vw" className="aspect-[4/3] w-full rounded-2xl bg-[#f6efe2] object-cover md:aspect-square" />
          </div>
          <div>
            <h1 className="text-balance text-4xl font-light tracking-tight md:text-6xl">{d.h1}</h1>
            <p className="mt-5 max-w-prose text-pretty text-[17px] font-light leading-relaxed text-neutral-700">{d.lead}</p>
            <p className="mt-4 text-[15px] font-light text-neutral-600">{UI.hours[l]}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
              <a href={`/${l}/order`} className="inline-flex min-h-11 items-center rounded-full bg-neutral-900 px-6 text-white transition-colors hover:bg-neutral-700">{UI.order[l]}</a>
              <a href={MAPS} target="_blank" rel="noopener" className={link}>{UI.directions[l]}</a>
              <Link href={`/${l}/menu`} className={link}>{UI.menu[l]}</Link>
            </p>
          </div>
        </div>

        {d.groups.map((g) => (
          <section key={g.title} className="mt-16 md:mt-20">
            <h2 className={h2}>{g.title}</h2>
            {g.prices ? (
              <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-[15px]">
                {g.prices.map(([n, v]) => <div key={n} className="flex gap-2"><dt className="font-light text-neutral-600">{n}</dt><dd className="tabular-nums">{v}</dd></div>)}
              </dl>
            ) : null}
            {g.items[0].image ? (
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-6">
                {g.items.map((i) => (
                  <li key={i.name}>
                    <Image src={i.image!} alt={i.name} width={400} height={400} sizes="(min-width: 640px) 300px, 45vw" className="aspect-square w-full rounded-xl bg-[#f6efe2] object-cover" />
                    <h3 className="mt-3 text-[16px]">{i.name}</h3>
                    {i.note ? <p className="mt-1 text-[14px] font-light leading-snug text-neutral-600">{i.note}</p> : null}
                    {i.price ? <p className="mt-1 text-[14px] tabular-nums text-neutral-800">{i.price}</p> : null}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                {g.items.map((i) => <li key={i.name} className="flex items-baseline justify-between gap-4 py-3"><h3 className="text-[16px]">{i.name}</h3><p className="tabular-nums text-neutral-800">{i.price}</p></li>)}
              </ul>
            )}
          </section>
        ))}

        {d.addOns ? (
          <p className="mt-10 text-[15px] font-light text-neutral-700">
            {UI.addOns[l]}: {d.addOns.map((a) => `${a.label} $${a.price}`).join(' · ')}
          </p>
        ) : null}

        <section className="mt-16 md:mt-20">
          <h2 className={h2}>{UI.faq[l]}</h2>
          <dl className="mt-6 grid gap-x-14 gap-y-8 md:grid-cols-2">
            {d.faq.map(([q, a]) => <div key={q}><dt className="text-[16px]">{q}</dt><dd className="mt-2 text-pretty text-[15px] font-light leading-relaxed text-neutral-700">{a}</dd></div>)}
          </dl>
        </section>

        {posts.length ? (
          <section className="mt-16 md:mt-20">
            <h2 className={h2}>{UI.read[l]}</h2>
            <ul className="mt-4 grid gap-x-14 md:grid-cols-2">
              {posts.map(([p, title]) => <li key={p}><Link href={`/${l}/blog/${p}`} className={`${link} py-2 text-[15px] font-light`}>{title}</Link></li>)}
            </ul>
          </section>
        ) : null}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    </main>
  );
}
