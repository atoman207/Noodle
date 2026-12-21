import type { Locale } from "./i18n";

export type Dictionary = {
  meta: { title: string; description: string; ogTitle: string };
  nav: Record<string, string>;
  hero: {
    lead: string;
    line1: string;
    line2: string;
    line3: string;
    tag1: string;
    tag2: string;
    hours: string;
  };
  marquee: string;
  news: { badge: string; title: string; more: string };
  tv: { title: string; open: string };
  concept: { badge: string; title: string; body: string; cta: string };
  points: { num: string; title: string; text: string }[];
  howto: { badge: string; title: string; lead: string; cta: string; steps: { n: string; title: string; text: string }[] };
  menuHome: { badge: string; title: string; korean: string; koreanText: string; japanese: string; japaneseText: string; toppingTitle: string; toppingText: string; cta: string };
  instagram: { badge: string; title: string };
  accessHome: { badge: string; title: string; hint: string; maps: string };
  visit: {
    badge: string;
    title: string;
    body: string;
    cards: { title: string; text: string }[];
  };
  finder: { badge: string; title: string; harajuku: string; asakusa: string; walk: string };
  footerHours: string;
  pages: {
    conceptTitle: string;
    conceptLead: string;
    conceptCatch: string;
    conceptBody: string;
    features: string;
    flow: string;
    faq: string;
    gallery: string;
    ctaTitle: string;
    ctaBody: string;
    menuTitle: string;
    menuLead: string;
    menuNote: string;
    toppings: string;
    spice: string;
    from: string;
    allergy: string;
    pay: string;
    accessTitle: string;
    accessLead: string;
    visitTitle: string;
    visitLead: string;
    howToTitle: string;
    howToLead: string;
    franchiseTitle: string;
    franchiseLead: string;
    newsTitle: string;
    harajukuTitle: string;
    asakusaTitle: string;
  };
  labels: Record<string, string>;
  faq: { q: string; a: string }[];
  franchise: { kicker: string; title: string; body: string[]; campaign: string; campaignBody: string; contact: string };
  concierge: { title: string; placeholder: string; send: string; intro: string; chips: string[] };
  builder: { title: string; pick: string; tops: string; result: string; share: string };
  table: Record<string, string>;
};

const ja: Dictionary = {
  meta: {
    title: "原宿・竹下通りの24時間無人ラーメンコンビニ｜Noodle’s24",
    description:
      "原宿・竹下通りと浅草にある24時間の無人ラーメンコンビニ。韓国・日本のラーメンを選び、トッピングして、自分でつくって食べられます。外国人旅行者にもわかりやすい多言語ガイド付き。",
    ogTitle: "Create Your Own Ramen in Harajuku | Noodle’s24",
  },
  nav: {
    top: "トップ",
    concept: "コンセプト",
    menu: "メニュー",
    howto: "楽しみ方",
    visit: "旅行者ガイド",
    franchise: "フランチャイズ",
    access: "店舗情報",
    news: "お知らせ",
    instagram: "Instagram",
  },
  hero: {
    lead: "原宿・竹下通りの24時間 無人ラーメンコンビニ",
    line1: "好きなラーメンを、",
    line2: "好きな時間に、",
    line3: "好きなスタイルで。",
    tag1: "韓国ラーメン",
    tag2: "日本のラーメン",
    hours: "HOURS",
  },
  marquee: "KOREAN RAMEN + JAPANESE RAMEN + OPEN 24 HOURS + HARAJUKU + 라면 편의점 + ASAKUSA + SELF-SERVICE RAMEN +",
  news: { badge: "NEWS", title: "お知らせ", more: "お知らせ一覧へ" },
  tv: { title: "めざましテレビで紹介されました", open: "紹介動画を開く" },
  concept: {
    badge: "CONCEPT",
    title: "韓国っぽい、\n日本のラーメン体験。",
    body: "韓国で見た、あの「ラーメンコンビニ」。それを日本で。最初の場所は、原宿です。棚いっぱいのラーメンから好きな一杯を選んで、トッピングを足して、自分だけのスタイルに。Noodle’s24は、24時間いつでも立ち寄れる無人のラーメンコンビニです。",
    cta: "コンセプトを見る",
  },
  points: [
    { num: "01", title: "24時間営業", text: "朝ごはんにも、夜中の一杯にも。無人店舗なので、いつでもどうぞ。" },
    { num: "02", title: "20種類以上のラーメン", text: "韓国・日本のインスタントラーメンが揃います。" },
    { num: "03", title: "トッピングでカスタム", text: "好きな具材を足して、自分だけの一杯に仕上げます。" },
    { num: "04", title: "旅行者にもやさしく", text: "海外からの旅行者の方も、ラーメン好きの方も気軽に。" },
  ],
  howto: {
    badge: "HOW TO",
    title: "楽しみ方",
    lead: "Pick your noodles. Add your toppings. Make it your way.",
    cta: "楽しみ方を見る",
    steps: [
      { n: "1", title: "ラーメンを選ぶ", text: "棚に並んだ20種類以上の中から、今日の気分の一杯を。" },
      { n: "2", title: "トッピングを足す", text: "好きな具材を足して、自分好みにカスタム。" },
      { n: "3", title: "お会計", text: "キャッシュレスでお支払い。" },
      { n: "4", title: "つくって食べる", text: "専用の調理機でつくって、店内で楽しめます。" },
    ],
  },
  menuHome: {
    badge: "MENU",
    title: "ラーメンのラインナップ",
    korean: "韓国ラーメン",
    koreanText: "辛ラーメン、ジンラーメン、ユッケジャンラーメンなど、韓国の定番から話題の味まで。",
    japanese: "日本のラーメン",
    japaneseText: "日本で親しまれているインスタントラーメン。",
    toppingTitle: "トッピングで自分だけの一杯に",
    toppingText: "組み合わせは自由。いつもの一杯も、ひと工夫で新しい味に。",
    cta: "メニューを見る",
  },
  instagram: { badge: "INSTAGRAM", title: "新しいラーメンの入荷やイベントはInstagramで" },
  accessHome: {
    badge: "ACCESS",
    title: "店舗情報",
    hint: "竹下通りから角を曲がって、少しだけ歩いたところ。",
    maps: "Googleマップで開く",
  },
  visit: {
    badge: "FOR VISITORS",
    title: "原宿で、自分だけの一杯を。",
    body: "言葉がわからなくても大丈夫。写真と多言語ガイド、店内QRのAI案内で、初めてでも迷わずラーメンをつくれます。",
    cards: [
      { title: "Takeshita Streetのあとで", text: "竹下通り散策の休憩に。現金不要、予約不要です。" },
      { title: "深夜・早朝もOK", text: "観光の前後、ホテル帰りの一杯にも。" },
      { title: "体験そのものが思い出", text: "選ぶ・つくる・食べる。短い動画にも残しやすい体験です。" },
    ],
  },
  finder: {
    badge: "TWO STORES",
    title: "原宿店と浅草店",
    harajuku: "原宿・竹下通りエリア",
    asakusa: "浅草・マクドナルド裏",
    walk: "徒歩ルートを見る",
  },
  footerHours: "営業時間：24時間",
  pages: {
    conceptTitle: "コンセプト",
    conceptLead: "라면으로 이어지는 세상!",
    conceptCatch: "ラーメンでつながる、原宿の新しい場所。",
    conceptBody:
      "韓国の街角で見かける「ラーメンコンビニ」。棚いっぱいのインスタントラーメンから好きな一杯を選んで、その場でつくって食べる、気軽で楽しいお店です。Noodle’s24は、原宿・竹下通りにある24時間営業の無人ラーメンコンビニです。",
    features: "Noodle's24の特徴",
    flow: "ご利用の流れ",
    faq: "よくあるご質問",
    gallery: "ギャラリー",
    ctaTitle: "いつでも、ふらっとお立ち寄りください",
    ctaBody: "予約は不要です。原宿・竹下通りの角を曲がってすぐ。朝でも夜中でも、食べたくなったらそのままどうぞ。",
    menuTitle: "メニュー",
    menuLead: "韓国・日本のインスタントラーメンを20種類以上ご用意しています。ラインナップは入荷状況により変わります。",
    menuNote: "価格は取材時点の目安です（麺 500〜600円、トッピング 100〜200円）。最新の価格と在庫は店頭・タブレットでご確認ください。",
    toppings: "トッピング",
    spice: "辛さ",
    from: "円〜",
    allergy: "原材料・アレルギーは各袋の表示をご確認ください。無人店舗のため、スタッフによる個別案内はありません。",
    pay: "お支払いはキャッシュレスのみです。クレジットカード、電子マネー、QR決済が使えます。現金は使えません。",
    accessTitle: "店舗情報・アクセス",
    accessLead: "原宿店と浅草店。どちらもキャッシュレス、イートイン可。",
    visitTitle: "外国人旅行者向けガイド",
    visitLead: "原宿と浅草で、迷わず使えるラーメンコンビニ体験。",
    howToTitle: "はじめてのつくり方",
    howToLead: "写真の流れどおりに進めれば、初めてでも大丈夫です。",
    franchiseTitle: "フランチャイズ",
    franchiseLead: "ラーメンを選ぶ楽しさを、あなたの街にも。",
    newsTitle: "お知らせ",
    harajukuTitle: "原宿店",
    asakusaTitle: "浅草店",
  },
  labels: {
    shop: "店名",
    address: "住所",
    hours: "営業時間",
    pay: "お支払方法",
    eat: "イートイン",
    holiday: "定休日",
    items: "取り扱い",
    contact: "お問い合わせ",
    cashless: "キャッシュレス決済のみ",
    eatIn: "店内で召し上がれます",
    open24: "24時間営業",
    allYear: "年中無休",
    home: "ホーム",
    more: "詳しく見る",
    directions: "経路案内",
    language: "言語",
    backToTop: "ページの先頭へ戻る",
    topButton: "トップ",
  },
  faq: [
    { q: "本当に24時間開いていますか？", a: "はい。公式サイトでは24時間営業の無人店舗として案内しています。" },
    { q: "予約は必要ですか？", a: "予約は不要です。そのままお越しください。" },
    { q: "支払い方法は何が使えますか？", a: "キャッシュレス決済のみご利用いただけます。" },
    { q: "店内で食べられますか？", a: "店内でお召し上がりいただけます。" },
    { q: "日本語が話せなくても大丈夫ですか？", a: "タブレットで商品を選び、このサイトの多言語ガイドとAI案内を見ながら利用できます。" },
    { q: "辛くないラーメンはありますか？", a: "日本の塩・みそ・しょうゆ系や、牛骨だしの比較的やさしい韓国麺があります。辛さは商品ごとに異なるため、店頭表示をご確認ください。" },
  ],
  franchise: {
    kicker: "FRANCHISE",
    title: "フランチャイズ加盟店募集",
    body: [
      "好きなラーメンを選んで、トッピングを足して、自分だけの一杯を楽しむ。",
      "Noodle’s24は、韓国・日本のインスタントラーメンを気軽に味わえる「ラーメンコンビニ」です。",
      "この新しいラーメンの楽しみ方を、一緒に広げていくフランチャイズオーナーを募集しています。",
    ],
    campaign: "最初の5店舗限定！フランチャイズ加盟金0円！",
    campaignBody:
      "Noodle’s24では、新規加盟をご検討の方を対象に、最初の5店舗まで加盟金が0円になるキャンペーンを実施しています。加盟金以外の費用やキャンペーンの適用条件については、お問い合わせください。",
    contact: "加盟条件や出店について、まずはお気軽にメールでご相談ください。",
  },
  concierge: {
    title: "AI案内",
    placeholder: "辛くないのは？ / つくり方は？",
    send: "送信",
    intro: "こんにちは。Noodle’s24の案内です。支払い、場所、つくり方、おすすめを聞けます。",
    chips: ["つくり方は？", "カードは使える？", "原宿店はどこ？", "辛くないのは？"],
  },
  builder: { title: "My Ramen Challenge", pick: "麺を選ぶ", tops: "トッピング", result: "あなたの一杯", share: "組み合わせをコピー" },
  table: { hours24: "24時間営業" },
};

