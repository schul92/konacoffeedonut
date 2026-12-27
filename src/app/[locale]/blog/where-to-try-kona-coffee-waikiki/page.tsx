'use client';

import { useParams } from 'next/navigation';
import RevenueBlogPost, { BlogContent, Locale } from '@/components/RevenueBlogPost';

const config = {
  slug: 'where-to-try-kona-coffee-waikiki',
  imageSrc: '/images/blog/where-to-try-kona-coffee-waikiki.jpeg',
  imageAlt: 'Pour-over Kona coffee at Kona Coffee Donut Waikiki',
  schemaHeadline: 'Kona Coffee in Waikiki: Where to Drink It and What to Order',
  schemaDescription:
    'Where to drink Kona coffee in Waikiki, how to tell 100% Kona from a blend on a menu board, and what brewed, cold brew, pour over and affogato cost at 2142 Kalākaua Ave.',
  dateModified: '2026-12-27',
  linkKonaMenu: true,
  sources: [
    {
      title: 'Hawaii Department of Agriculture: guidelines for labeling roasted Hawaii-grown coffee (PDF)',
      url: 'https://dab.hawaii.gov/qad/files/2024/08/MSB-Coffee-labeling-guidelines-8-2024.pdf',
    },
    { title: 'Hawaii Department of Agriculture: coffee labeling law', url: 'https://dab.hawaii.gov/qad/?p=60' },
    {
      title: 'Kona Coffee Farmers Association: where Kona coffee grows',
      url: 'https://konacoffeefarmers.org/100-kona-coffee/kona-coffees-unique-ecological-agronomical-profile/',
    },
    { title: 'Kona Coffee Purveyors: Waikiki cafe', url: 'https://konacoffeepurveyors.com/pages/visit-us' },
    { title: 'Kona Coffee Purveyors: 100% Kona coffee', url: 'https://konacoffeepurveyors.com/' },
    { title: 'Island Vintage Coffee: locations', url: 'https://www.islandvintagecoffee.com/pages/locations' },
    { title: 'Island Vintage Coffee: coffee', url: 'https://www.islandvintagecoffee.com/collections/kona-coffee' },
  ],
};

