'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import SubpageNav from '@/components/SubpageNav';
import { MapPin, Clock, DollarSign, Coffee, Star, ChevronRight, Sparkles } from 'lucide-react';

// ──────────────────────────────────────────────────
// PRIMARY: Korean (ko) — this page targets Korean tourists
// Secondary: en, ja, zh
// GSC target queries: 와이키키 커피 맛집, 와이키키 카페, 와이키키 커피숍,
//   와이키키 해변 카페, 하와이 말라사다 맛집, 와이키키 맛집 지도
// ──────────────────────────────────────────────────

const content = {
  ko: {
    hero: {
      badge: '2026년 12월 업데이트',
      title: '와이키키 커피 맛집과 카페: 메뉴, 가격, 주문 방법',
      subtitle: '라떼, 코나 커피, 말라사다, 아사이볼, 빙수. 무엇을 얼마에 어떻게 주문하는지 정리했습니다.',
    },
    tableOfContents: {
      title: '목차',
      items: [
        '와이키키 카페에서 주문하는 방법',
        '라떼와 코나 커피',
        '말라사다',
        '모찌 도넛',
        '아사이볼, 빙수, 쉐이브 아이스',
        '와이키키 카페 지도',
        '가격표, 세금, 팁',
        '가기 전에 알아둘 것',
        '자주 묻는 질문',
      ],
    },
    intro: {
      title: '와이키키 카페에서 주문하는 방법',
      p1: '와이키키에서 커피와 말라사다를 한 번에 먹으려면 칼라카우아 거리 2142번지의 Kona Coffee Donut?에 들러 보세요. 라떼는 $6.35부터, 코나 커피는 $7.00, 말라사다는 1개 $3.95부터입니다. 와이키키 비치에서 걸어서 약 5분이고, 매일 오전 7시부터 오후 9시까지 엽니다.',
      p2: '주문은 카운터에서 합니다. 수량과 메뉴 이름만 말하면 됩니다. "One latte and one custard malasada, please."(라떼 한 잔, 커스터드 말라사다 한 개 주세요.) "For here or to go?"라고 물으면 먹고 갈 때는 "For here", 포장은 "To go"라고 답하세요.',
      p3: '메뉴판 가격에는 세금이 들어 있지 않습니다. 결제할 때 세금이 붙고, 카드 단말기에 팁 선택 화면이 나올 수 있습니다. 카운터에서 주문했다면 팁은 선택입니다.',
      highlights: [
        { icon: 'coffee', label: '라떼 $6.35부터', desc: '저희 커피 중 주문 1위' },
        { icon: 'donut', label: '크림 말라사다 $4.95', desc: '말라사다 중 주문 1위, 1개 가격' },
        { icon: 'sparkle', label: '아사이볼 $14.95부터', desc: '주문 1위는 Açaí Oahu' },
        { icon: 'ice', label: 'Waikiki Rainbow $12.95', desc: '빙수 중 주문 1위' },
      ],
    },
    konaCoffee: {
      title: '라떼와 코나 커피, 무엇을 시킬까',
      p1: '우유가 들어간 커피를 좋아하면 라떼, 원두 맛을 보고 싶으면 코나 커피를 고르세요. 저희 커피는 라떼, 코나 커피, 코나 콜드브루 순으로 많이 나갑니다. 아메리카노는 $5.35, House Coffee는 $5.00, 우베 라떼는 $7.95입니다.',
      p2: '코나 커피는 하와이섬(빅아일랜드) 코나 지역의 후알랄라이산과 마우나로아산 비탈에서 자란 커피입니다. 처음 몇 모금은 블랙으로 마시고, 우유는 나중에 넣어 보세요. 더운 낮에 해변으로 들고 가려면 콜드브루가 편합니다.',
      p3: '"코나 블렌드(Kona Blend)"는 다른 산지 원두를 섞은 커피입니다. 하와이주 법으로 지금은 코나산 원두가 10%만 들어가도 코나 이름을 쓸 수 있고, 2027년 7월 1일부터는 51% 이상이어야 합니다. 진짜 코나 커피를 경험하시려면 반드시 "Honolulu Coffee"라고 표기된 제품을 선택하셔야 합니다.',
      tip: '선물용 원두는 100% 코나 7온스(약 200g) 봉지가 $44.95, 같은 용량의 Lokahi가 $18.95입니다.',
      stats: [
        { label: '라떼', value: '$6.35부터' },
        { label: '코나 커피', value: '$7.00' },
        { label: '코나 콜드브루', value: '$6.95부터' },
        { label: '코나 푸어오버', value: '$10.95부터' },
      ],
    },
    malasada: {
      title: '말라사다, 처음이라면 커스터드',
      p1: '말라사다는 구멍 없이 둥글게 튀겨 설탕을 묻힌 포르투갈식 도넛입니다. 마데이라와 아조레스 제도에서 온 이민자들이 하와이에 전했습니다. 밀가루, 달걀, 우유, 이스트로 반죽합니다.',
      p2: '저희는 두 종류를 팝니다. 클래식은 속이 없는 빵으로 Original, Cinnamon, Ube가 있고 1개 $3.95, 3개 $11.25입니다. 크림은 속을 채운 것으로 Custard, Ube Cream, Nutella, Macadamia Nut, Coconut, Red Bean(팥)이 있고 1개 $4.95, 3개 $14.25입니다.',
      p3: '속이 든 빵을 좋아하면 Custard, 꽈배기처럼 설탕 묻은 빵이 좋으면 Original을 고르세요. 아이스크림을 끼운 말라사다 아이스크림 샌드위치는 $8.95입니다.',
    },
    mochiDonut: {
      title: '모찌 도넛, 나눠 먹기 좋은 메뉴',
      p1: '모찌 도넛은 작은 공 모양 반죽이 고리처럼 이어진 쫄깃한 도넛입니다. 하나씩 떼어 나눠 먹을 수 있습니다.',
      p2: '가격은 1개 $3.95, 3개 $11.25, 6개 $22.50, 12개 $45.00입니다.',
      p3: '인절미, 흑임자, 말차처럼 익숙한 맛도 있고 우베, 구아바 파인애플, 코코넛 맛도 있습니다. 그날 진열된 맛은 카운터에서 확인하세요.',
    },
    bingsu: {
      title: '아사이볼, 빙수, 쉐이브 아이스 차이',
      p1: '아침 식사로는 아사이볼이 좋습니다. 주문이 가장 많은 Açaí Oahu($14.95부터)는 아사이 베이스에 바나나, 딸기, 블루베리, 코코넛을 올립니다. 그래놀라를 원하면 Açaí Paradise($14.95부터)를 고르세요. 초코 조각도 들어갑니다. Açaí Colada($14.95부터)는 파인애플 베이스입니다.',
      p2: '바다에서 놀고 난 뒤라면 하와이안 빙수를 권합니다. Waikiki Rainbow($12.95)는 딸기, 망고, 코코넛, 프로즌 요거트가 올라가고 저희 빙수 중 가장 많이 나갑니다. 새콤한 맛을 원하면 패션프루트, 딸기, 프로즌 요거트, 팝핑보바가 든 Paradise Lilikoi($12.95)가 있습니다.',
      p3: '한국에서 먹던 빙수를 찾는다면 우유 얼음 빙수가 $15.95입니다. 팥, 딸기, 파인애플, 망고, 우베, 코나 커피, 녹차 맛이 있습니다. 하와이식 쉐이브 아이스는 보통 물 얼음에 시럽을 뿌리지만, 우유 빙수는 얼린 우유를 갈아 얼음 자체에 우유 맛이 납니다.',
    },
    recommended: {
      title: '와이키키 카페 지도: 서쪽에서 동쪽으로',
      subtitle: '번호는 순위가 아니라 서쪽부터 걷는 순서입니다. 주소를 Google Maps에 넣으면 바로 찾을 수 있습니다.',
      moreLink: '포케, 플레이트 런치 등 식사 메뉴는 와이키키 필수 음식 10가지에서 보기',
      shops: [
        {
          rank: 1,
          name: 'Kona Coffee Donut? (코나커피도넛)',
          address: '2142 Kalākaua Ave',
          description: '호놀룰루 커피, 모찌 도넛, 말라사다, 아사이볼, 빙수, 한국식 핫도그를 한 카운터에서 주문할 수 있습니다. 와이키키 비치에서 걸어서 약 5분입니다.',
          hours: '매일 오전 7시 ~ 오후 9시',
          mustTry: ['호놀룰루 커피', '라떼', '크림 말라사다', 'Açaí Oahu', 'Waikiki Rainbow'],
          highlight: true,
        },
        {
          rank: 2,
          name: 'Island Vintage Coffee',
          address: '2301 Kalākaua Ave #C215',
          description: '로열 하와이안 센터 2층, 로열 그로브 위에 있습니다. 쇼핑하다 들르기 좋은 위치이고, 공식 사이트에서 코나 커피 원두도 팝니다.',
          hours: '영업시간은 공식 사이트에서 확인',
          mustTry: ['코나 커피'],
          highlight: false,
        },
        {
          rank: 3,
          name: 'Kai Coffee Hawaii',
          address: '2490 Kalākaua Ave #131',
          description: '알로힐라니 리조트의 거리 쪽 카페입니다. 와이키키 해변이 보이는 야외 좌석이 있어, 바다를 보며 커피를 마시고 싶을 때 맞습니다.',
          hours: '영업시간은 공식 사이트에서 확인',
          mustTry: ['해변이 보이는 야외 좌석'],
          highlight: false,
        },
        {
          rank: 4,
          name: 'Leonard\'s Bakery',
          address: '933 Kapahulu Ave',
          description: '1952년에 문을 연 빵집입니다. 말라사다와 포르투갈식 단빵 파오 도세(pão doce)를 팝니다. 칼라카우아 거리가 아니라 카파훌루 거리에 있으니 지도로 거리를 먼저 확인하세요.',
          hours: '영업시간은 공식 사이트에서 확인',
          mustTry: ['말라사다'],
          highlight: false,
        },
      ],
    },
    pricing: {
      title: '가격표, 세금, 팁',
      subtitle: 'Kona Coffee Donut? 매장 가격입니다. 2026년 12월 31일 기준, 미국 달러, 세금 별도.',
      categories: [
        {
          name: '커피와 음료',
          items: [
            { item: '호놀룰루 커피 (핫)', price: '$5.00 / $7.00', krw: 'House Coffee / Kona Coffee' },
            { item: '라떼', price: '$6.35부터', krw: '에스프레소와 우유' },
            { item: '코나 콜드브루', price: '$6.95부터', krw: '차갑게 마시는 커피' },
            { item: '말차 라떼', price: '$9.95', krw: '딸기 말차는 $11.95' },
          ],
        },
        {
          name: '도넛과 빙수',
          items: [
            { item: '말라사다 1개', price: '$3.95 / $4.95', krw: '클래식 / 크림' },
            { item: '모찌 도넛 1개', price: '$3.95', krw: '3개 $11.25' },
            { item: '하와이안 빙수', price: '$12.95', krw: '과일과 프로즌 요거트' },
            { item: '우유 빙수', price: '$15.95', krw: '팥, 망고, 딸기 등' },
          ],
        },
        {
          name: '간단한 식사',
          items: [
            { item: '아사이볼', price: '$14.95부터', krw: 'Oahu, Paradise, Colada' },
            { item: '한국식 핫도그', price: '$6.99~$9.99', krw: '기본, 모짜렐라, 라면, Hot Cheetos' },
            { item: '스팸 무스비', price: '$2.95', krw: '계란 스팸 $3.50' },
          ],
        },
      ],
      tipInfo: {
        title: '세금과 팁 계산',
        tips: [
          '세금: 호놀룰루에서 영수증에 붙일 수 있는 세금(GET)은 최대 4.712%입니다.',
          '계산 예: 라떼 $6.35 + 크림 말라사다 $4.95 = $11.30, 세금 4.712%를 더하면 약 $11.83입니다.',
          '카운터 주문: 팁은 선택입니다. 화면에서 "No Tip"이나 "Custom"을 골라도 됩니다.',
          '자리에서 주문받는 레스토랑: 세전 금액의 15~20%가 일반적입니다. 영수증에 "Service Charge"나 "Gratuity"가 이미 있는지 먼저 보세요.',
        ],
      },
    },
    practicalInfo: {
      title: '가기 전에 알아둘 것',
      items: [
        { icon: 'clock', title: '몇 시에 갈까', desc: '바다에 가기 전 커피와 아사이볼은 오전 7시에서 9시 사이, 빙수는 더운 오후 3시쯤이 좋습니다. 저녁 디저트는 8시 30분까지 오시면 9시 마감 전에 여유 있게 드실 수 있습니다.' },
        { icon: 'map', title: '찾아오는 길', desc: 'Google Maps에 "2142 Kalakaua Ave"를 입력하세요. 와이키키 비치에서 걸어서 약 5분입니다. 전화는 (808) 260-1835입니다.' },
        { icon: 'dollar', title: '둘이서 얼마', desc: '라떼 2잔($12.70)과 크림 말라사다 2개($9.90)면 세전 $22.60입니다. 라떼 2잔과 Waikiki Rainbow 1개를 나눠 먹으면 세전 $25.65입니다.' },
        { icon: 'star', title: '알레르기가 있다면', desc: '주문 전에 "I have a nut allergy."(견과류 알레르기가 있어요)처럼 말하고 재료를 확인하세요. 알레르기가 있는 분께 안전하다고 약속드릴 수 있는 메뉴는 없습니다.' },
      ],
    },
    faq: {
      title: '자주 묻는 질문',
      items: [
        {
          q: '와이키키 커피 맛집은 어디인가요?',
          a: '커피와 말라사다를 같이 먹으려면 칼라카우아 거리 2142번지의 Kona Coffee Donut?가 있습니다. 라떼 $6.35부터, 코나 커피 $7.00입니다. 코나 블렌드가 아닌 호놀룰루 커피만을 사용하므로 진짜 코나 커피의 맛을 경험하실 수 있습니다. 로열 하와이안 센터 안이라면 Island Vintage Coffee, 해변이 보이는 야외 좌석을 원하면 Kai Coffee Hawaii가 있습니다.',
        },
        {
          q: '와이키키 해변에서 가까운 카페는요?',
          a: 'Kona Coffee Donut?는 와이키키 비치에서 걸어서 약 5분입니다. 콜드브루($6.95부터)나 라떼($6.35부터)를 포장해 해변으로 가져가기 좋습니다. 앉아서 바다를 보고 싶다면 해변이 보이는 야외 좌석이 있는 Kai Coffee Hawaii(2490 Kalākaua Ave)를 확인해 보세요.',
        },
        {
          q: '아침 일찍 여는 와이키키 커피숍이 있나요?',
          a: '네. 저희는 주말을 포함해 매일 오전 7시에 열고 오후 9시에 닫습니다.',
        },
        {
          q: '하와이 말라사다 맛집은 어디인가요?',
          a: '와이키키 비치에서 걸어갈 곳을 찾는다면 Kona Coffee Donut?에서 클래식 $3.95, 크림 $4.95에 1개씩 살 수 있습니다. 카파훌루 거리에는 1952년에 문을 연 말라사다 빵집 Leonard\'s Bakery가 있습니다.',
        },
        {
          q: '말라사다와 일반 도넛의 차이는 뭔가요?',
          a: '말라사다는 가운데 구멍이 없고 글레이즈 대신 설탕을 묻힙니다. 달걀과 이스트가 들어간 반죽이라 폭신합니다.',
        },
        {
          q: '와이키키 카페 가격대는 어느 정도인가요?',
          a: '저희 매장은 커피 $4.75~$10.95, 말라사다 1개 $3.95~$4.95, 아사이볼 $14.95부터, 빙수 $12.95~$15.95입니다. 큰 사이즈는 더 비싸고 세금은 별도입니다. 한국 카페 가격과 비교하면 다소 비싸지만, 하와이 물가와 호놀룰루 커피 사용을 감안하면 합리적인 가격대입니다.',
        },
        {
          q: '카페에서도 팁을 줘야 하나요?',
          a: '카운터에서 주문하고 직접 받아 가는 카페에서는 선택입니다. 화면에 팁 비율 버튼이 나와도 "No Tip"이나 원하는 금액을 고를 수 있습니다.',
        },
        {
          q: '와이키키에서 빙수나 쉐이브 아이스를 먹을 수 있나요?',
          a: '네. 과일과 프로즌 요거트를 올린 하와이안 빙수가 $12.95, 우유 빙수가 $15.95입니다. 처음이라면 주문이 가장 많은 Waikiki Rainbow를 권합니다.',
        },
        {
          q: '와이키키 맛집 지도는 어떻게 만들면 좋을까요?',
          a: 'Google Maps에서 가고 싶은 곳을 찾아 "저장"을 누르면 나만의 지도가 됩니다. 이 글에서는 2142, 2301, 2490 Kalākaua Ave와 933 Kapahulu Ave 네 곳을 저장하세요. 칼라카우아 거리의 세 곳은 서쪽부터 차례로 걸어갈 수 있습니다.',
        },
        {
          q: '하와이 코나 커피 원두를 한국으로 가져갈 수 있나요?',
          a: '여행자 휴대품 면세 한도는 1인당 미화 800달러이고, 그중 농축수산물은 품목당 5kg, 총 40kg, 해외 취득가격 합계 10만원 이내입니다. 관세청 여행자 안내에는 커피 원두가 따로 적혀 있지 않으니, 농산물 한도가 적용되는지는 관세청에, 검역 대상인지는 귀국 전에 농림축산검역본부에 확인하세요. 저희 매장에서도 호놀룰루 커피 패키지를 판매하고 있어 선물용으로도 좋습니다.',
        },
      ],
    },
    cta: {
      title: '와이키키에서 오전 7시부터 커피와 말라사다',
      text: '처음이라면 라떼($6.35부터)와 크림 말라사다($4.95)를 주문해 보세요. 호놀룰루 커피 한 잔도 매일 오후 9시까지 주문할 수 있습니다.',
      address: '2142 Kalākaua Ave, Honolulu, HI 96815',
      button: '길찾기 (Google Maps)',
      menuButton: '메뉴 보기',
    },
  },
  en: {
    hero: {
      badge: 'Updated December 2026',
      title: 'Waikiki Cafe Guide for Korean Visitors: What to Order',
      subtitle: 'Lattes, Kona coffee, malasadas, açaí and shave ice: what each one is, what it costs and how to order it.',
    },
    tableOfContents: {
      title: 'Contents',
      items: [
        'How to order at a Waikiki cafe',
        'Latte or Kona coffee',
        'Malasadas',
        'Mochi donuts',
        'Açaí bowls, bingsu and shave ice',
        'Waikiki cafe map',
        'Prices, tax and tips',
        'Before you go',
        'FAQ',
      ],
    },
    intro: {
      title: 'How to order at a Waikiki cafe',
      p1: 'For coffee and a malasada in one stop in Waikiki, go to Kona Coffee Donut? at 2142 Kalākaua Ave. A latte is from $6.35, Kona coffee is $7.00 and a malasada is from $3.95. We are about a 5-minute walk from Waikīkī Beach and open 7 AM to 9 PM every day.',
      p2: 'You order at the counter. Say how many and the name on the menu: "One latte and one custard malasada, please." If you are asked "For here or to go?", answer "For here" to eat in the cafe or "To go" to take it with you.',
      p3: 'Menu prices do not include tax. It is added when you pay, and the card screen may ask about a tip. At a counter, the tip is optional.',
      highlights: [
        { icon: 'coffee', label: 'Latte from $6.35', desc: 'Our most ordered coffee' },
        { icon: 'donut', label: 'Cream malasada $4.95', desc: 'Our most ordered malasada, price for one' },
        { icon: 'sparkle', label: 'Açaí bowl from $14.95', desc: 'Açaí Oahu is ordered most' },
        { icon: 'ice', label: 'Waikiki Rainbow $12.95', desc: 'Our most ordered shaved ice' },
      ],
    },
    konaCoffee: {
      title: 'Latte or Kona coffee?',
      p1: 'Choose a latte if you like milk, or Kona coffee if you want to taste the bean. Our most ordered coffees are the latte, Kona coffee and Kona cold brew, in that order. An Americano is $5.35, House Coffee is $5.00 and an ube latte is $7.95.',
      p2: 'Kona coffee grows on the slopes of Hualālai and Mauna Loa in the Kona districts of Hawaiʻi Island. Try the first few sips black and add milk after. On a hot day, cold brew is the easy one to carry to the beach.',
      p3: 'A "Kona Blend" is mixed with beans from other places. State law lets a blend use the Kona name with as little as 10% Kona-grown coffee. That minimum rises to 51% on July 1, 2027. For the real experience, always look for "Honolulu Coffee." At Kona Coffee Donut, we use only Honolulu Coffee beans.',
      tip: 'Beans to take home: a 7 oz bag of 100% Kona is $44.95. The 7 oz Lokahi bag is $18.95.',
      stats: [
        { label: 'Latte', value: 'from $6.35' },
        { label: 'Kona Coffee', value: '$7.00' },
        { label: 'Kona Cold Brew', value: 'from $6.95' },
        { label: 'Kona Pour Over', value: 'from $10.95' },
      ],
    },
    malasada: {
      title: 'Malasadas: start with custard',
      p1: 'A malasada is a round Portuguese donut with no hole, fried and coated in sugar. Workers from Madeira and the Azores brought it to Hawaiʻi. The dough is made with flour, eggs, milk and yeast.',
      p2: 'We sell two kinds. Classic is plain dough in Original, Cinnamon or Ube: $3.95 for one, $11.25 for three. Cream is filled with Custard, Ube Cream, Nutella, Macadamia Nut, Coconut or Red Bean: $4.95 for one, $14.25 for three.',
      p3: 'Pick Custard if you like a filling. Pick Original if you like kkwabaegi, the sugared Korean twist. A malasada ice cream sandwich is $8.95.',
    },
    mochiDonut: {
      title: 'Mochi donuts: easy to share',
      p1: 'A mochi donut is a chewy ring of small connected balls. You can pull them apart and share.',
      p2: 'One is $3.95, three are $11.25, six are $22.50 and twelve are $45.00.',
      p3: 'Flavors include injeolmi, black sesame and matcha, which Korean visitors will know, and ube, guava pineapple and coconut. Ask at the counter what is in the case that day.',
    },
    bingsu: {
      title: 'Açaí bowls, bingsu and shave ice',
      p1: 'For breakfast, get an açaí bowl. Our most ordered is Açaí Oahu (from $14.95): açaí base, banana, strawberry, blueberry and coconut. If you want granola, choose Açaí Paradise (from $14.95), which also has chocolate bits. Açaí Colada (from $14.95) has a pineapple base.',
      p2: 'After the beach, try a Hawaiian bingsu. Waikiki Rainbow ($12.95) has strawberry, mango, coconut and frozen yogurt, and it is our most ordered shaved ice. Paradise Lilikoi ($12.95) is the passion fruit one, with strawberry, frozen yogurt and popping boba.',
      p3: 'For bingsu like the ones in Korea, milk bingsu is $15.95 in azuki bean, strawberry, pineapple, mango, ube, Kona coffee or green tea. Hawaiian shave ice is usually water ice with syrup. Milk bingsu is shaved frozen milk, so the ice itself tastes of milk.',
    },
    recommended: {
      title: 'Waikiki cafe map, west to east',
      subtitle: 'The numbers are walking order from the west, not a ranking. Put the address into Google Maps.',
      moreLink: 'For poke, plate lunch and other meals, see 10 must-try foods in Waikiki',
      shops: [
        {
          rank: 1,
          name: 'Kona Coffee Donut?',
          address: '2142 Kalākaua Ave',
          description: 'Honolulu Coffee, mochi donuts, malasadas, açaí bowls, bingsu and Korean corn dogs, all ordered at one counter. About a 5-minute walk from Waikīkī Beach.',
          hours: 'Daily 7 AM to 9 PM',
          mustTry: ['Honolulu Coffee', 'Latte', 'Cream malasada', 'Açaí Oahu', 'Waikiki Rainbow'],
          highlight: true,
        },
        {
          rank: 2,
          name: 'Island Vintage Coffee',
          address: '2301 Kalākaua Ave #C215',
          description: 'On the second floor of Royal Hawaiian Center, above the Royal Grove. Handy when you are shopping. Its website also sells Kona coffee beans.',
          hours: 'See its website for hours',
          mustTry: ['Kona coffee'],
          highlight: false,
        },
        {
          rank: 3,
          name: 'Kai Coffee Hawaii',
          address: '2490 Kalākaua Ave #131',
          description: 'A street-front cafe at the ʻAlohilani Resort. It has outdoor seats with a view of Waikīkī Beach, so go here if you want to look at the sea with your coffee.',
          hours: 'See its website for hours',
          mustTry: ['Outdoor seats with a beach view'],
          highlight: false,
        },
        {
          rank: 4,
          name: 'Leonard\'s Bakery',
          address: '933 Kapahulu Ave',
          description: 'A bakery founded in 1952 that sells malasadas and pão doce, a Portuguese sweet bread. It is on Kapahulu Avenue, not Kalākaua, so check the distance on a map first.',
          hours: 'See its website for hours',
          mustTry: ['Malasada'],
          highlight: false,
        },
      ],
    },
    pricing: {
      title: 'Prices, tax and tips',
      subtitle: 'Prices at Kona Coffee Donut? on December 31, 2026, in US dollars, before tax.',
      categories: [
        {
          name: 'Coffee and drinks',
          items: [
            { item: 'Honolulu Coffee (Hot)', price: '$5.00 / $7.00', krw: 'House Coffee / Kona Coffee' },
            { item: 'Latte', price: 'from $6.35', krw: 'Espresso and milk' },
            { item: 'Kona Cold Brew', price: 'from $6.95', krw: 'Served cold' },
            { item: 'Matcha latte', price: '$9.95', krw: 'Strawberry matcha is $11.95' },
          ],
        },
        {
          name: 'Donuts and bingsu',
          items: [
            { item: 'Malasada, one', price: '$3.95 / $4.95', krw: 'Classic / cream' },
            { item: 'Mochi donut, one', price: '$3.95', krw: 'Three for $11.25' },
            { item: 'Hawaiian bingsu', price: '$12.95', krw: 'Fruit and frozen yogurt' },
            { item: 'Milk bingsu', price: '$15.95', krw: 'Azuki, mango, strawberry and more' },
          ],
        },
        {
          name: 'Light meals',
          items: [
            { item: 'Açaí bowl', price: 'from $14.95', krw: 'Oahu, Paradise, Colada' },
            { item: 'Korean corn dog', price: '$6.99 to $9.99', krw: 'Original, mozzarella, ramen, Hot Cheetos' },
            { item: 'Spam musubi', price: '$2.95', krw: 'Egg Spam is $3.50' },
          ],
        },
      ],
      tipInfo: {
        title: 'How tax and tips work',
        tips: [
          'Tax: the most a Honolulu business can add to your receipt for general excise tax (GET) is 4.712%.',
          'Example: a latte at $6.35 plus a cream malasada at $4.95 is $11.30. With 4.712% tax it is about $11.83.',
          'Counter service: a tip is optional. You can choose "No Tip" or "Custom" on the screen.',
          'Table service: 15% to 20% of the pre-tax bill is usual. First check whether "Service Charge" or "Gratuity" is already on it.',
        ],
      },
    },
    practicalInfo: {
      title: 'Before you go',
      items: [
        { icon: 'clock', title: 'When to come', desc: 'Come between 7 and 9 AM for coffee and an açaí bowl before the beach, or around 3 PM for bingsu. For dessert, arrive by 8:30 PM so you have time before we close at 9.' },
        { icon: 'map', title: 'Finding us', desc: 'Type "2142 Kalakaua Ave" into Google Maps. It is about a 5-minute walk from Waikīkī Beach. Our phone number is (808) 260-1835.' },
        { icon: 'dollar', title: 'Budget for two', desc: 'Two lattes ($12.70) and two cream malasadas ($9.90) come to $22.60 before tax. Two lattes and one Waikiki Rainbow to share come to $25.65 before tax.' },
        { icon: 'star', title: 'If you have an allergy', desc: 'Tell the staff before you order, for example "I have a nut allergy," and ask about ingredients. We cannot promise that any item is safe for an allergy.' },
      ],
    },
    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          q: 'Where can I drink Kona coffee in Waikiki?',
          a: 'Kona Coffee Donut on Kalakaua Avenue in Waikiki serves 100% Honolulu Coffee — not a Kona Blend, but pure Honolulu Coffee beans. Our Kona coffee is $7.00 and a latte is from $6.35. Island Vintage Coffee at Royal Hawaiian Center also sells Kona coffee.',
        },
        {
          q: 'Which cafe is close to Waikiki Beach?',
          a: 'Kona Coffee Donut? is about a 5-minute walk from the beach, so you can take a cold brew (from $6.95) with you. To sit and look at the sea, check Kai Coffee Hawaii at 2490 Kalākaua Ave, which has outdoor seats with a beach view.',
        },
        {
          q: 'Is there a coffee shop open early in Waikiki?',
          a: 'Yes. We open at 7 AM every day, weekends included, and close at 9 PM.',
        },
        {
          q: 'Where can I get malasadas?',
          a: 'Within a short walk of Waikīkī Beach, we sell them one at a time: classic $3.95, cream $4.95. Leonard\'s Bakery on Kapahulu Avenue, founded in 1952, also sells them.',
        },
        {
          q: 'What is the difference between a malasada and a regular donut?',
          a: 'A malasada has no hole, and it is coated in sugar instead of glaze. The dough has eggs and yeast, so it is soft.',
        },
        {
          q: 'How much does a Waikiki cafe cost?',
          a: 'At our cafe, coffee is $4.75 to $10.95, a malasada $3.95 to $4.95, an açaí bowl from $14.95 and bingsu $12.95 to $15.95. Larger sizes cost more, and tax is extra. A bit pricier than Korean cafes, but reasonable for Hawaii and Honolulu Coffee beans.',
        },
        {
          q: 'Do I need to tip at a cafe?',
          a: 'At a cafe where you order and pick up at the counter, it is optional. If the screen suggests tip percentages, you can still choose "No Tip" or your own amount.',
        },
        {
          q: 'Is there bingsu or shave ice in Waikiki?',
          a: 'Yes. Our Hawaiian bingsu with fruit and frozen yogurt is $12.95 and milk bingsu is $15.95. For a first one, try Waikiki Rainbow, the one ordered most.',
        },
        {
          q: 'Can I bring Kona coffee beans back to Korea?',
          a: 'The duty-free limit for travelers entering Korea is US$800 per person. Within that, farm products are limited to 5 kg per item, 40 kg in total and 100,000 won in total value. The Korea Customs Service page for travelers does not mention coffee beans, so before you fly home ask customs whether the farm limit applies and the Animal and Plant Quarantine Agency whether they need inspection. We sell Honolulu Coffee bean packages — great as souvenirs.',
        },
      ],
    },
    cta: {
      title: 'Coffee and malasadas in Waikiki from 7 AM',
      text: 'A cup of Honolulu Coffee, or for a first visit a latte (from $6.35) with a cream malasada ($4.95). Open until 9 PM every day.',
      address: '2142 Kalākaua Ave, Honolulu, HI 96815',
      button: 'Get Directions (Google Maps)',
      menuButton: 'View Menu',
    },
  },
  ja: {
    hero: {
      badge: '2026年12月更新',
      title: 'ワイキキのカフェ案内：メニュー、値段、注文のしかた',
      subtitle: 'ラテ、コナコーヒー、マラサダ、アサイーボウル、かき氷。何をいくらで、どう頼むかをまとめました。',
    },
    tableOfContents: {
      title: '目次',
      items: [
        'ワイキキのカフェでの注文のしかた',
        'ラテとコナコーヒー',
        'マラサダ',
        'もちドーナツ',
        'アサイーボウル、ピンス、シェイブアイス',
        'ワイキキのカフェ地図',
        '値段、税金、チップ',
        '行く前に知っておきたいこと',
        'よくある質問',
      ],
    },
    intro: {
      title: 'ワイキキのカフェでの注文のしかた',
      p1: 'ワイキキでコーヒーとマラサダを一度に楽しむなら、カラカウア通り2142番地のKona Coffee Donut?へどうぞ。ラテは$6.35から、コナコーヒーは$7.00、マラサダは1個$3.95からです。ワイキキビーチから歩いて約5分、毎日7時から21時まで営業しています。',
      p2: '注文はカウンターで。個数とメニュー名を伝えれば大丈夫です。"One latte and one custard malasada, please."（ラテ1つとカスタードのマラサダ1つをください）。"For here or to go?" と聞かれたら、店内なら "For here"、持ち帰りなら "To go" と答えます。',
      p3: 'メニューの値段は税別です。会計のときに税金が加わり、カード端末にチップの選択画面が出ることがあります。カウンターで注文する店では、チップは任意です。',
      highlights: [
        { icon: 'coffee', label: 'ラテ $6.35〜', desc: '当店のコーヒーで一番注文が多い' },
        { icon: 'donut', label: 'クリームマラサダ $4.95', desc: 'マラサダで一番注文が多い（1個）' },
        { icon: 'sparkle', label: 'アサイーボウル $14.95〜', desc: '一番注文が多いのはAçaí Oahu' },
        { icon: 'ice', label: 'Waikiki Rainbow $12.95', desc: 'かき氷で一番注文が多い' },
      ],
    },
    konaCoffee: {
      title: 'ラテとコナコーヒー、どちらを頼む？',
      p1: 'ミルク入りが好きならラテ、豆の味を知りたいならコナコーヒーです。当店のコーヒーはラテ、コナコーヒー、コナコールドブリューの順によく注文されています。アメリカーノは$5.35、House Coffeeは$5.00、ウベラテは$7.95です。',
      p2: 'コナコーヒーは、ハワイ島コナ地区のフアラライ山とマウナロア山の斜面で育つコーヒーです。最初の数口はブラックで、ミルクはあとから足してみてください。暑い日にビーチへ持っていくならコールドブリューが便利です。',
      p3: '「コナブレンド」は、ほかの産地の豆を混ぜたコーヒーです。州の法律では、コナの名前を使うには今はコナ産の豆が10%以上、2027年7月1日からは51%以上必要です。本物を味わうなら「Honolulu Coffee」表記を確認してください。',
      tip: 'お土産用の豆は、100%コナの7オンス（約200g）入りが$44.95、同じ量のLokahiが$18.95です。',
      stats: [
        { label: 'ラテ', value: '$6.35〜' },
        { label: 'コナコーヒー', value: '$7.00' },
        { label: 'コナコールドブリュー', value: '$6.95〜' },
        { label: 'コナプアオーバー', value: '$10.95〜' },
      ],
    },
    malasada: {
      title: 'マラサダ、最初の1個はカスタード',
      p1: 'マラサダは、穴のない丸い生地を揚げて砂糖をまぶした、ポルトガル生まれのドーナツです。マデイラ島とアゾレス諸島からの移民がハワイに伝えました。生地には小麦粉、卵、牛乳、イーストを使います。',
      p2: '当店には2種類あります。クラシックは生地だけで、Original、Cinnamon、Ube。1個$3.95、3個$11.25です。クリームは中身入りで、Custard、Ube Cream、Nutella、Macadamia Nut、Coconut、Red Bean（小豆）。1個$4.95、3個$14.25です。',
      p3: '中身入りが好きならCustard、揚げパンが好きならOriginalをどうぞ。アイスをはさんだマラサダアイスクリームサンドは$8.95です。',
    },
    mochiDonut: {
      title: 'もちドーナツ、分けやすい一品',
      p1: 'もちドーナツは、小さな丸い生地が輪につながった、もちもちのドーナツです。1つずつちぎって分けられます。',
      p2: '1個$3.95、3個$11.25、6個$22.50、12個$45.00です。',
      p3: '抹茶、黒ごま、ゆずなどなじみのある味のほか、ウベ、グアバパイナップル、ココナッツもあります。その日に並んでいる味はカウンターでご確認ください。',
    },
    bingsu: {
      title: 'アサイーボウル、ピンス、シェイブアイスの違い',
      p1: '朝食にはアサイーボウルが合います。一番注文が多いAçaí Oahu（$14.95〜）は、アサイーベースにバナナ、いちご、ブルーベリー、ココナッツ。グラノーラが欲しければ、チョコチップも入ったAçaí Paradise（$14.95〜）を。Açaí Colada（$14.95〜）はパイナップルベースです。',
      p2: '海のあとにはハワイアンピンスを。Waikiki Rainbow（$12.95）は、いちご、マンゴー、ココナッツ、フローズンヨーグルト入りで、当店のかき氷で一番注文が多い一品です。Paradise Lilikoi（$12.95）には、パッションフルーツ、いちご、フローズンヨーグルト、ポッピングボバが入ります。',
      p3: 'ピンスは韓国のかき氷です。ミルクピンスは$15.95で、小豆、いちご、パイナップル、マンゴー、ウベ、コナコーヒー、抹茶の7種類。ハワイのシェイブアイスは水の氷にシロップをかけるのが一般的ですが、ミルクピンスは凍らせたミルクを削るので、氷そのものにミルクの味があります。',
    },
    recommended: {
      title: 'ワイキキのカフェ地図：西から東へ',
      subtitle: '番号は順位ではなく、西から歩く順番です。住所をGoogleマップに入れれば見つかります。',
      moreLink: 'ポケやプレートランチなどの食事は「ワイキキで食べたい10品」へ',
      shops: [
        {
          rank: 1, name: 'Kona Coffee Donut?', address: '2142 Kalākaua Ave',
          description: 'ホノルルコーヒー、もちドーナツ、マラサダ、アサイーボウル、ピンス、韓国式コーンドッグを1つのカウンターで注文できます。ワイキキビーチから歩いて約5分です。',
          hours: '毎日 7:00〜21:00', mustTry: ['ホノルルコーヒー', 'ラテ', 'クリームマラサダ', 'Açaí Oahu', 'Waikiki Rainbow'], highlight: true,
        },
        {
          rank: 2, name: 'Island Vintage Coffee', address: '2301 Kalākaua Ave #C215',
          description: 'ロイヤル・ハワイアン・センター2階、ロイヤルグローブの上にあります。買い物の途中に寄りやすい場所です。公式サイトではコナコーヒーの豆も販売しています。',
          hours: '営業時間は公式サイトで確認', mustTry: ['コナコーヒー'], highlight: false,
        },
        {
          rank: 3, name: 'Kai Coffee Hawaii', address: '2490 Kalākaua Ave #131',
          description: 'アロヒラニ・リゾートの通り沿いにあるカフェです。ワイキキビーチが見える屋外席があり、海を眺めながらコーヒーを飲みたいときに向いています。',
          hours: '営業時間は公式サイトで確認', mustTry: ['ビーチが見える屋外席'], highlight: false,
        },
        {
          rank: 4, name: 'Leonard\'s Bakery', address: '933 Kapahulu Ave',
          description: '1952年創業のベーカリーです。マラサダのほか、ポルトガルの甘いパン、パオドセもあります。カラカウア通りではなくカパフル通りなので、先に地図で距離を確認してください。',
          hours: '営業時間は公式サイトで確認', mustTry: ['マラサダ'], highlight: false,
        },
      ],
    },
    pricing: {
      title: '値段、税金、チップ',
      subtitle: 'Kona Coffee Donut?の店頭価格です。2026年12月31日時点、米ドル、税別。',
      categories: [
        { name: 'コーヒー・ドリンク', items: [
          { item: 'ホノルルコーヒー', price: '$5.00 / $7.00', krw: 'House Coffee / Kona Coffee' },
          { item: 'ラテ', price: '$6.35〜', krw: 'エスプレッソとミルク' },
          { item: 'コナコールドブリュー', price: '$6.95〜', krw: '冷たいコーヒー' },
          { item: '抹茶ラテ', price: '$9.95', krw: 'いちご抹茶は$11.95' },
        ]},
        { name: 'ドーナツ・ピンス', items: [
          { item: 'マラサダ 1個', price: '$3.95 / $4.95', krw: 'クラシック / クリーム' },
          { item: 'もちドーナツ 1個', price: '$3.95', krw: '3個 $11.25' },
          { item: 'ハワイアンピンス', price: '$12.95', krw: 'フルーツとフローズンヨーグルト' },
          { item: 'ミルクピンス', price: '$15.95', krw: '小豆、マンゴー、いちごなど' },
        ]},
        { name: '軽い食事', items: [
          { item: 'アサイーボウル', price: '$14.95〜', krw: 'Oahu、Paradise、Colada' },
          { item: '韓国式コーンドッグ', price: '$6.99〜$9.99', krw: 'プレーン、モッツァレラ、ラーメン、Hot Cheetos' },
          { item: 'スパムむすび', price: '$2.95', krw: 'たまごスパムは$3.50' },
        ]},
      ],
      tipInfo: {
        title: '税金とチップの計算',
        tips: [
          '税金：ホノルルの店がレシートに加算できる税（GET）は最大4.712%です。',
          '計算例：ラテ$6.35とクリームマラサダ$4.95で$11.30。4.712%の税を足すと約$11.83です。',
          'カウンター注文：チップは任意です。画面で "No Tip" や "Custom" を選んでも構いません。',
          '席で注文を取るレストラン：税抜き金額の15〜20%が一般的です。先に "Service Charge" や "Gratuity" が含まれていないか確認してください。',
        ],
      },
    },
    practicalInfo: {
      title: '行く前に知っておきたいこと',
      items: [
        { icon: 'clock', title: '何時に行く？', desc: '海の前にコーヒーとアサイーボウルなら7時から9時、ピンスなら暑い15時ごろがおすすめです。夜のデザートは20時30分までに来ると、21時の閉店前にゆっくり食べられます。' },
        { icon: 'map', title: '行き方', desc: 'Googleマップに「2142 Kalakaua Ave」と入力してください。ワイキキビーチから歩いて約5分です。電話は (808) 260-1835 です。' },
        { icon: 'dollar', title: '2人の予算', desc: 'ラテ2杯（$12.70）とクリームマラサダ2個（$9.90）で税別$22.60。ラテ2杯とWaikiki Rainbow 1つを分けると税別$25.65です。' },
        { icon: 'star', title: 'アレルギーがある方', desc: '注文の前に "I have a nut allergy."（ナッツアレルギーがあります）のように伝え、原材料を確認してください。アレルギーのある方に安全だとお約束できるメニューはありません。' },
      ],
    },
    faq: {
      title: 'よくある質問',
      items: [
        { q: 'ワイキキでコナコーヒーはどこで飲めますか？', a: 'カラカウア通りのKona Coffee Donutでホノルルコーヒーをお楽しみいただけます。コナコーヒーは$7.00、ラテは$6.35からです。ロイヤル・ハワイアン・センターのIsland Vintage Coffeeもコナコーヒーを扱っています。' },
        { q: 'ワイキキビーチに近いカフェは？', a: 'Kona Coffee Donut?はビーチから歩いて約5分です。コールドブリュー（$6.95〜）を持ってビーチへ行けます。座って海を眺めたいなら、ビーチが見える屋外席のあるKai Coffee Hawaii（2490 Kalākaua Ave）を確認してみてください。' },
        { q: '朝早く開くカフェはありますか？', a: '当店は土日も含めて毎日7時に開店し、21時に閉店します。' },
        { q: 'マラサダはどこで買えますか？', a: 'ワイキキビーチから歩ける当店では、クラシック$3.95、クリーム$4.95で1個から買えます。カパフル通りには、1952年創業でマラサダを売るLeonard\'s Bakeryがあります。' },
        { q: 'マラサダと普通のドーナツの違いは？', a: 'マラサダには穴がなく、グレーズの代わりに砂糖をまぶします。卵とイーストの入った生地なので、ふんわりしています。' },
        { q: 'ワイキキのカフェの予算は？', a: '当店ではコーヒー$4.75〜$10.95、マラサダ1個$3.95〜$4.95、アサイーボウル$14.95から、ピンス$12.95〜$15.95です。大きいサイズは値段が上がり、税金は別です。' },
        { q: 'カフェでもチップは必要ですか？', a: 'カウンターで注文して受け取るカフェでは任意です。画面にチップの割合を選ぶボタンが出ても、"No Tip" や好きな金額を選べます。' },
        { q: 'ワイキキでピンスやかき氷は食べられますか？', a: 'はい。フルーツとフローズンヨーグルトのハワイアンピンスが$12.95、ミルクピンスが$15.95です。初めてなら、一番注文の多いWaikiki Rainbowをどうぞ。' },
        { q: 'コナコーヒー豆は日本に持ち帰れますか？', a: '持ち込みの条件は、帰国前に日本の税関と植物防疫所の案内で確認してください。当店でもホノルルコーヒーパッケージを販売しています。' },
      ],
    },
    cta: {
      title: 'ワイキキで朝7時からコーヒーとマラサダ',
      text: 'ホノルルコーヒー、マラサダ、ピンスを毎日21時まで。初めてなら、ラテ（$6.35〜）とクリームマラサダ（$4.95）をどうぞ。',
      address: '2142 Kalākaua Ave, Honolulu, HI 96815',
      button: '道順を見る',
      menuButton: 'メニューを見る',
    },
  },
  zh: {
    hero: {
      badge: '2026年12月更新',
      title: '威基基咖啡馆指南：点什么、多少钱、怎么点',
      subtitle: '拿铁、科纳咖啡、马拉萨达、巴西莓碗和刨冰，价格和点单方法都在这里。',
    },
    tableOfContents: {
      title: '目录',
      items: [
        '在威基基咖啡馆怎么点单',
        '拿铁和科纳咖啡',
        '马拉萨达',
        '麻薯甜甜圈',
        '巴西莓碗、韩式刨冰和夏威夷刨冰',
        '威基基咖啡馆地图',
        '价格、税和小费',
        '出发前须知',
        '常见问题',
      ],
    },
    intro: {
      title: '在威基基咖啡馆怎么点单',
      p1: '想在威基基一次吃到咖啡和马拉萨达，可以来卡拉卡瓦大道2142号的 Kona Coffee Donut?。拿铁$6.35起，科纳咖啡$7.00，马拉萨达一个$3.95起。从威基基海滩步行约5分钟，每天7点至21点营业。',
      p2: '在柜台点单，说出数量和菜单上的名字就行："One latte and one custard malasada, please."（一杯拿铁，一个卡仕达马拉萨达。）店员问 "For here or to go?" 时，堂食回答 "For here"，外带回答 "To go"。',
      p3: '菜单价格不含税，结账时才加上。刷卡屏幕可能会让您选小费。在柜台点单的店，小费是自愿的。',
      highlights: [
        { icon: 'coffee', label: '拿铁 $6.35起', desc: '本店点得最多的咖啡' },
        { icon: 'donut', label: '夹心马拉萨达 $4.95', desc: '点得最多的马拉萨达，单个价格' },
        { icon: 'sparkle', label: '巴西莓碗 $14.95起', desc: '点得最多的是 Açaí Oahu' },
        { icon: 'ice', label: 'Waikiki Rainbow $12.95', desc: '本店点得最多的刨冰' },
      ],
    },
    konaCoffee: {
      title: '拿铁还是科纳咖啡？',
      p1: '喜欢加奶就点拿铁，想尝豆子本身的味道就点科纳咖啡。本店点得最多的咖啡依次是拿铁、科纳咖啡和科纳冷萃。美式$5.35，House Coffee $5.00，Ube 拿铁$7.95。',
      p2: '科纳咖啡长在夏威夷大岛科纳地区，胡阿拉莱山和冒纳罗亚山的山坡上。先喝几口黑咖啡，再决定要不要加奶。天热时想带去海滩，冷萃最方便。',
      p3: '"科纳混合（Kona Blend）"混有其他产地的豆子。按州法律，使用科纳名称的混合咖啡目前至少要含10%科纳产咖啡豆，2027年7月1日起提高到51%。请认准"Honolulu Coffee"标识。',
      tip: '想带咖啡豆回家：100%科纳7盎司（约200克）一袋$44.95，同样分量的 Lokahi 是$18.95。',
      stats: [
        { label: '拿铁', value: '$6.35起' },
        { label: '科纳咖啡', value: '$7.00' },
        { label: '科纳冷萃', value: '$6.95起' },
        { label: '科纳手冲', value: '$10.95起' },
      ],
    },
    malasada: {
      title: '马拉萨达：第一次先吃卡仕达',
      p1: '马拉萨达是没有洞的圆形葡萄牙甜甜圈，炸好后裹上砂糖。马德拉和亚速尔群岛的移民把它带到了夏威夷。面团用面粉、鸡蛋、牛奶和酵母做成。',
      p2: '本店有两种。经典款没有馅，有 Original、Cinnamon 和 Ube，1个$3.95，3个$11.25。夹心款有 Custard、Ube Cream、Nutella、Macadamia Nut、Coconut 和 Red Bean（红豆），1个$4.95，3个$14.25。',
      p3: '喜欢有馅的选 Custard，喜欢简单的糖面包选 Original。夹着冰淇淋的马拉萨达冰淇淋三明治是$8.95。',
    },
    mochiDonut: {
      title: '麻薯甜甜圈：方便分着吃',
      p1: '麻薯甜甜圈由一颗颗小圆球连成一圈，口感有嚼劲，可以掰开分着吃。',
      p2: '1个$3.95，3个$11.25，6个$22.50，12个$45.00。',
      p3: '有抹茶、黑芝麻、芋头等熟悉的口味，也有 Ube、番石榴菠萝和椰子。当天有哪些口味，请在柜台看一下。',
    },
    bingsu: {
      title: '巴西莓碗、韩式刨冰和夏威夷刨冰',
      p1: '早餐适合点巴西莓碗。点得最多的 Açaí Oahu（$14.95起）用巴西莓底，加香蕉、草莓、蓝莓和椰子。想要格兰诺拉麦片，就选 Açaí Paradise（$14.95起），里面还有巧克力碎。Açaí Colada（$14.95起）用的是菠萝底。',
      p2: '从海滩回来，可以点夏威夷风刨冰。Waikiki Rainbow（$12.95）有草莓、芒果、椰子和冻酸奶，是本店点得最多的刨冰。Paradise Lilikoi（$12.95）有百香果、草莓、冻酸奶和爆爆珠。',
      p3: '韩式牛奶刨冰$15.95，有红豆、草莓、菠萝、芒果、Ube、科纳咖啡和绿茶口味。夏威夷刨冰通常是水冰淋糖浆，牛奶刨冰刨的是冷冻牛奶，冰本身就有奶味。',
    },
    recommended: {
      title: '威基基咖啡馆地图：从西到东',
      subtitle: '编号是从西边走起的顺序，不是排名。把地址输入 Google Maps 就能找到。',
      moreLink: '想吃 Poke、夏威夷盘餐等正餐，请看威基基必吃10种美食',
      shops: [
        {
          rank: 1, name: 'Kona Coffee Donut?（科纳咖啡甜甜圈）', address: '2142 Kalākaua Ave',
          description: '檀香山咖啡、麻薯甜甜圈、马拉萨达、巴西莓碗、刨冰和韩式热狗，在同一个柜台就能点。从威基基海滩步行约5分钟。',
          hours: '每天 7:00–21:00', mustTry: ['檀香山咖啡', '拿铁', '夹心马拉萨达', 'Açaí Oahu', 'Waikiki Rainbow'], highlight: true,
        },
        {
          rank: 2, name: 'Island Vintage Coffee', address: '2301 Kalākaua Ave #C215',
          description: '在皇家夏威夷中心二楼，Royal Grove 上方，逛街时顺路。官网也出售科纳咖啡豆。',
          hours: '营业时间请看官网', mustTry: ['科纳咖啡'], highlight: false,
        },
        {
          rank: 3, name: 'Kai Coffee Hawaii', address: '2490 Kalākaua Ave #131',
          description: 'ʻAlohilani 度假酒店的临街咖啡馆，有能看到威基基海滩的户外座位。想边看海边喝咖啡，可以来这里。',
          hours: '营业时间请看官网', mustTry: ['能看到海滩的户外座位'], highlight: false,
        },
        {
          rank: 4, name: 'Leonard\'s Bakery', address: '933 Kapahulu Ave',
          description: '1952年开业的面包店，卖马拉萨达和葡萄牙甜面包 pão doce。它在 Kapahulu 大道，不在卡拉卡瓦大道，请先在地图上看好距离。',
          hours: '营业时间请看官网', mustTry: ['马拉萨达'], highlight: false,
        },
      ],
    },
    pricing: {
      title: '价格、税和小费',
      subtitle: 'Kona Coffee Donut? 店内价格，2026年12月31日，美元，不含税。',
      categories: [
        { name: '咖啡和饮品', items: [
          { item: '檀香山咖啡', price: '$5.00 / $7.00', krw: 'House Coffee / Kona Coffee' },
          { item: '拿铁', price: '$6.35起', krw: '浓缩咖啡和牛奶' },
          { item: '科纳冷萃', price: '$6.95起', krw: '冰着喝的咖啡' },
          { item: '抹茶拿铁', price: '$9.95', krw: '草莓抹茶$11.95' },
        ]},
        { name: '甜甜圈和刨冰', items: [
          { item: '马拉萨达 1个', price: '$3.95 / $4.95', krw: '经典 / 夹心' },
          { item: '麻薯甜甜圈 1个', price: '$3.95', krw: '3个$11.25' },
          { item: '夏威夷风刨冰', price: '$12.95', krw: '水果和冻酸奶' },
          { item: '牛奶刨冰', price: '$15.95', krw: '红豆、芒果、草莓等' },
        ]},
        { name: '简餐', items: [
          { item: '巴西莓碗', price: '$14.95起', krw: 'Oahu、Paradise、Colada' },
          { item: '韩式热狗', price: '$6.99–$9.99', krw: '原味、马苏里拉、拉面、Hot Cheetos' },
          { item: '午餐肉饭团', price: '$2.95', krw: '加鸡蛋的$3.50' },
        ]},
      ],
      tipInfo: {
        title: '税和小费怎么算',
        tips: [
          '税：檀香山的商家最多可在账单上加收4.712%的一般消费税（GET）。',
          '举例：拿铁$6.35加夹心马拉萨达$4.95，共$11.30，按4.712%加税后约$11.83。',
          '柜台点单：小费自愿，可以在屏幕上选 "No Tip" 或 "Custom"。',
          '有服务员点单的餐厅：通常付税前金额的15%至20%。先看账单上是否已有 "Service Charge" 或 "Gratuity"。',
        ],
      },
    },
    practicalInfo: {
      title: '出发前须知',
      items: [
        { icon: 'clock', title: '几点来合适', desc: '去海滩前喝咖啡、吃巴西莓碗，7点到9点来。想吃刨冰，下午三点左右正好。晚上吃甜品，最好20点30分前到，21点关门前可以慢慢吃完。' },
        { icon: 'map', title: '怎么找到我们', desc: '在 Google Maps 输入 "2142 Kalakaua Ave"。从威基基海滩步行约5分钟。电话 (808) 260-1835。' },
        { icon: 'dollar', title: '两个人多少钱', desc: '两杯拿铁（$12.70）加两个夹心马拉萨达（$9.90），税前$22.60。两杯拿铁加一份 Waikiki Rainbow 分着吃，税前$25.65。' },
        { icon: 'star', title: '如果有过敏', desc: '点单前告诉店员，例如 "I have a nut allergy."（我对坚果过敏），并询问原料。我们无法保证任何一款对过敏者是安全的。' },
      ],
    },
    faq: {
      title: '常见问题',
      items: [
        { q: '威基基哪里能喝到科纳咖啡？', a: '卡拉卡瓦大道的Kona Coffee Donut提供檀香山咖啡。科纳咖啡$7.00，拿铁$6.35起。皇家夏威夷中心的 Island Vintage Coffee 也有科纳咖啡。' },
        { q: '哪家咖啡馆离威基基海滩近？', a: 'Kona Coffee Donut? 离海滩步行约5分钟，可以带一杯冷萃（$6.95起）去海边。想坐着看海，可以看看 Kai Coffee Hawaii（2490 Kalākaua Ave），那里有能看到海滩的户外座位。' },
        { q: '威基基有早上开门早的咖啡馆吗？', a: '有。我们每天早上7点开门，周末也一样，21点关门。' },
        { q: '马拉萨达在哪里买？', a: '从威基基海滩可以步行到我们店，经典款$3.95，夹心款$4.95，一个也卖。Kapahulu 大道上1952年开业的 Leonard\'s Bakery 也卖马拉萨达。' },
        { q: '马拉萨达和普通甜甜圈有什么区别？', a: '马拉萨达没有洞，外面裹砂糖而不是糖霜。面团加了鸡蛋和酵母，口感松软。' },
        { q: '在威基基喝咖啡要花多少钱？', a: '本店咖啡$4.75至$10.95，马拉萨达一个$3.95至$4.95，巴西莓碗$14.95起，刨冰$12.95至$15.95。大杯、大份价格更高，税另计。' },
        { q: '咖啡馆也要给小费吗？', a: '在柜台点单、自己取餐的咖啡馆，小费自愿。屏幕上出现小费比例按钮时，也可以选 "No Tip" 或自己填金额。' },
        { q: '威基基有刨冰吗？', a: '有。加水果和冻酸奶的夏威夷风刨冰$12.95，韩式牛奶刨冰$15.95。第一次可以点本店点得最多的 Waikiki Rainbow。' },
        { q: '科纳咖啡豆能带回国吗？', a: '各地规定不同，请在回程前查看当地海关和检疫部门的说明。我们也出售檀香山咖啡包装，适合做伴手礼。' },
      ],
    },
    cta: {
      title: '威基基早上7点就有咖啡和马拉萨达',
      text: '一杯檀香山咖啡，或者第一次来就点拿铁（$6.35起）配夹心马拉萨达（$4.95）。每天营业到21点。',
      address: '2142 Kalākaua Ave, Honolulu, HI 96815',
      button: '获取路线',
      menuButton: '查看菜单',
    },
  },
};

