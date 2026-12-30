'use client';

import { useParams } from 'next/navigation';
import RevenueBlogPost, { BlogContent, Locale } from '@/components/RevenueBlogPost';

const config = {
  slug: 'best-acai-bowls-waikiki',
  imageSrc: '/images/blog/best-desserts-waikiki.png',
  imageAlt: 'Acai bowl with fruit, granola and coconut on a table with malasadas, mochi donuts and bingsu',
  schemaHeadline: 'Best Acai Bowl in Waikiki? 3 Bowls, Toppings and Prices',
  schemaDescription:
    'The three acai bowls at 2142 Kalākaua Ave in Waikiki: base, toppings, price, which one suits breakfast or dessert, and opening hours.',
  dateModified: '2026-12-30',
  related: [
    { path: '/menu/acai-bowl', label: { en: 'Acai bowl menu with photos', ja: 'アサイーボウルのメニュー（写真つき）', ko: '아사이볼 메뉴 (사진 포함)', zh: '巴西莓碗菜单（附照片）', es: 'Menú de acai bowls con fotos' } },
    { path: '/blog/best-breakfast-waikiki', label: { en: 'Breakfast in Waikiki', ja: 'ワイキキの朝食', ko: '와이키키 아침 식사', zh: '威基基早餐', es: 'Desayunar en Waikiki' } },
    { path: '/blog/best-smoothies-waikiki', label: { en: 'Smoothies in Waikiki', ja: 'ワイキキのスムージー', ko: '와이키키 스무디', zh: '威基基冰沙', es: 'Smoothies en Waikiki' } },
  ],
  sources: [
    { title: 'Sunrise Shack: Twin Fin Waikiki', url: 'https://www.sunriseshackhawaii.com/pages/twin-fin-waikiki' },
    { title: 'Sunrise Shack: full menu', url: 'https://www.sunriseshackhawaii.com/pages/full-menu' },
    { title: 'Aloha State Daily: Oakberry at Park Shore Waikīkī', url: 'https://alohastatedaily.com/2026/05/07/oakberry-hawaii-is-opening-in-honolulu/' },
    { title: 'Wikipedia: Açaí bowl', url: 'https://en.wikipedia.org/wiki/A%C3%A7a%C3%AD_na_tigela' },
  ],
};

