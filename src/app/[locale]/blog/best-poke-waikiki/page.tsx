'use client';

import { useParams } from 'next/navigation';
import RevenueBlogPost, { BlogContent, Locale } from '@/components/RevenueBlogPost';

const config = {
  slug: 'best-poke-waikiki',
  imageSrc: '/images/blog/best-poke-waikiki.jpg',
  imageAlt: 'Ahi poke bowl with avocado and limu on a picnic table by the beach, with an iced coffee',
  schemaHeadline: 'Best Poke in Waikiki: Where to Buy It and What to Order',
  schemaDescription:
    'Where to buy a poke bowl or poke by the pound in Waikiki, with addresses, which style to order first, how to order at the counter, and how long poke can stay out of the fridge.',
  datePublished: '2026-09-09',
  dateModified: '2026-12-28',
  related: [
    { path: '/blog/must-try-foods-waikiki', label: { en: '10 must-try foods in Waikiki', ja: 'ワイキキで絶対食べたい10品', ko: '와이키키 필수 음식 10가지', zh: '威基基必吃10种美食', es: '10 comidas imperdibles en Waikiki' } },
    { path: '/blog/cheap-eats-waikiki', label: { en: 'Cheap eats in Waikiki', ja: 'ワイキキの安くて美味しい店', ko: '와이키키 가성비 맛집', zh: '威基基平价美食', es: 'Comer barato en Waikiki' } },
    { path: '/blog/best-bingsu-waikiki', label: { en: 'Bingsu in Waikiki: dessert after poke', ja: 'ワイキキのビンス：ポケの後のデザートに', ko: '와이키키 빙수: 포케 먹고 디저트', zh: '威基基雪冰：吃完poke来份甜品', es: 'Bingsu en Waikiki: postre después del poke' } },
    { path: '/blog/best-kona-coffee-waikiki', label: { en: 'Kona coffee in Waikiki', ja: 'ワイキキのコナコーヒー', ko: '와이키키 코나 커피', zh: '威基基科纳咖啡', es: 'Café Kona en Waikiki' } },
    { path: '/blog/waikiki-snacks-grab-and-go', label: { en: 'Grab-and-go beach food in Waikiki', ja: 'ワイキキのテイクアウト', ko: '와이키키 테이크아웃', zh: '威基基外带小吃', es: 'Comida para llevar en Waikiki' } },
  ],
  sources: [
    { title: 'Maguro Brothers Hawaii: locations and hours', url: 'https://magurobrothershawaii.com/' },
    { title: 'Foodland: Waikiki Market (Japanese)', url: 'https://jp.foodland.com/waikikimarket' },
    { title: 'Foodland: how its poke is sold', url: 'https://foodland.com/hawaiis-home-for-poke/' },
    { title: 'Foodland Farms Ala Moana', url: 'https://foodland.com/?p=3407' },
    { title: 'Hawaii.com: where to eat in Waikiki', url: 'https://hawaii.com/oahu/dining/waikiki' },
    { title: 'Hawaiʻi Magazine: Ono Seafood (January 2025)', url: 'https://www.hawaiimagazine.com/top-poke-spot-on-oahu-according-to-yelp/' },
    { title: 'Waikiki Resort Hotel: poke near Waikiki Beach', url: 'https://www.waikikiresort.com/blog/best-poke-waikiki-beach-honolulu' },
    { title: 'Onolicious Hawaii: what is poke', url: 'https://onolicioushawaii.com/what-is-poke/' },
    { title: 'Wikipedia: poke (dish)', url: 'https://en.wikipedia.org/wiki/Poke_(dish)' },
    { title: 'FDA: serving seafood safely', url: 'https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-fresh-and-frozen-seafood-safely' },
  ],
};