// BlogPosting JSON-LD
const blogPostingSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: '와이키키 커피 맛집과 카페: 메뉴, 가격, 주문 방법',
  description: '와이키키 카페에서 라떼, 코나 커피, 말라사다, 아사이볼, 빙수를 주문하는 방법과 가격, 세금, 팁, 카페 위치를 정리했습니다.',
  image: 'https://www.konacoffeedonut.com/og-image.jpg',
  datePublished: '2026-04-14',
  dateModified: '2026-12-31',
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
      url: 'https://www.konacoffeedonut.com/og-image.jpg',
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://www.konacoffeedonut.com/ko/blog/waikiki-food-guide-korean',
  },
  inLanguage: 'ko',
  keywords: '와이키키 커피 맛집, 와이키키 카페, 와이키키 커피숍, 와이키키 해변 카페, 하와이 말라사다 맛집, 와이키키 맛집 지도',
};

// FAQPage JSON-LD
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: '와이키키 커피 맛집은 어디인가요?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '커피와 말라사다를 같이 먹으려면 칼라카우아 거리 2142번지의 Kona Coffee Donut?가 있습니다. 라떼 $6.35부터, 코나 커피 $7.00입니다. 코나 블렌드가 아닌 호놀룰루 커피만을 사용하므로 진짜 코나 커피의 맛을 경험하실 수 있습니다. 로열 하와이안 센터 안이라면 Island Vintage Coffee, 해변이 보이는 야외 좌석을 원하면 Kai Coffee Hawaii가 있습니다.',
      },
    },
    {
      '@type': 'Question',
      name: '와이키키 해변에서 가까운 카페는요?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kona Coffee Donut?는 와이키키 비치에서 걸어서 약 5분입니다. 콜드브루($6.95부터)나 라떼($6.35부터)를 포장해 해변으로 가져가기 좋습니다. 앉아서 바다를 보고 싶다면 해변이 보이는 야외 좌석이 있는 Kai Coffee Hawaii(2490 Kalākaua Ave)를 확인해 보세요.',
      },
    },
    {
      '@type': 'Question',
      name: '아침 일찍 여는 와이키키 커피숍이 있나요?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '네. 저희는 주말을 포함해 매일 오전 7시에 열고 오후 9시에 닫습니다.',
      },
    },
    {
      '@type': 'Question',
      name: '하와이 말라사다 맛집은 어디인가요?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '와이키키 비치에서 걸어갈 곳을 찾는다면 Kona Coffee Donut?에서 클래식 $3.95, 크림 $4.95에 1개씩 살 수 있습니다. 카파훌루 거리에는 1952년에 문을 연 말라사다 빵집 Leonard\'s Bakery가 있습니다.',
      },
    },
    {
      '@type': 'Question',
      name: '말라사다와 일반 도넛의 차이는 뭔가요?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '말라사다는 가운데 구멍이 없고 글레이즈 대신 설탕을 묻힙니다. 달걀과 이스트가 들어간 반죽이라 폭신합니다.',
      },
    },
    {
      '@type': 'Question',
      name: '와이키키 카페 가격대는 어느 정도인가요?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '저희 매장은 커피 $4.75~$10.95, 말라사다 1개 $3.95~$4.95, 아사이볼 $14.95부터, 빙수 $12.95~$15.95입니다. 큰 사이즈는 더 비싸고 세금은 별도입니다. 한국 카페 가격과 비교하면 다소 비싸지만, 하와이 물가와 호놀룰루 커피 사용을 감안하면 합리적인 가격대입니다.',
      },
    },
    {
      '@type': 'Question',
      name: '카페에서도 팁을 줘야 하나요?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '카운터에서 주문하고 직접 받아 가는 카페에서는 선택입니다. 화면에 팁 비율 버튼이 나와도 "No Tip"이나 원하는 금액을 고를 수 있습니다.',
      },
    },
    {
      '@type': 'Question',
      name: '와이키키에서 빙수나 쉐이브 아이스를 먹을 수 있나요?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '네. 과일과 프로즌 요거트를 올린 하와이안 빙수가 $12.95, 우유 빙수가 $15.95입니다. 처음이라면 주문이 가장 많은 Waikiki Rainbow를 권합니다.',
      },
    },
    {
      '@type': 'Question',
      name: '와이키키 맛집 지도는 어떻게 만들면 좋을까요?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Google Maps에서 가고 싶은 곳을 찾아 "저장"을 누르면 나만의 지도가 됩니다. 이 글에서는 2142, 2301, 2490 Kalākaua Ave와 933 Kapahulu Ave 네 곳을 저장하세요. 칼라카우아 거리의 세 곳은 서쪽부터 차례로 걸어갈 수 있습니다.',
      },
    },
    {
      '@type': 'Question',
      name: '하와이 코나 커피 원두를 한국으로 가져갈 수 있나요?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '여행자 휴대품 면세 한도는 1인당 미화 800달러이고, 그중 농축수산물은 품목당 5kg, 총 40kg, 해외 취득가격 합계 10만원 이내입니다. 관세청 여행자 안내에는 커피 원두가 따로 적혀 있지 않으니, 농산물 한도가 적용되는지는 관세청에, 검역 대상인지는 귀국 전에 농림축산검역본부에 확인하세요. 저희 매장에서도 호놀룰루 커피 패키지를 판매하고 있어 선물용으로도 좋습니다.',
      },
    },
  ],
};

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function WaikikiFoodGuideKoreanPage() {
  const params = useParams();
  const locale = (params?.locale as string) || 'ko';
  const t = content[locale as keyof typeof content] || content.ko;

  const getIcon = (type: string) => {
    switch (type) {
      case 'coffee': return <Coffee className="w-6 h-6" />;
      case 'donut': return <span className="text-2xl">🍩</span>;
      case 'sparkle': return <Sparkles className="w-6 h-6" />;
      case 'ice': return <span className="text-2xl">🍧</span>;
      case 'dollar': return <DollarSign className="w-5 h-5" />;
      case 'clock': return <Clock className="w-5 h-5" />;
      case 'map': return <MapPin className="w-5 h-5" />;
      case 'star': return <Star className="w-5 h-5" />;
      default: return null;
    }
  };

  return (
    <>
      <script
        id="blog-posting-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="min-h-screen bg-[#faf8f5] text-gray-100">
        <SubpageNav locale={locale} />

        {/* Hero Section */}
        <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0f07]/90 via-[#0a0a0a]/70 to-[#0a0a0a] z-10" />
          <div className="absolute inset-0">
            <Image
              src="/images/background/waikiki-sunrise.jpg"
              alt="와이키키 맛집 가이드 2026 - Waikiki Food Guide"
              fill
              className="object-cover opacity-60"
              priority
            />
          </div>
          <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
            <motion.span
              className="inline-block px-4 py-1.5 bg-amber-500/20 border border-amber-500/40 rounded-full text-amber-700 text-sm font-medium mb-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {t.hero.badge}
            </motion.span>
            <motion.h1
              className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent">
                {t.hero.title}
              </span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {t.hero.subtitle}
            </motion.p>
          </div>
        </section>

        {/* Table of Contents */}
        <section className="py-10 px-4">
          <div className="max-w-3xl mx-auto bg-[#ffffff] border border-gray-800 rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-amber-700 mb-4">{t.tableOfContents.title}</h2>
            <ol className="space-y-2">
              {t.tableOfContents.items.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-300 hover:text-amber-200 transition-colors">
                  <span className="text-amber-700/70 font-mono text-sm">{String(i + 1).padStart(2, '0')}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl md:text-3xl font-bold text-amber-100 mb-6">{t.intro.title}</h2>
              <p className="text-gray-300 leading-relaxed mb-4">{t.intro.p1}</p>
              <p className="text-gray-300 leading-relaxed mb-4">{t.intro.p2}</p>
              <p className="text-gray-300 leading-relaxed mb-8">{t.intro.p3}</p>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {t.intro.highlights.map((h, i) => (
                <motion.div
                  key={i}
                  className="bg-[#f9f6f2] border border-gray-800 rounded-xl p-4 text-center"
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="flex justify-center mb-2 text-amber-700">{getIcon(h.icon)}</div>
                  <h3 className="text-sm font-semibold text-amber-200 mb-1">{h.label}</h3>
                  <p className="text-xs text-gray-400">{h.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Kona Coffee Section */}
        <section className="py-12 px-4 bg-[#0f0f0f]">
          <div className="max-w-3xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-6">
                <Coffee className="w-7 h-7 text-amber-700" />
                <h2 className="text-2xl md:text-3xl font-bold text-amber-100">{t.konaCoffee.title}</h2>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">{t.konaCoffee.p1}</p>
              <p className="text-gray-300 leading-relaxed mb-4">{t.konaCoffee.p2}</p>
              <p className="text-gray-300 leading-relaxed mb-6">{t.konaCoffee.p3}</p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {t.konaCoffee.stats.map((stat, i) => (
                  <div key={i} className="bg-[#f9f6f2] border border-amber-900/30 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                    <p className="text-sm font-semibold text-amber-700">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Tip Box */}
              <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-4">
                <p className="text-sm text-amber-200/90 flex items-start gap-2">
                  <span className="text-amber-700 mt-0.5">TIP</span>
                  {t.konaCoffee.tip}
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Malasada Section */}
        <section className="py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🍩</span>
                <h2 className="text-2xl md:text-3xl font-bold text-amber-100">{t.malasada.title}</h2>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">{t.malasada.p1}</p>
              <p className="text-gray-300 leading-relaxed mb-4">{t.malasada.p2}</p>
              <p className="text-gray-300 leading-relaxed">{t.malasada.p3}</p>
            </motion.div>
          </div>
        </section>

        {/* Mochi Donut Section */}
        <section className="py-12 px-4 bg-[#0f0f0f]">
          <div className="max-w-3xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-7 h-7 text-amber-700" />
                <h2 className="text-2xl md:text-3xl font-bold text-amber-100">{t.mochiDonut.title}</h2>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">{t.mochiDonut.p1}</p>
              <p className="text-gray-300 leading-relaxed mb-4">{t.mochiDonut.p2}</p>
              <p className="text-gray-300 leading-relaxed">{t.mochiDonut.p3}</p>
            </motion.div>
          </div>
        </section>

        {/* Bingsu Section */}
        <section className="py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">🍧</span>
                <h2 className="text-2xl md:text-3xl font-bold text-amber-100">{t.bingsu.title}</h2>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">{t.bingsu.p1}</p>
              <p className="text-gray-300 leading-relaxed mb-4">{t.bingsu.p2}</p>
              <p className="text-gray-300 leading-relaxed">{t.bingsu.p3}</p>
            </motion.div>
          </div>
        </section>

        {/* Recommended Restaurants */}
        <section className="py-12 px-4 bg-[#0f0f0f]">
          <div className="max-w-4xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl md:text-3xl font-bold text-amber-100 mb-2 text-center">{t.recommended.title}</h2>
              <p className="text-gray-400 text-center mb-10">{t.recommended.subtitle}</p>
            </motion.div>

            <div className="space-y-6">
              {t.recommended.shops.map((shop, i) => (
                <motion.div
                  key={i}
                  className={`rounded-2xl p-6 md:p-8 border ${
                    shop.highlight
                      ? 'bg-gradient-to-br from-amber-900/30 to-[#1a1a1a] border-amber-600/40'
                      : 'bg-[#ffffff] border-gray-800'
                  }`}
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                      shop.highlight ? 'bg-amber-500 text-black' : 'bg-gray-800 text-gray-400'
                    }`}>
                      {shop.rank}
                    </span>
                    <div className="flex-1">
                      <h3 className={`text-xl font-bold mb-1 ${shop.highlight ? 'text-amber-200' : 'text-gray-100'}`}>
                        {shop.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-400 mb-3">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {shop.address}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {shop.hours}</span>
                      </div>
                      <p className="text-gray-300 leading-relaxed mb-3">{shop.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {shop.mustTry.map((item, j) => (
                          <span key={j} className={`px-3 py-1 rounded-full text-xs font-medium ${
                            shop.highlight
                              ? 'bg-amber-500/20 text-amber-700 border border-amber-500/30'
                              : 'bg-gray-800 text-gray-400'
                          }`}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="mt-8 text-center">
              <Link href={`/${locale}/blog/must-try-foods-waikiki`} className="text-amber-700 underline underline-offset-4">
                {t.recommended.moreLink}
              </Link>
            </p>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl md:text-3xl font-bold text-amber-100 mb-2 text-center">{t.pricing.title}</h2>
              <p className="text-gray-400 text-center mb-10 text-sm">{t.pricing.subtitle}</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {t.pricing.categories.map((cat, i) => (
                <motion.div
                  key={i}
                  className="bg-[#ffffff] border border-gray-800 rounded-xl overflow-hidden"
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="bg-amber-900/20 px-5 py-3 border-b border-gray-800">
                    <h3 className="font-semibold text-amber-200">{cat.name}</h3>
                  </div>
                  <div className="p-5 space-y-4">
                    {cat.items.map((item, j) => (
                      <div key={j}>
                        <div className="flex justify-between items-center mb-0.5">
                          <span className="text-sm text-gray-300">{item.item}</span>
                          <span className="text-sm font-semibold text-amber-700">{item.price}</span>
                        </div>
                        <p className="text-xs text-gray-500">{item.krw}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tip Culture */}
            <motion.div
              className="bg-[#ffffff] border border-gray-800 rounded-xl p-6"
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="font-semibold text-amber-200 mb-3 flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                {t.pricing.tipInfo.title}
              </h3>
              <ul className="space-y-2">
                {t.pricing.tipInfo.tips.map((tip, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-amber-700/50 mt-0.5 flex-shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Practical Info */}
        <section className="py-12 px-4 bg-[#0f0f0f]">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              className="text-2xl md:text-3xl font-bold text-amber-100 mb-8 text-center"
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {t.practicalInfo.title}
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-6">
              {t.practicalInfo.items.map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-[#ffffff] border border-gray-800 rounded-xl p-5"
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-900/30 flex items-center justify-center text-amber-700">
                      {getIcon(item.icon)}
                    </div>
                    <h3 className="font-semibold text-amber-200">{item.title}</h3>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 px-4">
          <div className="max-w-3xl mx-auto">
            <motion.h2
              className="text-2xl md:text-3xl font-bold text-amber-100 mb-8 text-center"
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {t.faq.title}
            </motion.h2>
            <div className="space-y-4">
              {t.faq.items.map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-[#ffffff] border border-gray-800 rounded-xl p-6"
                  variants={fadeIn}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  <h3 className="text-base font-semibold text-amber-200 mb-3 flex items-start gap-2">
                    <span className="text-amber-700 font-bold">Q.</span>
                    {item.q}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed pl-6">{item.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-b from-amber-900/20 to-[#0a0a0a]">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div variants={fadeIn} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-2xl md:text-3xl font-bold text-amber-100 mb-4">{t.cta.title}</h2>
              <p className="text-gray-300 mb-2 leading-relaxed">{t.cta.text}</p>
              <p className="text-sm text-gray-500 mb-8 flex items-center justify-center gap-1">
                <MapPin className="w-4 h-4" />
                {t.cta.address}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://maps.google.com/?q=2142+Kalakaua+Ave+Honolulu+HI+96815"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-full font-semibold text-base transition-colors"
                >
                  <MapPin className="w-5 h-5" />
                  {t.cta.button}
                </a>
                <Link
                  href={`/${locale}/menu`}
                  className="inline-flex items-center justify-center gap-2 bg-transparent border border-amber-500/50 hover:border-amber-400 text-amber-700 hover:text-amber-200 px-8 py-4 rounded-full font-semibold text-base transition-colors"
                >
                  {t.cta.menuButton}
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