function t(base: Dictionary, patch: Partial<Dictionary> & Record<string, unknown>): Dictionary {
  return { ...base, ...patch, nav: { ...base.nav, ...(patch.nav || {}) }, hero: { ...base.hero, ...(patch.hero || {}) }, news: { ...base.news, ...(patch.news || {}) }, tv: { ...base.tv, ...(patch.tv || {}) }, concept: { ...base.concept, ...(patch.concept || {}) }, howto: { ...base.howto, ...(patch.howto || {}) }, menuHome: { ...base.menuHome, ...(patch.menuHome || {}) }, instagram: { ...base.instagram, ...(patch.instagram || {}) }, accessHome: { ...base.accessHome, ...(patch.accessHome || {}) }, visit: { ...base.visit, ...(patch.visit || {}) }, finder: { ...base.finder, ...(patch.finder || {}) }, pages: { ...base.pages, ...(patch.pages || {}) }, labels: { ...base.labels, ...(patch.labels || {}) }, franchise: { ...base.franchise, ...(patch.franchise || {}) }, concierge: { ...base.concierge, ...(patch.concierge || {}) }, builder: { ...base.builder, ...(patch.builder || {}) }, table: { ...base.table, ...(patch.table || {}) }, meta: { ...base.meta, ...(patch.meta || {}) } } as Dictionary;
}

