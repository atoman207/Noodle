export type NewsItem = {
  slug: string;
  date: string;
  title: Record<string, string>;
  body: Record<string, string>;
};

export const newsItems: NewsItem[] = [
  {
    slug: "asakusa-opening",
    date: "2026.10.31",
    title: {
      ja: "Noodle's24浅草店　オープン予定",
      en: "Noodle’s24 Asakusa opening",
      zh: "Noodle’s24浅草店开业",
      "zh-hant": "Noodle’s24淺草店開幕",
      ko: "Noodle’s24 아사쿠사점 오픈",
      th: "Noodle’s24 สาขาอาซากุสะเปิดแล้ว",
      fr: "Ouverture de Noodle’s24 Asakusa",
      es: "Apertura de Noodle’s24 Asakusa",
    },
    body: {
      ja: "Noodle’s24浅草店のオープンを予定しています。住所は東京都台東区浅草1-12-6（マクドナルド裏）です。",
      en: "Noodle’s24 Asakusa is open at 1-12-6 Asakusa, Taito-ku, Tokyo, behind McDonald’s.",
      zh: "Noodle’s24浅草店位于东京都台东区浅草1-12-6（麦当劳后面）。",
      "zh-hant": "Noodle’s24淺草店位於東京都台東區淺草1-12-6（麥當勞後方）。",
      ko: "Noodle’s24 아사쿠사점은 도쿄도 다이토구 아사쿠사 1-12-6(맥도날드 뒤)에 있습니다.",
      th: "Noodle’s24 สาขาอาซากุสะ ตั้งอยู่ที่ 1-12-6 อาซากุสะ ไทโต โตเกียว (ด้านหลังแมคโดนัลด์)",
      fr: "Noodle’s24 Asakusa se trouve au 1-12-6 Asakusa, Taito-ku, Tokyo, derrière McDonald’s.",
      es: "Noodle’s24 Asakusa está en 1-12-6 Asakusa, Taito-ku, Tokio, detrás de McDonald’s.",
    },
  },
  {
    slug: "harajuku-grand-opening",
    date: "2026.10.09",
    title: {
      ja: "10月22日（水）原宿・竹下通りにグランドオープン",
      en: "Grand opening on Takeshita Street, Harajuku — 22 October",
      zh: "10月22日原宿竹下通正式开业",
      "zh-hant": "10月22日原宿竹下通正式開幕",
      ko: "10월 22일 하라주쿠 다케시타 거리 그랜드 오픈",
      th: "เปิดตัวอย่างเป็นทางการที่ย่านทาเคชิตะ ฮาราจุกุ 22 ตุลาคม",
      fr: "Ouverture officielle à Takeshita Street, Harajuku — 22 octobre",
      es: "Gran apertura en Takeshita Street, Harajuku — 22 de octubre",
    },
    body: {
      ja: "Noodle’s24は、2026年10月22日（水）に原宿・竹下通りにグランドオープンします。韓国ラーメン・日本のラーメン・世界のラーメンを、24時間いつでも。トッピングで、自分だけのラーメンにカスタムできます。",
      en: "Noodle’s24 opened on 22 October 2026 near Takeshita Street in Harajuku. Choose Korean and Japanese instant ramen any time, add toppings, and cook your own bowl.",
      zh: "Noodle’s24于2026年10月22日在原宿竹下通附近开业。可随时挑选韩国与日本方便面，添加配料后自己烹煮。",
      "zh-hant": "Noodle’s24於2026年10月22日在原宿竹下通附近開幕。可隨時挑選韓國與日本泡麵，加上配料後自己烹煮。",
      ko: "Noodle’s24는 2026년 10월 22일 하라주쿠 다케시타 거리 근처에 문을 열었습니다. 한국·일본 라면을 고르고 토핑을 더해 직접 끓여 드실 수 있습니다.",
      th: "Noodle’s24 เปิดเมื่อ 22 ตุลาคม 2026 ใกล้ถนนทาเคชิตะ ฮาราจุกุ เลือกบะหมี่เกาหลีและญี่ปุ่น ใส่ท็อปปิ้ง แล้วต้มเองได้",
      fr: "Noodle’s24 a ouvert le 22 octobre 2026 près de Takeshita Street à Harajuku. Choisissez des nouilles coréennes et japonaises, ajoutez des garnitures et cuisinez vous-même.",
      es: "Noodle’s24 abrió el 22 de octubre de 2026 cerca de Takeshita Street en Harajuku. Elige ramen coreano y japonés, añade toppings y cocínalo tú mismo.",
    },
  },
  {
    slug: "preview-days",
    date: "2026.10.09",
    title: {
      ja: "10月20日（月）・21日（火）に先行体験会を開催します（無料）",
      en: "Free preview days on 20–21 October",
      zh: "10月20日・21日免费预览体验",
      "zh-hant": "10月20日・21日免費預覽體驗",
      ko: "10월 20·21일 무료 사전 체험회",
      th: "วันพรีวิวฟรี 20–21 ตุลาคม",
      fr: "Journées découverte gratuites les 20 et 21 octobre",
      es: "Días de vista previa gratuitos el 20 y 21 de octubre",
    },
    body: {
      ja: "グランドオープンに先がけて、10月20日（月）・21日（火）に先行体験会を開催します。参加は無料です。韓国のインスタントラーメンを体験したい方は、Instagram（@noodles24_japan）のDMで「行きたい」とお送りください。Instagramのフォロワー限定です。応募者が多数の場合は、抽選とさせていただきます。",
      en: "Free preview sessions were held on 20–21 October 2026 for Instagram followers of @noodles24_japan.",
      zh: "正式开业前，于10月20日、21日为Instagram粉丝举办免费体验会。",
      "zh-hant": "正式開幕前，於10月20日、21日為Instagram粉絲舉辦免費體驗會。",
      ko: "그랜드 오픈에 앞서 10월 20·21일에 Instagram 팔로워 대상 무료 체험회를 열었습니다.",
      th: "ก่อนเปิดร้าน มีงานพรีวิวฟรีวันที่ 20–21 ตุลาคม สำหรับผู้ติดตาม Instagram",
      fr: "Des sessions découverte gratuites ont eu lieu les 20 et 21 octobre pour les abonnés Instagram.",
      es: "Se celebraron sesiones de vista previa gratuitas el 20 y 21 de octubre para seguidores de Instagram.",
    },
  },
  {
    slug: "coming-to-harajuku",
    date: "2026.09.02",
    title: {
      ja: "原宿・竹下通りに「ラーメンコンビニ」がやってきます",
      en: "A ramen convenience store is coming to Takeshita Street",
      zh: "拉面便利店即将登陆原宿竹下通",
      "zh-hant": "拉麵便利店即將登陸原宿竹下通",
      ko: "하라주쿠 다케시타 거리에 라면 편의점이 옵니다",
      th: "ร้านสะดวกซื้อราเมงกำลังมาที่ถนนทาเคชิตะ",
      fr: "Un konbini de ramen arrive à Takeshita Street",
      es: "Llega un konbini de ramen a Takeshita Street",
    },
    body: {
      ja: "韓国で見た、あの「ラーメンコンビニ」。それを日本で。最初の場所は、原宿です。Noodle’s24の旅が、ここから始まります。",
      en: "The Korean-style ramen convenience store arrives in Japan. The first stop is Harajuku. This is where Noodle’s24 begins.",
      zh: "在韩国街头常见的“拉面便利店”，第一次来到日本，第一站就是原宿。",
      "zh-hant": "在韓國街頭常見的「拉麵便利店」，第一次來到日本，第一站就是原宿。",
      ko: "한국 거리에서 보던 그 라면 편의점이 일본에 옵니다. 첫 장소는 하라주쿠입니다.",
      th: "ร้านสะดวกซื้อราเมงสไตล์เกาหลีมาถึงญี่ปุ่น จุดแรกคือฮาราจุกุ",
      fr: "Le konbini de ramen vu en Corée arrive au Japon. Première étape : Harajuku.",
      es: "El konbini de ramen de Corea llega a Japón. La primera parada es Harajuku.",
    },
  },
];
