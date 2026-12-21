import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionary";
import { howToSteps } from "@/lib/howto";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/how-to", `${dict.pages.howToTitle} | Noodle’s24`, dict.pages.howToLead);
}

const shots = [
  "/images/gallery-lineup.webp",
  "/images/toppings.webp",
  "/images/gallery-counter.webp",
  "/images/gallery-cooking.webp",
  "/images/cook.webp",
];

export default async function HowToPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const extra = howToSteps[locale as Locale];

  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: "url(/images/gallery-cooking.webp)" }}>
        <div className="inner">
          <span className="badge">HOW TO</span>
          <h1>{dict.pages.howToTitle}</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="lead">{dict.pages.howToLead}</p>
          <div className="flow-list">
            {extra.map((text, i) => (
              <article className="flow-item" key={text}>
                <div className="flow-num">STEP<b>{i + 1}</b></div>
                <div>
                  <img src={shots[i]} alt="" style={{ borderRadius: 12, marginBottom: 12, border: "3px solid #111" }} />
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
