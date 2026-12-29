'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  DollarSign,
  Star,
  Coffee,
  ChevronDown,
  ChevronUp,
  Award,
  Camera,
  Utensils,
  Heart,
} from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import SubpageNav from '@/components/SubpageNav';

type Locale = 'en' | 'ja' | 'ko' | 'zh';

const content = {
  en: {
    hero: {
      title: 'Donuts in Waikīkī: What to Order and What It Costs',
      subtitle: 'Mochi donuts, malasadas and malasada ice cream sandwiches on Kalākaua Ave',
      date: 'Updated December 2026',
      readTime: '5 min read',
    },
    intro: {
      text: "For donuts in Waikīkī, come to Kona Coffee Donut? at 2142 Kalākaua Ave. Mochi donuts and classic malasadas are $3.95 each, cream malasadas are $4.95, and a malasada ice cream sandwich is $8.95. We are open 7 AM to 9 PM every day, about a 5-minute walk from Waikīkī Beach. Below are the prices for one, three, six and twelve, and which ones to take to the beach. Two long-running Honolulu bakeries, Leonard's (1952) and Liliha (1950), are at the end.",
    },
    shops: [
      {
        rank: 1,
        name: 'Kona Coffee Donut?',
        badge: 'In Waikīkī',
        location: '2142 Kalākaua Ave, Honolulu, HI 96815',
        hours: '7:00 AM to 9:00 PM daily',
        priceRange: 'Mochi donut or classic malasada $3.95 · cream malasada $4.95 · ice cream sandwich $8.95',
        knownFor: 'Mochi donuts, malasadas and malasada ice cream sandwiches',
        description:
          'A mochi donut is a ring of small balls you pull apart. There are 24 flavors on the board, including Plain, Ube, Matcha, Black Sesame, Cookies & Creme, Nutella, Yuzu, Pistachio and Guava Pineapple. Every flavor costs the same. Classic malasadas come in Original, Cinnamon and Ube. Cream malasadas are filled with Custard, Ube Cream, Nutella, Macadamia Nut, Coconut or Red Bean. The malasada ice cream sandwich puts ice cream inside a malasada. Pick Vanilla, Strawberry, Ube, Chocolate, Coconut, Matcha, Cookies & Cream or Coffee. A topping is $1.50 more.',
        mustTry: 'Our most ordered donut is the 1pc Mochi ($3.95). Our most ordered malasada is the Cream 1pc ($4.95), and our most ordered ice cream sandwich is Cookies & Cream ($8.95).',
        whyVisit: 'Call (808) 260-1835 to ask which flavors are on the board today.',
        menuLinks: true,
      },
      {
        rank: 2,
        name: "Leonard's Bakery",
        badge: 'Since 1952',
        location: '933 Kapahulu Ave, Honolulu, HI 96816',
        hours: 'Hours on leonardshawaii.com',
        priceRange: 'Prices on their site',
        knownFor: 'Home of Malasadas & Pao Doce',
        description:
          "Leonard's Bakery was founded in 1952 and calls itself the home of malasadas and pao doce. It is on Kapahulu Avenue, outside Waikīkī.",
        mustTry: 'Malasadas',
        whyVisit:
          'There is also a location at the airport, 540 Lagoon Dr.',
      },
      {
        rank: 3,
        name: 'Liliha Bakery',
        badge: 'Since 1950',
        location: '2330 Kalākaua Ave (International Market Place, 3rd floor) and 226 Lewers St (Waikīkī Beach Walk, 2nd floor)',
        hours: 'Hours on lilihabakery.com',
        priceRange: 'Prices on their site',
        knownFor: 'Home of the Coco Puff',
        description:
          'Liliha Bakery has been in Honolulu since 1950. It is a bakery, not a donut shop, and its site calls it the home of the Coco Puff. Two of its six locations are in Waikīkī. The original is at 515 N Kuakini St.',
        mustTry: 'Coco Puff',
        whyVisit: 'Check their site for hours and prices before you go.',
      },
    ],
    comparison: {
      title: 'Prices by the count',
      subtitle: 'Register prices at Kona Coffee Donut?, December 2026.',
      headers: ['Count', 'Mochi donut', 'Classic malasada', 'Cream malasada'],
      rows: [
        ['1', '$3.95', '$3.95', '$4.95'],
        ['3', '$11.25', '$11.25', '$14.25'],
        ['6', '$22.50', '$22.50', '$28.50'],
        ['12', '$45.00', '$45.00', '$57.00'],
      ],
    },
    proTips: {
      title: 'Before you order',
      tips: [
        {
          icon: 'clock',
          title: 'When to eat them',
          text: 'Malasadas are best warm, so eat them soon after you buy them. Eat the ice cream sandwich right away. We are open 7 AM to 9 PM, so you can stop by before the beach or after dinner.',
        },
        {
          icon: 'camera',
          title: 'Taking them to the beach',
          text: 'The beach is about 5 minutes on foot. Mochi donuts and classic malasadas are easy to carry. Cream malasadas and the ice cream sandwich are better eaten before you go, especially at midday.',
        },
        {
          icon: 'dollar',
          title: 'Buying for a group',
          text: 'Mochi donuts and classic malasadas are $11.25 for three, $22.50 for six and $45.00 for twelve. Three works out to $3.75 each. Cream malasadas are $14.25 for three, $28.50 for six and $57.00 for twelve.',
        },
        {
          icon: 'utensils',
          title: 'With a coffee',
          text: 'Our most ordered drinks are the Latte ($6.35), Kona Coffee ($7.00) and Kona Cold Brew ($6.95). The cold brew is the easiest one to carry to the sand.',
        },
      ],
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'Where can I get donuts in Waikīkī?',
          a: 'Kona Coffee Donut? at 2142 Kalākaua Ave sells mochi donuts and malasadas from 7 AM to 9 PM every day. It is about a 5-minute walk from Waikīkī Beach. Mochi donuts are $3.95 each or $11.25 for three.',
        },
        {
          q: 'What are the famous donuts in Hawaii?',
          a: "Leonard's Bakery on Kapahulu Ave, founded in 1952, calls itself the home of malasadas. In Waikīkī, our classic malasadas are $3.95 and our cream malasadas are $4.95.",
        },
        {
          q: 'Where can I get mochi donuts in Honolulu?',
          a: 'At Kona Coffee Donut? in Waikīkī, 2142 Kalākaua Ave. There are 24 flavors, including Ube, Matcha, Black Sesame and Cookies & Creme. One is $3.95, six are $22.50 and twelve are $45.00.',
        },
        {
          q: 'How much is a dozen donuts?',
          a: 'Twelve mochi donuts or twelve classic malasadas are $45.00. Twelve cream malasadas are $57.00.',
        },
        {
          q: 'How much is a malasada ice cream sandwich?',
          a: '$8.95 in any of the eight ice cream flavors. Cookies & Cream is our most ordered. A topping such as sprinkles or M&M is $1.50 more.',
        },
        {
          q: 'Will donuts survive a walk to the beach?',
          a: 'Mochi donuts and classic malasadas are easy to carry for the 5-minute walk. On a hot day, cream malasadas and the ice cream sandwich are better eaten at the shop.',
        },
        {
          q: 'Can I buy donuts in Waikīkī at night?',
          a: 'Yes. We are open until 9 PM every day at 2142 Kalākaua Ave. Call (808) 260-1835 if you want to check a flavor.',
        },
      ],
    },
    cta: {
      title: 'Visit Kona Coffee Donut?',
      address: '2142 Kalākaua Ave, Honolulu, HI 96815',
      text: 'Mochi donuts, malasadas and ice cream sandwiches. Open 7 AM to 9 PM every day, about a 5-minute walk from Waikīkī Beach. (808) 260-1835.',
      menuButton: 'View Our Full Menu',
      directionsButton: 'Get Directions',
    },
  },
  ja: {
    hero: {
      title: 'ワイキキのドーナツ　おすすめと値段',
      subtitle: 'カラカウア通りのモチドーナツ、マラサダ、マラサダアイスクリームサンド',
      date: '2026年12月更新',
      readTime: '読了5分',
    },
    intro: {
      text: 'ワイキキでドーナツを買うなら、2142 Kalākaua AveのKona Coffee Donut?へ。モチドーナツとクラシックマラサダは1個$3.95、クリームマラサダは$4.95、マラサダアイスクリームサンドは$8.95です。営業は毎日朝7時から夜9時まで。ワイキキビーチまで歩いて約5分です。このページでは1個・3個・6個・12個の値段と、ビーチに持っていきやすいものをまとめました。ホノルルの老舗ベーカリー、レナーズ（1952年創業）とリリハ（1950年創業）は最後に紹介しています。',
    },
    shops: [
      {
        rank: 1,
        name: 'Kona Coffee Donut?',
        badge: 'ワイキキ',
        location: '2142 Kalākaua Ave, Honolulu, HI 96815',
        hours: '毎日 7:00 AM〜9:00 PM',
        priceRange: 'モチドーナツ・クラシックマラサダ $3.95／クリームマラサダ $4.95／アイスサンド $8.95',
        knownFor: 'モチドーナツ、マラサダ、マラサダアイスクリームサンド',
        description:
          'モチドーナツは小さな玉がつながったリング型で、ちぎりながら食べます。フレーバーはボードに24種類。プレーン、ウベ、抹茶、黒ごま、クッキー＆クリーム、ヌテラ、ゆず、ピスタチオ、グアバパイナップルなどがあり、どの味も同じ値段です。クラシックマラサダはオリジナル、シナモン、ウベの3種類。クリームマラサダの中身はカスタード、ウベクリーム、ヌテラ、マカダミアナッツ、ココナッツ、レッドビーン（あんこ）です。マラサダアイスクリームサンドはマラサダにアイスをはさんだもの。アイスはバニラ、ストロベリー、ウベ、チョコレート、ココナッツ、抹茶、クッキー＆クリーム、コーヒーの8種類で、トッピングは＋$1.50です。',
        mustTry: '当店でいちばん注文が多いドーナツはモチドーナツ1個（$3.95）。マラサダはクリーム1個（$4.95）、アイスサンドはクッキー＆クリーム（$8.95）がいちばん注文されています。',
        whyVisit: '今日のフレーバーは (808) 260-1835 に電話で確認できます。',
        menuLinks: true,
      },
      {
        rank: 2,
        name: "レナーズベーカリー（Leonard's Bakery）",
        badge: '1952年創業',
        location: '933 Kapahulu Ave, Honolulu, HI 96816',
        hours: '営業時間は leonardshawaii.com で確認',
        priceRange: '値段は公式サイトで確認',
        knownFor: '「Home of Malasadas & Pao Doce」',
        description:
          'レナーズベーカリーは1952年創業で、マラサダとパオドースの店を名乗っています。場所はワイキキの外、カパフル通り沿いです。',
        mustTry: 'マラサダ',
        whyVisit: '空港にも店舗があります（540 Lagoon Dr）。',
      },
      {
        rank: 3,
        name: 'リリハベーカリー（Liliha Bakery）',
        badge: '1950年創業',
        location: '2330 Kalākaua Ave（インターナショナル マーケットプレイス3階）／226 Lewers St（ワイキキ ビーチ ウォーク2階）',
        hours: '営業時間は lilihabakery.com で確認',
        priceRange: '値段は公式サイトで確認',
        knownFor: '「Home of the Coco Puff」',
        description:
          'リリハベーカリーは1950年からホノルルにあるベーカリーです。ドーナツ専門店ではなく、公式サイトでは「ココパフ」の店と名乗っています。6店舗のうち2店舗がワイキキにあり、本店は515 N Kuakini Stです。',
        mustTry: 'ココパフ',
        whyVisit: '行く前に公式サイトで営業時間と値段を確認してください。',
      },
    ],
    comparison: {
      title: '個数別の値段',
      subtitle: 'Kona Coffee Donut?のレジ価格（2026年12月）',
      headers: ['個数', 'モチドーナツ', 'クラシックマラサダ', 'クリームマラサダ'],
      rows: [
        ['1個', '$3.95', '$3.95', '$4.95'],
        ['3個', '$11.25', '$11.25', '$14.25'],
        ['6個', '$22.50', '$22.50', '$28.50'],
        ['12個', '$45.00', '$45.00', '$57.00'],
      ],
    },
    proTips: {
      title: '注文の前に',
      tips: [
        {
          icon: 'clock',
          title: '食べるタイミング',
          text: 'マラサダは温かいうちがおいしいので、買ったら早めに食べてください。アイスサンドはその場でどうぞ。営業は朝7時から夜9時なので、ビーチの前にも夕食後にも寄れます。',
        },
        {
          icon: 'camera',
          title: 'ビーチに持っていくなら',
          text: 'ビーチまでは歩いて約5分。モチドーナツとクラシックマラサダは持ち歩きやすいです。クリームマラサダとアイスサンドは、特に昼間は店で食べてから行くのがおすすめです。',
        },
        {
          icon: 'dollar',
          title: 'まとめ買い',
          text: 'モチドーナツとクラシックマラサダは3個$11.25、6個$22.50、12個$45.00。3個だと1個あたり$3.75です。クリームマラサダは3個$14.25、6個$28.50、12個$57.00です。',
        },
        {
          icon: 'utensils',
          title: 'コーヒーと一緒に',
          text: '当店で注文の多いドリンクはラテ（$6.35）、コナコーヒー（$7.00）、コナコールドブリュー（$6.95）。ビーチに持っていくならコールドブリューが楽です。',
        },
      ],
    },
    faq: {
      title: 'よくある質問',
      items: [
        {
          q: 'ワイキキでおすすめのドーナツ屋さんは？',
          a: '2142 Kalākaua AveのKona Coffee Donut?では、毎日朝7時から夜9時までモチドーナツとマラサダを買えます。ワイキキビーチまで歩いて約5分。モチドーナツは1個$3.95、3個$11.25です。',
        },
        {
          q: 'ハワイで有名なドーナツは？',
          a: 'カパフル通りのレナーズベーカリー（1952年創業）は「マラサダの店」を名乗っています。ワイキキなら、当店のクラシックマラサダが$3.95、クリームマラサダが$4.95です。',
        },
        {
          q: 'ホノルルでモチドーナツが買える店は？',
          a: 'ワイキキの2142 Kalākaua Ave、Kona Coffee Donut?です。ウベ、抹茶、黒ごま、クッキー＆クリームなど24種類。1個$3.95、6個$22.50、12個$45.00です。',
        },
        {
          q: 'ドーナツ1ダースはいくら？',
          a: 'モチドーナツ12個、またはクラシックマラサダ12個で$45.00。クリームマラサダ12個は$57.00です。',
        },
        {
          q: 'マラサダアイスクリームサンドはいくら？',
          a: 'アイス8種類どれでも$8.95です。いちばん注文が多いのはクッキー＆クリーム。スプリンクルやM&Mなどのトッピングは＋$1.50です。',
        },
        {
          q: 'ビーチまで持ち歩いても大丈夫？',
          a: 'モチドーナツとクラシックマラサダなら、徒歩5分は問題なく持ち歩けます。暑い日のクリームマラサダとアイスサンドは店で食べるのがおすすめです。',
        },
        {
          q: 'ワイキキで夜にドーナツは買えますか？',
          a: 'はい。2142 Kalākaua Aveの当店は毎日夜9時まで営業しています。フレーバーの確認は (808) 260-1835 へどうぞ。',
        },
      ],
    },
    cta: {
      title: 'Kona Coffee Donut?へ',
      address: '2142 Kalākaua Ave, Honolulu, HI 96815',
      text: 'モチドーナツ、マラサダ、アイスクリームサンド。毎日朝7時から夜9時まで営業、ワイキキビーチまで徒歩約5分。(808) 260-1835',
      menuButton: 'フルメニューを見る',
      directionsButton: '道順を見る',
    },
  },
  ko: {
    hero: {
      title: '와이키키 도넛: 메뉴와 가격',
      subtitle: '칼라카우아 애비뉴의 모찌 도넛, 말라사다, 말라사다 아이스크림 샌드위치',
      date: '2026년 12월 업데이트',
      readTime: '5분 읽기',
    },
    intro: {
      text: '와이키키에서 도넛을 사려면 2142 Kalākaua Ave의 Kona Coffee Donut?으로 오세요. 모찌 도넛과 클래식 말라사다는 개당 $3.95, 크림 말라사다는 $4.95, 말라사다 아이스크림 샌드위치는 $8.95입니다. 매일 오전 7시부터 오후 9시까지 열고, 와이키키 비치까지 걸어서 5분 정도입니다. 아래에 1개, 3개, 6개, 12개 가격과 해변에 들고 가기 좋은 메뉴를 정리했습니다. 호놀룰루의 오래된 빵집 레너즈(1952년)와 릴리하(1950년)는 맨 아래에 소개합니다.',
    },
    shops: [
      {
        rank: 1,
        name: 'Kona Coffee Donut?',
        badge: '와이키키',
        location: '2142 Kalākaua Ave, Honolulu, HI 96815',
        hours: '매일 7:00 AM ~ 9:00 PM',
        priceRange: '모찌 도넛·클래식 말라사다 $3.95 / 크림 말라사다 $4.95 / 아이스크림 샌드위치 $8.95',
        knownFor: '모찌 도넛, 말라사다, 말라사다 아이스크림 샌드위치',
        description:
          '모찌 도넛은 작은 볼이 이어진 링 모양이라 하나씩 떼어 먹습니다. 메뉴판에 맛이 24가지 있습니다. 플레인, 우베, 말차, 흑임자, 쿠키앤크림, 누텔라, 유자, 피스타치오, 구아바 파인애플 등이 있고 맛과 상관없이 가격은 같습니다. 클래식 말라사다는 오리지널, 시나몬, 우베 세 가지입니다. 크림 말라사다 속은 커스터드, 우베 크림, 누텔라, 마카다미아넛, 코코넛, 팥 중에서 고릅니다. 말라사다 아이스크림 샌드위치는 말라사다 안에 아이스크림을 넣은 메뉴입니다. 바닐라, 딸기, 우베, 초콜릿, 코코넛, 말차, 쿠키앤크림, 커피 중에서 고르고, 토핑은 $1.50 추가입니다.',
        mustTry: '저희 가게에서 가장 많이 주문하는 도넛은 모찌 도넛 1개($3.95)입니다. 말라사다는 크림 1개($4.95), 아이스크림 샌드위치는 쿠키앤크림($8.95)을 가장 많이 주문합니다.',
        whyVisit: '오늘 있는 맛은 (808) 260-1835로 전화해서 물어보실 수 있습니다.',
        menuLinks: true,
      },
      {
        rank: 2,
        name: "레너즈 베이커리 (Leonard's Bakery)",
        badge: '1952년 창업',
        location: '933 Kapahulu Ave, Honolulu, HI 96816',
        hours: '영업시간은 leonardshawaii.com에서 확인',
        priceRange: '가격은 공식 사이트에서 확인',
        knownFor: '"Home of Malasadas & Pao Doce"',
        description:
          '레너즈 베이커리는 1952년에 문을 열었고, 스스로를 말라사다와 파오 도스의 집이라고 소개합니다. 와이키키 밖 카파훌루 애비뉴에 있습니다.',
        mustTry: '말라사다',
        whyVisit: '공항에도 매장이 있습니다(540 Lagoon Dr).',
      },
      {
        rank: 3,
        name: '릴리하 베이커리 (Liliha Bakery)',
        badge: '1950년 창업',
        location: '2330 Kalākaua Ave (인터내셔널 마켓플레이스 3층) / 226 Lewers St (와이키키 비치 워크 2층)',
        hours: '영업시간은 lilihabakery.com에서 확인',
        priceRange: '가격은 공식 사이트에서 확인',
        knownFor: '"Home of the Coco Puff"',
        description:
          '릴리하 베이커리는 1950년부터 호놀룰루에 있는 베이커리입니다. 도넛 가게는 아니고, 공식 사이트에서 스스로를 코코 퍼프의 집이라고 소개합니다. 매장 6곳 중 2곳이 와이키키에 있고, 본점은 515 N Kuakini St입니다.',
        mustTry: '코코 퍼프',
        whyVisit: '가기 전에 공식 사이트에서 영업시간과 가격을 확인하세요.',
      },
    ],
    comparison: {
      title: '개수별 가격',
      subtitle: 'Kona Coffee Donut? 계산대 가격 (2026년 12월)',
      headers: ['개수', '모찌 도넛', '클래식 말라사다', '크림 말라사다'],
      rows: [
        ['1개', '$3.95', '$3.95', '$4.95'],
        ['3개', '$11.25', '$11.25', '$14.25'],
        ['6개', '$22.50', '$22.50', '$28.50'],
        ['12개', '$45.00', '$45.00', '$57.00'],
      ],
    },
    proTips: {
      title: '주문하기 전에',
      tips: [
        {
          icon: 'clock',
          title: '언제 먹으면 좋을까',
          text: '말라사다는 따뜻할 때가 가장 맛있으니 사고 나서 바로 드세요. 아이스크림 샌드위치도 바로 드시는 게 좋습니다. 오전 7시부터 오후 9시까지 열어서 해변 가기 전에도, 저녁 먹고 나서도 들르기 좋습니다.',
        },
        {
          icon: 'camera',
          title: '해변에 들고 간다면',
          text: '해변까지는 걸어서 5분 정도입니다. 모찌 도넛과 클래식 말라사다는 들고 가기 편합니다. 크림 말라사다와 아이스크림 샌드위치는 특히 한낮에는 가게에서 드시고 가는 게 좋습니다.',
        },
        {
          icon: 'dollar',
          title: '여럿이 먹을 때',
          text: '모찌 도넛과 클래식 말라사다는 3개 $11.25, 6개 $22.50, 12개 $45.00입니다. 3개면 개당 $3.75입니다. 크림 말라사다는 3개 $14.25, 6개 $28.50, 12개 $57.00입니다.',
        },
        {
          icon: 'utensils',
          title: '커피와 같이',
          text: '저희 가게에서 많이 주문하는 음료는 라떼($6.35), 코나 커피($7.00), 코나 콜드브루($6.95)입니다. 해변에 들고 가기엔 콜드브루가 가장 편합니다.',
        },
      ],
    },
    faq: {
      title: '자주 묻는 질문',
      items: [
        {
          q: '와이키키에서 도넛은 어디서 사나요?',
          a: '2142 Kalākaua Ave의 Kona Coffee Donut?에서 매일 오전 7시부터 오후 9시까지 모찌 도넛과 말라사다를 팝니다. 와이키키 비치까지 걸어서 5분 정도입니다. 모찌 도넛은 1개 $3.95, 3개 $11.25입니다.',
        },
        {
          q: '하와이에서 유명한 도넛은 뭔가요?',
          a: '1952년에 문을 연 카파훌루 애비뉴의 레너즈 베이커리는 스스로를 말라사다의 집이라고 소개합니다. 와이키키에서는 저희 클래식 말라사다가 $3.95, 크림 말라사다가 $4.95입니다.',
        },
        {
          q: '호놀룰루에서 모찌 도넛은 어디서 먹나요?',
          a: '와이키키 2142 Kalākaua Ave의 Kona Coffee Donut?입니다. 우베, 말차, 흑임자, 쿠키앤크림 등 24가지 맛이 있습니다. 1개 $3.95, 6개 $22.50, 12개 $45.00입니다.',
        },
        {
          q: '도넛 12개는 얼마인가요?',
          a: '모찌 도넛 12개 또는 클래식 말라사다 12개는 $45.00, 크림 말라사다 12개는 $57.00입니다.',
        },
        {
          q: '말라사다 아이스크림 샌드위치는 얼마인가요?',
          a: '아이스크림 8가지 맛 모두 $8.95입니다. 가장 많이 주문하는 맛은 쿠키앤크림입니다. 스프링클이나 M&M 같은 토핑은 $1.50 추가입니다.',
        },
        {
          q: '해변까지 들고 가도 괜찮나요?',
          a: '모찌 도넛과 클래식 말라사다는 걸어서 5분 정도는 들고 가도 괜찮습니다. 더운 날 크림 말라사다와 아이스크림 샌드위치는 가게에서 드시는 게 좋습니다.',
        },
        {
          q: '와이키키에서 밤에도 도넛을 살 수 있나요?',
          a: '네. 2142 Kalākaua Ave 매장은 매일 오후 9시까지 엽니다. 맛을 확인하고 싶으시면 (808) 260-1835로 전화 주세요.',
        },
      ],
    },
    cta: {
      title: 'Kona Coffee Donut? 오시는 길',
      address: '2142 Kalākaua Ave, Honolulu, HI 96815',
      text: '모찌 도넛, 말라사다, 아이스크림 샌드위치. 매일 오전 7시부터 오후 9시까지 열고,와이키키 비치에서 걸어서 5분 정도입니다. (808) 260-1835',
      menuButton: '전체 메뉴 보기',
      directionsButton: '길찾기',
    },
  },
  zh: {
    hero: {
      title: '威基基甜甜圈：点什么，多少钱',
      subtitle: '卡拉卡瓦大道上的麻糬甜甜圈、马拉萨达和马拉萨达冰淇淋三明治',
      date: '2026年12月更新',
      readTime: '5分钟阅读',
    },
    intro: {
      text: "在威基基买甜甜圈，可以来2142 Kalākaua Ave的Kona Coffee Donut?。麻糬甜甜圈和经典马拉萨达每个$3.95，奶油马拉萨达$4.95，马拉萨达冰淇淋三明治$8.95。我们每天早上7点到晚上9点营业，步行到威基基海滩约5分钟。下面列出1个、3个、6个、12个的价格，以及哪些适合带去海滩。檀香山的两家老字号面包店Leonard's（1952年）和Liliha（1950年）放在最后。",
    },
    shops: [
      {
        rank: 1,
        name: 'Kona Coffee Donut?',
        badge: '威基基',
        location: '2142 Kalākaua Ave, Honolulu, HI 96815',
        hours: '每天 7:00 AM - 9:00 PM',
        priceRange: '麻糬甜甜圈、经典马拉萨达 $3.95／奶油马拉萨达 $4.95／冰淇淋三明治 $8.95',
        knownFor: '麻糬甜甜圈、马拉萨达、马拉萨达冰淇淋三明治',
        description:
          '麻糬甜甜圈由小球连成一圈，可以一个个掰下来吃。菜单板上有24种口味，包括原味、紫薯（Ube）、抹茶、黑芝麻、曲奇奶油（Cookies & Creme）、Nutella、柚子、开心果和番石榴菠萝等，所有口味价格相同。经典马拉萨达有原味、肉桂和紫薯三种。奶油马拉萨达的馅料有卡仕达、紫薯奶油、Nutella、夏威夷果、椰子和红豆。马拉萨达冰淇淋三明治是把冰淇淋夹进马拉萨达里，冰淇淋可选香草、草莓、紫薯、巧克力、椰子、抹茶、曲奇奶油或咖啡，加一份配料多$1.50。',
        mustTry: '本店点得最多的甜甜圈是麻糬甜甜圈单个（$3.95）。马拉萨达点得最多的是奶油单个（$4.95），冰淇淋三明治点得最多的是曲奇奶油口味（$8.95）。',
        whyVisit: '想知道今天有哪些口味，可以打 (808) 260-1835 询问。',
        menuLinks: true,
      },
      {
        rank: 2,
        name: "Leonard's Bakery",
        badge: '1952年创立',
        location: '933 Kapahulu Ave, Honolulu, HI 96816',
        hours: '营业时间见 leonardshawaii.com',
        priceRange: '价格见其官网',
        knownFor: '"Home of Malasadas & Pao Doce"',
        description:
          "Leonard's Bakery创立于1952年，自称马拉萨达和葡式甜面包（pao doce）之家。店在威基基外的卡帕胡卢大道上。",
        mustTry: '马拉萨达',
        whyVisit: '机场也有分店（540 Lagoon Dr）。',
      },
      {
        rank: 3,
        name: 'Liliha Bakery',
        badge: '1950年创立',
        location: '2330 Kalākaua Ave（International Market Place 3楼）／226 Lewers St（Waikīkī Beach Walk 2楼）',
        hours: '营业时间见 lilihabakery.com',
        priceRange: '价格见其官网',
        knownFor: '"Home of the Coco Puff"',
        description:
          'Liliha Bakery从1950年起就在檀香山，是一家面包店，不是专门的甜甜圈店。官网称它是Coco Puff之家。六家分店里有两家在威基基，总店在515 N Kuakini St。',
        mustTry: 'Coco Puff',
        whyVisit: '去之前请在官网确认营业时间和价格。',
      },
    ],
    comparison: {
      title: '按数量的价格',
      subtitle: 'Kona Coffee Donut?收银台价格（2026年12月）',
      headers: ['数量', '麻糬甜甜圈', '经典马拉萨达', '奶油马拉萨达'],
      rows: [
        ['1个', '$3.95', '$3.95', '$4.95'],
        ['3个', '$11.25', '$11.25', '$14.25'],
        ['6个', '$22.50', '$22.50', '$28.50'],
        ['12个', '$45.00', '$45.00', '$57.00'],
      ],
    },
    proTips: {
      title: '点单之前',
      tips: [
        {
          icon: 'clock',
          title: '什么时候吃',
          text: '马拉萨达趁热最好吃，买了就尽快吃。冰淇淋三明治请当场吃。我们早上7点到晚上9点营业，去海滩前或晚饭后都可以来。',
        },
        {
          icon: 'camera',
          title: '要带去海滩的话',
          text: '走到海滩约5分钟。麻糬甜甜圈和经典马拉萨达方便携带。奶油马拉萨达和冰淇淋三明治最好在店里吃完再走，中午尤其如此。',
        },
        {
          icon: 'dollar',
          title: '多人一起买',
          text: '麻糬甜甜圈和经典马拉萨达3个$11.25，6个$22.50，12个$45.00。买3个相当于每个$3.75。奶油马拉萨达3个$14.25，6个$28.50，12个$57.00。',
        },
        {
          icon: 'utensils',
          title: '配一杯咖啡',
          text: '本店点得最多的饮品是拿铁（$6.35）、科纳咖啡（$7.00）和科纳冷萃（$6.95）。要带去海滩，冷萃最方便。',
        },
      ],
    },
    faq: {
      title: '常见问题',
      items: [
        {
          q: '在威基基哪里能买到甜甜圈？',
          a: '2142 Kalākaua Ave的Kona Coffee Donut?每天早上7点到晚上9点卖麻糬甜甜圈和马拉萨达，步行到威基基海滩约5分钟。麻糬甜甜圈单个$3.95，3个$11.25。',
        },
        {
          q: '夏威夷有名的甜甜圈是什么？',
          a: "卡帕胡卢大道的Leonard's Bakery创立于1952年，自称马拉萨达之家。在威基基，本店的经典马拉萨达$3.95，奶油马拉萨达$4.95。",
        },
        {
          q: '檀香山哪里能吃到麻糬甜甜圈？',
          a: '威基基2142 Kalākaua Ave的Kona Coffee Donut?。有24种口味，包括紫薯、抹茶、黑芝麻和曲奇奶油。单个$3.95，6个$22.50，12个$45.00。',
        },
        {
          q: '一打甜甜圈多少钱？',
          a: '12个麻糬甜甜圈或12个经典马拉萨达是$45.00，12个奶油马拉萨达是$57.00。',
        },
        {
          q: '马拉萨达冰淇淋三明治多少钱？',
          a: '8种冰淇淋口味都是$8.95，点得最多的是曲奇奶油口味。彩针或M&M等配料加$1.50。',
        },
        {
          q: '甜甜圈能带去海滩吗？',
          a: '麻糬甜甜圈和经典马拉萨达带着走5分钟没问题。天热的时候，奶油马拉萨达和冰淇淋三明治最好在店里吃。',
        },
        {
          q: '威基基晚上还能买到甜甜圈吗？',
          a: '可以。2142 Kalākaua Ave的本店每天营业到晚上9点。想确认口味可以打 (808) 260-1835。',
        },
      ],
    },
    cta: {
      title: '来Kona Coffee Donut?',
      address: '2142 Kalākaua Ave, Honolulu, HI 96815',
      text: '麻糬甜甜圈、马拉萨达和冰淇淋三明治。每天早上7点到晚上9点营业，步行到威基基海滩约5分钟。(808) 260-1835',
      menuButton: '查看完整菜单',
      directionsButton: '获取路线',
    },
  },
};

