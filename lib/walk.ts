import type { Locale } from "./i18n";

export const walks: Record<"harajuku" | "asakusa", Record<Locale, string[]>> = {
  harajuku: {
    ja: [
      "JR原宿駅の表参道口を出ます。",
      "竹下通りへ入り、人混みを抜けて進みます。",
      "公式案内どおり、竹下通りから角を曲がって少し歩きます。",
      "ネオンの丼看板と「Noodle’s24 / 라면 편의점」の白い看板が目印です。",
    ],
    en: [
      "Exit JR Harajuku Station via the Omotesando exit.",
      "Walk into Takeshita Street.",
      "Turn the corner off Takeshita Street and continue a short way.",
      "Look for the neon bowl sign and the white Noodle’s24 / 라면 편의점 board.",
    ],
    zh: ["从JR原宿站表参道口出站。", "进入竹下通。", "按店家说明，从竹下通拐弯后再走一小段。", "寻找霓虹碗招牌和白色的Noodle’s24招牌。"],
    "zh-hant": ["從JR原宿站表參道口出站。", "進入竹下通。", "從竹下通轉彎後再走一小段。", "尋找霓虹碗招牌與白色Noodle’s24招牌。"],
    ko: ["JR 하라주쿠역 오모테산도 출구로 나옵니다.", "다케시타 거리로 들어갑니다.", "모퉁이를 돌아 조금 더 걷습니다.", "네온 그릇 간판과 Noodle’s24 흰 간판을 찾으세요."],
    th: ["ออกจากสถานี JR Harajuku ทางออกโอโมเตะซันโด", "เดินเข้าถนนทาเคชิตะ", "เลี้ยวจากทาเคชิตะแล้วเดินต่ออีกนิด", "มองหาป้ายชามนีออนและป้ายขาว Noodle’s24"],
    fr: ["Sortez de JR Harajuku par la sortie Omotesando.", "Entrez dans Takeshita Street.", "Tournez au coin et continuez un peu.", "Cherchez l’enseigne néon en forme de bol et le panneau blanc Noodle’s24."],
    es: ["Sal de JR Harajuku por la salida Omotesando.", "Entra en Takeshita Street.", "Gira en la esquina y camina un poco más.", "Busca el letrero de neón del bol y el cartel blanco de Noodle’s24."],
  },
  asakusa: {
    ja: [
      "浅草エリア、マクドナルドの裏手が目印です。",
      "住所は東京都台東区浅草1-12-6です。",
      "Googleマップで「Noodle’s24 浅草」と検索すると確実です。",
      "問い合わせはInstagram @noodles24_asakusa のDMへ。",
    ],
    en: [
      "The Asakusa shop is behind McDonald’s at 1-12-6 Asakusa.",
      "Search “Noodle’s24 Asakusa” in Google Maps for walking directions.",
      "It is a useful late-night stop after Senso-ji or dinner in Asakusa.",
      "Questions: Instagram DM @noodles24_asakusa.",
    ],
    zh: ["浅草店在麦当劳后面，地址是台东区浅草1-12-6。", "建议用地图搜索“Noodle’s24 浅草”。", "浅草寺或晚餐之后也可前往。", "咨询请发Instagram @noodles24_asakusa。"],
    "zh-hant": ["淺草店在麥當勞後方，地址是台東區淺草1-12-6。", "建議用地圖搜尋「Noodle’s24 淺草」。", "淺草寺或晚餐之後也可前往。", "詢問請傳Instagram @noodles24_asakusa。"],
    ko: ["아사쿠사점은 맥도날드 뒤, 다이토구 아사쿠사 1-12-6입니다.", "지도에서 ‘Noodle’s24 아사쿠사’로 검색하세요.", "센소지나 저녁 식사 후 들르기 좋습니다.", "문의는 Instagram @noodles24_asakusa DM."],
    th: ["ร้านอาซากุสะอยู่หลังแมคโดนัลด์ ที่ 1-12-6 อาซากุสะ", "ค้นหาในแผนที่ว่า Noodle’s24 Asakusa", "แวะได้หลังเที่ยวเซนโซจิ", "สอบถามทาง Instagram @noodles24_asakusa"],
    fr: ["La boutique d’Asakusa est derrière McDonald’s, au 1-12-6 Asakusa.", "Cherchez « Noodle’s24 Asakusa » dans Google Maps.", "Pratique après Senso-ji ou le dîner.", "Questions : DM Instagram @noodles24_asakusa."],
    es: ["La tienda de Asakusa está detrás de McDonald’s, en 1-12-6 Asakusa.", "Busca “Noodle’s24 Asakusa” en Google Maps.", "Útil después de Senso-ji o de cenar.", "Consultas: DM de Instagram @noodles24_asakusa."],
  },
};
