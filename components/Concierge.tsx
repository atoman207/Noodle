"use client";

import { useMemo, useState } from "react";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import { stores } from "@/lib/stores";

type Topic = "cook" | "pay" | "where" | "mild" | "hours" | "fallback";

const answers: Record<Locale, Record<Topic, string>> = {
  ja: {
    cook: "タブレットで商品を選び、キャッシュレスで支払います。専用容器に麺とスープを入れ、調理機の「Ramen」ボタンを押してください。途中で麺をほぐすと仕上がりがよくなります。",
    pay: "キャッシュレスのみです。クレジットカード、電子マネー、QR決済が使えます。現金は使えません。",
    where: `原宿店: ${stores.harajuku.addressJa}。竹下通りから角を曲がって少し歩いたところです。浅草店: ${stores.asakusa.addressJa}。`,
    mild: "辛さが苦手なら、サッポロ一番の塩・みそや出前一丁、サリゴムタンなど比較的やさしい味から選ぶのがおすすめです。辛ラーメンは辛めです。",
    hours: "公式案内では24時間営業の無人店舗です。",
    fallback: "支払い、場所、つくり方、辛さについて聞いてください。原宿店と浅草店があります。",
  },
  en: {
    cook: "Choose items on the tablet and pay cashless. Put noodles and soup in the cook pot, press Ramen, and loosen the noodles while they cook. You can eat in the store.",
    pay: "Cashless only: credit cards, e-money, and QR payments. Cash is not accepted.",
    where: `Harajuku: ${stores.harajuku.addressEn}. Turn off Takeshita Street and walk a little further. Asakusa: ${stores.asakusa.addressEn}.`,
    mild: "For milder bowls, try Japanese salt/miso/soy ramen or Sari Gomtang. Shin Ramyun is spicy. Always check the pack.",
    hours: "Official store information lists the shops as open 24 hours.",
    fallback: "Ask about cooking, payment, locations, or milder noodles. We have stores in Harajuku and Asakusa.",
  },
  zh: {
    cook: "在入口平板上选拉面和配料，无现金结账。把面和汤粉放入专用容器，按 Ramen。中途把面拨松更好吃。可在店内用餐。",
    pay: "仅限无现金：信用卡、电子钱包和二维码。不收现金。",
    where: `原宿店：${stores.harajuku.addressEn}。从竹下通拐弯后再走一小段。浅草店：${stores.asakusa.addressEn}。`,
    mild: "不太能吃辣可选日本盐味、味噌、酱油面，或牛骨汤面。辛拉面偏辣。请再看包装。",
    hours: "官方信息显示两家店均为24小时无人店。",
    fallback: "可以问煮法、支付、位置或不辣的选择。我们在原宿和浅草都有店。",
  },
  "zh-hant": {
    cook: "在入口平板上選拉麵和配料，無現金結帳。把麵和湯粉放入專用容器，按 Ramen。中途把麵撥鬆更好吃。可在店內用餐。",
    pay: "僅限無現金：信用卡、電子錢包和QR碼。不收現金。",
    where: `原宿店：${stores.harajuku.addressEn}。從竹下通轉彎後再走一小段。淺草店：${stores.asakusa.addressEn}。`,
    mild: "不太能吃辣可選日本鹽味、味噌、醬油麵，或牛骨湯麵。辛拉麵偏辣。請再看包裝。",
    hours: "官方資訊顯示兩家店均為24小時無人店。",
    fallback: "可以問煮法、支付、位置或不辣的選擇。我們在原宿和淺草都有店。",
  },
  ko: {
    cook: "입구 태블릿에서 라면과 토핑을 고르고 캐시리스로 결제하세요. 전용 용기에 면과 스프를 넣고 Ramen을 누릅니다. 중간에 면을 풀면 더 맛있습니다.",
    pay: "캐시리스만 가능합니다. 카드, 전자화폐, QR 결제를 사용할 수 있고 현금은 받지 않습니다.",
    where: `하라주쿠점: ${stores.harajuku.addressEn}. 다케시타 거리에서 모퉁이를 돌아 조금 더 걸으세요. 아사쿠사점: ${stores.asakusa.addressEn}.`,
    mild: "맵지 않은 메뉴는 일본 시오·미소·쇼유, 사리곰탕을 추천합니다. 신라면은 맵습니다. 포장을 확인하세요.",
    hours: "공식 안내는 두 매장 모두 24시간 무인점입니다.",
    fallback: "조리법, 결제, 위치, 순한 메뉴를 물어보세요. 하라주쿠와 아사쿠사에 매장이 있습니다.",
  },
  th: {
    cook: "เลือกเส้นและท็อปปิ้งที่แท็บเล็ต แล้วจ่ายแบบไม่ใช้เงินสด ใส่เส้นกับผงซุป กด Ramen ระหว่างต้มให้คลายเส้น ทานในร้านได้",
    pay: "รับเฉพาะบัตร อีมันนี่ และ QR ไม่รับเงินสด",
    where: `ฮาราจุกุ: ${stores.harajuku.addressEn} เลี้ยวจากทาเคชิตะแล้วเดินต่ออีกนิด อาซากุสะ: ${stores.asakusa.addressEn}`,
    mild: "ถ้าไม่ชอบเผ็ด ลองราเมงเกลือ มิโซะ โชยุ หรือซารี กมทัง ชินรามยอนเผ็ด ดูซองอีกครั้ง",
    hours: "ข้อมูลทางการระบุว่าทั้งสองสาขาเปิด 24 ชั่วโมง",
    fallback: "ถามวิธีทำ การจ่ายเงิน ที่ตั้ง หรือเมนูไม่เผ็ดได้ มีสาขาฮาราจุกุและอาซากุสะ",
  },
  fr: {
    cook: "Choisissez sur la tablette et payez sans espèces. Mettez nouilles et soupe dans le bol, appuyez sur Ramen, et détachez les nouilles en cours de cuisson.",
    pay: "Paiement sans espèces uniquement : cartes, e-money et QR. Pas d’espèces.",
    where: `Harajuku : ${stores.harajuku.addressEn}. Tournez au coin de Takeshita Street. Asakusa : ${stores.asakusa.addressEn}.`,
    mild: "Pour moins de piquant : ramen japonais sel/miso/soja ou Sari Gomtang. Shin Ramyun est épicé.",
    hours: "Les informations officielles indiquent une ouverture 24h/24.",
    fallback: "Demandez la cuisson, le paiement, l’adresse ou des bols peu épicés. Magasins à Harajuku et Asakusa.",
  },
  es: {
    cook: "Elige en la tableta y paga sin efectivo. Pon los fideos y la sopa, pulsa Ramen y suelta los fideos a mitad de cocción.",
    pay: "Solo pago sin efectivo: tarjetas, e-money y QR. No se acepta efectivo.",
    where: `Harajuku: ${stores.harajuku.addressEn}. Gira al salir de Takeshita Street. Asakusa: ${stores.asakusa.addressEn}.`,
    mild: "Si no quieres picante, prueba ramen japonés de sal, miso o soja, o Sari Gomtang. Shin Ramyun es picante.",
    hours: "La información oficial indica que ambas tiendas abren 24 horas.",
    fallback: "Pregunta por la cocción, el pago, la ubicación o opciones suaves. Hay tiendas en Harajuku y Asakusa.",
  },
};

