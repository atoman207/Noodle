import { notFound } from "next/navigation";
import { StoreTable } from "@/components/StoreTable";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { stores } from "@/lib/stores";
import { walks } from "@/lib/walk";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/harajuku", `${dict.pages.harajukuTitle} | Noodle’s24`, dict.accessHome.hint);
}

export default async function HarajukuPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const L = locale as Locale;
  const store = stores.harajuku;
  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: "url(/images/storefront.webp)" }}>
        <div className="inner">
          <span className="badge">HARAJUKU</span>
          <h1>{dict.pages.harajukuTitle}</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <StoreTable store={store} dict={dict} locale={L} />
          <h2 className="display" style={{ marginTop: 32 }}>{dict.finder.walk}</h2>
          <ol className="walk">
            {walks.harajuku[L].map((step) => <li key={step}>{step}</li>)}
          </ol>
          <p style={{ marginTop: 16 }}>
            <a className="btn-red" href={store.mapsUrl} target="_blank" rel="noreferrer">{dict.accessHome.maps}</a>
          </p>
          <div className="map"><iframe title="Harajuku" src={store.embedUrl} loading="lazy" /></div>
        </div>
      </section>
    </main>
  );
}