const en = t(ja, {
  meta: {
    title: "24-Hour Self-Service Ramen in Harajuku & Asakusa | Noodle’s24",
    description:
      "Create your own ramen in Harajuku and Asakusa. Pick Korean or Japanese noodles, add toppings, cook, and eat in — any time. Multilingual guide for visitors to Tokyo.",
    ogTitle: "Create Your Own Ramen in Harajuku",
  },
  nav: { top: "Top", concept: "Concept", menu: "Menu", howto: "How to", visit: "Visitors", franchise: "Franchise", access: "Access", news: "News", instagram: "Instagram" },
  hero: {
    lead: "24-hour unmanned ramen convenience store by Takeshita Street",
    line1: "Create your own ramen.",
    line2: "Any time you like.",
    line3: "Make it your way.",
    tag1: "Korean ramen",
    tag2: "Japanese ramen",
    hours: "HOURS",
  },
  news: { badge: "NEWS", title: "News", more: "All news" },
  tv: { title: "Featured on Mezamashi TV", open: "Watch the clip" },
  concept: {
    badge: "CONCEPT",
    title: "A Korean-style\nramen experience in Japan.",
    body: "The ramen convenience store you see on Korean streets — now in Japan, starting in Harajuku. Choose a pack from the wall, add toppings, and cook your own bowl. Noodle’s24 is an unmanned ramen konbini you can drop into 24 hours a day.",
    cta: "See the concept",
  },
  points: [
    { num: "01", title: "Open 24 hours", text: "Breakfast ramen or a midnight bowl. The official store guide lists 24-hour opening." },
    { num: "02", title: "20+ kinds of noodles", text: "Korean and Japanese instant ramen, rotating with arrivals." },
    { num: "03", title: "Customize with toppings", text: "Add the toppings you like and finish your own bowl." },
    { num: "04", title: "Visitor friendly", text: "Easy to use even if you do not speak Japanese." },
  ],
  howto: {
    badge: "HOW TO",
    title: "How it works",
    lead: "Pick your noodles. Add your toppings. Make it your way.",
    cta: "See the full guide",
    steps: [
      { n: "1", title: "Pick noodles", text: "Choose from 20+ packs on the shelves." },
      { n: "2", title: "Add toppings", text: "Grab extras from the fridge case." },
      { n: "3", title: "Pay", text: "Cashless only — card, e-money, or QR." },
      { n: "4", title: "Cook & eat", text: "Use the in-store cooker, then eat in." },
    ],
  },
  menuHome: {
    badge: "MENU",
    title: "Noodle lineup",
    korean: "Korean ramen",
    koreanText: "Shin Ramyun, Jin Ramen, Yukgaejang and other Korean favorites.",
    japanese: "Japanese ramen",
    japaneseText: "Familiar Japanese instant ramen such as shio, miso, and soy.",
    toppingTitle: "Make it your own with toppings",
    toppingText: "Mix freely. The same noodles can taste new every time.",
    cta: "See the menu",
  },
  instagram: { badge: "INSTAGRAM", title: "New arrivals and events are posted on Instagram" },
  accessHome: { badge: "ACCESS", title: "Store info", hint: "Turn the corner off Takeshita Street and walk a little further.", maps: "Open in Google Maps" },
  visit: {
    badge: "FOR VISITORS",
    title: "Create your own ramen in Harajuku",
    body: "No Japanese needed. Follow the photo guide, switch languages, and ask the in-store AI helper if you get stuck.",
    cards: [
      { title: "After Takeshita Street", text: "A cheap, fun food stop near Harajuku’s busiest walk." },
      { title: "Late night or early morning", text: "Useful before or after sightseeing, or on the way back to your hotel." },
      { title: "The experience is the memory", text: "Pick, cook, eat — easy to film for Reels, TikTok, or Xiaohongshu." },
    ],
  },
  finder: { badge: "TWO STORES", title: "Harajuku and Asakusa", harajuku: "Harajuku · Takeshita area", asakusa: "Asakusa · behind McDonald’s", walk: "Walking directions" },
  footerHours: "Open 24 hours",
  pages: {
    conceptTitle: "Concept",
    conceptLead: "A world connected by ramen!",
    conceptCatch: "A new Harajuku spot connected by ramen.",
    conceptBody: "A Korean street-style ramen convenience store: choose instant noodles from a full wall, cook them on the spot, and enjoy. Noodle’s24 is an unmanned 24-hour ramen konbini by Takeshita Street.",
    features: "Why Noodle’s24",
    flow: "How to use the store",
    faq: "FAQ",
    gallery: "Gallery",
    ctaTitle: "Drop in whenever you are hungry",
    ctaBody: "No reservation. Just around the corner from Takeshita Street, morning or midnight.",
    menuTitle: "Menu",
    menuLead: "More than 20 Korean and Japanese instant ramens. The lineup changes with stock.",
    menuNote: "Prices are a reported guide (noodles about ¥500–¥600, toppings about ¥100–¥200). Check the in-store tablet for today’s price and stock.",
    toppings: "Toppings",
    spice: "Spice",
    from: "yen~",
    allergy: "Check each package for ingredients and allergens. This is an unmanned store, so there is no staff counter.",
    pay: "Cashless only: credit cards, e-money, and QR payments. Cash is not accepted.",
    accessTitle: "Access",
    accessLead: "Harajuku and Asakusa. Cashless, eat-in, self-service.",
    visitTitle: "Visitor guide",
    visitLead: "A first-timer’s map for self-service ramen in Tokyo.",
    howToTitle: "First-time cooking guide",
    howToLead: "Follow the photos. You do not need to read the Korean package.",
    franchiseTitle: "Franchise",
    franchiseLead: "Bring the joy of choosing ramen to your city.",
    newsTitle: "News",
    harajukuTitle: "Harajuku store",
    asakusaTitle: "Asakusa store",
  },
  labels: {
    shop: "Store",
    address: "Address",
    hours: "Hours",
    pay: "Payment",
    eat: "Eat-in",
    holiday: "Closed",
    items: "Selection",
    contact: "Contact",
    cashless: "Cashless only",
    eatIn: "Eat in the store",
    open24: "Open 24 hours",
    allYear: "Open every day",
    home: "Home",
    more: "Learn more",
    directions: "Directions",
    language: "Language",
    backToTop: "Back to top",
    topButton: "Top",
  },
  faq: [
    { q: "Are you really open 24 hours?", a: "Yes. The official store information lists both shops as 24-hour unmanned stores." },
    { q: "Do I need a reservation?", a: "No. Just walk in." },
    { q: "How can I pay?", a: "Cashless only: cards, e-money, and QR payments." },
    { q: "Can I eat inside?", a: "Yes. There is eat-in seating." },
    { q: "Can I use the store without Japanese?", a: "Yes. Choose items on the tablet and follow this multilingual guide." },
    { q: "Is there non-spicy ramen?", a: "Japanese salt, miso, and soy bowls, plus milder beef-bone Korean noodles, are usually available. Check the pack if you are sensitive to spice." },
  ],
  franchise: {
    kicker: "FRANCHISE",
    title: "Franchise owners wanted",
    body: [
      "Choose noodles, add toppings, enjoy a bowl that is yours.",
      "Noodle’s24 is a ramen convenience store for Korean and Japanese instant noodles.",
      "We are looking for franchise owners to spread this new way of enjoying ramen.",
    ],
    campaign: "First 5 stores: franchise fee ¥0",
    campaignBody: "A campaign for the first five new stores waives the franchise fee. Ask us about other costs and conditions.",
    contact: "Email us about conditions, costs, and locations — even if you have not decided yet.",
  },
  concierge: {
    title: "AI helper",
    placeholder: "Not spicy? How do I cook?",
    send: "Send",
    intro: "Hi, I can help with cooking steps, payment, locations, and mild noodle ideas.",
    chips: ["How do I cook?", "Can I use a card?", "Where is Harajuku?", "Anything not spicy?"],
  },
  builder: { title: "My Ramen Challenge", pick: "Pick noodles", tops: "Toppings", result: "Your bowl", share: "Copy combo" },
});