const content: Record<Locale, BlogContent> = {
  en: {
    hero: {
      title: 'Best Poke in Waikiki: Where to Buy It and What to Order',
      subtitle: 'Counters with addresses, the style to try first, and how to order a bowl or a half pound.',
      date: 'Updated December 2026',
      readTime: '5 min read',
      badge: 'Waikīkī Food Guide',
    },
    intro:
      'For a poke bowl in Waikīkī, go to Maguro Brothers in the basement of Waikiki Shopping Plaza, 2250 Kalākaua Ave. For poke by the pound, go to the poke counter at Waikiki Market, 2380 Kūhiō Ave. If you can leave Waikīkī, Ono Seafood at 747 Kapahulu Ave makes each bowl to order. New to poke? Order shoyu ahi. We are a coffee and donut shop and do not sell poke, so this is a list to choose from, not a ranking.',
    visitCTA: {
      headline: 'After the Poke: Coffee and a Malasada',
      body:
        'Kona Coffee Donut? is at 2142 Kalākaua Ave, open 7 AM to 9 PM every day. Order a cream malasada ($4.95) and a Kona Cold Brew (from $6.95).',
      menuLabel: 'View Menu',
      directionsLabel: 'Get Directions',
    },
    sections: [
      {
        h2: 'Where to Get Poke in Waikīkī',
        body:
          'These counters are inside Waikīkī. Opening times change, especially around holidays, so check with the shop before a long walk.',
        bullets: [
          'Maguro Brothers, 2250 Kalākaua Ave, basement of Waikiki Shopping Plaza. Poke bowls, poke cups and sashimi, takeout only. Its site lists Monday to Friday 11:30 AM to 2 PM and 5 to 8 PM, Saturday 5 to 8 PM, closed Sunday. Sashimi platters can be ordered ahead online',
          'Waikiki Market, 2380 Kūhiō Ave. This is a Foodland grocery store that opens at 6 AM. Build your own bowl with poke, sides, sauce and toppings, or buy poke by the pound. There is an outdoor lānai where you can eat',
          'Maguro Spot, 2441 Kūhiō Ave. Tuna poke bowls with vegetables and rice',
          'Poké Bar Waikiki, 2526 Kalākaua Ave. Build a bowl on rice, noodles or greens',
        ],
        pullout: {
          title: 'Maguro Brothers: go to the Waikīkī shop',
          body: 'Its site says the last day at the Chinatown shop is Sunday, January 10. The Waikīkī shop at 2250 Kalākaua Ave stays open.',
        },
      },
      {
        h2: 'Poke Just Outside Waikīkī',
        body: 'Two more counters are worth knowing if you have a car, a bus pass or time for a longer walk.',
        bullets: [
          'Ono Seafood, 747 Kapahulu Ave. Bowls made to order, or poke by the pound. Hawaiʻi Magazine reported nine flavors in 2025, with shoyu ahi the most popular. Seating was two picnic tables outside. Check the opening days before you go',
          'Foodland Farms Ala Moana, 1450 Ala Moana Blvd, at Ala Moana Center. Open 6 AM to 10 PM daily. Foodland sells poke by the pound, in bowls over hot rice and in bento boxes',
        ],
      },
      {
        h2: 'Which Poke to Order First',
        body:
          'Ahi is tuna. The name in front of it tells you the seasoning. You may also see salmon or tako, which is octopus.',
        bullets: [
          'Shoyu ahi: soy sauce, sesame oil, green onion and sweet onion. Start here',
          'Hawaiian style or limu ahi: sea salt, limu seaweed and ʻinamona, a relish of roasted kukui nut. Tastes of the sea, with no creamy sauce',
          'Spicy ahi: a mayonnaise sauce with chili, often with fish roe',
          'Cannot decide? Ask if you can have two kinds in one bowl, such as shoyu and limu',
        ],
      },
      {
        h2: 'How to Order at the Counter',
        body:
          'You can buy poke two ways: as a bowl over rice, or by weight in a container. For weight, half a pound is about 227 g. If you are only tasting, ask for a quarter pound, about 113 g.',
        bullets: [
          'Say: "A half pound of shoyu ahi, please" or "A bowl with shoyu ahi and limu ahi"',
          'Ask which poke was mixed most recently',
          'The sign shows the price per pound. Half a pound costs half of that, before tax',
          'Shoyu poke has soy and sesame, and Hawaiian style can have kukui nut. If you have an allergy, tell the staff before you order',
        ],
      },
      {
        h2: 'Taking Poke to the Beach',
        body:
          'Buy it last, just before you sit down. The FDA says seafood should not be out of the fridge for more than 2 hours, or 1 hour when it is above 90°F (32°C). Ask for ice or bring a small cooler bag. Pick a shaded table, and take chopsticks and napkins from the counter.',
      },
      {
        h2: 'Coffee and Dessert After Poke',
        body:
          'Poke is salty, so something sweet and a cold coffee go well after it. Maguro Brothers closes at 8 PM and we close at 9 PM, so there is time after dinner. Before a poke lunch, come for coffee from 7 AM. We are about a 5-minute walk from Waikīkī Beach.',
        bullets: [
          'Cream malasada, $4.95: fried dough with a filling such as custard, ube cream, coconut or Nutella. It is our most ordered malasada',
          'Kona Cold Brew, from $6.95: coffee steeped in cold water and served cold. It is one of our most ordered coffee drinks',
          'Both together: from $11.90 before tax',
        ],
      },
    ],
    faq: [
      {
        q: 'Where is the best poke in Waikiki?',
        a: 'It depends on what you want. For a poke bowl or sashimi, try Maguro Brothers at 2250 Kalākaua Ave. For poke by the pound or an early start, try Waikiki Market at 2380 Kūhiō Ave. For made-to-order bowls just outside Waikīkī, try Ono Seafood at 747 Kapahulu Ave.',
      },
      {
        q: 'Where can I get a poke bowl near Waikiki Beach?',
        a: 'Maguro Brothers (2250 Kalākaua Ave), Waikiki Market (2380 Kūhiō Ave), Maguro Spot (2441 Kūhiō Ave) and Poké Bar Waikiki (2526 Kalākaua Ave) are all in Waikīkī.',
      },
      {
        q: 'How much does poke cost in Waikiki?',
        a: 'Prices change, so read the board on the day. Poke by weight is priced per pound: a half pound is half the price on the sign, before tax.',
      },
      {
        q: 'What kind of poke should I try first?',
        a: 'Shoyu ahi. It is tuna with soy sauce, sesame oil and onion. Next, try Hawaiian style with limu seaweed and salt.',
      },
      {
        q: 'What is the difference between poke and a poke bowl?',
        a: 'Poke is the seasoned, cut-up fish. In Hawaiʻi a poke bowl is that poke over rice. Some shops also let you add toppings and sauces.',
      },
      {
        q: 'Where can I get poke in Waikiki on a Sunday?',
        a: 'Maguro Brothers is closed on Sunday. Waikiki Market lists the same hours every day, starting at 6 AM.',
      },
      {
        q: 'Is poke raw, and who should not eat it?',
        a: 'Most poke is raw fish. The FDA advises pregnant women, children, older adults and people with a weakened immune system not to eat raw fish. Ask the counter about cooked choices.',
      },
      {
        q: 'How do you say poke?',
        a: 'POH-kay, in two syllables. In Hawaiian it means to slice, or to cut crosswise into pieces.',
      },
      {
        q: 'Does Kona Coffee Donut? sell poke?',
        a: 'No. We sell coffee, malasadas, mochi donuts and shaved ice at 2142 Kalākaua Ave, 7 AM to 9 PM every day.',
      },
    ],
    finalCTA: {
      headline: 'Poke First, Then Something Sweet',
      body: 'A cream malasada is $4.95 and Kona Cold Brew starts at $6.95. Open until 9 PM, about a 5-minute walk from Waikīkī Beach.',
      visitLabel: 'Visit Us Today',
      callLabel: 'Call (808) 260-1835',
    },
  },
  ja: {
    hero: {
      title: 'ワイキキのポケ：どこで買う？何を頼む？',
      subtitle: '住所つきのお店リスト、最初に試したい味、ボウルと量り売りの頼み方をまとめました。',
      date: '2026年12月更新',
      readTime: '読了5分',
      badge: 'ワイキキグルメ',
    },
    intro:
      'ワイキキでポケボウルを食べるなら、ワイキキ・ショッピングプラザ地下のMaguro Brothers（2250 Kalākaua Ave）へ。量り売りなら、Waikiki Market（2380 Kūhiō Ave）のポケカウンターが便利です。ワイキキの外まで行けるなら、注文ごとにボウルを作るOno Seafood（747 Kapahulu Ave）もあります。初めての方は醤油アヒからどうぞ。当店はコーヒーとドーナツの店でポケは売っていません。順位ではなく、選ぶためのリストとしてご覧ください。',
    visitCTA: {
      headline: 'ポケの後は、コーヒーとマラサダ',
      body: 'Kona Coffee Donut?は2142 Kalākaua Ave、毎日朝7時から夜9時まで営業。クリームマラサダ（$4.95）とコナ・コールドブリュー（$6.95から）をどうぞ。',
      menuLabel: 'メニューを見る',
      directionsLabel: '行き方を確認',
    },
    sections: [
      {
        h2: 'ワイキキでポケが買えるお店',
        body: 'どれもワイキキの中にあります。営業時間は祝日などで変わるので、出かける前にお店の情報をご確認ください。',
        bullets: [
          'Maguro Brothers：2250 Kalākaua Ave、ワイキキ・ショッピングプラザ地下。ポケボウル、ポケカップ、刺身。持ち帰りのみ。公式サイトの営業時間は月〜金 11:30〜14:00と17:00〜20:00、土 17:00〜20:00、日曜休み。刺身の盛り合わせはネットで事前注文できます',
          'Waikiki Market：2380 Kūhiō Ave。Foodland系列のスーパーで、朝6時に開きます。ポケ、サイド、ソース、トッピングを選ぶボウルのほか、量り売りも。外のラナイで食べられます',
          'Maguro Spot：2441 Kūhiō Ave。マグロのポケに野菜とご飯を合わせたボウルのお店',
          'Poké Bar Waikiki：2526 Kalākaua Ave。ご飯、麺、葉野菜から土台を選んで作るボウル',
        ],
        pullout: {
          title: 'Maguro Brothersはワイキキ店へ',
          body: '公式サイトによると、チャイナタウン店の営業は1月10日（日）が最終日です。2250 Kalākaua Aveのワイキキ店は営業を続けます。',
        },
      },
      {
        h2: 'ワイキキのすぐ外なら',
        body: '車やバスを使う方、少し長く歩ける方には、次の2軒もあります。',
        bullets: [
          'Ono Seafood：747 Kapahulu Ave。注文を受けて作るボウルと量り売り。2025年のHawaiʻi Magazineの記事では味は9種類、一番人気は醤油アヒ。席は外のピクニックテーブル2台でした。営業日は事前に確認を',
          'Foodland Farms Ala Moana：1450 Ala Moana Blvd、アラモアナセンター内。毎日6:00〜22:00。Foodlandのポケは量り売り、温かいご飯のボウル、弁当の3通りです',
        ],
      },
      {
        h2: '最初に頼みたい味',
        body: '「アヒ」はマグロのこと。その前に付く言葉が味付けです。サーモンやタコのポケもあります。',
        bullets: [
          '醤油アヒ（Shoyu Ahi）：醤油、ごま油、青ねぎ、甘い玉ねぎ。まずはこれ',
          'ハワイアンスタイル、リムアヒ：海塩、海藻のリム、炒ったククイナッツの薬味イナモナ。磯の香りがします',
          'スパイシーアヒ（Spicy Ahi）：唐辛子入りのマヨネーズ味。魚卵が入ることも',
          '迷ったら、醤油とリムなど2種類を1つのボウルにできるか聞いてみましょう',
        ],
      },
      {
        h2: 'カウンターでの頼み方',
        body: '買い方は、ご飯にのせたボウルか、容器に入れる量り売りの2つ。1/2ポンドは約227g、味見なら1/4ポンド（約113g）で頼みましょう。',
        bullets: [
          '"A half pound of shoyu ahi, please."（醤油アヒを1/2ポンドください）',
          '"Which one was made most recently?"（一番新しく作ったのはどれですか）',
          '値札は1ポンドの値段です。1/2ポンドならその半額に税が加わります',
          '醤油味には大豆とごま、ハワイアンスタイルにはククイナッツが入ることがあります。アレルギーのある方は注文前にお店へ',
        ],
      },
      {
        h2: 'ビーチで食べるとき',
        body: '買うのは食べる直前に。FDA（米食品医薬品局）は、魚介を冷蔵庫の外に置く時間を2時間まで、気温が32℃を超える日は1時間までとしています。氷をもらうか保冷バッグを用意し、日陰で食べましょう。',
      },
      {
        h2: 'ポケの後のコーヒーとデザート',
        body: '塩気のあるポケの後には、甘いものと冷たいコーヒーが合います。Maguro Brothersは20時まで、当店は21時まで。夕食の後でも間に合います。昼にポケを食べる日は、朝7時からコーヒーをどうぞ。ワイキキビーチから歩いて約5分です。',
        bullets: [
          'クリームマラサダ $4.95：揚げた生地にカスタード、ウベクリーム、ココナッツ、ヌテラなどを詰めたもの。当店で一番注文の多いマラサダです',
          'コナ・コールドブリュー $6.95から：水で抽出した冷たいコーヒー。当店で注文の多いコーヒーの1つです',
          '2つ合わせて税別$11.90から',
        ],
      },
    ],
    faq: [
      { q: 'ワイキキでおすすめのポケは？', a: '目的で選びましょう。刺身も楽しみたいならMaguro Brothers（2250 Kalākaua Ave）、量り売りや朝早くならWaikiki Market（2380 Kūhiō Ave）、少し足を延ばすならOno Seafood（747 Kapahulu Ave）です。' },
      { q: 'ワイキキのポケはいくら？', a: '値段は変わるので、当日の値札をご確認ください。量り売りは1ポンド単位の表示で、1/2ポンドならその半額に税が加わります。' },
      { q: '初めてなら何味がいい？', a: '醤油アヒです。醤油、ごま油、玉ねぎで和えたマグロです。次は海藻と塩のハワイアンスタイルを。' },
      { q: 'ポケとポケボウルの違いは？', a: 'ポケは切って味付けした魚のこと。ハワイでは、それをご飯にのせたものをポケボウルと呼びます。' },
      { q: '日曜日に買えるお店は？', a: 'Maguro Brothersは日曜休みです。Waikiki Marketは毎日同じ時間で、朝6時から開いています。' },
      { q: '生魚を控えたほうがいい人は？', a: 'FDAは、妊娠中の方、お子さま、高齢の方、免疫力が下がっている方に、生の魚を避けるよう勧めています。火を通したものがあるか、お店で聞いてみてください。' },
      { q: 'Kona Coffee Donut?でポケは買えますか？', a: 'いいえ。当店はコーヒー、マラサダ、モチドーナツ、かき氷の店です。2142 Kalākaua Ave、毎日朝7時〜夜9時。' },
    ],
    finalCTA: {
      headline: 'ポケの次は、甘いものを',
      body: 'クリームマラサダ$4.95、コナ・コールドブリュー$6.95から。夜9時まで営業、ワイキキビーチから歩いて約5分です。',
      visitLabel: '来店案内',
      callLabel: '電話 (808) 260-1835',
    },
  },
  ko: {
    hero: {
      title: '와이키키 포케, 어디서 사고 무엇을 주문할까',
      subtitle: '주소가 있는 가게 목록, 처음 먹기 좋은 맛, 포케볼과 무게 단위 주문법을 정리했습니다.',
      date: '2026년 12월 업데이트',
      readTime: '5분 분량',
      badge: '와이키키 맛집 가이드',
    },
    intro:
      '와이키키에서 포케볼을 먹으려면 와이키키 쇼핑 플라자 지하의 Maguro Brothers(2250 Kalākaua Ave)로 가세요. 무게로 사고 싶다면 Waikiki Market(2380 Kūhiō Ave)의 포케 코너가 편합니다. 와이키키 밖까지 갈 수 있다면 주문을 받고 볼을 만드는 Ono Seafood(747 Kapahulu Ave)도 있습니다. 처음이라면 쇼유 아히를 고르세요. 저희는 커피와 도넛 가게라 포케를 팔지 않습니다. 순위가 아니라 고르기 위한 목록으로 봐 주세요.',
    visitCTA: {
      headline: '포케 다음엔 커피와 말라사다',
      body: 'Kona Coffee Donut?은 2142 Kalākaua Ave에 있고 매일 아침 7시부터 밤 9시까지 엽니다. 크림 말라사다($4.95)와 코나 콜드브루($6.95부터)를 주문해 보세요.',
      menuLabel: '메뉴 보기',
      directionsLabel: '길찾기',
    },
    sections: [
      {
        h2: '와이키키에서 포케 파는 곳',
        body: '모두 와이키키 안에 있습니다. 연휴에는 영업시간이 바뀔 수 있으니 가기 전에 확인하세요.',
        bullets: [
          'Maguro Brothers: 2250 Kalākaua Ave, 와이키키 쇼핑 플라자 지하. 포케볼, 포케 컵, 사시미를 포장으로만 팝니다. 공식 사이트 기준 월~금 11:30~14:00와 17:00~20:00, 토 17:00~20:00, 일요일 휴무. 사시미 플래터는 온라인으로 미리 주문할 수 있습니다',
          'Waikiki Market: 2380 Kūhiō Ave. Foodland 계열 마트로 아침 6시에 엽니다. 포케, 사이드, 소스, 토핑을 골라 볼을 만들거나 무게로 살 수 있습니다. 야외 라나이에서 먹을 수 있습니다',
          'Maguro Spot: 2441 Kūhiō Ave. 참치 포케에 채소와 밥을 곁들인 포케볼 가게',
          'Poké Bar Waikiki: 2526 Kalākaua Ave. 밥, 면, 잎채소 중 하나를 바탕으로 볼을 만듭니다',
        ],
        pullout: {
          title: 'Maguro Brothers는 와이키키점으로',
          body: '공식 사이트에 따르면 차이나타운점은 1월 10일 일요일까지만 영업합니다. 2250 Kalākaua Ave의 와이키키점은 계속 엽니다.',
        },
      },
      {
        h2: '와이키키 바로 밖의 포케',
        body: '차나 버스를 타거나 조금 더 걸을 수 있다면 두 곳이 더 있습니다.',
        bullets: [
          'Ono Seafood: 747 Kapahulu Ave. 주문 후 만드는 볼과 무게 판매. 2025년 Hawaiʻi Magazine 기사에 따르면 맛은 9가지이고 쇼유 아히가 가장 인기였습니다. 자리는 바깥 피크닉 테이블 두 개였습니다. 가기 전에 영업일을 확인하세요',
          'Foodland Farms Ala Moana: 1450 Ala Moana Blvd, 알라모아나 센터. 매일 6:00~22:00. Foodland는 포케를 무게로, 따뜻한 밥 위에 올린 볼로, 도시락으로 팝니다',
        ],
      },
      {
        h2: '처음이라면 어떤 맛을 고를까',
        body: '"아히"는 참치입니다. 앞에 붙은 말이 양념을 뜻합니다. 연어나 문어(tako) 포케도 있습니다.',
        bullets: [
          '쇼유 아히(Shoyu Ahi): 간장, 참기름, 파, 단 양파. 첫 주문으로 좋습니다',
          '하와이안 스타일, 리무 아히(Limu Ahi): 바닷소금, 해초 리무, 볶은 쿠쿠이넛 양념 이나모나. 바다 향이 납니다',
          '스파이시 아히(Spicy Ahi): 매콤한 마요네즈 양념. 생선알이 들어가기도 합니다',
          '못 고르겠다면 쇼유와 리무처럼 두 가지를 한 볼에 담을 수 있는지 물어보세요',
        ],
      },
      {
        h2: '포케 주문하는 법',
        body: '밥 위에 올린 볼로 사거나, 용기에 담아 무게로 삽니다. 1/2파운드는 약 227g입니다. 맛만 보려면 1/4파운드(약 113g)를 달라고 하세요.',
        bullets: [
          '"A half pound of shoyu ahi, please." (쇼유 아히 반 파운드 주세요)',
          '"Which one was made most recently?" (가장 최근에 만든 게 뭐예요?)',
          '가격표는 1파운드 가격입니다. 반 파운드면 그 절반에 세금이 붙습니다',
          '쇼유 포케에는 콩과 참깨, 하와이안 스타일에는 쿠쿠이넛이 들어갈 수 있습니다. 알레르기가 있으면 주문 전에 직원에게 말하세요',
        ],
      },
      {
        h2: '해변에서 먹을 때',
        body: '먹기 직전에 사세요. 미국 FDA는 해산물을 냉장고 밖에 2시간 넘게 두지 말라고 합니다. 기온이 32℃를 넘으면 1시간입니다. 얼음을 부탁하거나 작은 보랭백을 챙기고 그늘에서 드세요.',
      },
      {
        h2: '포케 먹고 커피와 디저트',
        body: '포케는 짭짤해서 단 것과 차가운 커피가 잘 어울립니다. Maguro Brothers는 저녁 8시, 저희는 밤 9시에 닫으니 저녁 식사 후에도 들를 수 있습니다. 점심에 포케를 먹는 날이라면 아침 7시부터 커피를 드실 수 있습니다. 와이키키 비치에서 걸어서 5분 정도입니다.',
        bullets: [
          '크림 말라사다 $4.95: 튀긴 반죽에 커스터드, 우베 크림, 코코넛, 누텔라 등을 채웠습니다. 저희 말라사다 중 주문이 가장 많습니다',
          '코나 콜드브루 $6.95부터: 찬물로 우려 차갑게 마시는 커피. 저희 가게에서 주문이 많은 커피 중 하나입니다',
          '둘을 같이 주문하면 세금 별도 $11.90부터',
        ],
      },
    ],
    faq: [
      { q: '와이키키 포케 맛집은 어디인가요?', a: '원하는 것에 따라 다릅니다. 사시미까지 먹고 싶으면 Maguro Brothers(2250 Kalākaua Ave), 무게로 사거나 아침 일찍 사려면 Waikiki Market(2380 Kūhiō Ave), 조금 멀리 갈 수 있으면 Ono Seafood(747 Kapahulu Ave)입니다.' },
      { q: '와이키키 포케 가격은 얼마인가요?', a: '가격은 바뀔 수 있으니 그날 가격표를 확인하세요. 무게로 살 때는 1파운드 기준이고, 반 파운드면 절반 가격에 세금이 붙습니다.' },
      { q: '처음 먹는데 어떤 포케가 좋나요?', a: '쇼유 아히입니다. 간장, 참기름, 양파로 무친 참치입니다. 그다음에는 해초와 소금으로 맛을 낸 하와이안 스타일을 드셔 보세요.' },
      { q: '포케와 포케볼은 무엇이 다른가요?', a: '포케는 썰어서 양념한 생선입니다. 하와이에서는 그 포케를 밥 위에 올린 것을 포케볼이라고 합니다.' },
      { q: '일요일에도 살 수 있나요?', a: 'Maguro Brothers는 일요일에 쉽니다. Waikiki Market은 매일 같은 시간에 열고, 아침 6시부터입니다.' },
      { q: '날생선을 피해야 하는 사람은요?', a: '미국 FDA는 임신부, 어린이, 고령자, 면역력이 약한 사람은 날생선을 먹지 말라고 권합니다. 익힌 메뉴가 있는지 가게에 물어보세요.' },
      { q: 'Kona Coffee Donut?에서 포케를 파나요?', a: '아니요. 저희는 커피, 말라사다, 모찌 도넛, 빙수를 팝니다. 2142 Kalākaua Ave, 매일 아침 7시부터 밤 9시까지입니다.' },
    ],
    finalCTA: {
      headline: '포케 먹고, 달콤한 것 하나',
      body: '크림 말라사다 $4.95, 코나 콜드브루 $6.95부터. 밤 9시까지 열고, 와이키키 비치에서 걸어서 5분 정도입니다.',
      visitLabel: '방문 안내',
      callLabel: '전화 (808) 260-1835',
    },
  },
  zh: {
    hero: {
      title: '威基基哪里吃poke：店铺地址和点单方法',
      subtitle: '几家店的地址、第一次该点的口味，以及盖饭和按磅买的点法。',
      date: '2026年12月更新',
      readTime: '5分钟',
      badge: '威基基美食指南',
    },
    intro:
      '在威基基想吃poke盖饭（夏威夷拌生鱼），可以去威基基购物广场地下的 Maguro Brothers，地址是 2250 Kalākaua Ave。想按磅买，去 Waikiki Market（2380 Kūhiō Ave）的poke柜台。如果可以走出威基基，747 Kapahulu Ave 的 Ono Seafood 每一碗都是现点现做。第一次吃，先点酱油金枪鱼（shoyu ahi）。我们是咖啡和甜甜圈店，不卖poke，所以这里只列出选择，不做排名。',
    visitCTA: {
      headline: '吃完poke，来杯咖啡配马拉萨达',
      body: 'Kona Coffee Donut? 在 2142 Kalākaua Ave，每天早上7点到晚上9点营业。可以点奶油马拉萨达（$4.95）和科纳冷萃（$6.95起）。',
      menuLabel: '查看菜单',
      directionsLabel: '获取路线',
    },
    sections: [
      {
        h2: '威基基哪里买poke',
        body: '下面几家都在威基基。节假日营业时间可能有变，出门前请先查一下。',
        bullets: [
          'Maguro Brothers：2250 Kalākaua Ave，威基基购物广场地下。有poke盖饭、杯装poke和刺身，只做外带。官网写的时间是周一至周五11:30到14:00、17:00到20:00，周六17:00到20:00，周日休息。刺身拼盘可以网上提前预订',
          'Waikiki Market：2380 Kūhiō Ave。这是 Foodland 旗下的超市，早上6点开门。可以自选poke、配菜、酱汁和浇头做一碗，也可以按磅买。户外露台可以坐下来吃',
          'Maguro Spot：2441 Kūhiō Ave。金枪鱼poke盖饭，配蔬菜和米饭',
          'Poké Bar Waikiki：2526 Kalākaua Ave。可选米饭、面或绿叶菜打底，自己搭配一碗',
        ],
        pullout: {
          title: 'Maguro Brothers 请去威基基店',
          body: '官网通知，唐人街店营业到1月10日（周日）为止。2250 Kalākaua Ave 的威基基店照常营业。',
        },
      },
      {
        h2: '威基基外面不远的poke',
        body: '开车、坐公交，或者愿意多走一段路，还有两家可以考虑。',
        bullets: [
          'Ono Seafood：747 Kapahulu Ave。盖饭现点现做，也按磅卖。Hawaiʻi Magazine 2025年的报道说有九种口味，酱油金枪鱼最受欢迎，座位只有门外两张野餐桌。去之前先确认营业日',
          'Foodland Farms Ala Moana：1450 Ala Moana Blvd，在阿拉莫阿那中心。每天6:00到22:00。Foodland 的poke可以按磅买，也有热米饭盖饭和便当',
        ],
      },
      {
        h2: '第一次吃，点哪种',
        body: 'Ahi 就是金枪鱼，前面的词说明调味。也有用三文鱼或章鱼（tako）做的poke。',
        bullets: [
          'Shoyu ahi（酱油）：酱油、芝麻油、葱和甜洋葱。先从这个开始',
          'Hawaiian style 或 limu ahi（夏威夷式）：海盐、海藻 limu，加上烤石栗做的调料 ʻinamona，有海水的咸鲜',
          'Spicy ahi（辣味）：带辣的蛋黄酱，有时加鱼子',
          '拿不定主意，可以问问能不能一碗放两种，比如酱油味和海藻味',
        ],
      },
      {
        h2: '在柜台怎么点',
        body: '有两种买法：盖在米饭上的一碗，或者装盒按重量卖。半磅约227克。只想尝尝，就要四分之一磅，约113克。',
        bullets: [
          '"A half pound of shoyu ahi, please."（请给我半磅酱油金枪鱼）',
          '"Which one was made most recently?"（哪一种是最新拌好的？）',
          '价牌写的是一磅的价格，半磅就是一半，另加税',
          '酱油味含大豆和芝麻，夏威夷式可能含石栗。有过敏的话，点单前先告诉店员',
        ],
      },
      {
        h2: '带去海滩吃',
        body: '快要吃的时候再买。美国FDA建议，海鲜离开冰箱不要超过2小时，气温高于32℃时不要超过1小时。可以向店里要冰，或带一个小保温袋，找阴凉的地方吃。',
      },
      {
        h2: '吃完poke的咖啡和甜品',
        body: 'Poke偏咸，之后吃点甜的、喝杯冰咖啡正合适。Maguro Brothers 晚上8点关门，我们开到9点，晚饭后过来也来得及。中午打算吃poke的话，早上7点起可以先来喝咖啡。从威基基海滩走到我们店约5分钟。',
        bullets: [
          '奶油马拉萨达 $4.95：炸面团夹馅，有卡仕达、ube（紫山药）奶油、椰子、能多益等口味。这是我们店里点得最多的马拉萨达',
          '科纳冷萃 $6.95起：用冷水浸泡的冰咖啡，是我们店里点得较多的咖啡之一',
          '两样一起，税前$11.90起',
        ],
      },
    ],
    faq: [
      { q: '威基基哪家poke好吃？', a: '看你想要什么。想同时吃刺身，去 Maguro Brothers（2250 Kalākaua Ave）。想按磅买或一早就买，去 Waikiki Market（2380 Kūhiō Ave）。愿意走远一点，去 Ono Seafood（747 Kapahulu Ave）。' },
      { q: '威基基的poke多少钱？', a: '价格会变动，以当天的价牌为准。按重量买时标的是一磅的价格，半磅就是一半，另加税。' },
      { q: '第一次吃poke点什么？', a: '点酱油金枪鱼（shoyu ahi），用酱油、芝麻油和洋葱拌成。下一次可以试加了海藻和海盐的夏威夷式。' },
      { q: 'Poke和poke碗有什么区别？', a: 'Poke是切块调味的鱼。在夏威夷，把它盖在米饭上就叫poke bowl。有些店还可以自选配料和酱汁。' },
      { q: '周日哪里能买到poke？', a: 'Maguro Brothers 周日休息。Waikiki Market 每天营业时间相同，早上6点开门。' },
      { q: '哪些人不适合吃生鱼？', a: '美国FDA建议孕妇、儿童、年长者和免疫力较弱的人不要吃生鱼。可以问问店里有没有熟的选择。' },
      { q: 'Kona Coffee Donut? 卖poke吗？', a: '不卖。我们卖咖啡、马拉萨达、麻糬甜甜圈和刨冰，地址是 2142 Kalākaua Ave，每天早上7点到晚上9点。' },
    ],
    finalCTA: {
      headline: '先吃poke，再来点甜的',
      body: '奶油马拉萨达$4.95，科纳冷萃$6.95起。营业到晚上9点，从威基基海滩步行约5分钟。',
      visitLabel: '立即到店',
      callLabel: '致电 (808) 260-1835',
    },
  },
  es: {
    hero: {
      title: 'Poke en Waikiki: dónde comprarlo y qué pedir',
      subtitle: 'Mostradores con dirección, el sabor para empezar y cómo pedir un bowl o media libra.',
      date: 'Actualizado en diciembre de 2026',
      readTime: '5 min',
      badge: 'Guía gastronómica',
    },
    intro:
      'Para comer un poke bowl en Waikiki, ve a Maguro Brothers, en el sótano del Waikiki Shopping Plaza, 2250 Kalākaua Ave. Si lo quieres por libra, ve al mostrador de Waikiki Market, 2380 Kūhiō Ave. Si puedes salir de Waikiki, Ono Seafood, en 747 Kapahulu Ave, prepara cada bowl al momento. ¿Es tu primera vez? Pide shoyu ahi. Nosotros somos una cafetería con donas y no vendemos poke, así que esto es una lista para elegir, no un ranking.',
    visitCTA: {
      headline: 'Después del poke: café y una malasada',
      body: 'Kona Coffee Donut? está en 2142 Kalākaua Ave y abre todos los días de 7 AM a 9 PM. Pide una malasada rellena de crema ($4.95) y un Kona Cold Brew (desde $6.95).',
      menuLabel: 'Ver menú',
      directionsLabel: 'Cómo llegar',
    },
    sections: [
      {
        h2: 'Dónde comprar poke en Waikiki',
        body: 'Todos estos lugares están dentro de Waikiki. Los horarios pueden cambiar en días festivos, así que confírmalos antes de ir.',
        bullets: [
          'Maguro Brothers, 2250 Kalākaua Ave, sótano del Waikiki Shopping Plaza. Bowls y vasos de poke, y sashimi, solo para llevar. Su web indica de lunes a viernes de 11:30 AM a 2 PM y de 5 a 8 PM, sábado de 5 a 8 PM, domingo cerrado. Las bandejas de sashimi se pueden encargar por internet',
          'Waikiki Market, 2380 Kūhiō Ave. Es un supermercado de Foodland que abre a las 6 AM. Armas tu bowl con poke, acompañamientos, salsa y toppings, o compras el poke por libra. Tiene una terraza donde puedes comer',
          'Maguro Spot, 2441 Kūhiō Ave. Poke bowls de atún con verduras y arroz',
          'Poké Bar Waikiki, 2526 Kalākaua Ave. Armas tu bowl sobre arroz, fideos u hojas verdes',
        ],
        pullout: {
          title: 'Maguro Brothers: ve al local de Waikiki',
          body: 'Su web avisa de que el último día del local de Chinatown es el domingo 10 de enero. El de Waikiki, en 2250 Kalākaua Ave, sigue abierto.',
        },
      },
      {
        h2: 'Poke cerca de Waikiki',
        body: 'Si tienes auto, vas en autobús o no te importa caminar más, hay otros dos lugares.',
        bullets: [
          'Ono Seafood, 747 Kapahulu Ave. Bowls preparados al momento y poke por libra. En 2025, Hawaiʻi Magazine contó nueve sabores, con el shoyu ahi como el más popular, y dos mesas de picnic afuera. Confirma qué días abre antes de ir',
          'Foodland Farms Ala Moana, 1450 Ala Moana Blvd, en Ala Moana Center. Todos los días de 6 AM a 10 PM. Foodland vende el poke por libra, en bowl con arroz caliente y en bento',
        ],
      },
      {
        h2: 'Qué poke pedir primero',
        body: 'Ahi es atún. La palabra que lo acompaña indica el aliño. También hay poke de salmón o de tako, que es pulpo.',
        bullets: [
          'Shoyu ahi: salsa de soja, aceite de sésamo, cebollín y cebolla dulce. Empieza por este',
          'Hawaiian style o limu ahi: sal marina, alga limu e ʻinamona, un condimento de nuez kukui tostada. Sabe a mar',
          'Spicy ahi: mayonesa picante, a veces con huevas de pescado',
          '¿No te decides? Pregunta si puedes combinar dos sabores en un bowl, como shoyu y limu',
        ],
      },
      {
        h2: 'Cómo pedir en el mostrador',
        body: 'Hay dos formas: en bowl sobre arroz o por peso en un envase. Media libra son unos 227 g. Si solo quieres probar, pide un cuarto de libra, unos 113 g.',
        bullets: [
          '"A half pound of shoyu ahi, please." (Media libra de shoyu ahi, por favor)',
          '"Which one was made most recently?" (¿Cuál es el más recién hecho?)',
          'El cartel muestra el precio por libra. Media libra cuesta la mitad, más impuestos',
          'El de shoyu lleva soja y sésamo, y el hawaiano puede llevar nuez kukui. Si tienes una alergia, avisa antes de pedir',
        ],
      },
      {
        h2: 'Llevar el poke a la playa',
        body: 'Cómpralo justo antes de comer. La FDA indica que el pescado no debe pasar más de 2 horas fuera del refrigerador, o 1 hora si hace más de 32 °C. Pide hielo o lleva una bolsa térmica, y busca una mesa a la sombra.',
      },
      {
        h2: 'Café y postre después del poke',
        body: 'El poke es salado, y después caen bien algo dulce y un café frío. Maguro Brothers cierra a las 8 PM y nosotros a las 9 PM, así que da tiempo después de cenar. Si vas a comer poke al mediodía, puedes venir por un café desde las 7 AM. Estamos a unos 5 minutos a pie de la playa.',
        bullets: [
          'Malasada rellena de crema, $4.95: masa frita con relleno de crema pastelera, ube, coco o Nutella, entre otros. Es la malasada que más nos piden',
          'Kona Cold Brew, desde $6.95: café infusionado en agua fría. Es uno de los cafés que más nos piden',
          'Los dos juntos: desde $11.90 sin impuestos',
        ],
      },
    ],
    faq: [
      { q: '¿Dónde está el mejor poke de Waikiki?', a: 'Depende de lo que busques. Si también quieres sashimi, Maguro Brothers (2250 Kalākaua Ave). Para comprar por libra o temprano, Waikiki Market (2380 Kūhiō Ave). Si puedes ir un poco más lejos, Ono Seafood (747 Kapahulu Ave).' },
      { q: '¿Cuánto cuesta el poke en Waikiki?', a: 'Los precios cambian, así que mira el cartel del día. Por peso se marca el precio de una libra: media libra cuesta la mitad, más impuestos.' },
      { q: '¿Qué poke pido si es mi primera vez?', a: 'Shoyu ahi: atún con salsa de soja, aceite de sésamo y cebolla. Después prueba el estilo hawaiano, con alga limu y sal.' },
      { q: '¿Qué diferencia hay entre poke y poke bowl?', a: 'El poke es el pescado cortado y aliñado. En Hawái, un poke bowl es ese poke sobre arroz. Algunos locales también dejan añadir toppings y salsas.' },
      { q: '¿Dónde comprar poke un domingo?', a: 'Maguro Brothers cierra los domingos. Waikiki Market tiene el mismo horario todos los días y abre a las 6 AM.' },
      { q: '¿Quién no debería comer pescado crudo?', a: 'La FDA aconseja evitarlo a embarazadas, niños, personas mayores y personas con las defensas bajas. Pregunta si hay opciones cocinadas.' },
      { q: '¿Kona Coffee Donut? vende poke?', a: 'No. Vendemos café, malasadas, mochi donuts y hielo raspado en 2142 Kalākaua Ave, todos los días de 7 AM a 9 PM.' },
    ],
    finalCTA: {
      headline: 'Primero poke, después algo dulce',
      body: 'La malasada rellena de crema cuesta $4.95 y el Kona Cold Brew, desde $6.95. Abrimos hasta las 9 PM, a unos 5 minutos a pie de la playa.',
      visitLabel: 'Visítanos',
      callLabel: 'Llama (808) 260-1835',
    },
  },
};

export default function BestPokeWaikikiPage() {
  const params = useParams();
  const localeRaw = (params?.locale as string) || 'en';
  const locale = (['en', 'ja', 'ko', 'zh', 'es'].includes(localeRaw) ? localeRaw : 'en') as Locale;
  return <RevenueBlogPost locale={locale} config={config} content={content[locale]} />;
}
