import type { SiteLinksProps } from '@/components/SiteLinks';
import cards from '../../content/blog/cards.json';
import titles from '../../content/post-titles.json';

// Data for the links at the foot of every page. Daily posts come first; content/post-titles.json lists the hand-written
// ones (no Spanish title = that post has no Spanish text).
type T = Record<string, string>;
const LABELS: Record<string, SiteLinksProps['labels']> = {
  en: { menu: 'Menu', posts: 'From the blog', all: 'All posts' },
  ja: { menu: 'メニュー', posts: 'ブログ', all: 'すべての記事' },
  ko: { menu: '메뉴', posts: '블로그', all: '전체 글' },
  zh: { menu: '菜单', posts: '博客', all: '全部文章' },
  es: { menu: 'Menú', posts: 'Del blog', all: 'Todas las entradas' },
};
const MAIN: [string, T][] = [
  ['/menu', { en: 'Full menu', ja: '全メニュー', ko: '전체 메뉴', zh: '全部菜单', es: 'Menú completo' }],
  ['/menu/kona-coffee', { en: 'Kona coffee', ja: 'コナコーヒー', ko: '코나 커피', zh: '科纳咖啡', es: 'Café Kona' }],
  ['/menu/mochi-donuts', { en: 'Mochi donuts', ja: 'もちドーナツ', ko: '모찌 도넛', zh: '麻薯甜甜圈', es: 'Donas mochi' }],
  ['/menu/malasada', { en: 'Malasadas', ja: 'マラサダ', ko: '말라사다', zh: '马拉萨达', es: 'Malasadas' }],
  ['/menu/bingsu', { en: 'Bingsu', ja: 'ピンス', ko: '빙수', zh: '韩式刨冰', es: 'Bingsu' }],
  ['/menu/acai-bowl', { en: 'Açaí bowls', ja: 'アサイーボウル', ko: '아사이볼', zh: '巴西莓碗', es: 'Bowls de açaí' }],
  ['/menu/korean-corn-dog', { en: 'Korean corn dogs', ja: '韓国式コーンドッグ', ko: '한국식 핫도그', zh: '韩式热狗', es: 'Hot dogs coreanos' }],
  ['/breakfast-waikiki', { en: 'Breakfast in Waikīkī', ja: 'ワイキキの朝食', ko: '와이키키 아침', zh: '威基基早餐', es: 'Desayuno en Waikīkī' }],
  ['/malasada-hawaii', { en: 'Malasadas in Hawaiʻi', ja: 'ハワイのマラサダ', ko: '하와이 말라사다', zh: '夏威夷马拉萨达', es: 'Malasadas en Hawái' }],
  ['/faq', { en: 'Questions', ja: 'よくある質問', ko: '자주 묻는 질문', zh: '常见问题', es: 'Preguntas' }],
];

export function siteLinks(locale: string): SiteLinksProps {
  const daily = (cards as { slug: string; text: Record<string, { title: string }> }[]).map((c) => [c.slug, c.text[locale]?.title] as const);
  const older = Object.entries(titles as Record<string, T>).map(([slug, t]) => [slug, t[locale]] as const);
  return {
    locale,
    labels: LABELS[locale] ?? LABELS.en,
    main: MAIN.map(([p, t]) => [p, t[locale] ?? t.en]),
    posts: [...daily, ...older].filter((p): p is [string, string] => Boolean(p[1])),
  };
}