const zh = t(en, {
  meta: { title: "原宿・浅草 24小时自助拉面便利店｜Noodle’s24", description: "在东京原宿和浅草自己选面、加料、烹煮。面向外国游客的多语言拉面便利店指南。", ogTitle: "在原宿做一碗自己的拉面" },
  nav: { top: "首页", concept: "理念", menu: "菜单", howto: "吃法", visit: "游客指南", franchise: "加盟", access: "店铺", news: "新闻", instagram: "Instagram" },
  hero: { lead: "原宿竹下通旁的24小时无人拉面便利店", line1: "选你喜欢的面，", line2: "在你喜欢的时间，", line3: "做成你的风格。", tag1: "韩国拉面", tag2: "日本拉面", hours: "HOURS" },
  news: { badge: "NEWS", title: "新闻", more: "全部新闻" },
  tv: { title: "曾在日本电视节目介绍", open: "观看视频" },
  concept: { badge: "CONCEPT", title: "韩式感觉，\n日本的拉面体验。", body: "韩国街头常见的“拉面便利店”，第一站选在原宿。从满墙方便面中选出一包，加上配料，做成自己的一碗。", cta: "查看理念" },
  points: [
    { num: "01", title: "24小时营业", text: "早餐或夜宵都可以。无人店，随时欢迎。" },
    { num: "02", title: "20多种拉面", text: "韩国和日本方便面。" },
    { num: "03", title: "配料自由搭配", text: "加上喜欢的配料，做成自己的味道。" },
    { num: "04", title: "对游客友好", text: "不会日语也可以轻松使用。" },
  ],
  howto: { badge: "HOW TO", title: "怎么吃", lead: "选面。加料。做成你的风格。", cta: "查看完整步骤", steps: [
    { n: "1", title: "选拉面", text: "从货架上20多种中挑选。" },
    { n: "2", title: "加配料", text: "从冷柜拿喜欢的配料。" },
    { n: "3", title: "结账", text: "仅支持无现金支付。" },
    { n: "4", title: "烹煮并堂食", text: "用店内专用机器煮好后在店内吃。" },
  ] },
  menuHome: { badge: "MENU", title: "拉面种类", korean: "韩国拉面", koreanText: "辛拉面、真拉面、牛肉蔬菜拉面等韩国经典。", japanese: "日本拉面", japaneseText: "日本人熟悉的方便面。", toppingTitle: "用配料做成自己的一碗", toppingText: "自由组合，每次都可以不一样。", cta: "查看菜单" },
  instagram: { badge: "INSTAGRAM", title: "新品和活动请看Instagram" },
  accessHome: { badge: "ACCESS", title: "店铺信息", hint: "从竹下通拐弯后再走一小段。", maps: "在Google地图打开" },
  visit: { badge: "FOR VISITORS", title: "在原宿做自己的拉面", body: "不会日语也没关系。看图、切换语言，需要时询问AI助手。", cards: [
    { title: "逛完竹下通", text: "原宿最热闹街道附近的轻松一餐。" },
    { title: "深夜或清晨", text: "观光前后、回酒店前都方便。" },
    { title: "体验本身就是回忆", text: "选、煮、吃，很适合拍短视频。" },
  ] },
  finder: { badge: "TWO STORES", title: "原宿店和浅草店", harajuku: "原宿・竹下通区域", asakusa: "浅草・麦当劳后面", walk: "步行路线" },
  footerHours: "24小时营业",
  pages: { ...en.pages, conceptTitle: "理念", conceptLead: "用拉面连接世界！", conceptCatch: "用拉面连接的原宿新据点。", conceptBody: "韩国街头常见的拉面便利店：从满墙方便面中挑选，现场烹煮享用。Noodle’s24是原宿竹下通旁的24小时无人拉面便利店。", features: "Noodle’s24的特点", flow: "使用流程", faq: "常见问题", gallery: "照片", ctaTitle: "饿了就随时进来", ctaBody: "无需预约。从竹下通拐个弯就到，早上或深夜都可以。", menuTitle: "菜单", menuLead: "提供20多种韩国与日本方便面，种类会随进货变化。", accessTitle: "交通与店铺", accessLead: "原宿店与浅草店。无现金、可堂食、自助。", visitTitle: "游客指南", visitLead: "第一次来东京，也能看懂的自助拉面指南。", howToTitle: "第一次怎么煮", howToLead: "跟着照片做即可，不必看懂韩文包装。", franchiseTitle: "加盟", franchiseLead: "把挑选拉面的乐趣带到你的城市。", newsTitle: "新闻", harajukuTitle: "原宿店", asakusaTitle: "浅草店",
    menuNote: "价格为公开报道中的参考（面条约500–600日元，配料约100–200日元）。请以店内平板为准。",
    allergy: "原材料和过敏原请查看包装。无人店没有店员柜台。",
    pay: "仅限无现金：信用卡、电子钱包、二维码。不收现金。" },
  labels: { shop: "店名", address: "地址", hours: "营业时间", pay: "支付", eat: "堂食", holiday: "休息日", items: "商品", contact: "联系", cashless: "仅无现金", eatIn: "可在店内用餐", open24: "24小时营业", allYear: "全年无休", home: "首页", more: "了解更多", directions: "导航", language: "语言", backToTop: "回到顶部", topButton: "顶部" },
  faq: [
    { q: "真的24小时营业吗？", a: "是的。官方信息将两家店都标为24小时无人店。" },
    { q: "需要预约吗？", a: "不需要，直接来即可。" },
    { q: "怎么付款？", a: "仅限无现金支付。" },
    { q: "可以堂食吗？", a: "可以。" },
    { q: "不会日语可以吗？", a: "可以。用平板选商品，并参考本多语言指南。" },
    { q: "有不辣的拉面吗？", a: "通常有日本盐味、味噌、酱油，以及较温和的牛骨韩国面。" },
  ],
  concierge: { title: "AI助手", placeholder: "有不辣的吗？怎么煮？", send: "发送", intro: "你好，我可以告诉你煮法、支付、位置和不辣的选择。", chips: ["怎么煮？", "能刷卡吗？", "原宿店在哪？", "有不辣的吗？"] },
  builder: { title: "My Ramen Challenge", pick: "选面", tops: "配料", result: "你的一碗", share: "复制组合" },
});

const zhHant = t(zh, {
  meta: { title: "原宿・淺草 24小時自助拉麵便利店｜Noodle’s24", description: "在東京原宿與淺草自己選麵、加料、烹煮。給外國旅客的多語言指南。", ogTitle: "在原宿做一碗自己的拉麵" },
  nav: { top: "首頁", concept: "理念", menu: "菜單", howto: "吃法", visit: "旅客指南", franchise: "加盟", access: "店舖", news: "新聞", instagram: "Instagram" },
  hero: { lead: "原宿竹下通旁的24小時無人拉麵便利店", line1: "選你喜歡的麵，", line2: "在你喜歡的時間，", line3: "做成你的風格。", tag1: "韓國拉麵", tag2: "日本拉麵", hours: "HOURS" },
  pages: { ...zh.pages, visitTitle: "旅客指南", visitLead: "第一次在東京體驗自助拉麵的簡易地圖。", howToTitle: "第一次怎麼煮", howToLead: "跟著照片做即可，不必看懂韓文包裝。", accessTitle: "交通與店舖", conceptCatch: "用拉麵連接的原宿新據點。", menuLead: "提供20多種韓國與日本泡麵，種類會隨進貨變化。", ctaTitle: "餓了就隨時進來", ctaBody: "無需預約。從竹下通轉個彎就到。" },
  visit: { ...zh.visit, title: "在原宿做自己的拉麵" },
  labels: { ...zh.labels, backToTop: "回到頂部", topButton: "頂部" },
});

