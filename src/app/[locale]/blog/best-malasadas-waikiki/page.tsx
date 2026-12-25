'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Globe, IceCreamCone, MapPin, Snowflake, Utensils, Users } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import SubpageNav from '@/components/SubpageNav';

// ────────────────────────────────────────────
// Translations (en, ja, ko, zh)
// ────────────────────────────────────────────
const content = {
  en: {
    hero: {
      title: 'Malasadas in Waikiki: Where to Buy One and What to Order',
      subtitle: 'Classic from $3.95, cream from $4.95, about a 5-minute walk from Waikīkī Beach',
      updated: 'Updated December 2026',
      readTime: '5 min read',
    },
    definition: {
      title: 'Where can you get a malasada within walking distance in Waikiki?',
      text: 'You can buy malasadas at <strong>Kona Coffee Donut?, 2142 Kalākaua Ave</strong>, about a 5-minute walk from Waikīkī Beach, <strong>7 AM to 9 PM every day</strong>. A classic malasada is <strong>$3.95</strong> and a cream malasada is <strong>$4.95</strong>. Both come in packs of 3, 6 and 12. Want a hot one? Ask at the counter which malasadas were fried last, and eat yours right away.',
    },
    history: {
      title: 'Classic or Cream?',
      subtitle: 'The one choice to make before you order',
      p1: '<strong>Classic, $3.95.</strong> Fried yeast dough with no hole and no filling. There are three: Original (rolled in sugar), Cinnamon and Ube. Pick this if you want to taste the dough.',
      p2: '<strong>Cream, $4.95.</strong> The same kind of round malasada with a filling inside. There are six: Custard, Ube Cream, Nutella, Macadamia Nut, Coconut and Red Bean.',
      p3: 'Our most ordered malasada is a single cream one. A single classic is next. If it is your first malasada and you are sharing, get one of each for $8.90.',
      p4: 'Ube appears on both lists. <strong>Ube</strong> is a classic with no filling. <strong>Ube Cream</strong> is the filled one. Say which you want when you order.',
    },
    comparison: {
      title: 'Malasada Prices for 1, 3, 6 and 12',
      subtitle: 'Register prices, checked December 25, 2026',
      intro: 'Three is the smallest pack, and it already gets you the lower price per piece. Six and twelve cost the same per piece as three, so buy only what you will eat.',
      headers: {
        feature: 'How many',
        bingsu: 'Classic',
        shavedIce: 'Cream',
        kakigori: 'Price per piece',
      },
      rows: [
        { feature: '1', bingsu: '$3.95', shavedIce: '$4.95', kakigori: '$3.95 classic, $4.95 cream' },
        { feature: '3', bingsu: '$11.25', shavedIce: '$14.25', kakigori: '$3.75 classic, $4.75 cream' },
        { feature: '6', bingsu: '$22.50', shavedIce: '$28.50', kakigori: '$3.75 classic, $4.75 cream' },
        { feature: '12', bingsu: '$45.00', shavedIce: '$57.00', kakigori: '$3.75 classic, $4.75 cream' },
      ],
      note: 'The malasada ice cream sandwich is separate: $8.95 each, in eight flavors.',
    },
    types: {
      title: 'Every Malasada on Our Menu',
      subtitle: 'Six cream fillings and three classics',
      items: [
        { name: 'Custard', korean: 'Cream, $4.95', description: 'Custard inside a sugared malasada. The easy first choice if you want a filling.', icon: '🍮' },
        { name: 'Ube Cream', korean: 'Cream, $4.95', description: 'Purple yam cream. Ube is mild, sweet and a little nutty.', icon: '💜' },
        { name: 'Nutella', korean: 'Cream, $4.95', description: 'Chocolate and hazelnut spread. This is the one for chocolate fans.', icon: '🍫' },
        { name: 'Macadamia Nut', korean: 'Cream, $4.95', description: 'A macadamia nut filling. Pick this if you like nuts but not chocolate.', icon: '🌰' },
        { name: 'Coconut', korean: 'Cream, $4.95', description: 'A coconut filling. If you came looking for haupia, the Hawaiian coconut pudding, this is the closest flavor we have.', icon: '🥥' },
        { name: 'Red Bean', korean: 'Cream, $4.95', description: 'Sweet red bean, the filling you may know from Japanese and Korean buns.', icon: '🫘' },
        { name: 'Original', korean: 'Classic, $3.95', description: 'Plain dough rolled in sugar. No filling.', icon: '🍩' },
        { name: 'Cinnamon', korean: 'Classic, $3.95', description: 'The classic with cinnamon. No filling. Good with black coffee.', icon: '🤎' },
        { name: 'Ube', korean: 'Classic, $3.95', description: 'The purple yam version of the classic. No filling.', icon: '🍠' },
      ],
    },
    whyHawaii: {
      title: 'What Time Are Malasadas Freshest?',
      points: [
        { title: 'Time since the fryer matters most', description: 'A malasada is best soon after frying, while the inside is warm. We cannot promise you a set time, so ask which ones came out last.' },
        { title: 'For breakfast: from 7 AM', description: 'We open at 7 AM. Come then if you want a malasada and coffee before the beach. A classic and a Kona Coffee ($7.00) come to $10.95.' },
        { title: 'For the afternoon: after the beach', description: 'We are about 5 minutes on foot from the sand. On a hot day, this is a good hour for the malasada ice cream sandwich.' },
        { title: 'For dessert: before 9 PM', description: 'We close at 9 PM. If you want one certain filling, come earlier in the evening or call (808) 260-1835 to ask what is left.' },
      ],
    },
    whereToGet: {
      title: 'How to Find Us',
      intro: 'We are on Kalākaua Avenue, the main street through Waikīkī. You do not need a car.',
      shop: {
        name: 'Kona Coffee Donut?',
        address: '2142 Kalākaua Ave, Honolulu, HI 96815',
        description: 'Order at the counter: say classic or cream, then the flavor, then how many. We also make mochi donuts and coffee, so one stop can cover people who want different things.',
        highlights: [
          'Open 7 AM to 9 PM every day',
          'About a 5-minute walk from Waikīkī Beach',
          'Nine malasadas: three classic, six cream',
          'Phone: (808) 260-1835',
        ],
      },
      cta: 'View the Malasada Menu',
    },
    howToEat: {
      title: 'What to Order',
      subtitle: 'Four orders that work',
      tips: [
        { title: 'Just you: one cream malasada, $4.95', description: 'This is our most ordered malasada. Take Custard if you cannot decide. Add a Latte ($6.35) and the total is $11.30.' },
        { title: 'Two or three people: 3 cream, $14.25', description: 'Custard, Ube Cream and Coconut taste clearly different from each other. Ask at the counter about mixing flavors in a pack.' },
        { title: 'Second choice: the ice cream sandwich, $8.95', description: 'A sugared malasada split open with a scoop of ice cream inside. Cookies & Cream is our most ordered flavor, then Ube and Coconut. The others are Vanilla, Strawberry, Chocolate, Matcha and Coffee. Toppings are $1.50 each. Eat it right away, before it melts.' },
        { title: 'A group: 12 classic $45.00, or 12 cream $57.00', description: 'You can also take 6 of each: $22.50 plus $28.50 is $51.00. For a big order, call first so you know what is ready.' },
      ],
    },
    faq: {
      title: 'Questions About Malasadas in Waikiki',
      items: [
        {
          question: 'Where can I get malasadas near me in Waikiki?',
          answer: 'Kona Coffee Donut? sells malasadas at 2142 Kalākaua Ave, about a 5-minute walk from Waikīkī Beach. We are open 7 AM to 9 PM every day.',
        },
        {
          question: 'How much is a malasada in Waikiki?',
          answer: 'With us, a classic is $3.95 and a cream is $4.95. Classic packs are $11.25 for 3, $22.50 for 6 and $45.00 for 12. Cream packs are $14.25 for 3, $28.50 for 6 and $57.00 for 12. Prices checked December 25, 2026.',
        },
        {
          question: 'What are the famous malasadas in Honolulu?',
          answer: "Leonard's Bakery, which opened in 1952, is known for popularizing the malasada in Hawaiʻi. The shop is at 933 Kapahulu Ave, and its website lists hours of 5:30 AM to 7 PM daily. We are a different shop, on Kalākaua Avenue in Waikīkī.",
        },
        {
          question: 'Which malasadas are the best in Waikiki?',
          answer: 'We sell them, so we are not the ones to rank them. A useful test at any shop is to buy one that was fried recently and eat it warm. At our counter, start with a cream malasada for a filling or an Original for the dough.',
        },
        {
          question: 'What fillings do your malasadas come in?',
          answer: 'Six: Custard, Ube Cream, Nutella, Macadamia Nut, Coconut and Red Bean. Each is $4.95. Original, Cinnamon and Ube are classics with no filling, at $3.95.',
        },
        {
          question: 'Do you have haupia malasadas?',
          answer: 'Haupia is not on our menu. Our closest flavor is the Coconut cream malasada, $4.95.',
        },
        {
          question: 'Can I get a hot malasada?',
          answer: 'Ask at the counter which ones were fried last. How warm yours is depends on when you walk in. Eat it right away, because it cools quickly.',
        },
        {
          question: 'Can I buy malasadas at night in Waikiki?',
          answer: 'Yes, until 9 PM, every day. Come earlier in the evening if you want one certain flavor.',
        },
        {
          question: 'What is a malasada?',
          answer: 'A round Portuguese donut with no hole, made from yeast dough, fried and rolled in sugar. Plantation workers from Madeira and the Azores brought it to Hawaiʻi. In Hawaiʻi, the Tuesday before Lent is called Malasada Day.',
        },
      ],
    },
    cta: {
      title: 'Come In for a Malasada',
      text: '2142 Kalākaua Ave, open 7 AM to 9 PM every day. Classic $3.95, cream $4.95.',
      menuButton: 'View Malasada Menu',
      directionsButton: 'Get Directions',
    },
    breadcrumbs: {
      home: 'Home',
      blog: 'Blog',
      current: 'Malasadas in Waikiki',
    },
  },
  ja: {
    hero: {
      title: 'ワイキキのマラサダ：買える場所とおすすめの頼み方',
      subtitle: 'クラシック$3.95、クリーム入り$4.95。ワイキキビーチから徒歩約5分',
      updated: '2026年12月更新',
      readTime: '5分で読める',
    },
    definition: {
      title: 'ワイキキで歩いて行けるマラサダの店は？',
      text: 'マラサダは、<strong>カラカウア通り2142番地のKona Coffee Donut?</strong>で買えます。ワイキキビーチから徒歩約5分、<strong>毎日7時から21時まで</strong>営業しています。クラシックは1個<strong>$3.95</strong>、クリーム入りは1個<strong>$4.95</strong>。どちらも3個、6個、12個のセットがあります。温かいものが食べたいときは、いちばん新しく揚がったのはどれかをカウンターで聞いて、すぐに食べてください。',
    },
    history: {
      title: 'クラシックとクリーム入り、どちらにする？',
      subtitle: '注文の前に決めるのはこれだけ',
      p1: '<strong>クラシック $3.95。</strong>穴のない丸いイースト生地を揚げたもので、中身は入っていません。Original（砂糖）、Cinnamon（シナモン）、Ube（ウベ）の3種類です。生地の味を楽しみたい方に。',
      p2: '<strong>クリーム入り $4.95。</strong>丸いマラサダの中にフィリングが入っています。カスタード、ウベクリーム、ヌテラ、マカダミアナッツ、ココナッツ、あずきの6種類です。',
      p3: '当店でいちばん注文が多いマラサダは、クリーム入りの1個売りです。次がクラシックの1個売り。初めてで二人で分けるなら、1個ずつ買って$8.90です。',
      p4: 'ウベは両方にあります。<strong>Ube</strong>は中身なしのクラシック、<strong>Ube Cream</strong>はクリーム入りです。注文のときにどちらか伝えてください。',
    },
    comparison: {
      title: 'マラサダの値段：1個・3個・6個・12個',
      subtitle: '2026年12月25日時点のレジ価格',
      intro: '3個セットから1個あたりの値段が下がります。6個でも12個でも1個あたりは同じなので、食べきれる数だけで大丈夫です。',
      headers: {
        feature: '個数',
        bingsu: 'クラシック',
        shavedIce: 'クリーム入り',
        kakigori: '1個あたり',
      },
      rows: [
        { feature: '1個', bingsu: '$3.95', shavedIce: '$4.95', kakigori: 'クラシック$3.95、クリーム$4.95' },
        { feature: '3個', bingsu: '$11.25', shavedIce: '$14.25', kakigori: 'クラシック$3.75、クリーム$4.75' },
        { feature: '6個', bingsu: '$22.50', shavedIce: '$28.50', kakigori: 'クラシック$3.75、クリーム$4.75' },
        { feature: '12個', bingsu: '$45.00', shavedIce: '$57.00', kakigori: 'クラシック$3.75、クリーム$4.75' },
      ],
      note: 'マラサダ・アイスクリームサンドは別メニューで、1個$8.95、8種類です。',
    },
    types: {
      title: '当店のマラサダ全9種類',
      subtitle: 'クリーム入り6種類とクラシック3種類',
      items: [
        { name: 'カスタード', korean: 'クリーム入り $4.95', description: 'カスタードクリーム入り。どれにするか迷ったら、まずこれを。', icon: '🍮' },
        { name: 'ウベクリーム', korean: 'クリーム入り $4.95', description: '紫色のヤムイモ「ウベ」のクリーム。やさしい甘さで、少しナッツのような風味があります。', icon: '💜' },
        { name: 'ヌテラ', korean: 'クリーム入り $4.95', description: 'チョコレートとヘーゼルナッツのスプレッド。チョコ好きの方に。', icon: '🍫' },
        { name: 'マカダミアナッツ', korean: 'クリーム入り $4.95', description: 'マカダミアナッツのフィリング。チョコよりナッツ派の方に。', icon: '🌰' },
        { name: 'ココナッツ', korean: 'クリーム入り $4.95', description: 'ココナッツのフィリング。ハワイのココナッツプリン「ハウピア」を探している方には、当店ではこれがいちばん近い味です。', icon: '🥥' },
        { name: 'あずき（Red Bean）', korean: 'クリーム入り $4.95', description: '甘いあずき入り。あんパンが好きな方になじみのある味です。', icon: '🫘' },
        { name: 'オリジナル', korean: 'クラシック $3.95', description: '生地に砂糖をまぶしただけ。中身はありません。', icon: '🍩' },
        { name: 'シナモン', korean: 'クラシック $3.95', description: 'シナモン風味のクラシック。中身はありません。ブラックコーヒーに合います。', icon: '🤎' },
        { name: 'ウベ', korean: 'クラシック $3.95', description: 'クラシックのウベ味。中身はありません。', icon: '🍠' },
      ],
    },
    whyHawaii: {
      title: 'マラサダは何時がいちばん揚げたて？',
      points: [
        { title: '時刻より、揚げてからの時間', description: 'マラサダは揚げて間もない、中が温かいうちがおいしいです。「この時間なら必ず揚げたて」とはお約束できないので、いちばん新しく揚がったものを聞いてください。' },
        { title: '朝ごはんなら7時から', description: '開店は7時です。ビーチの前にコーヒーと一緒にどうぞ。クラシック1個とKona Coffee（$7.00）で$10.95です。' },
        { title: '午後ならビーチの帰りに', description: '砂浜から歩いて約5分です。暑い日は、マラサダ・アイスクリームサンドがちょうどいい時間です。' },
        { title: '夜のデザートなら21時までに', description: '閉店は21時です。食べたい味が決まっているなら早めの時間に来るか、(808) 260-1835に電話して残りを確認してください。' },
      ],
    },
    whereToGet: {
      title: 'お店の場所',
      intro: 'ワイキキの大通り、カラカウア通りにあります。車は必要ありません。',
      shop: {
        name: 'Kona Coffee Donut?',
        address: '2142 Kalākaua Ave, Honolulu, HI 96815',
        description: 'カウンターで「クラシックかクリーム」「味」「個数」の順に伝えれば注文できます。モチドーナツやコーヒーもあるので、食べたいものが違う人同士でも一緒に寄れます。',
        highlights: [
          '毎日7時〜21時営業',
          'ワイキキビーチから徒歩約5分',
          'マラサダは全9種類（クラシック3、クリーム入り6）',
          '電話：(808) 260-1835',
        ],
      },
      cta: 'マラサダメニューを見る',
    },
    howToEat: {
      title: 'おすすめの頼み方',
      subtitle: '人数別に4つ',
      tips: [
        { title: '一人なら：クリーム入り1個 $4.95', description: '当店でいちばん注文が多いマラサダです。迷ったらカスタードを。ラテ（$6.35）を付けて合計$11.30です。' },
        { title: '2〜3人なら：クリーム入り3個 $14.25', description: 'カスタード、ウベクリーム、ココナッツは味の違いがはっきりしています。セットの中で味を混ぜたいときは、カウンターで聞いてください。' },
        { title: '次に試すなら：アイスクリームサンド $8.95', description: '砂糖をまぶしたマラサダを開いて、アイスを1スクープはさみます。いちばん注文が多いのはクッキー＆クリーム、次がウベとココナッツ。ほかにバニラ、ストロベリー、チョコレート、抹茶、コーヒーがあります。トッピングは1種類$1.50。溶けるのですぐに食べてください。' },
        { title: '大人数なら：12個でクラシック$45.00、クリーム$57.00', description: '6個ずつにすると$22.50と$28.50で合計$51.00です。数が多いときは、先に電話で在庫を確認すると確実です。' },
      ],
    },
    faq: {
      title: 'ワイキキのマラサダ よくある質問',
      items: [
        {
          question: 'ワイキキでマラサダはどこで買えますか？',
          answer: 'カラカウア通り2142番地のKona Coffee Donut?で買えます。ワイキキビーチから徒歩約5分、毎日7時から21時まで営業しています。',
        },
        {
          question: 'ワイキキでおすすめのマラサダは？',
          answer: '当店なら、いちばん注文の多いクリーム入り（$4.95）です。初めてならカスタード、生地の味を楽しみたいならオリジナル（$3.95）をどうぞ。どの店でも、揚げて間もないものを温かいうちに食べるのがおすすめです。',
        },
        {
          question: 'マラサダの値段はいくらですか？',
          answer: '当店ではクラシックが1個$3.95、クリーム入りが1個$4.95です。クラシックは3個$11.25、6個$22.50、12個$45.00。クリーム入りは3個$14.25、6個$28.50、12個$57.00。2026年12月25日時点の価格です。',
        },
        {
          question: 'ホノルルで有名なマラサダの店は？',
          answer: 'レナーズ・ベーカリー（Leonard\'s Bakery）です。1952年に開店し、ハワイにマラサダを広めた店として知られています。場所は933 Kapahulu Ave、公式サイトの営業時間は毎日5時30分から19時です。当店はワイキキのカラカウア通りにある別の店です。',
        },
        {
          question: 'クリーム入りにはどんな味がありますか？',
          answer: 'カスタード、ウベクリーム、ヌテラ、マカダミアナッツ、ココナッツ、あずきの6種類で、各$4.95です。オリジナル、シナモン、ウベは中身なしのクラシックで、各$3.95です。',
        },
        {
          question: 'ハウピアのマラサダはありますか？',
          answer: 'ハウピアは当店のメニューにありません。近い味はココナッツのクリーム入り（$4.95）です。',
        },
        {
          question: '温かいマラサダは食べられますか？',
          answer: 'いちばん新しく揚がったものをカウンターで聞いてください。温かさは来店のタイミングによって変わります。冷めやすいので、買ったらすぐに食べてください。',
        },
        {
          question: '夜でも買えますか？',
          answer: 'はい、毎日21時まで営業しています。食べたい味が決まっているなら、早めの時間がおすすめです。',
        },
        {
          question: 'マラサダとは何ですか？',
          answer: 'ポルトガル生まれの、穴のない丸い揚げドーナツです。イースト生地を揚げて砂糖をまぶします。マデイラ島やアゾレス諸島から農園で働くために来た人たちがハワイに伝えました。ハワイでは四旬節の前の火曜日を「マラサダデー」と呼びます。',
        },
      ],
    },
    cta: {
      title: 'マラサダを食べに来てください',
      text: '2142 Kalākaua Ave、毎日7時〜21時営業。クラシック$3.95、クリーム入り$4.95。',
      menuButton: 'マラサダメニューを見る',
      directionsButton: '道順を見る',
    },
    breadcrumbs: {
      home: 'ホーム',
      blog: 'ブログ',
      current: 'ワイキキのマラサダ',
    },
  },
  ko: {
    hero: {
      title: '와이키키 말라사다: 파는 곳, 가격, 추천 메뉴',
      subtitle: '클래식 $3.95, 크림 $4.95. 와이키키 비치에서 걸어서 약 5분',
      updated: '2026년 12월 업데이트',
      readTime: '5분 소요',
    },
    definition: {
      title: '와이키키에서 걸어가서 살 수 있는 말라사다는?',
      text: '말라사다는 <strong>칼라카우아 애비뉴 2142번지 Kona Coffee Donut?</strong>에서 살 수 있습니다. 와이키키 비치에서 걸어서 약 5분이고, <strong>매일 오전 7시부터 밤 9시까지</strong> 엽니다. 클래식은 1개 <strong>$3.95</strong>, 크림은 1개 <strong>$4.95</strong>입니다. 둘 다 3개, 6개, 12개 묶음이 있습니다. 따뜻한 걸 원하시면 카운터에서 가장 최근에 튀긴 게 무엇인지 물어보고 바로 드세요.',
    },
    history: {
      title: '클래식과 크림, 뭘 고를까?',
      subtitle: '주문 전에 이것만 정하면 됩니다',
      p1: '<strong>클래식 $3.95.</strong> 구멍 없이 둥근 발효 반죽을 튀긴 것으로 속이 없습니다. Original(설탕), Cinnamon(시나몬), Ube(우베) 세 가지입니다. 반죽 자체의 맛을 즐기고 싶을 때 고르세요.',
      p2: '<strong>크림 $4.95.</strong> 둥근 말라사다 안에 속을 채운 것입니다. 커스터드, 우베 크림, 누텔라, 마카다미아, 코코넛, 팥 여섯 가지입니다.',
      p3: '저희 매장에서 가장 많이 주문하시는 말라사다는 크림 1개입니다. 그다음이 클래식 1개입니다. 처음이고 둘이 나눠 드신다면 하나씩 사서 $8.90입니다.',
      p4: '우베는 양쪽에 다 있습니다. <strong>Ube</strong>는 속이 없는 클래식이고, <strong>Ube Cream</strong>은 속을 채운 크림입니다. 주문할 때 어느 쪽인지 말씀해 주세요.',
    },
    comparison: {
      title: '말라사다 가격: 1개, 3개, 6개, 12개',
      subtitle: '2026년 12월 25일 매장 계산대 가격',
      intro: '3개 묶음부터 개당 가격이 내려갑니다. 6개나 12개를 사도 개당 가격은 3개와 같으니, 드실 만큼만 사면 됩니다.',
      headers: {
        feature: '개수',
        bingsu: '클래식',
        shavedIce: '크림',
        kakigori: '개당 가격',
      },
      rows: [
        { feature: '1개', bingsu: '$3.95', shavedIce: '$4.95', kakigori: '클래식 $3.95, 크림 $4.95' },
        { feature: '3개', bingsu: '$11.25', shavedIce: '$14.25', kakigori: '클래식 $3.75, 크림 $4.75' },
        { feature: '6개', bingsu: '$22.50', shavedIce: '$28.50', kakigori: '클래식 $3.75, 크림 $4.75' },
        { feature: '12개', bingsu: '$45.00', shavedIce: '$57.00', kakigori: '클래식 $3.75, 크림 $4.75' },
      ],
      note: '말라사다 아이스크림 샌드위치는 별도 메뉴로, 1개 $8.95에 8가지 맛입니다.',
    },
    types: {
      title: '매장 말라사다 9가지',
      subtitle: '크림 6가지, 클래식 3가지',
      items: [
        { name: '커스터드', korean: '크림 $4.95', description: '커스터드를 채웠습니다. 뭘 고를지 모르겠다면 이것부터 드세요.', icon: '🍮' },
        { name: '우베 크림', korean: '크림 $4.95', description: '보라색 참마인 우베로 만든 크림입니다. 은은하게 달고 살짝 고소합니다.', icon: '💜' },
        { name: '누텔라', korean: '크림 $4.95', description: '초콜릿 헤이즐넛 스프레드입니다. 초콜릿을 좋아하면 이걸로 고르세요.', icon: '🍫' },
        { name: '마카다미아', korean: '크림 $4.95', description: '마카다미아 속을 채웠습니다. 초콜릿보다 견과류 맛을 좋아하면 이걸로 고르세요.', icon: '🌰' },
        { name: '코코넛', korean: '크림 $4.95', description: '코코넛 속을 채웠습니다. 하와이식 코코넛 푸딩인 하우피아를 찾으셨다면, 저희 메뉴에서는 이 맛이 가장 가깝습니다.', icon: '🥥' },
        { name: '팥 (Red Bean)', korean: '크림 $4.95', description: '달콤한 팥이 들어 있습니다. 단팥빵을 좋아하면 익숙한 맛입니다.', icon: '🫘' },
        { name: '오리지널', korean: '클래식 $3.95', description: '반죽을 튀겨 설탕에 굴린 기본입니다. 속은 없습니다.', icon: '🍩' },
        { name: '시나몬', korean: '클래식 $3.95', description: '시나몬 맛 클래식입니다. 속은 없습니다. 블랙커피와 잘 맞습니다.', icon: '🤎' },
        { name: '우베', korean: '클래식 $3.95', description: '우베 맛 클래식입니다. 속은 없습니다.', icon: '🍠' },
      ],
    },
    whyHawaii: {
      title: '말라사다는 몇 시에 가야 갓 튀긴 걸 먹을까?',
      points: [
        { title: '시각보다 튀긴 뒤 지난 시간', description: '말라사다는 튀긴 지 얼마 안 돼 속이 따뜻할 때 가장 맛있습니다. 몇 시에 오면 갓 튀긴 게 있다고 약속드리지는 못하니, 가장 최근에 나온 걸 물어보세요.' },
        { title: '아침이라면 오전 7시부터', description: '오전 7시에 엽니다. 해변에 가기 전에 커피와 함께 드세요. 클래식 1개와 Kona Coffee($7.00)를 더하면 $10.95입니다.' },
        { title: '오후라면 해변에서 돌아올 때', description: '모래사장에서 걸어서 약 5분입니다. 더운 날에는 말라사다 아이스크림 샌드위치가 잘 어울리는 시간입니다.' },
        { title: '저녁 디저트라면 밤 9시 전에', description: '밤 9시에 닫습니다. 꼭 먹고 싶은 맛이 있으면 조금 일찍 오시거나 (808) 260-1835로 전화해 남은 맛을 확인하세요.' },
      ],
    },
    whereToGet: {
      title: '찾아오는 길',
      intro: '와이키키의 큰길인 칼라카우아 애비뉴에 있습니다. 차가 없어도 됩니다.',
      shop: {
        name: 'Kona Coffee Donut?',
        address: '2142 Kalākaua Ave, Honolulu, HI 96815',
        description: '카운터에서 클래식인지 크림인지, 무슨 맛인지, 몇 개인지 순서대로 말하면 됩니다. 모찌 도넛과 커피도 있어서 일행끼리 먹고 싶은 게 달라도 한 번에 해결됩니다.',
        highlights: [
          '매일 오전 7시~밤 9시',
          '와이키키 비치에서 걸어서 약 5분',
          '말라사다 9가지 (클래식 3, 크림 6)',
          '전화: (808) 260-1835',
        ],
      },
      cta: '말라사다 메뉴 보기',
    },
    howToEat: {
      title: '이렇게 주문하세요',
      subtitle: '인원별 추천 네 가지',
      tips: [
        { title: '혼자라면: 크림 1개 $4.95', description: '저희 매장에서 가장 많이 나가는 말라사다입니다. 고민되면 커스터드를 고르세요. 라떼($6.35)를 더하면 $11.30입니다.' },
        { title: '두세 명이라면: 크림 3개 $14.25', description: '커스터드, 우베 크림, 코코넛은 맛이 서로 뚜렷하게 다릅니다. 한 묶음에 맛을 섞고 싶으면 카운터에 물어보세요.' },
        { title: '다음으로 추천: 아이스크림 샌드위치 $8.95', description: '설탕 말라사다를 갈라 아이스크림 한 스쿱을 넣습니다. 가장 많이 찾는 맛은 쿠키앤크림이고, 그다음이 우베와 코코넛입니다. 바닐라, 딸기, 초콜릿, 말차, 커피도 있습니다. 토핑은 하나에 $1.50입니다. 금방 녹으니 바로 드세요.' },
        { title: '여럿이라면: 12개 클래식 $45.00, 크림 $57.00', description: '6개씩 반반 사면 $22.50와 $28.50, 합쳐서 $51.00입니다. 많이 사실 때는 먼저 전화로 준비된 수량을 확인하세요.' },
      ],
    },
    faq: {
      title: '와이키키 말라사다 자주 묻는 질문',
      items: [
        {
          question: '와이키키에서 말라사다는 어디서 파나요?',
          answer: '칼라카우아 애비뉴 2142번지 Kona Coffee Donut?에서 팝니다. 와이키키 비치에서 걸어서 약 5분이고, 매일 오전 7시부터 밤 9시까지 엽니다.',
        },
        {
          question: '와이키키 말라사다 가격은 얼마인가요?',
          answer: '저희 매장은 클래식 1개 $3.95, 크림 1개 $4.95입니다. 클래식은 3개 $11.25, 6개 $22.50, 12개 $45.00이고, 크림은 3개 $14.25, 6개 $28.50, 12개 $57.00입니다. 2026년 12월 25일 기준입니다.',
        },
        {
          question: '호놀룰루에서 유명한 말라사다 가게는 어디인가요?',
          answer: '레오나즈 베이커리(Leonard\'s Bakery)입니다. 1952년에 문을 열었고, 하와이에 말라사다를 널리 알린 가게로 유명합니다. 주소는 933 Kapahulu Ave이고, 공식 사이트에 적힌 영업시간은 매일 오전 5시 30분부터 오후 7시까지입니다. 저희는 와이키키 칼라카우아 애비뉴에 있는 다른 가게입니다.',
        },
        {
          question: '와이키키에서 제일 맛있는 말라사다는 어디인가요?',
          answer: '저희도 파는 입장이라 순위를 매기지는 않겠습니다. 어느 가게든 튀긴 지 얼마 안 된 걸 사서 따뜻할 때 드셔 보세요. 저희 매장에서는 속이 찬 걸 원하면 크림, 빵 맛을 보려면 오리지널부터 드시면 됩니다.',
        },
        {
          question: '크림 말라사다는 무슨 맛이 있나요?',
          answer: '커스터드, 우베 크림, 누텔라, 마카다미아, 코코넛, 팥 여섯 가지이고 각 $4.95입니다. 오리지널, 시나몬, 우베는 속이 없는 클래식으로 각 $3.95입니다.',
        },
        {
          question: '하우피아 말라사다도 있나요?',
          answer: '하우피아는 저희 메뉴에 없습니다. 가장 가까운 맛은 코코넛 크림 말라사다($4.95)입니다.',
        },
        {
          question: '따뜻한 말라사다를 먹을 수 있나요?',
          answer: '카운터에서 가장 최근에 튀긴 걸 물어보세요. 얼마나 따뜻한지는 오시는 때에 따라 다릅니다. 금방 식으니 사서 바로 드세요.',
        },
        {
          question: '밤에도 살 수 있나요?',
          answer: '네, 매일 밤 9시까지 엽니다. 원하는 맛이 있으면 조금 일찍 오세요.',
        },
        {
          question: '말라사다가 뭔가요?',
          answer: '구멍이 없는 둥근 포르투갈식 도넛입니다. 발효 반죽을 튀겨 설탕에 굴립니다. 마데이라와 아조레스 제도에서 농장 일을 하러 온 사람들이 하와이에 전했습니다. 하와이에서는 사순절 전 화요일을 말라사다 데이라고 부릅니다.',
        },
      ],
    },
    cta: {
      title: '말라사다 드시러 오세요',
      text: '2142 Kalākaua Ave, 매일 오전 7시~밤 9시. 클래식 $3.95, 크림 $4.95.',
      menuButton: '말라사다 메뉴 보기',
      directionsButton: '길찾기',
    },
    breadcrumbs: {
      home: '홈',
      blog: '블로그',
      current: '와이키키 말라사다',
    },
  },
  zh: {
    hero: {
      title: '威基基马拉萨达：哪里买、多少钱、怎么点',
      subtitle: '经典款$3.95，奶油夹心$4.95，离威基基海滩步行约5分钟',
      updated: '2026年12月更新',
      readTime: '阅读约5分钟',
    },
    definition: {
      title: '在威基基，步行就能到的马拉萨达店在哪里？',
      text: '在<strong>卡拉卡瓦大道2142号的Kona Coffee Donut?</strong>就能买到马拉萨达。这里离威基基海滩步行约5分钟，<strong>每天早上7点到晚上9点</strong>营业。经典款每个<strong>$3.95</strong>，奶油夹心每个<strong>$4.95</strong>，两种都有3个、6个和12个装。想吃热的，就在柜台问哪一款是最近刚炸好的，买了马上吃。',
    },
    history: {
      title: '经典款还是奶油夹心？',
      subtitle: '点单前只需要先决定这一件事',
      p1: '<strong>经典款 $3.95。</strong>没有洞的圆形发酵面团，油炸而成，里面没有馅。共三种：Original（砂糖）、Cinnamon（肉桂）和Ube（紫山药）。想吃面团本身的味道就选它。',
      p2: '<strong>奶油夹心 $4.95。</strong>圆形马拉萨达里面加了馅。共六种：卡仕达、紫山药奶油、Nutella、夏威夷果、椰子和红豆。',
      p3: '本店点得最多的马拉萨达是单个奶油夹心，其次是单个经典款。第一次吃又是两个人分的话，各买一个，一共$8.90。',
      p4: '两类里都有紫山药。<strong>Ube</strong>是没有馅的经典款，<strong>Ube Cream</strong>是有馅的奶油款。点单时请说清楚要哪一种。',
    },
    comparison: {
      title: '马拉萨达价格：1个、3个、6个、12个',
      subtitle: '2026年12月25日店内收银价格',
      intro: '从3个装开始，单价就会便宜一些。6个装和12个装的单价与3个装相同，所以吃多少买多少就好。',
      headers: {
        feature: '数量',
        bingsu: '经典款',
        shavedIce: '奶油夹心',
        kakigori: '单价',
      },
      rows: [
        { feature: '1个', bingsu: '$3.95', shavedIce: '$4.95', kakigori: '经典$3.95，奶油$4.95' },
        { feature: '3个', bingsu: '$11.25', shavedIce: '$14.25', kakigori: '经典$3.75，奶油$4.75' },
        { feature: '6个', bingsu: '$22.50', shavedIce: '$28.50', kakigori: '经典$3.75，奶油$4.75' },
        { feature: '12个', bingsu: '$45.00', shavedIce: '$57.00', kakigori: '经典$3.75，奶油$4.75' },
      ],
      note: '马拉萨达冰淇淋三明治另外计价，每个$8.95，有8种口味。',
    },
    types: {
      title: '本店全部9种马拉萨达',
      subtitle: '6种奶油夹心，3种经典款',
      items: [
        { name: '卡仕达', korean: '奶油夹心 $4.95', description: '里面是卡仕达酱。不知道选什么，就先选它。', icon: '🍮' },
        { name: '紫山药奶油（Ube Cream）', korean: '奶油夹心 $4.95', description: '用紫山药（Ube）做成的奶油馅，甜味温和，带一点坚果香。', icon: '💜' },
        { name: 'Nutella', korean: '奶油夹心 $4.95', description: '巧克力榛子酱。喜欢巧克力就选这个。', icon: '🍫' },
        { name: '夏威夷果', korean: '奶油夹心 $4.95', description: '夏威夷果馅。比起巧克力更喜欢坚果味，就选这个。', icon: '🌰' },
        { name: '椰子', korean: '奶油夹心 $4.95', description: '椰子馅。如果你想找haupia（夏威夷椰子布丁）口味，本店最接近的就是这一款。', icon: '🥥' },
        { name: '红豆', korean: '奶油夹心 $4.95', description: '甜红豆馅，和豆沙包的味道相近。', icon: '🫘' },
        { name: '原味', korean: '经典款 $3.95', description: '面团炸好后裹上砂糖，没有馅。', icon: '🍩' },
        { name: '肉桂', korean: '经典款 $3.95', description: '肉桂味的经典款，没有馅，适合配黑咖啡。', icon: '🤎' },
        { name: '紫山药（Ube）', korean: '经典款 $3.95', description: 'Ube味的经典款，没有馅。', icon: '🍠' },
      ],
    },
    whyHawaii: {
      title: '几点去能吃到最新鲜的马拉萨达？',
      points: [
        { title: '关键是出锅多久，不是几点', description: '马拉萨达刚炸好不久、里面还温热时最好吃。我们无法保证某个固定时间一定有刚出锅的，到店问一下最近炸好的是哪些就好。' },
        { title: '当早餐：早上7点起', description: '我们早上7点开门，适合去海滩前配咖啡吃。一个经典款加一杯Kona Coffee（$7.00），一共$10.95。' },
        { title: '下午：从海滩回来时', description: '从沙滩走过来约5分钟。天热的时候，正适合来一个马拉萨达冰淇淋三明治。' },
        { title: '当晚间甜点：晚上9点前', description: '我们晚上9点关门。如果有特别想吃的口味，请早一点来，或打电话到(808) 260-1835问还剩哪些。' },
      ],
    },
    whereToGet: {
      title: '怎么找到我们',
      intro: '我们在威基基的主街卡拉卡瓦大道上，不用开车。',
      shop: {
        name: 'Kona Coffee Donut?',
        address: '2142 Kalākaua Ave, Honolulu, HI 96815',
        description: '在柜台依次说明：经典款还是奶油夹心、什么口味、要几个。店里还有麻糬甜甜圈和咖啡，同行的人想吃不同的东西也能一次买齐。',
        highlights: [
          '每天早上7点至晚上9点营业',
          '离威基基海滩步行约5分钟',
          '9种马拉萨达（经典款3种，奶油夹心6种）',
          '电话：(808) 260-1835',
        ],
      },
      cta: '查看马拉萨达菜单',
    },
    howToEat: {
      title: '点单建议',
      subtitle: '按人数的四种点法',
      tips: [
        { title: '一个人：1个奶油夹心 $4.95', description: '这是本店点得最多的马拉萨达。拿不定主意就选卡仕达。加一杯拿铁（$6.35），一共$11.30。' },
        { title: '两三个人：3个奶油夹心 $14.25', description: '卡仕达、紫山药奶油和椰子的味道差别很明显。想在一盒里混搭口味，请在柜台询问。' },
        { title: '第二选择：冰淇淋三明治 $8.95', description: '把裹糖的马拉萨达切开，夹一球冰淇淋。点得最多的是曲奇奶油，其次是紫山药和椰子。另外还有香草、草莓、巧克力、抹茶和咖啡。配料每种$1.50。冰淇淋化得快，请马上吃。' },
        { title: '人多：12个经典款$45.00，或12个奶油夹心$57.00', description: '也可以各买6个，$22.50加$28.50，一共$51.00。买得多的话，先打电话确认现有数量。' },
      ],
    },
    faq: {
      title: '威基基马拉萨达常见问题',
      items: [
        {
          question: '威基基哪里可以买到马拉萨达？',
          answer: '卡拉卡瓦大道2142号的Kona Coffee Donut?有卖，离威基基海滩步行约5分钟，每天早上7点到晚上9点营业。',
        },
        {
          question: '威基基的马拉萨达多少钱？',
          answer: '本店经典款每个$3.95，奶油夹心每个$4.95。经典款3个$11.25、6个$22.50、12个$45.00；奶油夹心3个$14.25、6个$28.50、12个$57.00。以上为2026年12月25日的价格。',
        },
        {
          question: '檀香山有名的马拉萨达是哪一家？',
          answer: '是Leonard\'s Bakery。它于1952年开业，以让马拉萨达在夏威夷流行起来而闻名。地址是933 Kapahulu Ave，官网写的营业时间是每天早上5点30分到晚上7点。我们是另一家店，位于威基基的卡拉卡瓦大道。',
        },
        {
          question: '威基基最好吃的马拉萨达是哪家？',
          answer: '我们自己也卖，所以不替大家排名。无论在哪家店，都建议买刚炸好不久的，趁热吃。在本店，想吃有馅的选奶油夹心，想吃面团本身就选原味。',
        },
        {
          question: '奶油夹心有哪些口味？',
          answer: '有六种：卡仕达、紫山药奶油、Nutella、夏威夷果、椰子和红豆，每个$4.95。原味、肉桂和紫山药是没有馅的经典款，每个$3.95。',
        },
        {
          question: '有haupia口味的马拉萨达吗？',
          answer: '本店菜单上没有haupia。最接近的是椰子奶油夹心，$4.95。',
        },
        {
          question: '能吃到热的马拉萨达吗？',
          answer: '请在柜台问哪些是最近炸好的。热不热取决于你到店的时间。马拉萨达凉得快，买了请马上吃。',
        },
        {
          question: '晚上也能买到吗？',
          answer: '可以，每天营业到晚上9点。如果有特别想吃的口味，请早一点来。',
        },
        {
          question: '马拉萨达是什么？',
          answer: '一种源自葡萄牙、没有洞的圆形甜甜圈，用发酵面团油炸后裹上砂糖。从马德拉和亚速尔群岛来种植园工作的人把它带到了夏威夷。在夏威夷，四旬期前的星期二被称为“马拉萨达日”。',
        },
      ],
    },
    cta: {
      title: '来店里吃马拉萨达',
      text: '2142 Kalākaua Ave，每天早上7点至晚上9点营业。经典款$3.95，奶油夹心$4.95。',
      menuButton: '查看马拉萨达菜单',
      directionsButton: '获取路线',
    },
    breadcrumbs: {
      home: '首页',
      blog: '博客',
      current: '威基基马拉萨达',
    },
  },
};