function topicOf(q: string): Topic {
  const s = q.toLowerCase();
  if (/cook|boil|how|つく|煮|끓|ทำ|cuisin|cocin|怎么|怎麼/.test(s)) return "cook";
  if (/card|pay|cash|カード|現金|결제|บัตร|carte|tarjeta|支付|付款|刷卡/.test(s)) return "pay";
  if (/where|map|harajuku|asakusa|どこ|場所|어디|ที่ไหน|où|dónde|哪里|哪裡|原宿|浅草|淺草/.test(s)) return "where";
  if (/spicy|mild|辛|안 매|เผ็ด|épic|picante|辣/.test(s)) return "mild";
  if (/hour|open|24|時間|営業|시간|เปิด|heure|hora|营业|營業/.test(s)) return "hours";
  return "fallback";
}

export function Concierge({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [log, setLog] = useState<{ me?: boolean; text: string }[]>([{ text: dict.concierge.intro }]);
  const chips = useMemo(() => dict.concierge.chips, [dict]);

  function send(value: string) {
    const q = value.trim();
    if (!q) return;
    setLog((prev) => [...prev, { me: true, text: q }, { text: answers[locale][topicOf(q)] }]);
    setText("");
  }

  return (
    <div className="concierge">
      {open && (
        <div className="concierge-panel">
          <strong>{dict.concierge.title}</strong>
          <div className="concierge-log">
            {log.map((item, i) => (
              <div key={i} className={`bubble${item.me ? " me" : ""}`}>
                {item.text}
              </div>
            ))}
          </div>
          <div className="chips">
            {chips.map((chip) => (
              <button key={chip} className="chip" type="button" onClick={() => send(chip)}>
                {chip}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
          >
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder={dict.concierge.placeholder} />
            <button className="btn-yellow" type="submit">
              {dict.concierge.send}
            </button>
          </form>
        </div>
      )}
      <button className="concierge-toggle" type="button" onClick={() => setOpen((v) => !v)}>
        {open ? "×" : "AI"}
      </button>
    </div>
  );
}
