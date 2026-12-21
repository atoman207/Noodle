export type StoreId = "harajuku" | "asakusa";

export type Store = {
  id: StoreId;
  slug: StoreId;
  name: Record<string, string>;
  addressJa: string;
  addressEn: string;
  postal?: string;
  hours: string;
  mapsQuery: string;
  mapsUrl: string;
  embedUrl: string;
  instagram: string;
  instagramUrl: string;
  lat: number;
  lng: number;
};

export const stores: Record<StoreId, Store> = {
  harajuku: {
    id: "harajuku",
    slug: "harajuku",
    name: {
      ja: "Noodle’s24（ヌードルズ24）原宿 누들스24｜ラーメンコンビニ",
      en: "Noodle’s24 Harajuku",
      zh: "Noodle’s24 原宿店",
      "zh-hant": "Noodle’s24 原宿店",
      ko: "Noodle’s24 하라주쿠점",
      th: "Noodle’s24 ฮาราจุกุ",
      fr: "Noodle’s24 Harajuku",
      es: "Noodle’s24 Harajuku",
    },
    addressJa: "〒150-0001 東京都渋谷区神宮前1丁目7番6号 白百合荘1階F号室",
    addressEn: "Shirayuriso 1F Room F, 1-7-6 Jingumae, Shibuya-ku, Tokyo 150-0001",
    postal: "150-0001",
    hours: "24 hours",
    mapsQuery: "Noodle's24 原宿 神宮前1-7-6",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Noodle%27s24+%E5%8E%9F%E5%AE%BF+%E7%A5%9E%E5%AE%AE%E5%89%8D1-7-6",
    embedUrl:
      "https://maps.google.com/maps?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%B8%8B%E8%B0%B7%E5%8C%BA%E7%A5%9E%E5%AE%AE%E5%89%8D1-7-6&z=16&output=embed",
    instagram: "@noodles24_japan",
    instagramUrl: "https://www.instagram.com/noodles24_japan/",
    lat: 35.6704,
    lng: 139.7056,
  },
  asakusa: {
    id: "asakusa",
    slug: "asakusa",
    name: {
      ja: "Noodle’s24 浅草店",
      en: "Noodle’s24 Asakusa",
      zh: "Noodle’s24 浅草店",
      "zh-hant": "Noodle’s24 淺草店",
      ko: "Noodle’s24 아사쿠사점",
      th: "Noodle’s24 อาซากุสะ",
      fr: "Noodle’s24 Asakusa",
      es: "Noodle’s24 Asakusa",
    },
    addressJa: "東京都台東区浅草1-12-6（マクドナルド裏）",
    addressEn: "1-12-6 Asakusa, Taito-ku, Tokyo (behind McDonald’s)",
    hours: "24 hours",
    mapsQuery: "Noodle's24 浅草 1-12-6",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Noodle%27s24+%E6%B7%BA%E8%8D%891-12-6",
    embedUrl:
      "https://maps.google.com/maps?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%8F%B0%E6%9D%B1%E5%8C%BA%E6%B7%BA%E8%8D%891-12-6&z=16&output=embed",
    instagram: "@noodles24_asakusa",
    instagramUrl: "https://www.instagram.com/noodles24_asakusa/",
    lat: 35.7116,
    lng: 139.7966,
  },
};

export const site = {
  name: "Noodle’s24",
  legal: "Noodle’s24",
  instagram: "https://www.instagram.com/noodles24_japan/",
  instagramAsakusa: "https://www.instagram.com/noodles24_asakusa/",
  email: "Info@noodles-24.com",
  url: "https://noodles-24.com",
};
