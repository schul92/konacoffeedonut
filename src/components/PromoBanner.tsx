'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { trackEvent } from '@/lib/analytics';

// Custom event for banner visibility changes (the home nav listens to offset itself)
export const BANNER_VISIBILITY_EVENT = 'promo-banner-visibility';

const STORAGE_KEY = 'promo-banner-dismissed-xmas-2026-12';
const PROMO = 'malasada_ice_cream_sandwich';

interface PromoBannerProps {
  locale?: string;
}

const translations = {
  en: { badge: 'NEW', text: 'Malasada Ice Cream Sandwich', detail: '8 flavors · $8.95', cta: 'See flavors' },
  ja: { badge: '新メニュー', text: 'Malasada Ice Cream Sandwich', detail: '全8種 · $8.95', cta: 'フレーバーを見る' },
  ko: { badge: '신메뉴', text: 'Malasada Ice Cream Sandwich', detail: '8가지 맛 · $8.95', cta: '맛 보러 가기' },
  zh: { badge: '新品', text: 'Malasada Ice Cream Sandwich', detail: '8种口味 · $8.95', cta: '查看口味' },
  es: { badge: 'NUEVO', text: 'Malasada Ice Cream Sandwich', detail: '8 sabores · $8.95', cta: 'Ver sabores' },
};

// Christmas hours replace the promo until the end of December 25 in Honolulu, then the promo returns by itself.
const HOLIDAY_END = Date.parse('2026-12-26T00:00:00-10:00');
const holiday = {
  en: { badge: 'OPEN', text: 'Christmas Eve and Christmas Day', detail: 'Regular hours, 7 AM to 9 PM', cta: 'Menu' },
  ja: { badge: '営業中', text: '12月24日・25日も通常営業', detail: '7:00〜21:00', cta: 'メニュー' },
  ko: { badge: '정상 영업', text: '12월 24일, 25일도 문 엽니다', detail: '오전 7시~오후 9시', cta: '메뉴' },
  zh: { badge: '照常营业', text: '12月24日、25日正常营业', detail: '7:00–21:00', cta: '菜单' },
  es: { badge: 'ABIERTO', text: 'Nochebuena y Navidad', detail: 'Horario normal, 7 AM a 9 PM', cta: 'Menú' },
};

const dispatchBannerEvent = (visible: boolean) => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(BANNER_VISIBILITY_EVENT, { detail: { visible } }));
  }
};

// Visible unless dismissed in the last 3 days
export const isBannerVisible = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    const threeDaysAgo = Date.now() - 3 * 24 * 60 * 60 * 1000;
    return !dismissed || parseInt(dismissed) < threeDaysAgo;
  } catch {
    return true;
  }
};

// The menu page already shows the sandwich section
const HIDDEN_ON_PATHS = ['/menu'];

export default function PromoBanner({ locale = 'en' }: PromoBannerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();
  // Read after mount only: the banner renders nothing on the server.
  const isHoliday = Date.now() < HOLIDAY_END;
  const copy = isHoliday ? holiday : translations;
  const t = copy[locale as keyof typeof copy] || copy.en;
  const shouldHideOnPath = HIDDEN_ON_PATHS.some(path => pathname?.includes(path));

  useEffect(() => {
    if (shouldHideOnPath) {
      setIsVisible(false);
      dispatchBannerEvent(false);
      return;
    }
    const shouldShow = isBannerVisible();
    setIsVisible(shouldShow);
    dispatchBannerEvent(shouldShow);
  }, [shouldHideOnPath]);

  const handleDismiss = useCallback(() => {
    setIsVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, Date.now().toString());
    } catch {
      // storage unavailable (private mode) — just hide for this page view
    }
    dispatchBannerEvent(false);
    trackEvent('promo_banner_dismiss', { promo: PROMO, locale });
  }, [locale]);

  if (!isVisible) return null;

  return (
    <div data-promo-banner className="fixed top-0 left-0 right-0 z-[90] bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-2 sm:py-2.5">
        <div className="flex items-center justify-between gap-2">
          <Link
            href={isHoliday ? `/${locale}/menu` : `/${locale}/menu#sandwich`}
            onClick={() => trackEvent('promo_banner_click', { promo: isHoliday ? 'xmas_hours_2026' : PROMO, locale })}
            className="flex-1 flex items-center justify-center gap-2 sm:gap-3 min-w-0 hover:opacity-90 transition-opacity"
          >
            <span className="px-2 py-0.5 bg-white text-rose-600 rounded-full text-[11px] sm:text-xs font-extrabold flex-shrink-0">
              {t.badge}
            </span>
            <span className="font-bold text-sm sm:text-base truncate">{isHoliday ? '🎄' : '🍦'} {t.text}</span>
            <span className="hidden sm:inline text-white/90 text-sm">{t.detail}</span>
            <span className="hidden md:inline ml-1 px-2 py-0.5 bg-white/20 rounded-full text-xs font-bold">
              {t.cta} →
            </span>
          </Link>
          <button
            onClick={handleDismiss}
            className="p-1 hover:bg-white/20 rounded-full transition-colors flex-shrink-0"
            aria-label="Dismiss banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
