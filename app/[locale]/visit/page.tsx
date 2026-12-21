import Link from "next/link";
import { notFound } from "next/navigation";
import { RamenBuilder } from "@/components/RamenBuilder";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/visit", `${dict.pages.visitTitle} | Noodle’s24`, dict.pages.visitLead);
}

export default async function VisitPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const L = locale as Locale;
  const seoBits: Record<Locale, string[]> = {
    ja: ["原宿でラーメン", "竹下通りの近くで食事", "東京の24時間ラーメン", "自分で作るラーメン", "浅草の深夜グルメ"],
    en: ["Ramen in Harajuku", "Things to do in Harajuku", "Self-service ramen Tokyo", "24-hour ramen Tokyo", "Cheap eats in Harajuku", "Where to eat near Takeshita Street"],
    zh: ["原宿拉面", "竹下通附近吃饭", "东京24小时拉面", "自己做的拉面", "浅草夜宵"],
    "zh-hant": ["原宿拉麵", "竹下通附近吃飯", "東京24小時拉麵", "自己做的拉麵", "淺草宵夜"],
    ko: ["하라주쿠 라면", "다케시타 거리 맛집", "도쿄 24시간 라면", "직접 끓이는 라면", "아사쿠사 심야 식사"],
    th: ["ราเมงฮาราจุกุ", "ร้านอาหารใกล้ทาเคชิตะ", "ราเมง 24 ชม. โตเกียว", "ต้มราเมงเอง", "อาหารดึกอาซากุสะ"],
    fr: ["Ramen à Harajuku", "Où manger près de Takeshita", "Ramen 24h à Tokyo", "Ramen libre-service", "Manger tard à Asakusa"],
    es: ["Ramen en Harajuku", "Dónde comer cerca de Takeshita", "Ramen 24h en Tokio", "Ramen de autoservicio", "Comer tarde en Asakusa"],
  };

  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: "url(/images/storefront.webp)" }}>
        <div className="inner">
          <span className="badge">VISIT</span>
          <h1>{dict.pages.visitTitle}</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="lead">{dict.pages.visitLead}</p>
          <div className="visit-cards">
            {dict.visit.cards.map((card) => (
              <article className="card" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
          <div className="chips" style={{ marginTop: 28 }}>
            {seoBits[L].map((bit) => <span className="chip" key={bit}>{bit}</span>)}
          </div>
          <div className="store-cards">
            <article className="card">
              <h3>{dict.pages.harajukuTitle}</h3>
              <p>{dict.accessHome.hint}</p>
              <Link className="btn-yellow" href={localizedPath(L, "/harajuku")}>{dict.finder.walk}</Link>
            </article>
            <article className="card">
              <h3>{dict.pages.asakusaTitle}</h3>
              <p>{dict.finder.asakusa}</p>
              <Link className="btn-yellow" href={localizedPath(L, "/asakusa")}>{dict.finder.walk}</Link>
            </article>
          </div>
          <div style={{ marginTop: 28 }}>
            <RamenBuilder locale={L} dict={dict} />
          </div>
        </div>
      </section>
    </main>
  );
}
