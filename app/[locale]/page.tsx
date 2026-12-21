import Link from "next/link";
import { notFound } from "next/navigation";
import { RamenBuilder } from "@/components/RamenBuilder";
import { StoreTable } from "@/components/StoreTable";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { newsItems } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";
import { stores } from "@/lib/stores";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/", dict.meta.title, dict.meta.description, dict.meta.ogTitle);
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const L = locale as Locale;

  return (
    <main>
      <section className="hero">
        <div className="wrap-wide hero__inner">
          <div>
            {L === "ja" && <h1 className="sr-only">原宿・竹下通りの24時間無人ラーメンコンビニ Noodle’s24</h1>}
            <p className="hero__lead">
              {L === "ja" ? (
                <>
                  原宿・竹下通りの
                  <br className="u-sp" />
                  24時間 無人ラーメンコンビニ
                </>
              ) : (
                dict.hero.lead
              )}
            </p>
            {L === "ja" ? (
              <p className="hero__catch">
                <span>{dict.hero.line1}</span>
                <span>{dict.hero.line2}</span>
                <span className="red">{dict.hero.line3}</span>
              </p>
            ) : (
              <h1 className="hero__catch">
                <span>{dict.hero.line1}</span>
                <span>{dict.hero.line2}</span>
                <span className="red">{dict.hero.line3}</span>
              </h1>
            )}
            <div className="hero__tags">
              <span className="hero__tag">{dict.hero.tag1}</span>
              <span className="hero__tag">{dict.hero.tag2}</span>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__img">
              <img src="/images/hero-shelf.webp" alt="Noodle’s24 ramen shelves" />
            </div>
            <div className="hero__24">
              <b>24</b>
              <em>{dict.hero.hours}</em>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          <span>{dict.marquee.repeat(4)}</span>
          <span>{dict.marquee.repeat(4)}</span>
        </div>
      </div>

      <section className="section section-cream">
        <div className="wrap news-card">
          <div>
            <span className="badge">{dict.news.badge}</span>
            <h2 className="display" style={{ marginTop: 16 }}>{dict.news.title}</h2>
          </div>
          <div>
            {newsItems.slice(0, 3).map((item) => (
              <Link key={item.slug} className="news-row" href={localizedPath(L, `/news/${item.slug}`)}>
                <time>{item.date}</time>
                <strong>{item.title[L] || item.title.ja}</strong>
              </Link>
            ))}
            <Link className="news-more" href={localizedPath(L, "/news")}>{dict.news.more}</Link>
          </div>
        </div>
      </section>

      <section className="section section-cream" style={{ paddingTop: 0 }}>
        <div className="wrap video-box">
          <h2 className="display" style={{ textAlign: "center", marginBottom: 16 }}>{dict.tv.title}</h2>
          <video src="/video/mezamashi.mp4" controls playsInline preload="metadata" />
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap concept-grid">
          <div>
            <span className="badge">{dict.concept.badge}</span>
            <h2 className="display" style={{ marginTop: 16, whiteSpace: "pre-line" }}>{dict.concept.title}</h2>
            <p style={{ whiteSpace: "pre-line" }}>{dict.concept.body}</p>
            <p style={{ marginTop: 28 }}>
              <Link className="btn-yellow" href={localizedPath(L, "/concept")}>{dict.concept.cta}</Link>
            </p>
          </div>
          <div className="circle-photo">
            <img src="/images/cook.webp" alt="" />
          </div>
        </div>
        <div className="wrap points">
          {dict.points.map((point) => (
            <article className="point-card" key={point.num}>
              <span className="num">{point.num}</span>
              <h3 style={{ whiteSpace: "pre-line" }}>{point.title}</h3>
              <p style={{ whiteSpace: "pre-line" }}>{point.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-yellow">
        <div className="wrap">
          <div className="sec-title">
            <span className="badge">{dict.howto.badge}</span>
            <h2>{dict.howto.title}</h2>
            <p className="lead">{dict.howto.lead}</p>
          </div>
          <div className="steps">
            {dict.howto.steps.map((step) => (
              <article className="step" key={step.n}>
                <div className="n">STEP {step.n}</div>
                <h3>{step.title}</h3>
                <p style={{ whiteSpace: "pre-line" }}>{step.text}</p>
              </article>
            ))}
          </div>
          <p className="center">
            <Link className="btn-white" href={localizedPath(L, "/how-to")}>{dict.howto.cta}</Link>
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <div className="sec-title">
            <span className="badge">{dict.menuHome.badge}</span>
            <h2>{dict.menuHome.title}</h2>
          </div>
          <div className="genre">
            <article className="genre-card">
              <div className="en">KOREAN RAMEN</div>
              <h3>{dict.menuHome.korean}</h3>
              <p>{dict.menuHome.koreanText}</p>
            </article>
            <article className="genre-card">
              <div className="en">JAPANESE RAMEN</div>
              <h3>{dict.menuHome.japanese}</h3>
              <p>{dict.menuHome.japaneseText}</p>
            </article>
          </div>
          <div className="topping-box">
            <div className="photo-frame">
              <img src="/images/toppings.webp" alt="" />
            </div>
            <div>
              <div className="kicker">CUSTOMIZE WITH TOPPINGS</div>
              <h3 className="display" style={{ whiteSpace: "pre-line" }}>{dict.menuHome.toppingTitle}</h3>
              <p style={{ whiteSpace: "pre-line" }}>{dict.menuHome.toppingText}</p>
              <p style={{ marginTop: 20 }}>
                <Link className="btn-yellow" href={localizedPath(L, "/menu")}>{dict.menuHome.cta}</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <div className="sec-title">
            <span className="badge">{dict.visit.badge}</span>
            <h2>{dict.visit.title}</h2>
            <p className="lead">{dict.visit.body}</p>
          </div>
          <div className="visit-cards">
            {dict.visit.cards.map((card) => (
              <article className="card" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <RamenBuilder locale={L} dict={dict} />
          </div>
        </div>
      </section>

      <section className="section section-yellow">
        <div className="wrap">
          <div className="sec-title">
            <span className="badge">{dict.finder.badge}</span>
            <h2>{dict.finder.title}</h2>
          </div>
          <div className="store-cards">
            <article className="card">
              <h3>{dict.pages.harajukuTitle}</h3>
              <p>{dict.finder.harajuku}</p>
              <p>{L === "ja" ? stores.harajuku.addressJa : stores.harajuku.addressEn}</p>
              <p style={{ marginTop: 16 }}>
                <Link className="btn-yellow" href={localizedPath(L, "/harajuku")}>{dict.finder.walk}</Link>
              </p>
            </article>
            <article className="card">
              <h3>{dict.pages.asakusaTitle}</h3>
              <p>{dict.finder.asakusa}</p>
              <p>{L === "ja" ? stores.asakusa.addressJa : stores.asakusa.addressEn}</p>
              <p style={{ marginTop: 16 }}>
                <Link className="btn-yellow" href={localizedPath(L, "/asakusa")}>{dict.finder.walk}</Link>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-red">
        <div className="wrap insta-inner">
          <img src="/images/logo-mark.webp" alt="" />
          <div>
            <div className="kicker-y">{dict.instagram.badge}</div>
            <h2 style={{ whiteSpace: "pre-line" }}>{dict.instagram.title}</h2>
            <p style={{ marginTop: 16 }}>
              <a className="btn-yellow" href={L === "ja" ? stores.asakusa.instagramUrl : stores.harajuku.instagramUrl} target="_blank" rel="noreferrer">
                {L === "ja" ? "@noodles24_asakusa" : "@noodles24_japan"}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="wrap">
          <div className="sec-title">
            <span className="badge">{dict.accessHome.badge}</span>
            <h2>{dict.accessHome.title}</h2>
          </div>
          <div className="access-grid" style={{ marginTop: 32 }}>
            <StoreTable store={stores.harajuku} dict={dict} locale={L} />
            <div>
              <div className="photo-frame">
                <img src="/images/storefront.webp" alt="" />
              </div>
              <p className="hint" style={{ whiteSpace: "pre-line" }}>{dict.accessHome.hint}</p>
              <p style={{ marginTop: 12 }}>
                <a className="btn-red" href={stores.harajuku.mapsUrl} target="_blank" rel="noreferrer">{dict.accessHome.maps}</a>
              </p>
            </div>
          </div>
          <div className="map">
            <iframe title="Harajuku map" src={stores.harajuku.embedUrl} loading="lazy" />
          </div>
        </div>
      </section>
    </main>
  );
}
