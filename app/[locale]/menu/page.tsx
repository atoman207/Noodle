import { notFound } from "next/navigation";
import { getDictionary, tx } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";
import { noodles, toppings } from "@/lib/menu";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/menu", `${dict.pages.menuTitle} | Noodle’s24`, dict.pages.menuLead);
}

export default async function MenuPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const L = locale as Locale;
  const groups = [
    { key: "korean" as const, title: dict.menuHome.korean, text: dict.menuHome.koreanText },
    { key: "japanese" as const, title: dict.menuHome.japanese, text: dict.menuHome.japaneseText },
  ];

  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: "url(/images/gallery-lineup.webp)" }}>
        <div className="inner">
          <span className="badge">MENU</span>
          <h1>{dict.pages.menuTitle}</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="lead">{dict.pages.menuLead}</p>
          <p className="note">{dict.pages.menuNote}</p>
          {groups.map((group) => (
            <div key={group.key} style={{ marginTop: 40 }}>
              <h2 className="display">{group.title}</h2>
              <p>{group.text}</p>
              <div className="menu-grid">
                {noodles.filter((item) => item.origin === group.key).map((item) => (
                  <article className="card menu-item" key={item.id}>
                    <h3>{tx(L, item.name)}</h3>
                    <p>{tx(L, item.note)}</p>
                    <p className="spice">{dict.pages.spice}: {"●".repeat(item.spice)}{"○".repeat(4 - item.spice)}</p>
                    <p className="price">
                      ¥{item.priceFrom}{item.priceTo ? `–¥${item.priceTo}` : ""}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ))}
          <div style={{ marginTop: 48 }}>
            <h2 className="display">{dict.pages.toppings}</h2>
            <div className="topping-box">
              <div className="photo-frame"><img src="/images/toppings.webp" alt="" /></div>
              <div className="menu-grid" style={{ gridTemplateColumns: "1fr" }}>
                {toppings.map((item) => (
                  <article className="card" key={item.id}>
                    <h3>{tx(L, item.name)}</h3>
                    <p className="price">¥{item.priceFrom}–¥{item.priceTo}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
          <div className="card" style={{ marginTop: 32 }}>
            <p>{dict.pages.allergy}</p>
            <p>{dict.pages.pay}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
