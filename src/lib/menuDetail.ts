import { menuItemCategories, type MenuAddOn, type MenuItem, type MenuItemCategory } from './menuItems';

// Text for the five /menu/<slug> pages. Names, photos and prices come from menuItems.ts so there is one place to change
// them; ingredients follow the in-store boards. Keep to items on the board: no invented flavors, no health claims.
export const DETAIL_LOCALES = ['en', 'ja', 'ko', 'zh', 'es'] as const;
export type L = (typeof DETAIL_LOCALES)[number];
type T = Record<L, string>;
const t = (en: string, ja: string, ko: string, zh: string, es: string): T => ({ en, ja, ko, zh, es });

const cat = (id: MenuItemCategory['id']) => menuItemCategories.find((c) => c.id === id)!;
/** The studio photo as shot; the cut-out version has holes where the ice is white. */
const photo = (i: MenuItem) => (i.image.includes('/gemini/') ? i.image.replace('/cutouts/', '/') : i.image);

const ING = {
  redBean: t('red bean', '小豆', '팥', '红豆', 'frijol rojo dulce'),
  mochi: t('mochi', 'もち', '떡', '麻薯', 'mochi'),
  strawberry: t('strawberry', 'いちご', '딸기', '草莓', 'fresa'),
  cream: t('whipped cream', 'ホイップクリーム', '휘핑크림', '鲜奶油', 'crema batida'),
  pineapple: t('pineapple', 'パイナップル', '파인애플', '菠萝', 'piña'),
  mango: t('mango', 'マンゴー', '망고', '芒果', 'mango'),
  ube: t('ube', 'ウベ（紫芋）', '우베', '紫薯（Ube）', 'ube'),
  matcha: t('matcha powder', '抹茶パウダー', '말차 가루', '抹茶粉', 'matcha en polvo'),
  espresso: t('Kona coffee espresso', 'コナコーヒーのエスプレッソ', '코나 커피 에스프레소', '科纳咖啡浓缩', 'espresso de café Kona'),
  froyo: t('frozen yogurt', 'フローズンヨーグルト', '프로즌 요거트', '冻酸奶', 'yogur helado'),
  coconut: t('coconut', 'ココナッツ', '코코넛', '椰子', 'coco'),
  passion: t('passion fruit (lilikoi)', 'パッションフルーツ（リリコイ）', '패션프루트(릴리코이)', '百香果（Lilikoi）', 'maracuyá (lilikoi)'),
  popping: t('popping boba', 'ポッピングボバ', '팝핑보바', '爆爆珠', 'popping boba'),
  acai: t('açaí', 'アサイー', '아사이', '巴西莓', 'açaí'),
  blueberry: t('blueberry', 'ブルーベリー', '블루베리', '蓝莓', 'arándano'),
  banana: t('banana', 'バナナ', '바나나', '香蕉', 'plátano'),
  granola: t('granola', 'グラノーラ', '그래놀라', '格兰诺拉', 'granola'),
  choco: t('chocolate bits', 'チョコチップ', '초코 조각', '巧克力碎', 'trocitos de chocolate'),
  acaiBase: t('açaí base', 'アサイーベース', '아사이 베이스', '巴西莓底', 'base de açaí'),
  pineBase: t('pineapple base', 'パイナップルベース', '파인애플 베이스', '菠萝底', 'base de piña'),
  syrup: t('syrup', 'シロップ', '시럽', '糖浆', 'jarabe'),
} as const;
type Ing = keyof typeof ING;
const MADE: Record<string, Ing[]> = {
  'Azuki Bean': ['redBean', 'mochi'], Strawberry: ['strawberry', 'cream'], Pineapple: ['pineapple', 'mochi'], Mango: ['mango', 'mochi'],
  Ube: ['ube', 'mochi'], 'Kona Coffee': ['espresso', 'cream'], 'Green Tea': ['matcha', 'mochi', 'cream'],
  'Waikiki Rainbow': ['strawberry', 'mango', 'coconut', 'froyo'], 'Paradise Lilikoi': ['passion', 'strawberry', 'froyo', 'popping'],
  'Volcano Island': ['acai', 'strawberry', 'froyo', 'blueberry'], 'Coco Head': ['coconut', 'mango', 'froyo', 'popping'],
  'Tropical Jungle': ['mango', 'pineapple', 'froyo', 'popping'],
  'Açaí Oahu': ['acaiBase', 'banana', 'strawberry', 'blueberry', 'coconut'],
  'Açaí Paradise': ['acaiBase', 'blueberry', 'strawberry', 'granola', 'choco', 'coconut'],
  'Açaí Colada': ['pineBase', 'pineapple', 'mango', 'coconut', 'syrup'],
};
const made = (name: string, l: L) => (MADE[name] ?? []).map((k) => ING[k][l]).join(l === 'ja' || l === 'zh' ? '、' : ', ');

export interface DetailItem { name: string; image?: string; note?: string; price?: string }
export interface DetailGroup { title: string; note?: string; prices?: [string, string][]; items: DetailItem[] }
export interface Detail { title: string; description: string; h1: string; lead: string; hero: string; groups: DetailGroup[]; addOns?: MenuAddOn[]; faq: [string, string][]; posts: string[] }
interface Source { hero: string; title: T; description: T; h1: T; lead: T; faq: Record<L, [string, string][]>; posts: string[]; addOns?: MenuAddOn[]; groups: (l: L) => DetailGroup[] }