// BlogPosting JSON-LD Schema
const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Donuts in Waikīkī: What to Order and What It Costs',
  description:
    'Mochi donuts and malasadas at 2142 Kalākaua Ave in Waikīkī: prices for one, three, six and twelve, and what to take to the beach.',
  image: 'https://www.konacoffeedonut.com/og-image.jpg',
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
  datePublished: '2026-04-14',
  dateModified: '2026-12-29',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.konacoffeedonut.com/en/blog/best-donuts-waikiki',
  },
  keywords:
    'donuts waikiki, waikiki donuts, mochi donuts honolulu, malasada waikiki, donuts near me waikiki, famous donuts waikiki',
  wordCount: 1100,
  inLanguage: 'en-US',
};

// FAQPage JSON-LD Schema (built dynamically from English content)
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: content.en.faq.items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      className="border-b border-amber-200 last:border-b-0"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 px-2 text-left hover:bg-amber-50/50 transition-colors rounded-lg"
      >
        <span className="text-lg font-semibold text-amber-900 pr-4">{question}</span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-amber-600 flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-amber-600 flex-shrink-0" />
        )}
      </button>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="px-2 pb-5"
        >
          <p className="text-gray-700 leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </motion.div>
  );
}

function getTipIcon(icon: string) {
  switch (icon) {
    case 'clock':
      return <Clock className="w-6 h-6 text-amber-700" />;
    case 'camera':
      return <Camera className="w-6 h-6 text-amber-700" />;
    case 'dollar':
      return <DollarSign className="w-6 h-6 text-amber-700" />;
    case 'utensils':
      return <Utensils className="w-6 h-6 text-amber-700" />;
    default:
      return <Star className="w-6 h-6 text-amber-700" />;
  }
}

