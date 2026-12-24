import cards from '../../content/blog/cards.json';
import type { BlogContent, Locale } from '@/components/RevenueBlogPost';

// Daily posts live in content/blog/<slug>.json (one file per post, five languages) and are rendered by
// src/app/[locale]/blog/[slug]/page.tsx. cards.json holds the short data the blog index and the home page show.
export interface DailyPostText {
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  badge: string;
  intro: string;
  cta: { headline: string; body: string };
  sections: BlogContent['sections'];
  faq: { q: string; a: string }[];
  final: { headline: string; body: string };
}
export interface DailyPost {
  slug: string;
  date: string;
  updated?: string;
  keywords: string[];
  imageAlt: string;
  related: { path: string; label: Record<Locale, string> }[];
  sources?: { title: string; url: string }[];
  text: Record<Locale, DailyPostText>;
}

type Card = { slug: string; date: string; updated?: string };

export const dailyCards = cards as Card[];
export const dailyPost = async (slug: string): Promise<DailyPost | null> =>
  dailyCards.some((c) => c.slug === slug) ? (await import(`../../content/blog/${slug}.json`)).default : null;