const content: Record<Locale, BlogContent> = {
  en: {
    hero: {
      title: 'Kona Coffee in Waikiki: Where to Drink It and What to Order',
      subtitle: 'Prices, brew methods and how to read the menu board.',
      date: 'Updated December 2026',
      readTime: '5 min read',
      badge: 'Coffee Guide',
    },
    intro:
      'You can drink Kona coffee in Waikiki at Kona Coffee Donut, 2142 Kalākaua Ave, about a 5-minute walk from Waikīkī Beach. A cup of Kona Coffee is $7.00, Kona Cold Brew starts at $6.95, Kona Pour Over starts at $10.95 and Kona Affogato is $8.50. We open at 7 AM and close at 9 PM every day.',
    visitCTA: {
      headline: 'Kona Coffee on Kalākaua Avenue',
      body:
        'We serve Honolulu Coffee. For a first cup, order the Kona Coffee ($7.00). For a hot day, the Kona Cold Brew (from $6.95). Open daily 7 AM to 9 PM, about 5 minutes on foot from Waikīkī Beach.',
      menuLabel: 'See Coffee Menu',
      directionsLabel: 'Get Directions',
    },
    sections: [
      {
        h2: 'Which Kona Coffee to Order',
        body:
          'Look for the word Kona in the name of the drink. Kona Coffee and Kona Cold Brew are two of our three most ordered coffee drinks. The other is the Latte.',
        bullets: [
          'Kona Coffee, $7.00: hot brewed coffee. Try it black first, then add milk if you like',
          'Kona Cold Brew, from $6.95: steeped in cold water and served cold. Easy to carry to the beach',
          'Kona Pour Over, from $10.95: hot water poured by hand over the grounds. Allow a few extra minutes',
          'Kona Affogato, $8.50: espresso poured over ice cream. Order this one as dessert',
          'Also on the board: House Coffee $5.00, Espresso $4.75, Americano $5.35, Latte from $6.35. These do not have Kona in the name, so ask which beans are in them',
        ],
      },
      {
        h2: 'How to Tell 100% Kona on a Menu Board',
        body:
          'Look for "100% Kona Coffee". The word "blend" means other beans are mixed in. Hawaii currently lets a blend carry the Kona name with 10% Kona in it. The minimum goes up to 51%, and sellers have until July 1, 2027 to comply. On a bag, the state requires the percentage by weight and the origin of the rest. The state guide covers bags, instant coffee and ready-to-drink coffee. It does not mention cups brewed at a counter, so ask.',
        bullets: [
          '"100% Kona Coffee": all the beans are from Kona',
          '"10% Kona Coffee Blend": 90% of the beans are from somewhere else',
          '"Kona Blend" with no number: ask for the percentage',
          '"Kona roast" or "Kona style": this does not tell you where the beans grew, so ask',
        ],
        pullout: {
          title: 'When in doubt, ask',
          body: '"Is this cup 100% Kona, or a blend?" Ask it at our counter too.',
        },
      },
      {
        h2: 'Other Places for Kona Coffee in Waikiki',
        body:
          'Two other coffee companies with cafés on Kalākaua Avenue also sell Kona coffee. Ask the same question at any counter: which cup is 100% Kona today? Check their own sites for hours.',
        bullets: [
          'Kona Coffee Purveyors: International Market Place, 2330 Kalākaua Ave. Its website sells 100% Kona coffee',
          'Island Vintage Coffee: Royal Hawaiian Center, 2301 Kalākaua Ave. Its website sells Kona coffee',
        ],
      },
      {
        h2: 'When to Come, and What to Eat With It',
        body:
          'Come at 7 AM if you want coffee before the beach. For the pour over, pick a morning when you are not in a hurry. The affogato suits the afternoon or the hours before we close at 9 PM.',
        bullets: [
          'Kona Coffee + one mochi donut ($3.95): $10.95 before tax',
          'Kona Coffee + one classic malasada ($3.95): $10.95 before tax',
          'Kona Cold Brew + one cream malasada ($4.95): from $11.90 before tax',
        ],
      },
      {
        h2: 'What Kona Coffee Is, and Taking a Bag Home',
        body:
          'Kona coffee grows on the western slopes of Hualālai and Mauna Loa on Hawaiʻi Island, at about 800 to 2,500 feet, in volcanic soil. Waikiki is on a different island, Oʻahu. The Kona Coffee Farmers Association describes the cup as balanced and smooth. If you like yours, we sell a 7 oz bag of 100% Kona for $44.95. We also sell a 7 oz Lokahi bag for $18.95. If you want 100% Kona, choose the $44.95 bag.',
      },
    ],
    faq: [
      { q: 'Where can I get Kona coffee in Waikiki?', a: 'At Kona Coffee Donut, 2142 Kalākaua Ave. We serve it hot, as cold brew, as pour over and as an affogato. We are open 7 AM to 9 PM every day, about a 5-minute walk from Waikīkī Beach.' },
      { q: 'How much is a cup of Kona coffee in Waikiki?', a: 'At our café, Kona Coffee is $7.00, Kona Cold Brew starts at $6.95, Kona Pour Over starts at $10.95 and Kona Affogato is $8.50, before tax.' },
      { q: 'Is there Kona coffee near Waikiki Beach?', a: 'Yes. We are at 2142 Kalākaua Ave, about 5 minutes on foot from the beach. You can take a Kona Cold Brew with you.' },
      { q: 'Where can I get Kona coffee early in the morning?', a: 'We open at 7 AM every day, weekends included. Call (808) 260-1835 if you want to check something before you walk over.' },
      { q: 'What is the difference between a Kona blend and 100% Kona?', a: '100% Kona is all Kona beans. Hawaii law currently allows a Kona blend with 10% Kona beans. The minimum becomes 51%, with a deadline of July 1, 2027.' },
      { q: 'What does Kona coffee taste like?', a: 'The Kona Coffee Farmers Association calls it balanced and smooth. Drink the first few sips black, because milk and syrup cover the flavor.' },
      { q: 'Should I get the pour over or the regular Kona Coffee?', a: 'Start with the Kona Coffee at $7.00. Choose the Kona Pour Over, from $10.95, if you like black coffee and have time to wait while it is made by hand.' },
      { q: 'Can I buy a bag of Kona coffee to take home?', a: 'Yes. Our 7 oz bag of 100% Kona is $44.95.' },
    ],
    finalCTA: {
      headline: 'Kona Coffee, 7 AM to 9 PM',
      body: 'Hot, cold brew, pour over or affogato, and bags to take home. 2142 Kalākaua Ave, about a 5-minute walk from Waikīkī Beach.',
      visitLabel: 'Visit Us Today',
      callLabel: 'Call (808) 260-1835',
    },
  },
  ja: {
    hero: { title: 'ワイキキでコナコーヒーを飲むなら：お店・値段・選び方', subtitle: '値段と淹れ方、メニューの見方をまとめました。', date: '2026年12月更新', readTime: '読了5分', badge: 'コーヒーガイド' },
    intro: 'ワイキキでコナコーヒーを飲むなら、カラカウア通り2142番地のKona Coffee Donutへどうぞ。ワイキキビーチから歩いて約5分です。コナコーヒーは1杯$7.00、コナ・コールドブリューは$6.95から、コナ・プアオーバー（ハンドドリップ）は$10.95から、コナ・アフォガートは$8.50。毎日朝7時から夜9時まで開いています。',
    visitCTA: { headline: 'カラカウア通りでコナコーヒーを', body: '当店ではHonolulu Coffeeを提供しています。初めての1杯にはコナコーヒー（$7.00）、暑い日にはコナ・コールドブリュー（$6.95から）を。毎日朝7時〜夜9時。', menuLabel: 'コーヒーメニュー', directionsLabel: '行き方を確認' },
    sections: [
      { h2: 'どのコナコーヒーを頼む？', body: 'メニューでは、名前に「Kona」が付くドリンクを探してください。当店のコーヒーで注文が多いのは、ラテ、コナコーヒー、コナ・コールドブリューの3つです。', bullets: ['Kona Coffee $7.00：ホットコーヒー。まずはブラックで、お好みでミルクを', 'Kona Cold Brew $6.95から：水でじっくり抽出した冷たいコーヒー。ビーチに持って行くならこれ', 'Kona Pour Over $10.95から：一杯ずつ手で注ぐハンドドリップ。少しお時間をいただきます', 'Kona Affogato $8.50：アイスクリームにエスプレッソをかけたデザート', 'ほかにHouse Coffee $5.00、エスプレッソ $4.75、アメリカーノ $5.35、ラテ $6.35から。名前に「Kona」が付かないので、豆の種類は店員にお尋ねください'] },
      { h2: 'メニューで100%コナを見分けるには', body: '「100% Kona Coffee」の表示を探しましょう。「Blend」とあれば、ほかの産地の豆が混ざっています。ハワイでは現在、コナ豆が10%入っていれば「コナ」の名を付けたブレンドを販売できます。この下限は51%に引き上げられ、対応期限は2027年7月1日です。袋入りの豆には、重量の割合と残りの豆の産地を書く決まりがあります。州の案内にはカウンターで淹れる1杯についての説明がないので、お店で聞くのが確実です。', bullets: ['「100% Kona Coffee」：すべてコナの豆', '「10% Kona Coffee Blend」：残り90%は別の産地の豆', '数字のない「Kona Blend」：割合を聞く', '「Kona Roast」「Kona Style」：豆の産地はわからないので確認を'], pullout: { title: '英語でこう聞けます', body: '"Is this 100% Kona?"（これは100%コナですか？）当店でもお気軽にお尋ねください。' } },
      { h2: 'ワイキキでコナコーヒーを扱うほかのお店', body: 'カラカウア通りには、コナコーヒーを扱うカフェがほかにもあります。どのお店でも「100%コナはどれですか」と聞いてみてください。営業時間は各店の公式サイトでご確認を。', bullets: ['Kona Coffee Purveyors：インターナショナル マーケットプレイス内、2330 Kalākaua Ave。公式サイトで100%コナコーヒーを販売', 'Island Vintage Coffee：ロイヤル・ハワイアン・センター内、2301 Kalākaua Ave。公式サイトにコナコーヒーの商品あり'] },
      { h2: 'おすすめの時間と、一緒に食べたいもの', body: '海に行く前に飲むなら、開店の朝7時からどうぞ。プアオーバーは時間に余裕のある朝に。アフォガートは午後のおやつや、夜9時の閉店前のデザートに向いています。', bullets: ['コナコーヒー＋モチドーナツ1個（$3.95）：税別$10.95', 'コナコーヒー＋クラシックマラサダ1個（$3.95）：税別$10.95', 'コナ・コールドブリュー＋クリームマラサダ1個（$4.95）：税別$11.90から'] },
      { h2: 'コナコーヒーとは？ お土産用の袋入りも', body: 'コナコーヒーは、ハワイ島のフアラライ山とマウナロア山の西斜面、標高およそ240〜760mの火山性の土で育ちます。ワイキキがあるのは別の島、オアフ島です。コナコーヒー農家協会は、その味をバランスがよくなめらかだと紹介しています。当店では100%コナの7オンス（約200g）袋を$44.95で販売しています。同じ7オンスのLokahiは$18.95。100%コナをお求めなら、$44.95の袋をお選びください。' },
    ],
    faq: [
      { q: 'ワイキキでコナコーヒーが飲めるのはどこ？', a: 'Kona Coffee Donut（2142 Kalākaua Ave）で飲めます。ワイキキビーチから歩いて約5分、毎日朝7時から夜9時まで営業しています。' },
      { q: 'コナコーヒーは1杯いくら？', a: '当店ではコナコーヒー$7.00、コールドブリュー$6.95から、プアオーバー$10.95から、アフォガート$8.50です（税別）。' },
      { q: '朝早くから飲めますか？', a: 'はい。土日も含めて毎日朝7時に開店します。' },
      { q: 'コナブレンドと100%コナの違いは？', a: '100%コナはすべてコナ産の豆です。ブレンドは現在、コナ豆が10%でも認められています。下限は51%に上がり、対応期限は2027年7月1日です。' },
      { q: 'コナコーヒーはどんな味？', a: 'コナコーヒー農家協会は、バランスがよくなめらかな味と説明しています。最初の数口はブラックで飲むと、豆の味がわかりやすいです。' },
      { q: 'お土産用に袋入りのコナコーヒーを買えますか？', a: 'はい。100%コナの7オンス（約200g）袋を$44.95で販売しています。' },
    ],
    finalCTA: { headline: 'コナコーヒーは朝7時から夜9時まで', body: 'ホット、コールドブリュー、プアオーバー、アフォガート、お土産用の袋入りも。カラカウア通り2142番地、ワイキキビーチから歩いて約5分です。', visitLabel: '来店案内', callLabel: '電話 (808) 260-1835' },
  },
  ko: {
    hero: { title: '와이키키 코나커피, 어디서 마시고 무엇을 주문할까', subtitle: '가격, 추출 방식, 메뉴판 읽는 법을 정리했습니다.', date: '2026년 12월 업데이트', readTime: '5분 분량', badge: '커피 가이드' },
    intro: '하와이 와이키키에서 코나커피를 마시려면 칼라카우아 거리 2142번지 Kona Coffee Donut으로 오세요. 와이키키 비치에서 걸어서 5분 정도입니다. 코나커피 한 잔은 $7.00, 코나 콜드브루는 $6.95부터, 코나 푸어오버(핸드드립)는 $10.95부터, 코나 아포가토는 $8.50입니다. 매일 아침 7시부터 밤 9시까지 엽니다.',
    visitCTA: { headline: '칼라카우아 거리에서 마시는 코나커피', body: '저희는 Honolulu Coffee를 제공합니다. 첫 잔은 코나커피($7.00), 더운 날에는 코나 콜드브루($6.95부터)를 권합니다. 매일 7시–21시.', menuLabel: '커피 메뉴', directionsLabel: '길찾기' },
    sections: [
      { h2: '어떤 코나커피를 주문할까', body: '메뉴판에서 이름에 "Kona"가 들어간 음료를 찾으세요. 저희 커피 중 주문이 가장 많은 세 가지는 라테, 코나커피, 코나 콜드브루입니다.', bullets: ['Kona Coffee $7.00: 따뜻한 커피. 먼저 블랙으로 마셔 보고 우유는 나중에 넣으세요', 'Kona Cold Brew $6.95부터: 찬물로 우려 차갑게 마시는 커피. 해변에 들고 가기 좋습니다', 'Kona Pour Over $10.95부터: 손으로 물을 부어 내리는 핸드드립. 몇 분 더 걸립니다', 'Kona Affogato $8.50: 아이스크림에 에스프레소를 부은 디저트', '그 밖에 House Coffee $5.00, 에스프레소 $4.75, 아메리카노 $5.35, 라테 $6.35부터. 이름에 "Kona"가 없으니 어떤 원두인지 직원에게 물어보세요'] },
      { h2: '메뉴판에서 100% 코나 알아보는 법', body: '"100% Kona Coffee"라는 표시를 찾으세요. "Blend"라고 적혀 있으면 다른 산지 원두가 섞인 커피입니다. 하와이에서는 지금 코나 원두가 10%만 들어가도 코나 이름을 붙인 블렌드를 팔 수 있습니다. 이 기준은 51%로 올라가며, 2027년 7월 1일까지 맞춰야 합니다. 봉지 제품에는 무게 비율과 나머지 원두의 산지를 적어야 합니다. 주정부 안내서에는 매장에서 내려 주는 커피에 대한 설명이 없으니 직접 물어보는 편이 확실합니다.', bullets: ['"100% Kona Coffee": 전부 코나산 원두', '"10% Kona Coffee Blend": 나머지 90%는 다른 산지 원두', '숫자 없이 "Kona Blend": 비율을 물어보세요', '"Kona Roast", "Kona Style": 원두 산지를 알 수 없으니 확인하세요'], pullout: { title: '영어로는 이렇게 물어보세요', body: '"Is this 100% Kona?" (100% 코나인가요?) 저희 매장에서도 편하게 물어보세요.' } },
      { h2: '와이키키에서 코나커피를 파는 다른 카페', body: '칼라카우아 거리에는 코나커피를 취급하는 카페가 더 있습니다. 어디서든 어떤 잔이 100% 코나인지 물어보세요. 영업시간은 각 카페 공식 사이트에서 확인하세요.', bullets: ['Kona Coffee Purveyors: 인터내셔널 마켓플레이스, 2330 Kalākaua Ave. 공식 사이트에서 100% 코나커피를 판매합니다', 'Island Vintage Coffee: 로열 하와이안 센터, 2301 Kalākaua Ave. 공식 사이트에 코나커피 제품이 있습니다'] },
      { h2: '언제 가고, 무엇과 먹을까', body: '바다에 가기 전에 마시려면 문 여는 아침 7시에 오세요. 푸어오버는 여유 있는 아침에 어울립니다. 아포가토는 오후 간식이나 밤 9시 마감 전 디저트로 좋습니다.', bullets: ['코나커피 + 모찌 도넛 1개($3.95): 세금 별도 $10.95', '코나커피 + 클래식 말라사다 1개($3.95): 세금 별도 $10.95', '코나 콜드브루 + 크림 말라사다 1개($4.95): 세금 별도 $11.90부터'] },
      { h2: '하와이 코나커피란, 그리고 선물용 봉지 커피', body: '코나커피는 하와이섬(빅아일랜드) 후알랄라이산과 마우나로아산의 서쪽 비탈, 해발 약 240~760m의 화산 토양에서 자랍니다. 와이키키는 다른 섬인 오아후에 있습니다. 코나커피농부협회는 균형 잡히고 부드러운 맛이라고 소개합니다. 매장에서는 100% 코나 7온스(약 200g) 봉지를 $44.95에 팝니다. 같은 용량의 Lokahi는 $18.95입니다. 100% 코나를 원하시면 $44.95 봉지를 고르세요.' },
    ],
    faq: [
      { q: '와이키키에서 코나커피는 어디서 마시나요?', a: '칼라카우아 거리 2142번지 Kona Coffee Donut에서 마실 수 있습니다. 와이키키 비치에서 걸어서 5분 정도이고, 매일 아침 7시부터 밤 9시까지 엽니다.' },
      { q: '코나커피 한 잔에 얼마인가요?', a: '저희 매장은 코나커피 $7.00, 콜드브루 $6.95부터, 푸어오버 $10.95부터, 아포가토 $8.50입니다. 세금은 별도입니다.' },
      { q: '아침 일찍 마실 수 있나요?', a: '네. 주말을 포함해 매일 아침 7시에 엽니다.' },
      { q: '코나 블렌드와 100% 코나는 무엇이 다른가요?', a: '100% 코나는 전부 코나산 원두입니다. 블렌드는 지금 코나 원두가 10%만 들어가도 됩니다. 기준은 51%로 올라가며, 기한은 2027년 7월 1일입니다.' },
      { q: '코나커피는 어떤 맛인가요?', a: '코나커피농부협회는 균형 잡히고 부드러운 맛이라고 설명합니다. 처음 몇 모금은 블랙으로 마셔야 원두 맛을 알기 쉽습니다.' },
      { q: '집에 가져갈 코나커피를 살 수 있나요?', a: '네. 100% 코나 7온스(약 200g) 봉지를 $44.95에 팝니다.' },
    ],
    finalCTA: { headline: '코나커피, 아침 7시부터 밤 9시까지', body: '따뜻한 커피, 콜드브루, 푸어오버, 아포가토, 그리고 집에 가져갈 봉지 커피까지. 칼라카우아 거리 2142번지, 와이키키 비치에서 걸어서 5분 정도입니다.', visitLabel: '방문 안내', callLabel: '전화 (808) 260-1835' },
  },
  zh: {
    hero: { title: '威基基哪里喝科纳咖啡：地点、价格和点单方法', subtitle: '价格、冲煮方式，以及怎么看懂菜单。', date: '2026年12月更新', readTime: '5分钟', badge: '咖啡指南' },
    intro: '在威基基想喝科纳咖啡，可以来卡拉考阿大道2142号的 Kona Coffee Donut，从威基基海滩步行约5分钟。科纳咖啡一杯$7.00，科纳冷萃$6.95起，科纳手冲$10.95起，科纳阿芙佳朵$8.50。每天早上7点开门，晚上9点关门。',
    visitCTA: { headline: '在卡拉考阿大道喝科纳咖啡', body: '我们门店提供 Honolulu Coffee。第一次喝可以点科纳咖啡（$7.00），天热就点科纳冷萃（$6.95起）。每天7点–21点。', menuLabel: '咖啡菜单', directionsLabel: '获取路线' },
    sections: [
      { h2: '点哪一种科纳咖啡', body: '看菜单时，找名字里带“Kona”的饮品。我们店里点得最多的三款咖啡是拿铁、科纳咖啡和科纳冷萃。', bullets: ['Kona Coffee $7.00：热咖啡。先喝几口黑咖啡，再决定要不要加奶', 'Kona Cold Brew $6.95起：冷水慢慢浸泡，冰着喝，方便带去海滩', 'Kona Pour Over $10.95起：手工注水冲泡，需要多等几分钟', 'Kona Affogato $8.50：浓缩咖啡浇在冰淇淋上，适合当甜品', '另有 House Coffee $5.00、浓缩 $4.75、美式 $5.35、拿铁 $6.35起。这些名字里没有“Kona”，用的是什么豆可以问店员'] },
      { h2: '怎样从菜单上认出100%科纳', body: '找“100% Kona Coffee”这几个字。写着“Blend”就表示混了其他产地的豆子。夏威夷目前允许只含10%科纳豆的拼配咖啡使用科纳的名字。这个下限将提高到51%，商家须在2027年7月1日前达到。袋装咖啡必须标明重量比例和其余豆子的产地。州政府的指南没有提到柜台现做的咖啡，所以最好直接问。', bullets: ['“100% Kona Coffee”：全部是科纳豆', '“10% Kona Coffee Blend”：其余90%来自别的产地', '只写“Kona Blend”、没有数字：问清比例', '“Kona Roast”或“Kona Style”：看不出豆子产地，要问一下'], pullout: { title: '可以这样用英语问', body: '"Is this 100% Kona?"（这是100%科纳吗？）在我们店里也欢迎这样问。' } },
      { h2: '威基基其他有科纳咖啡的店', body: '卡拉考阿大道上还有别的咖啡馆经营科纳咖啡。到哪家都可以问一句：哪一杯是100%科纳？营业时间请看各店官网。', bullets: ['Kona Coffee Purveyors：International Market Place 内，2330 Kalākaua Ave。官网出售100%科纳咖啡', 'Island Vintage Coffee：Royal Hawaiian Center 内，2301 Kalākaua Ave。官网有科纳咖啡产品'] },
      { h2: '什么时候来，配什么吃', body: '想在下海前喝一杯，早上7点开门就可以来。手冲适合不赶时间的早晨。阿芙佳朵适合下午，或晚上9点关门前当甜品。', bullets: ['科纳咖啡＋1个麻糬甜甜圈（$3.95）：税前$10.95', '科纳咖啡＋1个经典马拉萨达（$3.95）：税前$10.95', '科纳冷萃＋1个奶油马拉萨达（$4.95）：税前$11.90起'] },
      { h2: '科纳咖啡是什么，怎么带回家', body: '科纳咖啡长在夏威夷大岛胡阿拉莱山和冒纳罗亚山的西坡，海拔约240至760米，土壤是火山土。威基基在另一座岛，欧胡岛。科纳咖啡农民协会形容它的味道均衡、顺滑。我们出售7盎司（约200克）的100%科纳袋装咖啡，$44.95。同样7盎司的 Lokahi 是$18.95。想要100%科纳，请选$44.95的那一袋。' },
    ],
    faq: [
      { q: '威基基哪里可以喝到科纳咖啡？', a: '卡拉考阿大道2142号的 Kona Coffee Donut。从威基基海滩步行约5分钟，每天早上7点到晚上9点营业。' },
      { q: '一杯科纳咖啡多少钱？', a: '本店科纳咖啡$7.00，冷萃$6.95起，手冲$10.95起，阿芙佳朵$8.50，均为税前价格。' },
      { q: '早上几点可以喝到？', a: '每天早上7点开门，周末也一样。' },
      { q: '科纳拼配和100%科纳有什么区别？', a: '100%科纳全部是科纳产的豆子。拼配目前只要含10%科纳豆就可以。下限将提高到51%，期限是2027年7月1日。' },
      { q: '科纳咖啡是什么味道？', a: '科纳咖啡农民协会说它均衡、顺滑。前几口不加奶和糖，更容易喝出豆子的味道。' },
      { q: '可以买科纳咖啡带回家吗？', a: '可以。100%科纳7盎司（约200克）一袋$44.95。' },
    ],
    finalCTA: { headline: '科纳咖啡，早7点到晚9点', body: '热咖啡、冷萃、手冲、阿芙佳朵，还有可以带回家的袋装咖啡。卡拉考阿大道2142号，从威基基海滩步行约5分钟。', visitLabel: '立即到店', callLabel: '致电 (808) 260-1835' },
  },
  es: {
    hero: { title: 'Café Kona en Waikiki: dónde tomarlo y qué pedir', subtitle: 'Precios, métodos de preparación y cómo leer la carta.', date: 'Actualizado en diciembre de 2026', readTime: '5 min', badge: 'Guía de Café' },
    intro: 'Puedes tomar café Kona en Waikiki en Kona Coffee Donut, 2142 Kalākaua Ave, a unos 5 minutos a pie de la playa. La taza de Kona Coffee cuesta $7.00, el Kona Cold Brew desde $6.95, el Kona Pour Over desde $10.95 y el Kona Affogato $8.50. Abrimos todos los días de 7 AM a 9 PM.',
    visitCTA: { headline: 'Café Kona en Kalākaua', body: 'Servimos Honolulu Coffee. Para empezar, pide el Kona Coffee ($7.00). Si hace calor, el Kona Cold Brew (desde $6.95). Todos los días de 7 AM a 9 PM.', menuLabel: 'Ver Menú de Café', directionsLabel: 'Cómo llegar' },
    sections: [
      { h2: 'Qué café Kona pedir', body: 'Busca en la carta las bebidas que llevan "Kona" en el nombre. Los tres cafés que más nos piden son el latte, el Kona Coffee y el Kona Cold Brew.', bullets: ['Kona Coffee, $7.00: café caliente. Pruébalo solo y después añade leche si quieres', 'Kona Cold Brew, desde $6.95: infusionado en agua fría y servido frío. Cómodo para llevar a la playa', 'Kona Pour Over, desde $10.95: filtrado a mano. Tarda unos minutos más', 'Kona Affogato, $8.50: espresso sobre helado. Es un postre', 'También hay House Coffee a $5.00, espresso a $4.75, americano a $5.35 y latte desde $6.35. No llevan "Kona" en el nombre, así que pregunta qué grano usan'] },
      { h2: 'Cómo reconocer el 100% Kona en la carta', body: 'Busca "100% Kona Coffee". Si dice "blend", lleva granos de otros lugares. Hoy Hawái permite usar el nombre Kona en una mezcla con un 10% de Kona. El mínimo sube al 51% y el plazo para cumplirlo termina el 1 de julio de 2027. Las bolsas deben indicar el porcentaje por peso y el origen del resto. La guía del estado no habla de las tazas preparadas en el mostrador, así que conviene preguntar.', bullets: ['"100% Kona Coffee": todo el grano es de Kona', '"10% Kona Coffee Blend": el otro 90% viene de otro lugar', '"Kona Blend" sin número: pregunta el porcentaje', '"Kona Roast" o "Kona Style": no indica el origen del grano, pregunta'], pullout: { title: 'Cómo preguntarlo en inglés', body: '"Is this 100% Kona?" (¿Es 100% Kona?) Pregúntalo también en nuestro mostrador.' } },
      { h2: 'Otros lugares con café Kona en Waikiki', body: 'En la avenida Kalākaua hay otras cafeterías que también venden café Kona. En cualquiera puedes preguntar qué taza es 100% Kona. Consulta los horarios en sus sitios web.', bullets: ['Kona Coffee Purveyors: International Market Place, 2330 Kalākaua Ave. Su web vende café 100% Kona', 'Island Vintage Coffee: Royal Hawaiian Center, 2301 Kalākaua Ave. Su web tiene productos de café Kona'] },
      { h2: 'A qué hora venir y con qué acompañarlo', body: 'Si quieres café antes de la playa, ven a las 7 AM, cuando abrimos. Deja el pour over para una mañana sin prisa. El affogato va bien por la tarde o antes del cierre, a las 9 PM.', bullets: ['Kona Coffee + un mochi donut ($3.95): $10.95 sin impuestos', 'Kona Coffee + una malasada clásica ($3.95): $10.95 sin impuestos', 'Kona Cold Brew + una malasada rellena de crema ($4.95): desde $11.90 sin impuestos'] },
      { h2: 'Qué es el café Kona y cómo llevarlo a casa', body: 'El café Kona crece en las laderas occidentales del Hualālai y el Mauna Loa, en la Isla Grande de Hawái, entre unos 240 y 760 metros de altitud y en suelo volcánico. Waikiki está en otra isla, Oʻahu. La asociación de caficultores de Kona lo describe como equilibrado y suave. Vendemos una bolsa de 7 oz (unos 200 g) de 100% Kona por $44.95. La de Lokahi, del mismo tamaño, cuesta $18.95. Si quieres 100% Kona, elige la de $44.95.' },
    ],
    faq: [
      { q: '¿Dónde tomar café Kona en Waikiki?', a: 'En Kona Coffee Donut, 2142 Kalākaua Ave, a unos 5 minutos a pie de la playa. Abrimos todos los días de 7 AM a 9 PM.' },
      { q: '¿Cuánto cuesta una taza de café Kona?', a: 'En nuestra cafetería, el Kona Coffee cuesta $7.00, el cold brew desde $6.95, el pour over desde $10.95 y el affogato $8.50, sin impuestos.' },
      { q: '¿Hay café Kona temprano por la mañana?', a: 'Sí. Abrimos a las 7 AM todos los días, también los fines de semana.' },
      { q: '¿Qué diferencia hay entre 100% Kona y una mezcla?', a: 'El 100% Kona lleva solo granos de Kona. Una mezcla puede llevar hoy un 10%. El mínimo sube al 51%, con plazo hasta el 1 de julio de 2027.' },
      { q: '¿A qué sabe el café Kona?', a: 'La asociación de caficultores de Kona lo describe como equilibrado y suave. Toma los primeros sorbos sin leche ni azúcar para notar mejor el grano.' },
      { q: '¿Puedo comprar café Kona para llevar a casa?', a: 'Sí. La bolsa de 7 oz de 100% Kona cuesta $44.95.' },
    ],
    finalCTA: { headline: 'Café Kona de 7 AM a 9 PM', body: 'Caliente, cold brew, pour over o affogato, y bolsas para llevar a casa. Estamos en 2142 Kalākaua Ave, a unos 5 minutos a pie de la playa.', visitLabel: 'Visítanos', callLabel: 'Llama (808) 260-1835' },
  },
};

export default function WhereToTryKonaCoffeePage() {
  const params = useParams();
  const localeRaw = (params?.locale as string) || 'en';
  const locale = (['en', 'ja', 'ko', 'zh', 'es'].includes(localeRaw) ? localeRaw : 'en') as Locale;
  return <RevenueBlogPost locale={locale} config={config} content={content[locale]} />;
}