const PC = t('pc', '個', '개', '个', 'pz');
const SIZE = { small: t('small', 'スモール', '스몰', '小', 'chico'), large: t('large', 'ラージ', '라지', '大', 'grande') };
const packs = (price: string, l: L): [string, string][] => price.split(' / ').map((p) => { const [n, v] = p.split('PC '); return [`${n}${l === 'en' || l === 'es' ? ' ' : ''}${PC[l]}`, `$${v}`]; });
const item = (i: MenuItem, l: L): DetailItem => {
  const [a, b] = (i.price ?? '').split(' / ');
  return { name: i.name, image: photo(i), note: made(i.name, l), price: b ? `$${a} ${SIZE.small[l]} · $${b} ${SIZE.large[l]}` : a ? `$${a}` : undefined };
};
const pick = (id: MenuItemCategory['id'], keep: (i: MenuItem) => boolean) => cat(id).items.filter(keep);
const MALASADA = cat('malasada').items;
const flat = (i: MenuItem): DetailItem => ({ name: i.name, image: photo(i) });
const ACAI_PHOTO: Record<string, string> = { 'Açaí Oahu': 'oahu', 'Açaí Paradise': 'paradise', 'Açaí Colada': 'colada' };

export const DETAIL: Record<string, Source> = {
  malasada: {
    hero: '/images/menu/items/gemini/malasada/malasada-custard.webp',
    title: t('Malasadas in Waikiki: 9 Flavors & Prices From $3.95', 'ワイキキのマラサダ：全9種と値段（$3.95〜）', '와이키키 말라사다: 9가지 맛과 가격 ($3.95부터)', '威基基马拉萨达：9种口味与价格（$3.95起）', 'Malasadas en Waikiki: 9 sabores y precios desde $3.95'),
    description: t('Classic sugar malasadas from $3.95 and cream-filled from $4.95 at 2142 Kalākaua Ave, Waikīkī. All nine flavors, prices for 1, 3, 6 and 12, open 7 AM to 9 PM.', 'カラカウア通り2142番地、ワイキキのマラサダ。シュガー$3.95〜、クリーム入り$4.95〜。全9種と1・3・6・12個の値段。7時〜21時営業。', '와이키키 칼라카우아 2142번지. 클래식 말라사다 $3.95, 크림 말라사다 $4.95부터. 9가지 맛과 1·3·6·12개 가격. 오전 7시~오후 9시.', '威基基卡拉卡瓦大道2142号。原味马拉萨达$3.95起，夹心$4.95起。9种口味及1、3、6、12个的价格。每天7点至21点。', 'Malasadas clásicas desde $3.95 y rellenas desde $4.95 en 2142 Kalākaua Ave, Waikīkī. Los nueve sabores y precios por 1, 3, 6 y 12. Abierto de 7 AM a 9 PM.'),
    h1: t('Malasadas', 'マラサダ', '말라사다', '马拉萨达', 'Malasadas'),
    lead: t('A malasada is a round Portuguese donut with no hole, fried and rolled in sugar. We make two kinds in Waikīkī: classic, which is all dough, and cream, which is filled.', 'マラサダは、揚げて砂糖をまぶした穴のない丸いポルトガル生まれのドーナツです。ワイキキの当店では、生地だけのクラシックと、中にクリームが入ったクリームの2種類をご用意しています。', '말라사다는 구멍 없이 둥글게 튀겨 설탕에 굴린 포르투갈식 도넛입니다. 와이키키 매장에는 빵만 즐기는 클래식과 속을 채운 크림, 두 종류가 있습니다.', '马拉萨达是没有洞的圆形葡萄牙甜甜圈，油炸后裹上砂糖。威基基店有两种：只有面团的经典款，和带馅的奶油款。', 'La malasada es una dona portuguesa redonda y sin agujero, frita y pasada por azúcar. En Waikīkī hacemos dos: la clásica, solo masa, y la de crema, rellena.'),
    groups: (l) => [
      { title: t('Classic', 'クラシック', '클래식', '经典', 'Clásicas')[l], prices: packs(MALASADA[0].price!, l), items: MALASADA.slice(0, 3).map(flat) },
      { title: t('Cream', 'クリーム入り', '크림', '奶油夹心', 'De crema')[l], prices: packs(MALASADA[3].price!, l), items: MALASADA.slice(3).map(flat) },
    ],
    faq: {
      en: [['What is the difference between a malasada and a donut?', 'A malasada has no hole and no glaze. It is a round, egg-rich yeast dough, fried and rolled in sugar, so it is soft and airy. Our mochi donuts are the opposite: a ring of eight chewy balls with a glaze.'], ['Where do malasadas come from?', 'From Portugal. Workers from Madeira and the Azores brought them to Hawaiʻi in the late 1800s, and they stayed.'], ['Which malasada should I try first?', 'Original if you want the dough itself. Custard if you want a filling. Ube Cream if you want the purple one.'], ['Can I get one with ice cream?', 'Yes. The malasada ice cream sandwich is a sugar malasada with a full scoop inside, eight flavors, $8.95.']],
      ja: [['マラサダとドーナツの違いは？', 'マラサダには穴もグレーズもありません。卵を使った丸いイースト生地を揚げて砂糖をまぶすので、ふんわり軽い食感です。当店のもちドーナツは、8個の玉がつながったもちもちのリングにグレーズをかけたものです。'], ['マラサダの発祥は？', 'ポルトガルです。1800年代後半にマデイラ島とアゾレス諸島からの移民がハワイに伝えました。'], ['最初に食べるなら？', '生地を味わうならOriginal、クリーム入りならCustard、紫色のものならUbe Creamがおすすめです。'], ['アイスと一緒に食べられますか？', 'はい。シュガーマラサダにアイスを丸ごと1スクープはさんだアイスクリームサンドがあります。8種類、$8.95です。']],
      ko: [['말라사다와 도넛은 뭐가 다른가요?', '말라사다는 구멍도 글레이즈도 없습니다. 달걀이 들어간 둥근 발효 반죽을 튀겨 설탕에 굴려서 폭신하고 가볍습니다. 저희 모찌 도넛은 반대로, 쫀득한 공 8개가 이어진 링에 글레이즈를 입힌 것입니다.'], ['말라사다는 어디서 왔나요?', '포르투갈입니다. 1800년대 후반 마데이라와 아조레스 제도에서 온 이민자들이 하와이에 전했습니다.'], ['처음이라면 어떤 맛이 좋을까요?', '빵 맛을 보려면 Original, 속이 찬 것을 원하면 Custard, 보라색을 원하면 Ube Cream을 고르세요.'], ['아이스크림과 같이 먹을 수 있나요?', '네. 설탕 말라사다 사이에 아이스크림 한 스쿱을 넣은 말라사다 아이스크림 샌드위치가 있습니다. 8가지 맛, $8.95입니다.']],
      zh: [['马拉萨达和甜甜圈有什么区别？', '马拉萨达没有洞，也没有糖霜。加了鸡蛋的圆形发酵面团油炸后裹砂糖，口感松软。我们的麻薯甜甜圈正相反：八个有嚼劲的小球连成一圈，外面是糖霜。'], ['马拉萨达来自哪里？', '来自葡萄牙。19世纪末，马德拉和亚速尔群岛的移民把它带到了夏威夷。'], ['第一次吃选哪个？', '想吃面团本身选 Original，想要夹心选 Custard，想要紫色的选 Ube Cream。'], ['可以配冰淇淋吗？', '可以。马拉萨达冰淇淋三明治是在砂糖马拉萨达里夹一整球冰淇淋，8种口味，$8.95。']],
      es: [['¿En qué se diferencia una malasada de una dona?', 'La malasada no tiene agujero ni glaseado. Es una masa redonda con levadura y huevo, frita y pasada por azúcar, suave y ligera. Nuestras donas mochi son lo contrario: un aro de ocho bolitas elásticas con glaseado.'], ['¿De dónde vienen las malasadas?', 'De Portugal. Trabajadores de Madeira y las Azores las llevaron a Hawái a finales del siglo XIX.'], ['¿Cuál pruebo primero?', 'Original si quieres la masa sola. Custard si la quieres rellena. Ube Cream si quieres la morada.'], ['¿Hay malasada con helado?', 'Sí. El sándwich de helado lleva una bola entera dentro de una malasada con azúcar: ocho sabores, $8.95.']],
    },
    posts: ['what-is-a-malasada', 'best-malasadas-waikiki', 'malasada-ice-cream-sandwich-waikiki', 'malasada-vs-mochi-donut'],
  },
  bingsu: {
    hero: '/images/menu/items/gemini/bingsu/bingsu-mango.webp',
    title: t('Bingsu Menu in Waikiki: 12 Bowls & Prices From $12.95', 'ワイキキのピンス（韓国かき氷）：全12種と値段', '와이키키 빙수 메뉴: 12가지와 가격 ($12.95부터)', '威基基韩式刨冰菜单：12款与价格（$12.95起）', 'Bingsu en Waikiki: 12 sabores y precios desde $12.95'),
    description: t('Seven milk-ice bingsu at $15.95 and five Hawaiian bingsu at $12.95, with what goes in each bowl. 2142 Kalākaua Ave, Waikīkī, open 7 AM to 9 PM.', 'ミルク氷のピンス7種$15.95、ハワイアンピンス5種$12.95。それぞれの具材も掲載。ワイキキ、カラカウア通り2142番地、7時〜21時。', '우유 얼음 빙수 7가지 $15.95, 하와이안 빙수 5가지 $12.95. 그릇마다 들어가는 재료까지. 와이키키 칼라카우아 2142번지, 오전 7시~오후 9시.', '牛奶冰韩式刨冰7款$15.95，夏威夷风5款$12.95，附每碗配料。威基基卡拉卡瓦大道2142号，7点至21点。', 'Siete bingsu de hielo de leche a $15.95 y cinco hawaianos a $12.95, con lo que lleva cada uno. 2142 Kalākaua Ave, Waikīkī, de 7 AM a 9 PM.'),
    h1: t('Bingsu', 'ピンス', '빙수', '韩式刨冰', 'Bingsu'),
    lead: t('Bingsu is Korean shaved ice made from frozen milk, so it eats like snow instead of crunching like ice. We serve seven milk bingsu, plus five Hawaiian bingsu built with fruit and frozen yogurt.', 'ピンスは凍らせたミルクを削る韓国のかき氷です。シャリシャリではなく、雪のようにふわっと溶けます。ミルクピンス7種と、フルーツとフローズンヨーグルトのハワイアンピンス5種があります。', '빙수는 얼린 우유를 곱게 갈아 눈처럼 녹는 한국식 디저트입니다. 우유 빙수 7가지와, 과일과 프로즌 요거트로 만드는 하와이안 빙수 5가지가 있습니다.', '韩式刨冰用冷冻牛奶刨成，入口像雪一样化开，而不是碎冰的口感。我们有7款牛奶刨冰，以及5款加水果和冻酸奶的夏威夷风刨冰。', 'El bingsu es el raspado coreano hecho con leche congelada: se deshace como nieve en lugar de crujir como hielo. Tenemos siete de leche y cinco hawaianos con fruta y yogur helado.'),
    groups: (l) => [
      { title: t('Milk bingsu', 'ミルクピンス', '우유 빙수', '牛奶刨冰', 'Bingsu de leche')[l], items: cat('bingsu').items.map((i) => item(i, l)) },
      { title: t('Hawaiian bingsu', 'ハワイアンピンス', '하와이안 빙수', '夏威夷风刨冰', 'Bingsu hawaiano')[l], items: pick('acai', (i) => i.image.includes('bingsu-')).map((i) => item(i, l)) },
    ],
    addOns: cat('bingsu').addOns,
    faq: {
      en: [['What is the difference between bingsu and Hawaiian shave ice?', 'Shave ice is frozen water with syrup poured over it. Bingsu is shaved frozen milk with toppings such as fruit, red bean and mochi, so the ice itself has flavor.'], ['Is one bowl enough for two?', 'Usually, yes. A bowl is dessert-sized for two people, and most tables share.'], ['Which bingsu has coffee in it?', 'Kona Coffee bingsu: milk ice with Kona coffee espresso and whipped cream, $15.95.'], ['Can I add toppings?', 'Yes. Mochi, azuki bean, condensed milk or popping boba are $1.95 each.']],
      ja: [['ピンスとハワイのシェイブアイスの違いは？', 'シェイブアイスは水の氷にシロップをかけたもの。ピンスは凍らせたミルクを削り、フルーツや小豆、もちをのせるので、氷そのものに味があります。'], ['1つを2人で分けられますか？', 'はい、だいたい2人で分けるのにちょうどよい大きさです。'], ['コーヒー味はありますか？', 'Kona Coffeeピンスがあります。ミルク氷にコナコーヒーのエスプレッソとホイップクリーム、$15.95です。'], ['トッピングは追加できますか？', 'もち、小豆、練乳、ポッピングボバを各$1.95で追加できます。']],
      ko: [['빙수와 하와이 쉐이브 아이스는 뭐가 다른가요?', '쉐이브 아이스는 물 얼음에 시럽을 뿌린 것입니다. 빙수는 얼린 우유를 갈아 과일, 팥, 떡을 올려서 얼음 자체에 맛이 있습니다.'], ['하나로 둘이 먹을 수 있나요?', '네, 보통 둘이 나눠 먹기 좋은 크기입니다.'], ['커피 빙수도 있나요?', 'Kona Coffee 빙수가 있습니다. 우유 얼음에 코나 커피 에스프레소와 휘핑크림, $15.95입니다.'], ['토핑을 추가할 수 있나요?', '떡, 팥, 연유, 팝핑보바를 각 $1.95에 추가할 수 있습니다.']],
      zh: [['韩式刨冰和夏威夷刨冰有什么不同？', '夏威夷刨冰是水冰淋糖浆。韩式刨冰刨的是冷冻牛奶，再放水果、红豆和麻薯，冰本身就有味道。'], ['一碗够两个人吃吗？', '一般够，大小正适合两人分享。'], ['有咖啡口味吗？', '有 Kona Coffee 刨冰：牛奶冰、科纳咖啡浓缩和鲜奶油，$15.95。'], ['可以加配料吗？', '可以。麻薯、红豆、炼乳、爆爆珠，每样$1.95。']],
      es: [['¿En qué se diferencia el bingsu del shave ice hawaiano?', 'El shave ice es hielo de agua con jarabe. El bingsu es leche congelada raspada con fruta, frijol rojo o mochi, así que el hielo ya tiene sabor.'], ['¿Alcanza uno para dos?', 'Normalmente sí. Es del tamaño justo para compartir entre dos.'], ['¿Hay bingsu de café?', 'Sí, el Kona Coffee: hielo de leche con espresso de café Kona y crema batida, $15.95.'], ['¿Puedo agregar toppings?', 'Sí. Mochi, frijol azuki, leche condensada o popping boba, $1.95 cada uno.']],
    },
    posts: ['what-is-bingsu', 'best-bingsu-waikiki', 'how-to-eat-bingsu', 'bingsu-vs-shaved-ice-kakigori'],
  },
  'acai-bowl': {
    hero: '/images/menu/detail/acai-paradise.webp',
    title: t('Açaí Bowls in Waikiki: 3 Bowls, Ingredients & Prices', 'ワイキキのアサイーボウル：3種の具材と値段', '와이키키 아사이볼: 3가지 재료와 가격', '威基基巴西莓碗：3款配料与价格', 'Bowls de açaí en Waikiki: 3 opciones, ingredientes y precios'),
    description: t('Açaí Oahu, Açaí Paradise and Açaí Colada: exactly what is in each bowl, from $14.95. Open from 7 AM at 2142 Kalākaua Ave, Waikīkī.', 'Açaí Oahu、Açaí Paradise、Açaí Colada。それぞれの具材と値段（$14.95〜）。ワイキキ、カラカウア通り2142番地、朝7時から。', 'Açaí Oahu, Açaí Paradise, Açaí Colada. 그릇마다 들어가는 재료와 가격($14.95부터). 와이키키 칼라카우아 2142번지, 오전 7시부터.', 'Açaí Oahu、Açaí Paradise、Açaí Colada：每碗的配料与价格（$14.95起）。威基基卡拉卡瓦大道2142号，早上7点开门。', 'Açaí Oahu, Açaí Paradise y Açaí Colada: qué lleva cada uno, desde $14.95. Abierto desde las 7 AM en 2142 Kalākaua Ave, Waikīkī.'),
    h1: t('Açaí bowls', 'アサイーボウル', '아사이볼', '巴西莓碗', 'Bowls de açaí'),
    lead: t('An açaí bowl is thick, frozen açaí served with a spoon and covered in fruit. We keep it to three, so choosing is quick: fruit only, fruit with granola and chocolate, or a pineapple one.', 'アサイーボウルは、凍ったアサイーを濃厚なままスプーンで食べる、フルーツたっぷりの一品です。当店は3種類。フルーツだけ、グラノーラとチョコ入り、パイナップルから選べます。', '아사이볼은 걸쭉하게 얼린 아사이에 과일을 올려 숟가락으로 먹는 메뉴입니다. 고르기 쉽게 세 가지만 있습니다. 과일만, 그래놀라와 초코까지, 그리고 파인애플입니다.', '巴西莓碗是用勺子吃的浓稠冰冻巴西莓，上面铺满水果。我们只做三款，很好选：纯水果、加格兰诺拉和巧克力、或菠萝款。', 'Un bowl de açaí es açaí congelado y espeso, cubierto de fruta y servido con cuchara. Tenemos tres para elegir rápido: solo fruta, con granola y chocolate, o de piña.'),
    groups: (l) => [{ title: t('The three bowls', '3種類のボウル', '세 가지 볼', '三款碗', 'Los tres bowls')[l], items: pick('acai', (i) => i.name in ACAI_PHOTO).map((i) => ({ ...item(i, l), image: `/images/menu/detail/acai-${ACAI_PHOTO[i.name]}.webp` })) }],
    addOns: cat('acai').addOns,
    faq: {
      en: [['Which bowl has granola?', 'Açaí Paradise. Açaí Oahu and Açaí Colada come without it.'], ['Is Açaí Colada purple?', 'No. It is built on a pineapple base with pineapple, mango and coconut, so it is yellow. Choose Oahu or Paradise if you want the purple açaí base.'], ['Can I get one for breakfast?', 'Yes. We open at 7 AM every day, a short walk from Waikīkī Beach.'], ['Do you have açaí to drink?', 'Yes, the Açaí Berry smoothie, $12.95.']],
      ja: [['グラノーラ入りはどれですか？', 'Açaí Paradiseです。Açaí OahuとAçaí Coladaには入っていません。'], ['Açaí Coladaは紫色ですか？', 'いいえ。パイナップルベースにパイナップル、マンゴー、ココナッツなので黄色です。紫のアサイーベースならOahuかParadiseをどうぞ。'], ['朝食に食べられますか？', 'はい。毎日朝7時に開店します。ワイキキビーチからも歩いてすぐです。'], ['飲むアサイーはありますか？', 'Açaí Berryスムージーがあります。$12.95です。']],
      ko: [['그래놀라가 들어간 볼은 어떤 건가요?', 'Açaí Paradise입니다. Açaí Oahu와 Açaí Colada에는 들어가지 않습니다.'], ['Açaí Colada도 보라색인가요?', '아니요. 파인애플 베이스에 파인애플, 망고, 코코넛을 올려 노란색입니다. 보라색 아사이 베이스를 원하면 Oahu나 Paradise를 고르세요.'], ['아침에 먹을 수 있나요?', '네. 매일 오전 7시에 문을 열고, 와이키키 비치에서 걸어서 금방입니다.'], ['마시는 아사이도 있나요?', 'Açaí Berry 스무디가 있습니다. $12.95입니다.']],
      zh: [['哪一款有格兰诺拉？', 'Açaí Paradise。Açaí Oahu 和 Açaí Colada 不含格兰诺拉。'], ['Açaí Colada 是紫色的吗？', '不是。它用菠萝底，加菠萝、芒果和椰子，是黄色的。想要紫色巴西莓底请选 Oahu 或 Paradise。'], ['可以当早餐吗？', '可以。我们每天早上7点开门，离威基基海滩步行很近。'], ['有喝的巴西莓吗？', '有 Açaí Berry 冰沙，$12.95。']],
      es: [['¿Cuál lleva granola?', 'El Açaí Paradise. El Oahu y el Colada no la llevan.'], ['¿El Açaí Colada es morado?', 'No. Lleva base de piña con piña, mango y coco, así que es amarillo. Elige Oahu o Paradise si quieres la base morada de açaí.'], ['¿Puedo desayunar uno?', 'Sí. Abrimos todos los días a las 7 AM, a pocos pasos de la playa de Waikīkī.'], ['¿Hay açaí para beber?', 'Sí, el smoothie Açaí Berry, $12.95.']],
    },
    posts: ['best-acai-bowls-waikiki', 'best-smoothies-waikiki', 'best-breakfast-waikiki', 'must-try-foods-waikiki'],
  },
  'korean-corn-dog': {
    hero: '/images/menu/items/gemini/hotdog/corn-dog-half-and-half.webp',
    title: t('Korean Corn Dogs in Waikiki: Menu & Prices From $6.99', 'ワイキキの韓国式コーンドッグ：メニューと値段（$6.99〜）', '와이키키 한국식 핫도그: 메뉴와 가격 ($6.99부터)', '威基基韩式热狗：菜单与价格（$6.99起）', 'Hot dogs coreanos en Waikiki: menú y precios desde $6.99'),
    description: t('All-beef, half mozzarella or whole mozzarella, plain or coated in ramen or Hot Cheetos. Rice-batter Korean corn dogs from $6.99 at 2142 Kalākaua Ave, Waikīkī.', '牛100%、ハーフチーズ、丸ごとモッツァレラ。プレーン、ラーメン、Hot Cheetosの衣。米粉生地の韓国式コーンドッグ$6.99〜。カラカウア通り2142番地。', '올비프, 반반, 통모짜. 기본, 라면, Hot Cheetos 옷. 쌀 반죽 한국식 핫도그 $6.99부터. 와이키키 칼라카우아 2142번지.', '全牛肉、半芝士、全马苏里拉；原味、拉面或 Hot Cheetos 外层。米浆面衣韩式热狗$6.99起。威基基卡拉卡瓦大道2142号。', 'De res, mitad mozzarella o todo mozzarella; solo o con ramen o Hot Cheetos. Hot dogs coreanos con masa de arroz desde $6.99 en 2142 Kalākaua Ave, Waikīkī.'),
    h1: t('Korean corn dogs', '韓国式コーンドッグ', '한국식 핫도그', '韩式热狗', 'Hot dogs coreanos'),
    lead: t('On our board they are called rice hotdogs, because the batter is made with rice flour: thinner and crisper than an American corn dog. Pick a filling, then pick a coating.', 'メニューでは「Rice Hotdog」。米粉の生地なので、アメリカのコーンドッグより薄くてカリッとしています。中身を選んで、衣を選ぶだけ。', '메뉴판 이름은 Rice Hotdog입니다. 쌀가루 반죽이라 미국식 콘도그보다 얇고 바삭합니다. 속을 고르고, 겉옷을 고르면 됩니다.', '菜单上叫 Rice Hotdog，因为面衣用米粉做成，比美式玉米热狗更薄更脆。先选内馅，再选外层。', 'En el menú se llaman rice hotdogs porque la masa es de harina de arroz: más fina y crujiente que la de un corn dog americano. Elige el relleno y luego la cobertura.'),
    groups: (l) => [
      { title: t('Pick a filling', '中身を選ぶ', '속 고르기', '选内馅', 'Elige el relleno')[l], items: pick('hotdog', (i) => ['Original', 'Half Mozzarella', 'Whole Mozzarella'].includes(i.name)).map((i, k) => ({ ...item(i, l), note: [t('all-beef hot dog', '牛肉100%のソーセージ', '100% 소고기 소시지', '全牛肉香肠', 'salchicha de res'), t('half hot dog, half cheese', 'ソーセージとチーズが半分ずつ', '소시지 반, 치즈 반', '一半香肠，一半芝士', 'mitad salchicha, mitad queso'), t('all cheese, no meat', 'チーズだけ、肉なし', '치즈만, 고기 없음', '全芝士，无肉', 'solo queso, sin carne')][k][l] })) },
      ...(['Ramen', 'Hot Cheetos'] as const).map((c) => ({ title: { Ramen: t('With a ramen crust', 'ラーメン衣', '라면 옷', '拉面外层', 'Con cobertura de ramen'), 'Hot Cheetos': t('With a Hot Cheetos crust', 'Hot Cheetos衣', 'Hot Cheetos 옷', 'Hot Cheetos 外层', 'Con cobertura de Hot Cheetos') }[c][l], items: pick('hotdog', (i) => i.name.startsWith(c)).map((i) => ({ name: i.name, price: `$${i.price}` })) })),
    ],
    faq: {
      en: [['How is a Korean corn dog different from an American one?', 'The batter. Ours is rice flour, not cornmeal, so the shell is thin and crisp. The filling can be mozzarella instead of a sausage, and the outside can be rolled in ramen.'], ['Which one has the cheese?', 'Half Mozzarella has cheese on top and hot dog below. Whole Mozzarella is cheese from end to end.'], ['Is there one without meat?', 'Whole Mozzarella has no hot dog inside. It is cooked in the same kitchen as the beef ones.'], ['How do I get it at its best?', 'Eat it hot, within a few minutes. The cheese firms up as it cools.']],
      ja: [['アメリカのコーンドッグとの違いは？', '生地です。コーンミールではなく米粉なので、薄くてカリッとします。中身をモッツァレラにしたり、外側にラーメンをまぶしたりもできます。'], ['チーズ入りはどれですか？', 'Half Mozzarellaは上がチーズ、下がソーセージ。Whole Mozzarellaは全部チーズです。'], ['肉なしはありますか？', 'Whole Mozzarellaにはソーセージが入っていません。ただし、牛肉のものと同じ厨房で調理しています。'], ['おいしく食べるコツは？', '熱いうちに、数分以内にどうぞ。冷めるとチーズが固まります。']],
      ko: [['미국 콘도그와 뭐가 다른가요?', '반죽입니다. 옥수수 가루가 아니라 쌀가루라 겉이 얇고 바삭합니다. 소시지 대신 모짜렐라를 넣거나 겉에 라면을 입힐 수도 있습니다.'], ['치즈가 들어간 건 어떤 건가요?', 'Half Mozzarella는 위쪽이 치즈, 아래쪽이 소시지입니다. Whole Mozzarella는 전부 치즈입니다.'], ['고기 없는 것도 있나요?', 'Whole Mozzarella에는 소시지가 없습니다. 다만 소고기 핫도그와 같은 주방에서 조리합니다.'], ['맛있게 먹으려면?', '뜨거울 때 몇 분 안에 드세요. 식으면 치즈가 굳습니다.']],
      zh: [['和美式玉米热狗有什么不同？', '面衣不同。我们用米粉而不是玉米粉，所以外壳薄而脆。内馅可以换成马苏里拉，外层还可以裹拉面。'], ['哪一款有芝士？', 'Half Mozzarella 上半是芝士、下半是香肠。Whole Mozzarella 整根都是芝士。'], ['有不含肉的吗？', 'Whole Mozzarella 里面没有香肠，但与牛肉款在同一厨房制作。'], ['怎样最好吃？', '趁热几分钟内吃完。凉了芝士会变硬。']],
      es: [['¿En qué se diferencia de un corn dog americano?', 'En la masa. La nuestra es de harina de arroz, no de maíz, y queda fina y crujiente. El relleno puede ser mozzarella y por fuera puede llevar ramen.'], ['¿Cuál lleva queso?', 'El Half Mozzarella lleva queso arriba y salchicha abajo. El Whole Mozzarella es todo queso.'], ['¿Hay uno sin carne?', 'El Whole Mozzarella no lleva salchicha. Se cocina en la misma cocina que los de res.'], ['¿Cómo sabe mejor?', 'Caliente, en los primeros minutos. El queso se endurece al enfriarse.']],
    },
    posts: ['korean-corn-dog-honolulu-viral', 'korean-corn-dog-waikiki-guide', 'korean-food-waikiki', 'cheap-eats-waikiki'],
  },
  'mochi-donuts': {
    hero: '/images/menu/items/mochinut/cutouts/donut-ube.webp',
    title: t('Mochi Donuts in Waikiki: 24 Flavors & Prices', 'ワイキキのもちドーナツ：全24種と値段', '와이키키 모찌 도넛: 24가지 맛과 가격', '威基基麻薯甜甜圈：24种口味与价格', 'Donas mochi en Waikiki: 24 sabores y precios'),
    description: t('All 24 mochi donut flavors with photos, 3 for $11.25, 6 for $22.50, 12 for $45. Made in-house every morning at 2142 Kalākaua Ave, Waikīkī.', 'もちドーナツ全24種を写真で紹介。3個$11.25、6個$22.50、12個$45。毎朝店内で手作り。ワイキキ、カラカウア通り2142番地。', '모찌 도넛 24가지 맛을 사진으로. 3개 $11.25, 6개 $22.50, 12개 $45. 매일 아침 매장에서 만듭니다. 와이키키 칼라카우아 2142번지.', '24种麻薯甜甜圈附照片。3个$11.25，6个$22.50，12个$45。每天早上店内制作。威基基卡拉卡瓦大道2142号。', 'Los 24 sabores de donas mochi con fotos: 3 por $11.25, 6 por $22.50, 12 por $45. Hechas en la tienda cada mañana en 2142 Kalākaua Ave, Waikīkī.'),
    h1: t('Mochi donuts', 'もちドーナツ', '모찌 도넛', '麻薯甜甜圈', 'Donas mochi'),
    lead: t('Eight small balls of dough joined in a ring: crisp outside, chewy inside, and easy to pull apart and share. There are 24 flavors on our board, made in-house every morning. The case changes through the day.', '小さな生地の玉が8個つながったリング。外はカリッ、中はもちもちで、ちぎって分けられます。メニューは24種類、毎朝店内で作ります。並ぶ味は時間によって変わります。', '작은 반죽 공 8개가 이어진 링입니다. 겉은 바삭, 속은 쫀득하고 하나씩 떼어 나눠 먹기 좋습니다. 메뉴는 24가지, 매일 아침 매장에서 만듭니다. 진열되는 맛은 시간마다 달라집니다.', '八个小面球连成一圈：外脆内糯，可以一颗颗掰开分享。菜单上有24种口味，每天早上店内制作，陈列的口味会随时段变化。', 'Ocho bolitas de masa unidas en un aro: crujientes por fuera, elásticas por dentro y fáciles de compartir. Hay 24 sabores en el menú, hechos en la tienda cada mañana. La vitrina cambia durante el día.'),
    groups: (l) => [{ title: t('24 flavors', '24種類', '24가지 맛', '24种口味', '24 sabores')[l], prices: packs('1PC 3.95 / 3PC 11.25 / 6PC 22.50 / 12PC 45.00', l), items: cat('donuts').items.map(flat) }],
    faq: {
      en: [['Why are mochi donuts chewy?', 'The dough uses rice flour and tapioca starch, which stay springy after frying. A yeast donut is mostly wheat and air.'], ['Can I mix flavors in a box?', 'Yes. Boxes of 3, 6 and 12 can be any mix of what is in the case.'], ['When should I come for the most flavors?', 'Earlier in the day. We open at 7 AM, and popular flavors can sell out.'], ['How long do they keep?', 'They are best the same day. Our guide to storing donuts explains what to do with leftovers.']],
      ja: [['なぜもちもちなのですか？', '米粉とタピオカでんぷんを使っているので、揚げても弾力が残ります。イーストドーナツはほとんどが小麦と空気です。'], ['箱の中で味を混ぜられますか？', 'はい。3個、6個、12個の箱は、並んでいる中から自由に組み合わせられます。'], ['種類が多い時間は？', '早い時間です。朝7時開店で、人気の味は売り切れることがあります。'], ['日持ちしますか？', 'その日のうちがいちばんおいしいです。残ったときは保存方法の記事をご覧ください。']],
      ko: [['왜 쫀득한가요?', '쌀가루와 타피오카 전분을 써서 튀긴 뒤에도 탄력이 남습니다. 일반 이스트 도넛은 대부분 밀가루와 공기입니다.'], ['한 상자에 여러 맛을 담을 수 있나요?', '네. 3개, 6개, 12개 상자는 진열된 맛 중에서 마음대로 섞을 수 있습니다.'], ['맛이 가장 많은 시간은 언제인가요?', '이른 시간입니다. 오전 7시에 열고, 인기 있는 맛은 다 팔릴 수 있습니다.'], ['얼마나 두고 먹을 수 있나요?', '당일이 가장 맛있습니다. 남았다면 보관 방법 글을 참고하세요.']],
      zh: [['为什么有嚼劲？', '面团用了米粉和木薯淀粉，油炸后仍有弹性。普通发酵甜甜圈主要是小麦粉和空气。'], ['一盒可以混搭口味吗？', '可以。3个、6个、12个装都可以从陈列柜中任意搭配。'], ['什么时候口味最多？', '越早越好。我们早上7点开门，热门口味可能会卖完。'], ['可以放多久？', '当天吃最好。没吃完可以看我们的保存指南。']],
      es: [['¿Por qué son elásticas?', 'La masa lleva harina de arroz y almidón de tapioca, que siguen elásticos después de freír. Una dona de levadura es sobre todo trigo y aire.'], ['¿Puedo mezclar sabores en una caja?', 'Sí. Las cajas de 3, 6 y 12 pueden llevar cualquier mezcla de lo que haya en la vitrina.'], ['¿A qué hora hay más sabores?', 'Temprano. Abrimos a las 7 AM y los más pedidos se pueden agotar.'], ['¿Cuánto duran?', 'Están mejor el mismo día. Nuestra guía explica cómo guardarlas.']],
    },
    posts: ['what-is-a-mochi-donut', 'best-mochi-donuts-waikiki', 'mochi-donut-flavors-waikiki', 'how-to-store-malasadas'],
  },
};