const ko = t(en, {
  meta: { title: "하라주쿠·아사쿠사 24시간 무인 라면 편의점｜Noodle’s24", description: "도쿄 하라주쿠와 아사쿠사에서 라면을 고르고 토핑하고 직접 끓여 드세요. 외국인 여행자를 위한 다국어 가이드.", ogTitle: "하라주쿠에서 나만의 라면 만들기" },
  nav: { top: "홈", concept: "콘셉트", menu: "메뉴", howto: "이용법", visit: "여행 가이드", franchise: "가맹", access: "매장", news: "소식", instagram: "Instagram" },
  hero: { lead: "하라주쿠 다케시타 거리의 24시간 무인 라면 편의점", line1: "좋아하는 라면을,", line2: "좋아하는 시간에,", line3: "나만의 스타일로.", tag1: "한국 라면", tag2: "일본 라면", hours: "HOURS" },
  news: { badge: "NEWS", title: "소식", more: "소식 전체" },
  tv: { title: "일본 방송에서 소개되었습니다", open: "영상 보기" },
  concept: { badge: "CONCEPT", title: "한국 감성,\n일본의 라면 경험.", body: "한국 거리에서 보던 라면 편의점. 그 첫 장소는 하라주쿠입니다. 선반의 라면을 고르고 토핑을 더해 나만의 한 그릇을 만드세요.", cta: "콘셉트 보기" },
  points: [
    { num: "01", title: "24시간 영업", text: "아침에도 심야에도. 무인 매장이라 언제든." },
    { num: "02", title: "20종 이상 라면", text: "한국·일본 인스턴트 라면." },
    { num: "03", title: "토핑 커스텀", text: "좋아하는 고명을 더해 나만의 한 그릇." },
    { num: "04", title: "여행자도 편하게", text: "일본어를 몰라도 이용하기 쉽습니다." },
  ],
  howto: { badge: "HOW TO", title: "이용 방법", lead: "라면을 고르고, 토핑을 더하고, 나만의 스타일로.", cta: "자세한 가이드", steps: [
    { n: "1", title: "라면 고르기", text: "선반의 20종 이상 중에서 선택." },
    { n: "2", title: "토핑 추가", text: "냉장 케이스에서 고명을 고릅니다." },
    { n: "3", title: "계산", text: "캐시리스만 가능합니다." },
    { n: "4", title: "끓여서 먹기", text: "전용 조리기로 끓여 매장에서 드세요." },
  ] },
  menuHome: { badge: "MENU", title: "라면 라인업", korean: "한국 라면", koreanText: "신라면, 진라면, 육개장 등 한국 대표 맛.", japanese: "일본 라면", japaneseText: "일본에서 친숙한 인스턴트 라면.", toppingTitle: "토핑으로 나만의 한 그릇", toppingText: "조합은 자유. 같은 라면도 매번 다르게.", cta: "메뉴 보기" },
  instagram: { badge: "INSTAGRAM", title: "신상품과 이벤트는 Instagram에서" },
  accessHome: { badge: "ACCESS", title: "매장 정보", hint: "다케시타 거리에서 모퉁이를 돌아 조금만 걸어가면 됩니다.", maps: "Google 지도에서 열기" },
  visit: { badge: "FOR VISITORS", title: "하라주쿠에서 나만의 라면", body: "일본어를 몰라도 됩니다. 사진 가이드와 AI 안내를 따라오세요.", cards: [
    { title: "다케시타 거리 다음에", text: "하라주쿠 산책 중 쉽고 저렴한 한 끼." },
    { title: "심야·이른 아침", text: "관광 전후, 호텔로 돌아가는 길에." },
    { title: "경험 자체가 추억", text: "고르고, 끓이고, 먹는 장면이 영상에 잘 남습니다." },
  ] },
  finder: { badge: "TWO STORES", title: "하라주쿠점과 아사쿠사점", harajuku: "하라주쿠·다케시타 에어리어", asakusa: "아사쿠사·맥도날드 뒤", walk: "도보 경로" },
  footerHours: "24시간 영업",
  pages: { ...en.pages, conceptTitle: "콘셉트", conceptLead: "라면으로 이어지는 세상!", conceptCatch: "라면으로 이어지는 하라주쿠의 새로운 장소.", conceptBody: "한국 거리에서 보던 라면 편의점. 선반의 라면을 골라 그 자리에서 끓여 먹습니다. Noodle’s24는 하라주쿠 다케시타 거리의 24시간 무인 라면 편의점입니다.", features: "Noodle's24의 특징", flow: "이용 방법", faq: "자주 묻는 질문", gallery: "갤러리", ctaTitle: "언제든 들러 주세요", ctaBody: "예약은 필요 없습니다. 다케시타 거리에서 모퉁이를 돌면 바로입니다.", menuTitle: "메뉴", menuLead: "한국·일본 인스턴트 라면을 20종 이상 준비합니다. 라인업은 입고에 따라 바뀝니다.", accessTitle: "오시는 길", accessLead: "하라주쿠점과 아사쿠사점. 캐시리스, 이트인, 셀프.", visitTitle: "여행 가이드", visitLead: "도쿄에서 처음 이용하는 셀프 라면 가이드.", howToTitle: "처음 끓이는 법", howToLead: "사진을 따라 하면 됩니다. 한국어 포장을 읽지 못해도 괜찮습니다.", franchiseTitle: "가맹", franchiseLead: "라면을 고르는 즐거움을 당신의 거리에도.", newsTitle: "소식", harajukuTitle: "하라주쿠점", asakusaTitle: "아사쿠사점",
    menuNote: "가격은 보도 기준 참고치입니다(면 500~600엔, 토핑 100~200엔). 당일 가격은 매장 태블릿에서 확인하세요.",
    allergy: "원재료와 알레르기는 봉지 표시를 확인하세요. 무인 매장이라 직원 안내는 없습니다.",
    pay: "캐시리스만 가능합니다. 현금은 사용할 수 없습니다." },
  labels: { shop: "점명", address: "주소", hours: "영업시간", pay: "결제", eat: "매장 식사", holiday: "휴무", items: "취급", contact: "문의", cashless: "캐시리스만", eatIn: "매장에서 드실 수 있습니다", open24: "24시간 영업", allYear: "연중무휴", home: "홈", more: "자세히", directions: "길찾기", language: "언어", backToTop: "맨 위로", topButton: "위로" },
  faq: [
    { q: "정말 24시간인가요?", a: "네. 공식 안내는 두 매장 모두 24시간 무인점입니다." },
    { q: "예약이 필요한가요?", a: "필요 없습니다. 바로 오세요." },
    { q: "결제는 어떻게 하나요?", a: "캐시리스만 가능합니다." },
    { q: "매장에서 먹을 수 있나요?", a: "네, 이트인 가능합니다." },
    { q: "일본어를 못해도 되나요?", a: "태블릿으로 고르고 이 다국어 가이드를 보면 됩니다." },
    { q: "안 매운 라면이 있나요?", a: "일본 시오·미소·쇼유, 비교적 순한 사골 라면이 있습니다." },
  ],
  concierge: { title: "AI 안내", placeholder: "안 매운 거? 끓이는 법?", send: "보내기", intro: "안녕하세요. 조리법, 결제, 위치, 순한 메뉴를 안내합니다.", chips: ["어떻게 끓여요?", "카드 되나요?", "하라주쿠점은 어디?", "안 매운 라면?"] },
  builder: { title: "My Ramen Challenge", pick: "면 고르기", tops: "토핑", result: "나의 한 그릇", share: "조합 복사" },
});

