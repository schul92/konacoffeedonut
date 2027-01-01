'use client';

import { useParams } from 'next/navigation';
import RevenueBlogPost, { BlogContent, Locale } from '@/components/RevenueBlogPost';

const config = {
  slug: 'best-mochi-donuts-waikiki',
  imageSrc: '/images/blog/best-mochi-donuts-waikiki.jpeg',
  imageAlt:
    'Five mochi donuts on a plate (matcha, strawberry, dark chocolate, ube, cookies & creme) next to an iced coffee',
  schemaHeadline: 'Mochi Donuts in Waikīkī: Where to Buy and What They Cost',
  schemaDescription:
    'Where to buy mochi donuts on foot in Waikīkī, register prices for one, three, six and twelve, how to fill a mixed box, and when to come for the widest choice.',
  dateModified: '2027-01-01',
  sources: [
    { title: 'Liliha Bakery: locations', url: 'https://www.lilihabakery.com/locations' },
    { title: 'Liliha Bakery: our story', url: 'https://www.lilihabakery.com/our-story' },
    { title: 'Wikipedia: Mochi donut', url: 'https://en.wikipedia.org/wiki/Mochi_donut' },
  ],
  related: [
    {
      path: '/blog/mochi-donut-flavors-waikiki',
      label: {
        en: 'The full list of mochi donut flavors',
        ja: 'モチドーナツの全フレーバー',
        ko: '모찌도넛 전체 맛 목록',
        zh: '麻糬甜甜圈全部口味',
        es: 'Todos los sabores de mochi donuts',
      },
    },
    {
      path: '/blog/best-donuts-waikiki',
      label: {
        en: 'Mochi donut or malasada? Donuts in Waikīkī',
        ja: 'モチドーナツとマラサダ、どちらにする？',
        ko: '모찌도넛과 말라사다, 무엇을 고를까?',
        zh: '麻糬甜甜圈还是马拉萨达？',
        es: '¿Mochi donut o malasada? Donas en Waikīkī',
      },
    },
  ],
};