export const UI = {
  menu: t('Full menu', '全メニュー', '전체 메뉴', '全部菜单', 'Menú completo'),
  order: t('Order online', 'オンライン注文', '온라인 주문', '在线订购', 'Pedir en línea'),
  directions: t('Directions', '行き方', '길찾기', '路线', 'Cómo llegar'),
  addOns: t('Add', '追加', '추가', '加料', 'Agrega'),
  faq: t('Good to know', 'よくある質問', '자주 묻는 질문', '常见问题', 'Preguntas'),
  read: t('Read more', 'もっと読む', '더 읽기', '延伸阅读', 'Más información'),
  hours: t('2142 Kalākaua Ave, Waikīkī. Open daily, 7 AM to 9 PM.', 'ワイキキ、カラカウア通り2142番地。毎日7:00〜21:00。', '와이키키 칼라카우아 애비뉴 2142번지. 매일 오전 7시~오후 9시.', '威基基卡拉卡瓦大道2142号。每天7:00至21:00。', '2142 Kalākaua Ave, Waikīkī. Todos los días de 7 AM a 9 PM.'),
  also: t('Our menu', 'メニュー', '메뉴', '菜单', 'Menú'),
};
export function detail(slug: string, locale: string): Detail & { l: L } {
  const l = (DETAIL_LOCALES as readonly string[]).includes(locale) ? (locale as L) : 'en';
  const d = DETAIL[slug];
  return { l, title: d.title[l], description: d.description[l], h1: d.h1[l], lead: d.lead[l], hero: d.hero, groups: d.groups(l), addOns: d.addOns, faq: d.faq[l], posts: d.posts };
}