export default function BestDonutsWaikikiPage() {
  const params = useParams();
  const locale = (params?.locale as Locale) || 'en';
  const t = content[locale] || content.en;

  return (
    <>
      <script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
          src="/images/blog/best-donuts-waikiki.png"
          alt="Best Donuts Waikiki — Kona Coffee Donut? in Waikiki"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>
        {/* Hero Section */}
        <section className="relative py-20 md:py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-amber-800 to-yellow-900" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4 flex items-center justify-center gap-3 text-amber-200 text-sm"
            >
              <span>{t.hero.date}</span>
              <span className="w-1 h-1 rounded-full bg-amber-300" />
              <span>{t.hero.readTime}</span>
            </motion.div>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {t.hero.title}
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-amber-100 font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {t.hero.subtitle}
            </motion.p>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-12 md:py-16 px-4">
          <motion.div
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              {t.intro.text}
            </p>
          </motion.div>
        </section>

        {/* Ranked Donut Shops */}
        <section className="py-8 md:py-12 px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {t.shops.map((shop, index) => (
              <motion.article
                key={index}
                className={`rounded-2xl overflow-hidden shadow-lg ${
                  shop.rank === 1
                    ? 'border-2 border-amber-400 bg-gradient-to-br from-amber-50 to-orange-50'
                    : 'border border-gray-200 bg-white'
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                {/* Shop Header */}
                <div
                  className={`px-6 py-4 flex items-center justify-between ${
                    shop.rank === 1
                      ? 'bg-gradient-to-r from-amber-600 to-orange-500 text-gray-900'
                      : 'bg-gradient-to-r from-amber-800 to-amber-700 text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold opacity-80">#{shop.rank}</span>
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold">{shop.name}</h2>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      shop.rank === 1
                        ? 'bg-gray-100 text-gray-900'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    {shop.badge}
                  </span>
                </div>

                {/* Shop Details */}
                <div className="p-6">
                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-amber-600" />
                      <span>{shop.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-amber-600" />
                      <span>{shop.hours}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4 text-amber-600" />
                      <span>{shop.priceRange}</span>
                    </div>
                  </div>

                  {/* Known For */}
                  <div className="mb-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700">
                      <Award className="w-4 h-4" />
                      {shop.knownFor}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-700 leading-relaxed mb-4">{shop.description}</p>

                  {/* Must Try */}
                  <div className="bg-amber-50 rounded-xl p-4 mb-4">
                    <div className="flex items-start gap-2">
                      <Heart className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="font-semibold text-amber-900">Must-Try: </span>
                        <span className="text-gray-700">{shop.mustTry}</span>
                      </div>
                    </div>
                  </div>

                  {/* Why Visit */}
                  <p className="text-gray-600 text-sm italic">{shop.whyVisit}</p>

                  {/* Menu Links for Kona Coffee Donut */}
                  {shop.menuLinks && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Link
                        href={`/${locale}/menu`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-900 transition-colors underline decoration-amber-300 underline-offset-2"
                      >
                        <Coffee className="w-4 h-4" />
                        Full Menu
                      </Link>
                      <Link
                        href={`/${locale}/menu/mochi-donuts`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-900 transition-colors underline decoration-amber-300 underline-offset-2"
                      >
                        Mochi Donuts
                      </Link>
                      <Link
                        href={`/${locale}/menu/malasada`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-900 transition-colors underline decoration-amber-300 underline-offset-2"
                      >
                        Malasada
                      </Link>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-12 md:py-16 px-4 bg-amber-50">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-3">
                {t.comparison.title}
              </h2>
              <p className="text-gray-600">{t.comparison.subtitle}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="overflow-x-auto"
            >
              <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
                <thead>
                  <tr className="bg-gradient-to-r from-amber-700 to-amber-600 text-gray-900">
                    {t.comparison.headers.map((header, i) => (
                      <th
                        key={i}
                        className="px-4 py-3 text-left text-sm font-semibold"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.comparison.rows.map((row, i) => (
                    <tr
                      key={i}
                      className={`${
                        i % 2 === 0 ? 'bg-white' : 'bg-amber-50/50'
                      } border-b border-amber-100 last:border-b-0`}
                    >
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className={`px-4 py-3 text-sm ${
                            j === 0
                              ? 'font-semibold text-amber-900'
                              : 'text-gray-700'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </section>

        {/* Pro Tips */}
        <section className="py-12 md:py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-amber-900 mb-10 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {t.proTips.title}
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-6">
              {t.proTips.tips.map((tip, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                      {getTipIcon(tip.icon)}
                    </div>
                    <h3 className="text-lg font-bold text-amber-900">{tip.title}</h3>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">{tip.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 md:py-16 px-4 bg-amber-50">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-amber-900 mb-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {t.faq.title}
            </motion.h2>
            <div className="bg-white rounded-2xl shadow-lg p-6">
              {t.faq.items.map((item, index) => (
                <FAQItem key={index} question={item.q} answer={item.a} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 px-4 bg-gradient-to-r from-amber-700 via-orange-600 to-amber-700 text-gray-900">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">{t.cta.title}</h2>
            <p className="text-lg text-amber-100 mb-2 flex items-center justify-center gap-2">
              <MapPin className="w-5 h-5" />
              {t.cta.address}
            </p>
            <p className="text-amber-100 mb-8 max-w-xl mx-auto">{t.cta.text}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${locale}/menu`}
                className="inline-block bg-white text-amber-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-100 transition-colors"
              >
                {t.cta.menuButton}
              </Link>
              <a
                href="https://maps.google.com/?q=2142+Kalakaua+Ave+Honolulu+HI+96815"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#f9f6f2] border-2 border-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-amber-900/50 transition-colors"
              >
                {t.cta.directionsButton}
              </a>
            </div>
          </motion.div>
        </section>
      </main>
    </>
  );
}