const th = t(en, {
  meta: { title: "ร้านราเมงบริการตนเอง 24 ชม. ฮาราจุกุและอาซากุสะ｜Noodle’s24", description: "เลือกราเมง ใส่ท็อปปิ้ง แล้วต้มเองที่โตเกียว คู่มือหลายภาษาสำหรับนักท่องเที่ยว", ogTitle: "ทำราเมงของตัวเองที่ฮาราจุกุ" },
  nav: { top: "หน้าแรก", concept: "แนวคิด", menu: "เมนู", howto: "วิธีใช้", visit: "คู่มือท่องเที่ยว", franchise: "แฟรนไชส์", access: "ร้าน", news: "ข่าว", instagram: "Instagram" },
  hero: { lead: "ร้านสะดวกซื้อราเมงไร้พนักงาน 24 ชม. ใกล้ทาเคชิตะ", line1: "เลือกเส้นที่ชอบ", line2: "ในเวลาที่ชอบ", line3: "ในสไตล์ของคุณ", tag1: "ราเมงเกาหลี", tag2: "ราเมงญี่ปุ่น", hours: "HOURS" },
  news: { badge: "NEWS", title: "ข่าว", more: "ข่าวทั้งหมด" },
  tv: { title: "เคยออกอากาศทางทีวีญี่ปุ่น", open: "ดูคลิป" },
  concept: { badge: "CONCEPT", title: "ประสบการณ์ราเมงแบบเกาหลี\nในญี่ปุ่น", body: "ร้านสะดวกซื้อราเมงแบบที่เห็นตามถนนเกาหลี มาถึงญี่ปุ่นแล้ว เริ่มที่ฮาราจุกุ เลือกซองจากชั้น ใส่ท็อปปิ้ง แล้วต้มเอง", cta: "ดูแนวคิด" },
  points: [
    { num: "01", title: "เปิด 24 ชั่วโมง", text: "มื้อเช้าหรือดึกก็ได้ เป็นร้านไร้พนักงาน" },
    { num: "02", title: "ราเมงกว่า 20 แบบ", text: "มีทั้งราเมงเกาหลีและญี่ปุ่น" },
    { num: "03", title: "ใส่ท็อปปิ้งได้", text: "เลือกเครื่องที่ชอบแล้วทำชามของตัวเอง" },
    { num: "04", title: "นักท่องเที่ยวใช้ได้ง่าย", text: "ไม่ต้องพูดภาษาญี่ปุ่นก็ใช้ได้" },
  ],
  howto: { badge: "HOW TO", title: "วิธีใช้ร้าน", lead: "เลือกเส้น ใส่ท็อปปิ้ง ทำในสไตล์คุณ", cta: "ดูขั้นตอนทั้งหมด", steps: [
    { n: "1", title: "เลือกเส้น", text: "เลือกจากชั้นที่มีมากกว่า 20 แบบ" },
    { n: "2", title: "ใส่ท็อปปิ้ง", text: "หยิบเครื่องจากตู้เย็น" },
    { n: "3", title: "จ่ายเงิน", text: "จ่ายแบบไม่ใช้เงินสดเท่านั้น" },
    { n: "4", title: "ต้มแล้วทาน", text: "ใช้เครื่องในร้านแล้วทานที่ร้าน" },
  ] },
  menuHome: { badge: "MENU", title: "รายการราเมง", korean: "ราเมงเกาหลี", koreanText: "ชินรามยอน จินรามยอน และรสเกาหลียอดนิยม", japanese: "ราเมงญี่ปุ่น", japaneseText: "ราเมงสำเร็จรูปสไตล์ญี่ปุ่นที่คุ้นเคย", toppingTitle: "ทำชามของตัวเองด้วยท็อปปิ้ง", toppingText: "ผสมได้อิสระ ชามเดิมก็เปลี่ยนรสได้", cta: "ดูเมนู" },
  instagram: { badge: "INSTAGRAM", title: "สินค้าใหม่และอีเวนต์อยู่ที่ Instagram" },
  accessHome: { badge: "ACCESS", title: "ข้อมูลร้าน", hint: "เลี้ยวจากถนนทาเคชิตะแล้วเดินต่ออีกนิด", maps: "เปิดใน Google Maps" },
  visit: { badge: "FOR VISITORS", title: "ทำราเมงของตัวเองที่ฮาราจุกุ", body: "ไม่ต้องพูดภาษาญี่ปุ่น ใช้คู่มือรูปภาพและผู้ช่วย AI ได้", cards: [
    { title: "หลังเดินทาเคชิตะ", text: "มื้อสบาย ๆ ใกลแหล่งท่องเที่ยวยอดนิยม" },
    { title: "ดึกหรือเช้าตรู่", text: "ก่อนหรือหลังเที่ยว หรือระหว่างกลับโรงแรม" },
    { title: "ประสบการณ์คือความทรงจำ", text: "เลือก ต้ม กิน ถ่ายคลิปสั้นได้ง่าย" },
  ] },
  finder: { badge: "TWO STORES", title: "ฮาราจุกุและอาซากุสะ", harajuku: "ฮาราจุกุ · ใกล้ทาเคชิตะ", asakusa: "อาซากุสะ · หลังแมคโดนัลด์", walk: "เส้นทางเดิน" },
  footerHours: "เปิด 24 ชั่วโมง",
  pages: { ...en.pages, conceptTitle: "แนวคิด", conceptLead: "โลกที่เชื่อมด้วยราเมง!", conceptCatch: "จุดใหม่ในฮาราจุกุที่เชื่อมด้วยราเมง", conceptBody: "ร้านสะดวกซื้อราเมงแบบเกาหลี เลือกเส้นจากชั้น ต้มเองที่ร้าน Noodle’s24 เป็นร้านราเมงไร้พนักงาน 24 ชั่วโมงใกล้ถนนทาเคชิตะ", features: "จุดเด่นของ Noodle's24", flow: "วิธีใช้ร้าน", faq: "คำถามที่พบบ่อย", gallery: "แกลเลอรี", ctaTitle: "แวะมาได้ทุกเมื่อที่หิว", ctaBody: "ไม่ต้องจอง เลี้ยวจากทาเคชิตะก็ถึง เช้าหรือดึกก็ได้", visitTitle: "คู่มือนักท่องเที่ยว", visitLead: "แผนที่ง่าย ๆ สำหรับราเมงบริการตนเองในโตเกียว", howToTitle: "วิธีต้มครั้งแรก", howToLead: "ทำตามรูปได้เลย ไม่ต้องอ่านซองภาษาเกาหลี", menuTitle: "เมนู", menuLead: "มีราเมงเกาหลีและญี่ปุ่นมากกว่า 20 แบบ รายการเปลี่ยนตามสต็อก", menuNote: "ราคาเป็นแนวทางจากข่าว (เส้นประมาณ 500–600 เยน ท็อปปิ้ง 100–200 เยน) ดูราคาจริงที่แท็บเล็ตในร้าน", allergy: "ดูส่วนผสมและสารก่อภูมิแพ้ที่ซอง ร้านนี้ไม่มีพนักงานประจำเคาน์เตอร์", pay: "จ่ายแบบไม่ใช้เงินสดเท่านั้น ไม่รับเงินสด", accessTitle: "การเดินทาง", accessLead: "สาขาฮาราจุกุและอาซากุสะ ไม่รับเงินสด ทานในร้านได้", newsTitle: "ข่าว", franchiseTitle: "แฟรนไชส์", franchiseLead: "นำความสนุกของการเลือกราเมงไปยังเมืองของคุณ", harajukuTitle: "สาขาฮาราจุกุ", asakusaTitle: "สาขาอาซากุสะ" },
  labels: { shop: "ชื่อร้าน", address: "ที่อยู่", hours: "เวลาเปิด", pay: "การชำระเงิน", eat: "ทานในร้าน", holiday: "วันหยุด", items: "สินค้า", contact: "ติดต่อ", cashless: "ไม่รับเงินสด", eatIn: "ทานในร้านได้", open24: "เปิด 24 ชั่วโมง", allYear: "เปิดทุกวัน", home: "หน้าแรก", more: "ดูเพิ่ม", directions: "เส้นทาง", language: "ภาษา", backToTop: "กลับขึ้นด้านบน", topButton: "บน" },
  faq: [
    { q: "เปิด 24 ชั่วโมงจริงหรือ?", a: "ใช่ ข้อมูลทางการระบุว่าทั้งสองร้านเปิด 24 ชั่วโมง" },
    { q: "ต้องจองไหม?", a: "ไม่ต้อง เดินเข้ามาได้เลย" },
    { q: "จ่ายเงินอย่างไร?", a: "จ่ายแบบไม่ใช้เงินสดเท่านั้น" },
    { q: "ทานในร้านได้ไหม?", a: "ได้ มีที่นั่งในร้าน" },
    { q: "ไม่พูดภาษาญี่ปุ่นได้ไหม?", a: "ได้ เลือกสินค้าที่แท็บเล็ตและใช้คู่มือนี้" },
    { q: "มีราเมงไม่เผ็ดไหม?", a: "มีราเมงญี่ปุ่นรสเกลือ มิโซะ โชยุ และราเมงกระดูกวัวที่อ่อนกว่า" },
  ],
  franchise: { kicker: "FRANCHISE", title: "รับสมัครแฟรนไชส์", body: ["เลือกเส้น ใส่ท็อปปิ้ง แล้วทานชามของตัวเอง", "Noodle’s24 คือร้านสะดวกซื้อราเมงเกาหลีและญี่ปุ่น", "เรากำลังหาเจ้าของแฟรนไชส์เพื่อขยายวิธีทานราเมงแบบใหม่"], campaign: "5 สาขาแรก ค่าแฟรนไชส์ 0 เยน", campaignBody: "แคมเปญนี้ยกเว้นค่าแฟรนไชส์สำหรับ 5 สาขาแรก สอบถามค่าใช้จ่ายและเงื่อนไขอื่นได้", contact: "ส่งอีเมลเรื่องเงื่อนไข ค่าใช้จ่าย และทำเลได้ แม้ยังไม่ตัดสินใจ" },
  concierge: { title: "ผู้ช่วย AI", placeholder: "มีแบบไม่เผ็ดไหม", send: "ส่ง", intro: "สวัสดี ถามวิธีทำ การจ่ายเงิน ที่ตั้ง และเมนูไม่เผ็ดได้", chips: ["ต้มอย่างไร", "ใช้บัตรได้ไหม", "ร้านฮาราจุกุอยู่ไหน", "มีแบบไม่เผ็ดไหม"] },
  builder: { title: "My Ramen Challenge", pick: "เลือกเส้น", tops: "ท็อปปิ้ง", result: "ชามของคุณ", share: "คัดลอกชุด" },
});

