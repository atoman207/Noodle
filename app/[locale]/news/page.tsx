import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { newsItems } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/news", `${dict.pages.newsTitle} | Noodle’s24`, dict.meta.description);
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  const L = locale as Locale;
  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: "url(/images/hero-shelf.webp)" }}>
        <div className="inner">
          <span className="badge">NEWS</span>
          <h1>{dict.pages.newsTitle}</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ display: "grid", gap: 16 }}>
          {newsItems.map((item) => (
            <Link className="card" key={item.slug} href={localizedPath(L, `/news/${item.slug}`)}>
              <time className="kicker">{item.date}</time>
              <h2 className="display">{item.title[L] || item.title.ja}</h2>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