// ────────────────────────────────────────────
// Structured Data
// ────────────────────────────────────────────
const blogPostingSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Malasadas in Waikiki: Where to Buy One and What to Order',
  description: 'Malasadas within walking distance in Waikiki: classic $3.95, cream $4.95, prices for 3, 6 and 12, all six cream fillings, and when to come. 2142 Kalākaua Ave, open 7 AM to 9 PM.',
  image: 'https://www.konacoffeedonut.com/images/blog/best-malasadas-waikiki.jpeg',
  author: {
    '@type': 'Organization',
    name: 'Kona Coffee Donut',
    url: 'https://www.konacoffeedonut.com',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Kona Coffee Donut',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.konacoffeedonut.com/logo.png',
    },
  },
  datePublished: '2026-06-22',
  dateModified: '2026-12-25',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.konacoffeedonut.com/en/blog/best-malasadas-waikiki',
  },
  keywords: 'malasadas waikiki, malasadas in waikiki, malasada waikiki, best malasadas waikiki, malasadas near me, famous malasadas in honolulu, kona coffee donut',
  wordCount: 1200,
  inLanguage: 'en-US',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I get malasadas near me in Waikiki?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kona Coffee Donut? sells malasadas at 2142 Kalākaua Ave, about a 5-minute walk from Waikīkī Beach. We are open 7 AM to 9 PM every day.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much is a malasada in Waikiki?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'With us, a classic is $3.95 and a cream is $4.95. Classic packs are $11.25 for 3, $22.50 for 6 and $45.00 for 12. Cream packs are $14.25 for 3, $28.50 for 6 and $57.00 for 12. Prices checked December 25, 2026.',
      },
    },
    {
      '@type': 'Question',
      name: 'What are the famous malasadas in Honolulu?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Leonard's Bakery, which opened in 1952, is known for popularizing the malasada in Hawaiʻi. The shop is at 933 Kapahulu Ave, and its website lists hours of 5:30 AM to 7 PM daily. We are a different shop, on Kalākaua Avenue in Waikīkī.",
      },
    },
    {
      '@type': 'Question',
      name: 'Which malasadas are the best in Waikiki?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We sell them, so we are not the ones to rank them. A useful test at any shop is to buy one that was fried recently and eat it warm. At our counter, start with a cream malasada for a filling or an Original for the dough.',
      },
    },
    {
      '@type': 'Question',
      name: 'What fillings do your malasadas come in?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Six: Custard, Ube Cream, Nutella, Macadamia Nut, Coconut and Red Bean. Each is $4.95. Original, Cinnamon and Ube are classics with no filling, at $3.95.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you have haupia malasadas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Haupia is not on our menu. Our closest flavor is the Coconut cream malasada, $4.95.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I get a hot malasada?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ask at the counter which ones were fried last. How warm yours is depends on when you walk in. Eat it right away, because it cools quickly.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I buy malasadas at night in Waikiki?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, until 9 PM, every day. Come earlier in the evening if you want one certain flavor.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a malasada?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A round Portuguese donut with no hole, made from yeast dough, fried and rolled in sugar. Plantation workers from Madeira and the Azores brought it to Hawaiʻi. In Hawaiʻi, the Tuesday before Lent is called Malasada Day.',
      },
    },
  ],
};