const content: Record<Locale, BlogContent> = {
  en: {
    hero: {
      title: 'Mochi Donuts in Waikīkī: Where to Buy and What They Cost',
      subtitle: 'One is $3.95, three are $11.25, six are $22.50 and twelve are $45.00 at 2142 Kalākaua Ave.',
      date: 'Updated January 2027',
      readTime: '3 min read',
      badge: 'Mochi Donuts',
    },
    intro:
      'You can buy mochi donuts in Waikīkī at Kona Coffee Donut?, 2142 Kalākaua Ave, for $3.95 each or $11.25 for three. We are open 7 AM to 9 PM every day, about a 5-minute walk from Waikīkī Beach. There are 24 flavors on the board, and you can mix them in a box. Come early in the day for the widest choice.',
    visitCTA: {
      headline: 'Mochi donuts, about 5 minutes on foot from the beach',
      body: 'One for $3.95, or a mixed box of three for $11.25. Call (808) 260-1835 to ask which flavors are in the case.',
      menuLabel: 'View Full Menu',
      directionsLabel: 'Get Directions',
    },
    sections: [
      {
        h2: 'Prices for one, three, six and twelve',
        body:
          'Every flavor costs the same. The price per donut drops once, at three. Six and twelve work out to the same $3.75 each, so buy the number you will eat today.',
        bullets: [
          '1 mochi donut: $3.95',
          '3 mochi donuts: $11.25 ($3.75 each, $0.60 less than three singles)',
          '6 mochi donuts: $22.50 ($3.75 each)',
          '12 mochi donuts: $45.00 ($3.75 each)',
        ],
        pullout: {
          title: 'How many to order',
          body: 'Our most ordered mochi donut size is the single, at $3.95. The box of three is next. One is enough to try the texture. Three lets two people share and compare flavors.',
        },
      },
      {
        h2: 'How to fill a mixed box',
        body:
          'Tell the counter how many you want, then choose from the case. Start with one Plain, so you can taste the dough by itself. Then add flavors that are far apart. If one of these is not in the case, pick another from the same group.',
        bullets: [
          'Box of three: Plain, Ube (purple yam), Guava Pineapple',
          'Box of six: Plain, Ube, Matcha, Black Sesame, Cookies & Creme, Mango',
          'Box of twelve: two of each from the box of six, so nobody has to split the last one',
          'For chocolate: Dark Chocolate, Nutella, Cookies & Creme',
          'For nuts and seeds: Pistachio, Peanut Butter, Black Sesame',
          'For fruit: Yuzu, Mango, Strawberry, Blueberry, Guava Pineapple',
        ],
      },
      {
        h2: 'When the choice is widest',
        body:
          'Morning, close to our 7 AM opening. The case changes through the day, and popular flavors can sell out. If you want a particular flavor, or twelve donuts, come early or call (808) 260-1835 first. We are open until 9 PM, so you can also come after dinner and choose from what is left.',
      },
      {
        h2: 'Getting here, and taking a box to the beach',
        body:
          'We are at 2142 Kalākaua Ave, Honolulu, HI 96815. Waikīkī Beach is about 5 minutes away on foot. Mochi donuts are easy to carry and easy to share, because each ring is made of small balls you pull apart. Keep the box out of the sun so the glaze does not melt. To drink, Kona Cold Brew is $6.95 and a latte is $6.35. One mochi donut and a cold brew come to $10.90 at menu prices.',
      },
    ],
    faq: [
      {
        q: 'Where can I find mochi donuts near me in Waikīkī?',
        a: 'At Kona Coffee Donut?, 2142 Kalākaua Ave, about a 5-minute walk from Waikīkī Beach. We are open 7 AM to 9 PM every day. One mochi donut is $3.95.',
      },
      {
        q: 'Where are the best mochi donuts in Honolulu and on Oʻahu?',
        a: 'That depends on the style you like. Ours are rings you pull apart, in 24 flavors, at 2142 Kalākaua Ave in Waikīkī. Liliha Bakery, which has two Waikīkī locations, also names Poi Mochi Donuts among its specialties. Check its site for the current menu.',
      },
      {
        q: 'How much is a mochi donut in Hawaiʻi?',
        a: 'At our shop in Waikīkī, one is $3.95, three are $11.25, six are $22.50 and twelve are $45.00. Other shops set their own prices.',
      },
      {
        q: 'Can I buy just one mochi donut?',
        a: 'Yes. One is $3.95 in any flavor. The single is our most ordered mochi donut size.',
      },
      {
        q: 'Can I mix flavors in a box?',
        a: 'Yes. Boxes of three, six and twelve can be any mix of what is in the case. The price does not change with the flavor.',
      },
      {
        q: 'Is a dozen cheaper per donut than three?',
        a: 'No. Three, six and twelve all work out to $3.75 each. A single is $3.95.',
      },
      {
        q: 'What is a mochi donut made of?',
        a: 'Mochi donuts in general are made with glutinous rice flour or tapioca flour, and some recipes add wheat flour. The usual shape is a ring of eight small balls. For the ingredients in ours, or if you have an allergy, ask at the counter or call (808) 260-1835 before you order.',
      },
      {
        q: 'Can I keep mochi donuts for the next day?',
        a: 'They are best the day you buy them. If you want them for breakfast, buy them that morning. We open at 7 AM.',
      },
    ],
    finalCTA: {
      headline: 'Come and choose your flavors',
      body: 'Open 7 AM to 9 PM every day. Come in the morning for the widest choice. One is $3.95, six are $22.50.',
      visitLabel: 'Get Directions',
      callLabel: 'Call Us',
    },
  },

  ja: {
    hero: {
      title: 'ワイキキのモチドーナツ：買える場所と値段',
      subtitle: '2142 Kalākaua Aveで、1個$3.95、3個$11.25、6個$22.50、12個$45.00。',
      date: '2027年1月更新',
      readTime: '3分で読めます',
      badge: 'モチドーナツ',
    },
    intro:
      'ワイキキでモチドーナツを買うなら、2142 Kalākaua AveのKona Coffee Donut?へ。1個$3.95、3個で$11.25です。営業は毎日朝7時から夜9時まで。ワイキキビーチから歩いて約5分です。メニューには24種類の味があり、箱の中で自由に組み合わせられます。種類が多いのは早い時間です。',
    visitCTA: {
      headline: 'ワイキキビーチから徒歩約5分のモチドーナツ',
      body: '1個$3.95、好きな味を選べる3個入りは$11.25。今ある味は (808) 260-1835 に電話で確認できます。',
      menuLabel: 'メニューを見る',
      directionsLabel: '行き方を確認',
    },
    sections: [
      {
        h2: '1個・3個・6個・12個の値段',
        body:
          'どの味も同じ値段です。1個あたりの値段が下がるのは3個からで、6個でも12個でも1個$3.75のまま変わりません。その日に食べきれる数を選んでください。',
        bullets: [
          '1個：$3.95',
          '3個：$11.25（1個あたり$3.75。1個ずつ3つ買うより$0.60安い）',
          '6個：$22.50（1個あたり$3.75）',
          '12個：$45.00（1個あたり$3.75）',
        ],
        pullout: {
          title: '何個買うか迷ったら',
          body: '当店のモチドーナツは、1個（$3.95）での注文がいちばん多く、次が3個入りです。食感を試すだけなら1個で十分。2人で味を比べるなら3個がちょうどいい数です。',
        },
      },
      {
        h2: '味の組み合わせ方',
        body:
          'カウンターで個数を伝えて、ショーケースから味を選びます。まずプレーンを1個入れると、生地そのものの味がわかります。あとは系統の違う味を足していくのがおすすめです。ほしい味がなければ、近い系統の味に替えてください。',
        bullets: [
          '3個：プレーン、ウベ（紫ヤムイモ）、グアバパイナップル',
          '6個：プレーン、ウベ、抹茶、黒ごま、クッキー＆クリーム、マンゴー',
          '12個：上の6種類を2個ずつ。最後の1個を取り合わずにすみます',
          'チョコレート系：ダークチョコレート、ヌテラ、クッキー＆クリーム',
          'ナッツ・ごま系：ピスタチオ、ピーナッツバター、黒ごま',
          'フルーツ系：ゆず、マンゴー、ストロベリー、ブルーベリー、グアバパイナップル',
        ],
      },
      {
        h2: '種類が多い時間帯',
        body:
          '開店の7時に近い朝の時間です。並ぶ味は時間によって変わり、人気の味は売り切れることがあります。食べたい味が決まっているときや12個買うときは、早めに来るか、先に (808) 260-1835 へお電話ください。夜9時まで開いているので夕食後にも寄れますが、その時間に残っている味から選ぶことになります。',
      },
      {
        h2: '行き方と、ビーチへの持ち運び',
        body:
          '住所は2142 Kalākaua Ave, Honolulu, HI 96815。ワイキキビーチまで歩いて約5分です。モチドーナツは小さな玉がつながった形なので、持ち歩きやすく、ちぎって分けられます。グレーズが溶けないよう、箱は日陰に置いてください。飲み物はコナ・コールドブリューが$6.95、ラテが$6.35。モチドーナツ1個とコールドブリューで、メニュー価格の合計は$10.90です。',
      },
    ],
    faq: [
      {
        q: 'ワイキキでモチドーナツはどこで買えますか？',
        a: '2142 Kalākaua AveのKona Coffee Donut?で買えます。ワイキキビーチから歩いて約5分、毎日7時〜21時の営業です。1個$3.95です。',
      },
      {
        q: 'ホノルルやオアフ島でおすすめのモチドーナツは？',
        a: '好みのタイプによります。当店のものは、ちぎって食べるリング型で24種類。ワイキキの2142 Kalākaua Aveにあります。ワイキキに2店舗あるリリハベーカリーも、ポイモチドーナツを名物のひとつに挙げています。現在のメニューは公式サイトで確認してください。',
      },
      {
        q: 'ハワイのモチドーナツはいくらですか？',
        a: 'ワイキキの当店では1個$3.95、3個$11.25、6個$22.50、12個$45.00です。値段は店によって違います。',
      },
      {
        q: '1個だけでも買えますか？',
        a: 'はい。どの味も1個$3.95です。当店のモチドーナツは、1個での注文がいちばん多いです。',
      },
      {
        q: '箱の中で味を混ぜられますか？',
        a: 'はい。3個、6個、12個とも、ショーケースにある味から自由に選べます。味によって値段は変わりません。',
      },
      {
        q: '12個のほうが3個より割安ですか？',
        a: 'いいえ。3個、6個、12個はどれも1個あたり$3.75です。1個だけなら$3.95です。',
      },
      {
        q: 'モチドーナツは何でできていますか？',
        a: '一般に、モチドーナツはもち粉やタピオカ粉で作られ、小麦粉を加えるレシピもあります。小さな玉が8個つながったリング型が定番です。当店の原材料やアレルギーについては、注文前にカウンターか電話 (808) 260-1835 でお尋ねください。',
      },
      {
        q: '翌日まで持ちますか？',
        a: '買った日に食べるのがいちばんおいしいです。朝食にしたいなら、その日の朝に買うのがおすすめです。7時に開店します。',
      },
    ],
    finalCTA: {
      headline: '好きな味を選びに来てください',
      body: '毎日7時〜21時営業。種類の多い朝がおすすめです。1個$3.95、6個$22.50。',
      visitLabel: '行き方を確認',
      callLabel: '電話する',
    },
  },

  ko: {
    hero: {
      title: '와이키키 모찌도넛: 파는 곳과 가격',
      subtitle: '2142 Kalākaua Ave에서 1개 $3.95, 3개 $11.25, 6개 $22.50, 12개 $45.00.',
      date: '2027년 1월 업데이트',
      readTime: '3분 분량',
      badge: '모찌도넛',
    },
    intro:
      '와이키키에서 모찌도넛은 2142 Kalākaua Ave에 있는 Kona Coffee Donut?에서 살 수 있습니다. 1개 $3.95, 3개 $11.25입니다. 매일 오전 7시부터 오후 9시까지 열고, 와이키키 비치에서 걸어서 약 5분 걸립니다. 메뉴판에 24가지 맛이 있고 한 상자에 섞어 담을 수 있습니다. 여러 맛 중에서 고르려면 이른 시간에 오세요.',
    visitCTA: {
      headline: '와이키키 비치에서 걸어서 약 5분, 모찌도넛',
      body: '1개 $3.95, 맛을 섞어 담는 3개 상자는 $11.25입니다. 지금 어떤 맛이 있는지는 (808) 260-1835로 물어보세요.',
      menuLabel: '전체 메뉴 보기',
      directionsLabel: '길찾기',
    },
    sections: [
      {
        h2: '1개, 3개, 6개, 12개 가격',
        body:
          '어떤 맛이든 가격은 같습니다. 개당 가격은 3개부터 내려가고, 6개와 12개도 똑같이 개당 $3.75입니다. 그러니 오늘 먹을 만큼만 사면 됩니다.',
        bullets: [
          '1개: $3.95',
          '3개: $11.25 (개당 $3.75, 낱개로 3개 살 때보다 $0.60 저렴)',
          '6개: $22.50 (개당 $3.75)',
          '12개: $45.00 (개당 $3.75)',
        ],
        pullout: {
          title: '몇 개를 살지 고민된다면',
          body: '저희 매장 모찌도넛은 낱개 1개($3.95) 주문이 가장 많고, 그다음이 3개입니다. 식감이 궁금하면 1개로 충분합니다. 둘이서 여러 맛을 비교하려면 3개가 알맞습니다.',
        },
      },
      {
        h2: '여러 맛으로 상자 채우는 법',
        body:
          '카운터에 개수를 말하고 진열대에서 맛을 고르면 됩니다. 먼저 플레인을 하나 넣으면 반죽 자체의 맛을 알 수 있습니다. 나머지는 서로 다른 계열로 고르세요. 원하는 맛이 없으면 비슷한 계열에서 바꾸면 됩니다.',
        bullets: [
          '3개: 플레인, 우베(보라색 참마), 구아바 파인애플',
          '6개: 플레인, 우베, 말차, 흑임자, 쿠키앤크림, 망고',
          '12개: 위 6가지를 2개씩. 마지막 하나를 두고 다툴 일이 없습니다',
          '초콜릿 계열: 다크초콜릿, 누텔라, 쿠키앤크림',
          '견과류·깨 계열: 피스타치오, 땅콩버터, 흑임자',
          '과일 계열: 유자, 망고, 딸기, 블루베리, 구아바 파인애플',
        ],
      },
      {
        h2: '맛이 가장 다양한 시간',
        body:
          '문을 여는 오전 7시에 가까운 아침입니다. 진열되는 맛은 시간마다 달라지고, 인기 있는 맛은 다 팔릴 수 있습니다. 꼭 먹고 싶은 맛이 있거나 12개를 살 계획이라면 일찍 오거나 (808) 260-1835로 먼저 전화하세요. 오후 9시까지 열기 때문에 저녁 식사 후에도 들를 수 있지만, 그때는 남아 있는 맛 중에서 골라야 합니다.',
      },
      {
        h2: '찾아오는 길, 해변에 가져가기',
        body:
          '주소는 2142 Kalākaua Ave, Honolulu, HI 96815입니다. 와이키키 비치까지 걸어서 약 5분입니다. 모찌도넛은 작은 공이 이어진 모양이라 들고 가기 편하고, 하나씩 떼어 나눠 먹기 좋습니다. 글레이즈가 녹지 않게 상자는 그늘에 두세요. 음료는 코나 콜드브루가 $6.95, 라떼가 $6.35입니다. 모찌도넛 1개와 콜드브루는 메뉴 가격으로 합쳐서 $10.90입니다.',
      },
    ],
    faq: [
      {
        q: '와이키키에서 모찌도넛은 어디서 파나요?',
        a: '2142 Kalākaua Ave의 Kona Coffee Donut?에서 팝니다. 와이키키 비치에서 걸어서 약 5분이고, 매일 오전 7시부터 오후 9시까지 엽니다. 1개 $3.95입니다.',
      },
      {
        q: '호놀룰루와 오아후에서 모찌도넛 맛집은 어디인가요?',
        a: '어떤 스타일을 좋아하는지에 따라 다릅니다. 저희 도넛은 하나씩 떼어 먹는 링 모양이고 24가지 맛이 있으며, 매장은 와이키키 2142 Kalākaua Ave에 있습니다. 와이키키에 매장이 두 곳 있는 릴리하 베이커리도 포이 모찌 도넛을 대표 메뉴 중 하나로 소개합니다. 현재 메뉴는 그곳 공식 사이트에서 확인하세요.',
      },
      {
        q: '하와이 모찌도넛 가격은 얼마인가요?',
        a: '와이키키 저희 매장에서는 1개 $3.95, 3개 $11.25, 6개 $22.50, 12개 $45.00입니다. 가격은 가게마다 다릅니다.',
      },
      {
        q: '1개만 살 수 있나요?',
        a: '네. 어떤 맛이든 1개 $3.95입니다. 저희 매장 모찌도넛은 낱개 주문이 가장 많습니다.',
      },
      {
        q: '한 상자에 여러 맛을 섞을 수 있나요?',
        a: '네. 3개, 6개, 12개 모두 진열된 맛 중에서 마음대로 섞을 수 있습니다. 맛에 따라 가격이 달라지지 않습니다.',
      },
      {
        q: '12개를 사면 3개보다 개당 더 싼가요?',
        a: '아니요. 3개, 6개, 12개 모두 개당 $3.75입니다. 낱개는 $3.95입니다.',
      },
      {
        q: '모찌도넛은 무엇으로 만드나요?',
        a: '모찌도넛은 일반적으로 찹쌀가루나 타피오카 가루로 만들고, 밀가루를 넣는 레시피도 있습니다. 작은 공 8개가 이어진 링 모양이 흔합니다. 저희 도넛의 재료가 궁금하거나 알레르기가 있다면 주문 전에 카운터나 전화 (808) 260-1835로 물어보세요.',
      },
      {
        q: '다음 날까지 두고 먹어도 맛있나요?',
        a: '산 당일에 먹는 것이 가장 맛있습니다. 아침으로 먹을 거라면 그날 아침에 사는 편이 낫습니다. 오전 7시에 엽니다.',
      },
    ],
    finalCTA: {
      headline: '직접 와서 맛을 골라 보세요',
      body: '매일 오전 7시부터 오후 9시까지 엽니다. 맛이 다양한 아침에 오세요. 1개 $3.95, 6개 $22.50입니다.',
      visitLabel: '길찾기',
      callLabel: '전화하기',
    },
  },

  zh: {
    hero: {
      title: '威基基麻糬甜甜圈：哪里买，多少钱',
      subtitle: '2142 Kalākaua Ave，1个$3.95，3个$11.25，6个$22.50，12个$45.00。',
      date: '2027年1月更新',
      readTime: '约3分钟阅读',
      badge: '麻糬甜甜圈',
    },
    intro:
      '在威基基买麻糬甜甜圈，可以到2142 Kalākaua Ave的Kona Coffee Donut?，1个$3.95，3个$11.25。我们每天早上7点到晚上9点营业，从威基基海滩步行约5分钟。菜单上有24种口味，一盒里可以自由混搭。想要口味选择多，请早点来。',
    visitCTA: {
      headline: '从威基基海滩步行约5分钟的麻糬甜甜圈',
      body: '单个$3.95，可混搭的3个装$11.25。想知道现在有哪些口味，可致电 (808) 260-1835。',
      menuLabel: '查看全部菜单',
      directionsLabel: '获取路线',
    },
    sections: [
      {
        h2: '1个、3个、6个、12个的价格',
        body:
          '所有口味价格相同。从3个起，单价降到$3.75；买6个或12个，单价也一样。所以按今天吃得完的数量买就好。',
        bullets: [
          '1个：$3.95',
          '3个：$11.25（每个$3.75，比单买3个省$0.60）',
          '6个：$22.50（每个$3.75）',
          '12个：$45.00（每个$3.75）',
        ],
        pullout: {
          title: '买几个合适',
          body: '我们店的麻糬甜甜圈，点单个（$3.95）的最多，其次是3个装。只想尝尝口感，1个就够。两个人想比较不同口味，3个正好。',
        },
      },
      {
        h2: '一盒怎么搭配口味',
        body:
          '先告诉店员要几个，再从陈列柜里挑口味。建议先选一个原味，尝尝面团本身的味道，再加几种风格差别大的。如果想要的口味没有了，换一个同类的就行。',
        bullets: [
          '3个装：原味、Ube（紫山药）、芭乐凤梨',
          '6个装：原味、Ube、抹茶、黑芝麻、曲奇奶油（Cookies & Creme）、芒果',
          '12个装：上面6种各两个，不用抢最后一个',
          '巧克力类：黑巧克力、Nutella、曲奇奶油',
          '坚果芝麻类：开心果、花生酱、黑芝麻',
          '水果类：日本香橙（Yuzu）、芒果、草莓、蓝莓、芭乐凤梨',
        ],
      },
      {
        h2: '几点来口味最多',
        body:
          '早上，越接近7点开门越好。陈列的口味会随时段变化，热门口味可能卖完。如果一定要某个口味，或者要买12个，请早点来，或先致电 (808) 260-1835。我们营业到晚上9点，晚饭后也可以来，不过只能从剩下的口味里选。',
      },
      {
        h2: '怎么来，怎么带去海滩',
        body:
          '地址是2142 Kalākaua Ave, Honolulu, HI 96815，步行约5分钟就到威基基海滩。麻糬甜甜圈由一颗颗小面球连成一圈，好拿，也方便掰开分着吃。盒子请放在阴凉处，以免糖霜融化。饮料方面，科纳冷萃$6.95，拿铁$6.35。一个麻糬甜甜圈加一杯冷萃，按菜单价共$10.90。',
      },
    ],
    faq: [
      {
        q: '威基基附近哪里有麻糬甜甜圈？',
        a: '2142 Kalākaua Ave的Kona Coffee Donut?。从威基基海滩步行约5分钟，每天7点至21点营业，1个$3.95。',
      },
      {
        q: '檀香山和欧胡岛哪家麻糬甜甜圈好吃？',
        a: '看你喜欢哪一种。我们的是可以一颗颗掰开的圈形，有24种口味，店在威基基的2142 Kalākaua Ave。Liliha Bakery在威基基有两家分店，也把Poi Mochi Donuts列为招牌之一，目前的菜单请看其官网。',
      },
      {
        q: '夏威夷的麻糬甜甜圈多少钱？',
        a: '我们威基基店1个$3.95，3个$11.25，6个$22.50，12个$45.00。各家店价格不同。',
      },
      {
        q: '可以只买一个吗？',
        a: '可以。任何口味都是1个$3.95。我们店的麻糬甜甜圈，点单个的最多。',
      },
      {
        q: '一盒可以混搭口味吗？',
        a: '可以。3个、6个、12个装都可以从陈列柜里任意搭配，价格不因口味而变。',
      },
      {
        q: '买12个比买3个单价更低吗？',
        a: '不会。3个、6个、12个装都是每个$3.75，单买1个是$3.95。',
      },
      {
        q: '麻糬甜甜圈是用什么做的？',
        a: '麻糬甜甜圈一般用糯米粉或木薯粉制作，有些配方还会加小麦粉。常见的形状是八颗小面球连成一圈。想了解我们店的用料，或者有过敏情况，请在点单前询问店员或致电 (808) 260-1835。',
      },
      {
        q: '可以放到第二天吃吗？',
        a: '买的当天吃最好。如果想当早餐，建议当天早上再买，我们7点开门。',
      },
    ],
    finalCTA: {
      headline: '来店里挑你喜欢的口味',
      body: '每天7点至21点营业，早上口味最多。1个$3.95，6个$22.50。',
      visitLabel: '获取路线',
      callLabel: '打电话',
    },
  },

  es: {
    hero: {
      title: 'Mochi donuts en Waikīkī: dónde comprarlos y cuánto cuestan',
      subtitle: 'Uno cuesta $3.95, tres $11.25, seis $22.50 y doce $45.00 en 2142 Kalākaua Ave.',
      date: 'Actualizado en enero de 2027',
      readTime: '3 min de lectura',
      badge: 'Mochi Donuts',
    },
    intro:
      'En Waikīkī puedes comprar mochi donuts en Kona Coffee Donut?, 2142 Kalākaua Ave, a $3.95 cada uno o $11.25 por tres. Abrimos todos los días de 7 AM a 9 PM, a unos 5 minutos a pie de la playa de Waikīkī. Hay 24 sabores en el menú y puedes combinarlos en una caja. Para tener más sabores donde elegir, ven temprano.',
    visitCTA: {
      headline: 'Mochi donuts a unos 5 minutos a pie de la playa',
      body: 'Uno por $3.95, o una caja surtida de tres por $11.25. Llama al (808) 260-1835 para preguntar qué sabores hay en la vitrina.',
      menuLabel: 'Ver Menú',
      directionsLabel: 'Cómo llegar',
    },
    sections: [
      {
        h2: 'Precios de uno, tres, seis y doce',
        body:
          'Todos los sabores cuestan lo mismo. El precio por unidad baja una sola vez, a partir de tres. Con seis o doce sigue siendo de $3.75 cada uno, así que compra los que vayas a comer hoy.',
        bullets: [
          '1 mochi donut: $3.95',
          '3 mochi donuts: $11.25 ($3.75 cada uno, $0.60 menos que tres sueltos)',
          '6 mochi donuts: $22.50 ($3.75 cada uno)',
          '12 mochi donuts: $45.00 ($3.75 cada uno)',
        ],
        pullout: {
          title: 'Cuántos pedir',
          body: 'De nuestros mochi donuts, lo más pedido es uno suelto, a $3.95. Le sigue la caja de tres. Con uno basta para probar la textura. Con tres, dos personas pueden compartir y comparar sabores.',
        },
      },
      {
        h2: 'Cómo armar una caja surtida',
        body:
          'Di en el mostrador cuántos quieres y elige los sabores de la vitrina. Empieza con uno natural (Plain) para probar la masa sola. Después suma sabores muy distintos entre sí. Si alguno no está, cámbialo por otro del mismo grupo.',
        bullets: [
          'Caja de tres: natural, ube (ñame morado), guayaba con piña',
          'Caja de seis: natural, ube, matcha, sésamo negro, Cookies & Creme, mango',
          'Caja de doce: dos de cada uno de los seis anteriores, para que nadie pelee por el último',
          'De chocolate: chocolate oscuro, Nutella, Cookies & Creme',
          'De frutos secos y semillas: pistacho, mantequilla de maní, sésamo negro',
          'De fruta: yuzu, mango, fresa, arándano, guayaba con piña',
        ],
      },
      {
        h2: 'A qué hora hay más sabores',
        body:
          'Por la mañana, cerca de las 7 AM, cuando abrimos. La vitrina cambia durante el día y los sabores populares se pueden agotar. Si quieres un sabor en concreto, o doce mochi donuts, ven temprano o llama antes al (808) 260-1835. Abrimos hasta las 9 PM, así que también puedes venir después de cenar, pero elegirás entre los que queden.',
      },
      {
        h2: 'Cómo llegar y llevar la caja a la playa',
        body:
          'Estamos en 2142 Kalākaua Ave, Honolulu, HI 96815. La playa de Waikīkī queda a unos 5 minutos a pie. Los mochi donuts son fáciles de llevar y de compartir, porque cada aro está hecho de bolitas que se separan con la mano. Deja la caja a la sombra para que no se derrita el glaseado. Para beber, el Kona Cold Brew cuesta $6.95 y el latte $6.35. Un mochi donut y un cold brew suman $10.90 a precio de menú.',
      },
    ],
    faq: [
      {
        q: '¿Dónde hay mochi donuts cerca de mí en Waikīkī?',
        a: 'En Kona Coffee Donut?, 2142 Kalākaua Ave, a unos 5 minutos a pie de la playa de Waikīkī. Abrimos todos los días de 7 AM a 9 PM. Uno cuesta $3.95.',
      },
      {
        q: '¿Dónde están los mejores mochi donuts de Honolulu y Oʻahu?',
        a: 'Depende del estilo que te guste. Los nuestros son aros que se separan en bolitas, en 24 sabores, en 2142 Kalākaua Ave, Waikīkī. Liliha Bakery, que tiene dos locales en Waikīkī, también menciona los Poi Mochi Donuts entre sus especialidades. Consulta el menú actual en su sitio.',
      },
      {
        q: '¿Cuánto cuesta un mochi donut en Hawái?',
        a: 'En nuestra tienda de Waikīkī, uno cuesta $3.95, tres $11.25, seis $22.50 y doce $45.00. Cada tienda tiene sus propios precios.',
      },
      {
        q: '¿Puedo comprar solo uno?',
        a: 'Sí. Uno cuesta $3.95 en cualquier sabor. De nuestros mochi donuts, uno suelto es lo más pedido.',
      },
      {
        q: '¿Puedo mezclar sabores en una caja?',
        a: 'Sí. Las cajas de tres, seis y doce pueden llevar cualquier mezcla de lo que haya en la vitrina. El precio no cambia según el sabor.',
      },
      {
        q: '¿Sale más barato cada mochi donut en la docena que en la caja de tres?',
        a: 'No. En las cajas de tres, seis y doce, cada uno sale a $3.75. Uno suelto cuesta $3.95.',
      },
      {
        q: '¿De qué están hechos los mochi donuts?',
        a: 'En general, los mochi donuts se hacen con harina de arroz glutinoso o harina de tapioca, y algunas recetas añaden harina de trigo. La forma habitual es un aro de ocho bolitas unidas. Para saber qué llevan los nuestros, o si tienes alguna alergia, pregunta en el mostrador o llama al (808) 260-1835 antes de pedir.',
      },
      {
        q: '¿Se pueden guardar para el día siguiente?',
        a: 'Están mejor el día que los compras. Si los quieres para desayunar, es mejor comprarlos esa misma mañana. Abrimos a las 7 AM.',
      },
    ],
    finalCTA: {
      headline: 'Ven a elegir tus sabores',
      body: 'Abrimos todos los días de 7 AM a 9 PM. Por la mañana hay más sabores. Uno cuesta $3.95 y seis $22.50.',
      visitLabel: 'Cómo llegar',
      callLabel: 'Llámanos',
    },
  },
};

export default function Page() {
  const params = useParams();
  const locale = (params?.locale as Locale) || 'en';
  return <RevenueBlogPost locale={locale} config={config} content={content[locale]} />;
}