const fr = t(en, {
  meta: { title: "Ramen libre-service 24h à Harajuku et Asakusa | Noodle’s24", description: "Choisissez, garnissez et cuisinez vos nouilles à Tokyo. Guide multilingue pour voyageurs.", ogTitle: "Créez votre ramen à Harajuku" },
  nav: { top: "Accueil", concept: "Concept", menu: "Menu", howto: "Mode d’emploi", visit: "Visiteurs", franchise: "Franchise", access: "Accès", news: "Actus", instagram: "Instagram" },
  hero: { lead: "Konbini de ramen sans personnel, 24h/24, près de Takeshita Street", line1: "Créez votre ramen.", line2: "À l’heure qui vous plaît.", line3: "À votre façon.", tag1: "Ramen coréen", tag2: "Ramen japonais", hours: "HOURS" },
  news: { badge: "NEWS", title: "Actus", more: "Toutes les actus" },
  tv: { title: "Vu à la télévision japonaise", open: "Voir le clip" },
  concept: { badge: "CONCEPT", title: "Une expérience de ramen\nà la coréenne, au Japon.", body: "Le konbini de ramen des rues coréennes, maintenant au Japon, à Harajuku. Choisissez un sachet, ajoutez des garnitures, cuisinez votre bol.", cta: "Voir le concept" },
  points: [
    { num: "01", title: "Ouvert 24h/24", text: "Petit-déjeuner ou bol de minuit. Magasin sans personnel." },
    { num: "02", title: "Plus de 20 ramens", text: "Nouilles instantanées coréennes et japonaises." },
    { num: "03", title: "Garnitures au choix", text: "Ajoutez ce que vous aimez et créez votre bol." },
    { num: "04", title: "Simple pour les visiteurs", text: "Facile même sans parler japonais." },
  ],
  howto: { badge: "HOW TO", title: "Mode d’emploi", lead: "Choisissez, garnissez, cuisinez à votre façon.", cta: "Voir le guide complet", steps: [
    { n: "1", title: "Choisir les nouilles", text: "Plus de 20 sachets sur les étagères." },
    { n: "2", title: "Ajouter des garnitures", text: "Prenez-les dans le frigo." },
    { n: "3", title: "Payer", text: "Sans espèces uniquement." },
    { n: "4", title: "Cuisiner et manger", text: "Utilisez la machine, puis mangez sur place." },
  ] },
  menuHome: { badge: "MENU", title: "Carte des nouilles", korean: "Ramen coréen", koreanText: "Shin Ramyun, Jin Ramen, Yukgaejang et d’autres classiques.", japanese: "Ramen japonais", japaneseText: "Ramen instantanés japonais familiers.", toppingTitle: "Personnalisez avec des garnitures", toppingText: "Mélangez librement. Le même bol peut changer.", cta: "Voir le menu" },
  instagram: { badge: "INSTAGRAM", title: "Nouveautés et événements sur Instagram" },
  accessHome: { badge: "ACCESS", title: "Infos magasin", hint: "Tournez au coin de Takeshita Street et continuez un peu.", maps: "Ouvrir dans Google Maps" },
  visit: { badge: "FOR VISITORS", title: "Créez votre ramen à Harajuku", body: "Pas besoin de parler japonais. Suivez les photos, changez de langue, demandez à l’assistant IA.", cards: [
    { title: "Après Takeshita Street", text: "Une pause gourmande près de la rue la plus animée d’Harajuku." },
    { title: "Tard le soir ou tôt le matin", text: "Pratique avant ou après la visite, ou en rentrant à l’hôtel." },
    { title: "L’expérience devient le souvenir", text: "Choisir, cuisiner, manger : facile à filmer." },
  ] },
  finder: { badge: "TWO STORES", title: "Harajuku et Asakusa", harajuku: "Harajuku · quartier Takeshita", asakusa: "Asakusa · derrière McDonald’s", walk: "Itinéraire à pied" },
  footerHours: "Ouvert 24h/24",
  pages: { ...en.pages, conceptTitle: "Concept", conceptLead: "Un monde relié par le ramen !", conceptCatch: "Un nouveau lieu à Harajuku, relié par le ramen.", conceptBody: "Un konbini de ramen à la coréenne : choisissez, cuisinez, mangez. Noodle’s24 est un magasin sans personnel, 24h/24, près de Takeshita Street.", features: "Pourquoi Noodle’s24", flow: "Comment utiliser le magasin", faq: "FAQ", gallery: "Galerie", ctaTitle: "Passez dès que vous avez faim", ctaBody: "Pas de réservation. Juste au coin de Takeshita Street, le matin ou à minuit.", visitTitle: "Guide visiteurs", visitLead: "Un plan simple pour un premier ramen libre-service à Tokyo.", howToTitle: "Première cuisson", howToLead: "Suivez les photos. Inutile de lire l’emballage coréen.", menuTitle: "Menu", menuLead: "Plus de 20 ramens coréens et japonais. La carte change selon les arrivages.", menuNote: "Prix indicatifs publiés (nouilles env. 500–600 yens, garnitures 100–200 yens). Vérifiez la tablette en magasin.", allergy: "Vérifiez ingrédients et allergènes sur l’emballage. Pas de comptoir avec personnel.", pay: "Paiement sans espèces uniquement. Pas d’espèces.", accessTitle: "Accès", accessLead: "Harajuku et Asakusa. Sans espèces, sur place, en libre-service.", newsTitle: "Actus", franchiseTitle: "Franchise", franchiseLead: "Apportez le plaisir de choisir son ramen dans votre ville.", harajukuTitle: "Magasin Harajuku", asakusaTitle: "Magasin Asakusa" },
  labels: { shop: "Magasin", address: "Adresse", hours: "Horaires", pay: "Paiement", eat: "Sur place", holiday: "Fermeture", items: "Sélection", contact: "Contact", cashless: "Sans espèces uniquement", eatIn: "À manger sur place", open24: "Ouvert 24h/24", allYear: "Ouvert tous les jours", home: "Accueil", more: "En savoir plus", directions: "Itinéraire", language: "Langue", backToTop: "Retour en haut", topButton: "Haut" },
  faq: [
    { q: "Ouvert vraiment 24h/24 ?", a: "Oui. Les informations officielles indiquent 24h/24 pour les deux magasins." },
    { q: "Faut-il réserver ?", a: "Non. Entrez simplement." },
    { q: "Comment payer ?", a: "Sans espèces uniquement." },
    { q: "Peut-on manger sur place ?", a: "Oui, il y a des places assises." },
    { q: "Sans japonais, est-ce possible ?", a: "Oui. Choisissez sur la tablette et suivez ce guide." },
    { q: "Y a-t-il un ramen peu épicé ?", a: "Oui : ramen japonais sel, miso, soja, et bols coréens plus doux." },
  ],
  franchise: { kicker: "FRANCHISE", title: "Franchiseurs recherchés", body: ["Choisissez, garnissez, savourez un bol à vous.", "Noodle’s24 est un konbini de ramen coréen et japonais.", "Nous recherchons des franchiseurs pour partager cette nouvelle façon de manger des ramen."], campaign: "5 premiers magasins : droit d’entrée 0 ¥", campaignBody: "Campagne qui offre le droit d’entrée aux cinq premiers nouveaux magasins. Demandez les autres coûts et conditions.", contact: "Écrivez-nous pour les conditions, coûts et emplacements, même si vous hésitez encore." },
  concierge: { title: "Assistant IA", placeholder: "Pas épicé ? Comment cuisiner ?", send: "Envoyer", intro: "Bonjour, je peux aider pour la cuisson, le paiement, l’adresse et les bols peu épicés.", chips: ["Comment cuisiner ?", "Carte acceptée ?", "Où est Harajuku ?", "Pas trop épicé ?"] },
  builder: { title: "My Ramen Challenge", pick: "Choisir les nouilles", tops: "Garnitures", result: "Votre bol", share: "Copier la combo" },
});