const content: Record<Locale, BlogContent> = {
  en: {
    hero: {
      title: 'Best Acai Bowl in Waikiki? Our 3 Bowls Compared',
      subtitle: 'What is in each bowl, what it costs, and which one to order for breakfast or dessert.',
      date: 'Updated December 2026',
      readTime: '3 min read',
      badge: 'Acai Bowls',
    },
    intro:
      'For an acai bowl near Waikiki Beach, start with the Açaí Oahu at Kona Coffee Donut?: acai base, banana, strawberry, blueberry and coconut, from $14.95. It is our most ordered acai bowl. We are at 2142 Kalākaua Ave, about a 5-minute walk from the beach, open 7 AM to 9 PM every day. The best bowl depends on what you want on top, so here are all three, plus two other places in Waikiki that serve them.',
    visitCTA: {
      headline: 'Start with the Açaí Oahu, from $14.95',
      body: 'Acai base with banana, strawberry, blueberry and coconut. Order at the counter from 7 AM to 9 PM, about a 5-minute walk from Waikiki Beach.',
      menuLabel: 'See the Menu',
      directionsLabel: 'Get Directions',
    },
    sections: [
      {
        h2: 'Our Three Acai Bowls: Base, Toppings, Price',
        body: 'Each bowl starts at $14.95. The Oahu is ordered most, then the Paradise.',
        bullets: [
          'Açaí Oahu, from $14.95: acai base, banana, strawberry, blueberry, coconut. No granola.',
          'Açaí Paradise, from $14.95: acai base, blueberry, strawberry, granola, chocolate bits, coconut.',
          'Açaí Colada, from $14.95: pineapple base, pineapple, mango, coconut, syrup. It is yellow, not purple.',
        ],
      },
      {
        h2: 'Which One for Breakfast, Which One for Dessert',
        body: 'The toppings decide it.',
        bullets: [
          'Simple breakfast: Açaí Oahu. The toppings are fruit and coconut only.',
          'Breakfast with some crunch: Açaí Paradise. It is the only one with granola.',
          'Dessert: Açaí Paradise for the chocolate bits, or Açaí Colada if you like pineapple and mango with syrup.',
          'You want the taste of acai: choose Oahu or Paradise. The Colada has a pineapple base.',
        ],
      },
      {
        h2: 'When to Come',
        body: 'Come between 7 and 9 AM if the bowl is breakfast before the beach. Come mid-afternoon if you want something cold after a swim. For dessert, arrive by 8:30 PM so you have time to eat before we close at 9 PM.',
      },
      {
        h2: 'If You Want Something Close to an Acai Bowl',
        body: 'These are on the same menu.',
        bullets: [
          'Acai Berry smoothie, $12.95: acai to drink on the walk to the beach.',
          'Volcano Island, $12.95: shaved ice with acai, strawberry, blueberry and frozen yogurt.',
          'Waikiki Rainbow, $12.95: strawberry, mango, coconut and frozen yogurt. It is our most ordered shaved ice.',
          'Fresh papaya, $7.95: just the fruit.',
        ],
      },
      {
        h2: 'Other Places for Acai in Waikiki',
        body: 'Both are on Kalākaua Avenue. Check their own pages for current menus, hours and prices.',
        bullets: [
          'Sunrise Shack at Twin Fin, 2570 Kalākaua Ave: its bowl blends acai, banana, dates and honey, with banana, pitaya sauce, granola, coconut flakes and honey on top.',
          'Oakberry at the Park Shore Waikīkī, 2586 Kalākaua Ave: one bowl, The Original, has acai, granola, peanut butter and banana.',
        ],
      },
    ],
    faq: [
      { q: 'Where can I get an acai bowl near Waikiki Beach?', a: 'Kona Coffee Donut? is at 2142 Kalākaua Ave, about a 5-minute walk from Waikiki Beach. We have three acai bowls, each from $14.95.' },
      { q: 'Is there an acai bowl open now in Waikiki?', a: 'We are open from 7 AM to 9 PM Hawaii time, every day. To check before you walk over, call (808) 260-1835.' },
      { q: 'How much is an acai bowl in Waikiki?', a: 'Our Oahu, Paradise and Colada bowls each start at $14.95. The Acai Berry smoothie is $12.95.' },
      { q: 'Which acai bowl should I order first?', a: 'The Açaí Oahu, our most ordered one. It has an acai base with banana, strawberry, blueberry and coconut. If you want granola, order the Açaí Paradise.' },
      { q: 'Which bowl has granola?', a: 'Only the Açaí Paradise. It also has blueberry, strawberry, chocolate bits and coconut.' },
      { q: 'Can I add toppings?', a: 'Yes. You can add mochi, azuki bean, condensed milk or popping boba. Ask for the price at the counter.' },
      { q: 'What is an acai bowl?', a: 'It is a Brazilian dish: the pulp of the açaí palm fruit, served frozen in a bowl. Granola and banana are common toppings. You say it ah-sigh-EE.' },
      { q: 'I have a food allergy. What should I do?', a: 'Tell the staff before you order and ask about the ingredients. We cannot promise that any bowl is safe for an allergy.' },
      { q: 'Can I get coffee with my acai bowl?', a: 'Yes. A Kona Coffee is $7.00 and a Latte is $6.35. At Kona Coffee Donut you can pair with Honolulu Coffee for the full morning combo.' },
    ],
    finalCTA: {
      headline: 'Acai Bowls from 7 AM in Waikiki',
      body: 'Order the Açaí Oahu for breakfast or the Açaí Paradise for dessert. Each starts at $14.95. Open every day until 9 PM.',
      visitLabel: 'Get Directions',
      callLabel: 'Call (808) 260-1835',
    },
  },
  ja: {
    hero: { title: 'ワイキキのアサイーボウル、おすすめは？3種を比較', subtitle: '具材と値段、朝食向きとデザート向きの選び方をまとめました。', date: '2026年12月更新', readTime: '読了3分', badge: 'アサイーボウル' },
    intro: 'ワイキキビーチの近くでアサイーボウルを食べるなら、まずはKona Coffee Donut?のAçaí Oahu（$14.95〜）がおすすめです。アサイーベースにバナナ、いちご、ブルーベリー、ココナッツをのせた、当店で一番注文の多いアサイーボウルです。場所はカラカウア通り2142番地、ビーチから徒歩約5分。毎日7時から21時まで営業しています。好みで選べるように、全3種の中身と、ワイキキでアサイーボウルを出しているほかの2店も紹介します。',
    visitCTA: { headline: '初めてならAçaí Oahu、$14.95〜', body: 'アサイーベースにバナナ、いちご、ブルーベリー、ココナッツ。毎日7時〜21時、ワイキキビーチから徒歩約5分です。', menuLabel: 'メニューを見る', directionsLabel: '行き方を確認' },
    sections: [
      { h2: 'アサイーボウル3種のベース・具材・値段', body: '値段はどれも$14.95からです。注文が一番多いのはOahu、次がParadiseです。', bullets: ['Açaí Oahu $14.95〜：アサイーベース、バナナ、いちご、ブルーベリー、ココナッツ。グラノーラなし。', 'Açaí Paradise $14.95〜：アサイーベース、ブルーベリー、いちご、グラノーラ、チョコチップ、ココナッツ。', 'Açaí Colada $14.95〜：パイナップルベース、パイナップル、マンゴー、ココナッツ、シロップ。紫ではなく黄色のボウルです。'] },
      { h2: '朝食ならどれ？デザートならどれ？', body: 'トッピングの違いで選ぶと簡単です。', bullets: ['シンプルな朝食：Açaí Oahu。のっているのはフルーツとココナッツだけです。', 'ザクザクした食感がほしい朝：Açaí Paradise。グラノーラ入りはこれだけです。', 'デザート：チョコチップ入りのAçaí Paradise。パイナップルとマンゴーが好きなら、シロップ入りのAçaí Colada。', 'アサイーの味を楽しみたい：OahuかParadise。Coladaはパイナップルベースです。'] },
      { h2: '何時に行くのがいい？', body: '海に行く前の朝食なら7時から9時ごろ、泳いだ後に冷たいものがほしければ15時ごろがおすすめです。夜のデザートなら、21時の閉店までにゆっくり食べられるよう20時半までにお越しください。' },
      { h2: 'アサイーボウルに近いほかのメニュー', body: '同じお店で注文できます。', bullets: ['Acai Berryスムージー $12.95：ビーチまで歩きながら飲めるアサイー。', 'Volcano Island $12.95：アサイー、いちご、ブルーベリー、フローズンヨーグルトのかき氷。', 'Waikiki Rainbow $12.95：いちご、マンゴー、ココナッツ、フローズンヨーグルト。かき氷で一番注文の多い品です。', 'フレッシュパパイヤ $7.95：フルーツだけでいいときに。'] },
      { h2: 'ワイキキでアサイーボウルがあるほかのお店', body: 'どちらもカラカウア通り沿いです。最新のメニュー、営業時間、値段は各店の公式ページで確認してください。', bullets: ['Sunrise Shack（Twin Fin、2570 Kalākaua Ave）：アサイー、バナナ、デーツ、はちみつのベースに、バナナ、ピタヤソース、グラノーラ、ココナッツフレーク、はちみつをトッピング。', 'Oakberry（Park Shore Waikīkī、2586 Kalākaua Ave）：アサイーにグラノーラ、ピーナッツバター、バナナを合わせた「The Original」があります。'] },
    ],
    faq: [
      { q: 'ワイキキビーチの近くでアサイーボウルを食べられるのはどこ？', a: 'カラカウア通り2142番地のKona Coffee Donut?はビーチから徒歩約5分です。アサイーボウルは3種類、各$14.95からです。' },
      { q: '今の時間も開いていますか？', a: 'ハワイ時間の7時から21時まで、毎日営業しています。来店前に確認したい場合は (808) 260-1835 へお電話ください。' },
      { q: 'ワイキキのアサイーボウルはいくらですか？', a: '当店ではOahu、Paradise、Coladaの3種とも$14.95からです。Acai Berryスムージーは$12.95です。' },
      { q: '初めてならどれがおすすめ？', a: '一番注文の多いAçaí Oahuです。グラノーラがほしい方はAçaí Paradiseをどうぞ。' },
      { q: 'グラノーラ入りはどれですか？', a: 'Açaí Paradiseだけです。ブルーベリー、いちご、チョコチップ、ココナッツも入っています。' },
      { q: 'トッピングは追加できますか？', a: 'はい。もち、小豆、練乳、ポッピングボバを追加できます。値段はカウンターでお尋ねください。' },
      { q: 'アサイーボウルとは？', a: 'アサイーというヤシの実の果肉を、凍った状態で器に盛って食べるブラジル生まれの一品です。グラノーラとバナナが定番のトッピングです。' },
      { q: '食物アレルギーがある場合は？', a: '注文前にスタッフへ伝え、原材料を確認してください。アレルギーのある方に安全だとお約束できるボウルはありません。' },
      { q: 'コーヒーも一緒に頼めますか？', a: 'はい。Kona Coffeeは$7.00、Latteは$6.35です。' },
    ],
    finalCTA: { headline: 'ワイキキで朝7時からアサイーボウル', body: '朝食ならAçaí Oahu、デザートならAçaí Paradise。どちらも$14.95から。毎日21時まで営業しています。', visitLabel: '行き方を確認', callLabel: '電話 (808) 260-1835' },
  },
  ko: {
    hero: { title: '와이키키 아사이볼 맛집, 뭘 시킬까? 3가지 비교', subtitle: '재료와 가격, 아침용과 디저트용 고르는 법을 정리했습니다.', date: '2026년 12월 업데이트', readTime: '3분', badge: '아사이볼' },
    intro: '와이키키 비치 근처에서 아사이볼을 찾는다면 Kona Coffee Donut?의 Açaí Oahu($14.95~)부터 드셔 보세요. 아사이 베이스에 바나나, 딸기, 블루베리, 코코넛을 올린 메뉴로, 저희 아사이볼 중 주문이 가장 많습니다. 매장은 칼라카우아 2142번지, 해변에서 걸어서 약 5분이고 매일 오전 7시부터 오후 9시까지 엽니다. 취향대로 고르실 수 있게 세 가지 재료를 모두 적었고, 와이키키에서 아사이볼을 파는 다른 두 곳도 함께 소개합니다.',
    visitCTA: { headline: '처음이라면 Açaí Oahu, $14.95부터', body: '아사이 베이스에 바나나, 딸기, 블루베리, 코코넛. 매일 오전 7시~오후 9시, 와이키키 비치에서 걸어서 약 5분입니다.', menuLabel: '메뉴 보기', directionsLabel: '길찾기' },
    sections: [
      { h2: '아사이볼 3가지: 베이스, 토핑, 가격', body: '가격은 모두 $14.95부터입니다. Oahu가 가장 많이 나가고 그다음이 Paradise입니다.', bullets: ['Açaí Oahu $14.95~: 아사이 베이스, 바나나, 딸기, 블루베리, 코코넛. 그래놀라는 없습니다.', 'Açaí Paradise $14.95~: 아사이 베이스, 블루베리, 딸기, 그래놀라, 초코 조각, 코코넛.', 'Açaí Colada $14.95~: 파인애플 베이스, 파인애플, 망고, 코코넛, 시럽. 보라색이 아니라 노란색입니다.'] },
      { h2: '아침엔 어떤 것, 디저트로는 어떤 것?', body: '토핑을 보면 쉽게 고를 수 있습니다.', bullets: ['간단한 아침: Açaí Oahu. 토핑이 과일과 코코넛뿐입니다.', '씹는 맛이 있는 아침: Açaí Paradise. 셋 중 유일하게 그래놀라가 들어갑니다.', '디저트: 초코 조각이 든 Açaí Paradise. 파인애플과 망고를 좋아하면 시럽이 들어간 Açaí Colada.', '아사이 맛을 원한다면: Oahu나 Paradise. Colada는 파인애플 베이스입니다.'] },
      { h2: '몇 시에 가면 좋을까요?', body: '바다에 가기 전 아침으로 드신다면 오전 7시에서 9시 사이, 물놀이 후 시원한 게 당긴다면 오후 3시쯤이 좋습니다. 저녁 디저트라면 9시에 문을 닫으니 8시 30분까지 오시면 여유 있게 드실 수 있습니다.' },
      { h2: '아사이볼과 비슷한 다른 메뉴', body: '같은 매장에서 주문할 수 있습니다.', bullets: ['Acai Berry 스무디 $12.95: 해변으로 걸어가며 마시는 아사이.', 'Volcano Island $12.95: 아사이, 딸기, 블루베리, 프로즌 요거트를 올린 빙수.', 'Waikiki Rainbow $12.95: 딸기, 망고, 코코넛, 프로즌 요거트. 빙수 중 주문이 가장 많습니다.', '생파파야 $7.95: 과일만 드시고 싶을 때.'] },
      { h2: '와이키키에서 아사이볼을 파는 다른 곳', body: '두 곳 모두 칼라카우아 거리에 있습니다. 최신 메뉴와 영업시간, 가격은 각 매장 공식 페이지에서 확인하세요.', bullets: ['Sunrise Shack (Twin Fin, 2570 Kalākaua Ave): 아사이, 바나나, 대추야자, 꿀을 섞은 베이스에 바나나, 피타야 소스, 그래놀라, 코코넛 플레이크, 꿀을 올립니다.', 'Oakberry (Park Shore Waikīkī, 2586 Kalākaua Ave): 아사이에 그래놀라, 땅콩버터, 바나나를 넣은 The Original 볼이 있습니다.'] },
    ],
    faq: [
      { q: '와이키키 비치 근처 아사이볼은 어디서 먹나요?', a: '칼라카우아 2142번지에 있는 Kona Coffee Donut? 매장은 해변에서 걸어서 약 5분입니다. 아사이볼 3가지가 있고 각 $14.95부터입니다.' },
      { q: '지금 영업 중인가요?', a: '하와이 시간으로 매일 오전 7시부터 오후 9시까지 엽니다. 오시기 전에 확인하려면 (808) 260-1835로 전화 주세요.' },
      { q: '와이키키 아사이볼 가격은 얼마인가요?', a: '저희는 Oahu, Paradise, Colada 모두 $14.95부터입니다. Acai Berry 스무디는 $12.95입니다.' },
      { q: '처음이라면 어떤 걸 시킬까요?', a: '주문이 가장 많은 Açaí Oahu를 권합니다. 그래놀라를 원하면 Açaí Paradise를 고르세요.' },
      { q: '그래놀라가 들어간 볼은 어떤 건가요?', a: 'Açaí Paradise 하나입니다. 블루베리, 딸기, 초코 조각, 코코넛도 들어갑니다.' },
      { q: '토핑을 추가할 수 있나요?', a: '네. 떡, 팥, 연유, 팝핑보바를 추가할 수 있습니다. 가격은 카운터에서 확인해 주세요.' },
      { q: '아사이볼이 뭔가요?', a: '아사이 야자 열매의 과육을 얼려 그릇에 담아 먹는 브라질 음식입니다. 그래놀라와 바나나를 흔히 올립니다.' },
      { q: '음식 알레르기가 있으면 어떻게 하나요?', a: '주문 전에 직원에게 알리고 재료를 확인해 주세요. 알레르기가 있는 분께 안전하다고 약속드릴 수 있는 볼은 없습니다.' },
      { q: '커피도 같이 주문할 수 있나요?', a: '네. Kona Coffee는 $7.00, Latte는 $6.35입니다.' },
    ],
    finalCTA: { headline: '와이키키에서 오전 7시부터 아사이볼', body: '아침엔 Açaí Oahu, 디저트로는 Açaí Paradise. 가격은 각 $14.95부터이고, 매일 오후 9시까지 엽니다.', visitLabel: '길찾기', callLabel: '전화 (808) 260-1835' },
  },
  zh: {
    hero: { title: '威基基巴西莓碗哪款好？三款对比', subtitle: '每碗放了什么、多少钱，早餐和甜品分别选哪款。', date: '2026年12月更新', readTime: '3分钟', badge: '巴西莓碗' },
    intro: '想在威基基海滩附近吃巴西莓碗（Acai Bowl），可以先点 Kona Coffee Donut? 的 Açaí Oahu，$14.95起：巴西莓底，加香蕉、草莓、蓝莓和椰子。它是我们店里点得最多的巴西莓碗。地址是卡拉卡瓦大道2142号，离海滩步行约5分钟，每天7点至21点营业。哪款最好要看您喜欢什么配料，下面列出全部三款，也介绍威基基另外两家有巴西莓碗的店。',
    visitCTA: { headline: '第一次来，点 Açaí Oahu，$14.95起', body: '巴西莓底，加香蕉、草莓、蓝莓和椰子。每天7点至21点，离威基基海滩步行约5分钟。', menuLabel: '查看菜单', directionsLabel: '获取路线' },
    sections: [
      { h2: '三款巴西莓碗：底料、配料、价格', body: '每碗都是$14.95起。点得最多的是 Oahu，其次是 Paradise。', bullets: ['Açaí Oahu，$14.95起：巴西莓底、香蕉、草莓、蓝莓、椰子。不含格兰诺拉麦片。', 'Açaí Paradise，$14.95起：巴西莓底、蓝莓、草莓、格兰诺拉麦片、巧克力碎、椰子。', 'Açaí Colada，$14.95起：菠萝底、菠萝、芒果、椰子、糖浆。这碗是黄色的，不是紫色。'] },
      { h2: '早餐选哪款，甜品选哪款', body: '看配料就能决定。', bullets: ['简单的早餐：Açaí Oahu，上面只有水果和椰子。', '想要脆脆的口感：Açaí Paradise，三款里只有它加格兰诺拉麦片。', '当甜品：选有巧克力碎的 Açaí Paradise；喜欢菠萝和芒果，就选加糖浆的 Açaí Colada。', '想吃巴西莓的味道：选 Oahu 或 Paradise。Colada 用的是菠萝底。'] },
      { h2: '什么时候来合适', body: '去海滩前当早餐，7点到9点来。游完泳想吃点冰的，下午三点左右来。晚上当甜品，最好20点30分前到，21点关门前可以慢慢吃完。' },
      { h2: '类似巴西莓碗的其他选择', body: '都在同一份菜单上。', bullets: ['Acai Berry 冰沙，$12.95：可以边走边喝的巴西莓。', 'Volcano Island，$12.95：刨冰配巴西莓、草莓、蓝莓和冻酸奶。', 'Waikiki Rainbow，$12.95：草莓、芒果、椰子和冻酸奶，是我们点得最多的刨冰。', '新鲜木瓜，$7.95：只想吃水果时点它。'] },
      { h2: '威基基其他有巴西莓碗的店', body: '两家都在卡拉卡瓦大道上。最新菜单、营业时间和价格请看各店官网。', bullets: ['Sunrise Shack（Twin Fin，2570 Kalākaua Ave）：底料是巴西莓、香蕉、椰枣和蜂蜜，上面放香蕉、火龙果酱、格兰诺拉麦片、椰子片和蜂蜜。', 'Oakberry（Park Shore Waikīkī，2586 Kalākaua Ave）：其中 The Original 是巴西莓配格兰诺拉麦片、花生酱和香蕉。'] },
    ],
    faq: [
      { q: '威基基海滩附近哪里有巴西莓碗？', a: '卡拉卡瓦大道2142号的 Kona Coffee Donut? 离海滩步行约5分钟。共有三款，每碗$14.95起。' },
      { q: '现在还开着吗？', a: '我们每天夏威夷时间7点至21点营业。出发前想确认，可致电 (808) 260-1835。' },
      { q: '威基基的巴西莓碗多少钱？', a: '我们的 Oahu、Paradise 和 Colada 都是$14.95起。Acai Berry 冰沙是$12.95。' },
      { q: '第一次吃点哪款？', a: '推荐点得最多的 Açaí Oahu。想要格兰诺拉麦片，就点 Açaí Paradise。' },
      { q: '哪款有格兰诺拉麦片？', a: '只有 Açaí Paradise，里面还有蓝莓、草莓、巧克力碎和椰子。' },
      { q: '可以加配料吗？', a: '可以加麻薯、红豆、炼乳或爆爆珠，价格请在柜台询问。' },
      { q: '什么是巴西莓碗？', a: '这是一道巴西食物，把巴西莓棕榈果的果肉冰冻后盛在碗里吃，常配格兰诺拉麦片和香蕉。' },
      { q: '我有食物过敏，怎么办？', a: '点单前请告诉店员，并询问原料。我们无法保证任何一款对过敏者是安全的。' },
      { q: '可以同时点咖啡吗？', a: '可以。Kona Coffee $7.00，Latte $6.35。' },
    ],
    finalCTA: { headline: '威基基早上7点就有巴西莓碗', body: '早餐点 Açaí Oahu，甜品点 Açaí Paradise，每碗$14.95起。每天营业到21点。', visitLabel: '获取路线', callLabel: '致电 (808) 260-1835' },
  },
  es: {
    hero: { title: '¿El mejor acai bowl de Waikiki? Comparamos nuestros 3', subtitle: 'Qué lleva cada uno, cuánto cuesta y cuál pedir para desayunar o de postre.', date: 'Actualizado en diciembre de 2026', readTime: '3 min', badge: 'Acai bowls' },
    intro: 'Si buscas un acai bowl cerca de la playa de Waikiki, empieza por el Açaí Oahu de Kona Coffee Donut?: base de açaí, plátano, fresa, arándano y coco, desde $14.95. Es el acai bowl que más nos piden. Estamos en 2142 Kalākaua Ave, a unos 5 minutos a pie de la playa, y abrimos todos los días de 7 AM a 9 PM. El mejor depende de los toppings que te gusten, así que aquí tienes los tres, y otros dos lugares de Waikiki que también los sirven.',
    visitCTA: { headline: 'Empieza por el Açaí Oahu, desde $14.95', body: 'Base de açaí con plátano, fresa, arándano y coco. Todos los días de 7 AM a 9 PM, a unos 5 minutos a pie de la playa de Waikiki.', menuLabel: 'Ver el menú', directionsLabel: 'Cómo llegar' },
    sections: [
      { h2: 'Nuestros tres acai bowls: base, toppings y precio', body: 'Todos cuestan desde $14.95. El más pedido es el Oahu y después el Paradise.', bullets: ['Açaí Oahu, desde $14.95: base de açaí, plátano, fresa, arándano y coco. Sin granola.', 'Açaí Paradise, desde $14.95: base de açaí, arándano, fresa, granola, trocitos de chocolate y coco.', 'Açaí Colada, desde $14.95: base de piña, piña, mango, coco y jarabe. Es amarillo, no morado.'] },
      { h2: 'Cuál para desayunar y cuál de postre', body: 'Los toppings lo deciden.', bullets: ['Desayuno sencillo: Açaí Oahu. Encima solo lleva fruta y coco.', 'Desayuno con algo crujiente: Açaí Paradise. Es el único con granola.', 'Postre: Açaí Paradise por los trocitos de chocolate, o Açaí Colada si te gustan la piña y el mango con jarabe.', 'Si quieres sabor a açaí: Oahu o Paradise. El Colada tiene base de piña.'] },
      { h2: 'A qué hora venir', body: 'Ven entre las 7 y las 9 AM si es tu desayuno antes de la playa, o a media tarde si quieres algo frío después de nadar. Para el postre, llega antes de las 8:30 PM y podrás comerlo con calma antes del cierre, a las 9 PM.' },
      { h2: 'Si quieres algo parecido', body: 'Todo está en el mismo menú.', bullets: ['Smoothie Acai Berry, $12.95: açaí para beber de camino a la playa.', 'Volcano Island, $12.95: hielo raspado con açaí, fresa, arándano y yogur helado.', 'Waikiki Rainbow, $12.95: fresa, mango, coco y yogur helado. Es nuestro raspado más pedido.', 'Papaya fresca, $7.95: solo la fruta.'] },
      { h2: 'Otros lugares con açaí en Waikiki', body: 'Los dos están en Kalākaua Avenue. Consulta el menú actual, el horario y los precios en sus páginas.', bullets: ['Sunrise Shack en Twin Fin, 2570 Kalākaua Ave: mezcla açaí, plátano, dátiles y miel, y lo cubre con plátano, salsa de pitaya, granola, coco en láminas y miel.', 'Oakberry en el Park Shore Waikīkī, 2586 Kalākaua Ave: uno de sus bowls, The Original, lleva açaí, granola, mantequilla de maní y plátano.'] },
    ],
    faq: [
      { q: '¿Dónde hay acai bowls cerca de la playa de Waikiki?', a: 'En Kona Coffee Donut?, 2142 Kalākaua Ave, a unos 5 minutos a pie de la playa. Tenemos tres, desde $14.95 cada uno.' },
      { q: '¿Están abiertos ahora?', a: 'Abrimos todos los días de 7 AM a 9 PM, hora de Hawái. Si quieres confirmarlo antes de venir, llama al (808) 260-1835.' },
      { q: '¿Cuánto cuesta un acai bowl en Waikiki?', a: 'Los nuestros cuestan desde $14.95: Oahu, Paradise y Colada. El smoothie Acai Berry cuesta $12.95.' },
      { q: '¿Cuál pido la primera vez?', a: 'El Açaí Oahu, el más pedido. Si quieres granola, pide el Açaí Paradise.' },
      { q: '¿Cuál lleva granola?', a: 'Solo el Açaí Paradise. También lleva arándano, fresa, trocitos de chocolate y coco.' },
      { q: '¿Puedo agregar toppings?', a: 'Sí: mochi, frijol azuki, leche condensada o popping boba. Pregunta el precio en el mostrador.' },
      { q: '¿Qué es un acai bowl?', a: 'Es un plato brasileño: pulpa del fruto de la palma de açaí, servida congelada en un tazón. Suele llevar granola y plátano.' },
      { q: 'Tengo una alergia alimentaria. ¿Qué hago?', a: 'Avisa al personal antes de pedir y pregunta por los ingredientes. No podemos garantizar que un bowl sea seguro para una alergia.' },
      { q: '¿Puedo pedir café con el acai bowl?', a: 'Sí. El Kona Coffee cuesta $7.00 y el Latte, $6.35.' },
    ],
    finalCTA: { headline: 'Acai bowls desde las 7 AM en Waikiki', body: 'Açaí Oahu para desayunar o Açaí Paradise de postre, desde $14.95 cada uno. Abierto todos los días hasta las 9 PM.', visitLabel: 'Cómo llegar', callLabel: 'Llama al (808) 260-1835' },
  },
};

export default function BestAcaiBowlsPage() {
  const params = useParams();
  const localeRaw = (params?.locale as string) || 'en';
  const locale = (['en', 'ja', 'ko', 'zh', 'es'].includes(localeRaw) ? localeRaw : 'en') as Locale;
  return <RevenueBlogPost locale={locale} config={config} content={content[locale]} />;
}
