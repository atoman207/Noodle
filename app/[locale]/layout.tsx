import { notFound } from "next/navigation";
import { BackToTop } from "@/components/BackToTop";
import { Concierge } from "@/components/Concierge";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HtmlLang } from "@/components/HtmlLang";
import { JsonLd } from "@/components/JsonLd";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, localeMeta, locales, localizedPath, type Locale } from "@/lib/i18n";
import { siteIcons } from "@/lib/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const languages = Object.fromEntries(locales.map((code) => [localeMeta[code].hreflang, localizedPath(code)]));
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: locale === "ja" ? "Noodle’s24, ヌードルズ24, 原宿, 竹下通り, ラーメンコンビニ, 韓国ラーメン, 24時間営業, 無人店舗" : undefined,
    robots: { index: true, follow: true },
    icons: siteIcons,
    alternates: { canonical: localizedPath(locale), languages: { ...languages, "x-default": "/en" } },
    openGraph: {
      title: dict.meta.ogTitle,
      description: dict.meta.description,
      locale: localeMeta[locale].og,
      images: ["/images/hero-shelf.webp"],
      siteName: "Noodle’s24（ヌードルズ24）原宿 누들스24｜ラーメンコンビニ",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.ogTitle,
      description: dict.meta.description,
      images: ["/images/hero-shelf.webp"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale as Locale);
  return (
    <>
      <HtmlLang lang={localeMeta[locale].html} />
      <JsonLd locale={locale} />
      <Header locale={locale} dict={dict} />
      {children}
      <Footer locale={locale} dict={dict} />
      <Concierge locale={locale} dict={dict} />
      <BackToTop label={dict.labels.backToTop} />
      <nav className="mobile-bar">
        <a href={localizedPath(locale, "/how-to")}>{dict.nav.howto}</a>
        <a href={localizedPath(locale, "/access")}>{dict.labels.directions}</a>
        <a href={localizedPath(locale, "/menu")}>{dict.nav.menu}</a>
      </nav>
    </>
  );
}
