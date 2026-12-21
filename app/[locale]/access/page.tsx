import Link from "next/link";
import { notFound } from "next/navigation";
import { StoreTable } from "@/components/StoreTable";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { stores } from "@/lib/stores";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/access", `${dict.pages.accessTitle} | Noodle’s24`, dict.pages.accessLead);
}

export default async function AccessPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const L = locale as Locale;

  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: "url(/images/storefront.webp)" }}>
        <div className="inner">
          <span className="badge">ACCESS</span>
          <h1>{dict.pages.accessTitle}</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="lead">{dict.pages.accessLead}</p>
          {[stores.harajuku, stores.asakusa].map((store) => (
            <div key={store.id} style={{ marginTop: 40 }}>
              <h2 className="display">{store.id === "harajuku" ? dict.pages.harajukuTitle : dict.pages.asakusaTitle}</h2>
              <StoreTable store={store} dict={dict} locale={L} />
              <p className="hint">{store.id === "harajuku" ? dict.accessHome.hint : dict.finder.asakusa}</p>
              <p style={{ margin: "12px 0" }}>
                <a className="btn-red" href={store.mapsUrl} target="_blank" rel="noreferrer">{dict.accessHome.maps}</a>
                {" "}
                <Link className="btn-yellow" href={localizedPath(L, `/${store.slug}`)}>{dict.finder.walk}</Link>
              </p>
              <div className="map">
                <iframe title={store.id} src={store.embedUrl} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