// ────────────────────────────────────────────
// Component
// ────────────────────────────────────────────
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

export default function BestMalasadasWaikikiPage() {
  const params = useParams();
  const locale = (params?.locale as string) || 'en';
  const t = content[locale as keyof typeof content] || content.en;

  return (
    <>
      <script
        id="blogposting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="min-h-screen bg-white">
      <SubpageNav locale={locale} />

      {/* Hero Image */}
      <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
        <Image
          src="/images/blog/best-malasadas-waikiki.jpeg"
          alt="Malasadas at Kona Coffee Donut? in Waikiki"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>
        {/* Breadcrumbs */}
        <nav className="max-w-4xl mx-auto px-4 pt-6 pb-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-gray-500">
            <li><Link href={`/${locale}`} className="hover:text-sky-600 transition-colors">{t.breadcrumbs.home}</Link></li>
            <li>/</li>
            <li><Link href={`/${locale}/blog`} className="hover:text-sky-600 transition-colors">{t.breadcrumbs.blog}</Link></li>
            <li>/</li>
            <li className="text-sky-700 font-medium">{t.breadcrumbs.current}</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-indigo-50 to-purple-100" />
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 w-72 h-72 bg-sky-300 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-200 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-center gap-4 mb-6 text-sm text-sky-700">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {t.hero.readTime}
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {t.hero.updated}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                {t.hero.title}
              </h1>
              <p className="text-xl md:text-2xl text-sky-800/80 max-w-3xl mx-auto">
                {t.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Definition — Featured Snippet Optimized */}
        <section className="py-12 px-4">
          <motion.div {...fadeUp} className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-sky-50 to-indigo-50 border-l-4 border-sky-500 rounded-r-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Snowflake className="w-6 h-6 text-sky-500" />
                {t.definition.title}
              </h2>
              <p
                className="text-lg text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: t.definition.text }}
              />
            </div>
          </motion.div>
        </section>

        {/* Classic or Cream */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fadeUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-indigo-500" />
                {t.history.title}
              </h2>
              <p className="text-lg text-indigo-600 mb-8">{t.history.subtitle}</p>
            </motion.div>
            <div className="space-y-6">
              {[t.history.p1, t.history.p2, t.history.p3, t.history.p4].map((p, i) => (
                <motion.p
                  key={i}
                  className="text-gray-700 leading-relaxed text-lg"
                  dangerouslySetInnerHTML={{ __html: p }}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Price Table */}
        <section className="py-16 px-4 bg-gradient-to-b from-sky-50/50 to-purple-50/50">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-3">
                <Globe className="w-8 h-8 text-purple-500" />
                {t.comparison.title}
              </h2>
              <p className="text-lg text-purple-600">{t.comparison.subtitle}</p>
              <p className="text-gray-600 mt-4 max-w-3xl mx-auto">{t.comparison.intro}</p>
            </motion.div>

            <motion.div
              {...fadeUp}
              className="overflow-x-auto rounded-2xl shadow-lg"
            >
              <table className="w-full border-collapse bg-white">
                <thead>
                  <tr className="bg-gradient-to-r from-sky-600 to-indigo-600 text-gray-900">
                    <th className="p-4 text-left font-semibold">{t.comparison.headers.feature}</th>
                    <th className="p-4 text-left font-semibold">{t.comparison.headers.bingsu}</th>
                    <th className="p-4 text-left font-semibold">{t.comparison.headers.shavedIce}</th>
                    <th className="p-4 text-left font-semibold">{t.comparison.headers.kakigori}</th>
                  </tr>
                </thead>
                <tbody>
                  {t.comparison.rows.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? 'bg-sky-50/50' : 'bg-white'}>
                      <td className="p-4 font-semibold text-gray-900 border-b border-gray-100">{row.feature}</td>
                      <td className="p-4 text-sky-800 border-b border-gray-100 font-medium">{row.bingsu}</td>
                      <td className="p-4 text-gray-600 border-b border-gray-100">{row.shavedIce}</td>
                      <td className="p-4 text-gray-600 border-b border-gray-100">{row.kakigori}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>

            <motion.p
              {...fadeUp}
              className="mt-6 text-gray-600 text-center italic"
            >
              {t.comparison.note}
            </motion.p>
          </div>
        </section>

        {/* Types of Malasada */}
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-3">
                <IceCreamCone className="w-8 h-8 text-sky-500" />
                {t.types.title}
              </h2>
              <p className="text-lg text-sky-600">{t.types.subtitle}</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.types.items.map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-gradient-to-br from-white to-sky-50 p-6 rounded-2xl shadow-md border border-sky-100 hover:shadow-lg transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-sm text-indigo-500 font-medium mb-3">{item.korean}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* When to Come */}
        <section className="py-16 px-4 bg-gradient-to-b from-indigo-50/50 to-sky-50/50">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {t.whyHawaii.title}
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {t.whyHawaii.points.map((point, i) => (
                <motion.div
                  key={i}
                  className="bg-white p-6 rounded-2xl shadow-md"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <h3 className="text-lg font-bold text-indigo-800 mb-3">{point.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{point.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Where to Get Malasadas in Waikiki */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fadeUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <MapPin className="w-8 h-8 text-sky-500" />
                {t.whereToGet.title}
              </h2>
              <p className="text-lg text-gray-600 mb-8">{t.whereToGet.intro}</p>
            </motion.div>

            <motion.div
              {...fadeUp}
              className="bg-gradient-to-br from-sky-600 to-indigo-700 rounded-3xl p-8 md:p-10 text-gray-900"
            >
              <h3 className="text-2xl font-bold mb-2">{t.whereToGet.shop.name}</h3>
              <p className="text-sky-200 mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {t.whereToGet.shop.address}
              </p>
              <p className="text-sky-100 leading-relaxed mb-6">{t.whereToGet.shop.description}</p>
              <ul className="space-y-2 mb-8">
                {t.whereToGet.shop.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sky-100">
                    <Snowflake className="w-4 h-4 mt-1 text-sky-300 shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                href={`/${locale}/menu/malasada`}
                className="inline-block bg-white text-sky-700 px-8 py-3 rounded-full font-semibold hover:bg-sky-100 transition-colors"
              >
                {t.whereToGet.cta}
              </Link>
            </motion.div>
          </div>
        </section>

        {/* What to Order */}
        <section className="py-16 px-4 bg-gradient-to-b from-purple-50/30 to-sky-50/30">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-3">
                <Utensils className="w-8 h-8 text-purple-500" />
                {t.howToEat.title}
              </h2>
              <p className="text-lg text-purple-600">{t.howToEat.subtitle}</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {t.howToEat.tips.map((tip, i) => (
                <motion.div
                  key={i}
                  className="flex gap-4 bg-white p-6 rounded-2xl shadow-md"
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-lg">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{tip.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {t.faq.title}
              </h2>
            </motion.div>

            <div className="space-y-4">
              {t.faq.items.map((item, i) => (
                <motion.details
                  key={i}
                  className="group bg-gradient-to-r from-sky-50 to-indigo-50 rounded-2xl overflow-hidden border border-sky-100"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <summary className="p-6 cursor-pointer font-semibold text-gray-900 hover:text-sky-700 transition-colors list-none flex items-center justify-between">
                    {item.question}
                    <span className="text-sky-500 ml-2 group-open:rotate-180 transition-transform">
                      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {item.answer}
                  </div>
                </motion.details>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Links */}
        <section className="py-8 px-4">
          <div className="max-w-4xl mx-auto flex flex-wrap gap-4 justify-center">
            <Link
              href={`/${locale}/blog/malasada-ice-cream-sandwich-waikiki`}
              className="text-sky-600 hover:text-sky-800 underline underline-offset-4 font-semibold transition-colors"
            >
              → Malasada Ice Cream Sandwich ($8.95, 8 flavors)
            </Link>
            <Link
              href={`/${locale}/blog/what-is-a-malasada`}
              className="text-sky-600 hover:text-sky-800 underline underline-offset-4 font-semibold transition-colors"
            >
              → What Is a Malasada?
            </Link>
            <Link
              href={`/${locale}/blog/malasada-vs-mochi-donut-waikiki`}
              className="text-sky-600 hover:text-sky-800 underline underline-offset-4 transition-colors"
            >
              Malasada vs Mochi Donut
            </Link>
            <Link
              href={`/${locale}/menu/malasada`}
              className="text-sky-600 hover:text-sky-800 underline underline-offset-4 transition-colors"
            >
              Malasada Menu
            </Link>
            <Link
              href={`/${locale}/menu/kona-coffee`}
              className="text-sky-600 hover:text-sky-800 underline underline-offset-4 transition-colors"
            >
              Kona Coffee
            </Link>
            <Link
              href={`/${locale}/blog`}
              className="text-sky-600 hover:text-sky-800 underline underline-offset-4 transition-colors"
            >
              {t.breadcrumbs.blog}
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-sky-600 via-indigo-600 to-purple-600 text-gray-900">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Users className="w-12 h-12 mx-auto mb-4 opacity-80" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.cta.title}</h2>
              <p className="text-xl mb-8 opacity-90">{t.cta.text}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={`/${locale}/menu/malasada`}
                  className="inline-block bg-white text-sky-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-sky-100 transition-colors"
                >
                  {t.cta.menuButton}
                </Link>
                <a
                  href="https://maps.google.com/?q=2142+Kalakaua+Ave+Honolulu+HI+96815"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-transparent border-2 border-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-white transition-colors"
                >
                  {t.cta.directionsButton}
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
