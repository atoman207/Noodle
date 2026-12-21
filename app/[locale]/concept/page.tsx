import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/concept", `${dict.pages.conceptTitle} | Noodle’s24`, dict.pages.conceptBody);
}

const gallery = [
  "/images/gallery-storefront.webp",
  "/images/hero-shelf.webp",
  "/images/gallery-seats.webp",
  "/images/gallery-counter.webp",
  "/images/gallery-cook-corner.webp",
  "/images/toppings.webp",
  "/images/gallery-lineup.webp",
  "/images/gallery-japanese.webp",
  "/images/gallery-ramen-topping.webp",
  "/images/gallery-cooking.webp",
  "/images/cook.webp",
  "/images/gallery-eat.webp",
];

export default async function ConceptPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const L = locale as Locale;
  const steps = [
    ...dict.howto.steps,
    { n: "5", title: L === "ja" ? "食べる・片付ける" : L === "ko" ? "먹고 정리하기" : L === "zh" ? "用餐并收拾" : L === "zh-hant" ? "用餐並收拾" : L === "th" ? "ทานแล้วเก็บกวาด" : L === "fr" ? "Manger et ranger" : L === "es" ? "Comer y recoger" : "Eat and tidy up", text: dict.labels.eatIn },
  ];

  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: "url(/images/hero-shelf.webp)" }}>
        <div className="inner">
          <span className="badge">CONCEPT</span>
          <h1>{dict.pages.conceptTitle}</h1>
        </div>
      </section>
      <p className="crumb">{dict.labels.home} / {dict.pages.conceptTitle}</p>
      <section className="section">
        <div className="wrap concept-grid">
          <div>
            <p className="kicker">{dict.pages.conceptLead}</p>
            <h2 className="display">{dict.pages.conceptCatch}</h2>
            <p>{dict.pages.conceptBody}</p>
          </div>
          <div className="circle-photo">
            <img src="/images/cook.webp" alt="" />
          </div>
        </div>
      </section>
      <section className="section section-yellow">
        <div className="wrap">
          <div className="sec-title">
            <span className="badge">FEATURES</span>
            <h2>{dict.pages.features}</h2>
          </div>
          <div className="points">
            {dict.points.map((point) => (
              <article className="point-card" key={point.num}>
                <span className="num">{point.num}</span>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-title">
            <span className="badge">FLOW</span>
            <h2>{dict.pages.flow}</h2>
            <p className="lead">{dict.howto.lead}</p>
          </div>
          <div className="flow-list">
            {steps.map((step) => (
              <article className="flow-item" key={step.n}>
                <div className="flow-num">STEP<b>{step.n}</b></div>
                <div>
                  <h3 className="display">{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-white">
        <div className="wrap">
          <div className="sec-title">
            <span className="badge">FAQ</span>
            <h2>{dict.pages.faq}</h2>
          </div>
          <div className="faq">
            {dict.faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="sec-title">
            <span className="badge">GALLERY</span>
            <h2>{dict.pages.gallery}</h2>
          </div>
          <div className="gallery">
            {gallery.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-yellow">
        <div className="wrap" style={{ textAlign: "center" }}>
          <span className="badge">OPEN 24 HOURS</span>
          <h2 className="display" style={{ marginTop: 12 }}>{dict.pages.ctaTitle}</h2>
          <p>{dict.pages.ctaBody}</p>
          <p style={{ marginTop: 20 }}>
            <Link className="btn-red" href={localizedPath(L, "/access")}>{dict.nav.access}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
