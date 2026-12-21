export type Spice = 0 | 1 | 2 | 3 | 4;

export type MenuItem = {
  id: string;
  origin: "korean" | "japanese";
  name: Record<string, string>;
  note: Record<string, string>;
  spice: Spice;
  priceFrom: number;
  priceTo?: number;
};

export const noodles: MenuItem[] = [
  {
    id: "shin",
    origin: "korean",
    name: { ja: "辛ラーメン", en: "Shin Ramyun", zh: "辛拉面", "zh-hant": "辛拉麵", ko: "신라면", th: "ชินรามยอน", fr: "Shin Ramyun", es: "Shin Ramyun" },
    note: {
      ja: "韓国の定番。しっかりした辛さ。",
      en: "Korea’s classic spicy beef-style ramen.",
      zh: "韩国经典，辣度鲜明。",
      "zh-hant": "韓國經典，辣度鮮明。",
      ko: "한국의 대표 매운 라면.",
      th: "ราเมงเผ็ดคลาสสิกของเกาหลี",
      fr: "Le classique coréen, bien relevé.",
      es: "El clásico coreano, bien picante.",
    },
    spice: 4,
    priceFrom: 500,
    priceTo: 600,
  },
  {
    id: "jin",
    origin: "korean",
    name: { ja: "ジンラーメン", en: "Jin Ramen", zh: "真拉面", "zh-hant": "真拉麵", ko: "진라면", th: "จินรามยอน", fr: "Jin Ramen", es: "Jin Ramen" },
    note: {
      ja: "まろやか系と辛口系がある定番。",
      en: "A Korean staple, available in mild and spicy styles.",
      zh: "韩国常见款，有微辣与香辣。",
      "zh-hant": "韓國常見款，有微辣與香辣。",
      ko: "순한맛과 매운맛이 있는 대표 라면.",
      th: "ราเมงเกาหลียอดนิยม มีแบบเผ็ดน้อยและเผ็ด",
      fr: "Un incontournable, en version douce ou épicée.",
      es: "Un básico coreano, suave o picante.",
    },
    spice: 2,
    priceFrom: 500,
    priceTo: 600,
  },
  {
    id: "yukgaejang",
    origin: "korean",
    name: { ja: "ユッケジャンラーメン", en: "Yukgaejang Ramen", zh: "牛肉蔬菜拉面", "zh-hant": "牛肉蔬菜拉麵", ko: "육개장 라면", th: "ยุกเกจังรามยอน", fr: "Yukgaejang", es: "Yukgaejang" },
    note: {
      ja: "牛肉と野菜の旨みがある韓国の一杯。",
      en: "A Korean beef-and-vegetable style bowl.",
      zh: "带牛肉与蔬菜风味的韩国拉面。",
      "zh-hant": "帶牛肉與蔬菜風味的韓國拉麵。",
      ko: "소고기와 채소 풍미의 라면.",
      th: "ราเมงเกาหลีรสเนื้อและผัก",
      fr: "Un bol coréen aux notes de bœuf et légumes.",
      es: "Un bol coreano con notas de ternera y verduras.",
    },
    spice: 3,
    priceFrom: 500,
    priceTo: 600,
  },
  {
    id: "neoguri",
    origin: "korean",
    name: { ja: "ノグリ", en: "Neoguri", zh: "浣熊面", "zh-hant": "浣熊麵", ko: "너구리", th: "น็อกูรี", fr: "Neoguri", es: "Neoguri" },
    note: {
      ja: "海鮮だしが特徴。日本のラーメンとは違う味わい。",
      en: "Seafood-forward Korean noodles with a chewy bite.",
      zh: "海鲜汤底，口感筋道。",
      "zh-hant": "海鮮湯底，口感筋道。",
      ko: "해물 국물이 특징인 쫄깃한 라면.",
      th: "เส้นเกาหลีน้ำซุปทะเล เหนียวนุ่ม",
      fr: "Des nouilles coréennes au bouillon de fruits de mer.",
      es: "Fideos coreanos con caldo de marisco.",
    },
    spice: 2,
    priceFrom: 500,
    priceTo: 600,
  },
  {
    id: "gomtang",
    origin: "korean",
    name: { ja: "サリゴムタン", en: "Sari Gomtang", zh: "牛骨汤面", "zh-hant": "牛骨湯麵", ko: "사리곰탕", th: "ซารี กมทัง", fr: "Sari Gomtang", es: "Sari Gomtang" },
    note: {
      ja: "牛骨だしのやさしい一杯。辛さが苦手な方にも。",
      en: "A milder beef-bone broth, good if you prefer less spice.",
      zh: "牛骨汤底，口味较温和。",
      "zh-hant": "牛骨湯底，口味較溫和。",
      ko: "사골 국물의 순한 한 그릇.",
      th: "น้ำซุปกระดูกวัว รสอ่อนกว่า เผ็ดน้อย",
      fr: "Un bouillon d’os de bœuf plus doux, peu épicé.",
      es: "Caldo de hueso suave, menos picante.",
    },
    spice: 1,
    priceFrom: 500,
    priceTo: 600,
  },
  {
    id: "sapporo-shio",
    origin: "japanese",
    name: { ja: "サッポロ一番 塩", en: "Sapporo Ichiban Shio", zh: "札幌一番盐味", "zh-hant": "札幌一番鹽味", ko: "삿포로 이치방 시오", th: "ซัปโปโร อิจิบัง ชิโอะ", fr: "Sapporo Ichiban Shio", es: "Sapporo Ichiban Shio" },
    note: {
      ja: "日本で親しまれている塩ラーメン。",
      en: "A familiar Japanese salt ramen.",
      zh: "日本人熟悉的盐味拉面。",
      "zh-hant": "日本人熟悉的鹽味拉麵。",
      ko: "일본에서 친숙한 시오 라면.",
      th: "ราเมงเกลือสไตล์ญี่ปุ่นที่คุ้นเคย",
      fr: "Un ramen japonais au sel, très familier.",
      es: "Ramen japonés de sal, muy conocido.",
    },
    spice: 0,
    priceFrom: 500,
  },
  {
    id: "sapporo-miso",
    origin: "japanese",
    name: { ja: "サッポロ一番 みそ", en: "Sapporo Ichiban Miso", zh: "札幌一番味噌", "zh-hant": "札幌一番味噌", ko: "삿포로 이치방 미소", th: "ซัปโปโร อิจิบัง มิโซะ", fr: "Sapporo Ichiban Miso", es: "Sapporo Ichiban Miso" },
    note: {
      ja: "コクのある味噌味。",
      en: "A rich Japanese miso ramen.",
      zh: "浓郁的味噌口味。",
      "zh-hant": "濃郁的味噌口味。",
      ko: "깊은 미소 맛.",
      th: "รสมิโซะเข้มข้นสไตล์ญี่ปุ่น",
      fr: "Un ramen miso japonais, riche et rond.",
      es: "Ramen japonés de miso, intenso.",
    },
    spice: 0,
    priceFrom: 500,
  },
  {
    id: "demae",
    origin: "japanese",
    name: { ja: "出前一丁", en: "Demae Iccho", zh: "出前一丁", "zh-hant": "出前一丁", ko: "데마에 잇초", th: "เดมาเอะ อิชโช", fr: "Demae Iccho", es: "Demae Iccho" },
    note: {
      ja: "しょうゆ味の、日本の定番。",
      en: "A classic Japanese soy-sauce instant ramen.",
      zh: "日本经典酱油味方便面。",
      "zh-hant": "日本經典醬油味泡麵。",
      ko: "일본의 대표 쇼유 라면.",
      th: "บะหมี่โชยุคลาสสิกของญี่ปุ่น",
      fr: "Le classique japonais à la sauce soja.",
      es: "El clásico japonés de salsa de soja.",
    },
    spice: 0,
    priceFrom: 500,
  },
];

export const toppings = [
  { id: "negi", priceFrom: 100, priceTo: 200, name: { ja: "ねぎ", en: "Green onion", zh: "葱", "zh-hant": "蔥", ko: "파", th: "ต้นหอม", fr: "Cébette", es: "Cebolleta" } },
  { id: "corn", priceFrom: 100, priceTo: 200, name: { ja: "コーン", en: "Corn", zh: "玉米", "zh-hant": "玉米", ko: "옥수수", th: "ข้าวโพด", fr: "Maïs", es: "Maíz" } },
  { id: "kimchi", priceFrom: 100, priceTo: 200, name: { ja: "キムチ", en: "Kimchi", zh: "泡菜", "zh-hant": "泡菜", ko: "김치", th: "กิมจิ", fr: "Kimchi", es: "Kimchi" } },
  { id: "fat", priceFrom: 100, priceTo: 200, name: { ja: "背脂", en: "Pork back fat", zh: "猪背脂", "zh-hant": "豬背脂", ko: "돼지기름", th: "มันหมู", fr: "Gras de porc", es: "Grasa de cerdo" } },
];
