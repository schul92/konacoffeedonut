'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Links at the foot of every page. Blog posts have no footer of their own and most were linked from one or two places
// only, so Google left them out of its index. Each page shows the main pages and the six posts that follow it in the list.
export interface SiteLinksProps {
  locale: string;
  labels: { menu: string; posts: string; all: string };
  main: [path: string, title: string][];
  posts: [slug: string, title: string][];
}

const SHOWN = 6;

export default function SiteLinks({ locale, labels, main, posts }: SiteLinksProps) {
  const path = usePathname() ?? '';
  const here = posts.findIndex(([slug]) => path.endsWith(`/blog/${slug}`));
  const start = here >= 0 ? here + 1 : [...path].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7) * SHOWN;
  const next = Array.from({ length: Math.min(SHOWN, posts.length - 1) }, (_, i) => posts[(start + i) % posts.length]);
  const item = 'inline-block py-1.5 text-[13px] font-light leading-snug text-white/60 transition-colors hover:text-white';
  const head = 'mb-3 text-[11px] font-light uppercase tracking-[0.22em] text-white/55';
  return (
    <nav aria-label={labels.menu} className="bg-black px-6 pb-6 pt-12">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_2fr]">
        <div>
          <p className={head}>{labels.menu}</p>
          <ul className="grid grid-cols-2 gap-x-6">
            {main.map(([p, title]) => (
              <li key={p}>
                <Link prefetch={false} href={`/${locale}${p}`} className={item}>{title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={head}>{labels.posts}</p>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {next.map(([slug, title]) => (
              <li key={slug}>
                <Link prefetch={false} href={`/${locale}/blog/${slug}`} className={item}>{title}</Link>
              </li>
            ))}
            <li>
              <Link prefetch={false} href={`/${locale}/blog`} className={`${item} text-white/85`}>{labels.all}</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
