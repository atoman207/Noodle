import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/stores";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata(locale, "/franchise", `${dict.pages.franchiseTitle} | Noodle’s24`, dict.pages.franchiseLead);
}

export default async function FranchisePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  return (
    <main>
      <section className="page-hero" style={{ backgroundImage: "url(/images/hero-shelf.webp)" }}>
        <div className="inner">
          <span className="badge">FRANCHISE</span>
          <h1>{dict.pages.franchiseTitle}</h1>
        </div>
      </section>
      <section className="section section-yellow">
        <div className="wrap">
          <p className="kicker">{dict.franchise.kicker}</p>
          <h2 className="display">{dict.franchise.title}</h2>
          <p className="lead">{dict.pages.franchiseLead}</p>
          {dict.franchise.body.map((p) => <p key={p} style={{ marginTop: 12 }}>{p}</p>)}
        </div>
      </section>
      <section className="section">
        <div className="wrap card">
          <h2 className="display">{dict.franchise.campaign}</h2>
          <p>{dict.franchise.campaignBody}</p>
        </div>
        <div className="wrap card" style={{ marginTop: 24 }}>
          <h2 className="display">{dict.labels.contact}</h2>
          <p>{dict.franchise.contact}</p>
          <p style={{ marginTop: 12 }}><a className="btn-red" href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </section>
    </main>
  );
}
