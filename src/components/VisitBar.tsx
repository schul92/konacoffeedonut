'use client';

import { useParams } from 'next/navigation';
import { ORDER_ONLINE_URL, trackOrderOnlineClick } from '@/lib/orderLinks';

const DIRECTIONS: Record<string, string> = { en: 'Directions', ja: '行き方', ko: '길찾기', zh: '路线', es: 'Cómo llegar' };
const ORDER: Record<string, string> = { en: 'Order', ja: '注文', ko: '주문', zh: '订购', es: 'Pedir' };
const HOURS: Record<string, string> = { en: 'Daily 7 AM – 9 PM', ja: '毎日 7:00〜21:00', ko: '매일 7:00–21:00', zh: '每天 7:00–21:00', es: 'Diario 7:00–21:00' };

// Nine in ten people who read the blog in Hawaii are on a phone, and the directions button sits at the end of a long
// post. This keeps the address, the way here and the order link in reach. globals.css leaves room for it.
export default function VisitBar() {
  const locale = String(useParams()?.locale ?? 'en');
  const button = 'inline-flex min-h-11 items-center rounded-full px-4 text-[13px] whitespace-nowrap transition-colors';
  return (
    <aside
      data-visit-bar
      aria-label={DIRECTIONS[locale] ?? DIRECTIONS.en}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/95 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur-md md:hidden"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-2.5">
        <p className="min-w-0 text-[11px] font-light leading-snug text-white/70">
          <span className="block truncate text-white">2142 Kalākaua Ave</span>
          <span className="block truncate">{HOURS[locale] ?? HOURS.en}</span>
        </p>
        <div className="flex shrink-0 gap-2">
          <a
            href="https://maps.google.com/?q=2142+Kalakaua+Ave+Honolulu+HI+96815"
            target="_blank"
            rel="noopener"
            className={`${button} bg-white font-medium text-black active:bg-white/80`}
          >
            {DIRECTIONS[locale] ?? DIRECTIONS.en}
          </a>
          <a
            href={ORDER_ONLINE_URL}
            target="_blank"
            rel="noopener"
            onClick={() => trackOrderOnlineClick('blog-bar')}
            className={`${button} border border-white/35 font-light active:bg-white/10`}
          >
            {ORDER[locale] ?? ORDER.en}
          </a>
        </div>
      </div>
    </aside>
  );
}
