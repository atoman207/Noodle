import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localizedPath, locales, type Locale } from "@/lib/i18n";
import { newsItems } from "@/lib/news";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) return {};
  return pageMetadata(locale, `/news/${slug}`, `${item.title[locale] || item.title.ja} | Noodle’s24`, item.body[locale] || item.body.ja);
}

export function generateStaticParams() {
  return locales.flatMap((locale) => newsItems.map((item) => ({ locale, slug: item.slug })));
}

export default async function NewsDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const item = newsItems.find((n) => n.slug === slug);
  if (!item) notFound();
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
        <div className="wrap card">
          <time className="kicker">{item.date}</time>
          <h2 className="display">{item.title[L] || item.title.ja}</h2>
          <p style={{ marginTop: 16 }}>{item.body[L] || item.body.ja}</p>
          <p style={{ marginTop: 24 }}>
            <Link className="btn-yellow" href={localizedPath(L, "/news")}>{dict.news.more}</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