const es = t(en, {
  meta: { title: "Ramen autoservicio 24h en Harajuku y Asakusa | Noodle’s24", description: "Elige, añade toppings y cocina tu ramen en Tokio. Guía multilingüe para viajeros.", ogTitle: "Crea tu propio ramen en Harajuku" },
  nav: { top: "Inicio", concept: "Concepto", menu: "Menú", howto: "Cómo usar", visit: "Visitantes", franchise: "Franquicia", access: "Acceso", news: "Noticias", instagram: "Instagram" },
  hero: { lead: "Konbini de ramen sin personal, 24 horas, junto a Takeshita Street", line1: "Crea tu propio ramen.", line2: "A la hora que quieras.", line3: "A tu manera.", tag1: "Ramen coreano", tag2: "Ramen japonés", hours: "HOURS" },
  news: { badge: "NEWS", title: "Noticias", more: "Todas las noticias" },
  tv: { title: "Apareció en la televisión japonesa", open: "Ver el clip" },
  concept: { badge: "CONCEPT", title: "Una experiencia de ramen\nal estilo coreano, en Japón.", body: "El konbini de ramen de las calles coreanas, ahora en Japón, empezando por Harajuku. Elige un paquete, añade toppings y cocina tu bol.", cta: "Ver el concepto" },
  points: [
    { num: "01", title: "Abierto 24 horas", text: "Desayuno o un bol de medianoche. Tienda sin personal." },
    { num: "02", title: "Más de 20 ramens", text: "Fideos instantáneos coreanos y japoneses." },
    { num: "03", title: "Toppings a tu gusto", text: "Añade lo que te guste y crea tu bol." },
    { num: "04", title: "Fácil para visitantes", text: "Se puede usar aunque no hables japonés." },
  ],
  howto: { badge: "HOW TO", title: "Cómo usar la tienda", lead: "Elige, añade toppings y hazlo a tu manera.", cta: "Ver la guía completa", steps: [
    { n: "1", title: "Elegir fideos", text: "Más de 20 paquetes en las estanterías." },
    { n: "2", title: "Añadir toppings", text: "Tómalos de la nevera." },
    { n: "3", title: "Pagar", text: "Solo pago sin efectivo." },
    { n: "4", title: "Cocinar y comer", text: "Usa la máquina y come en el local." },
  ] },
  menuHome: { badge: "MENU", title: "Carta de fideos", korean: "Ramen coreano", koreanText: "Shin Ramyun, Jin Ramen, Yukgaejang y otros clásicos.", japanese: "Ramen japonés", japaneseText: "Ramen instantáneo japonés conocido.", toppingTitle: "Hazlo tuyo con toppings", toppingText: "Mezcla libremente. El mismo bol puede cambiar.", cta: "Ver el menú" },
  instagram: { badge: "INSTAGRAM", title: "Novedades y eventos en Instagram" },
  accessHome: { badge: "ACCESS", title: "Información", hint: "Gira al salir de Takeshita Street y camina un poco más.", maps: "Abrir en Google Maps" },
  visit: { badge: "FOR VISITORS", title: "Crea tu propio ramen en Harajuku", body: "No hace falta hablar japonés. Sigue las fotos, cambia el idioma y pregunta al asistente de IA.", cards: [
    { title: "Después de Takeshita Street", text: "Una parada fácil y divertida cerca del paseo más famoso de Harajuku." },
    { title: "Tarde o temprano", text: "Útil antes o después de turistear, o de camino al hotel." },
    { title: "La experiencia es el recuerdo", text: "Elegir, cocinar y comer: fácil de grabar." },
  ] },
  finder: { badge: "TWO STORES", title: "Harajuku y Asakusa", harajuku: "Harajuku · zona Takeshita", asakusa: "Asakusa · detrás de McDonald’s", walk: "Ruta a pie" },
  footerHours: "Abierto 24 horas",
  pages: { ...en.pages, conceptTitle: "Concepto", conceptLead: "¡Un mundo unido por el ramen!", conceptCatch: "Un nuevo rincón de Harajuku unido por el ramen.", conceptBody: "Un konbini de ramen al estilo coreano: elige, cocina y come. Noodle’s24 es una tienda sin personal, 24 horas, junto a Takeshita Street.", features: "Por qué Noodle’s24", flow: "Cómo usar la tienda", faq: "Preguntas frecuentes", gallery: "Galería", ctaTitle: "Pasa cuando tengas hambre", ctaBody: "Sin reserva. A la vuelta de Takeshita Street, de mañana o de madrugada.", visitTitle: "Guía para visitantes", visitLead: "Un mapa sencillo para tu primer ramen de autoservicio en Tokio.", howToTitle: "Cómo cocinar la primera vez", howToLead: "Sigue las fotos. No hace falta leer el envase coreano.", menuTitle: "Menú", menuLead: "Más de 20 ramens coreanos y japoneses. La carta cambia según el stock.", menuNote: "Precios orientativos publicados (fideos unos 500–600 yenes, toppings 100–200 yenes). Confirma en la tableta de la tienda.", allergy: "Revisa ingredientes y alérgenos en el envase. No hay mostrador con personal.", pay: "Solo pago sin efectivo. No se acepta efectivo.", accessTitle: "Acceso", accessLead: "Harajuku y Asakusa. Sin efectivo, para comer en el local.", newsTitle: "Noticias", franchiseTitle: "Franquicia", franchiseLead: "Lleva a tu ciudad el gusto de elegir ramen.", harajukuTitle: "Tienda Harajuku", asakusaTitle: "Tienda Asakusa" },
  labels: { shop: "Tienda", address: "Dirección", hours: "Horario", pay: "Pago", eat: "En el local", holiday: "Cierre", items: "Selección", contact: "Contacto", cashless: "Solo sin efectivo", eatIn: "Se puede comer en el local", open24: "Abierto 24 horas", allYear: "Abierto todos los días", home: "Inicio", more: "Saber más", directions: "Cómo llegar", language: "Idioma", backToTop: "Volver arriba", topButton: "Subir" },
  faq: [
    { q: "¿Abren de verdad 24 horas?", a: "Sí. La información oficial indica 24 horas en ambas tiendas." },
    { q: "¿Hay que reservar?", a: "No. Entra directamente." },
    { q: "¿Cómo se paga?", a: "Solo pago sin efectivo." },
    { q: "¿Se puede comer dentro?", a: "Sí, hay asientos." },
    { q: "¿Puedo ir sin hablar japonés?", a: "Sí. Elige en la tableta y sigue esta guía." },
    { q: "¿Hay ramen no picante?", a: "Sí: ramen japonés de sal, miso o soja, y caldos coreanos más suaves." },
  ],
  franchise: { kicker: "FRANCHISE", title: "Buscamos franquiciados", body: ["Elige fideos, añade toppings y disfruta un bol tuyo.", "Noodle’s24 es un konbini de ramen coreano y japonés.", "Buscamos franquiciados para extender esta nueva forma de comer ramen."], campaign: "Primeras 5 tiendas: canon de franquicia 0 ¥", campaignBody: "Campaña que exime el canon a las cinco primeras tiendas nuevas. Pregunta por otros costes y condiciones.", contact: "Escríbenos sobre condiciones, costes y ubicaciones, aunque aún no lo hayas decidido." },
  concierge: { title: "Asistente IA", placeholder: "¿Algo no picante?", send: "Enviar", intro: "Hola, puedo ayudarte con la cocción, el pago, la ubicación y opciones suaves.", chips: ["¿Cómo se cocina?", "¿Aceptan tarjeta?", "¿Dónde está Harajuku?", "¿Hay algo no picante?"] },
  builder: { title: "My Ramen Challenge", pick: "Elegir fideos", tops: "Toppings", result: "Tu bol", share: "Copiar combo" },
});

export const dictionaries: Record<Locale, Dictionary> = {
  ja,
  en,
  zh,
  "zh-hant": zhHant,
  ko,
  th,
  fr,
  es,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.ja;
}

export function tx(locale: Locale, map: Record<string, string>, fallback = ""): string {
  return map[locale] || map.en || map.ja || fallback;
}
